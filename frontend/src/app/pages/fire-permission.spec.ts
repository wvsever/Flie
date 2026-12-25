import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { shiftDays } from '../shared/today';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import FirePermissionPageComponent from './fire-permission';
import {
  fireAdvice,
  NO_FIRE_PERMISSION,
  type FirePermission,
  type FirePermissionPage,
} from './fire-permission-rules';
import { SHEET_TEXT } from './fire-permission-text';

const PATH = '/api/v1/work-orders/w1/fire-permission';
const RECORD: FirePermission = {
  ...NO_FIRE_PERMISSION,
  workOrderId: 'w1',
  inBusiness: true,
  customerEmploys: 'yes',
  fireRisk: true,
  kinds: ['welding'],
  risks: 'Sparks behind the oven',
  version: 1,
  updatedByName: 'Alex',
  updatedAt: '2027-02-08T09:00:00.000Z',
};
const PAGE = (fields: Partial<FirePermissionPage> = {}): FirePermissionPage => ({
  workOrder: {
    id: 'w1',
    title: 'Replace a flue',
    worksiteId: 's1',
    worksiteLabel: 'Bakery (synthetic)',
    plannedOn: '2027-02-09',
    state: 'assigned',
    address: 'Mill Lane 4, 9000 Gent',
    country: 'BE',
  },
  record: null,
  otherContractors: false,
  ...fields,
});

describe('fireAdvice', () => {
  const business = { inBusiness: true, customerEmploys: 'yes', fireRisk: true } as const;
  it('says nothing for an unmarked order, and little for a private house', () => {
    expect(fireAdvice(NO_FIRE_PERMISSION, 'BE', false)).toEqual([]);
    expect(fireAdvice({ ...business, inBusiness: false }, 'BE', true)).toEqual([
      'fire.advice.home',
    ]);
  });
  it('follows whether the customer employs people there', () => {
    expect(fireAdvice(business, 'BE', false)).toEqual([
      'fire.advice.information',
      'fire.advice.permission',
    ]);
    expect(fireAdvice({ ...business, customerEmploys: 'no' }, 'BE', true)).toEqual([
      'fire.advice.noEmployees',
    ]);
    expect(fireAdvice({ ...business, customerEmploys: 'unknown' }, 'BE', false)[0]).toBe(
      'fire.advice.employsUnknown',
    );
  });
  it('asks the prevention adviser with a second contractor, and stays out of other countries', () => {
    expect(fireAdvice({ ...business, fireRisk: false }, 'BE', true)).toEqual([
      'fire.advice.otherContractors',
      'fire.advice.information',
    ]);
    expect(fireAdvice(business, 'NL', false)).toEqual(['fire.advice.abroad']);
  });
});

describe('FirePermissionPage', () => {
  let fixture: ComponentFixture<FirePermissionPageComponent>;
  let http: HttpTestingController;
  const root = () => fixture.nativeElement as HTMLElement;
  const sheet = () => root().querySelector('[data-fire-sheet]');
  const box = (label: string) =>
    must(
      [...root().querySelectorAll('label')]
        .find((each) => each.textContent.includes(label))
        ?.querySelector('input'),
    );

  async function open(page: FirePermissionPage, records: unknown[] = []): Promise<void> {
    TestBed.configureTestingModule({
      imports: [FirePermissionPageComponent],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    await TestBed.inject(I18n).loadPages();
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(FirePermissionPageComponent);
    fixture.componentRef.setInput('id', 'w1');
    fixture.detectChanges();
    http.expectOne(PATH).flush(page);
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/safety-records').flush({ records });
    await settle(fixture);
  }
  afterEach(() => {
    http.verify();
  });

  it('starts with two marks, and shows the rest only for a business that stays in use', async () => {
    await open(PAGE());
    expect(root().querySelectorAll('form input')).toHaveLength(2);
    expect(sheet()).toBeNull();
    box('can cause fire').click();
    await settle(fixture);
    expect(root().textContent).toContain('for businesses that employ people');
    expect(sheet()).toBeNull();
    box('that stays in use').click();
    await settle(fixture);
    expect(root().querySelector('#fire-signedOn')).not.toBeNull();
    expect(sheet()?.textContent).toContain('Bakery (synthetic), Mill Lane 4, 9000 Gent');
  });

  it('prints our part filled in and the customer’s part empty, in the customer’s language', async () => {
    await open(PAGE({ record: RECORD, otherContractors: true }));
    expect(sheet()?.textContent).toContain('Sparks behind the oven');
    expect(sheet()?.textContent).toContain('site rules may apply instead');
    const select = must(root().querySelector<HTMLSelectElement>('#fire-language'));
    select.value = 'nl';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(sheet()?.getAttribute('lang')).toBe('nl');
    expect(sheet()?.textContent).toContain('Vuurvergunning');
    expect(sheet()?.textContent).toContain('lassen');
    expect(sheet()?.textContent).toContain('9 februari 2027');
    // No validity or watching time is suggested.
    expect(sheet()?.textContent).toContain('Geldig van ____');
    for (const text of Object.values(SHEET_TEXT)) expect(text.signFire).toHaveLength(3);
  });

  it('puts a covering letter in front, which names the law only where it can apply', async () => {
    const letter = () => root().querySelector('[data-fire-letter]')?.textContent ?? '';
    await open(PAGE({ record: RECORD }));
    expect(letter()).toBe('');
    box('covering letter').click();
    await settle(fixture);
    expect(letter()).toContain('Replace a flue, Bakery (synthetic), Mill Lane 4, 9000 Gent');
    expect(letter()).toContain('On 9 February 2027');
    expect(letter()).toContain('sign part 3');
    expect(letter()).toContain('art. III.3-28');
    expect(letter()).not.toContain('{');
    // Before the sheet, so it prints first.
    expect(root().querySelector('.fire-print > :first-child')).toBe(
      root().querySelector('[data-fire-letter]'),
    );
    box('can cause fire').click();
    await settle(fixture);
    expect(letter()).not.toContain('part 3');
    expect(letter()).not.toContain('art. III.3-28');
    TestBed.resetTestingModule();
    await open(PAGE({ record: { ...RECORD, customerEmploys: 'no' } }));
    box('covering letter').click();
    await settle(fixture);
    expect(letter()).not.toContain('Code of well-being');
    TestBed.resetTestingModule();
    await open(PAGE({ record: RECORD, otherContractors: true }));
    box('covering letter').click();
    await settle(fixture);
    expect(letter()).toContain('rules for construction sites');
    expect(letter()).not.toContain('Code of well-being');
    for (const { letter: text } of Object.values(SHEET_TEXT)) {
      expect(text.planned).toMatch(/\{day\}.*\{work\}.*\{place\}/);
      expect(text.subject).toContain('{work}');
    }
  });

  it('saves from the version seen, and refers to the recorded risk assessment', async () => {
    await open(PAGE({ record: RECORD }), [
      { id: 'r2', kind: 'toolbox-talk', subject: 'Ladders', doneOn: '2027-02-02' },
      { id: 'r1', kind: 'risk-assessment', subject: 'Flue works', doneOn: '2027-02-01' },
    ]);
    must(
      [...root().querySelectorAll('button')].find((each) =>
        each.textContent.includes('Refer to the risk assessment'),
      ),
    ).click();
    await settle(fixture);
    must(root().querySelector('form')).dispatchEvent(new Event('submit'));
    const sent = http.expectOne({ method: 'PUT', url: PATH });
    expect(sent.request.body).toMatchObject({
      version: 1,
      kinds: ['welding'],
      risks: 'Sparks behind the oven',
    });
    const { measures } = sent.request.body as { measures: string };
    expect(measures).toContain('“Flue works”');
    expect(sent.request.body).not.toHaveProperty('updatedByName');
    sent.flush({ ...RECORD, measures, version: 2 });
    await settle(fixture);
    expect(root().querySelector('[role=status]')?.textContent).toContain('Saved.');
  });

  it('starts a crew message only when the work is planned today or tomorrow', async () => {
    const link = () => root().querySelector('a.btn[href="/sites/s1"]');
    await open(PAGE({ record: RECORD }));
    expect(link()).toBeNull();
    TestBed.resetTestingModule();
    const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Brussels' }).format(
      new Date(),
    );
    const { workOrder } = PAGE();
    await open(
      PAGE({ record: RECORD, workOrder: { ...workOrder, plannedOn: shiftDays(today, 1) } }),
    );
    expect(link()?.textContent).toContain('Write this to the crew');
  });

  it('shows what someone else saved first', async () => {
    await open(PAGE({ record: RECORD }));
    must(root().querySelector('form')).dispatchEvent(new Event('submit'));
    http
      .expectOne({ method: 'PUT', url: PATH })
      .flush({ reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http
      .expectOne({ method: 'GET', url: PATH })
      .flush(PAGE({ record: { ...RECORD, risks: 'Theirs', version: 2 } }));
    await settle(fixture);
    http.expectOne('/api/v1/worksites/s1/safety-records').flush({ records: [] });
    await settle(fixture);
    expect(root().querySelector('[role=alert]')?.textContent).toContain('Someone else saved');
    expect(root().querySelector<HTMLTextAreaElement>('#fire-risks')?.value).toBe('Theirs');
  });

  it('keeps photos of the signed paper only as a company choice, once it is saved', async () => {
    await open(PAGE({ record: RECORD, signedCopy: null }));
    expect(root().querySelector('#fire-copy-heading')).toBeNull();
    TestBed.resetTestingModule();
    await open(PAGE({ signedCopy: { photos: [], ready: true } }));
    expect(root().textContent).toContain('Save the fire permission first');
    expect(root().querySelector('input[type=file]')).toBeNull();
    TestBed.resetTestingModule();
    await open(PAGE({ record: RECORD, signedCopy: { photos: ['f1'], ready: true } }));
    expect(root().querySelector('img')?.getAttribute('src')).toBe(`${PATH}/photos/f1`);
    expect(root().querySelector('input[type=file]')).not.toBeNull();
    // Removing one reads the photos again and leaves what is typed.
    const risks = must(root().querySelector<HTMLTextAreaElement>('#fire-risks'));
    risks.value = 'Typed, not saved';
    risks.dispatchEvent(new Event('input'));
    vi.spyOn(window, 'confirm').mockReturnValue(true);
    must(root().querySelector<HTMLButtonElement>('flie-site-log-photos .link-button')).click();
    http.expectOne({ method: 'DELETE', url: `${PATH}/photos/f1` }).flush({ removed: true });
    await settle(fixture);
    http.expectOne(PATH).flush(PAGE({ record: RECORD, signedCopy: { photos: [], ready: true } }));
    await settle(fixture);
    expect(root().querySelector('img')).toBeNull();
    expect(risks.value).toBe('Typed, not saved');
  });
});
