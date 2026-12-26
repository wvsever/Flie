import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { SiteWorksDeclarationCard } from './site-works-declaration';

// BC2: the copy of the declaration of works on the site; synthetic data.
const PATH = '/api/v1/worksites/s1/works-declarations';

describe('SiteWorksDeclarationCard (BC2)', () => {
  let fixture: ComponentFixture<SiteWorksDeclarationCard>;
  let http: HttpTestingController;
  const text = (): string =>
    (fixture.nativeElement as HTMLElement).textContent.replace(/\s+/g, ' ').trim();

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(SiteWorksDeclarationCard);
    fixture.componentRef.setInput('siteId', 's1');
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  it('says whose declaration it is and who keeps the copy', async () => {
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    http.expectOne(PATH).flush({
      declarations: [
        { declaredBy: 'Us', ownCompany: true, reference: 'SYNTH1', declaredOn: '2026-03-02' },
        { declaredBy: 'Builder (synthetic)', ownCompany: false, reference: null, declaredOn: null },
      ],
    });
    await settle(fixture);
    expect(text()).toContain('Your company declared the works');
    expect(text()).toContain('Reference: SYNTH1. Declared on 2 Mar 2026.');
    expect(text()).toContain('Builder (synthetic) declared the works');
  });

  it('shows nothing without a declaration or when it cannot be read, and asks nothing without a project', async () => {
    fixture.detectChanges();
    http.expectNone(PATH);
    fixture.componentRef.setInput('projectId', 'p1');
    fixture.detectChanges();
    http.expectOne(PATH).flush({ declarations: [] });
    await settle(fixture);
    expect(text()).toBe('');
    fixture.componentRef.setInput('projectId', 'p2');
    fixture.detectChanges();
    http.expectOne(PATH).flush('', { status: 500, statusText: 'Error' });
    await settle(fixture);
    expect(text()).toBe('');
  });
});
