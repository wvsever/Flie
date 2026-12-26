import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import type { WageNotice, WageNoticeAnswer } from './wage-notice-rules';
import { WageNotices } from './wage-notices';

// BC46, ADR 0098: an inspector's notice about unpaid wages; synthetic data.
const PATH = '/api/v1/wage-notices';
const today = localToday('Europe/Brussels');
const NOTICE: WageNotice = {
  id: 'n1',
  companyName: 'Zinc (synthetic)',
  companyNumber: '0876543270',
  receivedOn: shiftDays(today, -3),
  liabilityFrom: null,
  liabilityUntil: null,
  reference: null,
  postedOn: null,
  version: 2,
};
const ANSWER: WageNoticeAnswer = {
  notices: [NOTICE],
  companies: [
    {
      name: 'Zinc (synthetic)',
      companyNumber: '0876543270',
      projectId: 'p1',
      projectLabel: 'Town hall',
      direct: false,
    },
  ],
  employers: [{ id: 'e1', name: 'Zinc (synthetic)', companyNumber: null }],
};

describe('WageNotices (BC46)', () => {
  let fixture: ComponentFixture<WageNotices>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (): string => root().textContent.replace(/\s+/g, ' ');
  const click = async (label: string): Promise<void> => {
    const found = [...root().querySelectorAll('button')].find((b) =>
      (b.getAttribute('aria-label') ?? b.textContent.trim()).startsWith(label),
    );
    if (found === undefined) throw new Error(`no button ${label}`);
    found.click();
    await settle(fixture);
  };
  const set = (selector: string, value: string, type = 'input'): void => {
    const field = root().querySelector<HTMLInputElement>(selector);
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(type));
    fixture.detectChanges();
  };
  const answer = async (value: WageNoticeAnswer): Promise<void> => {
    http.expectOne(PATH).flush(value);
    await settle(fixture);
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(WageNotices);
    fixture.detectChanges();
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('shows both start days, the project and the copy to put up', async () => {
    await answer(ANSWER);
    expect(text()).toContain('if Saturday counts');
    expect(text()).toContain('Talk to your adviser before');
    expect(text()).toContain('Town hall');
    expect(text()).not.toContain('you can already be liable');
    expect(text()).toContain('interest runs from the fifth working day');
    expect(text()).toContain('Put up a copy of the notice where the works are done.');
  });

  it('gives no 14 working days or one year for a company hired directly', async () => {
    const hired = ANSWER.companies.map((company) => ({ ...company, direct: true }));
    await answer({ ...ANSWER, companies: hired });
    expect(text()).toContain('you can already be liable for the wages for your works');
    expect(text()).toContain('Talk to your adviser now');
    expect(text()).not.toContain('if Saturday counts');
    expect(text()).not.toContain('It lasts one year at most');
    expect(text()).not.toContain('Talk to your adviser before');
  });

  it('shows both rules for a company in no recorded chain', async () => {
    await answer({ ...ANSWER, companies: [] });
    expect(text()).toContain('if Saturday counts');
    expect(text()).toContain('you can already be liable for the wages for your works');
    expect(text()).toContain('Talk to your adviser now');
  });

  it('follows the period the notice names, and says when it has begun', async () => {
    await answer({
      ...ANSWER,
      notices: [
        {
          ...NOTICE,
          receivedOn: shiftDays(today, -60),
          liabilityFrom: shiftDays(today, -20),
          liabilityUntil: shiftDays(today, 100),
          postedOn: shiftDays(today, -59),
        },
      ],
    });
    expect(text()).not.toContain('if Saturday counts');
    expect(text()).toContain('That day has come.');
    expect(text()).toContain('Copy put up on');
  });

  it('records a notice, and fills in the number of a company on record', async () => {
    await answer({ ...ANSWER, notices: [] });
    await click('Record a notice');
    set('[name="companyName"]', 'Zinc (synthetic)');
    set('[name="receivedOn"]', today);
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    const request = http.expectOne(({ method }) => method === 'PUT');
    expect(request.request.body).toEqual({
      version: 0,
      companyName: 'Zinc (synthetic)',
      companyNumber: '0876.543.270',
      receivedOn: today,
      liabilityFrom: null,
      liabilityUntil: null,
      reference: null,
      postedOn: null,
    });
    request.flush({ notice: NOTICE });
    await settle(fixture);
    await answer(ANSWER);
    expect(root().querySelector('form')).toBeNull();
    expect(root().querySelectorAll('article')).toHaveLength(1);
  });

  it('shows the hours of the month asked last', async () => {
    await answer(ANSWER);
    const months = [...root().querySelectorAll<HTMLOptionElement>('[name="month"] option')].map(
      ({ value }) => value,
    );
    set('[name="month"]', months[1] ?? '', 'change');
    set('[name="month"]', months[2] ?? '', 'change');
    const asked = (month: string | undefined) =>
      http.expectOne(`${PATH}/hours?employerId=e1&month=${month ?? ''}`);
    const line = { workerId: 'w1', workerName: 'Kim (synthetic)', siteLabel: null };
    asked(months[2]).flush({ hours: [{ ...line, minutes: 150 }] });
    asked(months[1]).flush({ hours: [{ ...line, minutes: 999 }] });
    await settle(fixture);
    const shown = root().querySelector('[role=status]')?.textContent;
    expect(shown).toContain('Kim (synthetic)');
    expect(shown).toContain('no site');
    expect(shown).toContain('2:30');
  });

  it('says when no employer on record fits, and removes a notice', async () => {
    await answer({ ...ANSWER, employers: [], companies: [] });
    expect(text()).toContain('In no active project');
    expect(text()).toContain('Flie holds no time');
    await click('Remove');
    http.expectOne({ method: 'DELETE', url: `${PATH}/n1` }).flush({ removed: true });
    await settle(fixture);
    await answer({ ...ANSWER, notices: [] });
    expect(text()).toContain('No notice recorded.');
  });
});
