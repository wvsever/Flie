import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { FirstAidCard } from './first-aid-card';
import { FirstAidSettings, type FirstAidCardSettings } from './first-aid-settings';

// BC44, ADR 0065 amendment of 23 December 2026: the first-aid card and its settings; synthetic data.
const STORED: FirstAidCardSettings = {
  reach: 'Ask the site manager.',
  boxPlace: '',
  prevention: '',
  workRulesPlace: '',
  people: [{ id: 'w1', name: 'Kim' }],
  version: 3,
};
const worker = (id: string, displayName: string, active = true) => ({
  id,
  displayName,
  userId: null,
  active,
  erased: false,
  version: 1,
  engagements: [],
});

describe('FirstAidSettings', () => {
  let fixture: ComponentFixture<FirstAidSettings>;
  let http: HttpTestingController;
  let root: HTMLElement;

  async function render(workerFirstAid: boolean): Promise<void> {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(FirstAidSettings);
    fixture.detectChanges();
    http.expectOne('/api/v1/first-aid-card').flush(STORED);
    http.expectOne('/api/v1/workers').flush({
      workers: [worker('w1', 'Kim'), worker('w2', 'Robin'), worker('w3', 'Gone', false)],
    });
    http.expectOne('/api/v1/company-choices').flush({ workerFirstAid });
    await settle(fixture);
    root = fixture.nativeElement as HTMLElement;
  }
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('says the card is off and saves the people and texts against the version read', async () => {
    await render(false);
    expect(root.querySelector('[data-card-state]')?.textContent).toContain('The card is off');
    const boxes = [...root.querySelectorAll<HTMLInputElement>('input[type="checkbox"]')];
    // Someone deactivated is not offered.
    expect(boxes.map((box) => [box.value, box.checked])).toEqual([
      ['w1', true],
      ['w2', false],
    ]);
    boxes[1]?.click();
    const box = root.querySelector<HTMLTextAreaElement>('#first-aid-boxPlace');
    if (box === null) throw new Error('no field');
    box.value = 'In every van.';
    box.dispatchEvent(new Event('input'));
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    const request = http.expectOne('/api/v1/first-aid-card');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      reach: 'Ask the site manager.',
      boxPlace: 'In every van.',
      prevention: '',
      workRulesPlace: '',
      workerIds: ['w1', 'w2'],
      version: 3,
    });
    request.flush({ ...STORED, boxPlace: 'In every van.', version: 4 });
    await settle(fixture);
    expect(root.querySelector('[role="status"]')?.textContent).toContain('Saved.');
  });

  it('shows what is stored now when someone else saved in between', async () => {
    await render(true);
    expect(root.querySelector('[data-card-state]')?.textContent).toContain('The card is on');
    root.querySelector<HTMLButtonElement>('button[type="submit"]')?.click();
    await settle(fixture);
    http
      .expectOne('/api/v1/first-aid-card')
      .flush({ status: 409 }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    http.expectOne('/api/v1/first-aid-card').flush({ ...STORED, reach: 'Newer', version: 4 });
    http.expectOne('/api/v1/workers').flush({ workers: [worker('w1', 'Kim')] });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')).not.toBeNull();
    expect(root.querySelector<HTMLTextAreaElement>('#first-aid-reach')?.value).toBe('Newer');
  });
});

describe('FirstAidCard', () => {
  it('shows the lines that are filled in and leaves out the others', () => {
    const fixture = TestBed.createComponent(FirstAidCard);
    fixture.componentRef.setInput('card', {
      people: ['Kim', 'Robin'],
      reach: '',
      boxPlace: 'In every van.',
      prevention: '',
      workRulesPlace: '',
    });
    fixture.detectChanges();
    const root = fixture.nativeElement as HTMLElement;
    expect([...root.querySelectorAll('dt')].map((dt) => dt.textContent)).toEqual([
      'Who gives first aid',
      'Where the first-aid box is',
    ]);
    expect([...root.querySelectorAll('dd')].map((dd) => dd.textContent)).toEqual([
      'Kim, Robin',
      'In every van.',
    ]);
  });
});
