import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { SafetyQualification } from '../api/models';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { MySafety } from './my-safety';

const today = localToday('Europe/Brussels');
const record = (over: Partial<SafetyQualification>): SafetyQualification => ({
  id: 'q',
  workerId: 'w',
  kind: 'work-at-height',
  label: null,
  issuer: null,
  reference: null,
  obtainedOn: shiftDays(today, -400),
  validUntil: null,
  exemptionReason: null,
  exemptionGround: null,
  withdrawnOn: null,
  version: 1,
  ...over,
});

describe('MySafety on a worker’s Today (decision of 6 December 2026)', () => {
  async function render(qualifications: SafetyQualification[]): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(MySafety);
    fixture.detectChanges();
    http.expectOne('/api/v1/me/safety-qualifications').flush({ qualifications });
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  }

  it('hides the card while every qualification is valid', async () => {
    const root = await render([record({ id: 'a' }), record({ id: 'b', kind: 'forklift' })]);
    expect(root.querySelector('section')).toBeNull();
  });

  it('shows only those ending within 30 days or ended, not one a newer record replaced', async () => {
    const root = await render([
      record({ id: 'ok', kind: 'first-aid' }),
      record({ id: 'soon', kind: 'forklift', validUntil: shiftDays(today, 10) }),
      record({ id: 'gone', kind: 'crane', validUntil: shiftDays(today, -5) }),
      record({ id: 'old', validUntil: shiftDays(today, -100) }),
      record({ id: 'new', obtainedOn: shiftDays(today, -99) }),
    ]);
    expect(root.querySelectorAll('li')).toHaveLength(2);
  });
});
