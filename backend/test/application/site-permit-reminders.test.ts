import { describe, expect, it } from 'vitest';
import {
  REMINDERS_PER_NIGHT,
  sendPermitReminders,
  type PermitReminderDeps,
} from '../../src/application/site-permit-reminders';
import type {
  PermitReminderRecord,
  SitePermitSettings,
  SitePermitStore,
} from '../../src/application/site-permits';
import type { SitePermit } from '../../src/domain/site-permits';
import { MockMailSender } from '../../src/integrations/mail/mock';

// BC16, ADR 0052: the nightly run, against an in-memory store and the mock provider.
const NOW = '2026-12-06T03:17:00.000Z';

function permit(id: string, validUntil = '2026-12-09'): SitePermit {
  return {
    id,
    worksiteId: 'site-1',
    kind: 'container',
    label: null,
    authority: null,
    reference: null,
    validFrom: '2026-11-01',
    validUntil,
    conditions: null,
    noticePostedOn: null,
    startLetterSentOn: null,
    mustStartBy: null,
    gipodReference: null,
    gipodRequestedOn: null,
    gipodEnteredOn: null,
    hasFile: false,
    version: 1,
  };
}

/** Only what the nightly run uses; the rest is not called. */
function memoryStore(
  permits: SitePermit[],
  settings: SitePermitSettings | null,
): SitePermitStore & { rows: PermitReminderRecord[] } {
  const rows: PermitReminderRecord[] = [];
  const unused = (): never => {
    throw new Error('not used by the nightly run');
  };
  return {
    rows,
    list: () => Promise.resolve(permits),
    get: unused,
    countForSite: unused,
    create: unused,
    update: unused,
    remove: unused,
    file: unused,
    reserveFile: unused,
    markFileStored: unused,
    forgetFile: unused,
    saveSettings: unused,
    settings: () => Promise.resolve(settings),
    reminders: () => Promise.resolve([...rows]),
    reminderFor: (permitId, validUntil) =>
      Promise.resolve(
        rows.find((r) => r.permitId === permitId && r.validUntil === validUntil) ?? null,
      ),
    claimReminder: (record) => {
      if (rows.some((r) => r.permitId === record.permitId && r.validUntil === record.validUntil))
        return Promise.resolve(false);
      rows.push(record);
      return Promise.resolve(true);
    },
    retryReminder: (before, sendKey, now) => {
      const index = rows.findIndex(
        (r) => r.id === before.id && r.updatedAt === before.updatedAt && r.state === before.state,
      );
      if (index < 0) return Promise.resolve(false);
      rows[index] = {
        ...before,
        sendKey,
        state: 'pending',
        failure: null,
        attempts: before.attempts + 1,
        updatedAt: now,
      };
      return Promise.resolve(true);
    },
    finishReminder: (id, outcome, now) => {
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
function deps(permits: SitePermitStore, mail: MockMailSender | null): PermitReminderDeps {
  return {
    permits,
    store: { getWorksite: () => Promise.resolve(null) },
    clock: { now: () => NOW },
    random: { token: () => 'token', uuid: () => `uuid-${String((counter += 1))}` },
    mail,
    company: () =>
      Promise.resolve({
        displayName: 'Synthetic Builders',
        locale: 'nl',
        timezone: 'Europe/Brussels',
        version: 1,
      }),
  };
}

const ON: SitePermitSettings = {
  reminderDays: 14,
  emailReminders: true,
  vehiclePaperEmailReminders: false,
  version: 1,
};

describe('sendPermitReminders', () => {
  it('does nothing while off, and nothing without a provider (as in a demo)', async () => {
    const off = memoryStore([permit('a')], { ...ON, emailReminders: false });
    expect(await sendPermitReminders(deps(off, new MockMailSender('o@example.invalid')))).toEqual({
      run: 'off',
    });
    expect(await sendPermitReminders(deps(memoryStore([permit('a')], null), null))).toEqual({
      run: 'off',
    });
    const noMail = memoryStore([permit('a')], ON);
    expect(await sendPermitReminders(deps(noMail, null))).toEqual({ run: 'no-mail' });
    expect(noMail.rows).toEqual([]);
  });

  it("sends to the company's own mailbox in its language, once", async () => {
    const store = memoryStore([permit('a')], ON);
    const mail = new MockMailSender('Office <office@example.invalid>');
    expect(await sendPermitReminders(deps(store, mail))).toEqual({
      run: 'done',
      due: 1,
      sent: 1,
      failed: 0,
    });
    expect(await sendPermitReminders(deps(store, mail))).toMatchObject({ sent: 0 });
    expect(mail.sent).toHaveLength(1);
    expect(mail.sent[0]).toMatchObject({
      from: 'Office <office@example.invalid>',
      to: 'office@example.invalid',
      attachments: [],
    });
    expect(mail.sent[0]?.subject).toContain('loopt af op 9 december 2026');
  });

  it('finishes a send an interrupted run left pending, with the same key', async () => {
    const store = memoryStore([permit('a')], ON);
    store.rows.push({
      id: 'r1',
      permitId: 'a',
      worksiteId: 'site-1',
      kind: 'container',
      validUntil: '2026-12-09',
      sendKey: 'kept-key',
      state: 'pending',
      failure: null,
      provider: null,
      providerMessageId: null,
      attempts: 1,
      createdAt: '2026-12-05T03:17:00.000Z',
      updatedAt: '2026-12-05T03:17:00.000Z',
    });
    const mail = new MockMailSender('office@example.invalid');
    await sendPermitReminders(deps(store, mail));
    expect(mail.sent.map((m) => m.idempotencyKey)).toEqual(['permit-reminder-kept-key']);
    expect(store.rows[0]).toMatchObject({ state: 'sent', attempts: 2 });
  });

  it('sends at most the nightly number and leaves the rest for the next night', async () => {
    const many = Array.from({ length: REMINDERS_PER_NIGHT + 3 }, (_, i) =>
      permit(`p${String(i).padStart(2, '0')}`),
    ).map((p, i) => ({ ...p, worksiteId: `site-${String(i)}` }));
    const store = memoryStore(many, ON);
    const mail = new MockMailSender('office@example.invalid');
    expect(await sendPermitReminders(deps(store, mail))).toMatchObject({
      due: REMINDERS_PER_NIGHT + 3,
      sent: REMINDERS_PER_NIGHT,
    });
    expect(await sendPermitReminders(deps(store, mail))).toMatchObject({ sent: 3 });
  });
});
