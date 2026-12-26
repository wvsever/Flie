/**
 * What the server checks in a structured invoice file before it goes to the provider (BC38,
 * ADR 0184). The browser makes the file; the server compares what it states with the invoice it
 * issued, so a wrong or outdated file never leaves. It is no validation against the format's
 * rules: the provider does that.
 */
import { readCompanyNumber } from './chain';

/** Characters, as the table allows. */
export const MAX_FILE_LENGTH = 500_000;

/** The facts of an issued invoice or credit note that its file must repeat. */
export interface IssuedFacts {
  readonly kind: 'invoice' | 'credit-note';
  readonly number: string;
  readonly issuedOn: string;
  readonly netCents: number;
  readonly taxCents: number;
  readonly grossCents: number;
  readonly sellerVatNumber: string | null;
  readonly billToVatNumber: string | null;
}

export type FileProblem = 'not-a-file' | 'parties' | 'number' | 'date' | 'amounts';

export interface FileParties {
  readonly sender: string;
  readonly receiver: string;
}

/** The text of every basic element with this name, in the file's order. */
function values(xml: string, name: string): string[] {
  return [...xml.matchAll(new RegExp(`<cbc:${name}(?: [^<>]*)?>([^<]*)</cbc:${name}>`, 'g'))].map(
    (match) => match[1] ?? '',
  );
}

const cents = (raw: string | undefined): number | null =>
  raw !== undefined && /^-?\d{1,12}\.\d{2}$/.test(raw) ? Number(raw.replace('.', '')) : null;

/** The parties of a file that states this invoice, or what differs. */
export function readInvoiceFile(
  xml: string,
  issued: IssuedFacts,
): FileParties | { readonly problem: FileProblem } {
  const root = issued.kind === 'credit-note' ? 'CreditNote' : 'Invoice';
  // Flie's own files hold no document type, comment or CDATA, which could hide something here.
  if (
    xml.length > MAX_FILE_LENGTH ||
    xml.includes('<!') ||
    !xml.startsWith(`<?xml version="1.0" encoding="UTF-8"?>\n<${root} `) ||
    !xml.trimEnd().endsWith(`</${root}>`)
  )
    return { problem: 'not-a-file' };
  const sender = readCompanyNumber(issued.sellerVatNumber ?? '');
  const receiver = readCompanyNumber(issued.billToVatNumber ?? '');
  const endpoints = values(xml, 'EndpointID');
  if (
    sender === null ||
    receiver === null ||
    endpoints.length !== 2 ||
    endpoints[0] !== sender ||
    endpoints[1] !== receiver
  )
    return { problem: 'parties' };
  // The document's own number and day come before those of any invoice it refers to.
  if (values(xml, 'ID')[0] !== issued.number) return { problem: 'number' };
  if (values(xml, 'IssueDate')[0] !== issued.issuedOn) return { problem: 'date' };
  // A credit note's amounts are positive in this format and negative in Flie.
  const sign = issued.kind === 'credit-note' ? -1 : 1;
  const stated = (name: string): number | null => {
    const found = values(xml, name);
    return name === 'TaxAmount' || found.length === 1 ? cents(found[0]) : null;
  };
  // `+ 0` turns -0 into 0, which `===` would accept but a reader would wonder about.
  if (
    stated('TaxExclusiveAmount') !== sign * issued.netCents + 0 ||
    stated('TaxAmount') !== sign * issued.taxCents + 0 ||
    stated('PayableAmount') !== sign * issued.grossCents + 0
  )
    return { problem: 'amounts' };
  return { sender, receiver };
}
