import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { I18n } from '../i18n/i18n.service';
import { PAYROLL_KINDS, reconcile, type PayrollMapping } from '../shared/payroll';
import { checkExample, EXAMPLE_TOTALS, sameHours } from '../shared/payroll-example';
import { REFERENCE_MAPPING } from '../testing/payroll-week';
import { PayrollMappingCheck } from './payroll-mapping-check';

// BC35, ADR 0023 amendment; the codes belong to no real payroll provider.
const mapping = (codes: Partial<PayrollMapping['codes']> = {}): PayrollMapping => ({
  ...REFERENCE_MAPPING,
  codes: { ...REFERENCE_MAPPING.codes, ...codes },
});

describe('the payroll example', () => {
  it('holds every kind once per person and adds up to the totals written down', () => {
    const { lines, matches } = checkExample(mapping(), 'leave-out');
    expect(matches).toBe(true);
    expect(new Set(lines.map((line) => line.kind))).toEqual(new Set(PAYROLL_KINDS));
    expect(new Set(EXAMPLE_TOTALS.map((total) => total.kind))).toEqual(new Set(PAYROLL_KINDS));
    // One minute lost is seen.
    const [first, ...rest] = lines;
    if (first === undefined) throw new Error('no line');
    const short = [{ ...first, minutes: first.minutes - 1 }, ...rest];
    expect(reconcile(short, EXAMPLE_TOTALS).matches).toBe(false);
  });

  it('adds up whatever Monday the mapping starts on, also over a change of clocks', () => {
    for (const effectiveFrom of ['2026-03-23', '2026-10-19', '2026-12-28'])
      expect(checkExample({ ...mapping(), effectiveFrom }, 'leave-out').matches).toBe(true);
  });

  it('has the columns of the real file and names nobody who exists', () => {
    const { csv } = checkExample(mapping(), 'mark');
    expect(csv.split('\r\n')[0]).toContain('"agency"');
    expect(checkExample(mapping(), 'leave-out').csv.split('\r\n')[0]).not.toContain('"agency"');
    expect(csv).toContain('"EXAMPLE One","2026-05-25","worked","EX-100","480","8:00","no","3"');
  });

  it('adds kinds with one code together and keeps kinds without a code apart', () => {
    const { rows } = checkExample(mapping({ training: 'EX-100' }), 'leave-out');
    expect(rows.find((row) => row.code === 'EX-100')).toMatchObject({
      kinds: ['worked', 'training'],
      minutes: 2_192 + 240,
    });
    expect(rows.filter((row) => row.code === null)).toHaveLength(5);
  });

  it('reads hours as payroll programs print them', () => {
    expect(['36:32', '36,53', '36.53', '36:31', '36.5', '36.52'].map((t) => sameHours(t, 2_192)))
      // 36.5 is another number of hours, not a shorter way to write 36.53.
      .toEqual([true, true, true, false, false, false]);
    expect(['24', '24:00', '24,0'].map((t) => sameHours(t, 1_440))).toEqual([true, true, true]);
    expect(['', 'x', '7:75', '-3', '1.234'].map((t) => sameHours(t, 60))).toEqual(
      Array(5).fill(null),
    );
  });
});

describe('PayrollMappingCheck', () => {
  let fixture: ComponentFixture<PayrollMappingCheck>;
  let root: HTMLElement;
  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideHttpClient()] });
    await TestBed.inject(I18n).loadPages();
    fixture = TestBed.createComponent(PayrollMappingCheck);
    fixture.componentRef.setInput('draft', mapping({ training: 'EX-100' }));
    fixture.componentRef.setInput('mappings', [REFERENCE_MAPPING]);
    fixture.componentRef.setInput('agencyWorkers', 'leave-out');
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
  });
  const text = (selector: string): string =>
    root.querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim() ?? '';
  function type(code: string, value: string): void {
    const field = root.querySelector<HTMLInputElement>(`[data-code="${code}"] input`);
    if (field === null) throw new Error(`no ${code}`);
    field.value = value;
    field.dispatchEvent(new Event('input'));
    fixture.detectChanges();
  }

  it('tries the codes in the form, names shared and missing codes and compares what is typed', () => {
    expect(text('[data-shared]')).toContain('EX-100 (Hours worked, Training)');
    expect(text('[data-without]')).toContain('Public holiday inside a holiday');
    expect(text('[data-code="EX-100"]')).toContain('EX-100: 40:32 expected');
    type('EX-100', '40,53');
    expect(root.querySelector('[data-code="EX-100"] [data-state="same"]')).not.toBeNull();
    type('EX-200', '7:36');
    expect(root.querySelector('[data-code="EX-200"] [data-state="different"]')).not.toBeNull();
    expect(text('[data-summary]')).toContain('other hours than the example: 1');
    type('EX-200', 'one day');
    expect(root.querySelector('[data-code="EX-200"] [data-state="unreadable"]')).not.toBeNull();
    // Another mapping is another file: what was read before does not count for it.
    const select = root.querySelector('select');
    if (select === null) throw new Error('no select');
    select.value = '3';
    select.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(root.querySelector('[data-state]')).toBeNull();
    expect(root.querySelector('[data-shared]')).toBeNull();
  });
});
