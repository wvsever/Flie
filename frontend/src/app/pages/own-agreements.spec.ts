import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { OwnAgreements, type OwnAgreement } from './own-agreements';

// BC30, ADR 0074 amendment of 24 December 2026: agreements the company adds; synthetic data.
const PATH = '/api/v1/company-agreements';
const ONE: OwnAgreement = {
  id: 'a1',
  title: 'Travel time (synthetic)',
  number: 'EX-0001/CO/124',
  concludedOn: '2026-07-02',
  startsOn: '2026-07-02',
  endsOn: null,
  noticeOn: null,
  decreeSignedOn: null,
  decreePublishedOn: null,
};

describe('OwnAgreements (BC30)', () => {
  let fixture: ComponentFixture<OwnAgreements>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (selector: string): string => root().querySelector(selector)?.textContent ?? '';

  async function answer(agreements: readonly OwnAgreement[]): Promise<void> {
    http.expectOne({ method: 'GET', url: PATH }).flush({ agreements });
    await settle(fixture);
  }

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ['Date'], now: new Date('2026-12-24T09:00:00Z') });
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(OwnAgreements);
    fixture.detectChanges();
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
    vi.useRealTimers();
  });

  it('works out from when one binds, from a notice, from a decree and with neither', async () => {
    await answer([
      { ...ONE, noticeOn: '2026-09-01' },
      {
        ...ONE,
        id: 'a2',
        number: 'EX-0002/CO/124',
        decreeSignedOn: '2027-06-01',
        decreePublishedOn: '2027-08-01',
      },
      { ...ONE, id: 'a3', number: null, endsOn: '2027-01-31' },
    ]);
    expect(text('[data-own-agreement="EX-0001/CO/124"]')).toContain('from 16 September 2026');
    // A decree works back at most one year before its publication.
    expect(text('[data-own-agreement="EX-0002/CO/124"]')).toContain('from 1 August 2026');
    const none = text('[data-own-agreement="Travel time (synthetic)"]');
    expect(none).toContain('art. 19');
    expect(none).toContain('Ends soon');
    expect(none).toContain('Concluded on 2 July 2026');
  });

  it('adds one with empty days as unknown, and keeps the form when it is refused', async () => {
    await answer([]);
    expect(text('.rows')).toContain('No agreement added.');
    const type = (name: string, value: string): void => {
      const input = root().querySelector<HTMLInputElement>(`[name="${name}"]`);
      if (input === null) throw new Error(`no ${name}`);
      input.value = value;
      input.dispatchEvent(new Event('input'));
    };
    const submit = () => {
      root().querySelector('form')?.dispatchEvent(new Event('submit'));
      return http.expectOne({ method: 'POST', url: PATH });
    };
    type('title', 'Travel time (synthetic)');
    type('concludedOn', '2026-07-02');
    submit().flush(
      { status: 422, field: 'startsOn', reason: 'required' },
      { status: 422, statusText: 'Unprocessable Content' },
    );
    await settle(fixture);
    await answer([]);
    expect(text('[role="alert"]')).toContain('the day it starts');
    expect(root().querySelector<HTMLInputElement>('[name="title"]')?.value).toBe(
      'Travel time (synthetic)',
    );
    type('startsOn', '2026-07-02');
    const post = submit();
    expect(post.request.body).toMatchObject({
      title: 'Travel time (synthetic)',
      number: '',
      concludedOn: '2026-07-02',
      startsOn: '2026-07-02',
      endsOn: null,
      decreeSignedOn: null,
    });
    post.flush({ agreement: ONE, replayed: false });
    await settle(fixture);
    await answer([ONE]);
    expect(text('[role="status"]')).toContain('Added: Travel time (synthetic).');
    expect(root().querySelector<HTMLInputElement>('[name="title"]')?.value).toBe('');
  });

  it('removes one', async () => {
    await answer([ONE]);
    root()
      .querySelector<HTMLButtonElement>('[aria-label="Remove Travel time (synthetic)"]')
      ?.click();
    http.expectOne({ method: 'DELETE', url: `${PATH}/a1` }).flush({ removed: true });
    await settle(fixture);
    await answer([]);
    expect(text('[role="status"]')).toContain('Removed: Travel time (synthetic).');
  });
});
