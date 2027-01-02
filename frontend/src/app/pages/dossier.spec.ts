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
  temporaryAgency: false,
  state: 'active',
  version: 1,
};
const SUB: Employer = {
  id: 'e1',
  displayName: 'Roofing (synthetic)',
  ownCompany: false,
  temporaryAgency: false,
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

interface Extra {
  readonly workers?: readonly Worker[];
  readonly numbers?: readonly { employerId: string; kind: 'enterprise'; number: string }[];
  readonly checks?: readonly Record<string, unknown>[];
  readonly counterparties?: readonly Record<string, unknown>[];
  readonly projects?: readonly Record<string, unknown>[];
  readonly choices?: Readonly<Record<string, boolean>>;
}

async function render(dossier: DossierAnswer, extra: Extra = {}) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(Dossier);
  fixture.detectChanges();
  await settle(fixture);
  const answer = (dossierNow: DossierAnswer = dossier) => {
    http.expectOne('/api/v1/employers').flush({ employers: [OWN, SUB] });
    http.expectOne('/api/v1/workers').flush({
      workers: extra.workers ?? [
        worker('w1', 'Piotr (synthetic)', SUB.id, 'posted'),
        worker('w2', 'Sam (synthetic)', OWN.id, 'unknown'),
      ],
    });
    http.expectOne('/api/v1/dossier').flush(dossierNow);
    http.expectOne('/api/v1/safety').flush({
      qualifications: [],
      requirements: [],
      temporaryMobile: [],
      firstSiteDays: [],
      profiles: [],
    });
  };
  answer();
  http.expectOne('/api/v1/company-choices').flush({ equipmentRegister: true, ...extra.choices });
  // Read once, only to show each subcontractor's latest withholding check.
  http.expectOne('/api/v1/official-identifiers').flush({
    workers: [],
    employers: extra.numbers ?? [],
    sites: [],
    canStoreNationalNumbers: true,
  });
  http.expectOne('/api/v1/withholding-checks').flush({
    checks: extra.checks ?? [],
    counterparties: extra.counterparties ?? [],
    projects: extra.projects ?? [],
    staleAfterDays: 7,
    settingsVersion: 0,
  });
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
    expect(root.querySelector('a[href="/equipment-inspections"]')).not.toBeNull();
    expect(root.querySelector('a[href="/accidents"]')).toBeNull();
    // Subcontractors first, the company itself last.
    expect(headings[0]).toBe('Roofing (synthetic)');
    expect(text()).toContain(
      'Documents ending within 30 days (work permits: 120 days): 1. Ended: 1.',
    );
    expect(text()).toContain('Hires further subcontractors on: Harbour Lane.');
    expect(text()).toContain('A1 certificate Ends soon');
    expect(text()).toContain('SYNTH-A1-1 · issued in Poland');
    expect(text()).toContain('Liability insurance Ended');
    expect(text()).toContain(
      'Posted to Belgium, with no current Limosa declaration recorded. A Limosa declaration is due before a posted worker starts unless an exemption applies, and your company must report a worker who cannot show the receipt (the L-1 form). For an A1, ask your adviser.',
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

  it('says how long a Limosa declaration can run, not beside one that fits or has ended', async () => {
    const limosa = (validFrom: string, validUntil: string | null) =>
      document({ workerId: 'w1', kind: 'limosa', validFrom, validUntil });
    const { root } = await render({
      documents: [
        limosa(shiftDays(TODAY, -10), null),
        limosa(shiftDays(TODAY, -10), shiftDays(TODAY, 300)),
        limosa(shiftDays(TODAY, -1000), shiftDays(TODAY, -1)),
      ],
      onwardSubcontracting: [],
    });
    const hints = root.querySelectorAll('[data-limosa-months]');
    expect(hints).toHaveLength(1);
    expect(hints[0]?.textContent).toContain('at most 24 months');
  });

  it('adds a ten-year insurance for a company, with its insurer and policy (BC36)', async () => {
    const { fixture, http, root } = await render({ documents: [], onwardSubcontracting: [] });
    const form = root.querySelector<HTMLFormElement>('form[aria-label="Add a document"]');
    if (form === null) throw new Error('no form');
    const kind = form.querySelector<HTMLSelectElement>('select[name=kind]');
    if (kind === null) throw new Error('no kind');
    expect(form.querySelector('input[name=label]')).toBeNull();
    kind.value = 'ten-year-insurance';
    kind.dispatchEvent(new Event('change'));
    await settle(fixture);
    expect(form.textContent).toContain('Act of 31 May 2017, art. 12');
    expect(form.textContent).toContain('Insurer and its company number (optional)');
    expect(form.textContent).toContain('Policy number (optional)');
    const label = form.querySelector<HTMLInputElement>('input[name=label]');
    if (label === null) throw new Error('no label');
    label.value = 'Synthetic Insurer';
    label.dispatchEvent(new Event('input'));
    form.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
    await settle(fixture);
    const sent = http.expectOne('/api/v1/dossier-documents');
    expect(sent.request.body).toMatchObject({
      kind: 'ten-year-insurance',
      label: 'Synthetic Insurer',
      issuingCountry: null,
    });
    sent.flush({ reason: 'too-many-documents' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.verify();
  });

  it('adds an exemption from basic safety training, with its reason and no reference (BC8)', async () => {
    const { fixture, http, root } = await render({ documents: [], onwardSubcontracting: [] });
    const form = root.querySelector<HTMLFormElement>(
      'form[aria-label="Add a safety qualification for Piotr (synthetic)"]',
    );
    if (form === null) throw new Error('no form');
    const exempt = form.querySelector<HTMLInputElement>('input[name=exempt]');
    if (exempt === null) throw new Error('no checkbox');
    exempt.checked = true;
    exempt.dispatchEvent(new Event('change'));
    await settle(fixture);
    // Without a reason nothing is sent.
    form.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
    await settle(fixture);
    expect(root.textContent).toContain('Give the reason for the exemption.');
    expect(form.querySelector('input[name=reference]')).toBeNull();
    const reason = form.querySelector<HTMLInputElement>('input[name=exemptionReason]');
    if (reason === null) throw new Error('no reason');
    reason.value = 'Adviser: equivalent training abroad (synthetic)';
    reason.dispatchEvent(new Event('input'));
    const obtained = form.querySelector<HTMLInputElement>('input[name=obtainedOn]');
    if (obtained === null) throw new Error('no date');
    obtained.value = '2026-01-05';
    obtained.dispatchEvent(new Event('input'));
    await settle(fixture);
    form.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
    await settle(fixture);
    const sent = http.expectOne('/api/v1/safety-qualifications');
    expect(sent.request.body).toMatchObject({
      workerId: 'w1',
      kind: 'basic-safety',
      issuer: null,
      reference: null,
      exemptionReason: 'Adviser: equivalent training abroad (synthetic)',
      obtainedOn: '2026-01-05',
    });
    sent.flush({ qualification: {}, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    for (const url of ['/api/v1/employers', '/api/v1/workers', '/api/v1/dossier', '/api/v1/safety'])
      http.expectOne(url).flush({});
    http.verify();
  });

  it('removes a work permit after a second press, also one that cannot be decrypted', async () => {
    const permit = document({ workerId: 'w1', kind: 'work-permit' });
    const a1 = document({ workerId: 'w1' });
    const { fixture, http, root, text, answer } = await render({
      documents: [permit, a1],
      unreadablePermits: [{ id: 'lost', workerId: 'w2' }],
      onwardSubcontracting: [],
    });
    expect(text()).toContain('Flie cannot decrypt this permit');
    const removals = () => [
      ...root.querySelectorAll<HTMLButtonElement>('button[aria-label^="Remove"]'),
    ];
    // The A1 certificate is only withdrawn.
    expect(removals()).toHaveLength(2);
    const lost = root.querySelector<HTMLButtonElement>('[data-unreadable] button');
    lost?.click();
    await settle(fixture);
    http.expectNone('/api/v1/dossier-documents/lost');
    expect(removals()).toHaveLength(1);
    root.querySelector<HTMLButtonElement>('[data-unreadable] button')?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/dossier-documents/lost');
    expect(request.request.method).toBe('DELETE');
    request.flush({ removed: true });
    await settle(fixture);
    answer({ documents: [permit, a1], unreadablePermits: [], onwardSubcontracting: [] });
    await settle(fixture);
    expect(root.querySelector('[data-unreadable]')).toBeNull();
  });

  it('lists a worker whose engagement starts within 30 days, so documents can be recorded before work', async () => {
    const later = (id: string, name: string, days: number): Worker => {
      const base = worker(id, name, SUB.id, 'posted');
      return {
        ...base,
        engagements: base.engagements.map((engagement) => ({
          ...engagement,
          startsOn: shiftDays(TODAY, days),
        })),
      };
    };
    const { text, root } = await render(
      { documents: [], onwardSubcontracting: [] },
      { workers: [later('w3', 'Nina (synthetic)', 12), later('w4', 'Olek (synthetic)', 45)] },
    );
    expect(text()).toContain('Nina (synthetic)');
    const badge = [...root.querySelectorAll('h3 .badge')].map((b) => b.textContent.trim());
    expect(badge).toHaveLength(1);
    expect(badge[0]).toMatch(/^starts /);
    // Beyond 30 days it is not listed yet.
    expect(text()).not.toContain('Olek (synthetic)');
    expect(
      root.querySelector('form[aria-label="Add a safety qualification for Nina (synthetic)"]'),
    ).not.toBeNull();
  });

  it('shows a subcontractor’s latest withholding check, with a link that fills in the company', async () => {
    const { root, text } = await render(
      { documents: [], onwardSubcontracting: [] },
      {
        numbers: [{ employerId: SUB.id, kind: 'enterprise', number: '0876543270' }],
        checks: [
          {
            id: 'c1',
            companyNumber: '0876543270',
            counterpartyName: 'Roofing (synthetic)',
            checkedAt: new Date().toISOString(),
            outcome: 'no-obligation',
            evidenceReference: 'SYNTH-1',
            checkedBy: 'u1',
            checkedByName: 'Office',
            recordedAt: new Date().toISOString(),
          },
        ],
      },
    );
    const lines = [...root.querySelectorAll('[data-withholding]')];
    // The subcontractor only; the company itself has none.
    expect(lines).toHaveLength(1);
    expect(text()).toContain('Withholding check: Reported: no obligation to withhold');
    const link = lines[0]?.querySelector('a');
    expect(link?.getAttribute('href')).toBe(
      '/withholding-checks?number=0876.543.270&name=Roofing%20(synthetic)',
    );
  });

  it('carries the project to the check when exactly one project’s chain holds the company', async () => {
    // ADR 0041 update of 5 December 2026: the project justifies the consultation.
    const { root } = await render(
      { documents: [], onwardSubcontracting: [] },
      {
        numbers: [{ employerId: SUB.id, kind: 'enterprise', number: '0876543270' }],
        counterparties: [
          { companyNumber: '0876543270', name: 'Roofing (synthetic)', projectIds: ['p1'] },
        ],
        projects: [{ id: 'p1', label: 'Flats (synthetic)', active: true }],
      },
    );
    const link = root.querySelector('[data-withholding] a');
    expect(link?.getAttribute('href')).toBe(
      '/withholding-checks?number=0876.543.270&name=Roofing%20(synthetic)&project=p1',
    );
  });

  it('names a posting that passes twelve months, for posted workers only', async () => {
    const since = (id: string, posting: 'unknown' | 'posted', startsOn: string): Worker => {
      const one = worker(id, `Worker ${id}`, SUB.id, posting);
      return { ...one, engagements: one.engagements.map((e) => ({ ...e, startsOn })) };
    };
    const { root } = await render(
      { documents: [], onwardSubcontracting: [] },
      {
        workers: [
          since('new', 'posted', shiftDays(TODAY, -100)),
          since('soon', 'posted', shiftDays(TODAY, -330)),
          since('long', 'posted', shiftDays(TODAY, -400)),
          since('home', 'unknown', shiftDays(TODAY, -400)),
        ],
      },
    );
    const notes = [...root.querySelectorAll('[data-long-posting]')].map((note) => note.textContent);
    expect(notes).toHaveLength(2);
    expect(notes[0]).toContain('sends a reasoned notice by');
    expect(notes[1]).toContain('This posting passed twelve months');
  });

  it('records the day a Limosa receipt was seen for a posted worker, only while switched on', async () => {
    const off = await render({ documents: [], onwardSubcontracting: [], limosaSeen: null });
    expect(off.root.querySelector('input[name="limosaSeenOn"]')).toBeNull();
    TestBed.resetTestingModule();

    const { fixture, http, root, text, answer } = await render({
      documents: [],
      onwardSubcontracting: [],
      limosaSeen: [],
    });
    // One posted worker, so one field.
    expect(root.querySelectorAll('input[name="limosaSeenOn"]')).toHaveLength(1);
    expect(text()).toContain('with no current Limosa');
    [...root.querySelectorAll('button')]
      .find((button) => button.textContent.trim() === 'Seen today')
      ?.click();
    const request = http.expectOne('/api/v1/engagements/g-w1/limosa-seen');
    const { seenOn } = request.request.body as { seenOn: string };
    expect(request.request.body).toEqual({ version: 3, seenOn });
    expect(seenOn).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    request.flush({ engagementId: 'g-w1', seenOn, version: 4 });
    await settle(fixture);
    answer({
      documents: [],
      onwardSubcontracting: [],
      limosaSeen: [{ engagementId: 'g-w1', seenOn }],
    });
    await settle(fixture);
    expect(root.querySelector<HTMLInputElement>('input[name="limosaSeenOn"]')?.value).toBe(seenOn);
    expect(text()).not.toContain('with no current Limosa');
    expect(text()).toContain('with no current A1');
  });

  describe('encrypted papers and people (ADRs 0202 and 0203)', () => {
    const answers = { documents: [], onwardSubcontracting: [] };
    const card = (root: HTMLElement, name: string): HTMLElement[] => [
      ...root.querySelectorAll<HTMLElement>(`[data-papers="${name}"]`),
    ];

    it('asks for nothing while the four choices are off', async () => {
      const { http, root } = await render(answers);
      expect(root.querySelector('flie-people-papers')).toBeNull();
      http.verify();
    });

    it('records a Dimona reference for an own worker only, and says when it came late', async () => {
      const { fixture, http, root } = await render(answers, {
        choices: { dimonaReferences: true },
        workers: [
          worker('w1', 'Piotr (synthetic)', SUB.id, 'unknown'),
          worker('w2', 'Sam (synthetic)', OWN.id, 'unknown'),
          worker('w3', 'Ines (synthetic)', OWN.id, 'posted'),
        ],
      });
      http.expectOne('/api/v1/dimona-references').flush({ enabled: true, records: [] });
      await settle(fixture);
      const cards = card(root, 'dimona');
      expect(cards).toHaveLength(1);
      cards[0]?.querySelector<HTMLButtonElement>('button')?.click();
      await settle(fixture);
      const input = cards[0]?.querySelector<HTMLInputElement>('input[type=text]');
      if (input === null || input === undefined) throw new Error('no reference field');
      input.value = 'SYNTH-DIMONA-1';
      input.dispatchEvent(new Event('input'));
      await settle(fixture);
      cards[0]?.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
      await settle(fixture);
      const sent = http.expectOne('/api/v1/dimona-references');
      expect(sent.request.method).toBe('POST');
      expect(sent.request.body).toMatchObject({
        workerId: 'w2',
        engagementId: 'g-w2',
        reference: 'SYNTH-DIMONA-1',
        declaredOn: null,
      });
      const stored = {
        ...(sent.request.body as object),
        declaredOn: '2026-01-02',
        version: 1,
      };
      sent.flush(stored);
      await settle(fixture);
      http.expectOne('/api/v1/dimona-references').flush({ enabled: true, records: [stored] });
      await settle(fixture);
      const shown = card(root, 'dimona')[0]?.textContent ?? '';
      expect(shown).toContain('SYNTH-DIMONA-1');
      expect(shown).toContain('from after the start of this engagement');
      expect(root.querySelector('[data-papers="dimona"] form')).toBeNull();
    });

    it('records a health decision for an own worker only, and never fills one in', async () => {
      const { fixture, http, root } = await render(answers, {
        choices: { fitnessDecisions: true },
        workers: [
          worker('w1', 'Piotr (synthetic)', SUB.id, 'unknown'),
          worker('w2', 'Sam (synthetic)', OWN.id, 'unknown'),
          worker('w3', 'Ines (synthetic)', OWN.id, 'unknown'),
        ],
      });
      http.expectOne('/api/v1/fitness-decisions').flush({
        enabled: true,
        records: [
          {
            id: 'd1',
            version: 1,
            workerId: 'w3',
            engagementId: 'g-w3',
            outcome: 'adapted',
            decidedOn: shiftDays(TODAY, -30),
            nextOn: null,
          },
        ],
      });
      await settle(fixture);
      const cards = card(root, 'fitness');
      expect(cards).toHaveLength(2);
      const [sam, ines] = cards;
      expect(ines?.textContent).toContain('Measures or other work asked');
      expect(ines?.querySelector('[data-paper-note]')?.textContent).toContain('which measures');
      sam?.querySelector<HTMLButtonElement>('button')?.click();
      await settle(fixture);
      expect(sam?.querySelector('select')?.value).toBe('');
      sam?.querySelector<HTMLButtonElement>('button[type=submit]')?.click();
      await settle(fixture);
      const sent = http.expectOne('/api/v1/fitness-decisions');
      expect(sent.request.body).toMatchObject({ workerId: 'w2', outcome: null, nextOn: null });
      sent.flush(
        { reason: 'required', field: 'outcome' },
        { status: 422, statusText: 'Unprocessable' },
      );
      await settle(fixture);
      expect(sam?.querySelector('[role=alert]')).not.toBeNull();
    });

    it('asks about a renewal only beside a work permit', async () => {
      const { fixture, http, root } = await render(
        {
          ...answers,
          documents: [
            document({ workerId: 'w1', kind: 'work-permit', validUntil: shiftDays(TODAY, 20) }),
          ],
        },
        { choices: { permitRenewals: true } },
      );
      http.expectOne('/api/v1/permit-renewals').flush({
        enabled: true,
        records: [
          {
            id: 'r1',
            version: 1,
            workerId: 'w1',
            engagementId: 'g-w1',
            askedOn: shiftDays(TODAY, -90),
            temporaryUntil: shiftDays(TODAY, -1),
          },
        ],
      });
      await settle(fixture);
      expect(card(root, 'renewal')).toHaveLength(1);
      expect(card(root, 'renewal')[0]?.textContent).toContain('The temporary paper has ended.');
    });

    it('shows partners at every company, contacts at another one, and asks for a liaison person', async () => {
      const { fixture, http, root } = await render(answers, {
        choices: { workingPartners: true, companyContacts: true },
      });
      const partner = (id: string, over: object) => ({
        id,
        version: 1,
        employerId: 'e1',
        name: `${id} (synthetic)`,
        role: 'partner',
        startsOn: '2026-02-01',
        endsOn: null,
        registeredOn: '2026-01-20',
        ...over,
      });
      http.expectOne('/api/v1/working-partners').flush({
        enabled: true,
        records: [
          partner('Fine', {}),
          partner('Unregistered', { registeredOn: null }),
          partner('Late', { registeredOn: '2026-02-02' }),
          partner('Stopped', { role: 'helper', endsOn: TODAY }),
        ],
      });
      const contact = {
        id: 'c1',
        version: 1,
        employerId: 'e1',
        name: 'Kim (synthetic)',
        task: 'Planning',
        phone: '+32 (0)2 555 01 00',
        email: 'kim@example.invalid',
        forPosting: false,
      };
      http.expectOne('/api/v1/company-contacts').flush({ enabled: true, records: [contact] });
      await settle(fixture);
      expect(card(root, 'partners')).toHaveLength(2);
      const notes = [...(card(root, 'partners')[0]?.querySelectorAll('.row') ?? [])].map(
        (row) => row.querySelector('[data-paper-note]')?.textContent ?? '',
      );
      expect(notes[0]).toBe('');
      expect(notes[1]).toContain('No day of registration in the KBO recorded');
      expect(notes[2]).toContain('Registered after the start');
      expect(notes[3]).toContain('within fifteen days');
      expect(card(root, 'contacts')).toHaveLength(1);
      expect(root.querySelector('a[href="tel:+3225550100"]')).not.toBeNull();
      expect(root.querySelector('a[href="mailto:kim@example.invalid"]')).not.toBeNull();
      expect(root.querySelector('[data-liaison]')).not.toBeNull();

      const remove = [
        ...(card(root, 'contacts')[0]?.querySelectorAll<HTMLButtonElement>('button') ?? []),
      ].find((button) => button.getAttribute('aria-label')?.startsWith('Remove'));
      remove?.click();
      await settle(fixture);
      [...(card(root, 'contacts')[0]?.querySelectorAll<HTMLButtonElement>('button') ?? [])]
        .find((button) => button.getAttribute('aria-label')?.startsWith('Yes, remove'))
        ?.click();
      await settle(fixture);
      const removed = http.expectOne('/api/v1/company-contacts/c1');
      expect(removed.request.method).toBe('DELETE');
      removed.flush({});
      await settle(fixture);
      http.expectOne('/api/v1/working-partners').flush({ enabled: true, records: [] });
      http
        .expectOne('/api/v1/company-contacts')
        .flush({ enabled: true, records: [{ ...contact, id: 'c2', forPosting: true }] });
      await settle(fixture);
      expect(root.querySelector('[data-liaison]')).toBeNull();
    });

    it('says once that the installation has no key, and keeps the dossier readable', async () => {
      const { fixture, http, root, text } = await render(answers, {
        choices: { dimonaReferences: true },
      });
      http
        .expectOne('/api/v1/dimona-references')
        .flush(
          { reason: 'personal-data-key-missing' },
          { status: 503, statusText: 'Service Unavailable' },
        );
      await settle(fixture);
      expect(root.querySelectorAll('[data-papers-error]')).toHaveLength(1);
      expect(root.querySelector('flie-people-papers')).toBeNull();
      expect(text()).toContain('Sam (synthetic)');
    });
  });
});
