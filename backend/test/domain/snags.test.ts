import { describe, expect, it } from 'vitest';
import {
  DESCRIPTION_MAX,
  isSnagAction,
  LOCATION_MAX,
  mayActOnSnag,
  nextSnagState,
  readSnagText,
  SNAG_ACTIONS,
  SNAG_STATES,
} from '../../src/domain/snags';

// BC19 (ADR 0037): the states of a snag and who may move it.

describe('nextSnagState', () => {
  it('moves open to fixed to accepted', () => {
    expect(nextSnagState('open', 'fix')).toBe('fixed');
    expect(nextSnagState('fixed', 'accept')).toBe('accepted');
  });

  it('reopens a fixed or accepted snag, never an open one', () => {
    expect(nextSnagState('fixed', 'reopen')).toBe('open');
    expect(nextSnagState('accepted', 'reopen')).toBe('open');
    expect(nextSnagState('open', 'reopen')).toBeNull();
  });

  it('names who fixes it until it is accepted, without changing the state', () => {
    expect(nextSnagState('open', 'assign')).toBe('open');
    expect(nextSnagState('fixed', 'assign')).toBe('fixed');
    expect(nextSnagState('accepted', 'assign')).toBeNull();
  });

  it('refuses every other move', () => {
    const allowed = new Set([
      'open:fix',
      'fixed:accept',
      'fixed:reopen',
      'accepted:reopen',
      'open:assign',
      'fixed:assign',
    ]);
    for (const state of SNAG_STATES)
      for (const action of SNAG_ACTIONS)
        if (!allowed.has(`${state}:${action}`))
          expect(nextSnagState(state, action), `${state} ${action}`).toBeNull();
  });
});

describe('mayActOnSnag', () => {
  it('lets everyone on the site record, name and fix, and only managers accept or reopen', () => {
    const crew = { manage: false };
    const manager = { manage: true };
    expect(mayActOnSnag('fix', crew)).toBe(true);
    expect(mayActOnSnag('assign', crew)).toBe(true);
    expect(mayActOnSnag('accept', crew)).toBe(false);
    expect(mayActOnSnag('reopen', crew)).toBe(false);
    for (const action of SNAG_ACTIONS) expect(mayActOnSnag(action, manager)).toBe(true);
  });

  it('knows its actions', () => {
    expect(isSnagAction('fix')).toBe(true);
    expect(isSnagAction('record')).toBe(false);
    expect(isSnagAction(null)).toBe(false);
  });
});

describe('readSnagText', () => {
  it('trims both texts', () => {
    expect(readSnagText({ location: ' Hall ', description: ' Paint chipped ' })).toEqual({
      ok: true,
      text: { location: 'Hall', description: 'Paint chipped' },
    });
  });

  it('requires both and limits their length', () => {
    expect(readSnagText({ location: ' ', description: 'x' })).toMatchObject({
      ok: false,
      refusal: { field: 'location' },
    });
    expect(
      readSnagText({ location: 'x'.repeat(LOCATION_MAX + 1), description: 'x' }),
    ).toMatchObject({ ok: false, refusal: { field: 'location' } });
    expect(readSnagText({ location: 'Hall' })).toMatchObject({
      ok: false,
      refusal: { field: 'description' },
    });
    expect(
      readSnagText({ location: 'Hall', description: 'x'.repeat(DESCRIPTION_MAX + 1) }),
    ).toMatchObject({ ok: false, refusal: { field: 'description' } });
  });
});
