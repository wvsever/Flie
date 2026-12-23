import { describe, expect, it } from 'vitest';
import type { ReminderOutcome } from '../../src/application/reminder-mail';
import type { SitePermitSettings } from '../../src/application/site-permits';
import {
  sendVehiclePaperReminders,
  type PaperReminderDeps,
} from '../../src/application/vehicle-paper-reminders';
import type {
  VehiclePaperReminderRecord,
  VehiclePaperReminderStore,
} from '../../src/application/vehicle-papers';
import type { VehiclePaper } from '../../src/domain/vehicle-papers';
import type { Vehicle } from '../../src/domain/vehicles';
import { MockMailSender } from '../../src/integrations/mail/mock';

// BC45, ADR 0049 amendment of 7 December 2026: the nightly vehicle paper e-mail, through the
// permit reminders' mailer, against an in-memory log and the mock provider only.
const NOW = '2026-12-06T03:17:00.000Z';
const ON: SitePermitSettings = {
  reminderDays: 14,
  emailReminders: false,
  vehiclePaperEmailReminders: true,
  version: 1,
};

const vehicle = (id: string, state: 'active' | 'archived' = 'active'): Vehicle =>
  ({
    id,
    label: `Van ${id} (demo)`,
    plate: '1-SYN-001',
    unit: 'km',
    state,
    version: 1,
  }) as Vehicle;

const paper = (id: string, vehicleId: string, validUntil = '2026-12-09'): VehiclePaper => ({
  id,
  vehicleId,
  kind: 'inspection-certificate',
  reference: 'SYNTH-CERT-0001',
  category: null,
  validUntil,
  version: 1,
});

function memoryLog(): VehiclePaperReminderStore & { rows: VehiclePaperReminderRecord[] } {
  const rows: VehiclePaperReminderRecord[] = [];
  return {
    rows,
    list: () => Promise.resolve([...rows]),
    find: (p) =>
      Promise.resolve(
        rows.find((r) => r.paperId === p.id && r.validUntil === p.validUntil) ?? null,
      ),
    claim: (p, id, sendKey, now) => {
      if (rows.some((r) => r.paperId === p.id && r.validUntil === p.validUntil))
        return Promise.resolve(false);
      rows.push({
        id,
        paperId: p.id,
        vehicleId: p.vehicleId,
        kind: p.kind,
        validUntil: p.validUntil,
        sendKey,
        state: 'pending',
        failure: null,
        provider: null,
        providerMessageId: null,
        attempts: 1,
        createdAt: now,
        updatedAt: now,
      });
      return Promise.resolve(true);
    },
    retry: (before, sendKey, now) => {
      const index = rows.findIndex((r) => r.id === before.id && r.updatedAt === before.updatedAt);
      if (index < 0) return Promise.resolve(false);
      rows[index] = {
        ...before,
        sendKey,
        state: 'pending',
        attempts: before.attempts + 1,
        updatedAt: now,
      };
      return Promise.resolve(true);
    },
    finish: (id: string, outcome: ReminderOutcome, now: string) => {
      const index = rows.findIndex((r) => r.id === id);
      const row = rows[index];
      if (row !== undefined)
        rows[index] = {
          ...row,
          state: outcome.ok ? 'sent' : 'failed',
          failure: outcome.ok ? null : outcome.reason,
          provider: outcome.provider,
          providerMessageId: outcome.ok ? outcome.messageId : null,
          updatedAt: now,
        };
      return Promise.resolve();
    },
  };
}

let counter = 0;
function deps(
  papers: VehiclePaper[],
  vehicles: Vehicle[],
  log: VehiclePaperReminderStore,
  mail: MockMailSender | null,
  settings: SitePermitSettings | null = ON,
  limit?: number,
): PaperReminderDeps {
  return {
    papers: { list: () => Promise.resolve(papers) },
    reminders: log,
    vehicles: { listVehicles: () => Promise.resolve(vehicles) },
    settings: () => Promise.resolve(settings),
    clock: { now: () => NOW },
    random: { token: () => 'token', uuid: () => `uuid-${String((counter += 1))}` },
    mail,
    company: () =>
      Promise.resolve({
        displayName: 'Synthetic Builders',
        locale: 'en',
        timezone: 'Europe/Brussels',
        version: 1,
      }),
    ...(limit === undefined ? {} : { limit }),
  };
}

describe('sendVehiclePaperReminders', () => {
  it('does nothing while off, and nothing without a provider (as in a demo)', async () => {
    const log = memoryLog();
    const mail = new MockMailSender('office@example.invalid');
    const one = [paper('a', 'v1')];
    expect(
      await sendVehiclePaperReminders(
        deps(one, [vehicle('v1')], log, mail, { ...ON, vehiclePaperEmailReminders: false }),
      ),
    ).toEqual({ run: 'off' });
    // The permit switch alone does not send vehicle papers.
    expect(
      await sendVehiclePaperReminders(
        deps(one, [vehicle('v1')], log, mail, {
          ...ON,
          emailReminders: true,
          vehiclePaperEmailReminders: false,
        }),
      ),
    ).toEqual({ run: 'off' });
    expect(await sendVehiclePaperReminders(deps(one, [vehicle('v1')], log, null))).toEqual({
      run: 'no-mail',
    });
    expect(log.rows).toEqual([]);
    expect(mail.sent).toEqual([]);
  });

  it("sends once to the company's own mailbox, without the plate", async () => {
    const log = memoryLog();
    const mail = new MockMailSender('Office <office@example.invalid>');
    const run = deps([paper('a', 'v1')], [vehicle('v1')], log, mail);
    expect(await sendVehiclePaperReminders(run)).toEqual({
      run: 'done',
      due: 1,
      sent: 1,
      failed: 0,
    });
    expect(await sendVehiclePaperReminders(run)).toMatchObject({ sent: 0 });
    expect(mail.sent).toHaveLength(1);
    const [message] = mail.sent;
    expect(message).toMatchObject({ to: 'office@example.invalid', attachments: [] });
    expect(message?.idempotencyKey).toMatch(/^vehicle-paper-reminder-/);
    expect(message?.subject).toContain(
      'Inspection certificate of Van v1 (demo) ends on 9 December',
    );
    expect(`${message?.subject ?? ''}${message?.text ?? ''}`).not.toContain('1-SYN-001');
  });

  it('leaves out archived vehicles and respects what the permits left of the night', async () => {
    const log = memoryLog();
    const mail = new MockMailSender('office@example.invalid');
    const papers = [paper('a', 'v1'), paper('b', 'v2'), paper('c', 'old')];
    const vehicles = [vehicle('v1'), vehicle('v2'), vehicle('old', 'archived')];
    expect(await sendVehiclePaperReminders(deps(papers, vehicles, log, mail, ON, 1))).toEqual({
      run: 'done',
      due: 2,
      sent: 1,
      failed: 0,
    });
    expect(await sendVehiclePaperReminders(deps(papers, vehicles, log, mail, ON, 0))).toMatchObject(
      {
        sent: 0,
      },
    );
    expect(await sendVehiclePaperReminders(deps(papers, vehicles, log, mail))).toMatchObject({
      sent: 1,
    });
    expect(log.rows.map((r) => r.paperId).sort()).toEqual(['a', 'b']);
  });

  it('records a refused send and tries it again with a new key', async () => {
    const log = memoryLog();
    const run = (mail: MockMailSender) => deps([paper('a', 'v1')], [vehicle('v1')], log, mail);
    await sendVehiclePaperReminders(run(new MockMailSender('office@refuse.example.invalid')));
    expect(log.rows[0]).toMatchObject({ state: 'failed', failure: 'rejected', attempts: 1 });
    const firstKey = log.rows[0]?.sendKey;
    await sendVehiclePaperReminders(run(new MockMailSender('office@example.invalid')));
    expect(log.rows[0]).toMatchObject({ state: 'sent', attempts: 2 });
    expect(log.rows[0]?.sendKey).not.toBe(firstKey);
  });
});
