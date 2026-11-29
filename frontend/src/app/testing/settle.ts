import type { ComponentFixture } from '@angular/core/testing';

/** Lets pending HTTP promise chains and signal updates finish, then renders. */
export async function settle(fixture: ComponentFixture<unknown>): Promise<void> {
  for (let round = 0; round < 3; round += 1) {
    await new Promise((resolve) => setTimeout(resolve, 0));
    fixture.detectChanges();
    await fixture.whenStable();
  }
}
