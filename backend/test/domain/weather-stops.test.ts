import { describe, expect, it } from 'vitest';
import { applyStopAction, plannedAt, readNewStop } from '../../src/domain/weather-stops';

const DAY = '2027-01-13';
const NOW = Date.parse('2027-01-13T09:00:00.000Z');
const START = '2027-01-12T23:00:00.000Z';
const localDate = (iso: string): string => iso.slice(0, 10);
const WORKER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e02';
const OTHER = '5f2c1d4b-7e3a-4b9c-8d1f-2a3b4c5d6e01';
const body = (overrides: Record<string, unknown> = {}): Record<string, unknown> => ({
  weather: 'rain',
  stoppedAt: '2027-01-13T09:00:00.000Z',
  workerIds: [WORKER, OTHER, WORKER],
  ...overrides,
});

describe('reading a new weather stop', () => {
  it('takes the crew once each and nothing told to stay unless said', () => {
    expect(readNewStop(body(), DAY, NOW, localDate, START)).toEqual({
      ok: true,
      value: {
        date: DAY,
        kind: 'stopped',
        weather: 'rain',
        stoppedAt: '2027-01-13T09:00:00.000Z',
        keptAvailable: false,
        workerIds: [OTHER, WORKER],
      },
    });
  });

  it.each(['told-not-to-come', 'could-not-start'])('takes %s as the whole day', (kind) => {
    const read = readNewStop(
      body({ kind, stoppedAt: undefined, keptAvailable: true }),
      DAY,
      NOW,
      localDate,
      START,
    );
    expect(read).toMatchObject({ value: { kind, stoppedAt: START, keptAvailable: false } });
  });

  it.each([
    [{ kind: 'ill' }, 'kind', 'unknown'],
    [{ weather: 'dry' }, 'weather', 'unknown'],
    [{ stoppedAt: '09:00' }, 'stoppedAt', 'instant'],
    [{ stoppedAt: '2027-01-13T10:00:00.000Z' }, 'stoppedAt', 'future'],
    [{ stoppedAt: '2027-01-12T09:00:00.000Z' }, 'stoppedAt', 'other-day'],
    [{ keptAvailable: 'yes' }, 'keptAvailable', 'boolean'],
    [{ workerIds: [] }, 'workerIds', 'required'],
    [{ workerIds: ['x'] }, 'workerIds', 'uuid'],
  ])('refuses %o', (overrides, field, reason) => {
    expect(readNewStop(body(overrides), DAY, NOW, localDate, START)).toEqual({
      ok: false,
      refusal: { field, reason },
    });
  });
});

describe('acting on a stop', () => {
  const stop = {
    date: DAY,
    stoppedAt: '2027-01-13T08:00:00.000Z',
    resumedAt: null,
    keptAvailable: false,
    withdrawn: false,
  };
  const act = (input: Record<string, unknown>) => applyStopAction(stop, input, NOW, localDate);

  it('resumes after the stop, never before it', () => {
    expect(act({ action: 'resume', resumedAt: '2027-01-13T08:45:00.000Z' })).toMatchObject({
      ok: true,
      value: { next: { resumedAt: '2027-01-13T08:45:00.000Z' } },
    });
    expect(act({ action: 'resume', resumedAt: '2027-01-13T08:00:00.000Z' })).toEqual({
      ok: false,
      refusal: { field: 'resumedAt', reason: 'before-stop' },
    });
  });

  it('records or takes back that the crew stayed available, and withdraws', () => {
    expect(act({ action: 'keep-available', keptAvailable: true })).toMatchObject({
      value: { next: { keptAvailable: true } },
    });
    expect(act({ action: 'withdraw' })).toMatchObject({ value: { next: { withdrawn: true } } });
    expect(act({ action: 'pay' })).toMatchObject({ ok: false });
  });
});

it('takes the planned times at the site on the day only, in order', () => {
  const shift = (workerId: string, startsAt: string, site = 'a', date = DAY) => ({
    workerId,
    worksiteId: site,
    date,
    startsAt,
    endsAt: '16:00',
  });
  const planned = plannedAt(
    [
      shift(WORKER, '13:00'),
      shift(WORKER, '07:30'),
      shift(WORKER, '08:00', 'b'),
      shift(OTHER, '07:00', 'a', '2027-01-14'),
    ],
    'a',
    DAY,
  );
  expect([...planned.keys()]).toEqual([WORKER]);
  expect(planned.get(WORKER)?.map((range) => range.startsAt)).toEqual(['07:30', '13:00']);
});
