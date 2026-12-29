import { incidentPaper } from './incident-papers';
import type { IncidentLine } from './privacy-log';
import type { Paper } from './privacy-papers';

// BC63, ADR 0119: synthetic incident, noticed on 10 March 2027 at 09:00 in Belgium.
const LINE: IncidentLine = {
  id: 'i1',
  version: 1,
  recordedAt: '2027-03-10T09:00:00.000Z',
  kind: 'incident',
  noticedAt: '2027-03-10T08:00:00.000Z',
  authority: 'open',
  authorityAt: null,
  peopleToldOn: null,
  note: 'Laptop stolen from a van.\nOur own remark.',
  closedOn: null,
};
const IN_TIME = '2027-03-12T08:00:00.000Z';
const write = (
  id: 'authority' | 'people',
  part: Partial<IncidentLine> = {},
  now = IN_TIME,
  answers = { contact: 'privacy@example.invalid', officer: '' },
  language: 'nl' | 'fr' | 'en' = 'en',
): Paper =>
  incidentPaper(
    id,
    language,
    'Example Builders',
    'Europe/Brussels',
    { ...LINE, ...part },
    answers,
    now,
  );
const parts = (paper: Paper, todo: boolean): string =>
  paper.blocks
    .flatMap((block) => (block.type === 'lines' ? block.lines : []))
    .filter((one) => (one.todo ?? false) === todo)
    .map(({ text }) => text)
    .join(' | ');

describe('the drafts about a data incident (BC63)', () => {
  it('fill in for the authority what the log holds, and mark the rest', () => {
    const paper = write('authority');
    const known = parts(paper, false);
    expect(known).toMatch(/noticed it on 10 March 2027.*09:00/);
    expect(known).toMatch(/72 hours later is 13 March 2027.*09:00/);
    expect(known).toContain('Laptop stolen');
    expect(known).toContain('privacy@example.invalid');
    expect(parts(paper, true).split(' | ')).toHaveLength(5);
  });

  it('ask for the reason of a delay only after the 72 hours', () => {
    const delay = 'why the notification comes later';
    expect(parts(write('authority'), true)).not.toContain(delay);
    expect(parts(write('authority', {}, '2027-03-13T08:00:01.000Z'), true)).toContain(delay);
    // Told in time, whenever the draft is read again.
    const told = { authority: 'notified', authorityAt: IN_TIME } as const;
    expect(parts(write('authority', told, '2027-06-01T08:00:00.000Z'), true)).not.toContain(delay);
  });

  it("never copy the office's note into the message to the people", () => {
    const paper = write('people', {}, '2027-06-01T08:00:00.000Z');
    expect(JSON.stringify(paper)).not.toContain('Laptop');
    expect(JSON.stringify(paper)).not.toContain('72 hours');
    expect(parts(paper, true)).toContain('in plain language');
  });

  it('name who to contact, or ask for it, and the day the people were told', () => {
    expect(
      parts(write('people', {}, IN_TIME, { contact: '', officer: 'Dana (demo)' }), true),
    ).toContain('name and contact details');
    expect(
      parts(write('people', {}, IN_TIME, { contact: 'x', officer: 'Dana (demo)' }), false),
    ).toContain('Data protection officer: Dana (demo)');
    expect(parts(write('authority', { peopleToldOn: '2027-03-11' }), false)).toContain(
      'Told on 11 March 2027',
    );
  });

  it('are written in the asked language', () => {
    const answers = { contact: '', officer: '' };
    expect(write('authority', {}, IN_TIME, answers, 'nl').title).toContain('Melding');
    expect(parts(write('authority', {}, IN_TIME, answers, 'nl'), false)).toContain('10 maart 2027');
    expect(parts(write('people', {}, IN_TIME, answers, 'fr'), false)).toContain('10 mars 2027');
  });
});
