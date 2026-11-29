import { TestBed } from '@angular/core/testing';
import { HealthService } from './api/health.service';
import { App } from './app';

describe('App', () => {
  it('renders the shell with a single main landmark and heading', async () => {
    TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: HealthService,
          useValue: { check: () => Promise.resolve({ state: 'available' }) },
        },
      ],
    });
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('main')).toHaveLength(1);
    expect(root.querySelector('h1')?.textContent).toContain('Your crew. Your work. Your day.');
    expect(root.querySelector('flie-health-status')).not.toBeNull();
  });
});
