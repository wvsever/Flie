import type { OutboxAction } from '../offline/outbox';
import {
  isConditionAction,
  photoFileName,
  placesPath,
  roadLine,
  roundsPath,
  sideBySide,
  withQueued,
  type ConditionPlace,
  type ConditionRound,
} from './site-condition';

// BC54, ADR 0127; synthetic data.
const place = (id: string, name: string, photos = 0): ConditionPlace => ({
  id,
  place: name,
  remark: null,
  interior: false,
  recordedByName: 'Sam Supervisor',
  photos: Array.from({ length: photos }, (_, n) => ({
    id: `${id}-${String(n)}`,
    contentType: 'image/webp',
    takenAt: '2027-03-03T08:00:00.000Z',
    receivedAt: '2027-03-03T09:00:00.000Z',
  })),
});
const round = (
  id: string,
  kind: ConditionRound['kind'],
  takenOn: string,
  places: readonly ConditionPlace[] = [],
): ConditionRound => ({
  id,
  kind,
  takenOn,
  remarks: null,
  invitedOn: null,
  otherPresent: null,
  signedOn: null,
  recordedByName: 'Sam Supervisor',
  version: 1,
  places,
});
const action = (
  id: string,
  path: string,
  body: Record<string, unknown>,
  state: OutboxAction['state'] = 'pending',
): OutboxAction => ({
  id,
  userId: 'u1',
  path,
  body,
  capturedAt: '2027-03-03T08:00:00.000Z',
  order: 1,
  state,
  reason: null,
  attempts: 0,
  meta: {},
});

describe('withQueued', () => {
  it('shows a round and its places that wait on this phone, under the same ids', () => {
    const shown = withQueued(
      's1',
      [round('r0', 'before', '2027-02-01')],
      [
        action('r1', roundsPath('s1'), { kind: 'after', takenOn: '2027-03-03', remarks: null }),
        action('p1', placesPath('r1'), { place: 'Number 14', remark: 'Crack', interior: false }),
        action('p2', placesPath('r0'), { place: 'Kerb', remark: null }),
        action('x', roundsPath('s2'), { kind: 'before', takenOn: '2027-01-01' }),
      ],
      'Sam Supervisor',
    );
    expect(shown.map((r) => [r.id, r.kind, r.waiting, r.places.map((p) => p.id)])).toEqual([
      ['r0', 'before', false, ['p2']],
      ['r1', 'after', true, ['p1']],
    ]);
    expect(shown[1]?.places[0]).toMatchObject({ remark: 'Crack', waiting: true });
  });

  it('does not show twice what the server already returned', () => {
    const shown = withQueued(
      's1',
      [round('r1', 'before', '2027-03-03', [place('p1', 'Number 14', 2)])],
      [
        action('r1', roundsPath('s1'), { kind: 'before', takenOn: '2027-03-03' }),
        action('p1', placesPath('r1'), { place: 'Number 14' }),
      ],
      '',
    );
    expect(shown).toHaveLength(1);
    expect(shown[0]?.waiting).toBe(false);
    expect(shown[0]?.places[0]?.photos).toHaveLength(2);
  });

  it('recognises the actions of this site only', () => {
    const own = new Set(['r1']);
    expect(isConditionAction({ path: roundsPath('s1') }, 's1', own)).toBe(true);
    expect(isConditionAction({ path: placesPath('r1') }, 's1', own)).toBe(true);
    expect(isConditionAction({ path: placesPath('r2') }, 's1', own)).toBe(false);
    expect(isConditionAction({ path: '/worksites/s1/snags' }, 's1', own)).toBe(false);
  });
});

describe('sideBySide', () => {
  it('pairs the last rounds by the words of the place, and keeps what only one round has', () => {
    const rounds = [
      round('r0', 'before', '2027-02-01', [place('old', 'Number 14')]),
      round('r1', 'before', '2027-03-03', [place('a', 'Number 14', 1), place('b', 'Kerb', 1)]),
      round('r2', 'after', '2027-06-01', [place('c', 'number 14 ', 1), place('d', 'Garage')]),
    ];
    expect(sideBySide(rounds).map((pair) => [pair.before?.id, pair.after?.id])).toEqual([
      ['a', 'c'],
      ['b', undefined],
      [undefined, 'd'],
    ]);
    expect(sideBySide(rounds.slice(0, 2))).toEqual([]);
  });
});

describe('roadLine', () => {
  it('counts the Walloon joint record seven days back from the first planned day', () => {
    expect(roadLine('wallonia', '2027-03-08')).toEqual({ region: 'wallonia', dueBy: '2027-03-01' });
    expect(roadLine('wallonia', null)?.dueBy).toBeNull();
  });

  it('gives no day where the text gives none, and nothing without a region', () => {
    expect(roadLine('brussels', '2027-03-08')?.dueBy).toBeNull();
    expect(roadLine('flanders', '2027-03-08')?.dueBy).toBeNull();
    expect(roadLine(null, '2027-03-08')).toBeNull();
  });
});

describe('photoFileName', () => {
  it('is a plain, ordered name from the day and the place', () => {
    const photo = { contentType: 'image/jpeg' };
    const at = { takenOn: '2027-03-03' };
    expect(photoFileName(at, { place: 'N° 14 / façade avant' }, 0, photo)).toBe(
      '2027-03-03_001_N-14-facade-avant.jpg',
    );
    expect(photoFileName(at, { place: '../..' }, 11, photo)).toBe('2027-03-03_012_photo.jpg');
  });
});
