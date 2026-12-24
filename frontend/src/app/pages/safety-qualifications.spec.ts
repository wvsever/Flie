import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { SafetyProfile, SafetyQualification } from '../api/models';
import { SafetyQualifications } from './safety-qualifications';

// BC8, ADR 0039 amendment of 24 December 2026: ask about an earlier VCA certificate.
describe('SafetyQualifications (BC8)', () => {
  function note(profile: SafetyProfile | null, kinds: readonly string[], exempt = false) {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(SafetyQualifications);
    const records = kinds.map((kind, index) => ({
      id: String(index),
      kind,
      label: null,
      issuer: null,
      reference: null,
      exemptionReason: null,
      obtainedOn: '2025-03-03',
      validUntil: null,
      version: 1,
    }));
    fixture.componentRef.setInput('records', records);
    fixture.componentRef.setInput('profile', profile);
    fixture.componentRef.setInput('workerId', 'w1');
    fixture.componentRef.setInput('workerName', 'Robin (demo)');
    fixture.componentRef.setInput('today', '2026-12-24');
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    if (exempt) {
      root.querySelector<HTMLInputElement>('input[name=exempt]')?.click();
      fixture.detectChanges();
    }
    return root.querySelector('[data-may-count]');
  }
  const pc124 = { pc124BlueCollar: true, sectorEntryOn: null } as unknown as SafetyProfile;

  it('asks before the first basic safety training of a PC 124 worker', () => {
    expect(note(pc124, ['first-aid'])?.textContent).toContain('VCA');
  });

  it('does not ask for another worker, once a training is recorded or for an exemption', () => {
    expect(note(null, [])).toBeNull();
    TestBed.resetTestingModule();
    expect(note(pc124, ['basic-safety'])).toBeNull();
    TestBed.resetTestingModule();
    expect(note(pc124, [], true)).toBeNull();
  });
});
