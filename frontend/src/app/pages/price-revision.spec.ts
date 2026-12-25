import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { PriceRevisionPage } from './price-revision';

async function render() {
  TestBed.configureTestingModule({ providers: [provideRouter([])] });
  const fixture = TestBed.createComponent(PriceRevisionPage);
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  return {
    root,
    status: () => root.querySelector('[data-price-revision]')?.textContent ?? '',
    fill: async (values: Record<string, string>) => {
      for (const [name, value] of Object.entries(values)) {
        const input = root.querySelector<HTMLInputElement>(`input[name="${name}"]`);
        if (input === null) throw new Error(name);
        input.value = value;
        input.dispatchEvent(new Event('input'));
      }
      await settle(fixture);
    },
  };
}

const EXAMPLE = {
  amount: '10000',
  wageWeight: '0.4',
  wageStart: '31',
  wageNow: '33',
  materialWeight: '0.4',
  materialStart: '100',
  materialNow: '110',
};

describe('PriceRevisionPage', () => {
  it('shows the revised price with the calculation written out', async () => {
    const { root, status, fill } = await render();
    expect(status()).toContain('Fill in the price');
    await fill(EXAMPLE);
    expect(status()).toContain('10,658.06');
    expect(status()).toContain('658.06 more');
    expect(status()).toContain('0.4 × 33 / 31 + 0.4 × 110 / 100 + 0.2');
    expect(root.textContent).toContain('Not validated by a specialist');
    expect(root.textContent).toContain('art. 38/7');
  });

  it('marks the field it cannot read, and explains weights above the whole price', async () => {
    const { root, status, fill } = await render();
    await fill({ ...EXAMPLE, wageStart: 'x' });
    const input = root.querySelector('input[name="wageStart"]');
    expect(input?.getAttribute('aria-invalid')).toBe('true');
    expect(root.querySelector('#revision-wageStart-error')).not.toBeNull();
    await fill({ wageStart: '31', wageWeight: '0.7' });
    expect(input?.getAttribute('aria-invalid')).toBeNull();
    expect(status()).toContain('more than 1');
  });
});
