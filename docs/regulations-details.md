# Belgian regulatory register details

[Back to index](regulations.md)

## REG-8bdcdf61-234c-4ec6-9741-8523cefe7819

**Declaration of works and Catena**

**Scope and timing:** Current Article 30bis thresholds for qualifying contracts excl. VAT: EUR 30,000 without subcontractors; EUR 5,000 with one; no threshold with two or more. Certain temporary/mobile sites and asbestos works have advance notification rules (official guidance specifies 15 calendar days); resolve exact applicability separately. RSZ announces Catena replacement on 1 April 2027; do not presume every legacy threshold, field or ID mapping survives. **Responsible:** declaring contractor and relevant chain participants. **Evidence:** scope, value, roles, dates, authority identifiers and acknowledgements. **Sources:** [RSZ 30bis declarations](https://www.socialsecurity.be/site_nl/employer/applics/ddt/general/declaration_bis.htm) and [FAQ](https://www.socialsecurity.be/site_nl/employer/applics/ddt/general/faq.htm); [RSZ Catena transition](https://www.socialsecurity.be/site_nl/employer/infos/catena.htm) and [REST contract](https://www.socialsecurity.be/site_nl/employer/applics/ddt/introduction/webservice.htm). **Tests:** below/at/above thresholds, subcontractor added later, amended value, applicable advance deadline, transition, unknown scope. **Status:** desk research; legal mapping and simulation pending. **Progress:** 30 November 2026, the compliance engine lists the declaration of works as an unvalidated rule. The thresholds are recorded here, but the legal instrument and the date they apply from are not. It is therefore always shown as unknown with "check with your adviser" until both are recorded ([ADR 0025](adr/0025-compliance-engine.md)).

## REG-2c4bad74-a7af-4510-89b3-81d0c6065a48

**CIAW and CIaO attendance**

See [Belgian attendance](belgium.md) for owning specification and primary sources. Separate the EUR 500,000 worksite attendance threshold from declaration-of-works contract thresholds; independently validate construction and ready-mix, actor, date and activity. CIaO personal on-site action, no silent backdating or offline statutory replay. RSZ announces 1 April 2027; legal instrument and transition need confirmation. **Tests:** mixed activities, shared reader, offline internal start, refused/unknown official result. **Progress:** 30 November 2026, three obligations from this entry are evaluated by the compliance engine ([ADR 0025](adr/0025-compliance-engine.md)): CIAW daily presence and CIaO for construction (validated from 29 November 2026, the day they were checked), and CIaO for cleaning (from 1 September 2024). The construction start stays a configured value because its instrument is still unknown. Without it, covered construction shows as unknown. Since the [fourth amendment](adr/0025-compliance-engine.md#amendment-duties-per-person-on-site-2-december-2026), each person assigned to a site also sees their own CIaO duty, to register arrival and departure (construction) or start, end and breaks (cleaning), from the same rule versions; CIAW, the employer's duty, gives them none.

## REG-d2071c64-671b-403c-ba2f-cf46b0781181

**Invoice withholding and joint liability**

**Scope:** qualifying works, verify role and exceptions at contract/payment stage. **Indicative rates:** RSZ social debts 35%, fiscal 15%, applicable self-employed social debts 15%; use official status, ordering, caps, attestations and exclusions (not a naive sum). **Evidence:** official status and time, counterparty identifier, applicable invoice base, attestations, reviewer and payment instructions. **Sources:** [RSZ withholding guidance](https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/invoice.htm) and [BillRetainment REST](https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm). **Tests:** combinations including neutralised RSVZ, partial payments, credit, stale response, foreign identifier, missing evidence. **Status:** rules and API qualification pending; no automatic money movement. **Progress:** 3 December 2026: BC3's first slice keeps the office's own record of each counterparty check, by hand: company number, moment, what the service reported and the evidence, append-only, with its age and a stale label after a company setting ([ADR 0041](adr/0041-counterparty-withholding-checks.md), proposed, built locally with synthetic data). It builds no rule: who must check, how recent a check must be, how long proof is kept and any amount stay unknown ([Q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b](open-questions-details.md#q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b)).

## REG-780d9ef1-f339-41fe-8732-1c158757b304

**Posted workers, subcontracting and KBO**

**Scope:** applicable posted workers require Limosa and potentially A1, permits and other evidence; assess nationality, residence, applicable social security, activity and exemptions rather than blanket demands. Research prohibition on complete onward subcontracting/coordination-only by qualifying subcontractors since 2025 and KBO registration for working partners/helpers. **Evidence:** employer, engagement, scope actually executed, chain edges, required document references/validity and reviewer. **Sources:** [Working in Belgium](https://www.workinginbelgium.be/en/limosa.html); [SIOD construction checklist](https://www.siod.belgie.be/nl/flipbook-wrapper/bouwsector); [FPS Employment](https://employment.belgium.be/en); [RSVZ](https://www.rsvz-inasti.fgov.be/nl). Confirm exact law, effective dates, exceptions and roles before coding. **Tests:** domestic/posted/exempt worker, expired/unknown document, principal contractor versus subcontractor, changed chain. **Status:** research backlog.

## REG-f8914123-76ae-408a-ad42-755998d8c635

**Employment, PC 124 and mobility**

**Scope:** verify applicable joint committee and worker category, not every field-service worker is PC 124. Research wage classifications, normal working time, overtime, compensatory rest, sector rest days, holidays, training, Dimona/DmfA, and separate travel and mobility compensation (driver alone, driver transporting others, passenger, own/company vehicle, mode and actual distance). **Evidence:** approved hours/trips, rate version, employment classification and reviewed payroll output. **Sources:** [PC 124 mobility guidance, February 2026](https://www.salar.be/sector-info/pc-124-00-vervoerskosten-en-mobiliteit-02-2026/) (secondary; obtain binding CBA text and payroll confirmation); [FPS Employment](https://employment.belgium.be/en); [RSZ employer declarations](https://www.socialsecurity.be/site_nl/employer/infos/employers_nsso/which-declarations.htm). **Tests:** different modes/categories, mid-period rate changes, non-PC124, corrections, rounding and reconciliation. **Status:** obtain binding CBA, rates and social-secretariat sample before implementation.

## REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd

**Temporary unemployment and weather**

**Scope:** applicable workers and employers have separate formalities; electronic eC3.2 replaced paper construction cards from 1 January 2025. Construction workers must follow monthly card instructions even without unemployment. Weather disruption in Flie does not establish benefit entitlement or complete any declaration. **Evidence:** interruption, actual time, affected workers, cause, required official action and authority evidence if provided. **Sources:** [RVA bad weather](https://www.rva.be/werkgevers/tijdelijke-werkloosheid/tijdelijke-werkloosheid---bouwsector---slecht-weer) and [eC3.2 construction](https://www.rva.be/index.php/burgers/tijdelijke-werkloosheid/aan-welke-regeling-bent-u-onderworpen-als-u-tijdelijk-werkloos-wordt-in-de-bouwsector). **Tests:** partial day, alternate site, overlapping work, no connectivity, official outage, employer/worker responsibility. **Status:** guided workflow pending specialist review.

## REG-1f24a830-60a9-4314-9290-4bfaa728e3d2

**Safety, qualifications and inspections**

**Scope:** basic safety training on temporary/mobile construction sites subject to qualifying equivalents/exemptions; VCA, machinery, height, asbestos, first aid and fitness requirements depend on activity/contract. Safety coordination, plans, toolbox meetings, incidents, equipment inspections and accident insurance need role-specific review. **Evidence:** minimum necessary certificate status, reference and expiry; no diagnosis or medical dossier. **Sources:** [FPS Employment temporary/mobile sites](https://employment.belgium.be/en/themes/international/posting/working-conditions-be-respected-case-posting-belgium/well-being-2?ItemID=600&LinkIdentifier=id); [SIOD construction checklist](https://www.siod.belgie.be/nl/flipbook-wrapper/bouwsector) (checklist is not exhaustive). **Tests:** exemption, expired evidence, role-scoped export, absence of consent to unnecessary data, incident restriction. Never block recording actual hours. **Status:** research and safety professional validation pending.

## REG-019a5498-2f02-43db-8529-6529811af2ee

**Structured invoicing, tax and payment**

**Scope:** structured electronic invoicing mandatory for most domestic Belgian VAT-liable B2B transactions since 1 January 2026; identify exceptions and B2G rules separately. PDF alone does not meet in-scope requirement. Checked on 30 November 2026 against the [federal e-invoicing page](https://efactuur.belgium.be/nl/article/voor-wie-wordt-e-facturatie-verplicht): the default is the Peppol network in Peppol BIS format, and another format needs mutual agreement and must respect EN 16931. In-scope businesses must also be able to receive structured invoices. Invoices to private customers are outside the obligation. Invoices to government are mandatory over Peppol for contracts published after 1 March 2024, from €3,000 excluding VAT as the general rule. Penalties and any tolerance period were not stated on that page. Research 6%/21% VAT conditions, reverse charge, mandatory statements, credits, price revisions and applicable late payment rules. **Evidence:** approved invoice/credit, EN16931/Peppol validation, provider receipt, delivery and payment reconciliation. **Source:** [Federal e-invoicing scope](https://efactuur.belgium.be/nl/article/voor-wie-wordt-e-facturatie-verplicht); [FPS Finance](https://finance.belgium.be/en). **Tests:** exempt/out-of-scope, mixed rate, reverse charge, rejection, duplicate delivery, partial payment. **Status:** provider, accountant review and sandbox pending.

## REG-600e2dda-9c52-4d23-9743-554e20fddcca

**Contracts, insurance and handover**

**Scope:** research Wet Breyne applicability, financial guarantees, milestones, provisional/final acceptance, ten-year liability insurance for qualifying residential works, professional liability and post-intervention dossier (PID). Do not assume every project requires each item. **Evidence:** signed revisions, defects, acceptance dates, insurance attestations and technical documents. **Sources:** [FPS Economy construction](https://economie.fgov.be/nl), [Flanders PID](https://www.vlaanderen.be/bouwen-wonen-en-energie/bouwen-en-verbouwen/postinterventiedossier-pid). **Tests:** qualifying/nonqualifying contract, revised milestones, staged handover, missing insurance, signature revision. **Status:** legal review pending.

## REG-21d350fa-36ce-433c-9ee8-9e67afa27362

**Regional permits, environment and utilities**

**Scope:** separate Flanders, Brussels and Wallonia; research permit conditions, occupation of public domain, utility plans (KLIP in Flanders, other regional systems), GIPOD, demolition/asbestos, waste tracking and EPB/PEB. **Sources:** [KLIP](https://klip.vlaanderen.be/public), [GIPOD](https://www.vlaanderen.be/gipod), [OVAM construction waste](https://ovam.vlaanderen.be/bouw-sloopopvolging), [Brussels Environment](https://environnement.brussels/), [Wallonia](https://www.wallonie.be/). **Evidence:** permit reference, applicability, deadline, utility plan revision and disposal/handover proof. **Tests:** each region, unknown location, excavation versus indoor work, expired plan. **Status:** discovery only; no assumed API or uniform rule.

**Progress:** 3 December 2026: BC16's first slice records, per site, the permits the company holds, with the issuing authority, reference, dates and conditions, a reminder before a permit ends and the plan's shifts after one ended ([ADR 0036](adr/0036-site-permits.md), accepted, built locally with synthetic data). It builds no rule: which works need a permit, by region or municipality, stays unknown, and a site with no permit recorded shows nothing.

## REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd

**Privacy and retention**

**Scope:** GDPR, employment privacy, purpose limitation, minimisation and lawful retention. Company establishes applicable basis, access and retention by record class, including litigation/inspection holds. Location remains user-initiated on-device suggestion for internal time; statutory channel data only where required. **Evidence:** policy/version, audit trail, rights requests and retention/hold approvals. **Sources:** [Belgian Data Protection Authority](https://www.dataprotectionauthority.be/), [Flie security](../SECURITY.md). **Tests:** scope, exported documents, erasure with mandatory retention, shared device logout and restore. **Status:** extend existing privacy inventory before new stores.

## REG-50f8ba6a-1828-4cd3-b829-393a2fc28e1d

**Customer signatures on completed work**

**Scope:** the evidential value of a customer's name and finger-drawn signature on a phone, bound to a digest of a completed work order ([ADR 0027](adr/0027-customer-signatures.md)). Research candidates, not validated: the eIDAS Regulation (EU) No 910/2014, under which a simple electronic signature is not denied legal effect or admissibility solely because it is electronic, and Belgian evidence law for private agreements; how such a confirmation relates to provisional or final acceptance of works ([REG-600e2dda-9c52-4d23-9743-554e20fddcca](#reg-600e2dda-9c52-4d23-9743-554e20fddcca)). **Status:** unknown. Flie records who signed, when and what was shown, and claims no legal effect; whether it serves as acceptance, proof of delivery or anything else is for the company and its adviser. **Evidence:** none recorded yet; record the instrument, its effective date and an adviser's reading before Flie describes any legal effect.

## REG-a369e077-a654-4e3f-b307-d2831aaaa87f

**Low-emission zones**

**Scope:** which vehicles may enter a city's low-emission zone on a day, by fuel, vehicle category and Euro standard, and the exemptions and day permits a city offers ([BC21](belgian-construction-plan.md#ticket-bc21)). Research candidates, not validated: the regional and municipal instruments that create the zones in Flanders, Brussels and Wallonia, each city's published criteria and the dates they tighten, and how a vehicle registered abroad is treated. **Status:** unknown. No instrument, criterion or effective date is recorded here, so Flie ships no zone rule; a company records the criteria it reads in a city's published source, with that source and the day it read it, and Flie checks planned vehicles against what the company recorded ([ADR 0035](adr/0035-low-emission-zones.md)). **Evidence:** none recorded yet; record each instrument, its effective dates and the official publication before any criteria ship with the release.
