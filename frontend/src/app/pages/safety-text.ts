import type { SafetyKind } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import type { I18n } from '../i18n/i18n.service';
import type { SafetyLack } from './safety-rules';

/** Words for safety qualifications (BC8, ADR 0039), shared by the pages that show them. */
export const safetyKindKey = (kind: SafetyKind): MessageKey => `safety.kind.${kind}` as MessageKey;

/** "Working at height: ended on 1 March 2026", for a kind a worker lacks on a day. */
export function lackText(i18n: I18n, lack: SafetyLack): string {
  const kind = i18n.t(safetyKindKey(lack.kind));
  // Due with no first day yet: within a month of the first day on a construction site.
  if (lack.why === 'due' && lack.on === null) return i18n.t('safety.lack.dueFirst', { kind });
  // Covered by a training or an exemption: the site information is still needed before the
  // first day (art. 50bis, § 4, which art. 50septies does not exempt from).
  if (lack.why === 'info' && lack.on === null) return i18n.t('safety.lack.infoFirst', { kind });
  return i18n.t(`safety.lack.${lack.why}` as MessageKey, {
    kind,
    date: lack.on === null ? '' : i18n.formatLocalDate(lack.on),
  });
}

/** Several lacks in one sentence. */
export function lacksText(i18n: I18n, lacks: readonly SafetyLack[]): string {
  return new Intl.ListFormat(i18n.locale(), { type: 'conjunction' }).format(
    lacks.map((lack) => lackText(i18n, lack)),
  );
}
