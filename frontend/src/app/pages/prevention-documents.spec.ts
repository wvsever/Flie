import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import { PreventionDocuments } from './prevention-documents';
import type { PreventionDocument } from './prevention-rules';

// BC37, ADR 0084: references to the company's prevention documents; synthetic data.
const PATH = '/api/v1/prevention-documents';
const today = localToday('Europe/Brussels');
const PLAN: PreventionDocument = {
  id: 'd1',
  kind: 'action-plan',
  reference: 'SYNTH-YAP',
  organisation: null,
  startsOn: shiftDays(today, -335),
  endsOn: shiftDays(today, 30),
};

describe('PreventionDocuments (BC37)', () => {
  let fixture: ComponentFixture<PreventionDocuments>;
  let http: HttpTestingController;
  const root = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const text = (selector: string): string =>
    root().querySelector(selector)?.textContent.replace(/\s+/g, ' ').trim() ?? '';
  const input = (name: string): HTMLInputElement => {
    const found = root().querySelector<HTMLInputElement>(`[name="${name}"]`);
    if (found === null) throw new Error(`no ${name}`);
    return found;
  };
  const answer = async (documents: PreventionDocument[]): Promise<void> => {
    http.expectOne({ method: 'GET', url: PATH }).flush({ documents });
    await settle(fixture);
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PreventionDocuments);
    fixture.detectChanges();
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('says what is recorded, what ends soon and what is not recorded', async () => {
    await answer([PLAN]);
    expect(text('[aria-label="Yearly action plan"]')).toContain('Ends soon');
    expect(text('[aria-label="Yearly action plan"]')).toContain('SYNTH-YAP');
    expect(text('[aria-label="Yearly action plan"]')).toContain('Committee');
    expect(text('[aria-label="Global prevention plan"]')).toContain('Not recorded');
  });

  it('proposes the last day, and records what the office leaves there', async () => {
    await answer([]);
    input('startsOn').value = '2027-01-01';
    input('startsOn').dispatchEvent(new Event('input'));
    await settle(fixture);
    expect(input('endsOn').value).toBe('2031-12-31');
    root().querySelector('form')?.dispatchEvent(new Event('submit'));
    const post = http.expectOne({ method: 'POST', url: PATH });
    expect(post.request.body).toMatchObject({
      kind: 'global-plan',
      organisation: null,
      startsOn: '2027-01-01',
      endsOn: '2031-12-31',
      reference: '',
    });
    post.flush({ status: 409, reason: 'start-taken' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    await answer([]);
    expect(text('[role="alert"]')).toContain('from the same day');
    expect(input('startsOn').value).toBe('2027-01-01');
  });
});
