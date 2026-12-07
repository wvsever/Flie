import type { OutboxAction } from '../offline/outbox';
import {
  findingBody,
  findingsPath,
  instantOf,
  localNow,
  withQueuedFindings,
  type GroundFinding,
} from './ground-works';

function finding(id: string, fields: Partial<GroundFinding> = {}): GroundFinding {
  return {
    id,
    workOrderId: 'w1',
    installation: 'water',
    situation: 'elsewhere',
    offsetCm: 40,
    damaged: false,
    note: null,
    recordedByName: 'Robin',
    recordedAt: '2026-12-07T08:00:00.000Z',
    toldWhom: null,
    toldAt: null,
    toldByName: null,
    version: 1,
    photos: [],
    ...fields,
  };
}

function queued(
  body: Record<string, unknown>,
  state: OutboxAction['state'] = 'pending',
  path = findingsPath('w1'),
): OutboxAction {
  return {
    id: String(body['id']),
    userId: 'u1',
    path,
    body,
    capturedAt: '2026-12-07T09:00:00.000Z',
    order: 1,
    state,
    reason: null,
    attempts: 0,
    meta: {},
  };
}

describe('ground works helpers (BC27, ADR 0057)', () => {
  it('shows a finding waiting in the outbox after the server findings, once', () => {
    const shown = withQueuedFindings(
      'w1',
      [finding('a')],
      [
        queued({ id: 'b', installation: 'gas', situation: 'not-on-plan', damaged: true }),
        queued({ id: 'a', installation: 'water', situation: 'elsewhere' }),
        queued({ id: 'c', installation: 'gas', situation: 'not-on-plan' }, 'rejected'),
        queued({ id: 'd', installation: 'gas', situation: 'not-on-plan' }, 'pending', '/x'),
      ],
      'Robin',
    );
    expect(shown.map((f) => [f.id, f.waiting])).toEqual([
      ['a', false],
      ['b', true],
    ]);
    expect(shown[1]).toMatchObject({ installation: 'gas', damaged: true, recordedByName: 'Robin' });
  });

  it('sends a distance only for a cable or pipe found elsewhere', () => {
    const elsewhere = findingBody({
      installation: 'water',
      situation: 'elsewhere',
      offsetCm: ' 40 ',
      damaged: false,
      note: '  ',
    });
    expect(elsewhere).toMatchObject({ offsetCm: 40, note: null });
    expect(elsewhere.id).toMatch(/^[0-9a-f-]{36}$/);
    const missing = findingBody({
      installation: 'gas',
      situation: 'not-on-plan',
      offsetCm: '40',
      damaged: true,
      note: 'Yellow sleeve',
    });
    expect(missing).toMatchObject({ offsetCm: null, damaged: true, note: 'Yellow sleeve' });
  });

  it('reads a local date and time as an instant', () => {
    expect(instantOf('2026-12-07T09:30')).toBe(new Date('2026-12-07T09:30').toISOString());
    expect(instantOf('yesterday')).toBeNull();
    expect(localNow(new Date(2026, 11, 7, 9, 5))).toBe('2026-12-07T09:05');
  });
});
