import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { ComplianceSettings } from './compliance-settings';

const OFF = { supervisorsSeeContractValue: false, exportIncludesEvidence: false, version: 0 };

describe('ComplianceSettings', () => {
  let fixture: ComponentFixture<ComplianceSettings>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ComplianceSettings);
    fixture.detectChanges();
    http.expectOne('/api/v1/compliance-policy').flush(OFF);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const box = (name: string): HTMLInputElement => {
    const input = root.querySelector<HTMLInputElement>(`input[name="${name}"]`);
    if (input === null) throw new Error(`no ${name}`);
    return input;
  };

  async function toggle(name: string): Promise<void> {
    box(name).click();
    await settle(fixture);
  }

  async function save(): Promise<void> {
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
  }

  afterEach(() => {
    fixture.destroy();
  });

  it('starts with both choices off, each labelled', async () => {
    await render();
    expect(box('supervisorsSeeContractValue').checked).toBe(false);
    expect(box('exportIncludesEvidence').checked).toBe(false);
    expect(box('supervisorsSeeContractValue').closest('label')?.textContent).toContain(
      'Supervisors see the contract value of their projects',
    );
  });

  it('saves both choices with the version read', async () => {
    await render();
    await toggle('supervisorsSeeContractValue');
    await save();
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/compliance-policy' });
    expect(request.request.body).toEqual({
      supervisorsSeeContractValue: true,
      exportIncludesEvidence: false,
      version: 0,
    });
    request.flush({ ...OFF, supervisorsSeeContractValue: true, version: 1 });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Saved.');
    await toggle('exportIncludesEvidence');
    await save();
    expect(http.expectOne('/api/v1/compliance-policy').request.body).toMatchObject({
      exportIncludesEvidence: true,
      version: 1,
    });
  });

  it('shows what is stored after someone else saved in between', async () => {
    await render();
    await toggle('exportIncludesEvidence');
    await save();
    http
      .expectOne({ method: 'PUT', url: '/api/v1/compliance-policy' })
      .flush({ status: 409, reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http
      .expectOne({ method: 'GET', url: '/api/v1/compliance-policy' })
      .flush({ ...OFF, supervisorsSeeContractValue: true, version: 2 });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(box('supervisorsSeeContractValue').checked).toBe(true);
    expect(box('exportIncludesEvidence').checked).toBe(false);
  });
});
