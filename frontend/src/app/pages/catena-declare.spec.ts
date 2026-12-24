import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import type { CatenaChain, CatenaSubmission, ChainParty } from '../api/models';
import { settle } from '../testing/settle';
import { CatenaDeclare } from './catena-declare';

const party = (over: Partial<ChainParty>): ChainParty => ({
  id: 'm',
  projectId: 'p1',
  parentId: null,
  role: 'main-contractor',
  name: 'Synthetic Builders',
  companyNumber: '0123456749',
  ownCompany: true,
  contractValueExclVatCents: null,
  startsOn: null,
  endsOn: null,
  declarationStatus: 'not-declared',
  declarationReference: null,
  declaredOn: null,
  declarationNote: null,
  instructionsClause: false,
  instructionsClauseOn: null,
  instructionsClauseReference: null,
  version: 1,
  ...over,
});
const MAIN = party({});
const TILER = party({
  id: 't',
  parentId: 'm',
  role: 'subcontractor',
  name: 'Synthetic Tiler',
  companyNumber: '0987654300',
  ownCompany: false,
  startsOn: '2027-01-04',
});
const company = (companyNumber: string) => ({ name: 'X', companyNumber, foreignNumber: null });
const line = (over: Partial<CatenaChain['relationships']['items'][number]>) => ({
  id: 'a',
  parentId: null,
  contractReference: '1Y1SYNTHCAT01/1',
  company: company('0123456749'),
  startsOn: '2026-11-02',
  endsOn: null,
  ...over,
});
const chain = (contractor = '0123456749', relationships = [line({})]): CatenaChain => ({
  declaration: {
    reference: '1Y1SYNTHCAT01',
    status: 'active',
    sector: null,
    purpose: 'specific',
    place: null,
    client: null,
    startsOn: null,
    endsOn: null,
  },
  contracts: {
    total: 1,
    items: [
      {
        reference: '1Y1SYNTHCAT01/1',
        status: null,
        contractor: company(contractor),
        startsOn: null,
        endsOn: null,
        amountCents: null,
      },
    ],
  },
  relationships: { total: relationships.length, items: relationships },
});
const SENT: CatenaSubmission = {
  id: 's1',
  partyId: 't',
  contractReference: '1Y1SYNTHCAT01/1',
  startsOn: '2027-01-04',
  endsOn: null,
  state: 'declared',
  failure: null,
  relationshipId: 'a.b',
  createdAt: '2026-12-24T09:00:00.000Z',
};
const PATH = '/api/v1/projects/p1/catena-submissions';
const LOOK = '/api/v1/catena-submissions/s1/look-up';
const label = (text: string) => ({ nl: text, fr: text, de: text, en: text });
const CODES = {
  outcome: 'codes',
  codes: {
    activities: [
      { code: 'tiling', labels: label('Tiling') },
      { code: 'unnamed', labels: { nl: null, fr: null, de: null, en: null } },
    ],
    risks: [{ code: 'asbestos', labels: label('Asbestos') }],
  },
};

describe('CatenaDeclare (BC33, ADR 0187)', () => {
  let fixture: ComponentFixture<CatenaDeclare>;
  let http: HttpTestingController;
  let changes: number;

  const page = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (): string => page().textContent.replace(/\s+/g, ' ');
  const button = (name: string): HTMLButtonElement | undefined =>
    [...page().querySelectorAll('button')].find((item) => item.textContent.trim() === name);
  const press = async (name: string): Promise<void> => {
    const found = button(name);
    if (found === undefined) throw new Error(`No button ${name}`);
    found.click();
    await settle(fixture);
  };
  const list = async (submissions: readonly CatenaSubmission[], canDeclare = true) => {
    http.expectOne({ method: 'GET', url: PATH }).flush({ canDeclare, submissions });
    await settle(fixture);
  };
  async function show(
    submissions: readonly CatenaSubmission[],
    { canDeclare = true, read = chain() }: { canDeclare?: boolean; read?: CatenaChain | null } = {},
  ): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    changes = 0;
    fixture = TestBed.createComponent(CatenaDeclare);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.componentRef.setInput('parties', [MAIN, TILER]);
    fixture.componentRef.setInput('chain', read);
    fixture.componentRef.setInput('missing', read === null ? [] : [TILER]);
    fixture.componentInstance.changed.subscribe(() => (changes += 1));
    await settle(fixture);
    await list(submissions, canDeclare);
  }
  async function fill(): Promise<void> {
    await press('Declare in Catena');
    http.expectOne('/api/v1/catena-codes').flush(CODES);
    await settle(fixture);
    page().querySelector<HTMLInputElement>('fieldset input')?.click();
    await settle(fixture);
  }
  afterEach(() => {
    http.verify();
  });

  it('shows nothing where the installation cannot declare', async () => {
    await show([], { canDeclare: false });
    expect(text().trim()).toBe('');
  });

  it('shows what will be sent, sends it after a yes, and tells the page', async () => {
    await show([]);
    await press('Declare in Catena');
    http.expectOne('/api/v1/catena-codes').flush(CODES);
    await settle(fixture);
    // RSZ's code stands in where it gives no word.
    expect(text()).toContain('unnamed');
    await press('Check before sending');
    expect(page().querySelector('[role="alert"]')?.textContent).toContain('at least one activity');
    page().querySelector<HTMLInputElement>('fieldset input')?.click();
    await press('Check before sending');
    expect(text()).toContain(
      'Tell RSZ that Synthetic Builders hired Synthetic Tiler (0987.654.300) for the works declared as 1Y1SYNTHCAT01?',
    );
    expect(text()).toContain('from 4 Jan 2027');
    expect(text()).toContain('cannot take it back');
    await press('Yes, declare it');
    const request = http.expectOne({ method: 'POST', url: PATH });
    expect(request.request.body).toMatchObject({
      partyId: 't',
      reference: '1Y1SYNTHCAT01',
      parentId: 'a',
      startsOn: '2027-01-04',
      endsOn: null,
      activities: ['tiling'],
      risks: [],
    });
    request.flush({ outcome: 'recorded', submission: SENT });
    await settle(fixture);
    await list([SENT]);
    expect(text()).toContain('Synthetic Tiler: declared, contract 1Y1SYNTHCAT01/1.');
    expect(button('Declare in Catena')).toBeUndefined();
    expect(changes).toBe(1);
  });

  it('repeats the same request after a lost connection, and words a refusal', async () => {
    await show([]);
    await fill();
    await press('Check before sending');
    await press('Yes, declare it');
    const first = http.expectOne({ method: 'POST', url: PATH });
    first.error(new ProgressEvent('error'));
    await settle(fixture);
    await press('Yes, declare it');
    const second = http.expectOne({ method: 'POST', url: PATH });
    expect(second.request.body).toEqual(first.request.body);
    second.flush({ reason: 'required', field: 'endsOn' }, { status: 422, statusText: 'Invalid' });
    await settle(fixture);
    expect(page().querySelector('[role="alert"]')?.textContent).toContain('asks for the last day');
    // Another day is another request.
    await press('Change something');
    const end = page().querySelector<HTMLInputElement>('input[name="endsOn"]');
    if (end === null) throw new Error('no last day');
    end.value = '2027-02-26';
    end.dispatchEvent(new Event('input'));
    await press('Check before sending');
    await press('Yes, declare it');
    const third = http.expectOne({ method: 'POST', url: PATH });
    expect((third.request.body as { id: string }).id).not.toBe(
      (first.request.body as { id: string }).id,
    );
    third.flush({ outcome: 'failed', failure: { kind: 'unavailable', note: 'timeout' } });
    await settle(fixture);
    expect(text()).toContain('nothing was sent');
    expect(changes).toBe(0);
  });

  it('never calls an unanswered one declared, and lets a person link or rule it out', async () => {
    const open: CatenaSubmission = {
      ...SENT,
      state: 'unconfirmed',
      failure: 'timeout',
      relationshipId: null,
    };
    await show([open], { read: null });
    expect(text()).toContain('may or may not be declared');
    await press('Look it up');
    http.expectOne(LOOK).flush({ outcome: 'found', found: [] });
    await settle(fixture);
    await press('It is not there');
    const absent = http.expectOne(LOOK);
    expect(absent.request.body).toEqual({ absent: true });
    absent.flush({ reason: 'too-soon' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(text()).toContain('less than ten minutes ago');
    await press('Look it up');
    http.expectOne(LOOK).flush({ outcome: 'found', found: [line({ id: 'a.b' })] });
    await settle(fixture);
    await press('That is this one');
    const linked = http.expectOne(LOOK);
    expect(linked.request.body).toEqual({ relationshipId: 'a.b' });
    linked.flush({ outcome: 'recorded', submission: SENT });
    await settle(fixture);
    await list([SENT]);
    expect(changes).toBe(1);
  });

  it('says why a company cannot be declared here', async () => {
    await show([], { read: chain('0876543270') });
    expect(text()).toContain('Only the contractor that declared these works');
    expect(button('Declare in Catena')).toBeUndefined();
  });

  it('asks for the hirer first, and which line when it has two', async () => {
    await show([], { read: chain('0123456749', [line({ company: company('0876543270') })]) });
    expect(text()).toContain('declare that one first');
    fixture.componentRef.setInput('chain', chain('0123456749', [line({}), line({ id: 'c' })]));
    await settle(fixture);
    await fill();
    expect(page().querySelectorAll('select[name="parent"] option')).toHaveLength(2);
  });
});
