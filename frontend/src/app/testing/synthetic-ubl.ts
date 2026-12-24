/** An invented UBL document in the shape Peppol BIS Billing 3.0 uses, for tests only. */
export function syntheticUbl(
  options: {
    readonly kind?: 'Invoice' | 'CreditNote';
    readonly number?: string;
    /** Replacements applied to the finished text, to break one thing at a time. */
    readonly replace?: readonly (readonly [string, string])[];
  } = {},
): string {
  const kind = options.kind ?? 'Invoice';
  const party = (role: string, name: string, vat: string, city: string): string => `
  <cac:${role}><cac:Party>
    <cbc:EndpointID schemeID="0208">${vat.slice(2)}</cbc:EndpointID>
    <cac:PostalAddress><cbc:StreetName>Synthetic Street 1</cbc:StreetName><cbc:CityName>${city}</cbc:CityName><cbc:PostalZone>9000</cbc:PostalZone></cac:PostalAddress>
    <cac:PartyTaxScheme><cbc:CompanyID>${vat}</cbc:CompanyID><cac:TaxScheme><cbc:ID>VAT</cbc:ID></cac:TaxScheme></cac:PartyTaxScheme>
    <cac:PartyLegalEntity><cbc:RegistrationName>${name}</cbc:RegistrationName></cac:PartyLegalEntity>
  </cac:Party></cac:${role}>`;
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<${kind} xmlns="urn:oasis:names:specification:ubl:schema:xsd:${kind}-2"
  xmlns:cac="urn:oasis:names:specification:ubl:schema:xsd:CommonAggregateComponents-2"
  xmlns:cbc="urn:oasis:names:specification:ubl:schema:xsd:CommonBasicComponents-2">
  <cbc:ID>${options.number ?? 'SYNTH-UBL-1'}</cbc:ID>
  <cbc:IssueDate>2026-12-01</cbc:IssueDate>
  <cbc:DueDate>2026-12-31</cbc:DueDate>
  <cbc:DocumentCurrencyCode>EUR</cbc:DocumentCurrencyCode>
  ${party('AccountingSupplierParty', 'Roofing Example (synthetic)', 'BE0876543270', 'Gent')}
  ${party('AccountingCustomerParty', 'Builders Example (synthetic)', 'BE0123456749', 'Brugge')}
  <cac:TaxTotal><cbc:TaxAmount currencyID="EUR">210.00</cbc:TaxAmount></cac:TaxTotal>
  <cac:LegalMonetaryTotal>
    <cbc:TaxExclusiveAmount currencyID="EUR">1000</cbc:TaxExclusiveAmount>
    <cbc:TaxInclusiveAmount currencyID="EUR">1210.00</cbc:TaxInclusiveAmount>
    <cbc:PayableAmount currencyID="EUR">1210.00</cbc:PayableAmount>
  </cac:LegalMonetaryTotal>
  <cac:${kind}Line><cbc:ID>1</cbc:ID><cac:Item><cbc:Name>Synthetic roof work</cbc:Name></cac:Item></cac:${kind}Line>
</${kind}>`;
  return (options.replace ?? []).reduce((text, [from, to]) => text.replace(from, to), xml);
}
