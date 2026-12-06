# Open questions: reading of the saved law texts, 6 December 2026

[Back to the documentation index](README.md) · [Open question index](open-questions.md) · [Open question details](open-questions-details.md) · [Analysis of 5 December 2026](open-questions-analysis-2026-12-05.md)

This page reads the law texts saved in `legal-sources/` ([legal sources](legal-sources.md)) against thirteen open questions. Five desk reviewers each took a group of questions on 6 December 2026; this page merges their findings. It builds on the [analysis of 5 December 2026](open-questions-analysis-2026-12-05.md) and does not repeat it: it adds only what the saved texts confirm, correct or leave open, and says for each pending owner item 52 to 62 in [decisions awaiting the owner](owner-decisions.md#3-decisions-from-the-open-questions-analysis) whether the texts confirm, refine or contradict it.

The reading itself closes no question and changes no status. It is a desk review, not legal advice, and nothing in it is validated by a specialist. Nothing was fetched from the web for it; every quote comes from a file already in `legal-sources/`. After it was written, the owner accepted items 53, 54, 56 and 62 on 6 December 2026 with the refinements below ([D-d02f462a](decisions-details.md#d-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed), [D-e2e3ebc9](decisions-details.md#d-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc), [D-f3eae8fb](decisions-details.md#d-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2), [D-3d147970](decisions-details.md#d-3d147970-9957-4d08-84c1-506cae6512f2)); those decisions closed three of the questions. The summary below shows the items as they stood when the texts were read.

## How to read the evidence

| Label | Meaning |
|---|---|
| **Text** | Read directly in the saved copy named. |
| **Guidance** | A page of the authority (RSZ, RSVZ, FOD WASO) saved in `legal-sources/`. Authoritative about the service, not the legal text itself. |
| **Inference** | The reviewers' reasoning from the above. Not stated by any source. |
| **Unknown** | Not in any saved text. |

No provider page and no secondary source was used.

**Caveats for every section.**

- **Justel's annotations are not the legislator's text.** Notes such as "Inwerkingtreding : 01-01-2027" and Justel's lists of changes are quoted as Text because they are in the saved file, but they are an official database's annotation, not the law. Where a date rests on one, the section says so.
- **Garbled characters were restored by hand.** Several saved Justel pages (among them `temporary-work-act-1987`, `programme-act-2022-12-26`, `dimona-royal-decree-2002`, `social-security-act-1969`, `wellbeing-at-work-code-2017`) show a placeholder instead of `§`, `°` and accented letters. Quotes from them are restored by hand, without Justel's footnote markers. Check a quote against the Gazette before it enters a register.
- **Two-column Gazette PDFs interleave Dutch and French** in the extracted text (`royal-decree-2026-09-16.pdf`); quotes are the Dutch column reassembled.
- **`royal-decree-2014-02-11` is consolidated to 19 December 2022**, before the royal decree of 16 September 2026; the 2027 wording is read in that decree's Gazette PDF.
- **Translations are the reviewers', not official.** Book 7 and the Act of 22 July 2026 are saved in Dutch only.

## Summary

The texts settle the legal start of the new attendance duty, the cleaning dates, the withholding rates and caps, the seven-year retention, and the Book 7 date and transitional rule. They do not settle what lives in an authority's service (credentials, simulation, which number a payload accepts, migration), what a specialist must weigh (a second-level subcontractor, an art. 45 site below the thresholds), or what a payroll office decides. No text contradicts a pending owner item; most gain a refinement in wording.

| Question | Short title | Verdict | Owner item | Effect on the item |
|---|---|---|---|---|
| [Q-a3193671](#belgian-adapter-onboarding) | Belgian adapter onboarding | Partly settled | 54 (D-A) | Confirms; refines the wording on dates |
| [Q-4fa17022](#catena-transition-and-migration) | Catena transition and migration | Partly settled | D-B, accepted as [ADR 0043](adr/0043-catena-adapter.md) (not in 52–62) | Confirms; refines the wording on dates |
| [Q-98da0e39](#the-agencys-number-on-official-registrations) | Agency's number on official registrations | Not settled | 55 (D-C) | Confirms, with a stronger reason |
| [Q-89d39355](#the-start-of-the-cleaning-registration) | Cleaning start date | Settled, as far as a desk review can | 56 (D-D) | Confirms; its condition is met |
| [Q-98f06965](#works-covered-by-the-welfare-acts-prior-declaration) | Welfare Act prior declaration | Partly settled | 53 (D-E) | Refines: examples, not a list |
| [Q-411eada9](#one-single-subcontractor) | "One single subcontractor" | Not settled | 52 (D-F) | Confirms as the careful reading; refines the wording |
| [Q-2e38058d](#regional-scope-permits-and-inspection-evidence) | Regional scope | Not settled, and not settleable from texts | 57 (D-G) | Confirms |
| [Q-2ffb14ef](#withholding-and-payroll-rule-qualification) | Withholding and payroll rules | Partly settled | 50 and 51, decided ([D-bf59c872](decisions-details.md#d-bf59c872-9df9-4bde-b484-8a3a0a404375)) | Refines on five points |
| [Q-f4b4d169](#withholding-checks-freshness-evidence-and-retention) | Withholding checks | Partly settled | 58 (D-J) | Confirms; refines on four points |
| [Q-a60cf873](#how-long-receipt-photos-are-kept) | Receipt photos | Partly settled (the period is settled) | 59 (D-K) | Refines: seven years fits the text, eight is a margin |
| [Q-e5a4fab2](#where-invoices-may-be-stored) | Where invoices are stored | Partly settled | 60 (D-L) | Confirms; refines the reason for the EU location |
| [Q-b0111698](#agency-workers-in-the-payroll-file) | Agency workers in the payroll file | Partly settled | 61 (D-M) | Confirms; one refinement |
| [Q-ffecc6f5](#what-the-law-of-22-july-2026-changes) | Law of 22 July 2026 | Partly settled (date, repeal and transition rule settled) | 62 (D-N) | Confirms; refines on four points |

**New to the record.**

- 1 January 2027 is the only legal date for construction attendance: the Act caps the start there and registration in advance ends the same day. 1 April 2027 is in no saved legal text.
- Art. 7, 2°, of the royal decree of 11 February 2014 asks for the number of "the undertaking for which the employee performs work", which can describe the user company as well as the agency.
- From 1 January 2027 declaration data are kept at most three years after the works (art. 30bis, § 7/1), while RSZ says it migrates declarations that ended less than ten years ago.
- An agency that supplies workers is a subcontractor for all three withholdings.
- The EU storage location is a data-protection choice, not a VAT condition.
- Book 7 keeps the fixed price but drops art. 1793's written consent with an agreed price for extras.

## Government services and declarations

### Belgian adapter onboarding

Register entry: [Q-a3193671-d875-40d7-b64e-74d1e3040143](open-questions-details.md#q-a3193671-d875-40d7-b64e-74d1e3040143). Owner item 54 (D-A).

**Verdict: partly settled.** The legal start, the duties that change and the scope are settled by text. Credentials, mandates, simulation identities and what RSZ expects from January to March 2027 are in no law.

**What the texts settle.**

- **Three texts give 1 January 2027 (Text).** Royal decree of 16 September 2026, art. 8 (`royal-decree-2026-09-16.pdf`, Gazette of 25 September 2026, p. 51472): "Treden in werking op 1 januari 2027: 1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 2° dit besluit." Programme Act of 30 May 2026, art. 129 (`programme-act-2026.html`): "Deze afdeling treedt in werking op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027" ("at the latest on 1 January 2027"); art. 131 the same for the Social Penal Code. The consolidated Welfare Act and Social Penal Code show the new articles with Justel's note "Inwerkingtreding : 01-01-2027". **Inference:** the Act itself caps the date; a start on 1 April 2027 would need a new act, and none is saved.
- **What changes (Text, Programme Act 2026 arts. 124 to 130, in `welfare-act-1996.html`).** Art. 31ter, § 2, 6°: the time of "elke aankomst … en … elk vertrek" (each arrival and departure); 7°: the declaration-of-works number becomes a statutory datum. Art. 31quinquies: contractors take the measures so every person can register "vooraleer deze bouwplaats te betreden of te verlaten" (before entering or leaving). Art. 31sexies: where the means is the social security online application, each person must "zelf over een registratiemiddel beschikken" (have a means himself). Social Penal Code art. 132/1 follows.
- **Registration in advance ends (Text, royal decree of 16 September 2026, arts. 4 to 6).** Art. 5 replaces "hetzij onmiddellijk hetzij anticipatief" by "onmiddellijk"; art. 6 repeals art. 10 of the 2014 decree (registration up to 31 days ahead); new art. 8, 6°: the time of registration is when the data are recorded in the database, and RSZ places a timestamp on receipt.
- **Offline data are not proof (Text, unchanged).** Royal decree of 11 February 2014, art. 2: data stored temporarily in the device "vormen geen bewijs van de correcte registratie van de aanwezigheid". **Inference:** a registration Flie queues offline is made, in law, when RSZ receives it, which matches Flie's rule of never backdating.
- **Scope and channel (Text).** Art. 31bis, § 2, still reads "gelijk aan of hoger is dan 500.000 euro"; the 2026 Act touches neither art. 31bis nor art. 31octies. Another automatic means uses RSZ's electronic interface (2014 decree, art. 9), RSZ's identification procedures (art. 11, 1°) and is "gelinkt aan de identiteit van een geauthentificeerde verzender" (art. 11, 7°).

**Not settled (Unknown).** Credentials, Chaman, the REST channel, mandates, activity and remark codes, simulation identities: the law delegates them to RSZ. What RSZ expects from 1 January to 31 March 2027: no saved text gives a transition or a tolerance (question 5 in [questions for RSZ](questions-for-rsz.md#the-start-date-of-check-in-and-out-at-work)). **Inference:** on the texts alone, the new duties apply and registration in advance has no legal basis from 1 January 2027, whatever service RSZ runs.

**Effect on D-A (item 54): confirms, with one refinement.** The providers can stay off without Flie stating anything untrue, `CIAO_START_DATE` stays a company setting, and stating no tolerance is right. The documentation that recommends `2027-04-01` should say in plain words: the duty to register each arrival and departure applies in law from 1 January 2027; registration in advance ends the same day; 1 April 2027 is the date of RSZ's service, in no legal text. The CIAW items stay moot ([ADR 0020](adr/0020-ciaw-signing.md)). The owner accepted D-A with this refinement on 6 December 2026, and the documentation was corrected in the same change ([D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc](decisions-details.md#d-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc)).

### Catena transition and migration

Register entry: [Q-4fa17022-846c-4112-9c54-d8dc17ac81d1](open-questions-details.md#q-4fa17022-846c-4112-9c54-d8dc17ac81d1). D-B, accepted as [ADR 0043](adr/0043-catena-adapter.md).

**Verdict: partly settled.** The duty, its form, the identifier's legal basis and the thresholds are settled by text. The name Catena, 1 April 2027, the migration and the reference format are in no saved legal text.

**What the texts settle.**

- **The duty (Text).** Act of 27 June 1969, art. 30bis, § 7 (`social-security-act-1969.html`, text to 2 July 2026): "Alvorens de werken aan te vatten" the contractor engaged by the principal gives RSZ, in the manner set by the King, what is needed to assess the works and identify the principal and, at whatever stage, the subcontractors.
- **The form is RSZ's to set (Text).** Royal decree of 27 December 2007, art. 30, § 1 (`royal-decree-2007-12-27.pdf`, consolidated to 12 February 2026): electronically, "onder de vorm door de Rijksdienst voor Sociale Zekerheid opgelegd", after which RSZ gives an identification number. **Inference:** RSZ can replace its service without a new act or decree, which supports its statement that Catena changes only the service. **No binding instrument sets a transition date:** 1 April 2027 is an administrative date. The thresholds of art. 31 are unchanged.
- **One number for both services (Text, then Inference).** From 1 January 2027 art. 31ter, § 2, 7°, of the Welfare Act makes the art. 30 identification number a datum of each registration. The number Catena issues and the one CIaO asks for are, in law, the same; the law gives it no format.
- **One legal change on 1 January 2027 (Text).** The Act of 15 May 2024, art. 203 (`subcontracting-act-2024-05-15.html`), inserts art. 30bis, § 7/1: the declaration data "worden gedurende ten hoogste drie jaar bewaard" after the works end, after court proceedings or after recovery. Art. 204: in force on a date set by the King "en ten laatste op 1 januari 2027"; Justel lists no decree for it.

**Not settled (Unknown).** The name, the date, simulation, credentials, fees, the 13-character reference and remark codes come from RSZ's guidance and contract. No legal text speaks of migration or of keeping a number. **Inference, a point to raise with RSZ:** migrating declarations that ended less than ten years ago does not obviously fit a three-year limit from 1 January 2027; it may affect which old declarations a company still finds in Catena. It belongs with question 11 in [questions for RSZ](questions-for-rsz.md#catena).

**Effect on D-B (ADR 0043): confirms, with two refinements.** No text obliges or forbids an adapter or the manual route. (1) Flie should present 1 April 2027 as the date of RSZ's service, not a legal date. (2) The question's "binding instrument, precise transition date" can be answered on paper: art. 30bis, § 7, and arts. 30 and 31 of the 2007 decree, unchanged; no legal transition date; the only dated change nearby is § 7/1 on 1 January 2027.

### The agency's number on official registrations

Register entry: [Q-98da0e39-f7df-4816-8979-129e392d5f4f](open-questions-details.md#q-98da0e39-f7df-4816-8979-129e392d5f4f). Owner item 55 (D-C).

**Verdict: not settled.** The texts settle who bears the duty (the user) and who employs the worker (the agency). They do not say which company number the registration carries, and one decree article can be read either way. The posted agency worker is not addressed.

**What the texts say.**

- **The duty is the user's (Text).** Welfare Act art. 31octies: the employer's attendance duties are, under art. 19 of the Act of 24 July 1987, "ten laste van de gebruiker". The memorandum (`chamber-doc-53-3053-001.pdf`, on art. 13): "De verplichtingen in verband met de aanwezigheidsregistratie zijn dus verplichtingen van de gebruiker en niet van het uitzendbureau." The same rule exists for cleaning (Programme Act of 26 December 2022, art. 39).
- **The employer is the agency (Text).** Act of 24 July 1987, art. 7 (`temporary-work-act-1987.html`): the agency is the undertaking whose activity is to take agency workers into service to place them with users.
- **The data articles point two ways (Text).** Welfare Act art. 31ter, § 2, 4°: "de identificatiegegevens van de werkgever". But the 2014 decree, art. 7, 2° (what is sent; unchanged in 2026), asks for "het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht" ("of the undertaking for which the employee performs work"); the cleaning decree of 15 May 2024, art. 9, 2°, uses the same words. Art. 7 adds that comparing the data "met diverse authentieke bronnen laat toe de krachtens dit besluit vereiste gegevens eruit af te leiden". **Inference:** art. 31ter points to the agency, as RSZ's guidance says; art. 7, 2°, taken literally, could describe the user. The texts do not choose.
- **The link sits in Dimona and Limosa (Text).** Royal decree of 5 November 2002, art. 6, § 1: the agency declares the dates with the user and "het nummer waaronder de gebruiker is ingeschreven bij de instelling". For posted workers the national number may be replaced by "het nummer van het ontvangstbewijs L1" (2014 decree, art. 7, second paragraph; corrected on 6 December 2026, third reading, from "art. 7, 1°"), and the Limosa declaration holds the Belgian user and, for agency work, "het erkenningsnummer van het buitenlands uitzendbureau" (royal decree of 20 March 2007, art. 4). **Inference:** a legal footing for RSZ's statement that the link is taken from Dimona, not proof of how CIaO validates.

**Not settled (Unknown).** Which number RSZ's service accepts, whether a missing subcontractor entry for the agency raises a remark, and what is sent for a foreign agency without a Belgian number. Only RSZ's answer (R2 in the [5 December analysis](open-questions-analysis-2026-12-05.md#questions-ready-to-send)) or a simulation run settles them.

**Effect on D-C (item 55): confirms, with a stronger reason.** Sending nothing for agency and posted workers until a simulation run is the only position the texts support, because art. 7, 2°, reads two ways. The screen text should name the duty as the user's under art. 31octies (Text) and present "the agency's number" and "the agency declared as subcontractor" as RSZ guidance. [ADR 0038](adr/0038-agency-workers.md)'s agency-as-employer fits the 1987 Act; it is not proven for the payload.

### The start of the cleaning registration

Register entry: [Q-89d39355-56ff-4e16-8cec-2414df53de89](open-questions-details.md#q-89d39355-56ff-4e16-8cec-2414df53de89). Owner item 56 (D-D).

**Verdict: settled, as far as a desk review can settle it.** The chapter entered into force on 1 January 2024 by its own fallback date; the implementing decree, without which no registration could be made, on 1 September 2024. Art. 49 (no thresholds for cleaning) is not in force.

**What the texts settle.**

- **The chapter: 1 January 2024 (Text, then Inference).** Programme Act of 26 December 2022, art. 48 (`programme-act-2022-12-26.html`): "op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024". Justel lists no decree that brought it into force, where it does for the 2026 Act. New evidence in `social-penal-code-2010.pdf`: the sanctions inserted by arts. 41 and 42 of the same chapter carry the note "Ingevoegd bij W 2022-12-26/01, art. 41, 064; Inwerkingtreding : 01-01-2024" (art. 137/3) and the same for art. 137/4. **Inference:** no date was set under art. 48, so the chapter applied from its latest date. This rests on Justel's notes and on an absence; strong desk evidence, not a court's finding.
- **The implementing decree: 1 September 2024 (Text).** Royal decree of 15 May 2024, art. 13 (`cleaning-attendance-royal-decree-2024.html`, Gazette of 3 June 2024, p. 69792): "Dit besluit treedt in werking op 1 september 2024." It executes arts. 24, 25, 31 and 37, not art. 48. **Inference:** arts. 24 and 25 leave the system, means and data to the King, so from 1 January to 31 August 2024 the duty had no legal specification. 1 September 2024 is the day it became workable, neither a mistake nor a mere announcement. Whether a day in that gap could be punished is a specialist's question that no day Flie evaluates depends on.
- **Art. 49 is not in force (Text).** Art. 52: "Artikel 49 treedt in werking op de datum die de Koning bepaalt", with no latest date; the Act of 1969 (text to 2 July 2026) shows the cleaning sentence of art. 30bis, § 9, only as future law, "Inwerkingtreding : onbepaald". Art. 22, 2°, limits the chapter to work subject to a declaration under art. 30bis, § 7. **Inference:** the declaration thresholds still decide whether a cleaning job is covered, as Flie does.

**Not settled (Unknown).** A specialist's view of the 2024 gap; whether a decree set a date for art. 49 after 2 July 2026 (recheck at each release, as D-D says).

**Effect on D-D (item 56): confirms; accepted on 6 December 2026 ([D-f3eae8fb](decisions-details.md#d-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2)).** Its condition is met: the decree is saved and art. 13 read. One refinement: the Social Penal Code notes allow "on 1 January 2024" rather than "at the latest on". No rule version changes. [REG-2c4bad74](regulations-details.md#reg-2c4bad74-a7af-4510-89b3-81d0c6065a48) records the dates.

### Works covered by the Welfare Act's prior declaration

Register entry: [Q-98f06965-9fd5-424c-9d6c-6769fd087803](open-questions-details.md#q-98f06965-9fd5-424c-9d6c-6769fd087803). Owner item 53 (D-E).

**Verdict: partly settled.** The Acts say which works lose the thresholds: the "other works" of art. 30bis, § 1, 1°, b). No saved text is a decree listing those works under art. 6ter, and the memorandum's five cases are found in the current Welfare at Work Code for two only.

**What the texts say.**

- **Art. 6ter only enables (Text).** Its third paragraph (`welfare-act-1996.html`): "De Koning kan eveneens bepalen in welke gevallen de aangifte met het oog op de veiligheid en gezondheid van de werknemers vereist is." Art. 30, § 1, of the 2007 decree refers to "uitvoeringsbesluiten van artikel 6ter" but names none; the carve-out from the thresholds is only in the Act, art. 30bis, § 9.
- **Who declares b) works (Text, new to the record).** Art. 30bis, § 7, fifth paragraph, c): for b) works, "de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers" is treated as the contractor, for example the employer who owes the notice.
- **The memorandum gives examples (Text, a parliamentary document).** `chamber-doc-53-3053-001.pdf`, on art. 3: the second type "wordt geregeld in meerdere uitvoeringsbesluiten van de welzijnswet-werknemers: het gaat bijvoorbeeld om" diving, ionising radiation, chemical agents such as hydrogen cyanide and asbestos, and biological agents. **"Bijvoorbeeld"** presents the list as open. Its comment on § 9, "Het derde lid bepaalt dat deze grensbedragen niet van toepassing zijn op werken waarvoor … een voorafgaande aangifte vereist is", does not repeat the Act's restriction to b).
- **The site notice is still a *kennisgeving* to the inspector (Text).** Royal decree of 25 January 2001, art. 45: the site management "doet een voorafgaande kennisgeving vóór de opening van de bouwplaats"; art. 46 sends it to the labour safety official. No mention of RSZ.
- **The current Code (Text, `wellbeing-at-work-code-2017.html`, text to 3 June 2026)** never cites art. 6ter or 30bis. Asbestos, art. VI.3-27 (from 22 December 2025): the employer "doet voor de aanvang van deze werkzaamheden een melding aan de plaatselijke directie TWW", on the FOD's form. Biological agents, art. VII.1-77: first use of groups 2 to 4 notified at least thirty days ahead. Hydrogen cyanide, hyperbaric work and ionising radiation: registers and surveillance, no prior notice found by keyword search.

**Not settled (Unknown).** Whether a decree was ever adopted under art. 6ter; the current list of notices that count as b); whether the 2013-era notices for diving, radiation and hydrogen cyanide were dropped or sit elsewhere (the five decrees cited are not saved); and whether an art. 45 site below the thresholds keeps the exemption: the Act says "de werken bedoeld in § 1, 1°, b)", the memorandum speaks more broadly. **Inference:** the asbestos notice now goes on the FOD's form, which sits uneasily with the 2013 plan to route notices through RSZ. Most asbestos removal in a building is also a) work, so b) matters mainly for work that is not work in immovable property.

**Effect on D-E (item 53): refines; accepted with these refinements on 6 December 2026 ([D-d02f462a](decisions-details.md#d-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed)).** The direction holds, now with § 7, c), as support. (1) Describe the five cases as the memorandum's **examples**. (2) In help text cite only asbestos (art. VI.3-27) and biological agents (art. VII.1-77) as current notice duties; say the other three were named in 2013 without a current rule found. (3) Keep "not validated by a specialist" for art. 45 sites.

### One single subcontractor

Register entry: [Q-411eada9-d388-4d58-9c13-15f98b6c0d40](open-questions-details.md#q-411eada9-d388-4d58-9c13-15f98b6c0d40). Owner item 52 (D-F).

**Verdict: not settled.** No article or official explanation says whether a second-level subcontractor counts.

**What the texts say.**

- **The decree, from the contractor's side (Text).** Royal decree of 27 December 2007, art. 31 (since 1 January 2014): § 7 does not apply "op aannemers die een beroep doen op één enkel onderaannemer" below €5,000.
- **The Act, about the works (Text).** Art. 30bis, § 9: the King may limit §§ 7 and 8 to works "waarvoor er beroep is gedaan op één enkele onderaannemer", in the passive. § 1, 4°: a subcontractor works "hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook". § 7: the contractor identifies subcontractors "in welk stadium ook", and each subcontractor who calls on another first informs it in writing.
- **The memorandum (Text, not law)**, p. 11: "dès lors qu'il y a recours à un et un seul sous-traitant", to spare very small works, "soms minder dan 150 euro"; its example has no second level.
- **Flemish guidance (Guidance)**, `flemish-chain-liability-page.html`: below €5,000 "én er slechts één onderaannemer is", phrased about the works. No other saved text explains the phrase.

**Reasoning (Inference).** For every level: § 9 is the King's only power, it speaks of the works and of a subcontractor at any stage, and a decree cannot exempt more than it allows. For direct only: art. 31's "aannemers die een beroep doen op" is the verb § 7 uses for a direct engagement. **Unknown:** how RSZ applies it.

**Effect on D-F (item 52): confirms as the careful reading; refines the wording.** It stays the project's reading, not a rule one can quote. The decision should say that art. 31 alone could be read as direct subcontractors only and that Flie follows the Act because a decree cannot widen the exemption; keep "if RSZ answers the other way, a new rule version follows". Question 14 in [questions for RSZ](questions-for-rsz.md#declaration-of-works) settles it for free.

### Regional scope, permits and inspection evidence

Register entry: [Q-2e38058d-46b4-4c66-8a65-cbe618dfcb2d](open-questions-details.md#q-2e38058d-46b4-4c66-8a65-cbe618dfcb2d). Owner item 57 (D-G).

**Verdict: not settled, and not settleable from texts.** The resolution asks for specialist validation of every obligation. The texts settle single obligations; none obliges Flie to ship a rule, and most bind the permit holder.

**New to the record (Text).**

- **Brussels, COBAT** (`brussels-planning-code-cobat-2004.html`, text to 27 October 2026), art. 194/2: the permit and its file, or a certified copy, lie "voortdurend ter beschikking van de in artikel 301 aangewezen ambtenaren … op de plaats waar de werken worden uitgevoerd"; the holder writes to the municipality and the delegated official "ten minste acht dagen alvorens de werken aan te vatten". Not observing art. 194/2 is an offence (art. 300, 4°).
- **Wallonia, CoDT** (`walloon-planning-code-codt-2016.html`, Justel's Dutch translation; the authentic text is French). Art. D.IV.70: the permit and file permanently available on site (the saved heading is garbled; identified by its place). Art. D.IV.71: start notice "vijftien dagen voor ze opgestart worden". Art. D.IV.72: new construction waits for "de aanwijzing ter plaatse van de vestiging" by the municipality. Art. D.VII.2: offences may be charged to persons who build or intervene for their profession; **Inference:** this can reach a contractor. *Corrected on 6 December 2026 ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)), from the authentic French text now saved (`walloon-planning-code-codt-2016-fr`):* the article with the garbled heading is the Walloon art. D.IV.70. The article that follows it in the copy is the version for the German-speaking Community, and [ADR 0036](adr/0036-site-permits.md) quoted that one by mistake (a copy certified by the municipality or the Government). The Walloon text says: the applicant posts the notice at the road front "avant l'ouverture du chantier et pendant toute la durée de ce dernier", and the copy on site is "certifiée conforme par la commune ou le fonctionnaire délégué". Art. D.IV.72, as replaced from 1 April 2024, asks for more than an indication by the municipality: the start waits for a decision of the municipal college that validates the setting-out on site, dated before the planned start. The inference on art. D.VII.2 is confirmed, and art. D.VII.12 sets a higher penalty for such persons: fifteen days to six months in prison and a fine of €2,000 to €100,000, or one of the two. Not posting the notice and not sending the start notice are offences of their own (art. D.VII.1, § 1, 5° and 6°).
- **Flanders.** KLIP decree art. 8: a plan request "ten vroegste veertig werkdagen op voorhand"; art. 17/1 (from 8 September 2026) applies the enforcement framework decree of 14 July 2023, whose art. 14 lets supervisors demand documents "in geschreven, digitale of analoge vorm". **Inference:** a supervisor can ask on site for the KLIP request, and a digital copy is accepted. No on-site permit duty or start letter found in the permit decree. *Corrected on 6 December 2026 ([fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved)):* art. 14 is a power to demand documents, not a duty to keep them on site. The documents are shown at the inspector's office, at a place the inspector names or on site; they are shown on site when the person makes it plausible that the other two are not possible. The digital form is confirmed. The enforcement framework copy now saved from the Vlaamse Codex shows the versions in force from 8 September 2026.
- **Federal.** Electrical installations Book 1, v07, section 6.4.6.1: the conformity report is kept in the installation's file and shown by the owner, manager, operator or body, not the installer; the body keeps a copy "gedurende ten minste vijf jaar".

**Not settled (Unknown).** How long a company keeps permit, KLIP or road-occupation records; Flemish planning enforcement (the Vlaamse Codex Ruimtelijke Ordening is not saved); municipal rules; specialist validation. *Updated on 6 December 2026 ([fourth reading](legal-analysis-2026-12-06.md#fourth-reading-texts-the-owner-saved)):* the Vlaamse Codex Ruimtelijke Ordening is saved and read since. Its art. 6.1.2 applies the enforcement framework decree to planning offences, and art. 6.2.1 punishes building without or against the permit, or after it lapsed, with higher minimums for persons who build in their profession. No duty to keep the permit on site was found in it. Three Ghent regulations are read as one municipality's rules. Retention periods and specialist validation stay open.

**Effect on D-G (item 57): confirms.** As record fields only, a Brussels or Walloon work order could carry "permit copy on site" and "start letter sent on", and in Wallonia "siting marked by the municipality". The texts stay background, marked unvalidated.

## Money, tax and records

### Withholding and payroll rule qualification

Register entry: [Q-2ffb14ef-fc73-495c-8462-aa9e766ff9c2](open-questions-details.md#q-2ffb14ef-fc73-495c-8462-aa9e766ff9c2). Items 50 and 51 were decided on 5 December 2026: Flie may suggest amounts, never pay or file them ([D-bf59c872](decisions-details.md#d-bf59c872-9df9-4bde-b484-8a3a0a404375)).

**Verdict: partly settled.** Settled: rates, bases, the cap at the debts, certificates, the 50% total, partial payments, joint liability, the fines. Not settled: advances, credit notes, rounding, which account takes the RSVZ part, the 30 October 2026 start, the indexed RSVZ amounts, an approved payroll export.

Copies: `social-security-act-1969.html`, `recovery-code-art-53.html` to `-59.html`, `royal-decree-38-1967.pdf` (to 1 June 2026), `royal-decree-2024-07-17.html`, `royal-decree-2007-12-27.pdf`, `royal-decree-2019-12-20.html`, `income-tax-code-art-393.html`, and RSZ's and RSVZ's pages (Guidance). `income-tax-code-1992.html` holds no article text.

**What the texts settle.**

- **Rates and bases (Text).** Art. 30bis, § 4: a principal paying a contractor with social debts at the moment of payment withholds "35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde". Recovery Code art. 55, § 1: "15 percent van het door hem verschuldigde bedrag, exclusief belasting over de toegevoegde waarde". Royal decree no. 38, art. 15/1, § 6: 15% when the public database shows debts at that moment. **Inference:** the base is the amount owed at that payment, not the invoice total.
- **Cap and certificates (Text).** Art. 30bis, § 4, and art. 55, § 3: limited "tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling". From an invoice of €7,143 the payer asks for a certificate, valid "gedurende twintig dagen volgend op de uitreiking" (2007 decree, art. 23; 2019 decree, art. 5); without one within a month, the full percentage applies. Art. 15/1 has no cap and no certificate; RSZ's FAQ: the law "voorziet geen beperking" for the self-employed part (Guidance).
- **The 50% total (Text, then Inference).** Art. 15/1, § 1, 5°, excludes self-employed debts where the debtor already has a debt under art. 30bis or 30ter **and** under art. 55. So when RSZ and tax debts both exist the RSVZ part drops out, and the total never exceeds 50%. No text states 50%; RSVZ's page does: "kan nooit meer bedragen dan 50%". **Unknown:** any order when the payer cannot pay every part.
- **Text against guidance.** Art. 53bis/2: the RSVZ part is paid "uitsluitend door overschrijving op de bankrekening van het Rijksinstituut"; RSZ's FAQ sends all social parts to RSZ's account. Which is right is **Unknown**.
- **Payments (Text, then Inference).** Partial payments are covered ("een deel of het geheel van de prijs"). No saved text uses "voorschot"; an advance is a payment of part of the price only by inference. Credit notes are **Unknown**; refunds go only to the contractor, on request (2007 decree, art. 25; 2019 decree, art. 6).
- **Joint liability and fines (Text).** Art. 30bis, § 3: capped at the price of the works, and at 65% when the tax liability was applied; Recovery Code art. 54, § 4: "beperkt tot 35 percent van de totale prijs van de werken", not applied when the social liability already was. Surcharge equal to the amount due (art. 30bis, § 5); tax: "wordt het verschuldigde bedrag verdubbeld" (art. 393, § 2); RSVZ: per breach, capped at €2,232.14, indexed. **Unknown:** the 2026 indexed values, which only RSVZ's page gives.
- **An agency is a subcontractor (Text, new link to [Q-b0111698](#agency-workers-in-the-payroll-file)).** Art. 30bis, § 1, 4°, Recovery Code art. 53, 4°, and art. 15/1, § 1, 4°, include whoever undertakes "daartoe werknemers ter beschikking te stellen". **Inference:** an agency's invoice for construction works falls under the withholding check.
- **RSVZ start (Guidance only).** Only RSVZ's page says "vanaf 30 oktober 2026"; no saved text holds the date.
- **Payroll half.** `pc124-minimum-wages-2026.html` (FOD WASO's database, "Inwerkingtreding 01/10/2026") holds hourly minimums; it is the database, not the agreement. The A and B travel scales from 1 February 2026 are saved as a union's copies. No rounding rule and no payroll tax scales are saved; no text can approve an export format.

**Effect on D-bf59c872 (items 50 and 51): refines on five points.** (1) The base is the amount owed at that payment, excluding VAT. (2) A cap needs a recorded certificate (twenty days) and never applies to the RSVZ part. (3) The 50% results from art. 15/1, § 1, 5°, not a cap on top. (4) Advances and credit notes should show "unknown". (5) The wages and travel scales the decision calls "not yet saved" are saved, as a database page and a union copy; that still does not meet the decision's condition of a recorded instrument and effective date.

### Withholding checks: freshness, evidence and retention

Register entry: [Q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b](open-questions-details.md#q-f4b4d169-ee6c-44d2-82ee-fdc4e852498b). Owner item 58 (D-J).

**Verdict: partly settled.** Instrument, works, roles and the payment-day test are settled by text. No statute gives freshness in days. Proof is the database. Retention is not settled.

**What the texts settle.**

- **Roles and private principals (Text).** Art. 30bis (from 1 January 2008), Recovery Code arts. 53 to 59 (2020), art. 15/1 (1 July 2024). Out: "de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren" (§ 10; art. 58; art. 15/1, § 7). The law sets a duty to withhold, not to consult. **Inference:** consulting is how the payer learns of debts at the contract and at each payment.
- **Freshness (Text, then Guidance).** The test is "op het ogenblik van de betaling"; the payer may check "op elk moment" (art. 15/1, § 5). RSZ's FAQ: "Een groen statuut (in orde) blijft geldig tot de volgende bijwerking", the monthly update; red can change at any moment. RSVZ: a green or grey decision carries a validity date; a red one holds only at the moment of consultation. **Inference:** a green or grey result covers payments up to the date the service shows; a red one is read again on the payment day. This is the administrations' rule, not the statute's.
- **Proof (Text).** Each database "heeft bewijskracht" (art. 30bis, § 4; art. 12, § 3; art. 55, § 5; art. 15/1, § 4). No text obliges the payer to keep a printout, a reference or a web-service answer. RSZ's FAQ: "De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken" (Guidance).
- **Documents may be asked afterwards (Text, new to the register).** 2007 decree, art. 23: "De Rijksdienst kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen" showing art. 30bis, § 4, was applied correctly; art. 53bis/2 the same for RSVZ; the tax fine is reduced only if "het bewijs van storting wordt overgelegd" (income tax decree, art. 210).
- **From 1 January 2027 (Text).** Art. 12, § 4: "Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen", its connection data kept five years; it must justify each consultation and may consult only about a company "waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten". **Inference:** from 2027 RSZ holds the trace; a private person may not consult at all.

**Retention: periods in which a claim can still come (Text unless marked).** RSZ: claims "verjaren na drie jaar vanaf de dag van de opeisbaarheid", ten after fraud (Act of 1969, art. 42). RSVZ fine: not imposed "vijf jaar na de feiten" (royal decree no. 38, art. 17quinquies). Tax fine: within the period of art. 354, **Unknown** (not saved). Bookkeeping, VAT and income-tax documents: seven years. **Inference:** the invoice, certificate and transfer are bookkeeping documents; a consultation result is not clearly one. Seven years covers every period except ten after fraud and the unread art. 354.

**Effect on D-J (item 58): confirms, with four refinements.** (1) A check on each payment day is the careful reading; Flie could instead record the validity date of a green or grey result, while red still needs a check that day. (2) "Evidence optional" matches the texts; add that RSZ and RSVZ may ask for documents afterwards. (3) Seven years is a product default, not a legal period; the reference list should name ten years after fraud and the tax fine's period as unknown. (4) The 1 January 2027 wording is confirmed word for word by art. 12, § 4.

### How long receipt photos are kept

Register entry: [Q-a60cf873-cba4-479e-a0d7-af88cf7784fb](open-questions-details.md#q-a60cf873-cba4-479e-a0d7-af88cf7784fb). Owner item 59 (D-K).

**Verdict: the period is settled at seven years; whether a photo in Flie is the kept copy is partly settled, and points to "no legal presumption".**

**The period (Text).**

- VAT Code art. 60, § 4 (`vat-code-art-60.html`, current text "met ingang van 01.01.2023 *retroactief"): documents are kept "gedurende zeven jaar te rekenen vanaf 1 januari van het jaar volgend op hun sluiting wat boeken betreft, op hun datum wat de andere stukken betreft", including booking and payment documents. § 3: invoices, seven years from 1 January after the date of issue. History in the same file: "Art. 97, W 18.12.2025, B.S. 30.12.2025"; the previous version from 1 January 2023 read "gedurende tien jaar". So ten years was replaced by seven, backdated to 1 January 2023. *Third reading, 6 December 2026:* the Act of 18 December 2025 itself is now saved (`act-2025-12-18-various-tax`) and confirms this: art. 97 replaces "tien" by "zeven" in art. 60, § 3 and § 4, first paragraph, for tax chargeable from 1 January 2023 (art. 101); arts. 91 and 92 do the same for Income Tax Code arts. 315 and 315bis from assessment year 2023 (art. 96) ([third reading](legal-analysis-2026-12-06.md#third-reading-texts-the-owner-saved)).
- Economic Law Code art. III.86 (`economic-law-code-2013.html`): "De verantwoordingsstukken worden methodisch opgeborgen en zeven jaar bewaard, in origineel of in afschrift. Stukken die niet strekken tot bewijs jegens derden, worden drie jaar bewaard."
- Income Tax Code art. 315 (`income-tax-code-art-315.html`): "tot het verstrijken van het zevende jaar of boekjaar volgend op het belastbaar tijdperk", from assessment year 2023.
- **Inference:** a till receipt falls under all three, and all give seven years; none gives ten today. For a receipt dated in year Y, VAT and calendar-year income tax end on 31 December Y+7; a non-calendar financial year can reach into Y+8. **Unknown:** from which day III.86's seven years run.

**Longer periods (Text).** Royal decree no. 3, art. 11, § 4: documents on immovable business assets on which VAT was deducted are kept "gedurende vijftien jaar", twenty-five for buildings let under art. 9, § 3. The Act of 10 February 2026, art. 9, adds works on buildings "waarvan de gevolgen een economische levensduur hebben die overeenkomt met die van een nieuw opgericht gebouw". **Inference:** this concerns the company's own building, not ordinary receipts; the built reference text is right. Art. 11, § 5, keeps the asset table ten years after the revision period; ~~**Unknown** whether the Act of 18 December 2025 changed that ten.~~ *Third reading, 6 December 2026:* it did not; the Act amends the VAT Code and the Income Tax Code, not royal decree no. 3.

**Is the photo the kept copy?** **Text:** art. III.86 accepts a copy; art. XII.25, § 6: a digital copy is deemed faithful when made and kept by "een gekwalificeerde elektronische archiveringsdienst. In dat geval is de vernietiging van het papieren origineel toegelaten"; § 4: an electronic archive's effect may not be denied only for being electronic or unqualified. **Inference:** Flie is not a qualified service, so its photo has no presumption and is no licence to destroy the paper; it remains a copy the company would have to show is faithful. The built "working copy" wording matches. **Unknown:** whether the tax administration accepts a phone photo of a till receipt; no circular is saved.

**Effect on D-K (item 59): refines.** Separate retention and the "working copy" wording are confirmed. The built rule (seven years to 31 December after the year of the decision) keeps a receipt at least to 31 December Y+7, which equals the VAT and calendar-year income-tax periods exactly; it is short only for a non-calendar financial year, which the reference text covers ("set eight years"). So seven **fits** the saved texts, eight is a margin, and ten is **not supported**.

### Where invoices may be stored

Register entry: [Q-e5a4fab2-cbdb-4c24-9838-359b0f65b73d](open-questions-details.md#q-e5a4fab2-cbdb-4c24-9838-359b0f65b73d). Owner item 60 (D-L).

**Verdict: partly settled.** The VAT text sets one condition for storage outside Belgium, full online access from Belgium, and no notice or EU location. The income-tax place rule is not resolved by the saved copies.

**The VAT rule (Text, `vat-code-art-60.html`).** § 2: the taxable person "mag de plaats van bewaring van de in paragraaf 1 bedoelde facturen en kopieën van facturen vrij bepalen" provided he produces them "op ieder verzoek en zonder onnodig uitstel"; invoices are kept in Belgium unless kept "in een elektronisch formaat dat een volledige online toegang tot de betrokken gegevens in België waarborgt". § 5: authenticity of origin, integrity and legibility guaranteed to the end of the period. By absence: no notice of the place, no EU condition, no approval; neither the e-invoicing Acts nor the Act of 18 December 2025 changed § 2. **Inference:** a Cloudflare account or S3-compatible store meets § 2 if the company can open the full data from Belgium, produce them without undue delay and keep them authentic, intact and legible for seven years. Where the disk is does not matter. Receipts have no place rule in art. 60.

**The income-tax rule (Text).** Art. 315: books and documents are kept in the taxpayer's office or other premises "waar die boeken en bescheiden werden gehouden", "behoudens afwijking toegestaan door de administratie", and shown "zonder verplaatsing". **Inference:** read literally, a physical place, other places only by derogation; so the VAT text alone does not settle where invoices may be kept. **Unknown:** art. 315bis (computerised records) and any general derogation.

**Other texts.** GDPR art. 44: personal data "mogen slechts worden doorgegeven" to a third country under chapter V. **Inference:** an invoice naming a person is personal data, so the `eu` jurisdiction is a data-protection choice, not a VAT one. Art. XII.25, § 5, gives Flie no presumption. **Unknown:** the administration's right to download (VAT Directive arts. 245 to 249, not saved).

**Effect on D-L (item 60): confirms, with a refinement of reason.** Flie as a working copy, not the legal archive, is the safe reading, mainly because of art. 315. Add authenticity, integrity, legibility and "without undue delay" to what the company must show, and present `eu` as a GDPR choice. **Inference:** the duty lasts the whole period, also after a company leaves Flie. The question stays open only if B3 or B4 makes Flie the sole place an invoice lives.

### Agency workers in the payroll file

Register entry: [Q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d](open-questions-details.md#q-b0111698-54a8-4b51-91eb-30d7aa7f7e0d). Owner item 61 (D-M).

**Verdict: partly settled.** The agency employs, pays and keeps the pay documents, so leaving agency workers out of the company's payroll file fits the law. What each payroll office does with an extra line, and the PC 124 specifics for agency workers, are not settled.

**What the texts settle (Text).**

- **Who employs.** Act of 24 July 1987 (`temporary-work-act-1987.html`), art. 7: the worker commits "tegenover een uitzendbureau", for a wage, to work at a user; art. 8, § 1: "Geen bewijs wordt toegelaten tegen het vermoeden" that this is an employment contract. Art. 12: the agency pays the user's sector fund contributions where the sector extends them; for PC 124 **Unknown** (the agreement of 4 December 2014 is not saved; owner item 89). *Update, 6 December 2026:* answered. The Constructiv statutes of 2016 (`constructiv-statutes-cao-2016.pdf`), art. 27, § 2, "overeenkomstig artikel 12 van de wet van 24 juli 1987", make recognised agencies that place workers with construction companies pay "de bijdragen … die geldig zijn voor die bouwbedrijven". The PC 124 agency-work agreement of 4 December 2014 (`pc124-agency-work-cao-2014-12-04.pdf`), now saved, adds in art. 7 that for art. 30bis the agency "de hoedanigheid van onderaannemer" of the user has ([legal analysis, 6 December 2026](legal-analysis-2026-12-06.md)).
- **Who keeps pay documents.** Royal decree of 8 August 1980, arts. 14 and 25: the employer keeps the individual account five years; its exemptions name the agency-work employer "voor zijn uitzendkrachten". Wage Protection Act art. 15: a statement at each final payment, by whoever pays.
- **What the user still owes.** Art. 19: the user applies the labour protection rules at the place of work, working time included. Art. 10: "Het loon van de uitzendkracht mag niet lager zijn dan datgene" of a comparable permanent worker; art. 17, § 1, has the user–agency contract state that wage and the working-time arrangement.
- **Inference.** No text makes the user keep an account or issue a payslip for an agency worker. The user records the hours and reports them to the agency; that is not a line in its own payroll import. What an import accepts differs per office; no text settles it.

**Effect on D-M (item 61): confirms, with one refinement.** The checklist line could add that the hours still have to reach the agency (arts. 17 and 19): "left out of the payroll file" is not "not reported".

## Building contracts

### What the Law of 22 July 2026 changes

Register entry: [Q-ffecc6f5-561d-4cf0-9a89-9155f2253d13](open-questions-details.md#q-ffecc6f5-561d-4cf0-9a89-9155f2253d13). Owner item 62 (D-N).

**Verdict: partly settled.** The date, the repeal, the Book 7 article numbers and the transitional rule are settled by the published text. Which regime governs amendments, later orders and subcontracts across the date is not.

**Texts read.** `civil-code-book-7-act-2026.html` (the Act as published, Gazette of 23 September 2026, p. 51210), `civil-code-book-7-2026.html` (consolidated Book 7; Title 4 is word for word the same; the two later laws Justel lists changed only art. 7.2.5 on sale), `civil-code-1804-contracts-part.html` (old arts. 1787 to 1799; it stops at art. 2010), the Breyne Act and decree, the Acts of 31 May 2017 and 9 May 2019, and the Late Payment Act.

**Date and repeal (Text).** Art. 50: "Deze wet treedt in werking op de eerste dag van de twaalfde maand na die waarin ze is bekendgemaakt in het Belgisch Staatsblad"; Justel's header: "Publicatie: 23 september 2026", "Inwerkingtreding : 1 september 2027". So 1 September 2027 is now confirmed from the published text. Art. 45 repeals "48° de artikelen 1787 tot 1797; 49° artikel 1798 …; 50° artikel 1799" and "82° artikel 2270": repealed, not amended. Art. 7.1.1: "De bepalingen van dit boek zijn van aanvullend recht" unless the text shows otherwise. Art. 7.4.55 scopes the building section to the construction, conversion or demolition of an immovable structure "of van een belangrijk deel ervan"; **Unknown** whether small repairs count.

**Transitional rule (Text).** Art. 49, the only one: Book 7 applies to legal acts and facts after the entry into force. "Tenzij partijen anders zijn overeengekomen", the previous rules continue to apply "op de toekomstige gevolgen van rechtshandelingen en rechtsfeiten die hebben plaatsgevonden voor de inwerkingtreding van deze wet", and to later acts and facts tied to an obligation born before that date.

- **Inference:** a contract concluded before 1 September 2027 stays under the old articles, also for later works, acceptance and defects; its ten-year liability stays under arts. 1792 and 2270. "By date of conclusion" is right; "by date of works" is wrong. The parties may opt into Book 7.
- **Unknown:** amendments or extras agreed after the date on an older contract, framework contracts with later orders, subcontracts after the date under an earlier main contract, and the insurance and Breyne reference changes, which have no transitional rule of their own.

**Old to new, by topic.**

| Topic | Old text | Book 7 (Text) | Change (Inference unless marked) |
|---|---|---|---|
| Acceptance | No general article; art. 1791 presumes approval of paid parts | Art. 7.4.9, § 1: express or tacit; "De opdrachtnemer kan een uitdrukkelijke aanvaarding eisen"; without reservation it confirms on-time delivery and no defect a careful client could see | New statutory effect; art. 1791's presumption not found in Title 4 |
| Two handovers | Only the Breyne Act, art. 9 | Art. 7.4.56: where the contract provides both, acceptance is "op het ogenblik van definitieve oplevering" | The ten years run, by default, from the final handover |
| Ten-year liability | Art. 1792: a building at a fixed price that perishes (art. 2270 not saved) | Art. 7.4.57: any defect threatening stability or solidity appearing within ten years of acceptance; the right "vervalt tien jaar en drie maanden vanaf de aanvaarding"; limiting clauses "is absoluut nietig" | No fixed-price condition; reaches conversion, demolition and designers |
| Other defects | No article | Arts. 7.4.15 to 7.4.19: present at delivery, appear within ten years, notice within a reasonable time, "De vordering wegens een conformiteitsgebrek verjaart twee jaar vanaf de kennisgeving van dit gebrek" | New named periods; default law, so a contract may shorten them except for stability defects |
| Fixed price, extras | Art. 1793: no increase for changes "tenzij voor die veranderingen of vergrotingen schriftelijke toestemming is verleend" with an agreed price | Art. 7.4.8: "kan de opdrachtnemer geen enkele verhoging eisen, zelfs wanneer de opdracht meer werk of meer uitgaven vereist dan hetgeen werd voorzien"; renegotiation for unknowable pre-existing circumstances unless excluded | **The written-consent rule is not repeated**; no equivalent found in Title 4 |
| Direct claim | Art. 1798 | Art. 7.4.31: any helper; by notice; ineffective after attachment or insolvency; "Bij een keten van hulppersonen kan elke hulppersoon de rechtstreekse vordering tegen de opdrachtgever van zijn contractpartij uitoefenen"; limiting clauses unwritten | Same core, refined |
| Payment | No article | Art. 7.4.7, § 1: the client "moet … de prijs op het tijdstip en de plaats van de levering van de afgewerkte opdracht betalen" | New default; progress claims remain contractual |
| References elsewhere | Breyne arts. 5 and 6; Act of 31 May 2017 arts. 3 and 7; Act of 9 May 2019 art. 3 | Act arts. 38 to 42 point to arts. 7.4.24, 7.4.25 and 7.4.57; art. 44: "De Koning is bevoegd om elke wettelijke bepaling te wijzigen" for other references | Reference updates; insurance art. 12 and the 1971 decree unchanged; Recovery Code art. 59 still cites art. 1798 |

Risk now passes at delivery (art. 7.4.25) and the client's termination right (art. 7.4.32) loses its fixed-price condition; the death of the contractor and liability for helpers have no Title 4 article found (Book 5, not saved). *Updated on 6 December 2026 ([fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved)):* Book 5 is saved since (`civil-code-book-5-obligations-2022`, Justel text to 1 July 2024). Liability for helpers is its art. 5.229: a debtor that uses other persons to perform an obligation answers for their faults. The copy does not yet show the changes that the Act of 22 July 2026 makes to arts. 5.11, 5.74, 5.80, 5.89 and 5.160, which Justel lists under the text.

**For Flie's features (Inference).** Keep calling a customer's signature on a work order what it is in the product, not "acceptance", because acceptance without reservation now has a statutory effect; a snag list matches art. 7.4.9's reservations. For BC9, store both handover dates and state no start date for liability. The reviewer found no article reference in `frontend/src`, `backend/src` or the demo scripts.

**Effect on D-N (item 62): confirms, with four refinements; accepted with them on 6 December 2026 ([D-3d147970](decisions-details.md#d-3d147970-9957-4d08-84c1-506cae6512f2)).** Confirmed: the date, the repeal, the article numbers, and the condition (both copies are in [legal sources](legal-sources.md) with their hashes). (1) Cite "by contract date, unless the contract chooses Book 7". (2) Art. 49 speaks of legal acts and facts, so do not promise "for its whole life" without the amendments and subcontracts caveat. (3) Art. 1793's written-consent rule has no counterpart found, so BC10's wording changes in substance. (4) Book 7 gives acceptance and the handovers named effects, which strengthens D-N's rule that Flie states no legal effect of a signature or handover.

## Other documentation to update

**Corrected in the same change**, because the fix is small and certain or follows an owner decision of 6 December 2026:

- **1 April 2027 as a legal date.** Every page that gave it as the start of the construction presence registration now gives 1 January 2027 in law and 1 April 2027 as RSZ's administrative service date ([D-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc](decisions-details.md#d-e2e3ebc9-92b2-4b85-a6f2-cc1fa0a29bdc)): [deployment](deployment.md) (`CIAO_START_DATE`), [Belgian attendance](belgium.md), the [implementation plan](implementation-plan.md), [regulatory dates](regulatory-dates.md), the [regulatory register](regulations-details.md), the [risk register](risks-details.md), the [roadmap](../ROADMAP.md) and a pointer under D-b6a9d062. The CIAW items are dropped from [Q-a3193671](open-questions-details.md#q-a3193671-d875-40d7-b64e-74d1e3040143) and [Belgian attendance](belgium.md). Pages that name 1 April 2027 as the date of RSZ's service or of Catena (ADRs 0018, 0020, 0030, 0042 and 0043, the source manifest, questions for RSZ) already say so and are unchanged.
- **Building contracts** ([D-3d147970-9957-4d08-84c1-506cae6512f2](decisions-details.md#d-3d147970-9957-4d08-84c1-506cae6512f2)): [legal sources](legal-sources.md#housing-contracts-and-ten-year-insurance-breyne-act-civil-code-act-of-31-may-2017) now say the Law of 22 July 2026 repeals, not amends, the old articles, and add the Book 7 articles and the insurance references; BC9 and BC10 in the [construction plan](belgian-construction-plan.md); REG-600e2dda; the 1 September 2027 row of [regulatory dates](regulatory-dates.md).
- **Cleaning and the Welfare Act's other works** ([D-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2](decisions-details.md#d-f3eae8fb-626e-410e-b9b2-6cd79af3f2e2), [D-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed](decisions-details.md#d-d02f462a-2f0a-4ef9-ba3e-bc243e03d0ed)): [legal sources](legal-sources.md#cleaning-presence-registration-programme-act-of-26-december-2022), [the prior notice](legal-sources.md#the-prior-notice-for-construction-sites), REG-2c4bad74 and REG-8bdcdf61.
- [Legal sources](legal-sources.md#pc-124-travel-and-mobility-amounts-collective-agreements-of-2019-2023-and-2026): barema A and B were saved after that reading, as a union's copies.

No project page states ten years as the current VAT retention period, so nothing needed correcting there.

**Left for the owner or a later change** (decisions, ADRs, registers awaiting an owner item, code, or more than a sentence):

- **Code.** A comment in `backend/src/domain/official-attendance.ts` still says the instrument behind 1 April 2027 is not confirmed; the start stays a configured value, so no rule changes. The site help text `projectScope.priorNoticeHint` names asbestos removal but not the first use of biological agents.
- **[ADR 0017](adr/0017-official-attendance-ports.md)**: its status line records the owner's direction to follow "the rules that apply from April 2027"; an accepted record, left as written, with D-e2e3ebc9 refining the date.
- **`docs/decisions-details.md`**: D-bf59c872 calls the PC 124 wages and scales "not yet saved".
- **`docs/questions-for-rsz.md`**: question 11 can add the three-year limit of § 7/1; question 13 the RSVZ account conflict; the agency question the reading of art. 7, 2°.
- **[ADR 0042](adr/0042-declaration-of-works-rule.md)**: the two confirmed notices, the examples and § 7, c), now decided by D-d02f462a. **[ADR 0041](adr/0041-counterparty-withholding-checks.md)** and BC3: validity dates, documents asked afterwards, agency invoices, advances and credit notes as unknown (D-J). **[ADR 0038](adr/0038-agency-workers.md)**: the screen text on art. 31octies (D-C).
- **`docs/legal-sources.md`**: the declaration-of-works section can add art. 30bis, § 7, c), for the threshold rule as a whole, and the regional section the on-site permit duties (COBAT art. 194/2; CoDT arts. D.IV.70, D.IV.72, D.VII.2) and KLIP art. 17/1.
- **`docs/open-questions-analysis-2026-12-05.md`**: "for its whole life" needs art. 49's caveats; a dated page, left as written. **`docs/open-questions-details.md`**: Q-ffecc6f5's question text says "amends"; its answer now corrects it.
- **D-L's wording** and the deployment guide paragraph it asks for: the `eu` jurisdiction as a GDPR choice.
- **`scripts/legal-sources.ts`**: the old Civil Code's description could add "repealed from 1 September 2027 for later contracts"; not wrong as it stands.

*Follow-up, 6 December 2026:* a later change on the same day did all of the above except the `docs/legal-sources.md` additions. The code comment now gives 1 January 2027 as the legal start and 1 April 2027 as RSZ's service date, and the test names no longer present 1 April 2027 as a start; the prior-notice hint names asbestos removal and the first use of biological agents in English, Dutch and French and says once that other cases are unknown, with FOD WASO as the next step. Dated notes were added, without rewriting the accepted text, to ADRs 0017, 0038, 0041 and 0042, D-bf59c872, BC3, questions 8, 11 and 13 for RSZ, Q-ffecc6f5's question, the 5 December analysis (art. 49 and D-L) and owner item 60; the old Civil Code's description in `scripts/legal-sources.ts` now names the repeal.

## Checks made while writing this page

Before keeping a quote, this page checked it against the text extracted from the file in `legal-sources/` (HTML tags removed, PDFs through `pdftotext`, accents and case ignored). All 106 checks matched; seven only after the caveats above (a sentence split by the two-column layout, Justel footnote markers, placeholders for accented letters).

| Section | Checks | Notes |
|---|---|---|
| Attendance and Catena | 14 | The art. 8, 6°, timestamp sentence is split by French words; the €500,000 threshold carries a footnote marker |
| Agency's number and cleaning | 13 | The cleaning sentence of art. 30bis, § 9, is in the future-law version, "Inwerkingtreding : onbepaald" |
| Declarations and regional scope | 22 | "één", "vóór" and footnote markers restored in the Act of 1969, the Code and COBAT |
| Withholding and agency workers | 26 | — |
| Receipts and invoices | 13 | — |
| Building contracts | 18 | — |

One reviewer's statement was narrowed: no saved file names Catena or 1 April 2027 in connection with attendance or the declaration of works; the strings occur in unrelated texts.

## Texts still missing

Each would settle or sharpen one point above. Save with `node scripts/legal-sources.ts add`.

- **Attendance and cleaning.** Gazette images of the Programme Act of 26 December 2022 and of the royal decree of 15 May 2024 (3 June 2024, p. 69792); the report to the King and Council of State opinion 74.964/1 for that decree (on art. 9, 2°); any report and opinion 79.084/16 for the royal decree of 16 September 2026; the parliamentary documents of the Programme Act of 30 May 2026 (the saved `chamber-55-3697-*` files belong to the 2023 Act); a consolidated royal decree of 11 February 2014 with the 2026 changes.
- **Declarations of works.** The five decrees the 2013 memorandum cites, in their 2013 versions, and Justel's list of decrees executing art. 6ter; the royal decree of 21 December 2013 with its report and opinion, and the committee report on DOC 53 3053; the royal decree of 19 December 2025 on asbestos; RSZ's instructions on the declaration and its thresholds; FOD WASO's page on notices.
- **Regional.** The Vlaamse Codex Ruimtelijke Ordening (enforcement; saved and read on 6 December 2026, fourth reading); the Brussels decree under COBAT art. 194/2 and the CoDT's regulatory part on notices; any Brussels rule on cable and pipe plans; municipal rules when a pilot names its municipality.
- **Withholding and payroll.** Income Tax Code art. 354 (and arts. 400 to 408 before 2020, only for older payments); the text that sets 30 October 2026 and the index notice for royal decree no. 38; RSZ's policy on the use of the databases (art. 12, § 4); the BillRetainment contract v2.1; ~~the PC 124 agency-work agreement of 4 December 2014 and its binding decree (item 89)~~ (both saved; the decree of 26 October 2015 read on 6 December 2026, third reading); an official source for travel scales A and B; payroll tax scales and any rounding rule.
- **Receipts and invoices.** Income Tax Code art. 315bis; ~~the Act of 18 December 2025 itself (arts. 91, 96 and 97)~~ (saved and read on 6 December 2026, third reading: arts. 91, 92, 96, 97 and 101); royal decree no. 3, arts. 6, 9 and 11 as now in force; the royal decree executing Economic Law Code arts. III.82 to III.95; VAT Directive arts. 244 to 249; Regulation (EU) 2024/1183; any FOD Financiën circular on electronic storage, digitised receipts or art. 315 derogations.
- **Building contracts.** Old Civil Code art. 2270; the French text of the Act and Book 7; Chamber documents 56-0743 (memorandum and committee report, for art. 49); Civil Code Book 5 (arts. 5.74, 5.83, 5.110, 5.203, 5.225) (saved since, [fifth reading](legal-analysis-2026-12-06.md#fifth-reading-texts-the-owner-saved), in a text to 1 July 2024 that lacks the changes of the Act of 22 July 2026, among them to art. 5.74; a fresh copy is still needed); any royal decree under art. 44; current consolidated Breyne Act, Acts of 31 May 2017 and 9 May 2019, and a later Breyne royal decree of 21 October 1971.
- **Not texts, but the only things that settle the open halves.** RSZ's written answers (questions 5, 11 to 15 and 17 in [questions for RSZ](questions-for-rsz.md), and R2), FOD Financiën's and RSVZ's answers on advances, credit notes, proof and the account, one payroll office's review of an export, and a simulation run with a registered company's access for CIaO and Catena, including an agency worker with and without the agency declared and a posted agency worker with an L1 number.
