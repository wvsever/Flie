# ADR 0205 — Every Peppol provider

Status: accepted by the project owner on 26 December 2026 as to its aim ("Flie should support every peppol provider"); the way it is done was chosen by the agent, for ticket [BC38](../belgian-construction-plan.md#ticket-bc38). Built locally against invented answers. **No provider was called: there is no account with any of them, and nothing was exchanged over Peppol.** Register entry: [D-5e0c3f7a-2b64-4c19-9d38-a1f27c60be45](../decisions-details.md#d-5e0c3f7a-2b64-4c19-9d38-a1f27c60be45). The keys are the subject of [ADR 0206](0206-keys-of-the-peppol-provider.md).

## Context

An installation could hand an invoice to a mock ([ADR 0184](0184-handing-invoices-to-a-peppol-provider.md)) and read a mock's inbox ([ADR 0185](0185-invoices-waiting-at-the-peppol-provider.md)). Companies in Belgium use dozens of providers. Their interfaces differ in the address, the sign-in, the way the file travels and the words of the answers, not in what they do. Some publish no interface at all.

## Decision

- **One connector, and a description per provider.** `integrations/peppol/http-provider.ts` follows a recipe: data that says how to sign in, send, ask and receive. A provider Flie knows is such a description in `presets.ts`; adding one needs no new code.
- **The company's administrator chooses**, under **Settings > Peppol provider**. The environment variable `EINVOICE_PROVIDER` keeps only its mock.
- **Four routes, so that no provider is left out:**
  1. twelve providers by name (table below);
  2. another provider with an interface, described by the administrator from its documentation;
  3. a provider that takes UBL files at an e-mail address, through the installation's own mail provider ([ADR 0028](0028-customer-copy-by-email.md));
  4. by hand: the office loads the file on the provider's website and notes it.
- **Uncertain is not failed.** An invoice whose send got no answer is offered again only where the provider promises to take a repeated request once, or where its answer shows that it never looked at the document. Anywhere else the office looks at the provider and records what happened (`POST /invoice-sends/:id/settle`). The same goes for a send whose provider cannot be asked. The office cannot overrule a provider that can answer.
- **Test first.** The test environment is preselected. A test is recorded as one, does not count as sent, and leaves the real send to do (migration 0284 makes the unique index per sort).
- **Read once, then marked.** When the office asks for new documents, Flie marks up to ten that were already recorded or set aside as read at the provider, where it has such a mark, because some lists show only the oldest few. The page says that other software reading the same inbox may then skip them.
- **Bounds.** Only https on its usual port, to a public name; no address in numbers; redirects are not followed; 20 seconds; answers up to 15 MB, after which the page asks to download the file at the provider. This settles what ADR 0185 left open about very large documents. A temporary link to a document is fetched without the company's key.

## The providers known by name

Read from each provider's own published description on 26 December 2026, except Peppyrus.

| Provider | Sends | Asks what happened | Receives | Takes a repeat once | To know |
|---|---|---|---|---|---|
| A-Cube | yes | yes | yes | no | |
| B2Brouter | yes | yes | yes | no | |
| Billit | yes | no | yes | yes | Its API key is for connecting one's own company; anything else needs OAuth, which is not built |
| Digiteal | yes | no | no | no | Reports received invoices only to a web address or by e-mail |
| e-invoice.be | yes | yes | yes | yes | One address; a test company stands in for the test environment |
| Falco (Horus) | yes | no | yes | no | Asks for a key of the software too |
| ion-AP | yes | yes | yes | no | |
| Maventa (Visma) | yes | yes | yes | no | Asks for a key of the software too |
| Peppyrus (Tigron) | yes | yes | yes | no | Its own documentation could not be read; taken from a published open-source client |
| Qvalia | yes | yes | yes | yes | |
| Recommand | yes | yes | yes | yes | One address; a playground team stands in for the test environment |
| Scrada | yes | yes | yes | no | Needs the "Peppol Only" subscription |

"Takes a repeat once" is yes only where the description promises it.

**Not known by name**, because no usable public description was found: Storecove (its documentation is behind a sign-in), Dokapi, Banqup and other Unifiedpost products, Babelway, CodaBox, and accounting programs that send over Peppol themselves, such as Odoo, Octopus, Teamleader, WinFakt, Accountable and Dexxter. They go through routes 2, 3 or 4, as far as each accepts a UBL file from outside.

## Consequences

Routes `/e-invoice-connection`, its `/check`, and `/invoice-sends/:id/settle`. `GET /invoices/:id/sends` now gives the provider's name, kind and environment, and each send's next step. A document whose envelope came along is unwrapped in the browser.

A described provider is only as good as its description: Flie checks its form and safety, not whether it is right. Providers change their interfaces, so a preset can break; the office then sees that no readable answer came, never a false success.

Each preset still needs a trial in the provider's test environment by somebody with an account, before anybody relies on it.

Not in this slice: OAuth sign-in on a provider's page, answers to suppliers, notifications pushed by a provider, more than the first page of a list, and more than one provider at a time.

An AI reading; no lawyer checked it. The Dutch and French texts need a native speaker's review.

## Alternatives considered

- **Code per provider.** Twelve adapters to keep, and none for the thirteenth provider.
- **An intermediary that connects to all of them.** A cost and another processor of the company's invoices, for every installation.
- **Becoming an access point.** It needs membership, certification and operation, which this project does not offer.
- **Sending again whenever no answer came.** Most descriptions do not promise that the customer then gets one invoice.
