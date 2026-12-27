import { TestBed } from '@angular/core/testing';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { changedPrices, QuotationPriceChange, type NewPrices } from './quotation-price-change';

// ADR 0067, amendment of 27 December 2026. Synthetic prices.
const LINES = [
  { id: 'a', price: '45,00', prevention: false },
  { id: 'b', price: '0.33', prevention: false },
  { id: 'c', price: '100', prevention: true },
  { id: 'd', price: '', prevention: false },
  { id: 'e', price: '0', prevention: false },
];

describe('changedPrices', () => {
  it('rounds each price to the cent and skips prevention, empty and free lines', () => {
    expect(changedPrices(LINES, -500)).toEqual({ a: '42.75', b: '0.31' });
    expect(changedPrices(LINES, 250)).toEqual({ a: '46.13', b: '0.34' });
  });
});

describe('QuotationPriceChange', () => {
  const render = async () => {
    const fixture = TestBed.createComponent(QuotationPriceChange);
    fixture.componentRef.setInput('lines', LINES);
    const chosen: NewPrices[] = [];
    // As the page does: the new prices come back as the form's lines.
    let lines = LINES;
    fixture.componentInstance.pricesChosen.subscribe((prices) => {
      chosen.push(prices);
      lines = lines.map((line) => ({ ...line, price: prices[line.id] ?? line.price }));
      fixture.componentRef.setInput('lines', lines);
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const type = async (value: string): Promise<void> => {
      const field = must(root.querySelector<HTMLInputElement>('#quote-change-rate'));
      field.value = value;
      field.dispatchEvent(new Event('input'));
      await settle(fixture);
    };
    const edit = async (id: string, price: string): Promise<void> => {
      lines = lines.map((line) => (line.id === id ? { ...line, price } : line));
      fixture.componentRef.setInput('lines', lines);
      await settle(fixture);
    };
    const press = async (text: string): Promise<void> => {
      must([...root.querySelectorAll('button')].find((b) => b.textContent.trim() === text)).click();
      await settle(fixture);
    };
    const submit = () => must(root.querySelector<HTMLButtonElement>('button[type="submit"]'));
    return { root, type, edit, press, submit, chosen };
  };

  it('refuses a percentage it cannot read or that leaves no price', async () => {
    const page = await render();
    for (const value of ['', '0', 'five', '100', '5,123']) {
      await page.type(value);
      expect(page.submit().disabled, value).toBe(true);
    }
    await page.type('5');
    expect(page.submit().disabled).toBe(false);
  });

  it('changes the prices, and undoes only those nobody touched since', async () => {
    const page = await render();
    await page.type('5');
    await page.press('Change the prices');
    expect(page.chosen).toEqual([{ a: '42.75', b: '0.31' }]);
    expect(page.root.querySelector('[role=status]')?.textContent).toContain(
      '2 prices changed, 3 lines left as they were',
    );
    await page.edit('a', '40');
    await page.press('Undo');
    expect(page.chosen[1]).toEqual({ b: '0.33' });
    expect(page.root.textContent).not.toContain('Undo');
  });
});
