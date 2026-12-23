/**
 * The art. 31 note on a crew message (BC26, ADR 0047 amendment of 7 December 2026), worked out in
 * the browser from what the sender's read returns: the crew a message would reach, each with
 * their employer that day, and whether the site's chain records the instructions clause on a
 * contract the company itself is party to. Workers of the company itself and of a temporary work
 * agency (placed under chapters I and II of the Act of 24 July 1987) raise nothing. Advice only:
 * Flie decides no lawfulness and never blocks a message. Pure functions, no I/O.
 */
import type { CrewEmployers } from '../api/models';

export interface InstructionsNote {
  /** How many recipients work for another company that day. */
  readonly workers: number;
  /** Their employers' names, each once, in the order first met. */
  readonly employers: readonly string[];
}

/** The note to show once before sending, or null when there is nothing to say. */
export function instructionsNote(read: CrewEmployers | null): InstructionsNote | null {
  if (read === null || read.instructionsClauseRecorded) return null;
  const others = read.crew.filter((member) => !member.ownCompany && !member.temporaryAgency);
  if (others.length === 0) return null;
  return {
    workers: others.length,
    employers: [...new Set(others.map((member) => member.employerName))],
  };
}
