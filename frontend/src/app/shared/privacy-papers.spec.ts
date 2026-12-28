import {
  KIND_IDS,
  KINDS,
  PAPER_IDS,
  PAPER_LANGUAGES,
  type PrivacySettings,
} from '../pages/privacy-papers-data';
import { answerBy, monthsAfter, notifyBy } from './privacy-log';
import {
  changesSince,
  kindsKept,
  paperHtml,
  writePaper,
  type Paper,
  type PrivacyAnswers,
} from './privacy-papers';

// BC63, ADR 0119: the acceptance example of the ticket; synthetic data.
const SETTINGS: PrivacySettings = {
  'choice.workerTrips': false,
  'holds.mileage': false,
  'service.photos': true,
  'period.photoDays': 730,
  'period.time': 5,
  'period.plans': null,
};
const EMPTY: PrivacyAnswers = {
  contact: '',
  officer: '',
  transfers: '',
  duty: '',
  customerDuty: '',
  measures: '',
  bases: {},
};
const kinds = (paper: Paper) =>
  paper.blocks.flatMap((block) => (block.type === 'kinds' ? block.kinds : []));
const names = (paper: Paper): string[] => kinds(paper).map(({ name }) => name);
const row = (paper: Paper, kind: string, label: string) =>
  kinds(paper)
    .find(({ name }) => name === kind)
    ?.rows.find((one) => one.label === label)?.value;

describe('privacy papers', () => {
  it('lists what the settings keep, with the period, and marks what Flie does not know', () => {
    const paper = writePaper('record', 'en', 'Demo Builders', SETTINGS, EMPTY);
    expect(names(paper)).toContain('Photos of the work');
    expect(names(paper)).not.toContain('Trips and kilometres');
    expect(row(paper, 'Working time', 'Kept')?.text).toBe('5 years after the approved week');
    expect(row(paper, 'Planning and absence', 'Kept')?.text).toContain('no period set yet');
    expect(row(paper, 'Working time', 'Legal basis')).toEqual({
      text: 'legal basis: to complete',
      todo: true,
    });
  });

  it('names who else gets the data, on the papers of the people it is about', () => {
    const base = { about: 'workers', role: 'processor', agreementOn: '2026-01-12' } as const;
    const answers: PrivacyAnswers = {
      ...EMPTY,
      recipients: [
        { ...base, name: 'Payroll', purpose: 'wages' },
        { ...base, name: 'IT desk', purpose: 'computers', about: 'both', agreementOn: null },
        { name: 'Adviser', purpose: 'claims', about: 'customers', role: 'own', agreementOn: null },
        { name: 'Archive', purpose: 'storage', about: 'customers', role: null, agreementOn: null },
      ],
    };
    const settings = { ...SETTINGS, 'holds.customers': true };
    const lines = (id: (typeof PAPER_IDS)[number], given = answers) =>
      writePaper(id, 'en', 'Demo Builders', settings, given)
        .blocks.flatMap((block) =>
          block.type === 'lines' && block.heading === 'Who receives the data' ? block.lines : [],
        )
        .slice(2);
    expect(lines('record')).toEqual([
      { text: 'Payroll: wages (processor on our behalf, agreement of 12 January 2026)' },
      { text: 'IT desk: computers (processor on our behalf)' },
      { text: 'agreement with IT desk: day to complete', todo: true },
      { text: 'Adviser: claims (for its own purposes)' },
      { text: 'Archive: storage' },
      { text: 'Archive, on our behalf or for its own purposes: to complete', todo: true },
    ]);
    // People read who gets their data, not what the company still has to arrange.
    expect(lines('workers')).toEqual([{ text: 'Payroll: wages' }, { text: 'IT desk: computers' }]);
    expect(lines('customers').map(({ text }) => text)).toEqual([
      'IT desk: computers',
      'Adviser: claims',
      'Archive: storage',
    ]);
    const blank = [{ text: 'other recipients: to complete', todo: true }];
    expect(lines('record', EMPTY)).toEqual(blank);
    expect(
      lines('customers', { ...EMPTY, recipients: (answers.recipients ?? []).slice(0, 1) }),
    ).toEqual(blank);
  });

  it('uses the company’s own words once given', () => {
    const answers = { ...EMPTY, contact: 'Desk 1', bases: { time: 'Our basis' } };
    const paper = writePaper('workers', 'en', 'Demo Builders', SETTINGS, answers);
    expect(row(paper, 'Working time', 'Legal basis')).toEqual({ text: 'Our basis' });
    expect(JSON.stringify(paper)).not.toContain('contact details: to complete');
  });

  it('names people of others only once there are any', () => {
    const none = writePaper('others', 'en', 'Demo Builders', SETTINGS, EMPTY);
    expect(none.blocks).toEqual([]);
    const some = writePaper(
      'others',
      'en',
      'Demo Builders',
      { ...SETTINGS, 'holds.otherWorkers': true },
      EMPTY,
    );
    expect(names(some)).toContain('Working time');
    expect(row(some, 'Working time', 'About whom')?.text).toBe(
      'workers of subcontractors and other companies',
    );
    // An own worker's pay facts are nobody else's business.
    expect(names(some)).not.toContain('Facts for the payroll office');
  });

  // GDPR, arts. 13(2)(a) and 30(1)(f): how long each kind of record is kept.
  it('names the periods of fine letters and neighbours’ photos only while they are kept', () => {
    const on: PrivacySettings = {
      ...SETTINGS,
      'choice.vehicleLetters': true,
      'choice.vehicleLetterDays': 90,
      'choice.vehicleLetterYears': 3,
      'choice.neighbourPhotos': true,
      'choice.neighbourPhotoYears': 5,
    };
    const html = (settings: PrivacySettings): string =>
      paperHtml(writePaper('record', 'en', 'Demo', settings, EMPTY));
    expect(html(on)).toMatch(/90 days after a letter about a fine was answered/);
    expect(html(on)).toMatch(/3 years after the facts/);
    expect(html(on)).toMatch(/5 years after the end of the year of the last round/);
    expect(html({ ...on, 'choice.vehicleLetters': false, 'holds.vehicles': true })).not.toMatch(
      /after the facts/,
    );
  });

  it('lists invoices and installed devices with the customers in the processing record', () => {
    const settings: PrivacySettings = {
      ...SETTINGS,
      'holds.invoices': true,
      'holds.installedDevices': true,
      'choice.installerNoticeYears': 5,
    };
    expect(kindsKept(settings)).toEqual(expect.arrayContaining(['invoices', 'installed-devices']));
    const html = paperHtml(writePaper('record', 'en', 'Demo', settings, EMPTY));
    expect(html).toContain('Devices installed at customers');
    expect(html).toContain('5 years after the end of the year of installation');
    expect(html).toContain('seven years (VAT Code, art. 60)');
    expect(paperHtml(writePaper('workers', 'en', 'Demo', settings, EMPTY))).not.toContain(
      'Devices installed at customers',
    );
  });

  it('tells customers what is kept about them, and nothing about workers', () => {
    const settings: PrivacySettings = {
      ...SETTINGS,
      'choice.maintenanceRegister': true,
      'service.attendance': true,
      'service.mail': true,
      'holds.vehicles': true,
    };
    const answers = { ...EMPTY, duty: 'For workers', customerDuty: 'For customers' };
    const paper = writePaper('customers', 'en', 'Demo Builders', settings, answers);
    expect(names(paper)).toEqual(['Photos of the work', 'Customers']);
    expect(row(paper, 'Customers', 'Data')?.text).toContain('name on a maintenance contract');
    expect(row(paper, 'Customers', 'About whom')).toBeUndefined();
    const html = paperHtml(paper);
    expect(html).toContain('an architect, a property manager');
    expect(html).toContain('the e-mail service');
    expect(html).toContain('The accountant and other recipients');
    expect(html).toContain('For customers');
    expect(html).not.toContain('For workers');
    expect(html).not.toContain('attendance registration');
    const workers = paperHtml(writePaper('workers', 'en', 'Demo Builders', settings, answers));
    expect(workers).toContain('For workers');
    expect(workers).not.toContain('For customers');
    // Without customers there is nothing to tell them.
    expect(writePaper('customers', 'en', 'Demo Builders', SETTINGS, EMPTY).blocks).toEqual([]);
  });

  it('says what changed since the draft, and treats a missing setting as unset', () => {
    const now = { ...SETTINGS, 'choice.workerTrips': true, 'choice.somethingNew': null };
    expect(changesSince(SETTINGS, now, 'en')).toEqual([
      { key: 'choice.workerTrips', name: 'Trips on the phone', before: false, after: true },
    ]);
    expect(kindsKept(now)).toContain('mileage');
  });

  it('writes every paper in every language, and escapes what the company typed', () => {
    const all = Object.fromEntries([
      ...KIND_IDS.flatMap((id) => KINDS[id].when.map((key) => [key, true] as const)),
      ['holds.otherWorkers', true],
    ]) as PrivacySettings;
    for (const id of PAPER_IDS)
      for (const language of PAPER_LANGUAGES) {
        const paper = writePaper(id, language, 'Demo', all, { ...EMPTY, contact: '<b>&"' });
        const html = paperHtml(paper);
        expect(html).toContain(`<html lang="${language}">`);
        expect(html).toContain('&#60;b&#62;&#38;&#34;');
        expect(html).not.toContain('undefined');
      }
  });
});

describe('privacy log dates', () => {
  it('gives a month to answer, three once extended, and stops at a short month’s end', () => {
    expect(answerBy({ receivedOn: '2027-03-10', extended: false })).toBe('2027-04-10');
    expect(answerBy({ receivedOn: '2027-03-10', extended: true })).toBe('2027-06-10');
    expect(monthsAfter('2027-01-31', 1)).toBe('2027-02-28');
    expect(monthsAfter('2027-12-31', 1)).toBe('2028-01-31');
  });

  it('counts 72 hours from the moment the company noticed', () => {
    expect(notifyBy('2027-03-10T08:00:00.000Z')).toBe('2027-03-13T08:00:00.000Z');
  });
});
