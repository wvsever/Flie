import type { CrewEmployers } from '../api/models';
import { instructionsNote } from './instructions-note';

// BC26, ADR 0047 amendment of 7 December 2026: the art. 31 note, worked out in the browser.
const member = (employerName: string, kind: 'own' | 'agency' | 'other') => ({
  employerId: `e-${employerName}`,
  employerName,
  ownCompany: kind === 'own',
  temporaryAgency: kind === 'agency',
});

const read = (crew: CrewEmployers['crew'], instructionsClauseRecorded = false): CrewEmployers => ({
  date: '2026-06-01',
  crew,
  instructionsClauseRecorded,
});

describe('the instructions note on a crew message', () => {
  it('counts another company’s workers and names each employer once', () => {
    expect(
      instructionsNote(
        read([
          member('Example Plastering', 'other'),
          member('Flie Demo', 'own'),
          member('Example Plastering', 'other'),
          member('Example Electrics', 'other'),
        ]),
      ),
    ).toEqual({ workers: 3, employers: ['Example Plastering', 'Example Electrics'] });
  });

  it('says nothing for own or agency workers, once the clause is recorded, or unread', () => {
    expect(
      instructionsNote(read([member('Flie Demo', 'own'), member('Example Agency', 'agency')])),
    ).toBeNull();
    expect(instructionsNote(read([member('Example Plastering', 'other')], true))).toBeNull();
    expect(instructionsNote(read([]))).toBeNull();
    expect(instructionsNote(null)).toBeNull();
  });
});
