import type {
  DispatchOutcome,
  LookupOutcome,
  OfficialAttendanceProvider,
  Submission,
} from '../../application/official-attendance-ports';
import type { OfficialProviderId } from '../../domain/official-attendance';

/** What the mock answers to the next send. */
export type MockBehaviour = 'receive' | 'reject' | 'time-out' | 'throw' | 'empty-receipt';

/**
 * A stand-in for an official provider, for tests and local development only (BE2). It sends
 * nothing anywhere. It answers each send as scripted, remembers what it "received" so a lookup
 * can find it, and counts every call so tests can prove that nothing was sent.
 */
export class MockAttendanceProvider implements OfficialAttendanceProvider {
  readonly sent: Submission[] = [];
  readonly looked: string[] = [];
  private readonly received = new Map<string, string>();
  private readonly script: MockBehaviour[] = [];

  constructor(readonly id: OfficialProviderId) {}

  /** Scripts the next answers; once used up, every send is received. */
  answer(...behaviours: MockBehaviour[]): this {
    this.script.push(...behaviours);
    return this;
  }

  /** As if the provider stored a send whose answer was lost. */
  storedAnyway(submissionId: string, reference = `MOCK-${submissionId.slice(0, 8)}`): void {
    this.received.set(submissionId, reference);
  }

  register(submission: Submission): Promise<DispatchOutcome> {
    this.sent.push(submission);
    const behaviour = this.script.shift() ?? 'receive';
    switch (behaviour) {
      case 'receive': {
        const reference = `MOCK-${submission.id.slice(0, 8)}`;
        this.received.set(submission.id, reference);
        return Promise.resolve({ kind: 'received', receiptReference: reference });
      }
      case 'empty-receipt':
        return Promise.resolve({ kind: 'received', receiptReference: '' });
      case 'reject':
        return Promise.resolve({ kind: 'rejected', problems: ['MOCK_REFUSED'] });
      case 'time-out':
        return Promise.resolve({ kind: 'unknown', note: 'timeout' });
      case 'throw':
        return Promise.reject(new Error('mock transport failure'));
    }
  }

  lookup(submission: Submission): Promise<LookupOutcome> {
    this.looked.push(submission.id);
    const reference = this.received.get(submission.id);
    return Promise.resolve(
      reference === undefined
        ? { kind: 'not-found' }
        : { kind: 'found', receiptReference: reference },
    );
  }
}
