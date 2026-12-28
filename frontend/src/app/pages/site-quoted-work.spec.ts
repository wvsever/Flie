import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { I18n } from '../i18n/i18n.service';
import { settle } from '../testing/settle';
import { SiteQuotedWork, type QuotedWork } from './site-quoted-work';

const KITCHEN: QuotedWork = {
  title: 'Kitchen',
  version: 2,
  acceptedAt: '2026-06-01T08:00:00.000Z',
  lines: [
    {
      kind: 'labour',
      description: 'Tiler',
      quantityThousandths: 2500,
      unit: 'hour',
      prevention: false,
    },
    {
      kind: 'other',
      description: 'Guard rail',
      quantityThousandths: 1000,
      unit: 'lump-sum',
      prevention: true,
    },
  ],
};

describe('SiteQuotedWork (ADR 0067 amendment)', () => {
  async function render(answer: QuotedWork[] | 500): Promise<HTMLElement> {
    TestBed.configureTestingModule({
      imports: [SiteQuotedWork],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    await TestBed.inject(I18n).loadPages();
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(SiteQuotedWork);
    fixture.componentRef.setInput('siteId', 's1');
    fixture.detectChanges();
    const request = http.expectOne('/api/v1/worksites/s1/quoted-work');
    if (answer === 500) request.flush({}, { status: 500, statusText: 'Error' });
    else request.flush({ quotations: answer });
    await settle(fixture);
    return fixture.nativeElement as HTMLElement;
  }

  it('lists what was accepted and which lines are prevention measures', async () => {
    const root = await render([KITCHEN]);
    expect(root.querySelector('h2')?.textContent).toBe('What the customer accepted');
    expect(root.querySelector('details')?.open).toBe(true);
    expect(root.querySelector('summary')?.textContent).toContain('version 2, accepted');
    const rows = [...root.querySelectorAll('li')].map((row) => row.textContent);
    expect(rows).toHaveLength(2);
    expect(rows[0]).toContain('Labour');
    expect(rows[0]).toContain('2.5');
    expect(rows[0]).not.toContain('prevention measure');
    expect(rows[1]).toContain('prevention measure');
    expect(root.textContent).not.toContain('€');
  });

  it('keeps several quotations closed, and shows no card without one or on a failure', async () => {
    const several = await render([KITCHEN, { ...KITCHEN, title: 'Terrace' }]);
    expect([...several.querySelectorAll('details')].map(({ open }) => open)).toEqual([
      false,
      false,
    ]);
    for (const answer of [[], 500] as const) {
      TestBed.resetTestingModule();
      expect((await render(answer === 500 ? 500 : [])).querySelector('section')).toBeNull();
    }
  });
});
