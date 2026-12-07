import type { Api } from '../api/api';
import type { ComplianceOverview } from '../api/models';
import { readyCheck, type ReadyCheck, type ReadyCheckAnswer } from './ready-check-rules';

export interface LoadedReadyCheck {
  readonly check: ReadyCheck;
  readonly plan: ReadyCheckAnswer['plan'];
  readonly unpublished: boolean;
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
      coordination: answer.coordination ?? [],
      ...(answer.abroad === undefined ? {} : { abroad: answer.abroad }),
    }),
    plan: answer.plan,
    unpublished: answer.unpublished,
  };
}
