import { Injectable } from '@angular/core';

/** Takes the browser out of the app; on its own so that a test can stand in for it. */
@Injectable({ providedIn: 'root' })
export class LeaveApp {
  to(address: string): void {
    window.location.assign(address);
  }
}
