import type { CrewMessageKind } from '../api/models';

/**
 * The start of a crew message that another page hands to the site page through the browser's
 * history entry (BC61, ADR 0121): never in the address, never stored, and used once.
 */
export interface CrewMessageDraft {
  readonly body: string;
  readonly tomorrow: boolean;
  /** A safety note unless the page says otherwise. */
  readonly kind?: CrewMessageKind;
}

/** Takes the draft out of the current history entry, so a reload does not offer it again. */
export function takeCrewMessageDraft(): CrewMessageDraft | null {
  const state: unknown = history.state;
  if (typeof state !== 'object' || state === null || !('crewMessage' in state)) return null;
  const { crewMessage, ...rest } = state;
  history.replaceState(rest, '');
  if (typeof crewMessage !== 'object' || crewMessage === null) return null;
  const { body, tomorrow, kind } = crewMessage as Partial<CrewMessageDraft>;
  if (typeof body !== 'string' || typeof tomorrow !== 'boolean') return null;
  return { body, tomorrow, kind: kind === 'instruction' ? kind : 'safety' };
}
