/** A site's power cards as the server gives them (BC112); the rules need only `PowerFacts`. */
import type { LogPage, LogRecord } from './site-log-rules';
import type { PowerFacts } from './site-power-rules';

export interface PowerCard extends LogRecord, PowerFacts {}
export interface PowerPage extends LogPage {
  readonly cards: readonly PowerCard[];
}
