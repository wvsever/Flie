import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Api } from '../api/api';
import { settle } from '../testing/settle';
import { AcceptanceRecords } from './acceptance-records';
import { canonicalAcceptance, snagLines } from './acceptance-rules';
import { sha256Hex } from './signatures';

const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
const snags = ['b', 'a'].map((id) => ({
  id,
  siteLabel: 'House',
  location: 'Hall',
  description: `Snag ${id}`,
  state: 'open',
}));

describe('acceptance records', () => {
  let fixture: ComponentFixture<AcceptanceRecords>;
  const get = vi.fn();
  const send = vi.fn();
  const element = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const field = (label: string): HTMLInputElement => {
    const found = [...element().querySelectorAll('label')].find((l) =>
      l.textContent.includes(label),
    );
    return document.getElementById(found?.htmlFor ?? '') as HTMLInputElement;
  };
  const type = async (label: string, value: string): Promise<void> => {
    const input = field(label);
    input.value = value;
    input.dispatchEvent(new Event(input.tagName === 'SELECT' ? 'change' : 'input'));
    await settle(fixture);
  };
  const press = async (name: string): Promise<void> => {
    const button = [...element().querySelectorAll('button')].find(
      (b) => b.textContent.trim() === name,
    );
    button?.click();
    await settle(fixture);
  };
  const draw = (index: number): void => {
    const canvas = element().querySelectorAll('canvas')[index];
    if (canvas === undefined) throw new Error('no area to sign');
    canvas.getBoundingClientRect = () => new DOMRect(0, 0, 100, 40);
    canvas.getContext = () => null;
    canvas.dispatchEvent(new MouseEvent('pointerdown', { clientX: 10, clientY: 10 }));
    canvas.dispatchEvent(new MouseEvent('pointermove', { clientX: 50, clientY: 20 }));
  };

  beforeEach(async () => {
    document.body.innerHTML = '';
    get.mockReset().mockResolvedValue({ records: [], canSign: true });
    send.mockReset().mockResolvedValue({});
    TestBed.configureTestingModule({
      providers: [{ provide: Api, useValue: { get, send } }],
    });
    fixture = TestBed.createComponent(AcceptanceRecords);
    document.body.append(element());
    fixture.componentRef.setInput('projectId', PROJECT);
    fixture.componentRef.setInput('projectLabel', 'House');
    fixture.componentRef.setInput('snags', snags);
    await settle(fixture);
  });

  it('signs exactly what was shown, only with two names and two drawings', async () => {
    await type('Phase or building', ' Building  A ');
    await type('Day of the joint visit', '2026-01-05');
    await type('Result', 'with');
    element().querySelector<HTMLInputElement>('fieldset input')?.click();
    await press('Sign on this screen');
    expect(element().textContent).toContain('House, Hall: Snag a');
    expect(element().textContent).not.toContain('Snag b');
    await press('Sign');
    expect(element().textContent).toContain('Both names and both signatures are needed.');
    expect(send).not.toHaveBeenCalled();
    const names = [...element().querySelectorAll<HTMLInputElement>('fieldset input')];
    for (const [index, input] of names.entries()) {
      input.value = `Signer ${String(index)}`;
      input.dispatchEvent(new Event('input'));
      draw(index);
    }
    send.mockRejectedValueOnce(new Error('offline'));
    await press('Sign');
    await vi.waitFor(() => {
      expect(send).toHaveBeenCalledTimes(1);
    });
    await settle(fixture);
    await press('Sign');
    await vi.waitFor(() => {
      expect(send).toHaveBeenCalledTimes(2);
    });
    const [first, second] = send.mock.calls.map((args: unknown[]) => args[2]);
    expect(second).toEqual(first);
    expect(second).toMatchObject({
      part: 'Building A',
      snagIds: ['a'],
      signatures: {
        client: { name: 'Signer 0', strokes: '100,100 500,200' },
        contractor: { name: 'Signer 1' },
        shownDigest: await sha256Hex(
          canonicalAcceptance({
            project: 'House',
            contractor: 'Flie',
            part: 'Building A',
            kind: 'provisional',
            acceptedOn: '2026-01-05',
            outcome: 'with',
            remarks: null,
            snags: ['House, Hall: Snag a'],
          }),
        ),
      },
    });
  });

  it('keeps a paper record without a key, and offers no signing', async () => {
    get.mockResolvedValue({ records: [], canSign: false });
    await press('Save: signed on paper');
    expect(send).toHaveBeenCalledWith(
      'POST',
      `/projects/${PROJECT}/acceptance-records`,
      expect.objectContaining({ part: null, outcome: 'without', snagIds: [], signatures: null }),
    );
    expect(element().textContent).toContain('Signing on the screen needs the key');
    expect(element().textContent).not.toContain('Sign on this screen');
  });

  it('names the snags in one order', () => {
    expect(snagLines(snags)).toEqual(['House, Hall: Snag a', 'House, Hall: Snag b']);
  });
});
