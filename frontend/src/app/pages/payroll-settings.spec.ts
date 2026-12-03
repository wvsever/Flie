import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { PayrollSettings } from './payroll-settings';

const DEFAULT = { agencyWorkers: 'leave-out', version: 0 };

describe('PayrollSettings', () => {
  let fixture: ComponentFixture<PayrollSettings>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PayrollSettings);
    fixture.detectChanges();
    http.expectOne('/api/v1/payroll-policy').flush(DEFAULT);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }

  const radio = (value: string): HTMLInputElement => {
    const input = root.querySelector<HTMLInputElement>(`input[value="${value}"]`);
    if (input === null) throw new Error(`no ${value}`);
    return input;
  };

  async function save(): Promise<void> {
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
  }

  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('starts on leaving agency workers out, with three labelled choices in one group', async () => {
    await render();
    expect(radio('leave-out').checked).toBe(true);
    expect(root.querySelector('legend')?.textContent).toContain(
      'Agency workers in the payroll file',
    );
    expect(radio('mark').closest('label')?.textContent).toContain(
      'Include them, with the agency in an extra column',
    );
    expect(radio('include').closest('label')?.textContent).toContain(
      'Include them like any other worker',
    );
    expect(root.textContent).toContain('Ask your payroll office which file it expects');
  });

  it('saves the choice with the version read', async () => {
    await render();
    radio('mark').click();
    await settle(fixture);
    await save();
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/payroll-policy' });
    expect(request.request.body).toEqual({ agencyWorkers: 'mark', version: 0 });
    request.flush({ agencyWorkers: 'mark', version: 1 });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Saved.');
    expect(radio('mark').checked).toBe(true);
  });

  it('shows what is stored after someone else saved in between', async () => {
    await render();
    radio('include').click();
    await settle(fixture);
    await save();
    http
      .expectOne({ method: 'PUT', url: '/api/v1/payroll-policy' })
      .flush({ status: 409, reason: 'stale-version' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    http.expectOne('/api/v1/payroll-policy').flush({ agencyWorkers: 'mark', version: 2 });
    await settle(fixture);
    expect(radio('mark').checked).toBe(true);
  });
});
