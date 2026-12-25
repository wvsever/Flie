# Questions for RSZ

Status, 3 December 2026, with questions 15 to 18 added on 5 December 2026 and 19 to 21 on 8 December 2026: none of these questions has been sent. Each one comes from an [open question](open-questions.md) that stays open until RSZ answers it or a simulation run shows the answer. Flie builds no rule on any of them in the meantime and shows what depends on them as unknown.

## How to ask

- **Who asks.** A registered company's access manager, through the contact link on the [CIaO web service page](https://www.socialsecurity.be/site_nl/employer/applics/check-in-and-out-at-work/index.htm) or the [Catena web service page](https://www.socialsecurity.be/site_nl/employer/applics/ddt/introduction/webservice.htm). The simulation questions (1 to 4) can only be answered for a registered company. The project maintainer may ask the general ones (5 to 18), with no company or person named; question 18 goes to RSVZ.
- **What to send.** One question per message, with the source the question rests on, so the answer can be recorded against it. Never send real workers' data, national numbers or a company's credentials.
- **Recording the answer.** Add the date asked, the date answered and the answer to the row, link the answer's document in the [source manifest](belgium-sources.md), and add a progress note to the open question. An answer by e-mail is official guidance, not the law. Close the open question only when its own evidence criterion is met.

## Simulation access and onboarding

Serves [Q-a3193671-d875-40d7-b64e-74d1e3040143](open-questions-details.md#q-a3193671-d875-40d7-b64e-74d1e3040143) (Belgian adapter onboarding) and the [BE3 checklist](belgium.md#getting-simulation-access-be3-checklist).

| # | Question | What is known today | Asked | Answer |
|---|---|---|---|---|
| 1 | Do the production Chaman account, REST channel and certificate work against simulation (`services-sim.socialsecurity.be`), or does simulation need its own registration? | The token endpoint is production's, also for simulation (CIaO manual 1.4, p. 7). | — | — |
| 2 | Which test persons (national numbers) and test declarations of works may be used in simulation for CIaO and Catena? | Not published. The "Simulaties" page covers declarations of social risks only. | — | — |
| 3 | What are the exact names of the Check In And Out @ Work, Catena and BillRetainment permissions in Chaman? | Not published. BillRetainment access is also requested by e-mail, and RSZ validates end-to-end tests in simulation before production use. | — | — |
| 4 | Can the activity sector codes (`activitySector`, "Activiteitssector in de Catena aangifte") and Catena's reference data be read before a token is issued? | Catena has `GET /refData/declarationActivitySectors`, behind a token. | — | — |

## The start date of Check In and Out at Work

Serves [Q-a3193671-d875-40d7-b64e-74d1e3040143](open-questions-details.md#q-a3193671-d875-40d7-b64e-74d1e3040143).

| # | Question | What is known today | Asked | Answer |
|---|---|---|---|---|
| 5 | The royal decree of 16 September 2026 brings the new registration duty into force on 1 January 2027, but RSZ announces CIaO for construction from 1 April 2027. Between 1 January and 31 March 2027, must a construction company keep registering through Checkinatwork, register each arrival and departure some other way, or does a tolerance apply? | Article 8 of the decree (Gazette of 25 September 2026, p. 51472), read directly: "Treden in werking op 1 januari 2027: 1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 2° dit besluit" ([sources](belgium-sources.md#sources-added-on-3-december-2026)). Only the RSZ notice of 30 July 2026 names 1 April 2027, and it cites no instrument. Flie keeps the date a configured value chosen by the company. On 5 December 2026 the whole table of contents of that Gazette was read: no other act concerns attendance registration, and no text read names 1 April 2027. Flie claims no tolerance until RSZ answers. | — | — |

## Registration means on a shared device

Serves [Q-601ecc56-8305-4b13-9de9-fe1332ca4bd8](open-questions-details.md#q-601ecc56-8305-4b13-9de9-fe1332ca4bd8) (shared-device pilot).

| # | Question | What is known today | Asked | Answer |
|---|---|---|---|---|
| 6 | Is a company's own NFC or QR badge a registration means under article 3, 3° of the Royal Decree of 11 February 2014, or part of the "other automatic registration method" of article 31ter § 1 of the Welfare Act? If so, what must it meet to be "secured against forgery"? | Article 3 lists the eID, the electronic residence card, a means set by the Crossroads Bank, a Limosa L1 receipt, and a document accepted by RSZ ([analysis](open-questions-analysis-2026-12-03.md#shared-device-pilot)). | — | — |
| 7 | Will the Royal Decree of 11 February 2014 be amended for the 2027 regime, and when? | **Answered without asking, 3 December 2026:** the royal decree of 16 September 2026 (Gazette of 25 September 2026) amends it from 1 January 2027. It removes anticipatory registration and makes the registration time RSZ's receipt timestamp, and leaves article 3, the list of registration means, unchanged ([sources](belgium-sources.md#sources-added-on-3-december-2026)). Do not send. | — | Not sent; answered by the Gazette |

## Temporary agency workers

Serves [Q-98da0e39-f7df-4816-8979-129e392d5f4f](open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f) (the agency's company number on official registrations).

| # | Question | What is known today | Asked | Answer |
|---|---|---|---|---|
| 8 | In construction, does a temporary agency worker register under the agency's company number, as CIaO question 26 says for cleaning? | Article 31octies puts the employer's registration duties on the user company and does not say which number is used. The CIaO `Employer` object takes one number and has no field for the user company. *Added 6 December 2026:* the texts point two ways. Art. 31ter, § 2, 4°, asks for "de identificatiegegevens van de werkgever", the agency under the Act of 24 July 1987; the royal decree of 11 February 2014, art. 7, 2°, asks for "het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht", which read literally could be the user ([reading](open-questions-analysis-2026-12-06.md#the-agencys-number-on-official-registrations)). | — | — |
| 9 | Must the agency be declared in Catena as a subcontractor of the user company, so that a registration under its number gets no remark such as `CAW_1` (no relation between worker and company) or `CAW_12` (company has no contract in Catena)? | RSZ's [Checkinatwork guidance](https://www.socialsecurity.be/site_nl/employer/applics/checkinatwork/general/who.htm) treats the agency as a subcontractor of the user company and takes the link from Dimona. | — | — |
| 10 | For an agency worker posted from abroad, is the registration made under the foreign agency's VAT number (`foreignVatNumber`), and how is the Limosa declaration linked? | The contract offers `foreignVatNumber`; the remarks mention Limosa. | — | — |

## Catena

Serves [Q-4fa17022-846c-4112-9c54-d8dc17ac81d1](open-questions-details.md#q-4fa17022-846c-4112-9c54-d8dc17ac81d1) (Catena transition and migration).

| # | Question | What is known today | Asked | Answer |
|---|---|---|---|---|
| 11 | Does a declaration migrated from the declaration of works keep its number in Catena? *Added 6 December 2026:* and how does migrating declarations that ended up to ten years ago fit the three-year limit of art. 30bis, § 7/1? | Declarations that ended less than ten years ago migrate automatically ([Catena page](https://www.socialsecurity.be/site_nl/employer/infos/catena.htm)). *Added 6 December 2026:* from 1 January 2027 at the latest, art. 30bis, § 7/1 (inserted by art. 203 of the Act of 15 May 2024, in force under art. 204) keeps declaration data "gedurende ten hoogste drie jaar" after the works end, after court proceedings or after recovery ([reading](open-questions-analysis-2026-12-06.md#catena-transition-and-migration)). | — | — |
| 12 | Are there fees, rate limits or mandates for Catena and BillRetainment beyond the company's own REST channel, and does a company need a mandate to let software act for it? | The web service pages state no fee. RSZ certifies no vendor solution. | — | — |
| 24 | A contract's id in Catena contains a `/`. Must a caller write it as `%2F` in the address of an operation on that contract, and does the gateway accept that? *Added 24 December 2026.* | The OpenAPI file has the id as a part of the address and gives an example with `/`. Flie writes `%2F` ([ADR 0187](adr/0187-declaring-subcontractors-in-catena.md)); a [simulation run](catena-qualification.md) would show it too. | — | — |
| 25 | Is a self-employed subcontractor with a company number declared as an organisation with that number, or as a person? *Added 24 December 2026.* | The contract offers both forms and does not say. Flie sends the organisation form with the number. | — | — |
| 26 | After a declaration without an answer, how long can it take before a search shows it? *Added 24 December 2026.* | The contract has no field for the sender's own reference, so a repeat cannot be recognised. Flie lets a person say "not there" only after ten minutes, its own choice. | — | — |

## Withholding on invoices

Serves [Q-2ffb14ef-fc73-495c-8462-aa9e766ff9c2](open-questions-details.md#q-2ffb14ef-fc73-495c-8462-aa9e766ff9c2) (withholding and payroll rule qualification). The fiscal part belongs to FOD Financiën and is not asked here.

| # | Question | What is known today | Asked | Answer |
|---|---|---|---|---|
| 13 | How does the withholding apply to an advance paid before an invoice, and to a credit note on the same contract? | Article 30bis § 4, read directly, applies the 35% to each payment of "een deel of het geheel van de prijs" to a counterparty with debts at the moment of payment, so a partial payment is covered ([sources](belgium-sources.md#sources-added-on-3-december-2026)). Advances and credit notes are not addressed ([analysis](open-questions-analysis-2026-12-03.md#withholding-and-payroll-rule-qualification)). *Added 6 December 2026:* to which account the self-employed (RSVZ) part is paid is also unclear: art. 53bis/2 of the royal decree of 19 December 1967 has it paid "uitsluitend door overschrijving op de bankrekening van het Rijksinstituut", while RSZ's FAQ sends all social parts to RSZ's account; ask RSVZ the same ([reading](open-questions-analysis-2026-12-06.md#withholding-and-payroll-rule-qualification)). | — | — |
| 17 | From 1 January 2027, art. 12, § 4 of the Act of 27 June 1969 lets a party consult the debt database only about a company it has or considers a contract with, and each consultation must be justifiable. What should the consulting company keep to justify a consultation, and for how long? | RSZ keeps the login data for five years (art. 12, § 4, future law); art. 42 gives RSZ's own limitation, not the company's retention ([legal sources](legal-sources.md#joint-liability-up-the-chain-act-of-27-june-1969)). Serves [Q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b](open-questions-details.md#q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b). | — | — |
| 18 | **For RSVZ, not RSZ.** Which text sets the start of the self-employed withholding on 30 October 2026 and its introduction in phases? | Only RSVZ's own page states that date; art. 15/1 of royal decree no. 38 is in force from 1 July 2024 and no royal decree setting 30 October 2026 was found ([legal sources](legal-sources.md#rsvz-withholding-art-151-of-royal-decree-no-38)). The date may be operational (the monthly database update after the notice period); ask whether a decision set it. Ask through RSVZ's contact page. | — | — |
| 19 | **For RSVZ, not RSZ.** Do social-security debts under court dispute count for the self-employed withholding of art. 15/1 of royal decree no. 38? | Art. 15/1, § 1, 5° has no such exception. RSVZ's own press release of 28 September 2026 says they do not count; RSVZ's archived web page does not mention them ([Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d](open-questions-details.md#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d), row 5). Added 8 December 2026, corrected after the Fable review. | — | — |
| 23 | **For RSVZ, not RSZ.** Art. 53bis/2 of the royal decree of 17 July 2024 says the RSVZ withholding is paid only by transfer to RSVZ's bank account, while RSZ's withholding FAQ sends the whole social part to RSZ's account "Retenue Sociale Inhoudingen". To which account must a client or contractor pay the RSVZ 15%? | Law and RSZ guidance differ ([Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d](open-questions-details.md#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d), conflict 24). Added 8 December 2026. | — | — |

## Declaration of works

Serves [Q-411eada9-d388-4d58-9c13-15f98b6c0d40](open-questions-details.md#q-411eada9-d388-4d58-9c13-15f98b6c0d40) (what "one single subcontractor" counts).

| # | Question | What is known today | Asked | Answer |
|---|---|---|---|---|
| 14 | For the exemption of art. 31 of the royal decree of 27 December 2007 below €5,000 with "één enkel onderaannemer": when the contractor's only subcontractor hires a subcontractor of its own, does the exemption still apply? | Art. 31 as amended by the royal decree of 21 December 2013 from 1 January 2014; art. 30bis, § 9, allows no exemption with more subcontractors ([legal sources](legal-sources.md#the-declaration-threshold)). | — | — |

## Cleaning

Serves [Q-89d39355-56ff-4e16-8cec-2414df53de89](open-questions-details.md#q-89d39355-56ff-4e16-8cec-2414df53de89) (the start date of the cleaning presence registration).

| # | Question | What is known today | Asked | Answer |
|---|---|---|---|---|
| 15 | Which royal decree set the start of the presence registration for cleaning and maintenance, and from which date did it apply? Is a royal decree bringing art. 49 of the same act (no declaration thresholds for cleaning) into force planned? | Art. 48 of the Programme Act of 26 December 2022: "op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024". Flie's rule uses 1 September 2024; an official deliberation names the royal decree of 15 May 2024 executing arts. 24, 25, 31 and 37 of the act, which is not read yet ([analysis](open-questions-analysis-2026-12-05.md#the-start-of-the-cleaning-registration)). Art. 49 has no date on Justel ([legal sources](legal-sources.md#cleaning-presence-registration-programme-act-of-26-december-2022)). | — | — |

## Posted workers

Serves [REG-780d9ef1-f339-41fe-8732-1c158757b304](regulations-details.md#reg-780d9ef1-f339-41fe-8732-1c158757b304) (posted workers, subcontracting and KBO).

| # | Question | What is known today | Asked | Answer |
|---|---|---|---|---|
| 16 | Under art. 141 of the Programme Act (I) of 27 December 2006, a company reports to RSZ a posted worker who cannot show the Limosa receipt before the worker starts. Which online service takes that report, which data does it need, and does seeing the Limosa (L1) receipt on the worker's phone or on paper count as "showing" it? | Art. 141 as amended from 1 July 2013; the King may exempt persons, and that decree was not read ([legal sources](legal-sources.md#limosa-programme-act-i-of-27-december-2006)). | — | — |

## Questions for FOD Financien

Serves [Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d](open-questions-details.md#q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d) (conflicts between law texts and official guidance). These go to FOD Financiën, not RSZ. Added 8 December 2026.

| # | Question | What is known today | Asked | Answer |
|---|---|---|---|---|
| 20 | Is the €8,955 of art. 38, § 1, 29° WIB 92 an amount indexed under art. 178, now that art. 20 of the Act of 18 December 2025 takes it out of art. 178, § 5, 1°, giving €18,000 for income 2025 and €18,440 for income 2026 as Belcotax field 2.198 suggests? | Art. 178 WIB 92 and the index coefficients are not archived; the Belcotax figures fit that reading (row 7). Reworded after the Fable review. *Answered without asking, 8 December 2026:* the FOD Financiën indexation notice for assessment year 2027 (`fisconet-automatic-indexation-aj-2027`, administrative notice, not law) lists the amount as indexed, base €8,955, indexed €18,440 for income 2026; no need to send this question. Art. 178, § 5 itself, saved on 9 December 2026, confirms it: from income 2025 its list of amounts that are not indexed no longer names the flexi-job amount, and the notice for income 2025 gives €18,000. | — | — |
| 21 | Is the FOD Financiën page on overtime in works in immovable property out of date where it gives €800,000 as the social-law threshold for an electronic attendance registration, and 50 extra hours? | The threshold has been €500,000 since 1 March 2016 (royal decree of 15 February 2016); the page itself says a voluntary registration below the threshold also gives the tax benefit (row 8). Reworded after the Fable review. | — | — |
| 22 | For overtime performed from 1 January 2026, the Act of 15 July 2026 gives 180 hours to every eligible employer without a registration condition. Why do the Belcotax-on-web brochures for income 2026 keep field 2.176 for construction with a registration system, and which overtime belongs in it? | Neither brochure gives a reason; one reading is overtime performed in 2025 and paid in 2026, which no text confirms (conflict 14). Added 8 December 2026. | — | — |
