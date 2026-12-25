import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { worksite } from '../testing/ready-check';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import Shortcomings from './shortcomings';
import {
  costTotals,
  shortcomingState,
  type Shortcoming,
  type ShortcomingParty,
} from './shortcoming-rules';

// BC86, ADR 0146. Every party, amount and defect is invented.
const TODAY = localToday('Europe/Brussels');
const API = '/api/v1';
const PLANNED = shiftDays(TODAY, -12);
const party: ShortcomingParty = {
  kind: 'employer',
  id: 'e1',
  name: 'Example Tiler',
  days: [{ date: PLANNED, people: 2 }],
  snags: [
    { id: 'n1', text: 'Bathroom: Loose tile', photos: 1 },
    { id: 'n2', text: 'Hall: Open joint', photos: 0 },
  ],
  lines: [],
};
const file: Shortcoming = {
  id: 'f1',
  worksiteId: 's1',
  siteLabel: 'Harbour Lane',
  employerId: 'e1',
  orderId: null,
  partyName: 'Example Tiler',
  agreed: 'Tiles in the bathroom',
  missing: 'Nobody came',
  since: PLANNED,
  proof: { days: party.days, snags: party.snags, lines: [] },
  termOn: shiftDays(TODAY, -1),
  sentOn: shiftDays(TODAY, -9),
  sentHow: 'registered',
  answer: null,
  closedOn: null,
  costs: [
    { description: 'Other tiler', amountCents: 340_000, minutes: null },
    { description: 'Own crew', amountCents: null, minutes: 720 },
  ],
  owedCents: 290_000,
  version: 1,
};

describe('shortcomingState', () => {
  it('has passed the day after the term, not on its last day', () => {
    const sent = { sentOn: '2027-03-02', termOn: '2027-03-12', closedOn: null };
    expect(shortcomingState(sent, '2027-03-12')).toBe('running');
    expect(shortcomingState(sent, '2027-03-13')).toBe('passed');
    expect(shortcomingState({ ...sent, sentOn: null }, '2027-03-13')).toBe('draft');
    expect(shortcomingState({ ...sent, termOn: null }, '2027-03-13')).toBe('sent');
    expect(shortcomingState({ ...sent, closedOn: '2027-03-13' }, '2027-03-13')).toBe('closed');
  });

  it('adds up amounts and hours apart', () => {
    expect(costTotals(file.costs ?? [])).toEqual({ amountCents: 340_000, minutes: 720 });
  });
});

async function render(files: readonly Shortcoming[], canManage: boolean) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(Shortcomings);
  const root = fixture.nativeElement as HTMLElement;
  const answer = async (path: string, body: object): Promise<void> => {
    http.expectOne({ method: 'GET', url: `${API}${path}` }).flush(body);
    await settle(fixture);
  };
  fixture.detectChanges();
  await settle(fixture);
  await answer('/worksites', { worksites: [worksite('s1', 'Harbour Lane')] });
  await answer('/shortcomings', { canManage, files });
  const text = (selector = ''): string =>
    ((selector === '' ? root : root.querySelector(selector))?.textContent ?? '').replace(
      /\s+/g,
      ' ',
    );
  const click = async (name: string): Promise<void> => {
    const button = [...root.querySelectorAll('button')].find((one) =>
      one.textContent.trim().startsWith(name),
    );
    if (button === undefined) throw new Error(name);
    button.click();
    fixture.detectChanges();
    await settle(fixture);
  };
  const fill = async (id: string, value: string, event = 'input'): Promise<void> => {
    const field = root.querySelector<HTMLInputElement>(`#field-${id}`);
    if (field === null) throw new Error(id);
    field.value = value;
    field.dispatchEvent(new Event(event));
    fixture.detectChanges();
    await settle(fixture);
  };
  return { http, root, fixture, answer, text, click, fill };
}
const PARTIES = '/worksites/s1/shortcoming-parties';

describe('Shortcomings', () => {
  it('drafts the notice with both defects, the planned day and the term', async () => {
    const page = await render([file], true);
    expect(page.text('[data-file] .badge')).toContain('Term passed');
    await page.click('Example Tiler');
    await page.answer(PARTIES, { parties: [party] });
    expect(page.text('[data-costs]')).toContain('3,400.00');
    expect(page.text('[data-costs]')).toContain('12:00 own hours');
    expect(page.text('[data-costs]')).toContain('2,900.00');
    expect(page.text('[data-costs]')).toContain('does not say whether you may');

    await page.click('Formal notice');
    const notice = page.text('.office-paper');
    for (const part of [
      'FORMAL NOTICE. Site: Harbour Lane',
      'Bathroom: Loose tile (photos: 1)',
      'Hall: Open joint',
      'people planned: 2',
      'you formal notice and demand',
    ])
      expect(notice).toContain(part);
  });

  it('shows the condition of the law above a draft to replace the party', async () => {
    const page = await render([file], true);
    await page.click('Example Tiler');
    await page.answer(PARTIES, { parties: [party] });
    await page.click('Replace this party');
    const condition = page.root.querySelector('[data-condition]');
    expect(condition?.textContent).toContain('art. 5.85');
    expect(condition?.textContent).toContain('ask your adviser first');
    const paper = page.root.querySelector('.office-paper');
    expect(
      condition !== null &&
        paper !== null &&
        condition.compareDocumentPosition(paper) === Node.DOCUMENT_POSITION_FOLLOWING,
    ).toBe(true);
    await page.fill('reasonf1', 'The roof is open');
    expect(page.text('.office-paper')).toContain('The roof is open');
  });

  it('lets a supervisor start a file without the term or the amounts', async () => {
    const page = await render([], false);
    expect(page.root.querySelector('#field-term')).toBeNull();
    await page.fill('site', 's1', 'change');
    await page.answer(PARTIES, { parties: [party] });
    await page.fill('party', 'e1', 'change');
    await page.fill('missing', 'Nobody came');
    await page.fill('since', PLANNED);
    page.root.querySelectorAll<HTMLInputElement>('input[type=checkbox]').forEach((box) => {
      box.click();
    });
    await page.click('Save');
    const sent = page.http.expectOne({ method: 'POST', url: `${API}/shortcomings` });
    expect(sent.request.body).toMatchObject({
      worksiteId: 's1',
      employerId: 'e1',
      orderId: null,
      missing: 'Nobody came',
      since: PLANNED,
      days: [PLANNED],
      snagIds: ['n1', 'n2'],
      linePositions: [],
    });
    expect(sent.request.body).not.toHaveProperty('owedCents');
    sent.flush({ file, replayed: false });
    await settle(page.fixture);
    await page.answer('/shortcomings', { canManage: false, files: [] });
  });

  it('sends the costs and what is owed against the version read', async () => {
    const page = await render([file], true);
    await page.click('Example Tiler');
    await page.answer(PARTIES, { parties: [party] });
    await page.fill('owedf1', '2500,50');
    await page.click('Save');
    const sent = page.http.expectOne({ method: 'PUT', url: `${API}/shortcomings/f1` });
    expect(sent.request.body).toMatchObject({
      version: 1,
      owedCents: 250_050,
      costs: file.costs,
      termOn: file.termOn,
      sentHow: 'registered',
    });
    sent.flush({ file });
    await settle(page.fixture);
    await page.answer('/shortcomings', { canManage: true, files: [file] });
    expect(page.text()).toContain('Saved.');
    await page.fill('owedf1', 'much');
    expect(page.text()).toContain('Check the amounts');
  });
});
