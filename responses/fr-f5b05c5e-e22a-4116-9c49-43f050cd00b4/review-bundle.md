# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written. Digest-bearing claims and limitations remain intact and may contain prior reviewer commentary; never attest blindness after seeing such conclusions.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 13.9,
  "detail": "run by the remote factory executor at f7bb6791c566f22b119011d87b05871b85023a2e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at f7bb6791c566f22b119011d87b05871b85023a2e"
 }
]
```

## lk-229f4b3e-5c85-4d95-83c0-596c519e4a51

- inputSha256: `67b2dd9be64a130f903e2bf6f91ba4947b37dd5f95703ecf65e757d5f5e3de31`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-361c3634d533370540abf974 (context), flemish-vlarem-ii-1995/p-b9c4db29fbf26b73d8432dc2 (cited), flemish-vlarem-ii-1995/p-a9cfcd2b9dbb68fb6ec57196 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-fe63b1fb2b5080806ac03053 (context), flemish-vlarel-2010/p-b28a630f39ac98c06d9a1b48 (context), flemish-vlarel-2010/p-bdb3167304c98d66eb7e1e69 (cited), flemish-vlarel-2010/p-80e28e756395ad9c5ef71178 (cited), flemish-vlarel-2010/p-a503433ca2eae0bdb00a12de (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-229f4b3e-5c85-4d95-83c0-596c519e4a51","kind":"obligation","title":"VLAREM II art. 6.8.2.1 (version from 5 September 2016; section 6.8.2, non-classified stationary fire-protection equipment): installation, maintenance, repair and decommissioning, leak checks and recovery of fluorinated greenhouse gases or ozone-depleting substances in such equipment may only be done by a fire-protection technician recognised under VLAREL art. 6, 2°, f); for installation, maintenance, repair and decommissioning the technician's company must also be recognised under VLAREL art. 6, 7°, c); for equipment with fluorinated greenhouse gases only, a person enrolled in training may work under a recognised technician's supervision for at most one year from enrolment, and manufacturing and repair at the manufacturer's sites are outside the technician requirement; VLAREL art. 57 exempts temporary and incidental service providers from another EEA state or Belgian region from prior technician recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-814a94a09a6922dd4e00b772","quote":"Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-814a94a09a6922dd4e00b772","quote":"6.8.2.1. (05/09/2016 - ...)"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-bdb3167304c98d66eb7e1e69","versionStart":"2013-05-03","quote":"§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-80e28e756395ad9c5ef71178","versionStart":"2013-05-03","quote":"§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :\n1° een bewijs van de nationaliteit van de dienstverrichter;\n2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;\n3° een bewijs van beroepskwalificaties."},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;"}],"actor":{"text":"Technicians and companies working on non-classified stationary fire-protection equipment containing fluorinated greenhouse gases or ozone-depleting substances (section 6.8.2 of VLAREM II; classified equipment falls under art. 4.4.8.1).","evidenceIds":["e1","e7"]},"action":{"text":"Have installation, maintenance, repair, decommissioning, leak checks and gas recovery done only by a recognised fire-protection technician, employed by a recognised fire-protection company for installation, maintenance, repair and decommissioning.","evidenceIds":["e1","e6","e2","e3"]},"conditions":[{"text":"Scope: section 6.8.2 of VLAREM II, non-classified stationary fire-protection equipment with fluorinated greenhouse gases or ozone-depleting substances; the company recognition of the second paragraph applies only to installation, maintenance, repair and decommissioning, not to leak checks or recovery.","evidenceIds":["e7","e1","e3"]}],"exceptions":[{"text":"For equipment with fluorinated greenhouse gases only (not ozone-depleting substances): a person holding proof of enrolment in training for the certificate of VLAREL art. 17/2, 2°, working under the supervision of a recognised fire-protection technician, for at most one year from enrolment; proof of enrolment is shown to the supervising authority on request.","evidenceIds":["e4"]},{"text":"Manufacturing and repair at the manufacturer's sites of containers or associated parts of stationary fire-protection equipment with fluorinated greenhouse gases.","evidenceIds":["e5"]},{"text":"Technician recognition only (VLAREL art. 57): a service provider established in another EEA state or in another Belgian region, who has a demonstrable professional qualification giving access there to the profession of technician of VLAREL art. 6, 2° (which lists the fire-protection technician in f)), is exempt from obtaining prior recognition for the temporary and incidental exercise of that profession. Art. 57 does not mention the company recognition of art. 6, 7°, c), so it is not recorded as lifting that requirement.","evidenceIds":["e9","e11"]},{"text":"Persons using the art. 57 exemption notify the competent department beforehand, by a written declaration, that they will provide the services in the Flemish Region. The declaration contains the data on insurance cover or similar protection for professional liability, and comes with proof of nationality, an attestation of lawful establishment in a member state for the activity and of no (even temporary) ban on practising when it is issued, and proof of professional qualifications.","evidenceIds":["e10"]}],"timing":[{"text":"The trainee exemption lasts at most one year from the date of enrolment and ends when the person obtains recognition.","evidenceIds":["e4"]},{"text":"Article version from 5 September 2016, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e8"]},{"text":"VLAREL art. 6, 2°, f), is quoted from the version of 11 to 31 December 2026 and has the same wording in the version from 1 January 2027.","evidenceIds":["e11","e12"]},{"text":"The written declaration under VLAREL art. 57, § 2, is made before the services are provided.","evidenceIds":["e10"]}],"limitations":["The article still cites Regulation (EU) No 517/2014 and Regulation (EC) No 1005/2009 (see the currency line below). The saved VLAREL art. 6, 2°, f) and 7°, c) (versions up to 1 January 2027) name the fire-protection technician and company 'as stated in art. 4.4.8.1 or art. 6.8.2.1 of VLAREM II'. Art. 4.4.8.1 is the parallel rule for classified installations (lk-a245564b-46e0-4d9c-8d19-f45488971268). The recognition conditions of VLAREL are not claimed here.","Archived Codex Vlaanderen text of VLAREM II (flemish-vlarem-ii-1995); the passage has no version ID. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows art. 6.8.2.1 still in the version from 5 September 2016, word for word the same. Later amendments and the authentic Belgian Official Gazette publication were not verified.","LR5 improvement 2026-12-16 (currency of EU references): Regulation (EU) 2024/573, art. 37(1) and (5), repealed Regulation (EU) No 517/2014 and reads references to it under the correlation table of its annex X, which maps art. 4 (leak checks) to art. 5 of Regulation 2024/573 (eu-f-gas-regulation-2024-573); the EU leak-check thresholds and frequencies are not restated here. Whether Regulation (EC) No 1005/2009, cited for ozone-depleting substances, has been replaced (the wave notes name Regulation (EU) 2024/590) could not be verified because that regulation is not archived; the current ODS reference stays unknown. The Flemish text itself was not amended to the new references.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found that the title extended the company recognition to leak checks and recovery and the trainee exemption to ozone-depleting substances; the title now follows the action and exceptions, and the non-classified scope of section 6.8.2 is stated with the Codex heading. Quotations re-checked against the archived text.","VLAREL art. 57 does not define 'temporary and incidental'; whether a given provider's activity qualifies is UNKNOWN. This exemption is separate from the recognition by right of holders of a valid certificate from another Belgian region or EEA state (VLAREL art. 32, § 2, 8°, b), read in passage p-dc930ebbf9c2aa058e2e4f90), which is not claimed here. VLAREL (flemish-vlarel-2010) is an archived Codex Vlaanderen consolidation without version IDs; art. 57 is shown from 3 May 2013 without an end date. Later amendments and the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23 (review findings of claude-20261223-rv947): added the VLAREL art. 57 exemption with its conditions. This revision is not yet independently reviewed.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-29ea9932-3392-4318-b95b-95d4acf12d4c

- inputSha256: `d6516d7d3308545414b18a17dcf389e6cd39e888864ace2c3098bbdf6e00eac2`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-29ea9932-3392-4318-b95b-95d4acf12d4c","kind":"obligation","title":"VLAREL art. 53/7, 8° (wording from 26 November 2022): a recognised refrigeration company does what is necessary for the recycling, reclamation or destruction of fluorinated greenhouse gases when a cylinder containing that greenhouse gas must be disposed of","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Do what is necessary for the recycling, reclamation or destruction of the fluorinated greenhouse gases.","evidenceIds":["e3"]},"conditions":[{"text":"Trigger: a cylinder containing that fluorinated greenhouse gas must be disposed of.","evidenceIds":["e3"]}],"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]}],"limitations":["Point 8° names only fluorinated greenhouse gases, not ozone-depleting substances, and only the case where a cylinder with that gas must be disposed of. Other duties for recovered gases or waste are not covered here.","Point 8° does not say when a cylinder must be disposed of or which of the three treatments to choose; both are UNKNOWN.","The parallel duty of the recognised refrigeration technician is in lk-e42e3712-a434-4791-9bef-c9c32a96ee9d (art. 40/1).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the duty of art. 53/7, 8°, for fluorinated greenhouse gases in a cylinder to be disposed of. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the duty of art. 53/7, 8°, for fluorinated greenhouse gases in a cylinder to be disposed of."}]}
```

## lk-321b50e7-4590-42b1-a1cf-13bb53df0368

- inputSha256: `a9d7ef6b3dd5d7d3bd4ef80242fa25f29e07f6faf6ce6274a51691bcb725955f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5ad147a377f2db4c0ea67b11 (context), flemish-vlarem-ii-1995/p-f289fe1ffb5ee0adb958e3b1 (cited), flemish-vlarem-ii-1995/p-af0b0f3ae797ef9bb50013eb (context), flemish-vlarem-ii-1995/p-5e16bd475214ec7e16606597 (context), flemish-vlarem-ii-1995/p-96c670cf8f08b43a3ea7fe58 (cited), flemish-vlarem-ii-1995/p-da4e59eb4615ddfcd60b4639 (context), flemish-vlarem-ii-1995/p-f6be92769453c9643f4fb0e2 (context), flemish-vlarem-ii-1995/p-7f587e773f780f5c9fe9d66f (cited), flemish-vlarem-ii-1995/p-f3480a381e2960978446f584 (context), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (context), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-2702ff6500bc7729fde75136 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-82e2324f091af20bf5896c75 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-d55750e867263f90b6dff745 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-5c0d9e370c39e0b3a60adb8a (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-b9250e64cd084b951f8e0775 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-12b7640fec58a742f7080d15 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-321b50e7-4590-42b1-a1cf-13bb53df0368","kind":"obligation","title":"VLAREM II art. 5.16.3.3, § 3, 1°-3° (version from 1 January 2026): operations on refrigeration installations or heat pumps where refrigerant may escape are done by competent refrigeration technicians; the necessary precautions are taken so that escaping refrigerant does not hinder the neighbourhood or pollute the environment; installations are maintained to EN 378 or an equivalent code of good practice and regularly examined by a competent technician, leaks are repaired immediately followed by a new leak-tightness check, and results are entered in a register available to the supervising official; the permit may set the modalities and frequency of the examinations","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f289fe1ffb5ee0adb958e3b1","versionStart":"2026-01-01","quote":"ART. 5.16.3.3. (vanaf 2026-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-96c670cf8f08b43a3ea7fe58","versionStart":"2026-01-01","quote":"3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7f587e773f780f5c9fe9d66f","quote":"De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-82e2324f091af20bf5896c75","versionStart":"2026-01-01","quote":"1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-b9250e64cd084b951f8e0775","quote":"5.16.3.3. (01/01/2026 - ...)"}],"actor":{"text":"Operator of the refrigeration installation or heat pump and the refrigeration technicians working on it.","evidenceIds":["e2","e3","e5"]},"action":{"text":"Has operations where refrigerant may escape done by competent technicians; takes the necessary precautions so that refrigerant escaping during a repair, a leak or a relief-valve discharge cannot hinder the neighbourhood or pollute the environment; maintains the installation to EN 378 or an equivalent code of good practice, with regular examinations by a competent technician depending on use; repairs detected leaks immediately with a new leak-tightness check; and records the results in a register open to the supervising official.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Section 5.16.3 applies to the classified establishments of sub-rubric 16.3 of the classification list. Art. 6.8.1.2, fourth subparagraph, applies § 3, 1° to 3°, also to fixed non-classified refrigeration installations and heat pumps using fluorinated greenhouse gases or ozone-depleting substances, except hermetically sealed systems of 500 W installed motive power or less.","evidenceIds":["e5","e6","e7"]},{"text":"The environmental permit may specify the modalities and frequency of the examinations.","evidenceIds":["e4"]}],"timing":[{"text":"Leaks: repairs immediately on detection; examinations regularly depending on use. Article version from 1 January 2026.","evidenceIds":["e3","e1"]},{"text":"The version from 1 January 2026 is still the one listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e8","e9"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); article 5.16.3.3 is shown in the version 'vanaf 2026-01-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 shows the same version and the same wording of § 3, 1° to 3°. Later amendments and the Belgian Official Gazette were not checked.","Article 5.16.3.3 sits in section 5.16.3 of VLAREM II, for classified installations (rubric 16.3). For fixed non-classified installations with fluorinated greenhouse gases or ozone-depleting substances, § 3, 1° to 3°, and §§ 4 to 8 apply through art. 6.8.1.2, fourth subparagraph (lk-d21f2907-e579-4274-b4ee-6bf044251d45), and the technician and company requirements are in art. 6.8.1.1 (lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69). How the permit rule of 3° works for an installation without an environmental permit is not stated and is UNKNOWN. The EU F-gas rules apply in parallel. Whether a given installation is classified was not assessed.","'Competent refrigeration technician' (bevoegde koeltechnicus) is a defined term of art. 1.1.2 (p-4ca230b1b45025fe312cb2ee, version from 12 December 2026, read as context): a technician designated by the operator or by the refrigeration company. For stationary installations with fluorinated greenhouse gases or ozone-depleting substances, § 1bis of the same article also requires a recognised refrigeration technician with a certificate of the matching category and a recognised refrigeration company (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c); this proposition does not repeat that requirement.","§§ 6 to 8 add the 14-day repair deadline, leak-loss limits and logbook (separate propositions). Under § 5 (p-407d00c046de4acd9048f66a) they apply to installations with a nominal refrigerant charge of 3 kg or more of ozone-depleting substances, and to installations with fluorinated greenhouse gases of 5 t CO2-eq or more; labelled hermetically sealed installations below 10 t CO2-eq (fluorinated gases) or 6 kg (ozone-depleting substances) are excluded.","§ 3, 1° to 3°, is kept in one record: it is one maintenance paragraph for the same operator and installation, points 2° and 3° concern the same examinations, and art. 6.8.1.2 refers to the three points together. § 3, 4° (inspection of air-conditioning systems above 70 kW) is not covered here.","LR5 improvement 2026-12-23 (review findings of claude-20261223-rv947): added the equivalent code of good practice, moved the precautions from the conditions to the action, stated the extension to non-classified installations and the 3 kg threshold of § 5, and replaced the reference to the split record lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd. It also answers the earlier findings of run-lr5-opus-w16-b729-a and -b. This revision is not yet independently reviewed.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69

- inputSha256: `b7c29ae45f3ae299c22d86109570d88f8949a28321241ea8a9af093486a6a260`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-81b6bad31d0cf4cf49f9650f (context), flemish-vlarem-ii-1995/p-47b41c6dcc4cef7f7b796aea (cited), flemish-vlarem-ii-1995/p-9d383e2397d2f6602ebad21a (cited), flemish-vlarem-ii-1995/p-36e238dc91ad289c98f8ff58 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-59d3933244af80437ad06d9b (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context), flemish-vlarel-2010/p-b28a630f39ac98c06d9a1b48 (context), flemish-vlarel-2010/p-bdb3167304c98d66eb7e1e69 (cited), flemish-vlarel-2010/p-80e28e756395ad9c5ef71178 (cited), flemish-vlarel-2010/p-a503433ca2eae0bdb00a12de (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69","kind":"obligation","title":"Work on non-classified stationary refrigeration installations and heat pumps (VLAREM II art. 6.8.1.1, section 6.8.1, wording from 26 November 2022): installation, maintenance, repair, decommissioning, leak checks and recovery of fluorinated greenhouse gases or ozone-depleting substances may be done only by a refrigeration technician recognised under VLAREL with a certificate of the matching category; for installation, maintenance, repair and decommissioning the technician's company must also be recognised as a refrigeration company; for installations with fluorinated greenhouse gases only, a registered trainee may work for at most two years under a certified technician's supervision; four exemptions of art. 6.8.1.1, including the trainee exemption, lift only the technician requirement, and VLAREL art. 57 exempts temporary and incidental service providers from another EEA state or Belgian region from prior technician recognition; hermetically sealed refrigeration systems of 500 W installed motive power or less are outside chapter 6.8 (art. 6.8.1.2)","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :\n1° installatie, onderhoud, reparatie en buitendienststelling;\n2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;\n3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-47b41c6dcc4cef7f7b796aea","versionStart":"2022-11-26","quote":"Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9d383e2397d2f6602ebad21a","versionStart":"2022-11-26","quote":"De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-51bbddf11ef40c0360f1cb2d","quote":"6.8.1.1. (26/11/2022 - ...)"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-bdb3167304c98d66eb7e1e69","versionStart":"2013-05-03","quote":"§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning."},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-80e28e756395ad9c5ef71178","versionStart":"2013-05-03","quote":"§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :\n1° een bewijs van de nationaliteit van de dienstverrichter;\n2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;\n3° een bewijs van beroepskwalificaties."},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;"}],"actor":{"text":"Persons and companies carrying out work on non-classified stationary refrigeration installations or heat pumps containing fluorinated greenhouse gases or ozone-depleting substances (section 6.8.1 of VLAREM II; classified installations fall under art. 5.16.3.3, § 1bis).","evidenceIds":["e1","e2","e8"]},"action":{"text":"Have the listed work done only by a recognised refrigeration technician (VLAREL art. 6, 2°, e) holding a certificate of the matching category; for installation, maintenance, repair or decommissioning, the technician's employer must be recognised as a refrigeration company (VLAREL art. 6, 7°, b).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Covered activities: installation, maintenance, repair and decommissioning; leak checks under art. 4 of Regulation (EU) No 517/2014 and art. 23 of Regulation (EC) No 1005/2009; recovery of the gases. The company recognition applies only to installation, maintenance, repair and decommissioning.","evidenceIds":["e1","e2"]},{"text":"Scope: section 6.8.1 of VLAREM II, non-classified stationary refrigeration installations and heat pumps.","evidenceIds":["e8"]}],"exceptions":[{"text":"Technician requirement of the first paragraph only: for fluorinated greenhouse gases, a person registered for training towards the certificate may do the work under supervision of a certified recognised technician who bears full responsibility, for at most two years from registration; proof of registration on request.","evidenceIds":["e3"]},{"text":"Technician requirement of the first paragraph only: a person recovering ozone-depleting substances (not fluorinated gases) from installations with a nominal refrigerant charge below three kilograms, with proof of suitable training.","evidenceIds":["e4"]},{"text":"Technician requirement of the first paragraph only: a person working on installations that contain fluorinated greenhouse gases but no ozone-depleting substances and who meets the condition of art. 3(3) of Implementing Regulation (EU) 2015/2067.","evidenceIds":["e6"]},{"text":"Technician requirement of the first paragraph only: manufacturing and repair activities at the manufacturer's sites for stationary refrigeration installations or heat pumps with fluorinated greenhouse gases.","evidenceIds":["e5"]},{"text":"Chapter 6.8, including this article, does not apply to hermetically sealed refrigeration systems with an installed motive power of 500 W or less (art. 6.8.1.2, first paragraph). The other rules of art. 6.8.1.2 are in lk-ab06291e-62fb-4c21-a646-8309e070764b (CFC and halon prohibition), lk-7f2f0cab-1e65-4283-b610-ae50d6195315 (operations before commissioning) and lk-d21f2907-e579-4274-b4ee-6bf044251d45 (application of art. 5.16.3.3). EU certification rules are not affected by this Flemish exclusion.","evidenceIds":["e7"]},{"text":"Technician recognition only (VLAREL art. 57): a service provider established in another EEA state or in another Belgian region, who has a demonstrable professional qualification giving access there to the profession of technician of VLAREL art. 6, 2° (which lists the refrigeration technician in e)), is exempt from obtaining prior recognition for the temporary and incidental exercise of that profession. Art. 57 does not mention the company recognition of art. 6, 7°, b), so it is not recorded as lifting that requirement.","evidenceIds":["e10","e12"]},{"text":"Persons using the art. 57 exemption notify the competent department beforehand, by a written declaration, that they will provide the services in the Flemish Region. The declaration contains the data on insurance cover or similar protection for professional liability, and comes with proof of nationality, an attestation of lawful establishment in a member state for the activity and of no (even temporary) ban on practising when it is issued, and proof of professional qualifications.","evidenceIds":["e11"]}],"timing":[{"text":"Trainee exemption lasts at most two years from the date of registration for the training and ends when the person obtains recognition.","evidenceIds":["e3"]},{"text":"Article wording from 26 November 2022, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e9"]},{"text":"VLAREL art. 6, 2°, e), is quoted from the version of 11 to 31 December 2026 and has the same wording in the version from 1 January 2027.","evidenceIds":["e12","e13"]},{"text":"The written declaration under VLAREL art. 57, § 2, is made before the services are provided.","evidenceIds":["e11"]}],"quantities":[{"text":"Ozone-depleting recovery exemption applies below three kilograms of nominal refrigerant charge.","evidenceIds":["e4"]},{"text":"Chapter exclusion for hermetically sealed refrigeration systems of 500 W installed motive power or less.","evidenceIds":["e7"]}],"limitations":["The text still cites Regulation (EU) No 517/2014, Regulation (EC) No 1005/2009 and Implementing Regulation (EU) 2015/2067; see the currency lines below. EU-level F-gas duties are in the eu-f-gas-regulation-2024-573 propositions.","The VLAREL recognition conditions are not claimed here (see the last limitation for the records that state them); Flie could store a technician's certificate and category as the company's own data, not as verified recognition.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows arts. 6.8.1.1 and 6.8.1.2 still in the version from 26 November 2022, word for word the same. Later amendments were not verified against the Belgian Official Gazette.","LR5 improvement 2026-12-16 (currency of EU references): Regulation (EU) 2024/573, art. 37(1) and (5), repealed Regulation (EU) No 517/2014 and reads references to it under the correlation table of its annex X, which maps art. 4 (leak checks) to art. 5 of Regulation 2024/573 (eu-f-gas-regulation-2024-573); the EU leak-check thresholds and frequencies are not restated here. Whether Regulation (EC) No 1005/2009, cited for ozone-depleting substances, has been replaced (the wave notes name Regulation (EU) 2024/590) could not be verified because that regulation is not archived; the current ODS reference stays unknown. The Flemish text itself was not amended to the new references.","LR5 improvement 2026-12-16 (certification references): Implementing Regulation (EU) 2024/2215, art. 11, repealed Implementing Regulation (EU) 2015/2067 and reads references to it under the correlation table of its annex II (art. 3 to art. 3); its art. 3(3) carries the same two exemptions as the old art. 3(3) (brazing, soldering or welding under supervision of a certificate holder; recovery of F-gases from WEEE equipment under 3 kg and under 5 t CO2-eq in permitted premises by trained staff of the permit holder). Its art. 10 lets holders of category I to IV certificates under 2015/2067 keep using them only after upgrading to certificate A1, A2, D or E respectively; how the Flemish 'certificate of the matching category' maps to the new types was not verified (eu-fgas-certification-implementing-regulation-2024-2215).","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found the art. 6.8.1.2 chapter exclusion for hermetic systems of 500 W or less missing and the title extending the company recognition to leak checks and recovery and the trainee exemption to ozone-depleting substances; the exclusion is added with its quotation, the title follows the action and exceptions, the non-classified scope is stated with the Codex heading and the joined exception is split in two. Quotations re-checked against the archived text.","The four exemptions of art. 6.8.1.1 each say that 'het eerste lid' does not apply. The company recognition of the second paragraph is therefore not lifted by them; how it applies where an exempted person works is not stated in the article and is UNKNOWN.","VLAREL art. 57 does not define 'temporary and incidental'; whether a given provider's activity qualifies is UNKNOWN. Art. 57 exempts from obtaining the recognition; it does not say whether the provider must still hold the certificate of the matching category that VLAREM II names next to the recognition, so that is UNKNOWN. This exemption is separate from the recognition by right of holders of a certificate from another Belgian region or EEA state (VLAREL art. 32, § 2, 7°, b); see lk-253a81e8-61cd-470c-af0b-98a65d0cf544). VLAREL (flemish-vlarel-2010) is an archived Codex Vlaanderen consolidation without version IDs; art. 57 is shown from 3 May 2013 without an end date. Later amendments and the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23 (review findings of claude-20261223-rv947): added the VLAREL art. 57 exemption with its conditions, limited the four exemptions to the technician requirement and replaced the reference to the split record lk-14e59202-e1ac-4b42-819b-5a57e5f78cdd with its successors. This revision is not yet independently reviewed.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked.","The VLAREL side (source flemish-vlarel-2010) was read later: recognition by right of refrigeration technicians per category, their registrations to the owner, the five-yearly actualisation exam, and the refrigeration company's conditions, five-year records and leak-loss notices are in lk-253a81e8-61cd-470c-af0b-98a65d0cf544, lk-5911cf88-dcb7-4f65-847b-939adb14c723, lk-e42e3712-a434-4791-9bef-c9c32a96ee9d, lk-0235126e-035f-4369-bd17-710737d820c2, lk-6e64fd9e-4903-484f-84f9-84586c33aea3 and lk-a455b0e3-ff92-4e13-aa33-3eec9a48195a."]}
```

## lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2

- inputSha256: `cbc3043290755e1bcb7cbedf400b43f7defb8bd92b92e5c23ac8531dfa3f9e59`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2","kind":"obligation","title":"VLAREL art. 53/7, 5° (wording from 26 November 2022): a recognised refrigeration company shows on request the equipment used to carry out the work covered by the recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Show on request the equipment used in carrying out the work covered by the recognition.","evidenceIds":["e3"]},"conditions":[{"text":"Trigger: a request to see the equipment.","evidenceIds":["e3"]}],"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]}],"limitations":["Point 5° does not say who may make the request or within what time the equipment must be shown; both are UNKNOWN.","The parallel duty of the recognised refrigeration technician is in lk-e42e3712-a434-4791-9bef-c9c32a96ee9d (art. 40/1).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the duty of art. 53/7, 5°, to show equipment on request. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the duty of art. 53/7, 5°, to show equipment on request."}]}
```

## lk-a8dcacc3-07f8-4da1-b071-e05a83298691

- inputSha256: `ade26c3ec121cc2870b04beb43093310eba970ca606defec89b3466c1ab4bc08`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a8dcacc3-07f8-4da1-b071-e05a83298691","kind":"obligation","title":"VLAREL art. 53/7, 7° (wording from 26 November 2022): a recognised refrigeration company does everything possible to prevent leakage of fluorinated greenhouse gases or ozone-depleting substances or to keep it to a minimum","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Do everything possible to prevent leakage of fluorinated greenhouse gases or ozone-depleting substances or to keep it to a minimum.","evidenceIds":["e3"]},"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]}],"limitations":["The text requires 'al het mogelijke' (everything possible): it asks for an effort and does not guarantee that no leak occurs. It does not say which measures are enough; that is UNKNOWN.","The parallel duty of the recognised refrigeration technician is in lk-e42e3712-a434-4791-9bef-c9c32a96ee9d (art. 40/1).","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the leak-prevention duty of art. 53/7, 7°. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the leak-prevention duty of art. 53/7, 7°."}]}
```

## lk-aadae1ff-9227-46c7-9e8e-b62b49af13da

- inputSha256: `bc3161f9cced790c820054f8ec97bee109a3a6d5d8d9c8a5bade74b95ac91e86`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context), flemish-vlarel-2010/p-f7f08c3ed3758e785c6f3f9b (context), flemish-vlarel-2010/p-16e9d3ca9cba3292df37f583 (cited), flemish-vlarel-2010/p-ee93d5869b05ba42c4aeac54 (cited), flemish-vlarel-2010/p-8dd661c83759ed039a3bf548 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aadae1ff-9227-46c7-9e8e-b62b49af13da","kind":"obligation","title":"VLAREL art. 53/7, 6°, with annex 21 (wording from 26 November 2022 and 1 October 2019): a recognised refrigeration company ensures that the refrigeration technician has the necessary equipment, instruments and materials during work requiring recognition on stationary refrigeration installations or heat pumps, including calibrated measuring equipment and at least the annex 21 minimum equipment for the category","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;"},{"id":"e4","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"Minimale technische uitrusting als vermeld in artikel 53/7, 6°"},{"id":"e5","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"| cat. I | cat. II | cat. III | cat. IV"},{"id":"e6","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"manifold met soepele verbindingen | X | X | X"},{"id":"e7","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X"},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X"},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"tweetrapsvacuümpomp | X | X"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"vacuümmeter | X | X"},{"id":"e13","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"zeepoplossing of een vergelijkbaar product | X | X"},{"id":"e14","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X"},{"id":"e15","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"digitale thermometer met contactsonde of infraroodthermometer | X | X"},{"id":"e16","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X"},{"id":"e17","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"elektrische multimeter | X | X"},{"id":"e18","sourceId":"flemish-vlarel-2010","passageId":"p-ee93d5869b05ba42c4aeac54","versionStart":"2019-10-01","quote":"ampèremeter | X | X"},{"id":"e19","sourceId":"flemish-vlarel-2010","passageId":"p-16e9d3ca9cba3292df37f583","versionStart":"2019-10-01","quote":"BIJLAGE 21 (vanaf 2019-10-01)"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Ensure that the refrigeration technician has the necessary equipment, instruments and materials during work requiring recognition on stationary refrigeration installations or heat pumps, including calibrated measuring equipment and at least the equipment of annex 21.","evidenceIds":["e3"]},"conditions":[{"text":"Applies during work requiring recognition on stationary refrigeration installations or heat pumps.","evidenceIds":["e3"]},{"text":"Annex 21, categories I, II and III: manifold with flexible connections; refrigerant recovery unit reaching 0.5 bar absolute after transfer; new or recycled refrigerant cylinder with valid inspection for the gas needed, plus an empty, validly inspected cylinder with double valves suitable for recovery and waste collection; scale.","evidenceIds":["e4","e5","e6","e7","e8","e9"]},{"text":"Annex 21, categories I, II and IV: electronic leak detector.","evidenceIds":["e5","e10"]},{"text":"Annex 21, categories I and II only: two-stage vacuum pump; vacuum gauge; soap solution or similar product; cylinder of inert gas (dry nitrogen, argon or helium) with reducing valve and flow meter; digital thermometer with contact probe or infrared thermometer; brazing set with gas and oxygen pressure regulators and hoses with non-return valves; electric multimeter; ammeter.","evidenceIds":["e5","e11","e12","e13","e14","e15","e16","e17","e18"]}],"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]},{"text":"Annex 21 is quoted in its wording from 1 October 2019.","evidenceIds":["e19"]}],"quantities":[{"text":"Leak detector: detection sensitivity of at least 5 g/year.","evidenceIds":["e10"]},{"text":"Scale: reading accuracy of at least 0.01 kg for cylinders holding less than 30 kg of refrigerant, at least 0.1 kg for cylinders holding 30 kg or more, and at least 0.3% of the refrigerant content for cylinders holding 300 kg or more.","evidenceIds":["e9"]},{"text":"Recovery unit: 0.5 bar absolute after transfer.","evidenceIds":["e7"]}],"limitations":["The categories per item are read from the 'X' columns of the archived plain-text table, which leaves out empty cells at the end of a row. On 23 December 2026 the columns were compared with the HTML table of annex 21 in the Codex Vlaanderen open data (document 1019973, article version 1387539): all 13 rows were the same. That HTML copy is not archived and is not evidence here.","Annex 21 only says 'cat. I' to 'cat. IV'; they are read as the technician's certificate categories I to IV of VLAREL arts. 6, 2°, e), and 40/1, 1°.","Point 6° does not say how often measuring equipment must be calibrated; that is UNKNOWN.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the equipment duty of art. 53/7, 6°, with annex 21. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the equipment duty of art. 53/7, 6°, with annex 21."}]}
```

## lk-e6afef88-0b04-4f34-9208-0fa8d54e6666

- inputSha256: `897bf3d85adb16de5d8d9032047659dfdee40f2c28021dfb8d68128fa5cbb7a4`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995-codex-2026-12-13/p-4c991a069bd967bd2ba75c67 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-f42711f05f4679c5faac87a0 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-0e01702574341aa8190530a2 (context), flemish-vlarem-ii-1995/p-dc0441e31a57ebdf7cfb59b3 (context), flemish-vlarem-ii-1995/p-cc02c977cf5ad294cfc2ca20 (cited), flemish-vlarem-ii-1995/p-e1bce604a095c9d9da21b6d6 (context), flemish-vlarem-ii-1995/p-16c9e0023593f4500d38f76d (cited), flemish-vlarem-ii-1995/p-1c8b3578ede7a198e7bdfb3b (context), flemish-vlarel-2010/p-b28a630f39ac98c06d9a1b48 (context), flemish-vlarel-2010/p-bdb3167304c98d66eb7e1e69 (cited), flemish-vlarel-2010/p-80e28e756395ad9c5ef71178 (cited), flemish-vlarel-2010/p-a503433ca2eae0bdb00a12de (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e6afef88-0b04-4f34-9208-0fa8d54e6666","kind":"obligation","title":"VLAREM II art. 5.2.2.5bis.2, third to seventh paragraphs (version from 1 October 2019; subsection 5.2.2.5bis, installations storing and treating waste electrical and electronic equipment): fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations may only be recovered by a refrigeration technician recognised under VLAREL art. 6, 2°, e) holding a certificate of the matching category; for installations with fluorinated greenhouse gases only, a trainee enrolled for that certificate working under a recognised technician's supervision for at most two years, and a person meeting art. 3(3) of Implementing Regulation (EU) 2015/2067, are exempt; a trained person recovering only ozone-depleting substances from installations under 3 kg, and manufacturing and repair at the manufacturer's sites for F-gas installations, are also exempt; VLAREL art. 57 exempts temporary and incidental service providers from another EEA state or Belgian region from prior technician recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-f42711f05f4679c5faac87a0","quote":"Subafdeling 5.2.2.5bis. Inrichtingen voor het opslaan en behandelen van afgedankte elektrische en elektronische apparaten, batterijen en accu's (ing. BVR 3 mei 2019, art. 51, I: 1 oktober 2019)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-cc02c977cf5ad294cfc2ca20","versionStart":"2019-10-01","quote":"wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire koelinstallaties mogen alleen teruggewonnen worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is vaneen certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de terugwinning. Die vrijstelling van de erkenningsverplichting is gedurende maximaal twee jaar, vanaf de datum van de inschrijving voor de opleiding, toegestaan en vervalt als de persoon een erkenning als koeltechnicus voor de overeenkomstige categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een inschrijvingsbewijs voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon voldoet aan de voorwaarden, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing als de persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties met een nominale koelmiddelinhoud van minder dan drie kilogram op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-16c9e0023593f4500d38f76d","versionStart":"2019-10-01","quote":"Het derde lid is niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties met gefluoreerde broeikasgassen."},{"id":"e8","sourceId":"flemish-vlarel-2010","passageId":"p-bdb3167304c98d66eb7e1e69","versionStart":"2013-05-03","quote":"§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning."},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-80e28e756395ad9c5ef71178","versionStart":"2013-05-03","quote":"§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :\n1° een bewijs van de nationaliteit van de dienstverrichter;\n2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;\n3° een bewijs van beroepskwalificaties."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;"},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;"}],"actor":{"text":"Person recovering fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations in an installation of subsection 5.2.2.5bis, and the operator of that installation.","evidenceIds":["e3","e1"]},"action":{"text":"Recover the gases only as, or through, a VLAREL-recognised refrigeration technician (art. 6, 2°, e)) holding a certificate of the matching category.","evidenceIds":["e3"]},"conditions":[{"text":"The recovery concerns fluorinated greenhouse gases or ozone-depleting substances from stationary refrigeration installations, within subsection 5.2.2.5bis.","evidenceIds":["e3","e1","e2"]}],"exceptions":[{"text":"For stationary refrigeration installations with fluorinated greenhouse gases only: a person enrolled in a training for the certificate (VLAREL art. 17/1, 2°) who works under the supervision and full responsibility of a recognised, certified technician, for at most two years from enrolment; proof of enrolment is shown on request.","evidenceIds":["e4"]},{"text":"For stationary refrigeration installations with fluorinated greenhouse gases only: a person meeting the conditions of art. 3(3) of Implementing Regulation (EU) 2015/2067.","evidenceIds":["e5"]},{"text":"A person recovering only ozone-depleting substances, not fluorinated greenhouse gases, from installations with a nominal refrigerant charge below three kilograms, with proof of suitable training.","evidenceIds":["e6"]},{"text":"Manufacturing and repair activities at the manufacturer's sites for stationary refrigeration installations with fluorinated greenhouse gases.","evidenceIds":["e7"]},{"text":"Technician recognition only (VLAREL art. 57): a service provider established in another EEA state or in another Belgian region, who has a demonstrable professional qualification giving access there to the profession of technician of VLAREL art. 6, 2° (which lists the refrigeration technician in e)), is exempt from obtaining prior recognition for the temporary and incidental exercise of that profession.","evidenceIds":["e8","e10"]},{"text":"Persons using the art. 57 exemption notify the competent department beforehand, by a written declaration, that they will provide the services in the Flemish Region. The declaration contains the data on insurance cover or similar protection for professional liability, and comes with proof of nationality, an attestation of lawful establishment in a member state for the activity and of no (even temporary) ban on practising when it is issued, and proof of professional qualifications.","evidenceIds":["e9"]}],"timing":[{"text":"The trainee exemption lasts at most two years from the date of enrolment and ends when the person obtains recognition.","evidenceIds":["e4"]},{"text":"VLAREL art. 6, 2°, e), is quoted from the version of 11 to 31 December 2026 and has the same wording in the version from 1 January 2027.","evidenceIds":["e10","e11"]},{"text":"The written declaration under VLAREL art. 57, § 2, is made before the services are provided.","evidenceIds":["e9"]}],"quantities":[{"text":"Ozone-depleting-substance exemption below three kilograms of nominal refrigerant charge.","evidenceIds":["e6"]}],"limitations":["Archived Codex Vlaanderen plain-text VLAREM II (flemish-vlarem-ii-1995), art. 5.2.2.5bis.2 in the version 'vanaf 2019-10-01'. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) lists art. 5.2.2.5bis.2 still from 1 October 2019 with the same wording. Later amendments and the Belgian Official Gazette text were not verified.","Subsection 5.2.2.5bis covers installations for storing and treating waste electrical and electronic equipment, batteries and accumulators (classified installations, Part 5). Relevance to a construction company is low: only where it operates such an installation. Work on customers' refrigeration installations is governed by art. 5.16.3.3, § 1bis (lk-f64d21e3-c05c-452a-a406-279fc0d93d6c) and art. 6.8.1.1 (lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69).","The text cites Implementing Regulation (EU) 2015/2067 under Regulation (EU) No 517/2014. Implementing Regulation (EU) 2024/2215, art. 11, repealed Regulation 2015/2067 and reads references to it under its annex II (art. 3 to art. 3); its art. 3(3) carries the same two exemptions, and its art. 10 lets category I to IV certificates be used only after upgrading to A1, A2, D or E. Regulation (EU) 2024/573, art. 37, repealed Regulation 517/2014. How the Flemish 'certificate of the matching category' maps to the new types was not verified.","LR5 improvement 2026-12-16: split from the compound record lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e, which two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found joining independently triggered duties; this record states the reservation of recovery from stationary refrigeration installations to recognised, certified refrigeration technicians, with its four exceptions limited as in the text (art. 5.2.2.5bis.2, third to seventh paragraphs). Quotations re-checked against the archived text. The original keeps its text and history.","VLAREL art. 57 does not define 'temporary and incidental'; whether a given provider's activity qualifies is UNKNOWN. Art. 57 exempts from obtaining the recognition; it does not say whether the provider must still hold the certificate of the matching category that VLAREM II names next to the recognition, so that is UNKNOWN. This exemption is separate from the recognition by right of holders of a certificate from another Belgian region or EEA state (VLAREL art. 32, § 2, 7°, b); see lk-253a81e8-61cd-470c-af0b-98a65d0cf544). VLAREL art. 6, 2°, e), names art. 5.2.2.5.2, § 9, of VLAREM II and not art. 5.2.2.5bis.2, while art. 5.2.2.5bis.2 itself refers to the technician of art. 6, 2°, e); the exemption is read as covering that technician. VLAREL (flemish-vlarel-2010) is an archived Codex Vlaanderen consolidation without version IDs; art. 57 is shown from 3 May 2013 without an end date. Later amendments and the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23 (review findings of claude-20261223-rv947): added the VLAREL art. 57 exemption with its conditions. This revision is not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-68a804fd-da5e-4a1a-88ae-6ed31cb2199e","evidenceIds":["e1"],"note":"Atomic successor: the reservation of recovery from stationary refrigeration installations to recognised, certified refrigeration technicians, with its four exceptions limited as in the text (art. 5.2.2.5bis.2, third to seventh paragraphs)."}]}
```

## lk-febca227-46b8-43a5-87a1-dba3bbaf7428

- inputSha256: `9bc36014407038a7bdba8c6d6e24dd1509c76b3d042ce7214fc888977721592e`
- dependencyDigests: `{}`
- passages: flemish-vlarel-2010/p-91d68568c345d21405d3046f (context), flemish-vlarel-2010/p-2c390905117a6255981c1902 (cited), flemish-vlarel-2010/p-5b20cf43ad91d55180370518 (cited), flemish-vlarel-2010/p-4e30776d889927fab9d82cd4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-febca227-46b8-43a5-87a1-dba3bbaf7428","kind":"obligation","title":"VLAREL art. 53/7, 9° (wording from 26 November 2022): a recognised refrigeration company informs the staff concerned about new technologies and new relevant environmental legislation on refrigeration installations and heat pumps","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :"},{"id":"e2","sourceId":"flemish-vlarel-2010","passageId":"p-2c390905117a6255981c1902","versionStart":"2022-11-26","quote":"ART 53/7. (vanaf 2022-11-26)"},{"id":"e3","sourceId":"flemish-vlarel-2010","passageId":"p-5b20cf43ad91d55180370518","versionStart":"2022-11-26","quote":"9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;"}],"actor":{"text":"A recognised refrigeration company (VLAREL art. 6, 7°, b)).","evidenceIds":["e1"]},"action":{"text":"Inform the staff concerned about new technologies and new relevant environmental legislation on refrigeration installations and heat pumps.","evidenceIds":["e3"]},"timing":[{"text":"Wording from 26 November 2022, shown without an end date in the archived consolidation.","evidenceIds":["e2"]}],"limitations":["Point 9° sets no frequency, form or deadline for informing staff; these are UNKNOWN.","Archived Codex Vlaanderen consolidation of VLAREL (decree of the Flemish Government of 19 November 2010, source flemish-vlarel-2010, SHA-256 a93b4ad3…), plain text without version IDs; the article heading gives the start date of the cited wording. Later amendments and the authentic text in the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: split from the compound record lk-d89a8541-85ce-4798-be44-40a4ed608cc7, after the ATOMICITY findings of claude-20261223-rv947 and run-lr5-opus-w16-51f5-a and -b; states only the duty of art. 53/7, 9°, to inform staff. Not yet independently reviewed.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, worker or installation is covered, that anyone holds a valid recognition, or that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-d89a8541-85ce-4798-be44-40a4ed608cc7","evidenceIds":["e3"],"note":"Atomic successor: the duty of art. 53/7, 9°, to inform staff."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-361c3634d533370540abf974 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART 6.8.1.3. (vanaf 2016-09-05)
Voor niet-ingedeelde stationaire koelinstallaties gelden de voorwaarden, vermeld in artikel 5.16.3.3, § 3, 4°.
```

### flemish-vlarem-ii-1995 p-b9c4db29fbf26b73d8432dc2 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART 6.8.2.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL.
Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-a9cfcd2b9dbb68fb6ec57196 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART 6.8.3.1. (vanaf 2016-09-05)
De volgende werkzaamheden aan elektrische schakelinrichtingen met gefluoreerde broeikasgassen mogen alleen uitgevoerd worden door een erkende technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° terugwinning van gefluoreerde broeikasgassen.
Het eerste lid is niet van toepassing op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/3, 2°, van het VLAREL, op voorwaarde dat de werkzaamheden uitgevoerd worden onder toezicht van een erkende technicus voor elektrische schakelinrichtingen en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor elektrische schakelinrichtingen als vermeld in artikel 6, 2°, g), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor elektrische schakelinrichtingen met gefluoreerde broeikasgassen.
Het eerste lid is tot 1 juli 2017 niet van toepassing voor de installatie, het onderhoud, de reparatie en de buitendienststelling van elektrische schakelinrichtingen met gefluoreerde broeikasgassen en voor de terugwinning van gefluoreerde broeikasgassen uit andere elektrische schakelinrichtingen dan hoogspanningsschakelaars.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
6.7.1.
6.7.1. (01/01/2013 - ...)
6.7.2.
6.7.2. (01/01/2013 - ...)
6.7.3.
6.7.3. (04/10/2014 - ...)
6.7.4.
6.7.4. (04/10/2014 - ...)
[HOOFDSTUK 6.8. NIET INGEDEELDE INSTALLATIES MET BETREKKING TOT GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (verv. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.0.
6.8.0. (05/09/2016 - ...)
6.8.1.
6.8.1. (05/09/2016 - ...)
6.8.2.
6.8.2. (03/05/2013 - ...)
6.8.3.
6.8.3. (03/05/2013 - ...)
[Afdeling 6.8.1. Niet-ingedeelde stationaire koelinstallaties (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)][en warmtepompen (ing. BVR 24 juni 2022, art. 39, I: 26 november 2022)]
6.8.1.1.
6.8.1.1. (26/11/2022 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
6.8.1.2.
6.8.1.2. (26/11/2022 - ...)
6.8.1.3.
6.8.1.3. (05/09/2016 - ...)
[Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.2.1.
6.8.2.1. (05/09/2016 - ...)
[Afdeling 6.8.3. Niet-ingedeelde elektrische schakelinrichtingen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.3.1.
6.8.3.1. (05/09/2016 - ...)
[Afdeling 6.8.4. Niet-ingedeelde stationaire apparatuur die oplosmiddelen bevat (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.4.1.
6.8.4.1. (05/09/2016 - ...)
[Afdeling 6.8.5. Niet-ingedeelde klimaatregelingsapparatuur in bepaalde motorvoertuigen (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)]
6.8.5.1.
6.8.5.1. (05/09/2016 - ...)
[Afdeling 6.8.6. Niet-ingedeelde koeleenheden op koelwagens en koelaanhangwagens (ing. BVR 16 december 2016, art. 13, I: 1 juli 2017)]
6.8.6.1.
6.8.6.1. (01/07/2017 - ...)
[HOOFDSTUK 6.9. BEHEERSING VAN BODEM- EN GRONDWATERVERONTREINIGING (ing. BVR 20 november 2009, art.43)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fe63b1fb2b5080806ac03053 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
6.9.0.1.
6.9.0.1. (05/03/2010 - ...)
[Afdeling 6.9.1. Winning van grondwater en boringen (ing. BVR 20 november 2009, art. 43)]
6.9.1.1.
6.9.1.1. (06/10/2024 - ...)
6.9.1.1bis.
6.9.1.1bis. (01/10/2019 - ...)
6.9.1.1ter.
6.9.1.1ter. (01/10/2019 - ...)
6.9.1.1quater.
6.9.1.1quater. (06/10/2024 - ...)
6.9.1.2.
6.9.1.2. (05/03/2010 - ...)
6.9.1.3.
6.9.1.3. (06/10/2024 - ...)
6.9.1.4.
6.9.1.4. (08/04/2025 - ...)
Afdeling 6.9.2. lozing in grondwater van huishoudelijk afvalwater
6.9.2.1.
6.9.2.1. (06/10/2024 - ...)
```

### flemish-vlarel-2010 p-b28a630f39ac98c06d9a1b48 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART. 57. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-bdb3167304c98d66eb7e1e69 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning.
```

### flemish-vlarel-2010 p-80e28e756395ad9c5ef71178 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :
1° een bewijs van de nationaliteit van de dienstverrichter;
2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;
3° een bewijs van beroepskwalificaties.
```

### flemish-vlarel-2010 p-a503433ca2eae0bdb00a12de (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART. 91. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART. 6. (vanaf 2026-12-11 tot 2026-12-31)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3° milieucoördinatoren en milieuverificateurs, belast met de validatie van de decretale milieuaudit :
a) milieucoördinatoren als vermeld in artikel 4.1.9.1.2, § 2, 2°, d), van titel II van het VLAREM;
b) milieuverificateurs, belast met de validatie van de decretaal verplichte milieuaudit als vermeld in artikel 4.1.9.2.5, § 3, van titel II van het VLAREM;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.1.2, § 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
```

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-d62194cccf309d6badd7ce17 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART. 6. (vanaf 2027-01-01)
De erkenningen worden ingedeeld in de volgende categorieën :
1° deskundigen :
a) milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM, met betrekking tot een of meer van de domeinen, vermeld in bijlage 4, die bij dit besluit is gevoegd;
b) milieudeskundige in de discipline bodemcorrosie, vermeld in artikel 1.3.1.1, § 1, van titel II van het VLAREM;
c) milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 1.3.1.1, § 2, van titel II van het VLAREM, met betrekking tot een van de deeldomeinen of voor beide :
1) geluid, voor :
a. het uitvoeren van akoestische onderzoeken, het opstellen en begeleiden van saneringsplannen volgens de bijlagen 4.5.2 en 4.5.3 van titel II van het VLAREM en het beproeven of controleren van apparaten en inrichtingen die lawaai kunnen veroorzaken, die bestemd zijn om het lawaai te meten of de hinder ervan te verhelpen;
b. optioneel, het beproeven of controleren van apparaten en inrichtingen die bestemd zijn om het lawaai te dempen of op te slorpen;
2) trillingen, voor het uitvoeren van trillingsmetingen, het opstellen en begeleiden van saneringsplannen en het beproeven of controleren van apparaten en inrichtingen die trillingen kunnen veroorzaken, die bestemd zijn om trillingen te meten of de hinder ervan te verhelpen;
d) MER-deskundige : deskundige voor het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid, met betrekking tot een of meer van de volgende disciplines en deeldomeinen :
1) mens : gezondheid, mobiliteit en ruimtelijke aspecten;
2) biodiversiteit;
3) bodem : pedologie en geologie;
4) water : geohydrologie, oppervlakte- en afvalwater, en mariene waters;
5) lucht : geur en luchtverontreiniging;
6) ...
7) geluid en trillingen : geluid en trillingen;
8) klimaat;
9) landschap, bouwkundig erfgoed en archeologie : landschap, bouwkundig erfgoed en archeologie;
```

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
e) VR-deskundige : deskundige voor het opstellen van omgevings- en ruimtelijke veiligheidsrapporten als vermeld in titel IV van het decreet Milieubeleid;
f) airco-energiedeskundige: deskundige voor het uitvoeren van keuringen aan airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW als vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) MER-coördinator: deskundige die het opstellen van milieueffectrapporten als vermeld in titel IV van het decreet Milieubeleid coördineert;
h) deskundige overstromingsattest: deskundige voor het opstellen van een overstromingsattest als vermeld in artikel 8/2 van het besluit van de Vlaamse Regering van 20 juli 2006 tot vaststelling van nadere regels voor de toepassing van de watertoets, tot aanwijzing van de adviesinstanties en tot vaststelling van nadere regels voor de adviesprocedure bij de watertoets, vermeld in artikel 1.3.1.1 van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018;
2° technici :
a) technicus vloeibare brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
b) technicus gasvormige brandstof als vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) ...;
d) stookolietechnicus : de erkende technicus als vermeld in artikel 6.5.6.3 van titel II van het VLAREM;
e) koeltechnicus van categorie I, II, III of IV als vermeld in artikel 4.4.8.4, artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, artikel 6.8.1.1 of artikel 6.8.6.1 van titel II van het VLAREM;
f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
g) technicus voor elektrische schakelinrichtingen als vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
h) technicus voor apparatuur die oplosmiddelen bevat als vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
i) technicus voor klimaatregelingsapparatuur in bepaalde motorvoertuigen als vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het VLAREMA;
3°...;
4° opleidingscentra :
a) voor het verstrekken van de aanvullende vorming voor milieucoördinatoren, vermeld in artikel 4.1.9.2.2, §2 en 3, van titel II van het VLAREM;
b) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake vloeibare brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
c) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake gasvormige brandstof, vermeld in artikel 2 van het besluit inzake het onderhoud en nazicht van centrale stooktoestellen;
d) ...;
```

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69, lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
e) voor het uitreiken van het certificaat van bekwaamheid en bijscholing inzake de controle en het onderhoud van stookolietanks, vermeld in artikel 6.5.6.4 van titel II van het VLAREM;
f) voor het uitreiken van het certificaat van bekwaamheid en bijscholing voor de keuring van airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen met een nominaal vermogen van meer dan 70 kW, vermeld in artikel 5.16.3.3, § 3, eerste lid, 4°, van titel II van het VLAREM;
g) voor het verstrekken van de aanvullende vorming voor bodemsaneringsdeskundigen, vermeld in artikel 8 van het Bodemdecreet;
h) voor het uitreiken van het certificaat van bekwaamheid in de koeltechniek van categorie I, II, III of IV en van het actualisatie-examen, vermeld in artikel 5.2.2.5.2, § 9, artikel 5.16.3.3, § 1bis, of artikel 6.8.1.1 van titel II van het VLAREM;
i) voor het uitreiken van het certificaat van bekwaamheid voor brandbeveiligingsapparatuur, vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;
j) voor het uitreiken van het certificaat van bekwaamheid voor elektrische schakelinrichtingen, vermeld in artikel 4.4.8.2 of artikel 6.8.3.1 van titel II van het VLAREM;
k) voor het uitreiken van het certificaat van bekwaamheid voor apparatuur die oplosmiddelen bevat, vermeld in artikel 4.4.8.3 of artikel 6.8.4.1 van titel II van het VLAREM;
l) voor het uitreiken van het certificaat van bekwaamheid voor klimaatregelingsapparatuur in bepaalde motorvoertuigen, vermeld in artikel 5.15.0.8, of artikel 6.8.5.1 van titel II van het VLAREM of artikel 5.2.4.4 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;
5° laboratoria :
a) laboratorium in de discipline water voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses op afvalwater, oppervlaktewater, grondwater en drinkwater in het kader van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging, het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en het decreet van 24 mei 2002 betreffende water bestemd voor menselijke aanwending, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 1°, die bij dit besluit is gevoegd.
Een laboratorium in de discipline water kan erkend worden voor een of meer van de volgende deeldomeinen :
1) afvalwater;
2) oppervlaktewater;
3) grondwater;
4) drinkwater;
De minister kan de deeldomeinen voor een pakket vastleggen;
b) laboratorium in de discipline lucht voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses in het kader van titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en de uitvoeringsbesluiten ervan, en titel II en III van het VLAREM, voor een of meer van de pakketten, vermeld in bijlage 3, 2°, die bij dit besluit is gevoegd;
c) laboratorium in de discipline bodem, deeldomein bodembescherming, voor het nemen van monsters en het uitvoeren van metingen en analyses in het kader van de bodembescherming, vermeld in artikel 54 en artikel 57, §2 van het besluit van de Vlaamse Regering 21 april 2023 tot vaststelling van de voorschriften voor de rechtstreekse betalingen aan landbouwers in het kader van het gemeenschappelijk landbouwbeleid voor het pakket, vermeld in bijlage 3, 3°, die bij dit besluit is gevoegd;
d) laboratorium in de discipline bodem, deeldomein bemesting, de discipline mest en de discipline diervoeder, voor het nemen van monsters en het uitvoeren van analyses op bodem, meststoffen en diervoeders in het kader van het Mestdecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 4°, die bij dit besluit is gevoegd;
e) laboratorium in de discipline afvalstoffen en andere materialen voor het nemen van monsters en het uitvoeren van metingen, beproevingen en analyses ter uitvoering van titel II en III van het VLAREM en het Materialendecreet en de uitvoeringsbesluiten ervan, voor een of meer van de pakketten, vermeld in bijlage 3, 5°, die bij dit besluit is gevoegd;
```

### flemish-vlarel-2010 p-91d68568c345d21405d3046f (context by lk-29ea9932-3392-4318-b95b-95d4acf12d4c, lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2, lk-a8dcacc3-07f8-4da1-b071-e05a83298691, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da, lk-febca227-46b8-43a5-87a1-dba3bbaf7428)

```text
§ 9. Het erkende opleidingscentrum, vermeld in paragraaf 1, zorgt ervoor dat de examenjuryleden goed op de hoogte zijn van de relevante examenmethoden en examendocumenten.
```

### flemish-vlarel-2010 p-2c390905117a6255981c1902 (cited by lk-29ea9932-3392-4318-b95b-95d4acf12d4c, lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2, lk-a8dcacc3-07f8-4da1-b071-e05a83298691, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da, lk-febca227-46b8-43a5-87a1-dba3bbaf7428)

```text
ART 53/7. (vanaf 2022-11-26)
Het erkende koeltechnisch bedrijf, vermeld in artikel 6, 7°, b) :
1° zorgt ervoor dat erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uitgevoerd worden door personeel dat beschikt over een erkenning als koeltechnicus als vermeld in artikel 32, § 2, eerste lid, 7° ;
2° bezorgt een afschrift van de volgende registraties aan de eigenaar of beheerder van de stationaire koelinstallatie of de warmtepomp die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat en noteert dit, als dat van toepassing is, in het installatiegebonden logboek :
a) bij de initiële installatie of een aanpassing van de installatie waardoor de nominale koelmiddelinhoud of het type koelmiddel wijzigt :
1) de nominale koelmiddelinhoud, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent;
2) het type koelmiddel;
3) indien bij de installatie gerecycleerde of geregenereerde gefluoreerde broeikasgassen gebruikt worden : de vermelding hiervan en de naam en het adres van het recyclage- of regeneratiebedrijf;
4) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de initiële installatie of de aanpassing van de installatie uitgevoerd heeft;
5) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
b) als gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen werden bijgevuld of afgetapt :
1) het type koelmiddel;
2) de hoeveelheid, uitgedrukt in metrische eenheid;
3) de datum van bijvulling of aftapping;
4) de reden van bijvulling of aftapping;
5) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de bijvulling of aftapping uitgevoerd heeft;
6) als dat van toepassing is : de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
7) na elke bijvulling voor een installatie als vermeld in artikel 5.16.3.3, § 5, van titel II van het VLAREM : het relatief lekverlies;
c) als lekkagecontroles als vermeld in artikel 4 van verordening nr. 517/2014 of artikel 23 van verordening nr. 1005/2009 uitgevoerd worden :
1) de datum van de lekkagecontrole;
```

### flemish-vlarel-2010 p-5b20cf43ad91d55180370518 (cited by lk-29ea9932-3392-4318-b95b-95d4acf12d4c, lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2, lk-a8dcacc3-07f8-4da1-b071-e05a83298691, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da, lk-febca227-46b8-43a5-87a1-dba3bbaf7428)

```text
2) een beschrijving en de resultaten van de uitgevoerde controles;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de lekkagecontrole uitgevoerd heeft;
d) de nominale koelmiddelinhoud van de installatie, uitgedrukt in metrische eenheid, en, in geval van gefluoreerde broeikasgassen, eveneens in ton CO2-equivalent, als die niet gekend is;
e) bij een buitendienststelling :
1) de datum van de buitendienststelling;
2) de maatregelen die genomen zijn om de gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen terug te winnen en te verwijderen;
3) de voor- en achternaam en het erkenningsnummer van de koeltechnicus die de installatie buiten dienst gesteld heeft;
4) de naam en het erkenningsnummer van het koeltechnisch bedrijf waar de technicus werkt;
3° houdt de volgende zaken ten minste vijf jaar bij :
a) per exploitant en per koelinstallatie of warmtepomp : de registraties, vermeld in punt 2° ;
b) de hoeveelheid gefluoreerde broeikasgassen die werden aangekocht met vermelding van de datum van aankoop en de naam van de leverancier;
c) de hoeveelheid gefluoreerde broeikasgassen en ozonlaagafbrekende stoffen die werden afgevoerd met vermelding van de datum van afvoer, de naam van de vervoerder en de bestemming van die koelmiddelen;
d) de schriftelijke meldingen over het overschrijden van het maximaal relatief lekverlies als vermeld in punt 4° ;
4° gaat na iedere bijvulling na of het maximaal relatief lekverlies, vermeld in artikel 5.16.3.3, § 6, en artikel 6.8.1.2 van titel II van het VLAREM, niet overschreden werd. Als blijkt dat het maximaal relatief lekverlies overschreden is en maatregelen moeten worden getroffen, brengt het koeltechnisch bedrijf ten minste de eigenaar of beheerder schriftelijk op de hoogte van de vastgestelde lekkage en formuleert het een voorstel van te nemen maatregelen;
5° toont op verzoek het materiaal dat gebruikt wordt bij de uitvoering van de werkzaamheden met betrekking tot de erkenning;
6° zorgt ervoor dat de koeltechnicus gedurende de erkenningsplichtige werkzaamheden aan stationaire koelinstallaties of warmtepompen over de nodige apparatuur, instrumenten en materialen beschikt. Die apparatuur bevat gekalibreerde meetapparatuur en ten minste het materiaal, vermeld in bijlage 21, die bij dit besluit is gevoegd;
7° doet al het mogelijke om lekkage van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen te voorkomen of tot een minimum te beperken;
8° doet al het nodige voor de recycling, regeneratie of vernietiging van gefluoreerde broeikasgassen als een cilinder met dat broeikasgas verwijderd moet worden;
9° licht het betrokken personeel in over nieuwe technologieën en nieuwe relevante milieuwetgeving met betrekking tot koelinstallaties en warmtepompen;
10° beschikt over een vertaling van zijn certificaat naar het Nederlands, Frans, Duits of Engels als het certificaat in een andere taal dan in een van die talen werd afgegeven.
```

### flemish-vlarel-2010 p-4e30776d889927fab9d82cd4 (context by lk-29ea9932-3392-4318-b95b-95d4acf12d4c, lk-888c10a9-06e1-4eb8-9588-5aaf3ae5c2b2, lk-a8dcacc3-07f8-4da1-b071-e05a83298691, lk-aadae1ff-9227-46c7-9e8e-b62b49af13da, lk-febca227-46b8-43a5-87a1-dba3bbaf7428)

```text
ART. 54. (vanaf 2022-11-26)
```

### flemish-vlarem-ii-1995 p-5ad147a377f2db4c0ea67b11 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
§ 5. Voor de jaren waarin de BKG-installatie uitgesloten is van het EU-ETS geldt de verplichting, vermeld in paragraaf 1, niet. Ook voor de BKG-installaties, vermeld in rubriek 2.3.4.4 van de indelingslijst geldt de verplichting, vermeld in paragraaf 1, niet.
```

### flemish-vlarem-ii-1995 p-f289fe1ffb5ee0adb958e3b1 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
ART. 5.16.3.3. (vanaf 2026-01-01)
Koelinstallaties en warmtepompen
```

### flemish-vlarem-ii-1995 p-af0b0f3ae797ef9bb50013eb (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
§ 1. Het aanwenden van chloorfluorkoolstoffen en halonen in of voorhanden houden ervan ten behoeve van koelinstallaties en warmtepompen is verboden. Dit verbod geldt niet voor chloorfluorkoolstoffen aanwezig in hermetisch gesloten koelsystemen met een geïnstalleerde drijf­kracht van 500W of minder.
```

### flemish-vlarem-ii-1995 p-5e16bd475214ec7e16606597 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995 p-96c670cf8f08b43a3ea7fe58 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995 p-da4e59eb4615ddfcd60b4639 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995 p-f6be92769453c9643f4fb0e2 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
ART. 5.15.0.1. (vanaf )
De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen bedoeld in rubriek 15 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-7f587e773f780f5c9fe9d66f (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
ART. 5.16.3.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in de subrubriek 16.3 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-f3480a381e2960978446f584 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
ART. 5.16.4.1.1. (vanaf )
De bepalingen van deze afdeling zijn van toepassing op de inrichtingen bedoeld in subru-briek 16.4 van de indelingslijst.
Deze bepalingen zijn niet van toepassing op het laden en lossen van tankwagens, tankwagons en laadketels.
```

### flemish-vlarem-ii-1995 p-47b41c6dcc4cef7f7b796aea (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART 6.8.1.1. (vanaf 2022-11-26)
De volgende werkzaamheden aan stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie :
1° installatie, onderhoud, reparatie en buitendienststelling;
2° controles op lekkage van koelinstallaties of warmtepompen als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;
3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen.
Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen is het bedrijf waar de koeltechnicus werkt, erkend als koeltechnisch bedrijf als vermeld in artikel 6, 7°, b), van het VLAREL.
Het eerste lid is niet van toepassing, wat stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is van een certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de werkzaamheden. Deze vrijstelling van erkenningsverplichting is gedurende maximaal twee jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als koeltechnicus voor de betreffende categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor.
Het eerste lid is niet van toepassing op een persoon die de werkzaamheden uitvoert aan koelinstallaties of warmtepompen die gefluoreerde broeikasgassen maar geen ozonlaagafbrekende stoffen bevatten, en die voldoet aan de voorwaarde, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het eerste lid is niet van toepassing op een persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties of warmtepompen met een nominale koelmiddelinhoud van minder dan drie kilogram, op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. De opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties of warmtepompen met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-9d383e2397d2f6602ebad21a (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART 6.8.1.2. (vanaf 2022-11-26)
Dit artikel is van toepassing op vast opgestelde koelinstallaties en warmtepompen die gebruikmaken van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen. De bepalingen van dit hoofdstuk zijn niet van toepassing op hermetisch gesloten koelsystemen met een geïnstalleerde drijfkracht van 500 W of minder.
Het is verboden chloorfluorkoolstoffen en halonen aan te wenden in of voorhanden te houden voor koelinstallaties en warmtepompen.
De handelingen, voorafgaand aan de ingebruikname van een koelinstallatie of een warmtepomp, worden uitgevoerd conform de bepalingen van de norm EN 378 of een gelijkwaardige code van goede praktijk.
De voorwaarden, vermeld in artikel 5.16.3.3, § 3, 1°, 2° en 3°, en § 4 tot en met § 8, gelden ook voor de koelinstallaties en warmtepompen, vermeld in dit artikel.
```

### flemish-vlarem-ii-1995 p-36e238dc91ad289c98f8ff58 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368, lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART 6.13.1.1. (vanaf 2022-12-12)
Dit hoofdstuk is van toepassing op de volgende inrichtingen:
1° verplaatsbare transformatoren met een individueel nominaal vermogen van 100 kVA of meer die opgesteld zijn op een bouwplaats voor de uitvoering van eigenlijke bouw-, sloop- of wegenwerken;
2° andere transformatoren dan de transformatoren, vermeld in punt 1°, met een individueel nominaal vermogen van 100 kVA tot en met 1000 kVA;
3° vast opgestelde batterijen waarvan het product van de capaciteit, uitgedrukt in Ah, met de klemspanning, uitgedrukt in V, meer bedraagt dan 10.000;
4° vaste inrichtingen (laadpalen en dergelijke) met een geïnstalleerd totaal vermogen van meer dan 10 kW voor het laden van batterijen, al dan niet als onderdeel van een voertuig;
5° vast opgestelde motoren met een nominaal thermisch ingangsvermogen van minder dan 1 MW die minder dan 100 bedrijfsuren per kalenderjaar in bedrijf zijn en die noodgeneratoren of bluswaterpompen aandrijven.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-2702ff6500bc7729fde75136 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
§ 2. De bouw en opstelling van koelinstallaties en warmtepompen:
1° de exploitant houdt een attest ter beschikking van de toe­zichthoudende ambtenaar dat is opgesteld door de constructeur of een milieudeskundige in de discipline toestellen onder druk of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, waaruit blijkt dat:
a) iedere installatie die werkt onder een absolute gasdruk van meer dan 100 kPa met goed gevolg de volgende beproevingen heeft ondergaan:
aard van de beproeving | beproevingsdruk
- op mechanische sterkte van: - gegoten onderdelen - andere dan gegoten onderdelen - op het gehele systeem na installatie | >= 1,5 x p >= 1,5 x p >= 1,5 x p
Onder p moet hierbij verstaan worden de maxima­le werkdruk, namelijk de druk die niet mag wor­den overschre­den, noch in werking, noch bij stil­stand van de installatie, reke­ning hou­dend met de hoe­veel­heid niet-condenseer­bare gassen, de ont­dooi­methode, de hoogst mogelijke temperatuur die in het systeem kan optreden zowel bij werking als bij stilstand of moge­lijke andere factoren;
b) de constructie van de druktoestellen beant­woordt aan een erkende norm zoals CEN, ASME, CO­DAP, AD merkblatt BS5500, Kema of elke andere gelijk­waardige norm;
c) de installaties, met inbegrip van de leidingen, koppelin­gen, en alle andere onderdelen die koel­mid­del bevatten zijn gebouwd volgens een erkende code van goede praktijk zoals bij­voorbeeld de EN-378 of een gelijkwaardige code van goede prak­tijk;
d) voor de samengestelde delen van de installatie die voorge­monteerd werden bij de fabrikant (mono­bloc-syste­men) wordt een attest opgemaakt door bevoegde deskundigen, in opdracht van de fabrikant, waaruit blijkt dat die delen aan de hier­boven vermel­de voorwaarden voldoen of dat ze voldoen aan een, in een van de landen van de Europese Gemeen­schap, erkende code of norm;
2° het in het eerste lid bedoelde attest is niet vereist voor de kleine installaties, namelijk installaties waar­van de no­minale koelmiddelinhoud minder bedraagt dan:
a) voor installaties met een koelmiddel dat geen gevarenpictogram GHS02, GHS06 of GHS07 draagt:
1) met een thermostatisch of elektronisch expan­sie­ventiel: 10 kg;
2) met een capillair expansiesysteem: 3 kg;
b) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelsysteem schade voor de gezondheid (gevarenpictogram GHS07) kan ople­veren of dat, vermengd met lucht, brandbaar of explosief met een onderste explosiegrens van 3,5 % (V/V) of hoger is, zoals dichlooretheen, ethyl­chloride, me­thylchlori­de, me­thyleenchloride en methylformiaat: 2,5 kg;
c) voor installaties met een koelmiddel dat in geval van ern­stige lekkage in het koelmiddelsysteem gevaar voor ernstige vergiftiging (gevarenpictogram GHS06) kan opleveren of dat, vermengd met lucht, brand­baar of explosief met een onderste ex­plosie­grens lager dan 3,5 % (V/V) is, zoals bu­taan, et­haan, etheen, isobu­taan, propaan, propeen en zwa­veldi­oxyde: 1 kg;
3° het attest, vermeld in het eerste lid, is niet vereist voor installaties die beantwoorden aan de voorwaarden, vermeld in de volgende besluiten:
a) het koninklijk besluit van 21 april 2016 betreffende het op de markt brengen van elektrisch materiaal;
b) het koninklijk besluit van 12 augustus 2008 betreffende het op de markt brengen van machines;
c) het koninklijk besluit van 13 juni 1999 betreffende het op de markt brengen van drukapparatuur of het koninklijk besluit van 11 juli 2016 betreffende het op de markt aanbieden van drukapparatuur;
4° de handelingen, voorafgaand aan de ingebruik­name van een koelinstallatie of een warmtepomp, moeten gebeuren con­form de bepalingen van de norm EN 378 of een ge­lijkwaar­dige code van goede praktijk.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-82e2324f091af20bf5896c75 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
§ 3. Onderhoud:
1° de bewerkingen die verband houden met koelin­stallaties of warmtepompen en waarbij de mogelijkheid tot het ontsnap­pen van koelmiddel bestaat, moeten worden uitge­voerd door bevoegde koeltechnici;
2° de nodige voorzorgen zijn getroffen opdat bij een herstel­ling, een lek, een ontsnapping via veiligheids­klep e.d., het ontsnappende koelmiddel de buurt niet kan hinderen, noch het milieu kan bezoedelen. Om de eventuele lekken tot het strik­te minimum te beper­ken worden de koelinstallaties, de warmtepompen en toebehoren onder­houden volgens de norm EN 378 of een gelijkwaardige code van goede praktijk en af­hankelijk van de gebruikswijze, regelmatig onder­zocht door een be­voegd koeltechnicus. Bij vaststellen van lekkage moeten onmiddellijk de nodige herstel­lingen worden uitgevoerd om die lekkage te verhel­pen en moet een nieuwe con­trole op lekdicht­heid worden uitgevoerd. De resultaten van deze onder­zoeken worden inge­schreven in een register dat ter inzage is van de toe­zichthou­dende ambtenaar;
3° in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit kunnen modaliteiten en de frequentie van die onderzoeken nader worden be­paald;
4° Dit punt voorziet in de gedeeltelijke omzetting van richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen. De toegankelijke delen van een airconditioningsysteem of een gecombineerd airconditioning- en ventilatiesysteem met een nominaal vermogen van meer dan 70 kW worden iedere vijf jaar gekeurd door een erkende airco-energiedeskundige als vermeld in artikel 6, 1°, f), van het VLAREL. Een nieuw airconditioningsysteem of gecombineerd airconditioning- en ventilatiesysteem dat geplaatst wordt in of bij een gebouw waar na de plaatsing van het nieuwe systeem meer dan 70 kW nominaal vermogen aanwezig is, wordt binnen twaalf maanden na de inbedrijfstelling een eerste keer gekeurd. De keuring omvat een beoordeling van het rendement en de dimensionering van het airconditioningsysteem vergeleken met de koelingsbehoeften van het gebouw en, in voorkomend geval, rekening houdend met het vermogen van het airconditioningsysteem om zijn prestaties onder gemiddelde werkingsomstandigheden te optimaliseren. De elementen waaruit de keuring bestaat zijn opgenomen in bijlage 5.16.8. De Vlaamse minister, bevoegd voor de energie, kan bijlage 5.16.8 aanvullen of wijzigen. Het keuringsverslag bevat minstens het resultaat van de keuring, en ook aanbevelingen voor een kostenefficiënte verbetering van de energieprestatie van het gekeurde systeem. De exploitant bezorgt een duplicaat van het keuringsverslag aan de eigenaar van het gebouw. De exploitant en de eigenaar van het gebouw houden het keuringsverslag ten minste vijf jaar ter beschikking van de toezichthouder. De keuring is niet verplicht voor:
a) airconditioningsystemen die onder een overeengekomen energieprestatiecriterium of een contractuele regeling vallen waarin een niveau van energie-efficiëntieverbetering is vermeld;
b) airconditioningsystemen die worden beheerd door een nutsbedrijf- of netwerkexploitant en daarom aan prestatiemonitoringsmaatregelen aan de systeemzijde zijn onderworpen;
c) niet-residentiële gebouwen met een of meer airconditioningsystemen of gecombineerde airconditioning- en ventilatiesystemen die voorzien zijn van gebouwautomatiserings- en controlesystemen als vermeld in artikel 11.1/1.2 van het Energiedecreet van 8 mei 2009.
Het eerste lid voorziet in de gedeeltelijke omzetting van richtlijn 2002/91/EG van het Europees Parlement en de Raad van 16 december 2002 betreffende de energieprestaties van gebouwen.
In de gevallen, vermeld in het eerste lid, 4°, a) en b), moet de aanpak hetzelfde globale resultaat opleveren als de keuring. De airconditioningsystemen moeten worden onderworpen aan een regelmatige beoordeling. De Vlaamse minister, bevoegd voor de energie, kan de nadere regels vaststellen om na te gaan of aan deze voorwaarde is voldaan.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-d55750e867263f90b6dff745 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
§ 4. Terugwinning van koelmiddelen: bij definitieve buitenbedrijfstelling moet het koelmid­del binnen de maand worden verwijderd. Bij buiten­be­drijfstelling of bij herstellingen waarbij het koel­mid­del moet worden afge­tapt, moet het koelmiddel met doelmatige appa­ratuur door be­voegde koeltech­nici worden opgevan­gen in speciaal daarvoor bestem­de en gemarkeerde recipi­nten.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-5c0d9e370c39e0b3a60adb8a (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
5.16.2.1.2.
5.16.2.1.2. (04/10/2014 - ...)
[Subafdeling 5.16.2.2. Productie van biogas door vergisting (ing. BVR 16 mei 2014, art. 206, I: 4 oktober 2014)]
5.16.2.2.1.
5.16.2.2.1. (04/10/2014 - ...)
5.16.2.2.2.
5.16.2.2.2. (23/02/2017 - ...)
5.16.2.2.3.
5.16.2.2.3. (04/10/2014 - ...)
5.16.2.2.4.
5.16.2.2.4. (04/10/2014 - ...)
5.16.2.2.5.
5.16.2.2.5. (23/02/2017 - ...)
5.16.2.2.6.
5.16.2.2.6. (23/02/2017 - ...)
5.16.2.2.7.
5.16.2.2.7. (15/10/2020 - ...)
Afdeling 5.16.3. Installaties voor het fysisch behandelen van gassen
5.16.3.1.
5.16.3.1. (... - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-b9250e64cd084b951f8e0775 (cited by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
5.16.3.2.
5.16.3.2. (05/09/2016 - ...)
5.16.3.3.
5.16.3.3. (01/01/2026 - ...)
5.16.3.4.
5.16.3.4. (26/11/2022 - ...)
Afdeling 5.16.4. [Niet-huishoudelijk vullen van verplaatsbare recipiënten en bevoorrading van motorvoertuigen met lpg(verv. BVR 16 mei 2014, art. 210, I: 4 oktober 2014)]
Subafdeling 5.16.4.1. Algemene bepalingen
5.16.4.1.1.
5.16.4.1.1. (... - ...)
5.16.4.1.2.
5.16.4.1.2. (31/03/2012 - ...)
5.16.4.1.3.
5.16.4.1.3. (23/02/2017 - ...)
Subafdeling 5.16.4.2. Verplaatsbare recipiënten
5.16.4.2.1.
5.16.4.2.1. (... - ...)
5.16.4.2.2.
5.16.4.2.2. (01/06/2015 - ...)
Subafdeling 5.16.4.3. [Vulcentra voor verplaatsbare recipiënten die vloeibaar gemaakte petroleumgassen bevatten (verv. BVR 23 december 2011, art. 83, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-12b7640fec58a742f7080d15 (context by lk-321b50e7-4590-42b1-a1cf-13bb53df0368)

```text
5.16.4.3.1.
5.16.4.3.1. (... - ...)
5.16.4.3.2.
5.16.4.3.2. (... - ...)
5.16.4.3.3.
5.16.4.3.3. (... - ...)
5.16.4.3.4.
5.16.4.3.4. (... - ...)
5.16.4.3.5.
5.16.4.3.5. (01/10/2019 - ...)
5.16.4.3.6.
5.16.4.3.6. (04/10/2014 - ...)
5.16.4.3.7.
5.16.4.3.7. (... - ...)
[Subafdeling 5.16.4.4. Bevoorradingsstations van motorvoertuigen met lpg (verv. BVR 16 mei 2014, art. 215, I: 4 oktober 2014)]
5.16.4.4.0.
5.16.4.4.0. (01/10/2019 - ...)
5.16.4.4.1.
5.16.4.4.1. (04/10/2014 - ...)
5.16.4.4.2.
```

### flemish-vlarem-ii-1995 p-81b6bad31d0cf4cf49f9650f (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
ART. 5.60.2. (vanaf 2022-11-26)
Groeven, graverijen, uitgravingen of andere putten mogen geheel of gedeeltelijk opgevuld worden met niet-verontreinigde bodemmaterialen, meer bepaald bodemmaterialen die een fysische scheiding hebben ondergaan en gereinigde bodemmaterialen die voor de fysische samenstelling voldoen aan de voorwaarden, vermeld in artikel 162 van het VLAREBO-besluit van 14 december 2007. In den droge wordt er opgevuld met steekvaste bodemmaterialen.
Wat de chemische samenstelling betreft, voldoen de bodematerialen aan de waarden voor vrij gebruik van bodemmaterialen, vermeld in bijlage V van het VLAREBO-besluit van 14 december 2007.
Behalve voor de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, kan in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit van de waarden, vermeld in het tweede lid, afgeweken worden :
1° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype I, II en III, tot maximaal 80 % van de overeenstemmende bodemsaneringsnormen van het overeenkomstige bestemmingstype, vermeld in bijlage IV van het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming;
2° voor groeven, graverijen, uitgravingen of andere putten die conform hun nabestemming ingedeeld worden in bestemmingstype IV en V, tot maximaal de waarden voor bestemmingstype III, vermeld in bijlage IV van hetzelfde besluit.
Voor elke opvulling levert de bouwheer via een studie, die een bodemsaneringsdeskundige volgens de standaardprocedure uitgevoerd heeft, het bewijs van de volgende elementen:
1° het gebruik van de bodemmaterialen als bodem heeft geen negatieve effecten op het watersysteem en kan geen bijkomende verontreiniging van het grondwater veroorzaken;
2° mogelijke blootstelling aan de verontreinigde stoffen levert geen extra risico op.
In die studie worden de milieukenmerken van de bodemmaterialen geëvalueerd afhankelijk van de milieukenmerken van de ontvangende grond.
Tevens kunnen op basis van de geologische en hy­dro­geolo­gische gegevens van de inplantingsplaats of op basis van de kwetsbaarheid van het grondwater in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit strengere waarden worden be­paald.
In functie van de plaatselijke omstandigheden en de beoogde vegetatie kan in de vergunning de bovenste laag van 150 cm waarvoor met toepassing van het standstillbeginsel de actuele milieukwaliteit moet worden gerespecteerd, tot 2 meter uitgebreid worden.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-59d3933244af80437ad06d9b (context by lk-3d7bce21-cffd-4203-81b5-a11cd4e81e69)

```text
6.5.6.2. (01/01/2011 - ...)
6.5.6.3.
6.5.6.3. (03/05/2013 - ...)
6.5.6.4.
6.5.6.4. (03/05/2013 - ...)
6.5.6.5.
6.5.6.5. (01/01/2011 - ...)
6.5.6.6.
6.5.6.6. (01/01/2011 - ...)
Afdeling 6.5.7. Voorwaarden voor bestaande houders
6.5.7.1.
6.5.7.1. (01/01/2025 - ...)
6.5.7.2.
6.5.7.2. (01/01/2025 - ...)
HOOFDSTUK 6.6. NIET-INGEDEELDE INRICHTINGEN VOOR VERWARMING VAN GEBOUWEN
6.6.0.1.
6.6.0.1. (03/05/2013 - ...)
6.6.0.2.
6.6.0.2. (03/05/2013 - ...)
[HOOFDSTUK 6.7. NIET INGEDEELDE MUZIEKACTIVITEITEN]
```

### flemish-vlarel-2010 p-f7f08c3ed3758e785c6f3f9b (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
4) energetische aspecten van koeltechniek:
- invloed van verschillende parameters;
- met betrekking tot de verschillende onderdelen van een koelinstallatie;
- met betrekking tot de werking en regeling van een koelinstallatie;
- energiebesparing bij koelinstallaties;
- soorten koelafgiftesystemen en hun invloed op het energieverbruik;
- met betrekking tot directe en indirecte koelsystemen;
- met betrekking tot warmtepompen;
5) soorten, opbouw, werking en regeling van luchtbehandelingssystemen en hun invloed op het energieverbruik;
6) warmteafgiftesystemen: soorten warmteafgiftesystemen en hun invloed op het energieverbruik;
c) module 3: het correct uitvoeren van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel II van het VLAREM.
2° De bijscholing met het bijhorende examen van een airco-energiedeskundige als vermeld in artikel 6, 1°, f), bestaat uit minstens 6 uren. De bijscholing bestaat uit een herhaling van de belangrijkste aspecten, vermeld in punt 1°, rekening houdend met de evolutie van de regelgeving en de technieken, en eventuele wijzigingen in de uitvoering van de keuring, vermeld in artikel 5.16.3.3, § 3, 4°, van titel Il van het VLAREM.
BIJLAGE 16. (vanaf 2019-10-01)
Inhoud van de algemene opleiding en bijscholing, vermeld in artikel 25/3, 1°, b), en artikel 53/6, 2° en 3°
De programma's van de algemene opleiding en bijscholing beantwoorden ten minste aan de volgende voorwaarden:
1° ze zijn zo opgevat dat ze de kandidaat in staat stellen de nodige kennis en bekwaamheid te verwerven voor het vervullen van het geheel van de decretale en reglementaire taken;
2° ze omvatten ten minste:
- 16 uur theoretisch onderricht en 8 uur praktisch onderricht voor de algemene opleiding;
- 4 uur theoretisch onderricht en 4 uur praktisch onderricht voor een bijscholing.
In de algemene opleiding komen, als dat relevant is, de volgende onderwerpen aan bod:
```

### flemish-vlarel-2010 p-16e9d3ca9cba3292df37f583 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
1° wetgeving:
a) titel Il van het VLAREM met betrekking tot de werken, vermeld in artikel 6, 7°, a), van het VLAREL;
b) het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer en de uitvoeringsbesluiten ervan met betrekking tot de werken, vermeld in artikel 6, 7°, a) van het VLAREL;
c) VLAREL met betrekking tot boorbedrijven;
2° de verschillende boortechnieken;
3° de bediening en werking van de machines;
4° (hydro)geologie;
5° geotechniek;
6° de monsternames;
7° de afwerking van pomp- en peilputten en boringen;
8° het buiten gebruik stellen van pomp- en peilputten en boringen;
9° het boorverslag;
10° informatiebronnen.
De bijscholing bestaat uit een herhaling van de belangrijkste aspecten van de algemene opleiding, rekening houdend met de evolutie van de regelgeving en de technieken, en de disciplines waarvoor het boorbedrijf erkend is.
BIJLAGE 21 (vanaf 2019-10-01)
Minimale technische uitrusting als vermeld in artikel 53/7, 6°
| cat. I | cat. II | cat. III | cat. IV
manifold met soepele verbindingen | X | X | X
recuperatiegroep voor koelmiddelen waarbij na het overpompen een druk van 0,5 bar absoluut wordt bereikt | X | X | X
koelmiddelcilinder (nieuw of gerecycleerd) met geldige keuring voor het benodigde gas + lege koelmiddelcilinder met geldige keuring en met dubbele afsluiters, geschikt voor de recuperatie en afvalophaling van koelgassen | X | X | X
```

### flemish-vlarel-2010 p-ee93d5869b05ba42c4aeac54 (cited by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
tweetrapsvacuümpomp | X | X
weegschaal met een aanwijsnauwkeurigheid van minimaal 0,01 kg voor koelmiddelcilinders met een inhoud aan koelmiddel die kleiner is dan 30 kg, met een aanwijsnauwkeurigheid van minimaal 0,1 kg voor koelmiddelcilinders met een koelmiddelinhoud die groter is dan of gelijk is aan 30 kg, en met een minimale aanwijsnauwkeurigheid van 0,3% van de koelmiddelinhoud van de koelmiddelcilinder voor koelmiddelcilinders met een inhoud vanaf 300 kg | X | X | X
vacuümmeter | X | X
elektronische lekdetector met een lekdetectiegevoeligheid van ten minste 5 g/jaar | X | X | | X
zeepoplossing of een vergelijkbaar product | X | X
cilinder met een inert gas (droge stikstof, argon of helium), voorzien van reduceerventiel en debietmeter | X | X
digitale thermometer met contactsonde of infraroodthermometer | X | X
hardsoldeerinstallatie met gasdrukregelaar en zuurstofdrukregelaar en leidingen, voorzien van terugslagkleppen | X | X
elektrische multimeter | X | X
ampèremeter | X | X
BIJLAGE 24 (vanaf 2019-10-01)
Bijlage 24. Lijst met minimumgegevens van het certificaat als vermeld in artikel 53/9, 3°
1° de naam, het adres, het telefoonnummer en het e-mailadres van de keuringsinstelling;
2° het erkenningsnummer dat is toegekend door de Vlaamse overheid aan de keuringsinstelling;
3° het logo van de keuringsinstelling;
4° de naam van het koeltechnisch bedrijf;
5° de rechtsvorm van het bedrijf;
6° het adres van de maatschappelijke zetel van het bedrijf;
7° de voor- en achternaam en de handtekening van de directeur van de keuringsinstelling;
8° het certificaat- en erkenningsnummer die toegekend worden aan het bedrijf en de aanvangsdatum van de erkenning;
```

### flemish-vlarel-2010 p-8dd661c83759ed039a3bf548 (context by lk-aadae1ff-9227-46c7-9e8e-b62b49af13da)

```text
9° de activiteiten die de houder mag verrichten.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-4c991a069bd967bd2ba75c67 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
5.2.2.4bis.5. (31/03/2012 - ...)
5.2.2.4bis.6.
5.2.2.4bis.6. (31/03/2012 - ...)
5.2.2.4bis.7.
5.2.2.4bis.7. (31/03/2012 - ...)
5.2.2.4bis.8.
5.2.2.4bis.8. (31/03/2012 - ...)
5.2.2.4bis.9.
5.2.2.4bis.9. (31/03/2012 - ...)
5.2.2.4bis.10.
5.2.2.4bis.10. (31/03/2012 - ...)
Subafdeling 5.2.2.5. Inrichtingen voor het opslaan en behandelen van gevaarlijke afvalstoffen en bedrijfsafvalstoffen, niet elders vermeld
De aanvaarding van afvalstoffen
5.2.2.5.1.
5.2.2.5.1. (01/10/2019 - ...)
De uitbating
5.2.2.5.2.
5.2.2.5.2. (01/10/2019 - ...)
5.2.2.5.3.
5.2.2.5.3. (20/09/2013 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-f42711f05f4679c5faac87a0 (cited by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
[Subafdeling 5.2.2.5bis. Inrichtingen voor het opslaan en behandelen van afgedankte elektrische en elektronische apparaten, batterijen en accu's (ing. BVR 3 mei 2019, art. 51, I: 1 oktober 2019)]
5.2.2.5bis.1.
5.2.2.5bis.1. (01/10/2019 - ...)
5.2.2.5bis.2.
5.2.2.5bis.2. (01/10/2019 - ...)
5.2.2.5bis.3.
5.2.2.5bis.3. (01/10/2019 - ...)
5.2.2.5bis.4.
5.2.2.5bis.4. (02/06/2025 - ...)
Subafdeling 5.2.2.6. Inrichtingen voor het opslaan en behandelen van voertuigwrakken
5.2.2.6.1.
5.2.2.6.1. (31/03/2012 - ...)
De aanvaarding van afvalstoffen
5.2.2.6.2.
5.2.2.6.2. (01/10/2019 - ...)
De uitbating
5.2.2.6.3.
5.2.2.6.3. (01/10/2019 - ...)
5.2.2.6.4.
5.2.2.6.4. (08/04/2024 - ...)
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-0e01702574341aa8190530a2 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
5.2.2.6.5.
5.2.2.6.5. (02/06/2025 - ...)
Subafdeling 5.2.2.7. Inrichtingen voor het opslaan en behandelen van schroot
De aanvaarding van afvalstoffen
5.2.2.7.1.
5.2.2.7.1. (23/02/2017 - ...)
De uitbating
5.2.2.7.2.
5.2.2.7.2. (01/10/2019 - ...)
Subafdeling 5.2.2.8. Inrichtingen voor het opslaan en behandelen van afgewerkte olie
De aanvaarding van afvalstoffen
5.2.2.8.1.
5.2.2.8.1. (01/10/2019 - ...)
De uitbating
5.2.2.8.2.
5.2.2.8.2. (01/06/2015 - ...)
5.2.2.8.3.
5.2.2.8.3. (... - ...)
5.2.2.8.4.
5.2.2.8.4. (... - ...)
```

### flemish-vlarem-ii-1995 p-dc0441e31a57ebdf7cfb59b3 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
§ 7. De exploitant beschikt over een voldoende uitgebouwde waterzuiveringsinstallatie die het afvalwater zuivert om in alle omstandigheden te voldoen aan lozingsnormen geldend voor het lozen in oppervlaktewater. Afvalwater dat niet kan behandeld worden in de afvalwaterbehandelingsinstallatie wordt afgevoerd naar een geschikte verwerkingsinrichting.
```

### flemish-vlarem-ii-1995 p-cc02c977cf5ad294cfc2ca20 (cited by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART 5.2.2.5bis.1. (vanaf 2019-10-01)
Met behoud van de toepassing van subafdeling 5.2.2.5 wat betreft de aanvaarding en uitbating van de afvalstoffen, en artikel 5.2.5.3/1, § 1 en § 2, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA) wordt niet-herbruikbare afgedankte elektrische of elektronische apparatuur op de volgende wijze verwerkt:
1° de apparaten worden ontdaan van de verschillende schadelijke onderdelen, inzonderheid de onderdelen die gevaarlijke stoffen of componenten bevatten;
2° a) uit gescheiden ingezamelde afgedankte elektrische of elektronische apparatuur worden ten minste de volgende stoffen, mengsels en onderdelen afgezonderd:
1) condensatoren:
i) pcb/pct-houdende condensatoren en andere componenten die pcb's bevatten;
ii) elektrolytische condensatoren die stoffen bevatten die aanleiding geven tot bezorgdheid aanleiding gevende stoffen bevatten (hoogte > 25 mm, diameter > 25 mm, of met een naar verhouding vergelijkbaar volume);
2) onderdelen die kwik bevatten;
3) alle batterijen en accumulatoren;
4) printplaten:
i) printplaten van mobiele telefoons;
ii) printplaten van andere apparaten als de oppervlakte van de printplaat meer dan 10 cm2 bedraagt;
5) alle tonercassettes en inkthoudende recipiënten (al of niet leeg, droge, pasteuze of vloeibare inkt) en inktlinten;
6) kunststoffen die gebromeerde brandvertragers bevatten;
7) asbesthoudende onderdelen;
8) beeldschermen:
i) beeldbuizen: kathodestraalbuizen;
ii) lcd-schermen (in voorkomend geval met toebehoren) met een oppervlak van meer dan 100 cm2 en schermen met een achtergrondverlichting met behulp van gasontladingslampen;
9) chloorfluorkoolwaterstoffen ('cfk's en hcfk's) of fluorkoolwaterstoffen (hfk's), koolwaterstoffen (hc's);
10) gasontladingslampen;
```

### flemish-vlarem-ii-1995 p-e1bce604a095c9d9da21b6d6 (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
11) uitwendige elektrische kabels;
12) onderdelen die vuurvaste keramische vezels bevatten;
13) alle onderdelen die radioactieve stoffen bevatten;
14) alle vloeistoffen;
b) de volgende onderdelen worden als volgt behandeld:
1) beeldbuizen: de fluorescerende laag wordt afgezonderd;
2) gasontladingslampen: het kwik wordt afgezonderd.
```

### flemish-vlarem-ii-1995 p-16c9e0023593f4500d38f76d (cited by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART 5.2.2.5bis.2. (vanaf 2019-10-01)
De gassen uit apparatuur die de ozonlaag aantasten of een aardopwarmingspotentieel van meer dan 15 GWP hebben, zoals in isolatieschuim en koelcircuits, worden adequaat verwijderd en behandeld. Gassen die de ozonlaag aantasten, worden behandeld conform verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen.
Het isolatiemateriaal dat ozonlaagafbrekende stoffen of gefluoreerde broeikasgassen bevat, wordt met een gesloten ontgassingssysteem ontdaan van die stoffen in een inrichting, die daarvoor vergund is.
Gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit stationaire koelinstallaties mogen alleen teruggewonnen worden door een erkende koeltechnicus als vermeld in artikel 6, 2°, e), van het VLAREL, die in het bezit is van een certificaat van de overeenkomstige categorie.
Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen voor de betreffende categorie, vermeld in artikel 17/1, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende koeltechnicus die houder is vaneen certificaat van de betreffende categorie en die de volledige verantwoordelijkheid draagt voor de correcte uitvoering van de terugwinning. Die vrijstelling van de erkenningsverplichting is gedurende maximaal twee jaar, vanaf de datum van de inschrijving voor de opleiding, toegestaan en vervalt als de persoon een erkenning als koeltechnicus voor de overeenkomstige categorie als vermeld in artikel 6, 2°, e), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een inschrijvingsbewijs voor.
Het derde lid is niet van toepassing voor stationaire koelinstallaties met gefluoreerde broeikasgassen als de persoon voldoet aan de voorwaarden, vermeld in artikel 3, lid 3, van de uitvoeringsverordening (EU) 2015/2067 van de Commissie van 17 november 2015 tot vaststelling, ingevolge Verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad, van minimumeisen en de voorwaarden voor wederzijdse erkenning voor de certificering van natuurlijke personen betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur en koeleenheden op koelwagens en koelaanhangwagens die gefluoreerde broeikasgassen bevatten, en voor de certificering van bedrijven betreffende stationaire koel-, klimaatregelings- en warmtepompapparatuur die gefluoreerde broeikasgassen bevat.
Het derde lid is niet van toepassing als de persoon die ozonlaagafbrekende stoffen maar geen gefluoreerde broeikasgassen terugwint uit koelinstallaties met een nominale koelmiddelinhoud van minder dan drie kilogram op voorwaarde dat de persoon een gepaste opleiding heeft gevolgd en dat kan bewijzen met een diploma of getuigschrift. Die opleiding behandelt ten minste de onderwerpen, vermeld in de bijlage bij de voormelde uitvoeringsverordening (EU) 2015/2067, over de terugwinning van ozonlaagafbrekende stoffen. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs daarvan voor.
Het derde lid is niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor stationaire koelinstallaties met gefluoreerde broeikasgassen.
```

### flemish-vlarem-ii-1995 p-1c8b3578ede7a198e7bdfb3b (context by lk-e6afef88-0b04-4f34-9208-0fa8d54e6666)

```text
ART 5.2.2.5bis.3. (vanaf 2019-10-01)
De selectieve behandeling, vermeld in artikel 5.2.2.5bis.1 en 5.2.2.5bis.2, van materialen en onderdelen van afgedankte elektrische of elektronische apparatuur wordt, rekening houdend met milieuoverwegingen en de wenselijkheid van voorbereiding voor hergebruik en recyclage, zo toegepast dat het op milieuverantwoorde wijze voorbereiden voor hergebruik en recycleren van onderdelen van complete apparaten niet bemoeilijkt wordt.
```

