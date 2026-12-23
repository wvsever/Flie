import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { localToday, shiftDays } from '../shared/today';
import { settle } from '../testing/settle';
import type { CompanyRecognition } from './recognition-rules';
import { RecognitionReminder } from './recognition-reminder';

// BC31: the Overview names a provisional recognition to extend and one that ended; synthetic data.
describe('RecognitionReminder', () => {
  let fixture: ComponentFixture<RecognitionReminder>;
  let http: HttpTestingController;
  const today = localToday('Europe/Brussels');
  const one = (over: Partial<CompanyRecognition>): CompanyRecognition => ({
    id: 'r1',
    category: 'D',
    recognitionClass: 2,
    registerNumber: null,
    provisional: false,
    validUntil: null,
    ...over,
  });
  async function answer(recognitions: readonly CompanyRecognition[]): Promise<string[]> {
    http.expectOne('/api/v1/company-recognitions').flush({ recognitions });
    await settle(fixture);
    return [...(fixture.nativeElement as HTMLElement).querySelectorAll('li')].map((item) =>
      item.textContent.trim(),
    );
  }

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(RecognitionReminder);
    fixture.detectChanges();
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('says what to extend and what ended', async () => {
    const lines = await answer([
      one({ provisional: true, validUntil: shiftDays(today, 100) }),
      one({ id: 'r2', category: 'C', validUntil: shiftDays(today, -1) }),
      one({ id: 'r3', category: 'E' }),
    ]);
    expect(lines).toHaveLength(2);
    expect(lines[0]).toMatch(/^D, class 2: Ask for the extension by /);
    expect(lines[1]).toMatch(/^C, class 2: Ended on /);
  });

  it('stays away while nothing needs attention', async () => {
    expect(await answer([one({ provisional: true, validUntil: shiftDays(today, 200) })])).toEqual(
      [],
    );
    expect((fixture.nativeElement as HTMLElement).textContent.trim()).toBe('');
  });
});
