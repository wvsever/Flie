# Open questions: analysis of 3 December 2026

[Back to the documentation index](README.md) · [Open question index](open-questions.md) · [Open question details](open-questions-details.md)

This page analyses the ten questions that were open in the [open question register](open-questions.md) on 3 December 2026. It closes none of them. It records what each one needs, what official sources say today, and a next step. Where a section gives a recommendation, it is a recommendation for the project owner and not a decision. On 3 December 2026 the project owner followed every recommendation on this page; each is recorded in the [decisions register](decisions.md) and noted under its question, and every question stays open until its own evidence is in.

It is a desk review, not legal advice. Nothing was sent to a simulation or production service of any authority, and no login was used.

## How to read the evidence

Every finding carries one of these labels.

| Label | Meaning |
|---|---|
| **Primary, read directly** | An official text or contract file downloaded on 3 December 2026 and read in full where quoted. Its SHA-256 is in the [source manifest](belgium-sources.md#sources-added-on-3-december-2026). |
| **Primary, read through a fetch tool** | The consolidated text on Justel. Justel still answers a plain download with a CAPTCHA page, which was not bypassed. A web fetch tool that returns a model's reading of the page did reach it. Such a reading can misquote, so a person must check the wording on Justel or in the Belgian Official Gazette before it is recorded as the instrument of a rule. |
| **Official guidance** | A page or document of the authority that explains the law (RSZ, FOD WASO). It is authoritative about the service and not the legal text itself. |
| **Provider documentation** | A sign-in provider's own documentation. |
| **Secondary** | A payroll office, law firm or news site. Never used as the basis of a rule. |
| **Unknown** | Not found, not reachable or not stated. |

## Summary

| Question | Assessment | Who can close it |
|---|---|---|
| [Belgian adapter onboarding](#belgian-adapter-onboarding) | Needs an official simulation run. The instrument behind 1 April 2027 is still unknown. | A registered company in RSZ simulation; a person reading the Gazette |
| [Shared-device pilot](#shared-device-pilot) | Needs pilot evidence. The royal decree on registration means is now read. | Field pilot lead, then the owner |
| [Catena legal transition and migration](#catena-legal-transition-and-migration) | Desk part largely answered by RSZ; needs simulation evidence. | A registered company in RSZ simulation |
| [Withholding and payroll rule qualification](#withholding-and-payroll-rule-qualification) | Withholding desk part largely answered by RSZ; payroll part not started. Needs an accountant or social secretariat, and simulation. | Accountant or social secretariat; a registered company |
| [Regional scope, permits and inspection evidence](#regional-scope-permits-and-inspection-evidence) | Needs specialists and an owner decision on scope. One Flemish rule is read from the decree. | Specialists per region; the owner |
| [Pilot demand and integration economics](#pilot-demand-and-integration-economics) | Needs pilot evidence. | Pilot companies; the owner |
| [Google and Microsoft demo registration](#google-and-microsoft-demo-registration-and-issuer-compatibility) | Nearly closable. Needs the operator's remaining staging evidence. | The operator of the hosted demo |
| [Email-code sign-in for customers in production](#email-code-sign-in-for-customers-in-production) | One part answered by the provider's documentation. Needs a staging run, a cost figure and an owner decision. | The operator; the owner |
| [The agency's company number on official registrations](#the-agencys-company-number-on-an-agency-workers-official-registrations) | Contract part answered. Needs a simulation run. | A registered company in RSZ simulation |
| [Agency workers in the payroll file](#agency-workers-in-the-payroll-file) | Needs a payroll office's answer and the owner's decision. | A payroll office or pilot company; the owner |

## Belgian adapter onboarding

Register entry: [Q-a3193671-d875-40d7-b64e-74d1e3040143](open-questions-details.md#q-a3193671-d875-40d7-b64e-74d1e3040143).

**What must be known.** For each adapter and activity: the credentials and mandates, the simulation identities that may be used, and the result of each operation in simulation. The legal start date of Check In and Out at Work (CIaO) for construction also sits here, because the policy resolver takes it as a configured value. RSZ decides the contracts and the simulation rules. The legislator or the King decides the start date. Only a registered employer can run the simulation.

**Evidence.**

- **The instrument behind 1 April 2027 is still unknown.**
  - Primary, read through a fetch tool: the [Programme Act of 30 May 2026](https://www.ejustice.just.fgov.be/eli/wet/2026/05/30/2026003986/justel), published in the Gazette on 1 June 2026, with an erratum of 19 June 2026. Article 129: "Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027." Article 131 has the same wording for the Social Criminal Code part.
  - Primary, read through a fetch tool: the consolidated [Welfare Act of 4 August 1996](https://www.ejustice.just.fgov.be/eli/wet/1996/08/04/1996012650/justel) marks the changes to articles 31ter, 31quater, 31quinquies, 31sexies and 31septies with "W 2026-05-30/01 … Inwerkingtreding : 01-01-2027".
  - Official guidance: the [RSZ notice of 30 July 2026](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/index.htm) says the duty "zal … pas in werking treden op 1 april 2027" and cites only the Programme Act. The page is byte-identical to the copy hashed on 30 November 2026.
  - Secondary: two payroll offices describe the move to 1 April 2027 as an announcement by RSZ and cite no other instrument.
  - Unknown: an act or decree that sets 1 April 2027. Two searches found none.
- **The CIaO contract is unchanged.** Primary, read directly: the [web service page](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/introduction/webservice.htm) still lists version 1.4.1, and the OpenAPI archive, the manual 1.4 and the cleaning questions and answers have the same SHA-256 as on 30 November 2026. No 2.0.0 contract is published.
- **Where the activity codes probably come from.** Primary, read directly: the manual 1.4 describes `activitySector` as "Activiteitssector in de Catena aangifte", and the Catena contract has `GET /refData/declarationActivitySectors`. Both need a token, so the codes stay unknown until simulation.
- **One token for simulation and production.** Primary, read directly: the CIaO manual and the Catena manual both say the token is obtained from production, also for simulation calls. Whether a company needs a separate registration for simulation is still not stated.
- **BillRetainment has its own gate.** Official guidance: access is requested from RSZ by e-mail, and the test scenario document says end-to-end tests in simulation must be validated before RSZ allows production use.
- **A suspension to be aware of.** Official guidance: an RSZ notice of 23 October 2026 suspends, for removal activities only, the chain declaration, attendance registration and withholding duties of the Act of 15 May 2024. It does not concern construction.

**Assessment.** Needs an official simulation run. The question's own criterion asks for permitted simulation identities and redacted operation results, which no public document gives.

**Next step.** A pilot company's access manager creates a REST channel and asks RSZ, through the contact link on the web service page, the questions listed in [Getting simulation access](belgium.md#getting-simulation-access-be3-checklist). Separately, a person searches the Belgian Official Gazette for an instrument that sets 1 April 2027. Until one is recorded, `CIAO_START_DATE` stays a configured value and the compliance engine keeps showing covered construction as unknown without it.

## Shared-device pilot

Register entry: [Q-601ecc56-8305-4b13-9de9-fe1332ca4bd8](open-questions-details.md#q-601ecc56-8305-4b13-9de9-fe1332ca4bd8).

**What must be known.** Which method a crew without personal phones handles best, including corrections made offline. This is pilot evidence. The legal side question, the royal decree's conditions for a registration means, matters only for official registration and is decided by the decree and by RSZ.

**Evidence.**

- Primary, read directly: the [Royal Decree of 11 February 2014](https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Regelgeving/KB_11_2_2014_2.pdf) implementing articles 31ter and following (Gazette of 21 February 2014), in the copy published by FOD WASO.
  - Article 2: the registration device sends the data online, and "wanneer het registratieapparaat gebruik maakt van mobiele telefonietechnieken, mogen het registratieapparaat en het registratiemiddel één geheel vormen". It communicates only through a channel secured by the identification and authentication procedures of RSZ.
  - Article 3 lists the registration means: the Belgian electronic identity card, the Belgian electronic residence card, "een ander middel vastgesteld door de Kruispuntbank van de sociale zekerheid", a Limosa L1 receipt, and another document issued by a social security institution or federal service and accepted by RSZ. The means "moeten de identificatie van hun houder verzekeren" and "moeten voldoende beveiligd zijn tegen vervalsing".
  - Article 6: RSZ keeps the data for seven years.
- Primary, read directly: the [Welfare Act as coordinated by FOD WASO](https://werk.belgie.be/sites/default/files/content/documents/Welzijn%20op%20het%20werk/Regelgeving/Wet_Welzijn.pdf), which runs to the Act of 16 March 2026 and so shows the text before the 2026 Programme Act takes effect. Article 31ter § 1 allows, next to the registration system, "een andere automatische registratiewijze" with equivalent guarantees.
- Official guidance: the CIaO web service page says workers register "met een badge, track and trace, of een andere toepassing" through the web service.
- Unknown: whether a company's own NFC or QR badge is a registration means under article 3, 3°, or part of the other registration method of article 31ter § 1; and whether the decree is amended for the 2027 regime. A search summary mentioned a draft decree submitted for advice; the FOD WASO page did not confirm it when read.

**Options.**

| Option | For | Against |
|---|---|---|
| Foreman entry only (C1) | No hardware, no enrolment, works today for internal hours | The foreman vouches for everyone; never an official registration |
| Shared device with a printed QR badge per worker | No hardware beyond the tablet's camera; works on every phone and tablet | A printed code is easy to copy or lend |
| Shared device with an NFC badge per worker | Fast tap; harder to copy casually | Needs badges and a device that reads NFC in the browser, which not every tablet or phone offers |
| Worker picks their name and types a short code | No badge to lose | Slow for a crew; codes get shared |

**Recommendation for the owner.** Run the pilot in two steps. First observe foreman entry for internal hours, which is already the pilot candidate. Then observe one shared device with printed QR badges, because it needs no purchase and tests the screen flow that NFC would reuse. Decide on NFC only after that. Make no statement that a Flie badge fulfils the official duty until RSZ has answered which means a company badge is under the decree.

**Assessment.** Needs pilot evidence. The decree is now read, so the legal sub-point is narrowed to one question for RSZ.

## Catena legal transition and migration

Register entry: [Q-4fa17022-846c-4112-9c54-d8dc17ac81d1](open-questions-details.md#q-4fa17022-846c-4112-9c54-d8dc17ac81d1).

**What must be known.** The binding instrument, the date, the thresholds, the identifiers, how subcontracting is expressed, simulation access, credentials and cost, and the mapping to CIaO, with source versions and simulation evidence. RSZ decides the service; the law decides the duty.

**Evidence.** All from RSZ, read directly on 3 December 2026.

| Point | Finding | Label and source |
|---|---|---|
| Instrument | RSZ: "Het gaat hier louter om een aanpassing van de onlinedienst. Aan de wettelijke voorwaarden verandert niets." The duty stays that of articles 30bis and 30ter of the Act of 27 June 1969. | Official guidance: [Catena page](https://www.socialsecurity.be/site_nl/employer/infos/catena.htm) |
| Date | Catena replaces the declaration of works service from 1 April 2027. Production deployment 1 April 2027; simulation since 8 September 2026. | Official guidance: Catena page, [web service page](https://www.socialsecurity.be/site_nl/employer/applics/ddt/introduction/webservice.htm) |
| Scope | Works in immovable property, delivery of ready-mixed concrete and security services move to Catena. The old service stays for certain meat-sector activities. | Official guidance: Catena page |
| Thresholds | Unchanged by the transition. Today: each contract from €5,000 excluding VAT with at least one subcontractor, or from €30,000 with or without one; RSZ's own table shows €3,000 with two subcontractors as to be declared. The exemption applies "vanaf 1 januari 2014". | Official guidance: [About the declaration](https://www.socialsecurity.be/site_nl/employer/applics/ddt/general/declaration_bis.htm), [RSZ notice to contractors](https://www.socialsecurity.be/site_nl/employer/applics/ddt/documents/pdf/Bericht_aan_de_aannemers_en_opdrachtgevers_N.pdf?v=6) |
| When | Before the works start; at least 15 calendar days before for a temporary or mobile site or asbestos removal. | Official guidance: About the declaration |
| Sanction | A contractor who does not declare owes RSZ 5% of the undeclared works excluding VAT. | Official guidance: RSZ notice to contractors |
| Migration | All declarations whose end date is less than ten years ago are migrated, active or not, with no action by the company. | Official guidance: Catena page |
| Access | Existing secured access for the declaration of works is valid for Catena. | Official guidance: Catena page |
| Who may write | Only the declaring contractor creates and changes chain declarations. Other companies in the chain read the declarations they appear in, at their own level and below. | Official guidance: Catena page |
| New fields | A subcontractor's estimated start date becomes mandatory. A contract can have several workplaces. On adding a subcontractor the service shows whether it is subject to withholding, bankrupt or dissolved. | Official guidance: Catena page |
| Contract | REST `enterpriseWorkContractChain` v1, OpenAPI `info.version` 1.2.0, manual 1.1 of 27 August 2026. Resources: declarations, contracts, subcontracting relationships, remarks and reference data. Scope `scope:rsz-onss:management:catena:enterprise`. | Primary, read directly: OpenAPI archive and manual |
| Identifiers | Declaration reference: 13 characters, digits or letters without I and O (`^[A-HJ-NP-Z0-9]{13}$`). Contract reference: the declaration reference, a slash and an index. | Primary, read directly: OpenAPI |
| Mapping to CIaO | CIaO's `contractualRelationshipReference` has the same 13-character pattern, and the CIaO manual 1.4 calls it "De referte aangifte (Catena)". CIaO remarks `CAW_10`, `CAW_11`, `CAW_12` and `CAW_17` are about the declaration and contract in Catena. | Primary, read directly: both contracts and the CIaO manual |
| Simulation | Simulation endpoint published; the token comes from production. | Primary, read directly: Catena manual |
| Availability | Target of 99% on weekdays from 07:00 to 19:00, 97.5% outside. | Primary, read directly: Catena manual |
| Vendors | RSZ certifies no vendor solution and using one removes no liability. | Official guidance: web service page |

**Still unknown.**

- The text of article 30bis § 7 and of the decree that sets the thresholds. Justel could not be downloaded, and the fetch tool did not reach the 1969 Act. Read later that day from copies the project owner saved: see [legal sources](legal-sources.md#the-declaration-threshold).
- Whether a migrated declaration keeps its number.
- Any fee, rate limit or mandate beyond the company's own REST channel.
- Every operation's result in simulation, which the question requires.
- The remark codes and reference data, which need a token.

**Assessment.** The desk part is largely answered. The question asks for simulation evidence and says no production activation before resolution, so it stays open.

**Next step.** In BE3, with a registered company: create a declaration with one contract and one subcontractor in simulation, amend it, add a second subcontractor, read the remarks, and try a write as a non-declaring company. Record each redacted result. A person reads article 30bis on Justel and records the instrument and date in the [regulatory register](regulations-details.md#reg-8bdcdf61-234c-4ec6-9741-8523cefe7819); this was done later that day. The declaration-of-works rule stays unknown in the compliance engine until a validated version is accepted and built ([ADR 0042](adr/0042-declaration-of-works-rule.md), proposed).

## Withholding and payroll rule qualification

Register entry: [Q-2ffb14ef-fc73-495c-8462-aa9e766ff9c2](open-questions-details.md#q-2ffb14ef-fc73-495c-8462-aa9e766ff9c2).

**What must be known.** For withholding: the rates, how they combine and in what order, the attestations, partial payments and joint liability. For payroll: the dates of the sector agreements, the mobility rates, what applies outside joint committee 124, tax and rounding, and export examples a payroll office approves. The law and RSZ decide the first group. Binding sector agreements and a social secretariat decide the second.

**Evidence on withholding.** From RSZ, read directly on 3 December 2026.

| Point | Finding | Label and source |
|---|---|---|
| Rates | Fiscal part 15%. Social part 35% for RSZ or the sector fund, 15% for RSVZ, 50% when both apply. | Official guidance: [RSZ questions and answers](https://www.socialsecurity.be/site_nl/employer/applics/30bis/general/invoice.htm); primary: OpenAPI enumerations `[0, 15]` and `[0, 15, 35, 50]` |
| Combined cap | Withholding on one invoice, excluding VAT, is limited to 50% for both parts together. When the cap would be exceeded the service hides the 15% RSVZ part ("neutralisatie"); the debt stays due and reappears when the cap allows. | Official guidance: RSZ questions and answers, RSZ notice to contractors |
| Worked case | In RSZ's simulation scenarios, a company with RSZ, RSVZ and fiscal obligations returns fiscal 15 and social 35; with RSZ and RSVZ only, social 50. | Primary, read directly: test scenarios v2.1 of 13 March 2026 |
| When to check | At the signing of the contract and before each payment of an invoice. | Official guidance: RSZ questions and answers |
| Validity | Published monthly on the Friday after the last Thursday. "No obligation" and "not in scope" are valid until the next publication. "Obligation" can change at any time. | Official guidance: RSZ notice to contractors |
| Proof | For the social part the database has evidential value and the consultation reference can be used. For the fiscal part an attestation from FOD Financiën is needed. | Official guidance: RSZ questions and answers |
| Limiting attestation | Where the invoice is €7,143 or more, the (sub)contractor can get an attestation that limits the social withholding to the actual debt. It is valid for 20 days. The RSVZ rules provide no limitation. The fiscal attestation is also valid for 20 days. | Official guidance: RSZ notice to contractors, citing articles 30bis and 30ter § 4 |
| Payment | At once, at the same time as the invoice is paid, with the structured message of the preparation. One message per preparation. | Official guidance: RSZ questions and answers |
| Who is outside | A principal who is a natural person acting only for private purposes. | Official guidance: RSZ questions and answers |
| Risk | An administrative fine and joint liability for the co-contractor's social and fiscal debts. | Official guidance: RSZ questions and answers |
| RSVZ scope | Only for works in immovable property. | Official guidance: RSZ questions and answers |
| Contract | BillRetainment REST v2.1: `retainmentObligations/search` for 1 to 200 companies and `paymentPreparations` for the social part. Results `noObligation`, `obligation`, `notInDomain`. | Primary, read directly: OpenAPI and [web service page](https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm) |
| Use limits | Consultation is limited to the legal purpose; use for financial purposes, prospecting or exploitation is excluded. | Official guidance: RSZ questions and answers |

**Still unknown.**

- The statute's own wording of article 30bis §§ 3 and 4 and of articles 400 to 408 of the Income Tax Code 1992, including the caps on joint liability. Not read in this analysis; article 30bis §§ 3 to 5 were read later that day ([legal sources](legal-sources.md#article-30bis-of-the-act-of-27-june-1969)), articles 400 to 408 still not.
- FOD Financiën's own pages, which answered with a CAPTCHA.
- Partial payments, credit notes and advances. The sources read do not address them.
- Everything on payroll: no binding sector agreement, rate table or approved export example was retrieved. The register's only source for mobility is secondary.

**Assessment.** The withholding desk part is largely answered by the authority's guidance and contract. The question's criterion asks for validation with an accountant or social secretariat and for approved examples, so it stays open. Payroll is not started.

**Next step.** Recommendation for the owner: treat withholding and payroll as two pieces of work, because their evidence comes from different people. For withholding, BC3's first slice can record a person's manual check from the official site without any rule, and an accountant reviews the table above before any percentage is shown as a rule. For payroll, ask a pilot company's social secretariat for the binding agreement texts and one approved export sample.

## Regional scope, permits and inspection evidence

Register entry: [Q-2e38058d-46b4-4c66-8a65-cbe618dfcb2d](open-questions-details.md#q-2e38058d-46b4-4c66-8a65-cbe618dfcb2d).

**What must be known.** Per region: each obligation, who carries it, who may see the evidence, how long it may be kept and what is excluded. The regional legislators decide. The question's own criterion asks for validation by specialists.

**Evidence.** Flanders only, from the Vlaamse Codex open data service, read directly on 3 December 2026; the service reported its texts as updated to 2 December 2026.

| Instrument | Gazette | Finding |
|---|---|---|
| Decree of 14 March 2008 on underground cables and pipes (KLIP decree) | 6 May 2008, p. 23945 | Chapters IV and V in force on 1 September 2009, the others on 1 June 2009. Article 8, version in force from 1 January 2016: "Elke persoon die op het grondgebied van het Vlaamse Gewest grondwerken zal uitvoeren, is verplicht om ten vroegste veertig werkdagen op voorhand via het KLIP een planaanvraag in te dienen." The duty does not apply in case of force majeure, to ground works done by hand, or on the person's own ground when nothing changed since the previous request. Article 5, version from 1 January 2024: a fee of €10 per plan request. Article 17, version from 8 September 2026: failing to request, or requesting late, is punishable. |
| Decree of 4 April 2014 on occupation of the public domain (GIPOD decree) | 7 July 2014, p. 51733 | Identified only; articles not read. |
| Decree of 25 April 2014 on the environmental permit | 23 October 2014, p. 82085 | Identified only; articles not read. |
| Decree of 23 December 2011 on materials and waste, and its regulation of 17 February 2012 (VLAREMA) | 28 February 2012, p. 12943; 23 May 2012, p. 29590 | Identified only; articles not read. |

**Still unknown.** Every Brussels and Walloon instrument; municipal permits; asbestos, demolition tracking and energy performance rules; inspection roles and lawful retention. The pages tried for Brussels and Wallonia returned errors or were not read in the time available.

**Assessment.** Needs specialists, and first an owner decision on how far Flie goes. One rule is now read from its decree, which shows the register can be filled region by region from official texts.

**Options and recommendation for the owner.**

- **Records only.** Keep BC9 and BC16 as records the company fills in, with no rule from Flie. This is how low-emission zones and safety qualifications already work. It needs no further legal work.
- **A few validated rules.** Add single, narrow rules only where the decree is read and a specialist agrees. The KLIP plan request for mechanical ground works in Flanders is the first candidate.
- **Full regional coverage.** Not recommended now: three legal systems plus municipal rules, with no pilot demand measured.

The recommendation is the first option now, and the second only after a pilot company asks for it and a specialist validates the rule. No medical or identity documents are needed for either.

## Pilot demand and integration economics

Register entry: [Q-1e2239fa-9b6d-4828-ac8c-46e2c6a8b879](open-questions-details.md#q-1e2239fa-9b6d-4828-ac8c-46e2c6a8b879).

**What must be known.** Anonymised feedback from companies in the field, measured effort, and a comparison of third-party fees, onboarding, authentication and support. Only pilot companies can give the first two.

**Evidence on fees and onboarding, from this review.**

- Official guidance: RSZ's CIaO, Catena and BillRetainment web services state no fee. Each needs the company's own registration, access manager and REST channel. BillRetainment also needs a request by e-mail and validated simulation tests.
- Primary, read directly: a KLIP plan request costs €10 (KLIP decree, article 5).
- Provider documentation: Auth0's built-in email sender is not for production, so email-code sign-in needs a mail service the company pays for or already has.
- Unknown: a Peppol access point's price, a payroll office's import fee and the effort per integration.

**Recommendation for the owner.** Recruit two or three pilot companies of different size before more Belgian tickets are built. Measure the indicators the [construction plan](belgian-construction-plan.md#implementation-gates) already lists, and ask each company which three tickets would save it the most office time. Order the remaining tickets by that answer and by whether an official link already covers the need at no cost.

**Assessment.** Needs pilot evidence. Nothing in public sources can close it.

**Owner decision.** 3 December 2026: the owner chose to keep building the Belgian tickets while pilot feedback is gathered, and did not follow this recommendation.

## Google and Microsoft demo registration and issuer compatibility

Register entry: [Q-25cbe11b-9196-4fe0-9682-7219160e7f52](open-questions-details.md#q-25cbe11b-9196-4fe0-9682-7219160e7f52).

**What must be known.** Whether both providers accept the demo's callback without paid services, and whether the adapter validates Microsoft personal and work or school accounts safely. The providers' documentation and a real staging run decide.

**Evidence.**

- In the repository: [EV-c6322b48-19aa-4e89-ad15-395f5e37f8f7](test-and-release-evidence-details.md#ev-c6322b48-19aa-4e89-ad15-395f5e37f8f7) records sign-in on the hosted demo with Google, a personal Microsoft account and a code by email on 2 December 2026. A work or school account was not tried.
- Provider documentation, read through a fetch tool: [Microsoft's token validation guidance](https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens) (page updated 17 July 2026). The tenant-independent metadata returns the issuer `https://login.microsoftonline.com/{tenantid}/v2.0`; an application replaces `{tenantid}` with the token's `tid`, checks that `tid` is a GUID and that the issuer matches exactly, and uses `tid` as part of the key for the person's data. Personal accounts use the tenant `9188040d-6c67-4c5b-b112-36a304b66dad`. This is the validation Flie's `tenantIssuer` setting implements.
- Provider documentation, read through a fetch tool: [Google's audience guidance](https://support.google.com/cloud/answer/15549945). An external app in testing is limited to 100 listed test users. An app that asks only for name, email address and profile is treated more lightly: no warning screen and no seven-day expiry. The part on authorised domains was not in the text returned, so whether a `workers.dev` host needs domain verification is still unknown from documentation; the demo's Google sign-in did work on 2 December 2026.

**Still to show.** A work or school Microsoft sign-in, where a tenant's administrator may block users from consenting to outside applications; the rejection tests in staging; free-tier eligibility as registered; the minimal privacy notice and the audit retention.

**Assessment.** Nearly closable. It needs the operator's remaining staging evidence, not new research.

**Recommendation for the owner.** Ask the operator to try one work or school account and one refused case, record them in the evidence entry, confirm the privacy notice and retention, and then close the question. If no work or school account is available, close it with that limit stated and the sign-in page wording adjusted, which is the owner's choice.

## Email-code sign-in for customers in production

Register entry: [Q-23f01140-0b5c-4d64-a89f-2533f2a81ee1](open-questions-details.md#q-23f01140-0b5c-4d64-a89f-2533f2a81ee1).

**What must be known.** Whether a company's provider can send sign-in codes to its customers in production within a free tier, with what limits, deliverability and cost, and whether it restricts sign-up by outsiders. The provider's terms and a staging run decide; the owner decides what Flie recommends.

**Evidence.** Provider documentation, read through a fetch tool: [Auth0's page on its test email provider](https://auth0.com/docs/customize/email/configure-test-smtp-email-servers) says the built-in provider "does not support production use", allows 10 emails per minute "regardless of email type" and no custom templates, and that an external SMTP provider is needed for production. The page does not mention passwordless codes specifically. Auth0's current free-plan limits and prices were not read.

**Options.**

| Option | For | Against |
|---|---|---|
| Auth0 with the company's own mail service | The flow is already proven on the demo; Flie stores no credential | A second service to set up and possibly pay for; deliverability is the company's task |
| Another OIDC provider with email codes | Provider-neutral design allows it | Not tested; each provider has its own limits |
| No email code: customers use Google or Microsoft, others get the read-only link | Nothing to operate or pay; both already exist in BC18 | A customer without such an account cannot approve anything, only read |

**Recommendation for the owner.** Document the third option as the default for a company's first release of customer access, and the first option as an optional recipe once one staging run has sent a code to a synthetic address and the cost at an expected number of customers is written down. This keeps the default at no cost and keeps email codes available to a company that wants approvals from every customer.

**Assessment.** One part is answered: with Auth0 a company needs its own mail service for production. The staging run and the cost are missing, and the choice is the owner's.

## The agency's company number on an agency worker's official registrations

Register entry: [Q-98da0e39-f7df-4816-8979-129e392d5f4f](open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f).

**What must be known.** Whether CIaO and Checkinatwork accept the agency's company number for a worker at the user company's site with no field naming the user company, and what changes when the worker is also posted from abroad. The contracts answer the first half; only a simulation run answers the rest.

**Evidence.**

- **The law puts the duty on the user and does not speak of numbers.** Primary, read directly (FOD WASO coordination, the text before the 2026 Programme Act takes effect):
  - Article 31octies: "De verplichtingen in verband met de aanwezigheidsregistratie, die met toepassing van deze afdeling berusten bij de werkgever zijn, overeenkomstig artikel 19 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laste van de gebruiker."
  - Article 31ter § 2, 4°: the system records "de identificatiegegevens van de werkgever, wanneer de natuurlijke persoon een werknemer is".
  - Primary, read through a fetch tool: the Justel consolidation shows the same article 31octies and no mention of agency workers elsewhere in the section. The 2026 Programme Act adds to article 31ter § 2 the company number of a self-employed person, the time of each arrival and departure, and the identification number of the notification of works.
- **RSZ says the agency's number, for cleaning.** Official guidance: [CIaO questions and answers of 15 October 2025](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/documents/pdf/faq_ciao_nl.pdf), question 26: agency workers "gebruiken het ondernemingsnummer van het uitzendkantoor waarvoor ze werken", while the user company organises the means and follows up the registrations. Questions 25 and 45 put the means and the follow-up with the user. The document covers cleaning; no construction edition exists yet.
- **RSZ says the agency is a subcontractor in the declaration, for Checkinatwork.** Official guidance: the [Checkinatwork "for whom" page](https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/general/who.htm) and the [Checkinatwork questions and answers](https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/documents/pdf/vragen_aanwezigheidsregistratie_NL.pdf) (last changed 18 April 2025): "Voor de melding van werken 30bis is het uitzendbureau onderaannemer van de onderneming die van de interimwerknemers gebruik maakt", the user company declares the presence, and the link between worker, agency and user "wordt vastgesteld op basis van de Dimonagegevens van de werknemer".
- **The contracts have no user-company field.** Primary, read directly: in CIaO OpenAPI 1.4.1 the `Employer` object holds exactly one of `enterpriseNumber` or `foreignVatNumber`, and nothing else names a company. The Checkinatwork schema, as read under BE1 on 30 November 2026, has the worker's number with a company number, or a Limosa number.
- **Two remarks could hit an agency worker.** Primary, read directly: CIaO manual 1.4 lists `CAW_1` "Er bestaat geen relatie tussen de werknemer en de onderneming" and `CAW_12` "De onderneming heeft geen contract in Catena", and explains the latter as a worker of a company not declared in Catena having worked on the declaration.

**What this means.** The contract half of the question is answered: the services take one employer number and no user company, and RSZ's guidance says that number is the agency's. The open half is now sharper. A registration under the agency's number may be validated with remarks unless the agency appears as a subcontractor in the declaration of works and the worker's Dimona links worker, agency and user. A registration stored with remarks is still stored, so Flie must show such an outcome as received with remarks and never as refused or as clean.

**Still unknown.** The behaviour in simulation; whether construction guidance for 2027 repeats question 26; and the posted agency worker, where the contract offers `foreignVatNumber` and the remarks mention Limosa.

**Assessment.** Needs a simulation run, as the question's criterion says.

**Next step.** In BE3, register a synthetic agency worker under a synthetic agency number twice: once with the agency declared as a subcontractor of the user company in the declaration, once without. Record the validity and remarks of both. Recommendation for the owner: until then, have the project chain page (BC2) and the agency invoices page tell the administrator, in words and with the RSZ source, that RSZ treats the agency as a subcontractor for the declaration of works. That is guidance text, not a rule.

## Agency workers in the payroll file

Register entry: [Q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d](open-questions-details.md#q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d).

**What must be known.** Whether a payroll office wants agency workers' hours in the file it imports, and what the owner decides. This is a product decision informed by a payroll office or pilot company.

**Context.** An agency worker's employer is the agency, which pays them and invoices the user company ([ADR 0038](adr/0038-agency-workers.md)). Article 31octies of the Welfare Act, quoted above, treats the agency as the employer and the builder as the user. No source read in this review says what payroll offices expect in an import.

**Options.**

| Option | For | Against |
|---|---|---|
| Leave them in, as today | No change; one file holds every approved week | A payroll office could pay or declare a person the company does not employ |
| Leave them out of the file | The file holds only the company's own employees, which is what a payroll run is for | Their hours are then only on the agency invoices page; a company that wants one total must add them up |
| Leave them out and show them on the payroll week as not in the file | Same safety, and the office sees who was left out and why | A little more screen work |
| Mark them with a column | Flexible | Relies on every payroll office reading the column; a wrong import is silent |
| A company setting | Each company chooses | One more setting to explain and test, before anyone asked for it |

**Recommendation for the owner.** The third option: leave workers whose engagement that week is with a temporary work agency out of the payroll file, and list them on the payroll week with the words that they are paid by the agency. It fails safe, since an omitted line is noticed and asked about while an extra line can be paid by mistake. Their hours stay available for the agency invoice comparison. Confirm with one payroll office or pilot company before release, as the question's criterion asks, and record the decision in the decisions register.

**Assessment.** Needs a payroll office's or pilot company's answer and the owner's decision. Not closable by research.

## Sources reached and not reached

Reached and read directly on 3 December 2026: the socialsecurity.be pages and documents for Catena, the declaration of works, withholding and BillRetainment, CIaO and Checkinatwork; FOD WASO's coordinated Welfare Act and the Royal Decree of 11 February 2014; the Vlaamse Codex open data service. Their addresses and hashes are in the [source manifest](belgium-sources.md#sources-added-on-3-december-2026).

Reached only through a fetch tool: the Justel pages of the Programme Act of 30 May 2026 and the Welfare Act; Microsoft's, Google's and Auth0's documentation pages.

Not reached:

- Justel and the Gazette by plain download: CAPTCHA page, not bypassed.
- The Act of 27 June 1969 on Justel: the fetch tool got an error on the two addresses tried, and the right address was not found. The project owner saved it in a browser later that day ([legal sources](legal-sources.md#copies-taken-on-3-december-2026)).
- FOD Financiën's withholding pages: CAPTCHA page.
- Brussels and Walloon legislation: the addresses tried returned errors, and no further search was made.
- Any page behind a login, any simulation service and any reference data that needs a token.
