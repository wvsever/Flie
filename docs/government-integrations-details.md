# Government and external integrations details

[Back to index](government-integrations.md)

## INT-6b83ce63-751f-442b-82f9-627a73c3e5a5

**Catena and legacy work declarations**

**Priority P0; planned.** [RSZ Catena transition](https://www.socialsecurity.be/site_nl/employer/infos/catena.htm) and [REST contract](https://www.socialsecurity.be/site_nl/employer/applics/ddt/introduction/webservice.htm). Published REST v1; check simulation onboarding, contract version, authorisation, employer/mandate, rate limits, IDs, chain amendments, retention and migration. Start with official link and recorded evidence; implement server-held credentials and simulation only when authorised. Test uncertain submission reconciliation, concurrent edits and transition. No guessed payload or silent conversion. Delivery BC2. **Progress** — 3 December 2026: BC2's first slice records each project's chain and, per contract, what a person knows of its declaration, with a link to the official service; no adapter, nothing sent ([ADR 0030](adr/0030-project-chain.md)).

**Progress** — 3 December 2026 ([analysis](open-questions-analysis-2026-12-03.md#catena-legal-transition-and-migration)): the published contract was read: REST `enterpriseWorkContractChain` v1, OpenAPI 1.2.0 and manual 1.1 of 27 August 2026, in simulation since 8 September 2026 and in production on 1 April 2027, with declarations, contracts, subcontracting relationships, remarks and reference data, the scope `scope:rsz-onss:management:catena:enterprise` and a token from production also for simulation. Only the declaring contractor writes. Hashes are in the [source manifest](belgium-sources.md#sources-added-on-3-december-2026). Nothing was sent; no adapter exists.

**Progress** — 5 December 2026: [ADR 0043](adr/0043-catena-adapter.md), accepted by the owner the same day, designs a Catena adapter in the shape of the CIaO adapter: reading first, then explicit declarations by the declaring contractor, off unless configured, never resending an unknown answer, qualified by a company in simulation. The archive and YAML hashes were checked again that day and match. Nothing is built or sent. *Out of date since 24 December 2026:* reading is built, and declaring a subcontractor works against a mock only ([ADR 0187](adr/0187-declaring-subcontractors-in-catena.md)). Nothing was sent.

## INT-e5219857-d0bf-443b-bdf0-2e45158c27b1

**CIAW and CIaO**

**Priority P0; existing BE1–BE3.** [Owning technical specification](belgium.md) and [source manifest](belgium-sources.md). No adapters qualified yet. Keep legacy and new regimes separate; use official channels, worker's own action and authority receipt. Verify updated Catena site identifiers with RSZ. No offline CIaO submission.

**Progress** — 30 November 2026: a CIaO adapter is built against the published OpenAPI 1.4.1 and tested only with invented fixtures ([ADR 0018](adr/0018-ciao-adapter.md)); its national numbers, employer numbers and places of work come from a restricted store with national numbers sealed at rest ([ADR 0019](adr/0019-official-identifiers.md)), and nothing authenticated has been sent to RSZ. No adapter is qualified.

## INT-c1bd7c53-fea6-46f4-8c5e-9f4d68f4e14a

**BillRetainment**

**Priority P0; planned.** [RSZ withholding guidance](https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/invoice.htm) and [BillRetainment REST](https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm). REST available; verify endpoints, credentials, response semantics, freshness and payment preparation independently. Begin read-only checks, then reviewer-approved payment instructions; no bank transfers. Test invalid credentials, timeouts, partial withholding and combined limits. Delivery BC3. **Progress:** 3 December 2026: BC3's first slice records checks a person made on the official service, by hand ([ADR 0041](adr/0041-counterparty-withholding-checks.md), proposed); Flie calls no endpoint and holds no credential for it.

**Progress** — 3 December 2026 ([analysis](open-questions-analysis-2026-12-03.md#withholding-and-payroll-rule-qualification)): the published contract was read: BillRetainment REST v2.1 with `retainmentObligations/search` (1 to 200 companies; `noObligation`, `obligation` or `notInDomain` per part, with the percentage) and `paymentPreparations` for the social part only. Access is requested from RSZ by e-mail, and RSZ's test scenarios say end-to-end tests in simulation are validated before production use is allowed. RSZ limits consultation to the legal purpose. Nothing was sent; no adapter exists.

**Progress** — 23 December 2026: an administrator can ask the service about one company from the check form ([ADR 0081](adr/0081-billretainment-consultation.md)): `retainmentObligations/search` only, off unless configured, tested with invented answers. Nothing was sent to RSZ and no company has qualified it.

## INT-ec582f58-5223-4656-b33d-9484a743a6b5

**Limosa, KBO, Dimona and RSVZ**

**Priority P1; discovery.** Start with official portals and user-provided reference/evidence: [Limosa](https://www.workinginbelgium.be/en/limosa.html), [KBO](https://kbopub.economie.fgov.be/), [RSZ](https://www.socialsecurity.be/), [RSVZ](https://www.rsvz-inasti.fgov.be/nl). Confirm machine access, terms, mandate, fields, purpose and fees separately. No scraping authenticated portals or assuming public API. Delivery BC4.

**Progress** — 6 December 2026 ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved); details in [REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304)): two RSZ portal pages on the Limosa declaration were read (undated, not law). One declaration takes up to 20 places of work, up to 10 Belgian clients and up to 10 workers, for at most 24 months. That is the portal's form, not a machine interface: no API, terms or mandate were read. Flie still calls no Limosa service. Status unchanged: discovery.

## INT-7f9cc9f0-50b7-49f2-93f1-8b2d758e520f

**RVA and social secretariats**

**Priority P1; discovery.** Official links for eC3.2 and employer actions; payroll export adapters with approved samples (e.g. SD Worx, Liantis, Acerta, Securex, Partena). Verify whether integration is available, costs and authorisation. Never submit a worker control card on behalf of the worker. Delivery BC5/BC6.

**Progress** — 6 December 2026 ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved); details in [REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd](regulations-details.md#reg-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd)): the royal decree of 13 March 2011 lists the four items of the monthly message a PC 124 employer sends to the RVA for economic unemployment, among them the worker's social security number and the postcode of the worker's home. The copy is the original text, which names a registered letter or fax; the electronic form's fields and any later replacing decree are not saved. Flie sends no message; [BC42](belgian-construction-plan.md#ticket-bc42) only prepares one for the office (proposed, not built). Status unchanged: discovery.

## INT-b222c7a5-2336-4d2c-b135-f040d9393b99

**Peppol, accounting, public procurement**

**Priority P1 for Peppol, P2/P3 for B2G/tenders.** Reuse B3/B4 and [commercial specification](commercial-and-hosting-options.md). Company-selected access point and sandbox, incoming/outgoing invoices, credit notes, reconciliation; no Flie-operated access point. Order of work ([D-3a9722da-0993-46f9-ab21-ba75ac04c46b](decisions-details.md#d-3a9722da-0993-46f9-ab21-ba75ac04c46b)): hand-over to the company's invoicing tool, then receiving supplier invoices for project costs, then sending. Research Mercurius and e-Procurement via official portals. No guaranteed free provider.

**Progress** — 6 December 2026 ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved); details in [REG-019a5498-2f02-43db-8529-6529811af2ee](regulations-details.md#reg-019a5498-2f02-43db-8529-6529811af2ee)): two facts that bear on a later Peppol adapter. For a structured invoice, the rounding rules that are part of the standards of art. 13ter of royal decree no. 1 are the legal rule since 1 January 2026 (royal decree no. 8, art. 1, fourth paragraph); those rules are in the European standard and Peppol BIS, which are not saved, so they must be read in the specification before B4 states them. And the royal decree of 17 December 2025 (art. 8) extends the article on correcting documents to VAT Code art. 53, § 2bis; **inference:** a credit note to a business customer goes out as a structured document too. Nothing built; no provider contract read. Status unchanged.

## INT-1f7838f5-2307-4169-a5cb-78877e0e43d6

**Regional utilities, permits and training**

**Priority P2; discovery.** KLIP, GIPOD, other regions, Constructiv and training verification. Official links first; confirm provider access/fees/permission and regional applicability before adapter. Delivery BC8/BC9.

**Progress** — 6 December 2026 ([fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved); details in [REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362)): facts read from the saved texts that bear on a later adapter; an AI reading, nothing built. KLIP: the ministerial decree of 7 November 2025 approves version 3.0 of the IMKL data model and the PMKL presentation model, so plan data, if Flie ever imported any, would be in that version; its annexes are not in the copy. A plan request carries a fee (€5 for a zone of at most 200 m², €5 more for vector data, indexed each year from 1 February 2026; today's amounts are not in the copy). GIPOD: since 23 July 2026 the initiator enters a project request at the latest sixty days before a work larger than 50 m² (GIPOD decree, art. 11/1). No provider access, permission or API contract was read. Flie still calls no KLIP or GIPOD service and stores no plans. Status unchanged: discovery.

**Progress** — 6 December 2026 ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved); details in [REG-21d350fa-36ce-433c-9ee8-9e67afa27362](regulations-details.md#reg-21d350fa-36ce-433c-9ee8-9e67afa27362) and [REG-fdaaffbd-d799-449e-9dbb-e0a7cd532c46](regulations-details.md#reg-fdaaffbd-d799-449e-9dbb-e0a7cd532c46)): an AI reading, nothing built. KLIP: the Flemish decree of 30 January 2026 inserted the yearly indexation of the fees (base index November 2017), from 1 February 2026; it sets no term and no validity period for plans. The Flemish gas safety decree of 29 May 2026 says works near gas distribution pipes do not start before the plans from the KLIP request have arrived, and that the plans stay on site (arts. 42 and 46). Brussels: the decree of 4 April 2019 on road works names the region's IT system Osiris; no access, contract or terms were read. Flemish premiums: the contractor's certificates for Mijn VerbouwPremie are fixed forms of the administration (not law) that go with the customer's application; Flie fills in no official form. Flie calls none of these services. Status unchanged: discovery.
