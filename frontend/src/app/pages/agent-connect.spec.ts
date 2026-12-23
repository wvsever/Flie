import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LeaveApp } from '../shared/leave-app';
import { settle } from '../testing/settle';
import { AgentConnect, type AssistantRequest } from './agent-connect';

const URL = '/api/v1/agent-connections/pending';
const REQUEST: AssistantRequest = {
  id: 'request-1',
  clientName: 'Claude <b>',
  clientHost: 'claude.ai',
  redirectHost: 'claude.ai',
  local: false,
};

describe('AgentConnect', () => {
  let fixture: ComponentFixture<AgentConnect>;
  let http: HttpTestingController;
  let root: HTMLElement;
  let left: string[];

  beforeEach(() => {
    left = [];
    TestBed.configureTestingModule({
      imports: [AgentConnect],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideRouter([]),
        { provide: LeaveApp, useValue: { to: (address: string) => left.push(address) } },
      ],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(AgentConnect);
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
  });
  afterEach(() => {
    http.verify();
    fixture.destroy();
  });

  async function show(request: AssistantRequest = REQUEST): Promise<void> {
    await settle(fixture);
    http.expectOne({ method: 'GET', url: URL }).flush(request);
    await settle(fixture);
  }
  const button = (label: string): HTMLButtonElement => {
    const found = [...root.querySelectorAll('button')].find(
      (candidate) => candidate.textContent.trim() === label,
    );
    if (found === undefined) throw new Error(`no ${label}`);
    return found;
  };
  const tick = async (name: string): Promise<void> => {
    root.querySelector<HTMLInputElement>(`input[name="${name}"]`)?.click();
    await settle(fixture);
  };

  it('says who asks, gives nothing by default and goes back once allowed', async () => {
    await show();
    expect(root.textContent).toContain('Claude <b>');
    expect(root.querySelector('b')).toBeNull();
    expect(root.textContent).toContain('published by claude.ai');
    expect(root.textContent).toContain('You go back to claude.ai');
    expect(root.querySelectorAll('input:checked')).toHaveLength(0);
    expect(button('Connect').disabled).toBe(true);
    await tick('workerPapers');
    expect(button('Connect').disabled).toBe(true);
    await tick('sharingConfirmed');
    button('Connect').click();
    await settle(fixture);
    const sent = http.expectOne({ method: 'POST', url: URL });
    expect(sent.request.body).toEqual({
      id: 'request-1',
      allow: true,
      companyPapers: false,
      workerPapers: true,
      sharingConfirmed: true,
    });
    sent.flush({ redirectTo: 'https://claude.ai/back?code=x' });
    await settle(fixture);
    expect(left).toEqual(['https://claude.ai/back?code=x']);
  });

  it('refuses without a choice, and warns about a program on this computer', async () => {
    await show({ ...REQUEST, redirectHost: 'localhost', local: true });
    expect(root.textContent).toContain('a program on this computer');
    button('Do not connect').click();
    await settle(fixture);
    const sent = http.expectOne({ method: 'POST', url: URL });
    expect(sent.request.body).toMatchObject({ allow: false });
    sent.flush({ redirectTo: 'http://localhost:1234/callback?error=access_denied' });
    await settle(fixture);
    expect(left).toHaveLength(1);
  });

  it.each([
    [404, undefined, 'No assistant is waiting'],
    [409, 'unknown-assistant', 'does not know this assistant'],
    [409, 'invalid-request', 'is not valid'],
    [409, 'assistant-unreachable', 'could not check who'],
  ])('explains %s %s', async (status, reason, text) => {
    await settle(fixture);
    http
      .expectOne({ method: 'GET', url: URL })
      .flush({ status, reason }, { status, statusText: 'Refused' });
    await settle(fixture);
    expect(root.querySelector('[role="alert"]')?.textContent).toContain(text);
    expect(root.querySelector('form')).toBeNull();
  });
});
