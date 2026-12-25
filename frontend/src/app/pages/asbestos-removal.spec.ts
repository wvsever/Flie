import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { SafetyKind, SafetyValidity } from '../api/models';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { AsbestosRemovalCard } from './asbestos-removal';
import {
  lastNoticeDay,
  noticeIssues,
  removalTraining,
  type AsbestosRemoval,
} from './asbestos-removal-rules';

const REMOVAL: AsbestosRemoval = {
  method: 'other',
  noticeSentOn: null,
  noticeStartOn: null,
  noticeReference: null,
  agreedOn: null,
  version: 1,
  updatedByName: 'Alex',
  updatedAt: '2026-03-01T09:00:00.000Z',
};
const PLANNED = '2099-03-20';

describe('the notice to the labour inspectorate', () => {
  it('goes at the latest 15 calendar days before the start', () => {
    expect(lastNoticeDay('2026-03-20')).toBe('2026-03-05');
    expect(lastNoticeDay('2026-01-10')).toBe('2025-12-26');
  });

  it('is open when missing, sent too late without an agreement, or for another day', () => {
    const issues = (over: Partial<AsbestosRemoval>): readonly string[] =>
      noticeIssues({ ...REMOVAL, ...over }, '2026-03-20');
    expect(issues({})).toEqual(['missing']);
    const onTime = { noticeSentOn: '2026-03-05', noticeStartOn: '2026-03-20' };
    expect(issues(onTime)).toEqual([]);
    const late = { ...onTime, noticeSentOn: '2026-03-06' };
    expect(issues(late)).toEqual(['short']);
    expect(issues({ ...late, agreedOn: '2026-03-07' })).toEqual([]);
    expect(issues({ ...late, noticeStartOn: '2026-03-19' })).toEqual(['short', 'moved']);
  });
});

describe('the training for asbestos removal', () => {
  const record = (
    kind: SafetyKind,
    obtainedOn: string,
    validUntil: string | null = null,
  ): SafetyValidity => ({ kind, obtainedOn, validUntil });

  it('lasts a year, and the short one covers simple operations only', () => {
    const short = [record('asbestos-simple-training', '2026-03-01')];
    expect(removalTraining(short, 'simple', '2026-06-01')).toBe('held');
    expect(removalTraining(short, 'other', '2026-06-01')).toBe('none');
    expect(removalTraining(short, 'simple', '2026-02-28')).toBe('none');
    const basic = [record('asbestos-training', '2026-03-01')];
    expect(removalTraining(basic, 'other', '2027-02-28')).toBe('held');
    expect(removalTraining(basic, 'simple', '2027-03-01')).toBe('lapsed');
    expect(
      removalTraining(
        [record('asbestos-training', '2026-03-01', '2027-12-31')],
        'other',
        '2027-12-31',
      ),
    ).toBe('held');
  });

  it('is carried on by a refresher in time, and not by a late one or a refresher alone', () => {
    const basic = record('asbestos-training', '2024-03-01');
    const first = record('asbestos-refresher', '2025-02-20');
    const second = record('asbestos-refresher', '2026-02-10');
    expect(removalTraining([second, basic, first], 'other', '2026-12-01')).toBe('held');
    expect(removalTraining([second, basic], 'other', '2026-12-01')).toBe('lapsed');
    expect(removalTraining([second], 'other', '2026-12-01')).toBe('none');
    // A basic training followed again starts afresh.
    const again = record('asbestos-training', '2026-03-01');
    expect(removalTraining([second, basic, again], 'other', '2026-12-01')).toBe('held');
  });
});

describe('AsbestosRemovalCard', () => {
  let fixture: ComponentFixture<AsbestosRemovalCard>;
  let http: HttpTestingController;
  let saved = 0;
  const URL = '/api/v1/work-orders/w1/asbestos-removal';
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const issues = (): (string | null)[] =>
    [...root().querySelectorAll('[data-issue]')].map((each) => each.getAttribute('data-issue'));

  async function open(removal: AsbestosRemoval | null, canEdit = true): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(AsbestosRemovalCard);
    fixture.componentRef.setInput('removal', removal);
    fixture.componentRef.setInput('canEdit', canEdit);
    fixture.componentRef.setInput('order', {
      id: 'w1',
      title: 'Roof',
      description: '',
      worksiteId: 's1',
      worksiteLabel: 'Harbour',
      plannedOn: PLANNED,
    });
    saved = 0;
    fixture.componentInstance.saved.subscribe(() => (saved += 1));
    await settle(fixture);
  }
  const type = async (name: string, value: string, event = 'input'): Promise<void> => {
    const field = must(root().querySelector<HTMLInputElement>(`#field-${name}`));
    field.value = value;
    field.dispatchEvent(new Event(event));
    await settle(fixture);
  };
  const button = (): HTMLButtonElement => must(root().querySelector<HTMLButtonElement>('button'));

  it('starts without a method and saves the notice', async () => {
    await open(null);
    expect(root().querySelector('[data-last-day]')).toBeNull();
    await type('removal-method', 'simple', 'change');
    await type('removal-sent', '2026-03-01');
    expect(button().disabled).toBe(true);
    await type('removal-start', PLANNED);
    await type('removal-reference', ' N-1 ');
    button().click();
    const sent = http.expectOne({ method: 'PUT', url: URL });
    expect(sent.request.body).toEqual({
      version: 0,
      method: 'simple',
      noticeSentOn: '2026-03-01',
      noticeStartOn: PLANNED,
      noticeReference: 'N-1',
      agreedOn: null,
    });
    sent.flush({});
    await settle(fixture);
    expect(saved).toBe(1);
  });

  it('shows the last day and what is open, and keeps what is typed when the page reads again', async () => {
    await open(REMOVAL);
    expect(root().querySelector('[data-last-day]')?.textContent).toContain('5 Mar 2099');
    expect(issues()).toEqual(['missing']);
    await type('removal-sent', '2026-03-01');
    fixture.componentRef.setInput('removal', { ...REMOVAL });
    await settle(fixture);
    expect(root().querySelector<HTMLInputElement>('#field-removal-sent')?.value).toBe('2026-03-01');
    button().click();
    await settle(fixture);
    http.expectNone(URL);
  });

  it('reads again after a stale version, and says when the choice is off', async () => {
    await open(REMOVAL);
    button().click();
    http.expectOne(URL).flush({ reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(saved).toBe(1);
    button().click();
    http.expectOne(URL).flush({ reason: 'choice-off' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(root().querySelector('[role="alert"]')?.textContent).toContain(
      'does not record its own asbestos removal',
    );
  });

  it('is read only for a supervisor', async () => {
    await open({ ...REMOVAL, noticeSentOn: '2099-03-01', noticeStartOn: '2099-03-19' }, false);
    expect(root().querySelector('form')).toBeNull();
    expect(root().textContent).toContain('Notice sent on 1 Mar 2099');
    expect(issues()).toEqual(['moved']);
  });
});
