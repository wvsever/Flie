import { TestBed } from '@angular/core/testing';
import type { ChainParty } from '../api/models';
import { settle } from '../testing/settle';
import { ChainClauses, type ContractClausesChange } from './chain-clauses';

// BC4, ADR 0030 amendment of 24 December 2026: the clauses of a subcontractor's contract.
const party = (id: string, role: string, contractClauses: readonly string[] = []): ChainParty =>
  ({ id, role, name: `${id} (synthetic)`, version: 1, contractClauses }) as unknown as ChainParty;

describe('ChainClauses (BC4)', () => {
  function create(parties: readonly ChainParty[]) {
    const fixture = TestBed.createComponent(ChainClauses);
    fixture.componentRef.setInput('parties', parties);
    fixture.detectChanges();
    return { fixture, root: fixture.nativeElement as HTMLElement };
  }

  it('says what is not recorded per subcontractor, and leaves out the other contracts', () => {
    const { root } = create([
      party('client', 'client'),
      party('main', 'main-contractor'),
      party('roofer', 'subcontractor'),
      party('mason', 'subcontractor', ['safety-duties', 'safety-own-measures']),
      party('painter', 'subcontractor', [
        'safety-duties',
        'safety-own-measures',
        'attendance-duty',
        'attendance-means',
      ]),
    ]);
    expect(root.querySelector('summary')?.textContent).toContain('2 of 3');
    const rows = [...root.querySelectorAll('li')].map((row) => row.textContent);
    expect(rows).toHaveLength(3);
    expect(rows[0]).toContain('no clause recorded');
    expect(rows[1]).toContain('not recorded: registering attendance, means of registration');
    expect(rows[2]).toContain('all four clauses recorded');
    expect(root.textContent).toContain('large enough');
  });

  it('sends the ticked clauses and closes the form once the contract has a new version', async () => {
    const { fixture, root } = create([party('roofer', 'subcontractor', ['attendance-means'])]);
    const sent: ContractClausesChange[] = [];
    fixture.componentInstance.changed.subscribe((change) => sent.push(change));
    root.querySelector<HTMLButtonElement>('button')?.click();
    await settle(fixture);
    for (const name of ['attendance-means', 'safety-duties'])
      root.querySelector<HTMLInputElement>(`input[name=${name}]`)?.click();
    root.querySelector('form')?.dispatchEvent(new Event('submit'));
    expect(sent.map((change) => change.contractClauses)).toEqual([['safety-duties']]);

    fixture.componentRef.setInput('parties', [{ ...party('roofer', 'subcontractor'), version: 2 }]);
    await settle(fixture);
    expect(root.querySelector('form')).toBeNull();
  });

  it('shows nothing without a subcontractor', () => {
    expect(create([party('client', 'client')]).root.querySelector('details')).toBeNull();
  });
});
