import { describe, expect, it } from 'vitest';
import type { EInvoiceDocument } from '../../src/application/e-invoice-ports';
import {
  ANSWER_MAX_BYTES,
  HttpEInvoiceProvider,
  isPublicHttps,
} from '../../src/integrations/peppol/http-provider';
import { otherRecipe, readOtherApi } from '../../src/integrations/peppol/other-api';
import { PRESETS, presetOf } from '../../src/integrations/peppol/presets';
import type { Recipe } from '../../src/integrations/peppol/recipe';

// BC38, ADR 0205: what Flie asks of each provider, against invented answers in the shape their
// descriptions give. No provider was called and there is no account with any of them.
const ID = '11111111-2222-4333-8444-555555555555';
const DOC = '99999999-2222-4333-8444-555555555555';
const XML =
  '<?xml version="1.0" encoding="UTF-8"?>\n<Invoice xmlns="urn:example">é {id}</Invoice>\n';
const DOCUMENT: EInvoiceDocument = {
  idempotencyKey: ID,
  kind: 'invoice',
  number: '2026-7',
  xml: XML,
  sender: '0999999922',
  receiver: '0888888895',
};
const VALUES = {
  account: 'acc-1',
  user: 'user-1',
  email: 'office@example.invalid',
  clientId: 'cid',
};
const SECRETS = {
  apiKey: 'KEY',
  apiSecret: 'SECRET',
  password: 'PASS',
  vendorKey: 'VENDOR',
  appSecret: 'APP',
};

interface Seen {
  readonly at: string;
  readonly headers: Record<string, string>;
  readonly body: string;
}
type Reply = readonly [status: number, body: unknown];

const base64 = (text: string): string =>
  btoa(String.fromCharCode(...new TextEncoder().encode(text)));

/** Answers each call by `METHOD address` and keeps what was asked. */
function network(replies: Readonly<Record<string, Reply | Error>>) {
  const seen: Seen[] = [];
  const fetchImpl = async (address: string, init: RequestInit): Promise<Response> => {
    const at = `${init.method ?? 'GET'} ${address}`;
    const body =
      init.body instanceof FormData
        ? JSON.stringify(
            await Promise.all(
              [...init.body.entries()].map(async ([name, value]) => [
                name,
                typeof value === 'string' ? value : await value.text(),
              ]),
            ),
          )
        : ((init.body as string | undefined) ?? '');
    expect(init.redirect).toBe('manual');
    seen.push({ at, headers: init.headers as Record<string, string>, body });
    const reply = replies[at];
    if (reply === undefined) throw new Error(`Not expected: ${at}`);
    if (reply instanceof Error) throw reply;
    const [status, answer] = reply;
    return new Response(
      status === 204 ? null : typeof answer === 'string' ? answer : JSON.stringify(answer),
      { status },
    );
  };
  return { seen, fetchImpl };
}

function preset(id: string, replies: Readonly<Record<string, Reply | Error>>, test = true) {
  const found = presetOf(id);
  if (found === undefined) throw new Error(id);
  const { seen, fetchImpl } = network(replies);
  const provider = new HttpEInvoiceProvider(
    {
      name: id,
      label: found.label,
      test,
      baseUrl: test ? found.hosts.test : found.hosts.production,
      values: { ...VALUES, environment: test ? 'sandbox' : 'production' },
      secrets: SECRETS,
    },
    found.recipe,
    fetchImpl,
  );
  return { provider, seen };
}

interface Case {
  /** Asked before anything else, where a token is needed. */
  readonly login?: readonly [at: string, reply: Reply, body: string];
  readonly headers: Readonly<Record<string, string>>;
  readonly send: readonly [at: string, reply: Reply];
  readonly sentBody: string;
  readonly also?: readonly [at: string, reply: Reply];
  readonly reference: string;
  readonly status?: { readonly at: string; readonly delivered: unknown; readonly refused: unknown };
  readonly inbox?: {
    readonly lists: Readonly<Record<string, unknown>>;
    readonly found: readonly (readonly [string, string | null, string | null])[];
    readonly document: readonly [at: string, reply: Reply];
    readonly link?: string;
    readonly done?: readonly [at: string, body: string];
  };
}

const SENDER = '0208:0876543270';
const FOUND = '0876543270';
const TIME = '2026-12-02T08:00:00Z';
const DAY = '2026-12-02';
const PROCESS = 'urn:fdc:peppol.eu:2017:poacc:billing:01:1.0';
const TYPE =
  'urn:oasis:names:specification:ubl:schema:xsd:Invoice-2::Invoice##urn:cen.eu:en16931:2017#compliant#urn:fdc:peppol.eu:2017:poacc:billing:3.0::2.1';

const ACUBE = 'https://peppol-sandbox.api.acubeapi.com';
const B2B = 'https://api-staging.b2brouter.net';
const BILLIT = 'https://api.sandbox.billit.be';
const DIGITEAL = 'https://api-test.digiteal.eu';
const EINV = 'https://api.e-invoice.be';
const FALCO = 'https://api.sandbox.falco-app.be/v1';
const ION = 'https://test.ion-ap.net/api/v2';
const MAVENTA = 'https://ax-stage.maventa.com';
const PEPPYRUS = 'https://api.test.peppyrus.be/v1';
const QVALIA = 'https://api-test.qvalia.com/transaction/acc-1';
const RECOMMAND = 'https://app.recommand.eu/api/v1';
const SCRADA = 'https://apitest.scrada.be/v1/company/acc-1/peppol';

const CASES: Readonly<Record<string, Case>> = {
  acube: {
    login: [
      'POST https://common.api.acubeapi.com/login',
      [200, { token: 'JWT' }],
      '{"email":"office@example.invalid","password":"PASS","environment":"sandbox"}',
    ],
    headers: { authorization: 'Bearer JWT', 'content-type': 'application/xml' },
    send: [`POST ${ACUBE}/invoices/outgoing/ubl`, [202, { uuid: DOC }]],
    sentBody: XML,
    reference: `invoices:${DOC}`,
    status: {
      at: `GET ${ACUBE}/invoices/${DOC}`,
      delivered: { peppolMessage: { success: true } },
      refused: { peppolMessage: { success: false } },
    },
    inbox: {
      lists: {
        [`GET ${ACUBE}/invoices?direction=incoming&downloaded=false&itemsPerPage=50`]: [
          { uuid: 'a', createdAt: TIME, sender: { identifier: SENDER } },
        ],
        [`GET ${ACUBE}/credit-notes?direction=incoming&downloaded=false&itemsPerPage=50`]: [],
      },
      found: [['invoices:a', FOUND, DAY]],
      document: [`GET ${ACUBE}/invoices/a/source`, [200, XML]],
      done: [`POST ${ACUBE}/invoices/downloaded`, '{"downloaded":true,"uuids":["a"]}'],
    },
  },
  b2brouter: {
    headers: { 'X-B2B-API-Key': 'KEY', 'content-type': 'application/octet-stream' },
    send: [
      `POST ${B2B}/accounts/acc-1/invoices/import?send_after_import=true`,
      [201, { invoice: { id: 41, state: 'new' } }],
    ],
    sentBody: XML,
    reference: '41',
    status: {
      at: `GET ${B2B}/invoices/41`,
      delivered: { invoice: { state: 'sent' } },
      refused: { invoice: { state: 'refused' } },
    },
    inbox: {
      lists: {
        [`GET ${B2B}/accounts/acc-1/invoices?type=ReceivedInvoice&ack=false&limit=50`]: {
          invoices: [{ id: 7, date: DAY, contact: { tin_value: 'BE0876543270' } }],
        },
      },
      found: [['7', FOUND, DAY]],
      document: [`GET ${B2B}/invoices/7/as/original`, [200, XML]],
      done: [`POST ${B2B}/invoices/7/ack`, ''],
    },
  },
  billit: {
    headers: {
      apiKey: 'KEY',
      partyID: 'acc-1',
      'Idempotency-Key': ID,
      'Idempotency-Version': '2',
    },
    send: [`POST ${BILLIT}/v1/peppol/sendxml`, [200, 12]],
    sentBody: JSON.stringify({ XML }),
    reference: ID,
    inbox: {
      lists: {
        [`GET ${BILLIT}/v1/peppol/inbox`]: {
          InboxItems: [
            { InboxItemID: 5, SenderPeppolID: SENDER, CreationDate: TIME, PeppolFileID: 'f-5' },
            { InboxItemID: 6, PeppolDocumentType: 'IMR', PeppolFileID: 'f-6' },
          ],
        },
      },
      found: [['5:f-5', FOUND, DAY]],
      document: [`GET ${BILLIT}/v1/files/f-5`, [200, { FileContent: base64(XML) }]],
      done: [`POST ${BILLIT}/v1/peppol/inbox/5/confirm`, ''],
    },
  },
  digiteal: {
    headers: { authorization: `Basic ${btoa('user-1:PASS')}` },
    send: [
      `POST ${DIGITEAL}/api/v1/peppol/outbound-ubl-documents?id=${ID}`,
      [200, { peppolInstanceIdentifier: DOC }],
    ],
    sentBody: JSON.stringify([['document', XML]]),
    reference: DOC,
  },
  'e-invoice-be': {
    headers: { authorization: 'Bearer KEY' },
    send: [`POST ${EINV}/api/documents/ubl`, [201, { id: 'd-1', state: 'DRAFT' }]],
    sentBody: JSON.stringify([['file', XML]]),
    also: [
      `POST ${EINV}/api/documents/d-1/send?sender_peppol_scheme=0208&sender_peppol_id=0999999922&receiver_peppol_scheme=0208&receiver_peppol_id=0888888895`,
      [200, { state: 'TRANSIT' }],
    ],
    reference: 'd-1',
    status: {
      at: `GET ${EINV}/api/documents/d-1`,
      delivered: { state: 'SENT' },
      refused: { state: 'FAILED' },
    },
    inbox: {
      lists: {
        [`GET ${EINV}/api/inbox/?page_size=100`]: {
          items: [{ id: 'r-1', vendor_tax_id: 'BE0876543270', created_at: TIME }],
        },
      },
      found: [['r-1', FOUND, DAY]],
      document: [
        `GET ${EINV}/api/documents/r-1/ubl`,
        [200, { signed_url: 'https://files.example.invalid/r-1?signature=x' }],
      ],
      link: 'GET https://files.example.invalid/r-1?signature=x',
    },
  },
  falco: {
    headers: { 'X-Falco-App-Secret': 'APP', 'X-Falco-Api-Key': 'KEY' },
    send: [
      `POST ${FALCO}/invoices/imports/ubl`,
      [201, { document_id: 'f-1', peppol_status: { status: 'submitted' } }],
    ],
    sentBody: JSON.stringify([
      ['metadata', '{"send_peppol":true,"send_accounting":false}'],
      ['file', XML],
    ]),
    reference: 'f-1',
    inbox: {
      lists: {
        [`GET ${FALCO}/peppol/inbound`]: {
          data: [{ id: 'i-1', received_at: TIME, sender_participant_identifier: SENDER }],
        },
      },
      found: [['i-1', FOUND, DAY]],
      document: [`GET ${FALCO}/peppol/inbound/i-1/download`, [200, XML]],
    },
  },
  'ion-ap': {
    headers: { authorization: 'Token KEY', 'content-type': 'application/xml' },
    send: [`POST ${ION}/send-document`, [200, { id: 31, state: 'QUEUED' }]],
    sentBody: XML,
    reference: '31',
    status: {
      at: `GET ${ION}/send-transactions/31`,
      delivered: { state: 'SENT' },
      refused: { state: 'ERROR' },
    },
    inbox: {
      lists: {
        [`GET ${ION}/receive-transactions?filter_state=NEW&limit=100`]: {
          results: [
            { id: 8, created_on: TIME, sender_identifier: `iso6523-actorid-upis::${SENDER}` },
          ],
        },
      },
      found: [['8', FOUND, DAY]],
      document: [`GET ${ION}/receive-transactions/8/document`, [200, XML]],
      done: [`POST ${ION}/receive-transactions/8/mark-read`, ''],
    },
  },
  maventa: {
    login: [
      `POST ${MAVENTA}/oauth2/token`,
      [200, { access_token: 'TOKEN' }],
      'grant_type=client_credentials&client_id=cid&client_secret=KEY&vendor_api_key=VENDOR&scope=company+lookup+invoice%3Asend+invoice%3Areceive',
    ],
    headers: { authorization: 'Bearer TOKEN' },
    send: [`POST ${MAVENTA}/v1/invoices`, [200, { id: ID, status: 'PENDING' }]],
    sentBody: JSON.stringify([
      ['format', 'PEPPOLBIS30'],
      ['uuid', ID],
      ['disabled_routes[]', 'print'],
      ['disabled_routes[]', 'email'],
      ['file', XML],
    ]),
    reference: ID,
    status: {
      at: `GET ${MAVENTA}/v1/invoices/${ID}`,
      delivered: { status: 'DELIVERED' },
      refused: { status: 'FAILED' },
    },
    inbox: {
      lists: {
        [`GET ${MAVENTA}/v1/invoices?direction=RECEIVED`]: [
          { id: 'm-1', created_at: TIME, sender: { eia: SENDER } },
        ],
      },
      found: [['m-1', FOUND, DAY]],
      document: [`GET ${MAVENTA}/v1/invoices/m-1?return_format=PEPPOLBIS30`, [200, XML]],
    },
  },
  peppyrus: {
    headers: { 'X-Api-Key': 'KEY' },
    send: [`POST ${PEPPYRUS}/message`, [200, { id: 'p-1' }]],
    sentBody: JSON.stringify({
      sender: '0208:0999999922',
      recipient: '0208:0888888895',
      processType: `cenbii-procid-ubl::${PROCESS}`,
      documentType: `busdox-docid-qns::${TYPE}`,
      fileContent: base64(XML),
    }),
    reference: 'p-1',
    status: {
      at: `GET ${PEPPYRUS}/message/p-1`,
      delivered: { folder: 'sent' },
      refused: { folder: 'failed' },
    },
    inbox: {
      lists: {
        [`GET ${PEPPYRUS}/message/list?folder=INBOX&confirmed=false&perPage=100`]: {
          items: [
            { id: 'q-1', sender: SENDER, documentType: `busdox-docid-qns::${TYPE}` },
            { id: 'q-2', sender: SENDER, documentType: 'busdox-docid-qns::urn:order' },
          ],
        },
      },
      found: [['q-1', FOUND, null]],
      document: [`GET ${PEPPYRUS}/message/q-1`, [200, { fileContent: base64(XML) }]],
      done: [`PATCH ${PEPPYRUS}/message/q-1/confirm`, ''],
    },
  },
  qvalia: {
    headers: { authorization: 'KEY', 'Idempotency-Key': ID },
    send: [`POST ${QVALIA}/invoices/outgoing`, [200, { data: { integrationId: 'n-1' } }]],
    sentBody: XML,
    reference: 'invoices:n-1',
    status: {
      at: `GET ${QVALIA}/invoices/outgoing/status?integrationId=n-1`,
      delivered: { data: [{ metadata: { status: 'processed' } }] },
      refused: { data: [{ metadata: { status: 'error' } }] },
    },
    inbox: {
      lists: {
        [`GET ${QVALIA}/invoices/incoming?limit=50`]: { data: [{ integrationId: 'o-1' }] },
        [`GET ${QVALIA}/creditnotes/incoming?limit=50`]: { data: [{ integrationId: 'o-2' }] },
      },
      found: [
        ['invoices:o-1', null, null],
        ['creditnotes:o-2', null, null],
      ],
      document: [`GET ${QVALIA}/invoices/incoming?integrationId=o-1`, [200, XML]],
    },
  },
  recommand: {
    headers: { authorization: `Basic ${btoa('KEY:SECRET')}`, 'Idempotency-Key': ID },
    send: [
      `POST ${RECOMMAND}/acc-1/send`,
      [200, { success: true, id: 'c-1', deliveryStatus: 'pending' }],
    ],
    sentBody: JSON.stringify({ recipient: '0208:0888888895', documentType: 'xml', document: XML }),
    reference: 'c-1',
    status: {
      at: `GET ${RECOMMAND}/documents/c-1`,
      delivered: { document: { deliveryStatus: 'delivered' } },
      refused: { document: { deliveryStatus: 'failed' } },
    },
    inbox: {
      lists: {
        [`GET ${RECOMMAND}/inbox?companyId=acc-1`]: {
          documents: [
            { id: 'e-1', senderId: SENDER, createdAt: TIME, type: 'creditNote' },
            { id: 'e-2', senderId: SENDER, createdAt: TIME, type: 'order' },
          ],
        },
      },
      found: [['e-1', FOUND, DAY]],
      document: [`GET ${RECOMMAND}/documents/e-1`, [200, { document: { xml: XML } }]],
      done: [`POST ${RECOMMAND}/documents/e-1/mark-as-read`, '{"read":true}'],
    },
  },
  scrada: {
    headers: {
      'X-API-KEY': 'KEY',
      'X-PASSWORD': 'PASS',
      'x-scrada-peppol-sender-id': '0208:0999999922',
      'x-scrada-peppol-receiver-id': '0208:0888888895',
      'x-scrada-peppol-document-type-value': TYPE,
      'x-scrada-peppol-process-value': PROCESS,
      'x-scrada-external-reference': ID,
    },
    send: [`POST ${SCRADA}/outbound/document`, [200, `"${DOC}"`]],
    sentBody: XML,
    reference: DOC,
    status: {
      at: `GET ${SCRADA}/outbound/document/${DOC}/info`,
      delivered: { status: 'Processed' },
      refused: { status: 'Error' },
    },
    inbox: {
      lists: {
        [`GET ${SCRADA}/inbound/document/unconfirmed`]: {
          results: [
            {
              id: 's-1',
              peppolSenderID: SENDER,
              peppolC3Timestamp: TIME,
              peppolDocumentTypeValue: TYPE,
            },
          ],
        },
      },
      found: [['s-1', FOUND, DAY]],
      document: [`GET ${SCRADA}/inbound/document/s-1`, [200, XML]],
      done: [`PUT ${SCRADA}/inbound/document/s-1/confirm`, ''],
    },
  },
};

it('has a case for every provider it names', () => {
  expect(Object.keys(CASES).sort()).toEqual(PRESETS.map((each) => each.id).sort());
});

describe.each(Object.entries(CASES))('%s', (id, each) => {
  const login = each.login === undefined ? {} : { [each.login[0]]: each.login[1] };

  it('sends the file with its own sign-in', async () => {
    const { provider, seen } = preset(id, {
      ...login,
      [each.send[0]]: each.send[1],
      ...(each.also === undefined ? {} : { [each.also[0]]: each.also[1] }),
    });
    expect(await provider.send(DOCUMENT)).toEqual({ ok: true, reference: each.reference });
    if (each.login !== undefined) expect(seen.shift()?.body).toBe(each.login[2]);
    expect(seen[0]).toMatchObject({ at: each.send[0], body: each.sentBody });
    expect(seen[0]?.headers).toMatchObject(each.headers);
    expect(seen).toHaveLength(each.also === undefined ? 1 : 2);
    // No key in an address or a body, where logs keep it.
    for (const call of seen) expect(call.at + call.body).not.toMatch(/KEY|SECRET|PASS|APP\b/);
  });

  it('leaves an unanswered send open and reads a refusal and a wrong key', async () => {
    const answer = async (reply: Reply | Error) =>
      preset(id, { ...login, [each.send[0]]: reply }).provider.send(DOCUMENT);
    expect(await answer(new Error('gone'))).toEqual({ ok: false, reason: 'unavailable' });
    expect(await answer([502, 'Bad gateway'])).toEqual({ ok: false, reason: 'unavailable' });
    expect(await answer([302, ''])).toEqual({ ok: false, reason: 'unavailable' });
    expect(await answer([422, { error: 'no' }])).toEqual({ ok: false, reason: 'rejected' });
    expect(await answer([401, {}])).toEqual({ ok: false, reason: 'unauthorized' });
    expect(await answer([429, {}])).toEqual({ ok: false, reason: 'rate-limited' });
  });

  it('says what became of it where the provider can', async () => {
    const { status } = each;
    if (status === undefined) {
      expect(preset(id, {}).provider.asks).toBe(false);
      return;
    }
    const ask = async (reply: Reply) =>
      preset(id, { ...login, [status.at]: reply }).provider.status(each.reference);
    expect(await ask([200, status.delivered])).toEqual({ ok: true, state: 'delivered' });
    expect(await ask([200, status.refused])).toEqual({ ok: true, state: 'refused' });
    expect(await ask([200, {}])).toEqual({ ok: true, state: 'sent' });
    // A question that fails is no refusal.
    expect(await ask([404, {}])).toEqual({ ok: false, reason: 'unavailable' });
  });

  it('reads its inbox where it has one', async () => {
    const { inbox } = each;
    if (inbox === undefined) {
      expect(preset(id, {}).provider.receives).toBe(false);
      return;
    }
    const { provider, seen } = preset(id, {
      ...login,
      ...Object.fromEntries(
        Object.entries(inbox.lists).map(([at, reply]): [string, Reply] => [at, [200, reply]]),
      ),
      [inbox.document[0]]: inbox.document[1],
      ...(inbox.link === undefined ? {} : { [inbox.link]: [200, XML] as Reply }),
      ...(inbox.done === undefined ? {} : { [inbox.done[0]]: [204, null] as Reply }),
    });
    expect(await provider.inbox()).toEqual({
      ok: true,
      documents: inbox.found.map(([reference, sender, receivedOn]) => ({
        reference,
        sender,
        receivedOn,
      })),
    });
    const first = inbox.found[0]?.[0] ?? '';
    expect(await provider.document(first)).toEqual({ ok: true, xml: XML });
    // The temporary link gets no key.
    if (inbox.link !== undefined)
      expect(Object.keys(seen.at(-1)?.headers ?? {})).toEqual(['user-agent']);
    await provider.done(first);
    if (inbox.done !== undefined)
      expect(seen.at(-1)).toMatchObject({ at: inbox.done[0], body: inbox.done[1] });
    // One token serves them all.
    expect(seen.filter((call) => call.at === each.login?.[0]).length).toBeLessThan(2);
  });
});

describe('what the answers mean', () => {
  it('sends a credit note to its own address', async () => {
    const { provider } = preset('qvalia', {
      [`POST ${QVALIA}/creditnotes/outgoing`]: [200, { data: { integrationId: 'n-2' } }],
    });
    expect(await provider.send({ ...DOCUMENT, kind: 'credit-note' })).toEqual({
      ok: true,
      reference: 'creditnotes:n-2',
    });
  });

  it('knows a repeated request, an unknown customer and an open outcome', async () => {
    const billit = (reply: Reply) =>
      preset('billit', { [`POST ${BILLIT}/v1/peppol/sendxml`]: reply }).provider.send(DOCUMENT);
    expect(await billit([409, {}])).toEqual({ ok: true, reference: ID });
    expect(
      await billit([400, { errors: [{ Code: 'TheCustomerDoesNotSupportPeppolForType_0' }] }]),
    ).toEqual({ ok: false, reason: 'unknown-receiver' });

    const recommand = (reply: Reply) =>
      preset('recommand', { [`POST ${RECOMMAND}/acc-1/send`]: reply }).provider.send(DOCUMENT);
    expect(await recommand([422, { success: false, outcomeUnknown: true }])).toEqual({
      ok: false,
      reason: 'unavailable',
    });
    expect(await recommand([200, { id: 'c-1', deliveryStatus: 'failed' }])).toEqual({
      ok: false,
      reason: 'rejected',
    });
    const digiteal = (code: string) =>
      preset('digiteal', {
        [`POST ${DIGITEAL}/api/v1/peppol/outbound-ubl-documents?id=${ID}`]: [400, { code }],
      }).provider.send(DOCUMENT);
    expect(await digiteal('RECIPIENT_NOT_IN_PEPPOL')).toMatchObject({ reason: 'unknown-receiver' });
    expect(await digiteal('DIGITEAL_AP_500_ERROR')).toMatchObject({ reason: 'unavailable' });
    expect(await digiteal('INVALID_DOCUMENT')).toMatchObject({ reason: 'rejected' });
  });

  it('asks about a stored document when its second call stays unanswered', async () => {
    const send = (reply: Reply | Error) =>
      preset('e-invoice-be', {
        [`POST ${EINV}/api/documents/ubl`]: [201, { id: 'd-1' }],
        [CASES['e-invoice-be']?.also?.[0] ?? '']: reply,
      }).provider.send(DOCUMENT);
    expect(await send(new Error('gone'))).toEqual({ ok: true, reference: 'd-1' });
    expect(await send([500, {}])).toEqual({ ok: true, reference: 'd-1' });
    expect(await send([422, {}])).toEqual({ ok: false, reason: 'rejected' });
  });

  it('does not call a send taken without a reference to ask about', async () => {
    const { provider } = preset('ion-ap', { [`POST ${ION}/send-document`]: [200, 'fine'] });
    expect(await provider.send(DOCUMENT)).toEqual({ ok: false, reason: 'unavailable' });
  });

  it('reads a refused token as a wrong key, and sends nothing', async () => {
    const { provider, seen } = preset('maventa', {
      [`POST ${MAVENTA}/oauth2/token`]: [400, { error: 'invalid_client' }],
    });
    expect(await provider.send(DOCUMENT)).toEqual({ ok: false, reason: 'unauthorized' });
    expect(seen).toHaveLength(1);
  });

  it('refuses a document that is too large, a web page, and a link outside the public web', async () => {
    const at = `GET ${EINV}/api/documents/r-1/ubl`;
    const link = (signed: string, more: Readonly<Record<string, Reply>> = {}) =>
      preset('e-invoice-be', { [at]: [200, { signed_url: signed }], ...more }).provider.document(
        'r-1',
      );
    expect(await link('http://169.254.169.254/latest')).toEqual({
      ok: false,
      reason: 'unavailable',
    });
    const good = 'https://files.example.invalid/x';
    expect(await link(good, { [`GET ${good}`]: [200, '<!DOCTYPE html><p>'] })).toEqual({
      ok: false,
      reason: 'unavailable',
    });
    expect(await link(good, { [`GET ${good}`]: [200, '<'.repeat(ANSWER_MAX_BYTES + 1)] })).toEqual({
      ok: false,
      reason: 'too-large',
    });
    expect(await link(good, { [`GET ${good}`]: [404, ''] })).toMatchObject({ ok: false });
  });
});

it('calls public https addresses only', () => {
  for (const address of ['https://api.example.invalid', 'https://a.b.example.be/v1'])
    expect(isPublicHttps(address)).toBe(true);
  for (const address of [
    'http://api.example.invalid',
    'https://localhost',
    'https://127.0.0.1',
    'https://2130706433',
    'https://0x7f.1',
    'https://[::1]',
    'https://intranet',
    'https://printer.local',
    'https://db.internal',
    'https://api.example.invalid:8443',
    'https://user@api.example.invalid',
    'https://api.example.invalid.',
    'nonsense',
  ])
    expect(isPublicHttps(address), address).toBe(false);
});

describe("a provider described by the company's administrator", () => {
  const BASE = 'https://api.provider.example.invalid/v2';
  const api = {
    baseUrl: `${BASE}/`,
    auth: 'headers',
    headerName: 'X-Key',
    secondHeaderName: 'X-Second',
    headers: 'X-Tenant: {account}\n',
    sendPath: '/out?kind=ubl',
    creditNotePath: '/out/credit',
    body: 'json-base64',
    bodyField: 'document.content',
    bodyExtra: 'document.name = {number}.xml\nto = 0208:{receiver}\nlive = true',
    referenceField: 'data.id',
    idempotencyHeader: 'Idempotency-Key',
    statusPath: '/out/{reference}',
    statusField: 'state',
    deliveredWords: 'done, Delivered',
    refusedWords: 'failed',
    inboxPath: '/in',
    inboxList: 'items',
    inboxReference: 'id',
    inboxSender: 'from',
    inboxDate: 'at',
    documentPath: '/in/{reference}?format=ubl',
    documentIn: 'field',
    documentField: 'xml',
    donePath: '/in/{reference}/read',
    doneMethod: 'PUT',
  };
  const connect = (recipe: Recipe, replies: Readonly<Record<string, Reply>>) => {
    const { seen, fetchImpl } = network(replies);
    const provider = new HttpEInvoiceProvider(
      {
        name: 'other:x',
        label: 'Example',
        test: false,
        baseUrl: BASE,
        values: { account: 'a&b', user: 'me' },
        secrets: { key: 'KEY', secondKey: 'TWO' },
      },
      recipe,
      fetchImpl,
    );
    return { provider, seen };
  };
  const recipeOf = (over: object = {}): Recipe => {
    const read = readOtherApi({ ...api, ...over });
    if ('problem' in read) throw new Error(read.problem);
    return otherRecipe(read.api);
  };

  it('sends, asks, receives and confirms as described', async () => {
    const { provider, seen } = connect(recipeOf(), {
      [`POST ${BASE}/out?kind=ubl`]: [200, { data: { id: 'z/1' } }],
      [`POST ${BASE}/out/credit`]: [200, { data: { id: 'z-2' } }],
      [`GET ${BASE}/out/z%2F1`]: [200, { state: 'delivered' }],
      [`GET ${BASE}/in`]: [200, { items: [{ id: 3, from: '0208:0876543270', at: DAY }] }],
      [`GET ${BASE}/in/3?format=ubl`]: [200, { xml: XML }],
      [`PUT ${BASE}/in/3/read`]: [200, {}],
    });
    expect(await provider.send(DOCUMENT)).toEqual({ ok: true, reference: 'z/1' });
    expect(seen[0]?.headers).toMatchObject({
      'X-Key': 'KEY',
      'X-Second': 'TWO',
      'X-Tenant': 'a&b',
      'Idempotency-Key': ID,
    });
    expect(JSON.parse(seen[0]?.body ?? '')).toEqual({
      document: { name: '2026-7.xml', content: base64(XML) },
      to: '0208:0888888895',
      live: true,
    });
    expect(await provider.send({ ...DOCUMENT, kind: 'credit-note' })).toMatchObject({ ok: true });
    expect(await provider.status('z/1')).toEqual({ ok: true, state: 'delivered' });
    expect(await provider.inbox()).toEqual({
      ok: true,
      documents: [{ reference: '3', sender: FOUND, receivedOn: DAY }],
    });
    expect(await provider.document('3')).toEqual({ ok: true, xml: XML });
    await provider.done('3');
    expect(seen.at(-1)?.at).toBe(`PUT ${BASE}/in/3/read`);
    expect(provider).toMatchObject({ repeatSafe: true, asks: true, receives: true });
  });

  it('signs in by token or user name, and needs only an address to send to', async () => {
    const bare = {
      idempotencyHeader: '',
      statusPath: '',
      inboxPath: '',
      referenceField: '',
      body: 'xml',
      secondHeaderName: '',
    };
    const token = connect(
      recipeOf({
        ...bare,
        auth: 'oauth',
        tokenUrl: 'https://id.example.invalid/token',
        scope: 's',
      }),
      {
        'POST https://id.example.invalid/token': [200, { access_token: 'T' }],
        [`POST ${BASE}/out?kind=ubl`]: [202, ''],
      },
    );
    expect(await token.provider.send(DOCUMENT)).toEqual({ ok: true, reference: ID });
    expect(token.seen[0]?.body).toBe(
      'grant_type=client_credentials&client_id=me&client_secret=KEY&scope=s',
    );
    expect(token.seen[1]).toMatchObject({ body: XML, headers: { authorization: 'Bearer T' } });
    expect(token.provider).toMatchObject({ repeatSafe: false, asks: false, receives: false });
    const basic = connect(recipeOf({ ...bare, auth: 'basic' }), {
      [`POST ${BASE}/out?kind=ubl`]: [200, ''],
    });
    await basic.provider.send(DOCUMENT);
    expect(basic.seen[0]?.headers['authorization']).toBe(`Basic ${btoa('me:KEY')}`);
  });

  it('refuses a description that is wrong or unsafe, naming the setting', () => {
    for (const [name, value] of [
      ['baseUrl', 'http://api.example.invalid'],
      ['baseUrl', 'https://10.0.0.1'],
      ['baseUrl', 'https://api.example.invalid/?x=1'],
      ['auth', 'magic'],
      ['headerName', 'Bad Name'],
      ['headerName', 'Host'],
      ['headers', 'Authorization: Bearer x'],
      ['headers', 'no mark'],
      ['sendPath', 'https://elsewhere.example.invalid/'],
      ['sendPath', '//elsewhere.example.invalid/'],
      ['sendPath', '/a/../b'],
      ['sendPath', '/{key}'],
      ['bodyField', ''],
      ['bodyExtra', 'x = {key}'],
      ['idempotencyHeader', 'a b'],
      ['statusField', ''],
      ['deliveredWords', ' , '],
      ['inboxReference', ''],
      ['documentPath', ''],
      ['documentField', ''],
      ['sendPath', 7],
      ['inboxSender', 'x'.repeat(501)],
    ] as const)
      expect(readOtherApi({ ...api, [name]: value }), `${name} ${String(value)}`).toEqual({
        problem: name,
      });
    expect(readOtherApi({ ...api, auth: 'oauth', tokenUrl: 'https://localhost/t' })).toEqual({
      problem: 'tokenUrl',
    });
    expect(readOtherApi(null)).toEqual({ problem: 'baseUrl' });
  });
});
