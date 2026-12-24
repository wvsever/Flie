import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { TaxCode } from '../api/models';
import { settle } from '../testing/settle';
import { TaxCodes } from './tax-codes';

const CODES: readonly TaxCode[] = [
  { id: 'a', label: '21%', rateBasisPoints: 2100, invoiceNote: null, active: true, version: 1 },
  {
    id: 'b',
    label: 'Old code',
    rateBasisPoints: 600,
    invoiceNote: 'Statement typed by the company (synthetic)',
    active: false,
    version: 4,
  },
];

async function render() {
  TestBed.configureTestingModule({
    providers: [provideHttpClient(), provideHttpClientTesting()],
  });
  const fixture = TestBed.createComponent(TaxCodes);
  fixture.componentRef.setInput('codes', CODES);
  const changed = vi.fn();
  fixture.componentInstance.changed.subscribe(changed);
  await settle(fixture);
  const element = fixture.nativeElement as HTMLElement;
  const type = (selector: string, value: string) => {
    const input = element.querySelector<HTMLInputElement | HTMLTextAreaElement>(selector);
    if (input === null) throw new Error(`${selector} missing`);
    input.value = value;
    input.dispatchEvent(new Event('input'));
  };
  const submit = async () => {
    element.querySelector('form')?.requestSubmit();
    await settle(fixture);
  };
  return { fixture, element, changed, type, submit, http: TestBed.inject(HttpTestingController) };
}

describe('tax codes', () => {
  it('refuses a rate it cannot read, then adds the code with its printed statement', async () => {
    const { fixture, element, changed, type, submit, http } = await render();
    type('#tax-label', '6% renovation');
    type('#tax-rate', 'six');
    await submit();
    http.expectNone('/api/v1/tax-codes');
    expect(element.querySelector('[role="alert"]')?.textContent).toContain('from 0 to 100');

    type('#tax-rate', '6');
    type('#tax-note', ' Synthetic statement ');
    await submit();
    const request = http.expectOne('/api/v1/tax-codes');
    expect(request.request.body).toMatchObject({
      label: '6% renovation',
      rateBasisPoints: 600,
      invoiceNote: 'Synthetic statement',
    });
    request.flush({});
    await settle(fixture);
    expect(element.querySelector('[role="status"]')?.textContent).toContain(
      'Tax code 6% renovation added.',
    );
    expect(changed).toHaveBeenCalledTimes(1);
    expect(element.querySelector<HTMLInputElement>('#tax-label')?.value).toBe('');
    http.verify();
  });

  it('archives a code and restores one at the version shown', async () => {
    const { fixture, element, changed, http } = await render();
    expect(element.textContent).toContain('Statement typed by the company (synthetic)');
    const press = async (name: string) => {
      element.querySelector<HTMLButtonElement>(`[aria-label="${name}"]`)?.click();
      await settle(fixture);
    };
    await press('Archive 21%');
    const off = http.expectOne('/api/v1/tax-codes/a');
    expect(off.request.body).toMatchObject({ version: 1, active: false });
    off.flush({});
    await settle(fixture);
    await press('Restore Old code');
    const on = http.expectOne('/api/v1/tax-codes/b');
    expect(on.request.body).toMatchObject({ version: 4, active: true });
    on.flush(
      { type: 'about:blank', status: 409, reason: 'stale-version' },
      { status: 409, statusText: 'Conflict' },
    );
    await settle(fixture);
    expect(element.querySelector('[role="alert"]')).not.toBeNull();
    // The page reads the list again after a refusal too.
    expect(changed).toHaveBeenCalledTimes(2);
    http.verify();
  });

  it('changes the statement of a code in use, longer than a line of text', async () => {
    const { fixture, element, changed, type, http } = await render();
    // An archived code is not on new lines, so its statement stays as it is.
    expect(element.querySelector('[aria-label="Change the statement of Old code"]')).toBeNull();
    element.querySelector<HTMLButtonElement>('[aria-label="Change the statement of 21%"]')?.click();
    await settle(fixture);
    const words = 'Synthetic words. '.repeat(60);
    type('#tax-note-edit', words);
    element.querySelector<HTMLTextAreaElement>('#tax-note-edit')?.form?.requestSubmit();
    await settle(fixture);
    const request = http.expectOne('/api/v1/tax-codes/a');
    expect(request.request.body).toEqual({ version: 1, invoiceNote: words.trim() });
    request.flush({});
    await settle(fixture);
    expect(element.querySelector('#tax-note-edit')).toBeNull();
    expect(changed).toHaveBeenCalledTimes(1);
    http.verify();
  });
});
