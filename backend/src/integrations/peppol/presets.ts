/**
 * The providers Flie knows by name (ADR 0205), each written down from the provider's own published
 * description on 26 December 2026. None was tried with an account: only against invented answers.
 */
import type { Field, FieldName, Preset } from './recipe';

const secret = (name: FieldName): Field => ({ name, secret: true });
const plain = (name: FieldName): Field => ({ name, secret: false });

const SCHEME = 'iso6523-actorid-upis';
const PROCESS = 'urn:fdc:peppol.eu:2017:poacc:billing:01:1.0';
/** Invoices and credit notes, not the answers and orders that some inboxes also hold. */
const INVOICES = ['invoice', 'credit'];

export const PRESETS: readonly Preset[] = [
  {
    id: 'acube',
    label: 'A-Cube',
    docs: 'https://docs.acubeapi.com/documentation/peppol/',
    hosts: {
      production: 'https://peppol.api.acubeapi.com',
      test: 'https://peppol-sandbox.api.acubeapi.com',
    },
    fields: [plain('email'), secret('password')],
    recipe: {
      auth: {
        kind: 'token',
        url: 'https://common.api.acubeapi.com/login',
        form: 'json',
        fields: { email: '{email}', password: '{password}', environment: '{environment}' },
        token: 'token',
      },
      headers: { accept: 'application/json' },
      send: {
        call: {
          method: 'POST',
          path: '/{resource}/outgoing/ubl',
          body: { form: 'xml' },
        },
        resources: { invoice: 'invoices', 'credit-note': 'credit-notes' },
        reference: '{resource}:{answer.uuid}',
      },
      repeatSafe: false,
      status: {
        call: { method: 'GET', path: '/{1}/{2}' },
        field: 'peppolMessage.success',
        delivered: ['true'],
        refused: ['false'],
      },
      inbox: {
        lists: ['invoices', 'credit-notes'].map((resource) => ({
          call: {
            method: 'GET',
            path: `/${resource}`,
            query: { direction: 'incoming', downloaded: 'false', itemsPerPage: '50' },
          },
          items: '',
          reference: `${resource}:{item.uuid}`,
          sender: 'sender.identifier',
          date: 'createdAt',
        })),
        document: {
          call: {
            method: 'GET',
            path: '/{1}/{2}/source',
            headers: { accept: 'application/xml' },
          },
          in: 'body',
        },
        done: {
          method: 'POST',
          path: '/{1}/downloaded',
          body: { form: 'json', value: { downloaded: true, uuids: ['{2}'] } },
        },
      },
    },
  },
  {
    id: 'b2brouter',
    label: 'B2Brouter',
    docs: 'https://developer.b2brouter.net/',
    hosts: { production: 'https://api.b2brouter.net', test: 'https://api-staging.b2brouter.net' },
    fields: [plain('account'), secret('apiKey')],
    recipe: {
      auth: { kind: 'headers', headers: { 'X-B2B-API-Key': '{apiKey}' } },
      headers: { accept: 'application/json', 'X-B2B-API-Version': '2026-06-26' },
      send: {
        call: {
          method: 'POST',
          path: '/accounts/{account}/invoices/import',
          query: { send_after_import: 'true' },
          body: { form: 'xml', contentType: 'application/octet-stream' },
        },
        reference: '{answer.invoice.id}',
        refused: { field: 'invoice.state', values: ['error', 'invalid'] },
      },
      repeatSafe: false,
      status: {
        call: { method: 'GET', path: '/invoices/{reference}' },
        field: 'invoice.state',
        delivered: ['sent', 'read', 'received', 'registered', 'accepted', 'allegedly_paid', 'paid'],
        refused: ['error', 'invalid', 'refused', 'rejected'],
      },
      inbox: {
        lists: [
          {
            call: {
              method: 'GET',
              path: '/accounts/{account}/invoices',
              query: { type: 'ReceivedInvoice', ack: 'false', limit: '50' },
            },
            items: 'invoices',
            reference: '{item.id}',
            sender: 'contact.tin_value',
            date: 'date',
          },
        ],
        document: {
          call: { method: 'GET', path: '/invoices/{reference}/as/original' },
          in: 'body',
        },
        done: { method: 'POST', path: '/invoices/{reference}/ack' },
      },
    },
  },
  {
    id: 'billit',
    label: 'Billit',
    docs: 'https://docs.billit.be/',
    hosts: { production: 'https://api.billit.be', test: 'https://api.sandbox.billit.be' },
    fields: [plain('account'), secret('apiKey')],
    note: 'own-use',
    recipe: {
      auth: { kind: 'headers', headers: { apiKey: '{apiKey}' } },
      headers: { accept: 'application/json', partyID: '{account}' },
      send: {
        call: {
          method: 'POST',
          path: '/v1/peppol/sendxml',
          headers: { 'Idempotency-Key': '{id}', 'Idempotency-Version': '2' },
          body: { form: 'json', value: { XML: '{xml}' } },
        },
        // Billit's answer has no fixed shape in its description, and nothing can be asked later.
        reference: '{id}',
        taken: { status: 409, reference: '{id}' },
        unknownReceiver: ['TheCustomerDoesNotSupportPeppol'],
      },
      repeatSafe: true,
      inbox: {
        lists: [
          {
            call: { method: 'GET', path: '/v1/peppol/inbox' },
            items: 'InboxItems',
            reference: '{item.InboxItemID}:{item.PeppolFileID}',
            sender: 'SenderPeppolID',
            date: 'CreationDate',
            except: { field: 'PeppolDocumentType', words: ['IMR', 'MLR', 'MLS', 'response'] },
          },
        ],
        document: {
          call: { method: 'GET', path: '/v1/files/{2}' },
          in: 'base64',
          field: 'FileContent',
        },
        done: { method: 'POST', path: '/v1/peppol/inbox/{1}/confirm' },
      },
    },
  },
  {
    id: 'digiteal',
    label: 'Digiteal',
    docs: 'https://doc.digiteal.eu/',
    hosts: { production: 'https://api-prod.digiteal.eu', test: 'https://api-test.digiteal.eu' },
    fields: [plain('user'), secret('password')],
    note: 'send-only',
    recipe: {
      auth: { kind: 'basic', user: '{user}', password: '{password}' },
      headers: { accept: 'application/json' },
      send: {
        call: {
          method: 'POST',
          path: '/api/v1/peppol/outbound-ubl-documents',
          query: { id: '{id}' },
          body: { form: 'multipart', file: 'document' },
        },
        reference: '{answer.peppolInstanceIdentifier}',
        unknownReceiver: ['RECIPIENT_NOT_IN_PEPPOL'],
        uncertain: [
          'RECIPIENT_SMP_UNAVAILABLE',
          'RECIPIENT_AP_UNAVAILABLE',
          'DIGITEAL_AP_ERROR',
          'DIGITEAL_AP_500_ERROR',
        ],
      },
      repeatSafe: false,
    },
  },
  {
    id: 'e-invoice-be',
    label: 'e-invoice.be',
    docs: 'https://docs.e-invoice.be/',
    // A test company on the same address stands in for a test environment.
    hosts: { production: 'https://api.e-invoice.be', test: 'https://api.e-invoice.be' },
    fields: [secret('apiKey')],
    recipe: {
      auth: { kind: 'headers', headers: { authorization: 'Bearer {apiKey}' } },
      headers: { accept: 'application/json' },
      send: {
        call: {
          method: 'POST',
          path: '/api/documents/ubl',
          body: { form: 'multipart', file: 'file' },
        },
        reference: '{answer.id}',
        then: {
          method: 'POST',
          path: '/api/documents/{reference}/send',
          query: {
            sender_peppol_scheme: '0208',
            sender_peppol_id: '{sender}',
            receiver_peppol_scheme: '0208',
            receiver_peppol_id: '{receiver}',
          },
        },
      },
      // A repeat stores a second draft at most: only the second call sends.
      repeatSafe: true,
      status: {
        call: { method: 'GET', path: '/api/documents/{reference}' },
        field: 'state',
        delivered: ['SENT'],
        refused: ['FAILED', 'DRAFT'],
      },
      inbox: {
        lists: [
          {
            call: { method: 'GET', path: '/api/inbox/', query: { page_size: '100' } },
            items: 'items',
            reference: '{item.id}',
            sender: 'vendor_tax_id',
            date: 'created_at',
          },
        ],
        document: {
          call: { method: 'GET', path: '/api/documents/{reference}/ubl' },
          in: 'link',
          field: 'signed_url',
        },
      },
    },
  },
  {
    id: 'falco',
    label: 'Falco (Horus)',
    docs: 'https://docs.falco-app.be/',
    hosts: {
      production: 'https://api.falco-app.be/v1',
      test: 'https://api.sandbox.falco-app.be/v1',
    },
    fields: [secret('appSecret'), secret('apiKey')],
    note: 'partner-key',
    recipe: {
      auth: {
        kind: 'headers',
        headers: { 'X-Falco-App-Secret': '{appSecret}', 'X-Falco-Api-Key': '{apiKey}' },
      },
      headers: { accept: 'application/json' },
      send: {
        call: {
          method: 'POST',
          path: '/invoices/imports/ubl',
          body: {
            form: 'multipart',
            file: 'file',
            fields: { metadata: '{"send_peppol":true,"send_accounting":false}' },
          },
        },
        reference: '{answer.document_id}',
        refused: { field: 'peppol_status.status', values: ['failed'] },
      },
      repeatSafe: false,
      inbox: {
        lists: [
          {
            call: { method: 'GET', path: '/peppol/inbound' },
            items: 'data',
            reference: '{item.id}',
            sender: 'sender_participant_identifier',
            date: 'received_at',
          },
        ],
        document: {
          call: { method: 'GET', path: '/peppol/inbound/{reference}/download' },
          in: 'body',
        },
      },
    },
  },
  {
    id: 'ion-ap',
    label: 'ion-AP',
    docs: 'https://ion-ap.net/',
    hosts: { production: 'https://production.ion-ap.net', test: 'https://test.ion-ap.net' },
    fields: [secret('apiKey')],
    recipe: {
      auth: { kind: 'headers', headers: { authorization: 'Token {apiKey}' } },
      headers: { accept: 'application/json' },
      send: {
        call: { method: 'POST', path: '/api/v2/send-document', body: { form: 'xml' } },
        reference: '{answer.id}',
        refused: { field: 'state', values: ['ERROR'] },
      },
      repeatSafe: false,
      status: {
        call: { method: 'GET', path: '/api/v2/send-transactions/{reference}' },
        field: 'state',
        delivered: ['SENT'],
        refused: ['ERROR'],
      },
      inbox: {
        lists: [
          {
            call: {
              method: 'GET',
              path: '/api/v2/receive-transactions',
              query: { filter_state: 'NEW', limit: '100' },
            },
            items: 'results',
            reference: '{item.id}',
            sender: 'sender_identifier',
            date: 'created_on',
          },
        ],
        document: {
          call: {
            method: 'GET',
            path: '/api/v2/receive-transactions/{reference}/document',
            headers: { accept: 'application/xml' },
          },
          in: 'body',
        },
        done: { method: 'POST', path: '/api/v2/receive-transactions/{reference}/mark-read' },
      },
    },
  },
  {
    id: 'maventa',
    label: 'Maventa (Visma)',
    docs: 'https://documentation.maventa.com/',
    hosts: { production: 'https://ax.maventa.com', test: 'https://ax-stage.maventa.com' },
    fields: [plain('clientId'), secret('apiKey'), secret('vendorKey')],
    note: 'partner-key',
    recipe: {
      auth: {
        kind: 'token',
        url: '/oauth2/token',
        form: 'urlencoded',
        fields: {
          grant_type: 'client_credentials',
          client_id: '{clientId}',
          client_secret: '{apiKey}',
          vendor_api_key: '{vendorKey}',
          scope: 'company lookup invoice:send invoice:receive',
        },
        token: 'access_token',
      },
      headers: { accept: 'application/json' },
      send: {
        call: {
          method: 'POST',
          path: '/v1/invoices',
          body: {
            form: 'multipart',
            file: 'file',
            fields: {
              format: 'PEPPOLBIS30',
              uuid: '{id}',
              'disabled_routes[]': ['print', 'email'],
            },
          },
        },
        reference: '{answer.id}',
        refused: { field: 'status', values: ['FAILED', 'ERROR'] },
      },
      // Maventa refuses a second document with the same uuid, but its description does not say how
      // that refusal differs from another one, so nothing is offered again by itself.
      repeatSafe: false,
      status: {
        call: { method: 'GET', path: '/v1/invoices/{reference}' },
        field: 'status',
        delivered: ['DELIVERED'],
        refused: ['FAILED', 'ERROR'],
      },
      inbox: {
        lists: [
          {
            call: { method: 'GET', path: '/v1/invoices', query: { direction: 'RECEIVED' } },
            items: '',
            reference: '{item.id}',
            sender: 'sender.eia',
            date: 'created_at',
          },
        ],
        document: {
          call: {
            method: 'GET',
            path: '/v1/invoices/{reference}',
            query: { return_format: 'PEPPOLBIS30' },
            headers: { accept: 'application/xml' },
          },
          in: 'body',
        },
      },
    },
  },
  {
    id: 'peppyrus',
    label: 'Peppyrus (Tigron)',
    docs: 'https://peppyrus.be/',
    hosts: { production: 'https://api.peppyrus.be/v1', test: 'https://api.test.peppyrus.be/v1' },
    fields: [secret('apiKey')],
    note: 'unread',
    recipe: {
      auth: { kind: 'headers', headers: { 'X-Api-Key': '{apiKey}' } },
      headers: { accept: 'application/json' },
      send: {
        call: {
          method: 'POST',
          path: '/message',
          body: {
            form: 'json',
            value: {
              sender: '0208:{sender}',
              recipient: '0208:{receiver}',
              processType: `cenbii-procid-ubl::${PROCESS}`,
              documentType: 'busdox-docid-qns::{documentType}',
              fileContent: '{xmlBase64}',
            },
          },
        },
        reference: '{answer.id}',
      },
      repeatSafe: false,
      status: {
        call: { method: 'GET', path: '/message/{reference}' },
        field: 'folder',
        delivered: ['sent'],
        refused: ['failed'],
      },
      inbox: {
        lists: [
          {
            call: {
              method: 'GET',
              path: '/message/list',
              query: { folder: 'INBOX', confirmed: 'false', perPage: '100' },
            },
            items: 'items',
            reference: '{item.id}',
            sender: 'sender',
            only: { field: 'documentType', words: INVOICES },
          },
        ],
        document: {
          call: { method: 'GET', path: '/message/{reference}' },
          in: 'base64',
          field: 'fileContent',
        },
        done: { method: 'PATCH', path: '/message/{reference}/confirm' },
      },
    },
  },
  {
    id: 'qvalia',
    label: 'Qvalia',
    docs: 'https://api.qvalia.io/',
    hosts: { production: 'https://api.qvalia.com', test: 'https://api-test.qvalia.com' },
    fields: [plain('account'), secret('apiKey')],
    recipe: {
      auth: { kind: 'headers', headers: { authorization: '{apiKey}' } },
      headers: { accept: 'application/json' },
      send: {
        call: {
          method: 'POST',
          path: '/transaction/{account}/{resource}/outgoing',
          headers: { 'Idempotency-Key': '{id}' },
          body: { form: 'xml' },
        },
        resources: { invoice: 'invoices', 'credit-note': 'creditnotes' },
        reference: '{resource}:{answer.data.integrationId}',
        // The same document came before, whether from Flie or from elsewhere.
        taken: { status: 409, reference: '{resource}:{answer.metadata.integrationId}' },
      },
      repeatSafe: true,
      status: {
        call: {
          method: 'GET',
          path: '/transaction/{account}/{1}/outgoing/status',
          query: { integrationId: '{2}' },
        },
        field: 'data.0.metadata.status',
        delivered: ['processed', 'processed_with_warning'],
        refused: ['error'],
      },
      inbox: {
        lists: ['invoices', 'creditnotes'].map((resource) => ({
          call: {
            method: 'GET',
            path: `/transaction/{account}/${resource}/incoming`,
            query: { limit: '50' },
          },
          items: 'data',
          reference: `${resource}:{item.integrationId}`,
        })),
        document: {
          call: {
            method: 'GET',
            path: '/transaction/{account}/{1}/incoming',
            query: { integrationId: '{2}' },
            headers: { accept: 'application/xml' },
          },
          in: 'body',
        },
      },
    },
  },
  {
    id: 'recommand',
    label: 'Recommand',
    docs: 'https://recommand.eu/docs',
    // A playground team on the same address stands in for a test environment.
    hosts: { production: 'https://app.recommand.eu', test: 'https://app.recommand.eu' },
    fields: [plain('account'), secret('apiKey'), secret('apiSecret')],
    recipe: {
      auth: { kind: 'basic', user: '{apiKey}', password: '{apiSecret}' },
      headers: { accept: 'application/json' },
      send: {
        call: {
          method: 'POST',
          path: '/api/v1/{account}/send',
          headers: { 'Idempotency-Key': '{id}' },
          body: {
            form: 'json',
            value: { recipient: '0208:{receiver}', documentType: 'xml', document: '{xml}' },
          },
        },
        reference: '{answer.id}',
        unknownReceiver: ['recipient_not_found'],
        uncertain: [
          'idempotency_in_progress',
          'idempotency_outcome_unknown',
          '"outcomeUnknown":true',
        ],
        refused: { field: 'deliveryStatus', values: ['failed'] },
      },
      repeatSafe: true,
      status: {
        call: { method: 'GET', path: '/api/v1/documents/{reference}' },
        field: 'document.deliveryStatus',
        delivered: ['delivered'],
        refused: ['failed'],
      },
      inbox: {
        lists: [
          {
            call: { method: 'GET', path: '/api/v1/inbox', query: { companyId: '{account}' } },
            items: 'documents',
            reference: '{item.id}',
            sender: 'senderId',
            date: 'createdAt',
            only: { field: 'type', words: INVOICES },
          },
        ],
        document: {
          call: { method: 'GET', path: '/api/v1/documents/{reference}' },
          in: 'field',
          field: 'document.xml',
        },
        done: {
          method: 'POST',
          path: '/api/v1/documents/{reference}/mark-as-read',
          body: { form: 'json', value: { read: true } },
        },
      },
    },
  },
  {
    id: 'scrada',
    label: 'Scrada',
    docs: 'https://www.scrada.be/api-documentation/',
    hosts: { production: 'https://api.scrada.be', test: 'https://apitest.scrada.be' },
    fields: [plain('account'), secret('apiKey'), secret('password')],
    note: 'peppol-only',
    recipe: {
      auth: { kind: 'headers', headers: { 'X-API-KEY': '{apiKey}', 'X-PASSWORD': '{password}' } },
      headers: { accept: 'application/json' },
      send: {
        call: {
          method: 'POST',
          path: '/v1/company/{account}/peppol/outbound/document',
          headers: {
            'x-scrada-peppol-sender-scheme': SCHEME,
            'x-scrada-peppol-sender-id': '0208:{sender}',
            'x-scrada-peppol-receiver-scheme': SCHEME,
            'x-scrada-peppol-receiver-id': '0208:{receiver}',
            'x-scrada-peppol-c1-country-code': 'BE',
            'x-scrada-peppol-document-type-scheme': 'busdox-docid-qns',
            'x-scrada-peppol-document-type-value': '{documentType}',
            'x-scrada-peppol-process-scheme': 'cenbii-procid-ubl',
            'x-scrada-peppol-process-value': PROCESS,
            'x-scrada-external-reference': '{id}',
          },
          body: { form: 'xml' },
        },
        reference: '{answer}',
      },
      repeatSafe: false,
      status: {
        call: {
          method: 'GET',
          path: '/v1/company/{account}/peppol/outbound/document/{reference}/info',
        },
        field: 'status',
        delivered: ['Processed'],
        refused: ['Error'],
      },
      inbox: {
        lists: [
          {
            call: {
              method: 'GET',
              path: '/v1/company/{account}/peppol/inbound/document/unconfirmed',
            },
            items: 'results',
            reference: '{item.id}',
            sender: 'peppolSenderID',
            date: 'peppolC3Timestamp',
            only: { field: 'peppolDocumentTypeValue', words: INVOICES },
          },
        ],
        document: {
          call: {
            method: 'GET',
            path: '/v1/company/{account}/peppol/inbound/document/{reference}',
            headers: { accept: 'application/xml' },
          },
          in: 'body',
        },
        done: {
          method: 'PUT',
          path: '/v1/company/{account}/peppol/inbound/document/{reference}/confirm',
        },
      },
    },
  },
];

export const presetOf = (id: string): Preset | undefined => PRESETS.find((each) => each.id === id);
