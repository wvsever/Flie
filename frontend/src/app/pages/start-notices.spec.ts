import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { StartNotices } from './start-notices';
import type { ComingStart } from './start-notices-rules';

const TODAY = localToday('Europe/Brussels');

const START: ComingStart = {
  worksiteId: 's1',
  worksiteLabel: 'Mill Road',
  region: 'wallonia',
  firstOn: shiftDays(TODAY, 20),
  permits: [
    {
      id: 'p1',
      worksiteId: 's1',
      kind: 'other',
      label: 'Planning permit',
      authority: null,
      reference: null,
      validFrom: TODAY,
      validUntil: shiftDays(TODAY, 90),
      conditions: null,
      noticePostedOn: shiftDays(TODAY, -1),
      startLetterSentOn: null,
      mustStartBy: null,
      gipodReference: null,
      gipodRequestedOn: null,
      gipodEnteredOn: null,
      hasFile: false,
      version: 3,
    },
  ],
};

async function render(starts: readonly ComingStart[]) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const fixture = TestBed.createComponent(StartNotices);
  fixture.componentRef.setInput('starts', starts);
  let changed = 0;
  fixture.componentInstance.changed.subscribe(() => changed++);
  fixture.detectChanges();
  await settle(fixture);
  return {
    fixture,
    root: fixture.nativeElement as HTMLElement,
    http: TestBed.inject(HttpTestingController),
    changes: () => changed,
  };
}

describe('StartNotices', () => {
  it('shows nothing without a coming start', async () => {
    const { root } = await render([]);
    expect(root.querySelector('[data-start-notices]')).toBeNull();
  });

  it('names the condition and the article, and records today on the permit in one tap', async () => {
    const { fixture, root, http, changes } = await render([START]);
    const letter = root.querySelector('[data-notice="wallonia-letter"]');
    expect(letter?.textContent).toContain('Due by');
    expect(letter?.textContent).toContain('if “Planning permit” is a planning permit');
    expect(letter?.textContent).toContain('art. D.IV.71');
    expect(root.querySelector('[data-notice="wallonia-notice"]')?.textContent).toContain('Done on');
    expect(root.textContent).toContain('Not validated by a specialist');
    const buttons = root.querySelectorAll('button');
    expect(buttons.length).toBe(1);
    buttons[0]?.click();
    const request = http.expectOne('/api/v1/site-permits/p1');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ startLetterSentOn: TODAY, version: 3 });
    request.flush({});
    await settle(fixture);
    expect(changes()).toBe(1);
  });

  it('says so when someone else changed the permit, and reads it again', async () => {
    const { fixture, root, http, changes } = await render([START]);
    root.querySelector('button')?.click();
    http
      .expectOne('/api/v1/site-permits/p1')
      .flush({ error: { reason: 'stale-version' } }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(changes()).toBe(1);
  });
});
