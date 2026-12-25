import { describe, expect, it } from 'vitest';
import { readFacilities } from '../../src/domain/site-facilities';
import {
  readPollution,
  readPollutionNotice,
  readPumpingJob,
  readPumpingReading,
  readSignCall,
  readSignContact,
  readSignRound,
} from '../../src/domain/site-logs';

const TODAY = '2027-03-04';
const refused = (field: string, reason: string) => ({ ok: false, field, reason });

describe('what the logs of a site take (BC84, BC87, BC88)', () => {
  it('needs the cause, a day that has come and the place of pollution', () => {
    const event = { cause: 'caused', happenedOn: TODAY, place: 'Behind the shed' };
    expect(readPollution(event, TODAY)).toEqual({
      ok: true,
      fields: {
        ...event,
        happenedTime: null,
        product: null,
        litres: null,
        measures: null,
        decisionOn: null,
      },
    });
    expect(readPollution({ ...event, cause: null }, TODAY)).toEqual(refused('cause', 'required'));
    expect(readPollution({ ...event, place: ' ' }, TODAY)).toEqual(refused('place', 'required'));
    expect(readPollution({ ...event, happenedOn: '2027-03-05' }, TODAY)).toMatchObject({
      field: 'happenedOn',
    });
    expect(readPollution({ ...event, happenedTime: '24:10' }, TODAY)).toEqual(
      refused('happenedTime', 'time'),
    );
    expect(readPollution({ ...event, decisionOn: '2027-03-03' }, TODAY)).toEqual(
      refused('decisionOn', 'order'),
    );
    expect(readPollutionNotice({ party: 'authority', toldOn: TODAY }, TODAY)).toEqual(
      refused('how', 'required'),
    );
  });

  it('asks what was not in order on a round, and keeps a call in order of days', () => {
    const round = { madeOn: TODAY, reason: 'daily', inOrder: true };
    expect(readSignRound(round, TODAY)).toMatchObject({ ok: true, fields: { remark: null } });
    expect(readSignRound({ ...round, inOrder: false }, TODAY)).toEqual(
      refused('remark', 'required'),
    );
    const call = { receivedOn: '2027-03-03', onSiteOn: '2027-03-03', repairedOn: TODAY };
    expect(readSignCall(call, TODAY)).toMatchObject({ ok: true, fields: call });
    expect(readSignCall({ ...call, onSiteOn: '2027-03-02' }, TODAY)).toEqual(
      refused('onSiteOn', 'order'),
    );
    expect(readSignContact({ name: 'Robin Mason (demo)' })).toEqual(refused('phone', 'required'));
  });

  it('takes a pumping job before anything is known, and any reading', () => {
    expect(readPumpingJob({ label: 'Basement' })).toMatchObject({
      ok: true,
      fields: { startedOn: null, route: null, litresPerHour: null },
    });
    expect(readPumpingJob({ label: 'Basement', stoppedOn: TODAY })).toEqual(
      refused('stoppedOn', 'order'),
    );
    expect(readPumpingJob({ label: 'Basement', route: 'river' })).toMatchObject({ field: 'route' });
    expect(readPumpingReading({ meter: 'A', readOn: TODAY, litres: 0 }, TODAY)).toMatchObject({
      ok: true,
    });
    expect(readPumpingReading({ meter: 'A', readOn: TODAY, litres: -1 }, TODAY)).toMatchObject({
      field: 'litres',
    });
  });

  it('keeps what nobody answered on a facilities card empty', () => {
    const read = readFacilities({ otherWorkers: 6, items: { toilets: { by: 'main-contractor' } } });
    expect(read).toMatchObject({
      ok: true,
      fields: {
        otherWorkers: 6,
        showerWork: null,
        items: {
          toilets: { by: 'main-contractor', from: null, paper: null },
          firstAid: { by: null, from: null, paper: null },
        },
      },
    });
    expect(readFacilities({ items: { taps: { by: 'somebody' } } })).toMatchObject({ field: 'by' });
    expect(readFacilities({ otherWorkers: 1000 })).toMatchObject({ field: 'otherWorkers' });
  });
});
