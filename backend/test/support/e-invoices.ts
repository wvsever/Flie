import { env } from 'cloudflare:workers';

// Synthetic issued invoices for the tests of sending them (BC38).
const PROJECT = '7b4e3f6d-9a5c-4d2e-8f3b-4c5d6e7f8a01';
export const SELLER = '0999999922';
export const CUSTOMER = '0888888895';

export async function issuedInvoice(
  state: 'issued' | 'draft' = 'issued',
  credits: string | null = null,
) {
  const id = crypto.randomUUID();
  const sequence =
    ((await env.DB.prepare('SELECT count(*) AS n FROM invoices').first<{ n: number }>())?.n ?? 0) +
    1;
  const number = `SYNTH-${String(sequence)}`;
  const sign = credits === null ? 1 : -1;
  const issued = state === 'issued';
  await env.DB.prepare(
    `INSERT INTO invoices (id, kind, project_id, credits_invoice_id, bill_to_name,
       bill_to_vat_number, state, number_year, number_sequence, number, issued_on, net_cents,
       tax_cents, gross_cents, seller_name, seller_address, seller_vat_number, created_by,
       created_at, updated_at)
     SELECT ?1, ?2, ?3, ?4, 'Customer Example (synthetic)', 'BE ' || ?5, ?6, ?7, ?8, ?9, ?10, ?11,
       ?12, ?13, 'Company Example (synthetic)', '', 'BE ' || ?14, id, '2026-12-01', '2026-12-01'
     FROM users ORDER BY id LIMIT 1`,
  )
    .bind(
      id,
      credits === null ? 'invoice' : 'credit-note',
      PROJECT,
      credits,
      CUSTOMER,
      state,
      issued ? 2026 : null,
      issued ? sequence : null,
      issued ? number : null,
      issued ? '2026-12-01' : null,
      issued ? sign * 10_000 : null,
      issued ? sign * 2_100 : null,
      issued ? sign * 12_100 : null,
      SELLER,
    )
    .run();
  return { id, number };
}

/** The parts of a file the server reads; the browser's tests hold the whole format. */
export function file(
  number: string,
  over: { root?: string; receiver?: string; net?: string; reference?: string; day?: string } = {},
): string {
  const root = over.root ?? 'Invoice';
  const line = (name: string, value: string, attributes = '') =>
    `<cbc:${name}${attributes}>${value}</cbc:${name}>`;
  const euro = ' currencyID="EUR"';
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    `<${root} xmlns="urn:example">`,
    line('ID', number),
    line('IssueDate', over.day ?? '2026-12-01'),
    line('BuyerReference', over.reference ?? 'Order 7'),
    line('EndpointID', SELLER, ' schemeID="0208"'),
    line('EndpointID', over.receiver ?? CUSTOMER, ' schemeID="0208"'),
    line('TaxAmount', '21.00', euro),
    line('TaxAmount', '21.00', euro),
    line('TaxExclusiveAmount', over.net ?? '100.00', euro),
    line('PayableAmount', '121.00', euro),
    `</${root}>`,
    '',
  ].join('\n');
}
