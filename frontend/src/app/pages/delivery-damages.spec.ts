import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { I18n } from '../i18n/i18n.service';
import { must } from '../testing/must';
import { settle } from '../testing/settle';
import { letterState, type DeliveryDamage } from './delivery-damage-rules';
import DeliveryDamages from './delivery-damages';

/** A window delivered on Tuesday 2 March 2027; invented. */
const damage = (over: Partial<DeliveryDamage> = {}): DeliveryDamage => ({
  id: 'd1',
  version: 1,
  kind: 'visible',
  foundOn: '2027-03-02',
  note: 'Broken pane (demo)',
  broughtBy: 'carrier',
  carrierName: 'Example Transport (demo)',
  inspectionOffered: false,
  sentOn: null,
  hasImage: true,
  photos: [],
  orderId: 'o1',
  supplierName: 'Example Windows (demo)',
  reference: null,
  worksiteLabel: 'Harbour Lane 12 (demo)',
  deliveredOn: '2027-03-02',
  noteNumber: 'BN-1',
  items: [{ item: 'Window', quantityThousandths: 1000, unit: 'piece' }],
  ...over,
});

describe('the last day to write to a carrier (BC116)', () => {
  it('is the second day for visible damage and the seventh for hidden damage and delay', () => {
    expect(letterState(damage(), '2027-03-04')).toEqual({ state: 'write', by: '2027-03-04' });
    expect(letterState(damage(), '2027-03-05')).toEqual({ state: 'passed', by: '2027-03-04' });
    const hidden = damage({ kind: 'hidden', foundOn: '2027-03-05' });
    expect(letterState(hidden, '2027-03-05')).toEqual({ state: 'write', by: '2027-03-09' });
    expect(letterState({ ...hidden, foundOn: '2027-03-10' }, '2027-03-10').state).toBe('passed');
    expect(letterState(damage({ kind: 'delay' }), '2027-03-09').state).toBe('write');
  });

  it('is none for the supplier’s own lorry, or hidden damage after an offered inspection', () => {
    expect(letterState(damage({ broughtBy: 'supplier' }), '2027-03-02')).toEqual({
      state: 'own-lorry',
    });
    expect(letterState(damage({ kind: 'hidden', inspectionOffered: true }), '2027-03-03')).toEqual({
      state: 'inspected',
    });
    expect(letterState(damage({ inspectionOffered: true }), '2027-03-03').state).toBe('write');
  });

  it('says when a letter went out late', () => {
    expect(
      letterState(
        damage({ kind: 'hidden', inspectionOffered: true, sentOn: '2027-03-04' }),
        '2027-04-01',
      ).state,
    ).toBe('sent');
    expect(letterState(damage({ sentOn: '2027-03-04' }), '2027-04-01').state).toBe('sent');
    expect(letterState(damage({ sentOn: '2027-03-05' }), '2027-04-01').state).toBe('sent-late');
  });
});

describe('DeliveryDamages (BC116)', () => {
  it('shows the day, drafts the letter and saves who brought the goods', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    await TestBed.inject(I18n).loadPages();
    const fixture = TestBed.createComponent(DeliveryDamages);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/delivery-damages').flush({
      enabled: true,
      records: [damage({ sentOn: '2027-03-03', broughtBy: null, photos: ['f1', 'f2'] })],
    });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('[data-deadline]')?.textContent).toContain('Thursday');
    expect(root.textContent).toContain('own lorry');
    const button = (text: string): HTMLButtonElement =>
      must([...root.querySelectorAll('button')].find((one) => one.textContent.trim() === text));
    button('Letter to the carrier').click();
    fixture.detectChanges();
    const letter = must(root.querySelector('.office-paper')).textContent;
    expect(letter).toContain('Example Transport (demo)');
    expect(letter).toContain('Broken pane (demo)');
    expect(letter).toContain('X.47');
    expect(letter).toContain('Enclosed: 3 photos of the damage.');
    expect(root.textContent).toContain('first note under Change who brought the goods');
    button('Change').click();
    fixture.detectChanges();
    const by = must(root.querySelector<HTMLSelectElement>('#damage-broughtBy'));
    by.value = 'supplier';
    by.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    must(root.querySelector('form')).dispatchEvent(new Event('submit'));
    await settle(fixture);
    const sent = http.expectOne({ method: 'PUT', url: '/api/v1/delivery-damages/d1' });
    expect(sent.request.body).toMatchObject({
      broughtBy: 'supplier',
      inspectionOffered: false,
      kind: 'visible',
      version: 1,
    });
    sent.flush({ id: 'd1' });
    await settle(fixture);
    http.expectOne('/api/v1/delivery-damages').flush({ enabled: true, records: [] });
    await settle(fixture);
    expect(root.textContent).toContain('No damage was reported');
    http.verify();
  });

  it('e-mails the letter without a place to sign or an enclosure, and reads the day again', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    });
    const http = TestBed.inject(HttpTestingController);
    await TestBed.inject(I18n).loadPages();
    const fixture = TestBed.createComponent(DeliveryDamages);
    fixture.detectChanges();
    await settle(fixture);
    http.expectOne('/api/v1/delivery-damages').flush({ enabled: true, records: [damage()] });
    await settle(fixture);
    const root = fixture.nativeElement as HTMLElement;
    const press = async (text: string): Promise<void> => {
      must(
        [...root.querySelectorAll('button')].find((one) => one.textContent.trim() === text),
      ).click();
      await settle(fixture);
    };
    await press('Letter to the carrier');
    const mails = '/api/v1/letter-mails?kind=carrier-reservation&subjectId=d1';
    const state = { enabled: true, from: 'office@example.invalid', suggested: 'a@example.invalid' };
    http.expectOne(mails).flush({ ...state, mails: [] });
    await settle(fixture);
    await press('Send by e-mail');
    const text = must(root.querySelector<HTMLTextAreaElement>('#carrier-reservation-text')).value;
    expect(text).toContain('Broken pane (demo)');
    expect(text).toContain('send it when you ask');
    expect(text).not.toMatch(/Enclosed|signature|…/);
    must(root.querySelector('[data-letter-mail] form')).dispatchEvent(new Event('submit'));
    fixture.detectChanges();
    await press('Yes, send it');
    const sent = http.expectOne('/api/v1/letter-mails');
    expect(sent.request.body).toMatchObject({ kind: 'carrier-reservation', subjectId: 'd1' });
    sent.flush({ mail: { state: 'sent', failure: null }, replayed: false });
    await settle(fixture);
    http
      .expectOne('/api/v1/delivery-damages')
      .flush({ enabled: true, records: [damage({ sentOn: '2027-03-03', version: 2 })] });
    http.expectOne(mails).flush({ ...state, mails: [] });
    await settle(fixture);
    expect(root.querySelector('[data-deadline]')?.textContent).toContain('Letter sent on');
    http.verify();
  });
});
