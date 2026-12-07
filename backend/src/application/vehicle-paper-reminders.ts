/**
 * Vehicle paper reminders by e-mail (BC45, ADR 0049 amendment of 7 December 2026), through the
 * permit reminders' mailer (ADR 0052). Once a night, when an administrator turned them on and the
 * installation configured a mail provider, each paper of an active vehicle whose last day comes
 * within the company's reminder period, with no later paper of the same kind recorded, is
 * e-mailed once to the company's own mailbox. The mail names the vehicle, the kind of paper, its
 * reference and category if typed, and its last day; never the plate or who holds the vehicle.
 * Advice only: it repeats what the office typed and blocks no trip.
 */
import type { CompanySettings } from '../domain/company';
import { localDateIn } from '../domain/dates';
import { mailLanguage } from '../domain/signature-mail';
import { DEFAULT_REMINDER_DAYS } from '../domain/site-permits';
import { composeVehiclePaperReminder } from '../domain/vehicle-paper-mail';
import { papersDue } from '../domain/vehicle-papers';
import type { Vehicle } from '../domain/vehicles';
import type { Clock, Random } from './identity-ports';
import type { MailSender } from './mail-ports';
import { mailReminders, REMINDERS_PER_NIGHT } from './reminder-mail';
import type { SitePermitSettings } from './site-permits';
import type { VehiclePaperReminderStore, VehiclePaperStore } from './vehicle-papers';

export interface PaperReminderDeps {
  readonly papers: Pick<VehiclePaperStore, 'list'>;
  readonly reminders: VehiclePaperReminderStore;
  readonly vehicles: { listVehicles(): Promise<Vehicle[]> };
  /** The settings shared with site permits: the switch and the reminder period. */
  readonly settings: () => Promise<SitePermitSettings | null>;
  readonly clock: Clock;
  readonly random: Random;
  /** The configured mail provider; null when there is none, and always in a demo. */
  readonly mail: MailSender | null;
  readonly company: () => Promise<CompanySettings | null>;
  /** How many e-mails this run may send: what the permits left of the nightly number. */
  readonly limit?: number;
}

export type PaperReminderRun =
  | { readonly run: 'off' | 'no-mail' }
  | { readonly run: 'done'; readonly due: number; readonly sent: number; readonly failed: number };

/** Counts only, so the log holds no vehicle or personal data. */
export async function sendVehiclePaperReminders(
  deps: PaperReminderDeps,
): Promise<PaperReminderRun> {
  const settings = await deps.settings();
  if (settings === null || !settings.vehiclePaperEmailReminders) return { run: 'off' };
  const mail = deps.mail;
  if (mail === null) return { run: 'no-mail' };
  const company = await deps.company();
  const today = localDateIn(new Date(deps.clock.now()), company?.timezone ?? 'Europe/Brussels');
  const vehicles = (await deps.vehicles.listVehicles()).filter((v) => v.state === 'active');
  const names = new Map(vehicles.map((vehicle) => [vehicle.id, vehicle.label]));
  const due = papersDue(
    await deps.papers.list(),
    today,
    settings.reminderDays > 0 ? settings.reminderDays : DEFAULT_REMINDER_DAYS,
    new Set(names.keys()),
  );
  const { sent, failed } = await mailReminders({
    due,
    log: deps.reminders,
    mail,
    clock: deps.clock,
    random: deps.random,
    limit: deps.limit ?? REMINDERS_PER_NIGHT,
    keyPrefix: 'vehicle-paper-reminder',
    compose: (paper) =>
      Promise.resolve(
        composeVehiclePaperReminder({
          language: mailLanguage(company?.locale),
          company: company?.displayName ?? 'Flie',
          vehicle: names.get(paper.vehicleId) ?? '—',
          kind: paper.kind,
          reference: paper.reference,
          category: paper.category,
          validUntil: paper.validUntil,
        }),
      ),
  });
  return { run: 'done', due: due.length, sent, failed };
}
