import type { Api } from '../api/api';
import type { ComplianceOverview } from '../api/models';
import {
  readyCheck,
  type ReadyCheck,
  type ReadyCheckAnswer,
  type ReadyWelcome,
} from './ready-check-rules';
import type { ComingStart } from './start-notices-rules';

export interface LoadedReadyCheck {
  readonly check: ReadyCheck;
  readonly plan: ReadyCheckAnswer['plan'];
  readonly unpublished: boolean;
  /** The coming starts with their permits; none for a supervisor or from an older server. */
  readonly starts: readonly ComingStart[];
  /** The planned workers' engagements with their welcome (BC44, ADR 0065). */
  readonly welcome: readonly ReadyWelcome[];
  /** Whether the notes about flexi-jobs are read too (BC89, ADR 0154). */
  readonly flexiJobs: boolean;
  /** Whether a newcomer's mentor can be read (BC75, ADR 0180). */
  readonly apprentices: boolean;
  /** A supervisor's notes about apprentices at their sites that day (ADR 0144 amendment). */
  readonly apprenticeNotes: NonNullable<ReadyCheckAnswer['apprenticeNotes']>;
  /** Everyone planned that day, by id and name, in planning order. */
  readonly planned: readonly { readonly id: string; readonly name: string }[];
}

/**
 * The ready-to-start check for one day (BC11, ADR 0032 amendment): two reads, both scoped by the
 * server to what the signed-in member may see, worked out in the browser. An administrator gets
 * the draft for every site; a supervisor the published plan for the sites they supervise.
 */
export async function loadReadyCheck(api: Api, date: string): Promise<LoadedReadyCheck> {
  const [answer, compliance] = await Promise.all([
    api.get<ReadyCheckAnswer>(`/ready-check?date=${date}`),
    api.get<ComplianceOverview>(`/compliance?date=${date}`),
  ]);
  return {
    check: readyCheck({
      date,
      shifts: answer.shifts,
      workers: answer.workers,
      documents: answer.documents,
      worksites: answer.worksites,
      compliance,
      permits: answer.permits,
      safety: answer.safety,
      welcome: answer.welcome ?? [],
      groundWorks: answer.groundWorks ?? [],
      groundPlansNote: answer.groundPlansNote ?? true,
      products: answer.products ?? [],
      power: answer.power ?? [],
      ...(answer.firstAid === undefined ? {} : { firstAid: answer.firstAid }),
      pipelineWorks: answer.pipelineWorks ?? [],
      fireWorks: answer.fireWorks ?? [],
      coordination: answer.coordination ?? [],
      chainChecks: answer.chainChecks ?? [],
      asbestos: answer.asbestos ?? [],
      removals: answer.removals ?? [],
      risks: answer.risks ?? [],
      untoldDevices: answer.untoldDevices ?? [],
      withdrawals: answer.withdrawals ?? [],
      ...(answer.dimonaMissing === undefined ? {} : { dimonaMissing: answer.dimonaMissing }),
      ...(answer.permitRenewals === undefined ? {} : { permitRenewals: answer.permitRenewals }),
      ...(answer.fitnessLook === undefined ? {} : { fitnessLook: answer.fitnessLook }),
      ...(answer.abroad === undefined ? {} : { abroad: answer.abroad }),
    }),
    plan: answer.plan,
    unpublished: answer.unpublished,
    starts: answer.starts ?? [],
    welcome: answer.welcome ?? [],
    flexiJobs: answer.flexiJobs === true,
    apprentices: answer.apprentices === true,
    apprenticeNotes: answer.apprenticeNotes ?? [],
    planned: [
      ...new Map(answer.shifts.map((shift) => [shift.workerId, shift.workerName])).entries(),
    ].map(([id, name]) => ({ id, name })),
  };
}
