import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { SitePermitGaps } from './site-permit-gaps';
import type { SitePermit } from './site-permit-rules';
import { SitePermits } from './site-permits';

const TODAY = localToday('Europe/Brussels');
const CONTAINER: SitePermit = {
  id: 'p1',
  worksiteId: 's1',
  kind: 'container',
  label: null,
  authority: 'Exampletown road authority (synthetic)',
  reference: 'SYNTH-PERMIT-0001',
  validFrom: shiftDays(TODAY, -10),
  validUntil: shiftDays(TODAY, 3),
  conditions: 'Weekdays only.\nKeep the footpath free.',
  version: 1,
};

describe('SitePermits', () => {
  let fixture: ComponentFixture<SitePermits>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(canManage: boolean, permits: readonly SitePermit[]): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SitePermits);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.componentRef.setInput('canManage', canManage);
    fixture.detectChanges();
    http.expectOne('/api/v1/site-permits?worksiteId=s1').flush({ permits, reminderDays: 14 });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  function type(selector: string, value: string): void {
    const field = root.querySelector<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>(
      selector,
    );
    if (field === null) throw new Error(`no ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event(field instanceof HTMLSelectElement ? 'change' : 'input'));
  }

  const text = (): string => root.textContent.replace(/\s+/g, ' ');

  afterEach(() => {
    fixture.destroy();
  });

  it('shows a supervisor the permits with their state and conditions, and nothing to change', async () => {
    await render(false, [CONTAINER]);
    expect(text()).toContain('Container on the public road Ends soon');
    expect(text()).toContain('Issued by Exampletown road authority (synthetic)');
    expect(text()).toContain('reference SYNTH-PERMIT-0001');
    expect(text()).toContain('Keep the footpath free.');
    expect(root.querySelector('form')).toBeNull();
    expect(root.querySelectorAll('button')).toHaveLength(0);
  });

  it('says only that no permit is recorded when there is none', async () => {
    await render(false, []);
    expect(text()).toContain('No permit recorded for this site.');
  });

  it('lets an administrator record a permit with its reference, never a document', async () => {
    await render(true, []);
    expect(root.querySelector('input[type="file"]')).toBeNull();
    type('#permit-kind', 'other');
    await settle(fixture);
    type('#permit-label', ' Hoist ');
    type('#permit-authority', 'Exampletown (synthetic)');
    type('#permit-reference', 'SYNTH-1');
    type('#permit-from', '2026-12-01');
    type('#permit-until', '2026-12-04');
    type('#permit-conditions', 'Only before 9:00.');
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('form button[type="submit"]')?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/site-permits' });
    expect(request.request.body).toMatchObject({
      worksiteId: 's1',
      kind: 'other',
      label: 'Hoist',
      authority: 'Exampletown (synthetic)',
      reference: 'SYNTH-1',
      validFrom: '2026-12-01',
      validUntil: '2026-12-04',
      conditions: 'Only before 9:00.',
    });
    request.flush({ permit: CONTAINER, replayed: false }, { status: 201, statusText: 'Created' });
    await settle(fixture);
    http.expectOne('/api/v1/site-permits?worksiteId=s1').flush({
      permits: [CONTAINER],
      reminderDays: 14,
    });
    await settle(fixture);
    expect(text()).toContain('Permit recorded.');
  });

  it('records a permit without who issued it, since no duty asks for it', async () => {
    await render(true, []);
    type('#permit-from', '2026-12-01');
    type('#permit-until', '2026-12-04');
    await settle(fixture);
    const submit = root.querySelector<HTMLButtonElement>('form button[type="submit"]');
    expect(submit?.disabled).toBe(false);
    submit?.click();
    const request = http.expectOne({ method: 'POST', url: '/api/v1/site-permits' });
    expect(request.request.body).toMatchObject({ kind: 'container', authority: null });
    request.flush(
      { permit: { ...CONTAINER, authority: null }, replayed: false },
      { status: 201, statusText: 'Created' },
    );
    await settle(fixture);
    http.expectOne('/api/v1/site-permits?worksiteId=s1').flush({
      permits: [{ ...CONTAINER, authority: null }],
      reminderDays: 14,
    });
    await settle(fixture);
    expect(root.querySelector('ul.rows')?.textContent).not.toContain('Issued by');
  });

  it('extends a permit by changing its last day against its version', async () => {
    await render(true, [CONTAINER]);
    root.querySelector<HTMLButtonElement>('.row-actions button')?.click();
    await settle(fixture);
    type('#permit-until-p1', shiftDays(TODAY, 30));
    await settle(fixture);
    root.querySelector<HTMLButtonElement>('.row-actions button[type="submit"]')?.click();
    const request = http.expectOne({ method: 'PATCH', url: '/api/v1/site-permits/p1' });
    expect(request.request.body).toEqual({ validUntil: shiftDays(TODAY, 30), version: 1 });
    request.flush({ ...CONTAINER, validUntil: shiftDays(TODAY, 30), version: 2 });
    await settle(fixture);
    http.expectOne('/api/v1/site-permits?worksiteId=s1').flush({
      permits: [{ ...CONTAINER, validUntil: shiftDays(TODAY, 30), version: 2 }],
      reminderDays: 14,
    });
    await settle(fixture);
    expect(text()).toContain('Last day changed.');
    expect(text()).toContain('Container on the public road Valid');
  });
});

describe('SitePermitGaps on the plan', () => {
  async function render(permits: readonly SitePermit[], dates: readonly string[]) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(SitePermitGaps);
    fixture.componentRef.setInput(
      'shifts',
      dates.map((date) => ({ worksiteId: 's1', worksiteLabel: 'Harbour Lane', date })),
    );
    fixture.detectChanges();
    http.expectOne('/api/v1/site-permits').flush({ permits, reminderDays: 14 });
    await settle(fixture);
    return { fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('shows the Monday shift after a permit that ended on Friday, and nothing once it is extended', async () => {
    const friday = { ...CONTAINER, validFrom: '2026-11-23', validUntil: '2026-12-04' };
    const { fixture, root } = await render([friday], ['2026-12-07']);
    const text = root.textContent.replace(/\s+/g, ' ');
    expect(text).toContain('Shifts after a permit ended');
    expect(text).toContain(
      'Harbour Lane: the permit “Container on the public road” recorded for this site ended on',
    );
    expect(root.querySelector('a')?.getAttribute('href')).toBe('/sites/s1');
    fixture.destroy();
    TestBed.resetTestingModule();

    const extended = await render([{ ...friday, validUntil: '2026-12-11' }], ['2026-12-07']);
    expect(extended.root.querySelector('section')).toBeNull();
    extended.fixture.destroy();
  });

  it('shows nothing for a site with no permit recorded', async () => {
    const { fixture, root } = await render([], ['2026-12-07']);
    expect(root.querySelector('section')).toBeNull();
    fixture.destroy();
  });
});
