import { describe, expect, it } from 'vitest';
import { readTeamWorkDay } from '../../src/domain/team-work';

// BC51, ADR 0125. Synthetic ids.
const AN = '11111111-1111-4111-8111-111111111111';
const BO = '22222222-2222-4222-8222-222222222222';
const body = (overrides: Record<string, unknown> = {}) => ({
  id: '33333333-3333-4333-8333-333333333333',
  worksiteId: '44444444-4444-4444-8444-444444444444',
  date: '2027-01-04',
  outcome: 'team',
  task: ' Formwork (demo) ',
  members: [
    { workerId: BO, minutes: 480 },
    { workerId: AN, minutes: 240, learner: true },
  ],
  ...overrides,
});

describe('readTeamWorkDay', () => {
  it('trims the task and orders the members', () => {
    expect(readTeamWorkDay(body())).toEqual({
      ok: true,
      value: {
        ...body(),
        task: 'Formwork (demo)',
        partner: null,
        members: [
          { workerId: AN, minutes: 240, learner: true },
          { workerId: BO, minutes: 480, learner: false },
        ],
      },
    });
  });

  it('keeps no task or partner for people who did not work as a team', () => {
    expect(
      readTeamWorkDay(
        body({ outcome: 'separate', partner: 'manager', members: [{ workerId: AN, minutes: 60 }] }),
      ),
    ).toMatchObject({ ok: true, value: { task: null, partner: null } });
  });

  it('needs a task, and a second person or a partner', () => {
    const problem = (overrides: Record<string, unknown>): unknown => {
      const read = readTeamWorkDay(body(overrides));
      return read.ok ? null : [read.problem.field, read.problem.reason];
    };
    const alone = [{ workerId: AN, minutes: 60 }];
    expect(problem({ task: ' ' })).toEqual(['task', 'required']);
    expect(problem({ task: 'x'.repeat(201) })).toEqual(['task', 'too-long']);
    expect(problem({ members: alone })).toEqual(['members', 'alone']);
    expect(problem({ members: alone, partner: 'manager' })).toBeNull();
    expect(problem({ partner: 'friend' })).toEqual(['partner', 'unknown']);
    expect(problem({ outcome: 'maybe' })).toEqual(['outcome', 'unknown']);
    for (const members of [
      [],
      'An',
      [alone[0], alone[0]],
      [{ workerId: AN, minutes: 0 }],
      [{ workerId: AN, minutes: 1441 }],
      [{ workerId: AN, minutes: 60, learner: 1 }],
    ])
      expect(problem({ members })).toEqual(['members', 'members']);
  });
});
