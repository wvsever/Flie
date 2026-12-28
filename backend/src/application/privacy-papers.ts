/**
 * The company's privacy papers (BC63, ADR 0119), for administrators: the settings the browser
 * writes the drafts from, the blanks the company filled in, and the settings its last kept draft
 * was made from. Flie gives no opinion on whether the company complies and sends nothing.
 */
import {
  EMPTY_ANSWERS,
  PRIVACY_CHOICES,
  readPrivacyAnswers,
  sameSettings,
  type PrivacyAnswers,
  type PrivacySettings,
  type SettingValue,
} from '../domain/privacy-papers';
import { DEFAULT_PHOTO_POLICY, type PhotoPolicy } from '../domain/photos';

import { hasPermission } from '../domain/roles';
import type { CompanyChoiceValues } from '../domain/company-choices';
import { currentChoices, type CompanyChoicesStore } from './company-choices';
import type { Actor, Clock } from './identity-ports';
import { fail, ok, type Result } from './result';
import type { RetentionPolicy, RetentionStore } from './retention-ports';

export interface StoredPapers {
  readonly answers: PrivacyAnswers;
  readonly draft: {
    readonly settings: PrivacySettings;
    readonly at: string;
    readonly byName: string | null;
  } | null;
  readonly version: number;
}

export interface PrivacyPapersStore {
  /** Which kinds of records exist, under their `holds.` name without the prefix. */
  holds(): Promise<Readonly<Record<string, boolean>>>;
  get(): Promise<StoredPapers | null>;
  /**
   * Saves the answers, and with `draft` also the settings the draft was made from. False when
   * someone else saved since `version` (0: nothing saved yet).
   */
  save(
    answers: PrivacyAnswers,
    draft: PrivacySettings | null,
    version: number,
    actorId: string,
    at: string,
  ): Promise<boolean>;
}

export interface PrivacyPapersDeps {
  readonly papers: PrivacyPapersStore;
  readonly choices: CompanyChoicesStore;
  readonly retention: Pick<RetentionStore, 'getPolicy'>;
  readonly photos: { getPolicy(): Promise<PhotoPolicy | null> };
  /** What the installation is connected to, from its configuration: never a name or a secret. */
  readonly services: Readonly<Record<string, boolean>>;
  readonly clock: Clock;
}

export interface PrivacyPapersView extends StoredPapers {
  readonly settings: PrivacySettings;
}

function administrator(actor: Actor | null): Result<Actor> {
  if (actor === null) return fail({ kind: 'unauthenticated' });
  return hasPermission(actor.role, 'company:update') ? ok(actor) : fail({ kind: 'forbidden' });
}

/** What the drafts are made from, out of what was read. */
export function privacySettings(
  choices: CompanyChoiceValues,
  policy: RetentionPolicy,
  photos: PhotoPolicy | null,
  holds: Readonly<Record<string, boolean>>,
  services: Readonly<Record<string, boolean>>,
): PrivacySettings {
  const settings: Record<string, SettingValue> = {};
  for (const field of Object.keys(PRIVACY_CHOICES) as (keyof CompanyChoiceValues)[])
    if (PRIVACY_CHOICES[field]) settings[`choice.${field}`] = choices[field];
  settings['period.time'] = policy.timeRecordYears;
  settings['period.plans'] = policy.planYears;
  settings['period.workOrders'] = policy.workOrderYears;
  settings['period.audit'] = policy.auditYears;
  settings['period.ended'] = policy.endedRecordYears;
  settings['period.attendance'] = policy.officialSubmissionYears;
  settings['period.mileage'] = policy.mileageYears;
  settings['period.receipts'] = policy.receiptYears;
  settings['period.photoDays'] = (photos ?? DEFAULT_PHOTO_POLICY).retentionDays;
  for (const [name, held] of Object.entries(holds)) settings[`holds.${name}`] = held;
  for (const [name, on] of Object.entries(services)) settings[`service.${name}`] = on;
  return settings;
}

async function currentSettings(deps: PrivacyPapersDeps): Promise<PrivacySettings> {
  const [choices, policy, photos, holds] = await Promise.all([
    currentChoices(deps.choices),
    deps.retention.getPolicy(),
    deps.photos.getPolicy(),
    deps.papers.holds(),
  ]);
  return privacySettings(choices, policy, photos, holds, deps.services);
}

async function view(deps: PrivacyPapersDeps): Promise<PrivacyPapersView> {
  const [settings, stored] = await Promise.all([currentSettings(deps), deps.papers.get()]);
  return { settings, ...(stored ?? { answers: EMPTY_ANSWERS, draft: null, version: 0 }) };
}

export async function readPrivacyPapers(
  deps: PrivacyPapersDeps,
  actor: Actor | null,
): Promise<Result<PrivacyPapersView>> {
  const allowed = administrator(actor);
  return allowed.ok ? ok(await view(deps)) : allowed;
}

/**
 * Saves the company's answers. With `draftOf`, the settings the person's draft was written from,
 * it is also kept as the last draft; refused when they changed since the page was opened, because
 * the draft on paper would then not match what Flie remembers of it.
 */
export async function savePrivacyPapers(
  deps: PrivacyPapersDeps,
  actor: Actor | null,
  raw: unknown,
): Promise<Result<PrivacyPapersView>> {
  const allowed = administrator(actor);
  if (!allowed.ok) return allowed;
  const body = (typeof raw === 'object' && raw !== null ? raw : {}) as Record<string, unknown>;
  const version = body['version'];
  if (typeof version !== 'number' || !Number.isSafeInteger(version) || version < 0)
    return fail({ kind: 'invalid', field: 'version', reason: 'required' });
  const read = readPrivacyAnswers(body['answers'], (await deps.papers.get())?.answers.recipients);
  if (!read.ok) return fail({ kind: 'invalid', field: read.field, reason: 'length' });
  const draftOf = body['draftOf'] ?? null;
  const settings = draftOf === null ? null : await currentSettings(deps);
  if (settings !== null && !sameSettings(settings, draftOf))
    return fail({ kind: 'conflict', reason: 'settings-changed' });
  const at = new Date(deps.clock.now()).toISOString();
  return (await deps.papers.save(read.answers, settings, version, allowed.value.userId, at))
    ? ok(await view(deps))
    : fail({ kind: 'conflict', reason: 'stale-version' });
}
