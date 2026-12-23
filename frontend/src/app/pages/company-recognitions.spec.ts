import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { CompanyRecognitions } from './company-recognitions';
import type { CompanyRecognition } from './recognition-rules';

// BC31, ADR 0083: the company's own recognitions, typed from its certificate; synthetic data.
const PATH = '/api/v1/company-recognitions';
const today = localToday('Europe/Brussels');
const ONE: CompanyRecognition = {
  id: 'r1',
  category: 'D',
  recognitionClass: 2,
  registerNumber: 'SYNTH-1',
  provisional: true,
  validUntil: shiftDays(today, 60),
};

describe('CompanyRecognitions (BC31)', () => {
  let fixture: ComponentFixture<CompanyRecognitions>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (selector: string): string =>
    root().querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim() ?? '';
  const answer = async (recognitions: CompanyRecognition[]): Promise<void> => {
    http.expectOne({ method: 'GET', url: PATH }).flush({ recognitions });
    await settle(fixture);
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(CompanyRecognitions);
    fixture.detectChanges();
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('shows a provisional recognition with the day to ask for its extension', async () => {
    await answer([ONE]);
    expect(text('.row')).toContain('D, class 2');
    expect(text('.row')).toContain('Provisional');
    expect(text('.row')).toContain('Ask for the extension by');
    root().querySelector<HTMLButtonElement>('[aria-label="Remove D, class 2"]')?.click();
    http.expectOne({ method: 'DELETE', url: `${PATH}/r1` }).flush({ removed: true });
    await settle(fixture);
    await answer([]);
    expect(text('[role="status"]')).toContain('D, class 2 removed.');
    expect(text('.rows')).toContain('No recognition recorded.');
  });

  it('records one, and says when the category is already there', async () => {
    await answer([]);
    const choose = (name: string, value: string): void => {
      const select = root().querySelector<HTMLSelectElement>(`[name="${name}"]`);
      if (select === null) throw new Error(`no ${name}`);
      select.value = value;
      select.dispatchEvent(new Event('change'));
    };
    choose('category', 'D13');
    choose('class', '3');
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    const post = http.expectOne({ method: 'POST', url: PATH });
    expect(post.request.body).toMatchObject({
      category: 'D13',
      recognitionClass: 3,
      registerNumber: '',
      provisional: false,
      validUntil: null,
    });
    post.flush({ status: 409, reason: 'category-taken' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    await answer([ONE]);
    expect(text('[role="alert"]')).toContain('already recorded');
  });
});
