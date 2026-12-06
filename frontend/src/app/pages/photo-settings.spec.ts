import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { PhotoSettings } from './photo-settings';

const POLICY = {
  retentionDays: 730,
  budgetBytes: 8192 * 1024 * 1024,
  version: 2,
  storedBytes: 0,
  photoCount: 0,
};

describe('PhotoSettings', () => {
  let fixture: ComponentFixture<PhotoSettings>;
  let http: HttpTestingController;
  let root: HTMLElement;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      imports: [PhotoSettings],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(PhotoSettings);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/photo-policy').flush(POLICY);
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  });

  afterEach(() => {
    fixture.destroy();
  });

  function retention(): HTMLInputElement {
    const input = root.querySelector<HTMLInputElement>('#photo-retention');
    if (input === null) throw new Error('no photo retention field');
    return input;
  }

  it('describes the photo period with its hint and the periods read in the law', () => {
    expect(retention().value).toBe('730');
    const described = (retention().getAttribute('aria-describedby') ?? '')
      .split(' ')
      .map((id) => root.querySelector(`#${id}`)?.textContent ?? '')
      .join(' ');
    expect(described).toContain('photos of open work are never deleted');
    expect(described).toContain('a document of 2026 until 31 December 2033 at least');
    expect(described).toContain('fifteen years, or twenty-five if it is let with VAT');
    expect(described).toContain('Flie does not know which of its records are such documents.');
    expect(described).toContain('This is a reading of the texts, not legal advice.');
  });

  it('saves a period shorter than the law reading without a warning', async () => {
    retention().value = '30';
    retention().dispatchEvent(new Event('input'));
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne({ method: 'PUT', url: '/api/v1/photo-policy' });
    expect(request.request.body).toEqual({ retentionDays: 30, budgetMb: 8192, version: 2 });
    request.flush({ ...POLICY, retentionDays: 30, version: 3 });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).toBeNull();
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Photo settings saved.');
  });
});
