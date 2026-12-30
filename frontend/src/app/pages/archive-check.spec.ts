import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { Api } from '../api/api';
import { settle } from '../testing/settle';
import { ArchiveCheck } from './archive-check';

// BC40, ADR 0216; synthetic names.
async function render(answer: () => Promise<unknown>, of: 'projects' | 'worksites' = 'projects') {
  const get = vi.fn(answer);
  TestBed.configureTestingModule({
    providers: [provideRouter([]), { provide: Api, useValue: { get } }],
  });
  const fixture = TestBed.createComponent(ArchiveCheck);
  const confirmed = vi.fn();
  const cancelled = vi.fn();
  fixture.componentInstance.confirmed.subscribe(confirmed);
  fixture.componentInstance.cancelled.subscribe(cancelled);
  fixture.componentRef.setInput('of', of);
  fixture.componentRef.setInput('id', 'x1');
  fixture.componentRef.setInput('name', 'Quay (demo)');
  await settle(fixture);
  const root = fixture.nativeElement as HTMLElement;
  const press = (text: string): void => {
    [...root.querySelectorAll('button')].find((one) => one.textContent.trim() === text)?.click();
  };
  return { root, get, confirmed, cancelled, press };
}

describe('ArchiveCheck', () => {
  it('archives at once when nothing is open', async () => {
    const { root, get, confirmed } = await render(() => Promise.resolve({ open: [] }));
    expect(get).toHaveBeenCalledWith('/projects/x1/open-ends');
    expect(confirmed).toHaveBeenCalledOnce();
    expect(root.querySelector('button')).toBeNull();
  });

  it('names what is open and waits for an answer', async () => {
    const open = [
      { kind: 'sites', count: 2 },
      { kind: 'tools', count: 1 },
    ];
    const { root, confirmed, cancelled, press } = await render(() => Promise.resolve({ open }));
    expect(root.textContent).toContain('Archive Quay (demo)? This is still open:');
    expect(root.textContent).toContain('Sites that are not archived: 2.');
    expect([...root.querySelectorAll('a')].map((one) => one.getAttribute('href'))).toEqual([
      '/tools',
    ]);
    press('Cancel');
    expect(cancelled).toHaveBeenCalledOnce();
    expect(confirmed).not.toHaveBeenCalled();
    press('Archive anyway');
    expect(confirmed).toHaveBeenCalledOnce();
  });

  it('says when it could not look, and links a site’s work orders', async () => {
    const failed = await render(() => Promise.reject(new Error('offline')));
    expect(failed.root.textContent).toContain('could not check');
    expect(failed.confirmed).not.toHaveBeenCalled();
    TestBed.resetTestingModule();
    const site = await render(
      () => Promise.resolve({ open: [{ kind: 'work-orders', count: 3 }] }),
      'worksites',
    );
    expect(site.root.querySelector('a')?.getAttribute('href')).toBe('/sites/x1');
  });
});
