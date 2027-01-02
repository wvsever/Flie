import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { vi } from 'vitest';
import type { CrewMessageDraft } from '../shared/crew-message-draft';
import { contactsMark } from '../shared/prevention-notice';
import { settle } from '../testing/settle';
import PreventionNoticePage from './prevention-notice';

// BC110, ADR 0235: the page with synthetic contacts.
const DOCTOR = {
  id: 'c1',
  version: 1,
  kind: 'physician',
  name: 'Dr. Voorbeeld (demo)',
  phone: '02 000 00 00',
  email: null,
  workerId: null,
};

const SITES = [
  { id: 's2', label: 'Yard', state: 'active' },
  { id: 's1', label: 'Harbour', state: 'active' },
  { id: 's3', label: 'Old site', state: 'archived' },
];

async function open(contacts: unknown[], notices: unknown[] = [], enabled = true) {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
  });
  const http = TestBed.inject(HttpTestingController);
  const fixture = TestBed.createComponent(PreventionNoticePage);
  fixture.detectChanges();
  await settle(fixture);
  http.expectOne('/api/v1/prevention-contacts').flush({ enabled, records: contacts });
  http.expectOne('/api/v1/workers').flush({ workers: [] });
  http.expectOne('/api/v1/employers').flush({ employers: [] });
  await settle(fixture);
  if (enabled) {
    http.expectOne('/api/v1/prevention-notices').flush({ enabled, records: notices });
    await settle(fixture);
    http.expectOne('/api/v1/worksites').flush({ worksites: SITES });
  }
  await settle(fixture);
  return { http, fixture, root: fixture.nativeElement as HTMLElement };
}

describe('PreventionNoticePage (BC110)', () => {
  it('says that the choice is off, and shows no form', async () => {
    const { root } = await open([], [], false);
    expect(root.querySelector('[data-off]')).not.toBeNull();
    expect(root.querySelector('form')).toBeNull();
  });

  it('leaves out a confidential person nobody recorded, and names what the law asks for', async () => {
    const { root } = await open([DOCTOR]);
    const sheet = root.querySelector('[data-sheet]')?.textContent ?? '';
    expect(sheet).toContain('Dr. Voorbeeld (demo), 02 000 00 00');
    expect(sheet).not.toContain('Confidential person');
    const missing = root.querySelector('[data-missing]')?.textContent ?? '';
    expect(missing).toContain('External prevention service');
    expect(missing).not.toContain('Confidential person');
  });

  it('says when it is due again, or to print again after a change', async () => {
    const notice = { id: 'n1', version: 1, printedOn: '2026-02-05' };
    const first = await open([DOCTOR], [{ ...notice, contacts: contactsMark([DOCTOR]) }]);
    expect(first.root.querySelector('[data-state]')?.textContent).toMatch(/Due again by.*2027/);
    TestBed.resetTestingModule();
    const second = await open(
      [{ ...DOCTOR, version: 2 }],
      [{ ...notice, contacts: contactsMark([DOCTOR]) }],
    );
    expect(second.root.querySelector('[data-state]')?.textContent).toContain('Print again');
  });

  it('starts a crew message in the chosen languages, without the contacts', async () => {
    const { root, fixture } = await open([DOCTOR]);
    const go = vi.spyOn(TestBed.inject(Router), 'navigateByUrl').mockResolvedValue(true);
    expect(
      [...root.querySelectorAll('#notice-site option')].map((one) => one.textContent.trim()),
    ).toEqual(['Harbour', 'Yard']);
    for (const label of root.querySelectorAll<HTMLLabelElement>('.chooser label'))
      if (!label.textContent.includes('English')) label.querySelector('input')?.click();
    await settle(fixture);
    expect(root.querySelector('[data-too-many]')?.textContent).toContain('English, Dutch');
    root.querySelector<HTMLAnchorElement>('[data-message="yearly"]')?.click();
    const [tree, extras] = go.mock.calls[0] ?? [];
    expect(String(tree)).toBe('/sites/s1');
    const { crewMessage } = extras?.state as { crewMessage: CrewMessageDraft };
    expect(crewMessage).toMatchObject({ kind: 'instruction', language: 'en' });
    expect(crewMessage.body).toContain('You can go to the company doctor yourself.');
    expect(crewMessage.translations).toHaveLength(5);
    expect(JSON.stringify(crewMessage)).not.toContain('Voorbeeld');
  });

  it('adds a language and records the day it was printed', async () => {
    const { root, fixture, http } = await open([DOCTOR]);
    const polish = [...root.querySelectorAll<HTMLLabelElement>('.chooser label')].find((label) =>
      label.textContent.includes('Polish'),
    );
    polish?.querySelector('input')?.click();
    await settle(fixture);
    expect(root.querySelectorAll('[data-sheet]')).toHaveLength(2);
    expect(root.querySelector('[data-sheet][lang=pl]')).not.toBeNull();
    const done = [...root.querySelectorAll('button')].find((button) =>
      button.textContent.includes('I printed it today'),
    );
    done?.click();
    await settle(fixture);
    const sent = http.expectOne({ method: 'POST', url: '/api/v1/prevention-notices' });
    expect(sent.request.body).toMatchObject({ contacts: contactsMark([DOCTOR]) });
  });
});
