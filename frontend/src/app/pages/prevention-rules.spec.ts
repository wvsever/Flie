import {
  draftBy,
  kindState,
  proposedEnd,
  type PreventionDocument,
  type PreventionKind,
} from './prevention-rules';

const TODAY = '2026-12-23';
const one = (
  startsOn: string,
  endsOn: string | null,
  kind: PreventionKind = 'action-plan',
): PreventionDocument => ({
  id: startsOn,
  kind,
  reference: null,
  organisation: null,
  startsOn,
  endsOn,
});
const state = (...documents: PreventionDocument[]) => kindState(documents, 'action-plan', TODAY);

it('proposes five years for the global plan and one for the action plan', () => {
  expect(proposedEnd('global-plan', '2024-01-01')).toBe('2028-12-31');
  expect(proposedEnd('action-plan', '2026-07-01')).toBe('2027-06-30');
  expect(proposedEnd('external-service', '2024-01-01')).toBe('');
  expect(proposedEnd('global-plan', '')).toBe('');
});

it('says where a kind stands today', () => {
  expect(state().state).toBe('not-recorded');
  expect(state(one('2024-01-01', '2028-12-31', 'global-plan')).state).toBe('not-recorded');
  expect(state(one('2026-07-01', '2027-06-30')).state).toBe('current');
  expect(state(one('2026-01-01', '2026-12-31')).state).toBe('ends-soon');
  expect(state(one('2025-01-01', '2025-12-31')).state).toBe('ended');
  expect(state(one('2027-01-01', '2027-12-31')).state).toBe('future');
  expect(state(one('2020-01-01', null)).state).toBe('current');
});

it('is content when the next plan follows on, and not when it leaves a gap', () => {
  const now = one('2026-01-01', '2026-12-31');
  expect(state(one('2027-01-01', '2027-12-31'), now)).toEqual({ state: 'current', document: now });
  expect(state(one('2027-02-01', '2027-12-31'), now).state).toBe('ends-soon');
});

it('names the day the Committee has the next draft', () => {
  expect(draftBy('2026-12-31')).toBe('2026-11-01');
  expect(draftBy('2027-06-30')).toBe('2027-05-01');
});
