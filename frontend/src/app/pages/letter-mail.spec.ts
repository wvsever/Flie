import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
  type TestRequest,
} from '@angular/common/http/testing';
import { TestBed, type ComponentFixture } from '@angular/core/testing';
import { settle } from '../testing/settle';
import { LetterMail } from './letter-mail';

const URL = '/api/v1/letter-mails';
const mail = (over: Record<string, unknown> = {}) => ({
  id: 'm1',
  recipient: 'ann@example.invalid',
  copyTo: null,
  subject: 'Reminder',
  text: 'Dear customer',
  state: 'sent',
  failure: null,
  createdAt: '2026-12-01T09:00:00.000Z',
  ...over,
});

// ADR 0190: one letter, one address, sent only after the office confirmed it.
describe('LetterMail', () => {
  let fixture: ComponentFixture<LetterMail>;
  let http: HttpTestingController;
  let sent: number;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
    sent = 0;
  });
  afterEach(() => {
    http.verify();
  });

  const page = (): HTMLElement => fixture.nativeElement as HTMLElement;
  const find = (text: string): HTMLButtonElement | null =>
    [...page().querySelectorAll('button')].find((each) => each.textContent.trim() === text) ?? null;
  const press = async (text: string): Promise<void> => {
    const button = find(text);
    if (button === null) throw new Error(`no button "${text}"`);
    button.click();
    await settle(fixture);
  };
  const type = async (selector: string, value: string): Promise<void> => {
    const field = page().querySelector<HTMLInputElement>(selector);
    if (field === null) throw new Error(`no field ${selector}`);
    field.value = value;
    field.dispatchEvent(new Event('input'));
    await settle(fixture);
  };
  const list = async (over: Record<string, unknown> = {}): Promise<void> => {
    http.expectOne({ method: 'GET', url: `${URL}?kind=payment-reminder&subjectId=i1` }).flush({
      enabled: true,
      from: 'office@example.invalid',
      suggested: null,
      mails: [],
      ...over,
    });
    await settle(fixture);
  };
  async function show(over: Record<string, unknown> = {}, paragraphs = ['Hello,', 'Please pay.']) {
    fixture = TestBed.createComponent(LetterMail);
    fixture.componentRef.setInput('kind', 'payment-reminder');
    fixture.componentRef.setInput('subjectId', 'i1');
    fixture.componentRef.setInput('title', 'Reminder');
    fixture.componentRef.setInput('paragraphs', paragraphs);
    fixture.componentRef.setInput('writtenOn', '2026-12-01');
    fixture.componentInstance.sent.subscribe(() => (sent += 1));
    await fixture.whenStable();
    await list(over);
  }
  const posted = (): TestRequest => http.expectOne({ method: 'POST', url: URL });

  it('shows nothing while the company did not choose it, and says when there is no service', async () => {
    await show({ enabled: false, from: null });
    expect(page().textContent.trim()).toBe('');
    await show({ from: null });
    expect(page().textContent).toContain('has no e-mail service');
    expect(find('Send by e-mail')).toBeNull();
  });

  it('sends only after a question, and the same request again after a lost connection', async () => {
    await show({ suggested: 'ann@example.invalid' });
    await press('Send by e-mail');
    await press('Send…');
    expect(page().textContent).toContain('Send this letter to ann@example.invalid?');
    await press('Yes, send it');
    const first = posted();
    first.error(new ProgressEvent('error'));
    await settle(fixture);
    await list();
    expect(sent).toBe(0);
    await press('Yes, send it');
    const second = posted();
    expect(second.request.body).toEqual(first.request.body);
    expect(second.request.body).toMatchObject({
      kind: 'payment-reminder',
      subjectId: 'i1',
      recipient: 'ann@example.invalid',
      copyTo: null,
      subject: 'Reminder',
      text: 'Hello,\n\nPlease pay.',
      writtenOn: '2026-12-01',
    });
    second.flush({ mail: mail(), replayed: false });
    await settle(fixture);
    await list({ mails: [mail()] });
    expect(sent).toBe(1);
    expect(page().querySelector('[role="status"]')?.textContent).toContain('Sent.');
    expect(page().querySelectorAll('[data-letter]')).toHaveLength(1);
  });

  it('asks again when the address changes, and waits for the dotted places', async () => {
    await show({}, ['Come by on ……………']);
    await press('Send by e-mail');
    await type('[id$="-to"]', 'ann@example.invalid');
    expect(page().textContent).toContain('dotted places');
    expect(find('Send…')?.disabled).toBe(true);
    await type('[id$="-text"]', 'Come by on Monday');
    await press('Send…');
    await type('[id$="-to"]', 'other@example.invalid');
    expect(find('Yes, send it')).toBeNull();
  });

  it('names the copy address in the question and in the list, and asks again when it changes', async () => {
    await show({ suggested: 'ann@example.invalid' });
    await press('Send by e-mail');
    await type('[id$="-copy"]', ' partner@example.invalid ');
    await press('Send…');
    expect(page().textContent).toContain(
      'Send this letter to ann@example.invalid, with a copy to partner@example.invalid?',
    );
    await type('[id$="-copy"]', 'architect@example.invalid');
    expect(find('Yes, send it')).toBeNull();
    await press('Send…');
    await press('Yes, send it');
    const request = posted();
    expect(request.request.body).toMatchObject({ copyTo: 'architect@example.invalid' });
    const went = mail({ copyTo: 'architect@example.invalid' });
    request.flush({ mail: went, replayed: false });
    await settle(fixture);
    await list({ mails: [went] });
    expect(page().querySelector('[data-letter]')?.textContent).toContain(
      'ann@example.invalid, copy to architect@example.invalid',
    );
  });

  it('does not call a letter sent without an answer, and offers the same one again', async () => {
    const waiting = mail({ state: 'unconfirmed', failure: 'unavailable' });
    await show({ mails: [waiting] });
    expect(page().textContent).toContain('may or may not have been sent');
    await press('Try again');
    http.expectOne({ method: 'POST', url: `${URL}/m1/retry` }).flush(waiting);
    await settle(fixture);
    await list({ mails: [waiting] });
    expect(sent).toBe(0);
    expect(page().querySelector('[role="alert"]')?.textContent).toContain('may or may not');
  });

  it('words why the server refused', async () => {
    await show({ suggested: 'ann@example.invalid' });
    await press('Send by e-mail');
    await press('Send…');
    await press('Yes, send it');
    posted().flush({ reason: 'disputed' }, { status: 409, statusText: 'Conflict' });
    await settle(fixture);
    await list();
    expect(page().querySelector('[role="alert"]')?.textContent).toContain('disputes this invoice');
  });

  it('only lists the letters of a finished record, and says why nothing shows while it is off', async () => {
    await show({ mails: [mail()] });
    fixture.componentRef.setInput('canSend', false);
    await settle(fixture);
    expect(find('Send by e-mail')).toBeNull();
    expect(page().querySelectorAll('[data-letter]')).toHaveLength(1);
    await show();
    fixture.componentRef.setInput('canSend', false);
    await settle(fixture);
    expect(page().textContent).toContain('No e-mail was sent.');
    await show({ enabled: false, from: null });
    fixture.componentRef.setInput('whenOff', 'purchases.mailOff');
    await settle(fixture);
    expect(page().textContent).toContain('switches on “Letters by e-mail”');
  });
});
