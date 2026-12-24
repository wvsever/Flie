# Site papers: BC54, BC56 and BC61

[Back to the analysis of 24 December 2026](../open-items-analysis-2026-12-24.md)

One of seven subagent reports, kept as written. An AI reading, not legal advice, and not checked by a specialist. Only the points listed in the analysis were checked a second time.


24 December 2026, repo `f645009c`. Read-only; nothing built. Unmarked = FACT with source; INFERENCE and UNKNOWN are named. (†) = read only through the fetch tool's copy or summary; save the source before relying on it.

## BC61 — Fire permission. BUILD NOW (S/M)

**Blocker resolved.** The [federal labour ministry](https://werk.belgie.be/nl/themas/welzijn-op-het-werk/algemene-beginselen/werken-met-derden) says the outside-company chapter "is wel van toepassing op" building works "die worden uitgevoerd door een enkele aannemer (zonder onderaannemer) in de inrichting van de opdrachtgever-werkgever die er werknemers tewerkstelt" and not part of a larger multi-contractor site. It matches art. 2, § 2, 3° of the decree of 25 January 2001. Limits:
- The customer must employ workers there (Act, art. 8).
- Section VI of the 2001 decree still applies, so other site advice stays on.

**Who does what.** The customer gives fire-risk information and decides on permission (Code III.3-27/28). The document holds place, kind of work, risk analysis, measures and the contractor's extra measures. Customer, its prevention adviser and contractor sign; the contractor gets a copy. The contractor tells its own risks and passes the customer's information to its crew and subcontractors (Act, art. 10).

**Insurers' practice, not law:** [Ethias](https://www.ethias.be/pro/pdf/2021_02_Infofiche_Vuurvergunning.pdf) suggests a check 30–60 minutes after work; [KBC](https://kbc.com/content/dam/kbccom/doc/other/security/FORM_verh_brandrisic_nl.pdf) one day's validity and two hours' watching. The Code sets neither. Flie prints empty lines, no default.

**Fields** (per work order): business stays in use; customer employs people there (yes/no/unknown); can cause fire; kind (welding, cutting, grinding, soldering, open flame, other); our risks; our measures; days sent, information received, passed to crew, signed copy received; valid from/until; paper's location.

**Screens:** order card (two taps, then the rest); one-page sheet NL/FR/EN with our part filled and the customer's part empty; ready-to-start question for office and site supervisor.
**First slice:** those three. **Later:** covering letter, customer's instructions into crew messages, photo of the signed copy.
**Tests:** private house; no or unknown employees; second contractor; signed after start; validity ending the day before; shift still publishes.
**Personal data:** pen signatures on paper only. The photo is a setting, off by default. UNKNOWN: whether an electronic signature suffices.
**Reuse:** `backend/src/domain/site-safety-records.ts`, `backend/src/application/ready-check.ts`, `crew-messages.ts`, `frontend/src/app/pages/ready-check-rules.ts`.
**Correct the page:** replace "inference" by the ministry's text; add "customer employs workers".

## BC56 — Installer notices. BUILD NOW for Flanders (M); BUILD WITH LIMITS for Brussels and Wallonia (M)

| Place | Installer's own duty? | Channel |
|---|---|---|
| Flanders: solar, battery | Yes, monthly; the customer has a separate duty | Mijn Fluvius |
| Flanders: charging point | None found; customer declares from 5 kVA | Mijn Fluvius |
| Flanders: heat pump | Not in the monthly list; no rule found | — |
| Flanders: oil boiler | Yes, quarterly | VEKA web tool |
| Brussels: solar, battery, heat pump, charger | Yes, shared with the network user | Sibelga forms |
| Wallonia | None found; the customer declares | operator's form |

**Fluvius** ([page](https://partner.fluvius.be/nl/installateurs/zonnepanelen)): "Je bent als installateur wettelijk verplicht om elke installatie te melden". Only a full notice in the customer's name frees the customer; after a partial or CSV notice "De klant moet ook hier nog een aanmelding doen."

[CSV, 14 columns](https://partner.fluvius.be/nl/installateurs/installaties-in-bulk-melden): EAN, type, national register number, VAT number, name, first name, e-mail, phone (e-mail or phone required), date in service, inspection date, inspector's VAT number, report number, inverter kVA, panels kWp. It is described for solar only; batteries go one by one. It lacks three of the Energy Decision's nine facts: installation address, new/extension, usable capacity. UNKNOWN: exact headers (I saw a 2022 picture); one trial upload settles it, since Fluvius reports errors first.

**[VEKA](https://www.vlaanderen.be/informatie-voor-verwarmingsprofessionals/meldingsplicht-voor-installateurs-van-stookolieketels)** (†): "Melding Centrale Stooktoestellen"; date, place, installer. Second-hand boilers and boiler bodies count. No calendar day. UNKNOWN: file upload.

**Brussels:** art. 2.5 says both "dertig dagen na de indienststelling" and "voorafgaand aan de indienststelling". Both carry decision 305's brackets (18 December 2024), so neither is older; that decision explains the change to 30 days. Arts. 3.25, § 7 (production) and 3.71, § 3 ("opslagpunt") also want notice before installation. Flie shows both moments and picks neither. Forms: [battery](https://www.sibelga.be/en/connections-meters/renewable-energy/home-batteries/battery-declaration) (EAN, kWh, certificate, diagram), [heat pump](https://www.sibelga.be/en/connections-meters/renewable-energy/heat-pumps) (EAN, kW, type). Charger form fields: not seen.

**Wallonia:**
- Charger: "Le client actif disposant d'un point de recharge est tenu de déclarer sa mise en service ou hors service" ([art. 35octies, § 8](https://etaamb.openjustice.be/fr/decret-du-05-mai-2022_n2022033591) †; 2022 text, later changes not checked). [ORES](https://www.ores.be/particulier/declarer-borne) is online; [AIEG](https://www.aieg.be/app/uploads/2023/07/FORMULAIRE-Declaration-Borne-de-recharge.pdf) and [AIESH](https://aiesh.be/static/docs/Declaration_borne_de_rechargement_V1.0.pdf) ask EAN, date, make, model, serial number, kW, use, one/two-way, installer. RESA's site refused; fields UNKNOWN.
- Solar/storage up to 10 kVA: [form 2.00](https://energie.wallonie.be/servlet/Repository/formulaire-unique-up-10-kva-version-2-00.pdf?ID=88817) (†). The customer applies; the installer signs its own section, with certificate number.
- [New technical regulation](https://www.cwape.be/sites/default/files/cwape-documents/CD-26h27-CWaPE-1284-D%C3%A9cision%20d'approbation%20du%20RTDE%20&%20annexes_site_1.pdf), art. I.15 (†): the network user informs the operator "avant la mise en service", including heat pumps from 4 kWth. UNKNOWN: whether in force.

**Fields** (several per order): device; new/extension; EAN; installed and in-service dates; kVA, kWp, kWh, kW; make, model, serial number; inspection date, report and inspector's VAT number; customer's name, e-mail or phone, or VAT number; route (own list / in customer's name / customer declares); sent on, reference.

**Screens:** "Installed equipment" on the order; "Notices to send" (Fluvius by month, VEKA by quarter) with gaps, copy, CSV, official link, "sent on".
**Printout:** customer sheet "What you still have to declare", pre-filled. This is the main help in Wallonia.
**First slice:** Flanders plus customer sheet. **Later:** Brussels, Wallonia, ready-to-start note.
**Tests:** month and quarter edges; 17-digit EAN; EAN stays text; e-mail only; battery listed but not in the CSV; cell starting with `=`; change after "sent".
**Personal data:** customer name, contact, EAN. Never store the national register number: the column stays empty and the page says why. Setting off by default, with years to keep; administrators only.
**Reuse:** `frontend/src/app/pages/work-orders.ts`, `premium-sheet.ts` (print), `shared/trip-csv.ts`, `shared/enterprise-number.ts`, `backend/src/domain/company-choices.ts`.
**Correct the page:** Flemish portal exists; Brussels "older" is wrong; Wallonia is "the customer declares"; VEKA needs date and installer; add kWp and contact.

## BC54 — Before-the-start record. BUILD WITH LIMITS (L, three slices)

**Road rules:**
- Brussels art. 90: the applicant enters photos in the government's computer system. Photos in Flie alone do not do that.
- Wallonia art. 31: only if disputed; made by coordinator or permit holder with the road manager present. If one side cannot, a one-sided record counts and a copy is sent.
- Ghent art. 27: optional; invite the city a week ahead; dated photos, client, file number, signatures. Without it good condition is presumed, but category 3 works take the state of the surroundings.

**Neighbour's land** (Civil Code 3.67, § 2): prior notice, necessity, least harmful way, compensation. No form or period; the right is the neighbouring owner's, so the client signs.

**Privacy:** GDPR art. 6(1)(f) allows processing for a legitimate interest after weighing; art. 14 asks to inform people, except for disproportionate effort. INFERENCE: evidence of condition can be such an interest, and a photo tied to an address can be personal data. UNKNOWN: no Belgian decision on condition photos or official period found. The administrator sets the years.

**Fields:** round (site, before/after, date, taken by, remarks, invited, present, signed copy, keep until); photo (place line, remark, taken, received); access (address, purpose, days, area used, protection, sent, answer, restored).
**Settings, off by default:** function; years to keep; interiors allowed. Single photos can be deleted.
**Printouts:** report with permit reference and signatures; invitation; access notice; privacy note for the neighbour.
**Slices:** (1) before round, offline, report, invitation, retention; (2) access notice; (3) after round side by side, zip for Brussels, region lines, ready-to-start questions.
**Tests:** six offline photos arrive once; start 8 March gives 1 March in Wallonia; no planned shift; keep-until edges; budget full; another site's supervisor; archived site.
**Reuse:** order photos accept only the assigned worker (ADR 0010), so add a table. Follow `backend/src/application/snags.ts`, `domain/photos.ts`, `frontend/src/app/offline/photo-queue.ts`, `shared/photo-resize.ts`, `shared/zip.ts`, `pages/start-notices-rules.ts`. Retention needs its own rule.
**Correct the page:** Brussels upload; Walloon joint presence; Ghent category 3, and its regulation covers infrastructure works, not the example's renovation.

## Ranking

1. BC61 first slice
2. BC56 Flanders and customer sheet
3. BC54 before round
4. BC56 Brussels and Wallonia
5. BC54 access notice, then after round

Each needs its ADR. None needs to wait for a specialist while it stays advice.
