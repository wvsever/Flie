import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { settle } from '../testing/settle';
import { Agents, type AgentRow } from './agents';

const AGENT: AgentRow = {
  id: '11111111-1111-4111-8111-111111111111',
  displayName: 'Office assistant',
  companyPapers: true,
  workerPapers: false,
  state: 'active',
  connectedWith: null,
  keyExpiresAt: '2027-03-23T10:00:00.000Z',
  createdByName: 'Alex Admin',
  lastUsedAt: null,
  version: 1,
};
const ADDRESS = 'https://flie.example.invalid/api/v1/agent/mcp';
const KEY = `flie_agent_${'a'.repeat(43)}`;

describe('Agents', () => {
  let fixture: ComponentFixture<Agents>;
  let http: HttpTestingController;
  let root: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [Agents],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    http = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(Agents);
    fixture.detectChanges();
    root = fixture.nativeElement as HTMLElement;
  });
  afterEach(() => {
    vi.restoreAllMocks();
    http.verify();
    fixture.destroy();
  });

  async function answerList(agents: readonly AgentRow[]): Promise<void> {
    await settle(fixture);
    http
      .expectOne({ method: 'GET', url: '/api/v1/agents' })
      .flush({ agents, address: ADDRESS, signIn: true });
    await settle(fixture);
  }
  const tick = (name: string): void => {
    root.querySelector<HTMLInputElement>(`input[name="${name}"]`)?.click();
  };
  const submit = (): HTMLButtonElement => {
    const button = root.querySelector<HTMLButtonElement>('button[type="submit"]');
    if (button === null) throw new Error('no submit button');
    return button;
  };
  const shownKey = (): string | undefined =>
    root.querySelector<HTMLInputElement>('input[aria-label^="Key of"]')?.value;

  async function fill(): Promise<void> {
    const name = root.querySelector<HTMLInputElement>('#agent-name');
    if (name === null) throw new Error('no name');
    name.value = ' Office assistant ';
    name.dispatchEvent(new Event('input'));
    tick('companyPapers');
    await settle(fixture);
  }

  it('gives nothing by default, asks for confirmation and shows the key once', async () => {
    await answerList([]);
    expect(root.textContent).toContain('No agents yet.');
    expect(root.querySelectorAll('input[type="checkbox"]:checked')).toHaveLength(0);
    await fill();
    expect(submit().disabled).toBe(true);
    tick('sharingConfirmed');
    await settle(fixture);
    submit().click();
    await settle(fixture);
    const request = http.expectOne({ method: 'POST', url: '/api/v1/agents' });
    expect(request.request.body).toMatchObject({
      displayName: 'Office assistant',
      companyPapers: true,
      workerPapers: false,
      keyDays: 90,
      sharingConfirmed: true,
    });
    request.flush({ agent: AGENT, key: KEY });
    await answerList([AGENT]);
    expect(shownKey()).toBe(KEY);
    expect(root.textContent).toContain('Copy key');
    expect(root.textContent).toContain('Active · Company papers · key works until');
    expect(root.textContent).toContain('not used yet · made by Alex Admin');
    expect(root.querySelectorAll('input[type="checkbox"]:checked')).toHaveLength(0);
  });

  it('retries a lost answer as the same request and says the key is gone', async () => {
    await answerList([]);
    await fill();
    tick('sharingConfirmed');
    await settle(fixture);
    submit().click();
    await settle(fixture);
    const first = http.expectOne({ method: 'POST', url: '/api/v1/agents' });
    first.flush({ status: 500 }, { status: 500, statusText: 'Error' });
    await settle(fixture);
    submit().click();
    await settle(fixture);
    const second = http.expectOne({ method: 'POST', url: '/api/v1/agents' });
    expect(second.request.body).toEqual(first.request.body);
    second.flush({ agent: AGENT, key: null });
    await answerList([AGENT]);
    expect(shownKey()).toBeUndefined();
    expect(root.querySelector('[role="alert"]')?.textContent).toContain('Give it a new key');
  });

  it('replaces a key and revokes only after a question', async () => {
    await answerList([AGENT]);
    const ask = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const button = (label: string): void => {
      root.querySelector<HTMLButtonElement>(`button[aria-label="${label}"]`)?.click();
    };
    button('Revoke Office assistant');
    await settle(fixture);
    http.expectNone(`/api/v1/agents/${AGENT.id}/revoke`);

    ask.mockReturnValue(true);
    button('New key for Office assistant');
    await settle(fixture);
    const replace = http.expectOne(`/api/v1/agents/${AGENT.id}/key`);
    expect(replace.request.body).toEqual({ version: 1, keyDays: 90 });
    replace.flush({ agent: { ...AGENT, version: 2 }, key: KEY });
    await answerList([{ ...AGENT, version: 2 }]);
    expect(shownKey()).toBe(KEY);

    button('Revoke Office assistant');
    await settle(fixture);
    const revoked = { ...AGENT, version: 3, state: 'revoked' as const };
    http.expectOne(`/api/v1/agents/${AGENT.id}/revoke`).flush(revoked);
    await answerList([revoked]);
    expect(shownKey()).toBeUndefined();
    expect(root.querySelector('.row-actions')).toBeNull();
  });

  it('shows the web address with its warning, and no new key for a connected assistant', async () => {
    await answerList([
      { ...AGENT, connectedWith: 'claude.ai' },
      { ...AGENT, id: '2', displayName: 'Other', connectedWith: 'chatgpt.com', state: 'paused' },
    ]);
    expect(
      root.querySelector<HTMLInputElement>('input[aria-label="Connect by web address"]')?.value,
    ).toBe(ADDRESS);
    expect(root.textContent).toContain('sign in to Flie');
    expect(root.textContent).toContain('Everyone who can use the connector');
    expect(root.textContent).toContain('connected with claude.ai · connected until');
    expect(root.textContent).toContain('Paused');
    expect(root.querySelector('button[aria-label^="New key for"]')).toBeNull();
    expect(root.querySelectorAll('button[aria-label^="Revoke"]')).toHaveLength(2);
  });
});
