import { Injectable } from '@angular/core';

/** For this long after the signal came back, a send that failed is tried again every second. */
const JUST_BACK_MS = 5_000;
const AGAIN_MS = 1_000;

/**
 * A browser says that the signal is back a moment before its network answers (ADR 0007). A send
 * that fails in that moment would wait on the device until somebody opens the page again.
 */
@Injectable({ providedIn: 'root' })
export class SignalBack {
  private at = 0;

  constructor() {
    window.addEventListener('online', () => (this.at = Date.now()));
  }

  /** Sends, and sends again while the signal has only just come back. */
  async send<T>(send: () => Promise<T>, failed: (answer: T) => boolean): Promise<T> {
    for (;;) {
      const answer = await send();
      if (!failed(answer) || Date.now() - this.at > JUST_BACK_MS) return answer;
      await new Promise((resolve) => setTimeout(resolve, AGAIN_MS));
    }
  }
}
