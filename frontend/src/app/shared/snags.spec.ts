import type { OutboxAction } from '../offline/outbox';
import {
  availableActions,
  bySite,
  countSnags,
  forCompany,
  nextState,
  responsibleCompanies,
  withQueuedSnags,
  type Snag,
  type SnagParty,
} from './snags';

const PARTIES: SnagParty[] = [
  { id: 'own', displayName: 'Flie Demo', ownCompany: true },
  { id: 'roof', displayName: 'Roofing', ownCompany: false },
];

function snag(id: string, fields: Partial<Snag> = {}): Snag {
  return {
    id,
    worksiteId: 's1',
    siteLabel: 'Harbour Lane 12',
    projectId: 'p1',
    workOrderId: null,
    workOrderTitle: null,
    location: 'Kitchen',
    description: 'Tile cracked',
    responsibleEmployerId: null,
    responsibleName: null,
    state: 'open',
    version: 1,
    recordedByName: 'Robin',
    recordedAt: '2026-06-01T08:00:00.000Z',
    stateSince: '2026-06-01T08:00:00.000Z',
    photos: [],
    ...fields,
  };
}

let order = 0;
function action(path: string, body: Record<string, unknown>): OutboxAction {
  order += 1;
  return {
    id: String(body['id'] ?? body['mutationId']),
    userId: 'robin',
    path,
    body,
    capturedAt: `2026-06-01T09:00:0${String(order % 10)}.000Z`,
    order,
    state: 'pending',
    reason: null,
    attempts: 0,
    meta: {},
  };
}

describe('snag states', () => {
  it('follows open, fixed, accepted and reopen', () => {
    expect(nextState('open', 'fix')).toBe('fixed');
    expect(nextState('fixed', 'accept')).toBe('accepted');
    expect(nextState('accepted', 'reopen')).toBe('open');
    expect(nextState('open', 'accept')).toBeNull();
    expect(nextState('accepted', 'assign')).toBeNull();
  });

  it('offers accepting and reopening to managers only', () => {
    expect(availableActions('open', false)).toEqual(['fix']);
    expect(availableActions('fixed', false)).toEqual([]);
    expect(availableActions('fixed', true)).toEqual(['accept', 'reopen']);
    expect(availableActions('accepted', true)).toEqual(['reopen']);
  });
});

describe('withQueuedSnags', () => {
  it('shows three snags recorded offline, one named to a subcontractor, as waiting', () => {
    const shown = withQueuedSnags(
      's1',
      [],
      [
        action('/worksites/s1/snags', { id: 'a', location: 'Hall', description: 'Paint' }),
        action('/worksites/s1/snags', {
          id: 'b',
          location: 'Roof',
          description: 'Flashing loose',
          responsibleEmployerId: 'roof',
        }),
        action('/worksites/s1/snags', { id: 'c', location: 'Stairs', description: 'Rail' }),
        action('/worksites/s2/snags', { id: 'd', location: 'Elsewhere', description: 'x' }),
      ],
      PARTIES,
      'Robin',
    );
    expect(shown.map((s) => [s.id, s.state, s.responsibleName, s.waiting])).toEqual([
      ['a', 'open', null, true],
      ['b', 'open', 'Roofing', true],
      ['c', 'open', null, true],
    ]);
    expect(countSnags(shown)).toEqual({ open: 3, fixed: 0, accepted: 0 });
  });

  it('applies a change to the version it was made against, once', () => {
    const actions = [action('/snags/b/actions', { mutationId: 'm1', action: 'fix', version: 1 })];
    const before = withQueuedSnags('s1', [snag('a'), snag('b')], actions, PARTIES, 'Robin');
    expect(before.map((s) => s.state)).toEqual(['open', 'fixed']);
    expect(countSnags(before).open).toBe(1);
    // The server already has the change: version 2, so the action is not applied again.
    const after = withQueuedSnags(
      's1',
      [snag('a'), snag('b', { state: 'fixed', version: 2 })],
      actions,
      PARTIES,
      'Robin',
    );
    expect(after.map((s) => [s.state, s.version, s.waiting])).toEqual([
      ['open', 1, false],
      ['fixed', 2, false],
    ]);
  });

  it('ignores rejected actions and actions that no longer apply', () => {
    const rejected = {
      ...action('/snags/a/actions', { mutationId: 'm2', action: 'fix', version: 1 }),
      state: 'rejected' as const,
    };
    const stale = action('/snags/a/actions', { mutationId: 'm3', action: 'accept', version: 1 });
    const shown = withQueuedSnags('s1', [snag('a')], [rejected, stale], PARTIES, 'Robin');
    expect(shown[0]).toMatchObject({ state: 'open', waiting: false });
  });
});

describe('bySite', () => {
  it('groups a project list by site, in order', () => {
    const groups = bySite([
      snag('a'),
      snag('b', { worksiteId: 's2', siteLabel: 'Yard' }),
      snag('c'),
    ]);
    expect(groups.map((g) => [g.siteLabel, g.snags.map((s) => s.id)])).toEqual([
      ['Harbour Lane 12', ['a', 'c']],
      ['Yard', ['b']],
    ]);
  });
});

describe("printing one company's handover list", () => {
  it('lists the companies named on the snags once, by name, and filters to one', () => {
    const snags = [
      snag('a', { responsibleEmployerId: 'roof', responsibleName: 'Roofing' }),
      snag('b', { responsibleEmployerId: null, responsibleName: null }),
      snag('c', { responsibleEmployerId: 'own', responsibleName: 'Flie Demo' }),
      snag('d', { responsibleEmployerId: 'roof', responsibleName: 'Roofing' }),
    ];
    expect(responsibleCompanies(snags)).toEqual([
      { id: 'own', name: 'Flie Demo' },
      { id: 'roof', name: 'Roofing' },
    ]);
    expect(forCompany(snags, 'roof').map((s) => s.id)).toEqual(['a', 'd']);
    expect(forCompany(snags, '').map((s) => s.id)).toEqual(['a', 'b', 'c', 'd']);
    expect(forCompany(snags, 'nobody')).toEqual([]);
  });
});
