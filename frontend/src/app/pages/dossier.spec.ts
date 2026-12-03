import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import type { DossierAnswer, DossierDocument, Employer, Worker } from '../api/models';
import { settle } from '../testing/settle';
import { localToday, shiftDays } from '../shared/today';
import { Dossier } from './dossier';

const TODAY = localToday('Europe/Brussels');
const OWN: Employer = {
  id: 'e0',
  displayName: 'Synthetic Builders',
  ownCompany: true,
  state: 'active',
  version: 1,
};
const SUB: Employer = {
  id: 'e1',
  displayName: 'Roofing (synthetic)',
  ownCompany: false,
  state: 'active',
  version: 1,
};

const worker = (
  id: string,
  name: string,
  employerId: string,
  posting: 'unknown' | 'posted',
): Worker => ({
  id,
  displayName: name,
  userId: null,
  active: true,
  erased: false,
  version: 1,
  engagements: [
    {
      id: `g-${id}`,
      workerId: id,
      employerId,
      startsOn: '2026-01-01',
      endsOn: null,
      postingStatus: posting,
      postingNote: null,
      version: 3,
    },
  ],
});

const document = (over: Partial<DossierDocument>): DossierDocument => ({
  id: crypto.randomUUID(),
  workerId: null,
  employerId: null,
  kind: 'a1',
  label: null,
  reference: null,
  issuingCountry: null,
  validFrom: '2026-01-01',
  validUntil: null,
  note: null,
  checkedOn: null,
  checkedBy: null,
  withdrawnOn: null,
  version: 1,
  ...over,
});

async function render(dossier: DossierAnswer) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(Dossier);
  fixture.detectChanges();
  await settle(fixture);
  const answer = () => {
    http.expectOne('/api/v1/employers').flush({ employers: [OWN, SUB] });
    http.expectOne('/api/v1/workers').flush({
      workers: [
        worker('w1', 'Piotr (synthetic)', SUB.id, 'posted'),
        worker('w2', 'Sam (synthetic)', OWN.id, 'unknown'),
      ],
    });
    http.expectOne('/api/v1/dossier').flush(dossier);
  };
  answer();
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const text = (): string => root.textContent.replace(/\s+/g, ' ');
  return { fixture, http, root, text, answer };
}

describe('Dossier', () => {
  it('shows each employer with its workers, how their documents stand and what to ask the adviser', async () => {
    const { text, root } = await render({
      documents: [
        document({
          workerId: 'w1',
          reference: 'SYNTH-A1-1',
          issuingCountry: 'PL',
          validUntil: shiftDays(TODAY, 10),
        }),
        document({
          employerId: 'e1',
          kind: 'liability-insurance',
          validUntil: shiftDays(TODAY, -1),
        }),
      ],
      onwardSubcontracting: [{ employerId: 'e1', projectId: 'p1', projectLabel: 'Harbour Lane' }],
    });
    const headings = [...root.querySelectorAll('h2')].map((h) => h.textContent.trim());
    // Subcontractors first, the company itself last.
    expect(headings[0]).toBe('Roofing (synthetic)');
    expect(text()).toContain('Documents ending within 30 days: 1. Ended: 1.');
    expect(text()).toContain('Hires further subcontractors on: Harbour Lane.');
    expect(text()).toContain('A1 certificate Ends soon');
    expect(text()).toContain('SYNTH-A1-1 · issued in Poland');
    expect(text()).toContain('Liability insurance Ended');
    expect(text()).toContain(
      'Posted to Belgium, with no current Limosa declaration recorded. Ask your adviser whether one is needed.',
    );
    // Never says a document is missing or required.
    expect(text().toLowerCase()).not.toContain('missing');
    expect(text()).toContain('Flie sends nothing');
  });

  it('records a posting status, with the adviser’s reason for an exemption', async () => {
    const { fixture, http, root, answer } = await render({
      documents: [],
      onwardSubcontracting: [],
    });
    const select = root.querySelector<HTMLSelectElement>(
      'form[aria-label="How Sam (synthetic) is engaged"] select',
    );
    if (select === null) throw new Error('no select');
    select.value = 'exempt';
    select.dispatchEvent(new Event('change'));
    await settle(fixture);
    const note = root.querySelector<HTMLInputElement>('input[name=postingNote]');
    if (note === null) throw new Error('no note');
    note.value = 'Adviser: assembly under eight days';
    note.dispatchEvent(new Event('input'));
    await settle(fixture);
    const form = select.closest('form');
    form?.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
    await settle(fixture);
    const sent = http.expectOne('/api/v1/engagements/g-w2/posting');
    expect(sent.request.method).toBe('PUT');
    expect(sent.request.body).toEqual({
      version: 3,
      postingStatus: 'exempt',
      postingNote: 'Adviser: assembly under eight days',
    });
    sent.flush({});
    await settle(fixture);
    answer();
    await settle(fixture);
  });

  it('adds a document for a worker, with today as the day the original was seen', async () => {
    const { fixture, http, root } = await render({ documents: [], onwardSubcontracting: [] });
    const forms = [...root.querySelectorAll<HTMLFormElement>('form[aria-label="Add a document"]')];
    // The subcontractor's documents, then Piotr's.
    const form = forms[1];
    if (form === undefined) throw new Error('no form');
    const kind = form.querySelector<HTMLSelectElement>('select[name=kind]');
    if (kind === null) throw new Error('no kind');
    kind.value = 'limosa';
    kind.dispatchEvent(new Event('change'));
    const reference = form.querySelector<HTMLInputElement>('input[name=reference]');
    if (reference === null) throw new Error('no reference');
    reference.value = 'SYNTH-L1-7';
    reference.dispatchEvent(new Event('input'));
    const checked = form.querySelector<HTMLInputElement>('input[name=newChecked]');
    if (checked === null) throw new Error('no checkbox');
    checked.checked = true;
    checked.dispatchEvent(new Event('change'));
    await settle(fixture);
    form.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
    await settle(fixture);
    const sent = http.expectOne('/api/v1/dossier-documents');
    expect(sent.request.body).toMatchObject({
      workerId: 'w1',
      kind: 'limosa',
      reference: 'SYNTH-L1-7',
      issuingCountry: null,
      validFrom: TODAY,
      checkedOn: TODAY,
    });
    sent.flush({ reason: 'too-many-documents' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(root.textContent).toContain('At most 20 documents per worker or company.');
    http.verify();
  });
});
