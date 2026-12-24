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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.1,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-229f4b3e-5c85-4d95-83c0-596c519e4a51

- inputSha256: `de56d66b8e6605e4a7c8ffee6ac534cea90bd850b67e770d015f5226997497a5`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-361c3634d533370540abf974 (context), flemish-vlarem-ii-1995/p-b9c4db29fbf26b73d8432dc2 (cited), flemish-vlarem-ii-1995/p-a9cfcd2b9dbb68fb6ec57196 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-51bbddf11ef40c0360f1cb2d (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-fe63b1fb2b5080806ac03053 (context), flemish-vlarel-2010/p-b28a630f39ac98c06d9a1b48 (context), flemish-vlarel-2010/p-bdb3167304c98d66eb7e1e69 (cited), flemish-vlarel-2010/p-80e28e756395ad9c5ef71178 (cited), flemish-vlarel-2010/p-a503433ca2eae0bdb00a12de (context), flemish-vlarel-2010/p-2c1c256e6620333a0ccd02fe (context), flemish-vlarel-2010/p-9b5e68cee2f72f0f9e49c5c4 (cited), flemish-vlarel-2010/p-6c68374504d9888f251e54f2 (context), flemish-vlarel-2010/p-d62194cccf309d6badd7ce17 (context), flemish-vlarel-2010/p-90dca65d0595dbe20a64e255 (cited), flemish-vlarel-2010/p-8cf2fac7aba6445c6e654217 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-ef6d55702522f2226d2921d8 (context), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-3a2b1959e99c4326ddbe1127 (cited), flemish-vlarem-ii-art-1-1-2-2026-12-12/p-5954bbb08d4f162920d32ad0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-229f4b3e-5c85-4d95-83c0-596c519e4a51","kind":"obligation","title":"VLAREM II art. 6.8.2.1 (version from 5 September 2016; section 6.8.2, non-classified stationary fire-protection equipment): installation, maintenance, repair and decommissioning, leak checks and recovery of fluorinated greenhouse gases or ozone-depleting substances in such equipment may only be done by a fire-protection technician recognised under VLAREL art. 6, 2°, f); for installation, maintenance, repair and decommissioning the technician's company must also be recognised under VLAREL art. 6, 7°, c); for equipment with fluorinated greenhouse gases only, a person enrolled in training may work under a recognised technician's supervision for at most one year from enrolment, and manufacturing and repair at the manufacturer's sites are exempt, both from the technician requirement only; VLAREL art. 57 exempts temporary and incidental service providers from another EEA state or Belgian region from prior technician recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"De volgende werkzaamheden aan stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen mogen alleen uitgevoerd worden door een erkende technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL :\n1° installatie, onderhoud, reparatie en buitendienststelling;"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"3° terugwinning van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Voor de installatie, het onderhoud, de reparatie of de buitendienststelling van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen moet het bedrijf waar de technicus voor brandbeveiligingsapparatuur werkt, erkend zijn als bedrijf voor brandbeveiligingsapparatuur als vermeld in artikel 6, 7°, c), van het VLAREL."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Het eerste lid is niet van toepassing, wat brandbeveiligingsapparatuur met gefluoreerde broeikasgassen betreft, op een persoon die in het bezit is van een inschrijvingsbewijs voor een opleiding om het certificaat te behalen, vermeld in artikel 17/2, 2°, van het VLAREL, op voorwaarde dat hij de werkzaamheden uitvoert onder toezicht van een erkende technicus voor brandbeveiligingsapparatuur. Deze vrijstelling van erkenningsverplichting is gedurende maximaal één jaar, te rekenen vanaf de datum van inschrijving voor de opleiding, toegestaan en vervalt indien de persoon een erkenning als technicus voor brandbeveiligingsapparatuur als vermeld in artikel 6, 2°, f), van het VLAREL behaalt. De betrokkene legt op verzoek van de bevoegde toezichthouder een bewijs van inschrijving voor."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"Het eerste lid is eveneens niet van toepassing op fabricage- en reparatieactiviteiten op vestigingsplaatsen van de fabrikant voor houders of de bijbehorende onderdelen van stationaire brandbeveiligingsapparatuur met gefluoreerde broeikasgassen."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b9c4db29fbf26b73d8432dc2","versionStart":"2016-09-05","quote":"2° controles op lekkage van brandbeveiligingsapparatuur als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen;"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-814a94a09a6922dd4e00b772","quote":"Afdeling 6.8.2. Niet-ingedeelde stationaire brandbeveiligingsapparatuur (ing. BVR 18 maart 2016, art. 165, I: 5 september 2016)"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-814a94a09a6922dd4e00b772","quote":"6.8.2.1. (05/09/2016 - ...)"},{"id":"e9","sourceId":"flemish-vlarel-2010","passageId":"p-bdb3167304c98d66eb7e1e69","versionStart":"2013-05-03","quote":"§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning."},{"id":"e10","sourceId":"flemish-vlarel-2010","passageId":"p-80e28e756395ad9c5ef71178","versionStart":"2013-05-03","quote":"§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :\n1° een bewijs van de nationaliteit van de dienstverrichter;\n2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;\n3° een bewijs van beroepskwalificaties."},{"id":"e11","sourceId":"flemish-vlarel-2010","passageId":"p-9b5e68cee2f72f0f9e49c5c4","versionStart":"2026-12-11","versionEnd":"2026-12-31","quote":"f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;"},{"id":"e12","sourceId":"flemish-vlarel-2010","passageId":"p-90dca65d0595dbe20a64e255","versionStart":"2027-01-01","quote":"f) technicus voor brandbeveiligingsapparatuur als vermeld in artikel 4.4.8.1 of artikel 6.8.2.1 van titel II van het VLAREM;"},{"id":"e13","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)"},{"id":"e14","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"7° \"brandbeveiligingsapparatuur\" : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;"},{"id":"e15","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"1° \"installatie\" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;"},{"id":"e16","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"2° \"onderhoud\" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken"},{"id":"e17","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;"},{"id":"e18","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"3° \"reparatie\" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;"},{"id":"e19","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"4° \"buitendienststelling\" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;"},{"id":"e20","sourceId":"flemish-vlarem-ii-art-1-1-2-2026-12-12","passageId":"p-3a2b1959e99c4326ddbe1127","versionId":"1533300","versionStart":"2026-12-12","quote":"5° \"terugwinning\" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;"}],"actor":{"text":"Technicians and companies working on non-classified stationary fire-protection equipment containing fluorinated greenhouse gases or ozone-depleting substances (section 6.8.2 of VLAREM II; classified equipment falls under art. 4.4.8.1).","evidenceIds":["e1","e7"]},"action":{"text":"Have installation, maintenance, repair, decommissioning, leak checks and gas recovery done only by a recognised fire-protection technician; for installation, maintenance, repair and decommissioning, the company where the technician works must be a recognised fire-protection company.","evidenceIds":["e1","e6","e2","e3"]},"conditions":[{"text":"Scope: section 6.8.2 of VLAREM II, non-classified stationary fire-protection equipment with fluorinated greenhouse gases or ozone-depleting substances; the company recognition of the second paragraph applies only to installation, maintenance, repair and decommissioning, not to leak checks or recovery.","evidenceIds":["e7","e1","e3"]},{"text":"Definitions of VLAREM II art. 1.1.2 for work on installations with fluorinated greenhouse gases or ozone-depleting substances, which expressly apply to section 6.8.2 (version 1533300 from 12 December 2026): fire-protection equipment (brandbeveiligingsapparatuur) is the equipment and systems used in fire-protection and fire-extinguishing applications, and fire extinguishers are part of it; installation is joining two or more pieces of equipment or circuits containing or designed for such gases to assemble a system where it will be operated, connecting gas-carrying conductors to complete a circuit, whether or not the system must be filled after assembly; maintenance is all activities, excluding recovery and leak checks, that involve opening circuits containing or designed for such gases, namely adding fluorinated greenhouse gases to the system, removing or reassembling components of the circuit or equipment, and repairing leaks; repair is restoring damaged or leaking products or equipment that contain or need such gases and of which a part contains or is designed for them; decommissioning is finally shutting down and taking out of operation or use a product or piece of equipment containing such gases; recovery is collecting and storing such gases from products, including containers, and equipment during maintenance or before disposal. The definition includes fire extinguishers, but section 6.8.2 concerns stationary equipment only; whether a given (for example portable) extinguisher is stationary is not stated and was not determined.","evidenceIds":["e13","e14","e15","e16","e17","e18","e19","e20","e7"]}],"exceptions":[{"text":"Technician requirement of the first paragraph only: for equipment with fluorinated greenhouse gases only (not ozone-depleting substances): a person holding proof of enrolment in training for the certificate of VLAREL art. 17/2, 2°, working under the supervision of a recognised fire-protection technician, for at most one year from enrolment; proof of enrolment is shown to the supervising authority on request.","evidenceIds":["e4"]},{"text":"Technician requirement of the first paragraph only: manufacturing and repair at the manufacturer's sites of containers or associated parts of stationary fire-protection equipment with fluorinated greenhouse gases.","evidenceIds":["e5"]},{"text":"Technician recognition only (VLAREL art. 57): a service provider established in another EEA state or in another Belgian region, who has a demonstrable professional qualification giving access there to the profession of technician of VLAREL art. 6, 2° (which lists the fire-protection technician in f)), is exempt from obtaining prior recognition for the temporary and incidental exercise of that profession. Art. 57 does not mention the company recognition of art. 6, 7°, c), so it is not recorded as lifting that requirement.","evidenceIds":["e9","e11"]},{"text":"Persons using the art. 57 exemption notify the competent department beforehand, by a written declaration, that they will provide the services in the Flemish Region. The declaration contains the data on insurance cover or similar protection for professional liability, and comes with proof of nationality, an attestation of lawful establishment in a member state for the activity and of no (even temporary) ban on practising when it is issued, and proof of professional qualifications.","evidenceIds":["e10"]}],"timing":[{"text":"The trainee exemption lasts at most one year from the date of enrolment and ends when the person obtains recognition.","evidenceIds":["e4"]},{"text":"Article version from 5 September 2016, still the version listed in the Codex copy of the versions in force on 13 December 2026.","evidenceIds":["e8"]},{"text":"VLAREL art. 6, 2°, f), is quoted from the version of 11 to 31 December 2026 and has the same wording in the version from 1 January 2027.","evidenceIds":["e11","e12"]},{"text":"The written declaration under VLAREL art. 57, § 2, is made before the services are provided.","evidenceIds":["e10"]}],"limitations":["The article still cites Regulation (EU) No 517/2014 and Regulation (EC) No 1005/2009 (see the currency line below). The saved VLAREL art. 6, 2°, f) and 7°, c) (versions up to 1 January 2027) name the fire-protection technician and company 'as stated in art. 4.4.8.1 or art. 6.8.2.1 of VLAREM II'. Art. 4.4.8.1 is the parallel rule for classified installations (lk-a245564b-46e0-4d9c-8d19-f45488971268). The recognition conditions of VLAREL are not claimed here.","Archived Codex Vlaanderen text of VLAREM II (flemish-vlarem-ii-1995); the passage has no version ID. The later dated Codex copy flemish-vlarem-ii-1995-codex-2026-12-13 (versions in force on 13 December 2026) shows art. 6.8.2.1 still in the version from 5 September 2016, word for word the same. Later amendments and the authentic Belgian Official Gazette publication were not verified.","LR5 improvement 2026-12-16 (currency of EU references): Regulation (EU) 2024/573, art. 37(1) and (5), repealed Regulation (EU) No 517/2014 and reads references to it under the correlation table of its annex X, which maps art. 4 (leak checks) to art. 5 of Regulation 2024/573 (eu-f-gas-regulation-2024-573); the EU leak-check thresholds and frequencies are not restated here. Whether Regulation (EC) No 1005/2009, cited for ozone-depleting substances, has been replaced (the wave notes name Regulation (EU) 2024/590) could not be verified because that regulation is not archived; the current ODS reference stays unknown. The Flemish text itself was not amended to the new references.","LR5 improvement 2026-12-16: two blind Opus initial reviews (run-lr5-opus-w16-b729-a and -b, package lp-b72945b5900f23e72b6e526a) found that the title extended the company recognition to leak checks and recovery and the trainee exemption to ozone-depleting substances; the title now follows the action and exceptions, and the non-classified scope of section 6.8.2 is stated with the Codex heading. Quotations re-checked against the archived text.","VLAREL art. 57 does not define 'temporary and incidental'; whether a given provider's activity qualifies is UNKNOWN. This exemption is separate from the recognition by right of holders of a valid certificate from another Belgian region or EEA state (VLAREL art. 32, § 2, 8°, b), read in passage p-dc930ebbf9c2aa058e2e4f90), which is not claimed here. VLAREL (flemish-vlarel-2010) is an archived Codex Vlaanderen consolidation without version IDs; art. 57 is shown from 3 May 2013 without an end date. Later amendments and the Belgian Official Gazette were not checked.","LR5 improvement 2026-12-23: added the VLAREL art. 57 exemption with its conditions.","The trainee and manufacturer exemptions each say that 'het eerste lid' does not apply, so they do not lift the company recognition of the second paragraph. How that recognition applies where an exempted person works is not stated in the article and is UNKNOWN.","The technician requirement, the company recognition and the VLAREL art. 57 declaration are kept in one record because they are cumulative conditions for the same work: the second paragraph applies to the company of the technician named in the first, and the art. 57 declaration is a condition of an exemption from the first. Each keeps its own scope above.","LR5 improvement 2026-12-23: limited the trainee and manufacturer exemptions to the technician requirement, replaced 'employed by' with the company where the technician works, and explained why the record is not split.","LR5 improvement 2026-12-24: a blind Opus initial review (claude-w25-rev-a, package lp-3714d965815cd1709b647059, MINOR) found that the art. 1.1.2 definitions that fix the scope of the reserved work were not stated; added them as a condition, quoted from the archived article version 1533300 (from 12 December 2026). The 'onderhoud' definition still refers to art. 4 of Regulation (EU) No 517/2014 and art. 23 of Regulation (EC) No 1005/2009 for leak checks (see the currency line above).","Research proposition, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-742de5f8-6081-48c4-9784-4eb157a7404d

- inputSha256: `71662030e830587749b9508e637a3e886c799ad1b6488b7ccc1a49804faeade4`
- dependencyDigests: `{"lk-69294932-5eaf-4ad2-b546-d8161edcc3d7": "3ba27c2cec110ecda08064cb2b8084ea5d65e1b8fcf4c2a6765e4cf565caa0a3", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "e225d4644200106e26f15e7b41b914708144e07949cd6d45f52b7c6862b822f2"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-17ee056513ada598990056a9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-fc76ea0e8a62b1feb2ad5083 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-46b5c172e1d82971fde71f49 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarebo-2007/p-2627fa28e7bc94282fd9996d (context), flemish-vlarebo-2007/p-b564b7b32e629bfb1133cd69 (cited), flemish-vlarebo-2007/p-ce9a0cd053a5a723b2a4cfb2 (context), flemish-dabm-decree-1995/p-be03bb96565b3f776998d094 (context), flemish-dabm-decree-1995/p-a3b8677900575155d26288ba (cited), flemish-dabm-decree-1995/p-b310363f8e6cd87ad77ae885 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-742de5f8-6081-48c4-9784-4eb157a7404d","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 20 (version from 1 April 2026): the operator of a risk installation who does not report its closure to OVAM within ninety days of the closure (Soil Decree art. 122 § 3, first sentence, with the term of § 1) commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1afd1036620cb13d9ec93f34","versionStart":"2026-04-01","quote":"122, §3, eerste volzin | De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in §1."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"ART 20. (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1afd1036620cb13d9ec93f34","versionStart":"2026-04-01","quote":"122, §1 | Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was."},{"id":"e7","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :"},{"id":"e8","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;"},{"id":"e9","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e10","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;"},{"id":"e11","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;"},{"id":"e12","sourceId":"flemish-vlarebo-2007","passageId":"p-b564b7b32e629bfb1133cd69","versionId":"1494946","versionStart":"2024-02-12","quote":"5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning."},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;"},{"id":"e14","sourceId":"flemish-dabm-decree-1995","passageId":"p-a3b8677900575155d26288ba","versionStart":"2026-11-03","quote":"11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;"}],"actor":{"text":"The operator (exploitant) of a risk installation (risico-inrichting) that is closed.","evidenceIds":["e1"]},"action":{"text":"Not reporting the closure of the risk installation to OVAM within the term of art. 122 § 1 is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"A risk installation is closed.","evidenceIds":["e1","e6"]}],"exceptions":[{"text":"Not risk installations for the Soil Decree and VLAREBO (VLAREBO art. 21, second paragraph, version from 12 February 2024), so the closure report and this infringement do not concern them: 1° installations closed before 11 February 1946; 2° temporary installations and activities of DABM art. 5.1.1, 11° (installations and activities designated by the Flemish Government that are used on a temporary basis, for at most one year if linked to a construction site or at most three months otherwise, and whose operation has no lasting consequences for people and the environment); 3° mobile or movable installations or activities of DABM art. 5.1.1, 10° (installations or activities designated by the Flemish Government that by their nature can be used at different locations, whether or not within a permitted installation); 4° the use of waste for a functional paving on top of existing soil where the waste is clearly distinguishable from the soil material; 5° installations for soil remediation works for which the conformity certificate of the (limited) soil remediation project counts as notification or environmental permit. Which installations the Government has designated under 10° and 11°, and whether a given site installation falls under any of these exclusions, was not determined.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"timing":[{"text":"Within ninety days after the closure (term of art. 122 § 1).","evidenceIds":["e6"]},{"text":"Annex 1, art. 20 in the version from 1 April 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Ninety days.","evidenceIds":["e6"]},{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","The row for art. 122 § 1 (exploratory soil investigation within ninety days) is a separate listed row, quoted here only for the term. The substantive closure-notification duty, its form and the report to be supplied on pain of inadmissibility are in lk-69294932-5eaf-4ad2-b546-d8161edcc3d7. Risk installations are those on the Government's list (Soil Decree art. 2, 14° and art. 6); whether a company's installation is on it was not determined. Soil Decree art. 122 (Codex version 1319827, from 17 July 2017) has a future version 1429130 with a placeholder start date (3000-01-01) whose § 3 first sentence is the same; its commencement is unknown.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 20, in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-895cf5b9-aba4-40c2-8637-0856bfe8e188, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; Soil Decree art. 122 § 3, first sentence, report of the closure of a risk installation to OVAM. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","LR5 improvement 2026-12-24: a blind Opus initial review (claude-w25-rev-a, package lp-3714d965815cd1709b647059) found that the exclusions from risk installations of VLAREBO art. 21, second paragraph, were not stated; added them as an exception with the definitions of DABM art. 5.1.1, 10° and 11° (version from 3 November 2026) that it refers to. Quotations checked against the archived VLAREBO (version 1494946) and DABM texts.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-895cf5b9-aba4-40c2-8637-0856bfe8e188","evidenceIds":["e1"],"note":"Atomic successor: Soil Decree art. 122 § 3, first sentence, report of the closure of a risk installation to OVAM."},{"type":"DEPENDS_ON","target":"lk-69294932-5eaf-4ad2-b546-d8161edcc3d7","evidenceIds":["e1"],"note":"Substantive closure-notification duty of Soil Decree art. 122 § 3 that the annex row lists."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9

- inputSha256: `4c7f47874685c65b5dc4bd2396d473dcaf078c4fa4852eea158acd6ddca417c5`
- dependencyDigests: `{"lk-783027f4-8a6a-4c86-9020-33f16ea58c08": "14acf16d3e582dbe03e4e0e30118dfe4d00d37ddd9075d26375b5061172f6330", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "e225d4644200106e26f15e7b41b914708144e07949cd6d45f52b7c6862b822f2"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-ffbbea7a86eed6579fcb7ceb (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-8f669aa46c59c63588c9369e (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3ccc12d753f14c7c432aef10 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fbd49334d5f470d2e608348d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ebe74952adfbc4561d38629c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c1992596fd3afdf4ef136c4a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarem-ii-1995/p-f6480546b3323e0e3525f091 (context), flemish-vlarem-ii-1995/p-28136c51a8ff752e516df673 (cited), flemish-vlarem-ii-1995/p-dfc476515043af462dff1c4d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 12 (version from 3 November 2026): an operator of a rubric 60 installation filling quarries, excavations or other pits (VLAREM II chapter 5.60) who does not keep the register of VLAREM II art. 5.60.3 § 4 on the supply of non-contaminated soil materials, unless the permit provides otherwise, commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-8f669aa46c59c63588c9369e","versionStart":"2026-11-03","quote":"5.60.3, § 4 | Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin tenminste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen: 1° | | het volgnummer, de datum en het uur van de aanvoer; 2° | | de herkomst en de oorsprong; 3° | | de vervoerder; 4° | | de aangevoerde hoeveelheid; 5° | | opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"ART 12. (vanaf 2026-11-03)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst."},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28136c51a8ff752e516df673","quote":"(ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)"}],"actor":{"text":"The operator (exploitant) of an installation classified under rubric 60 of the classification list (VLAREM II chapter 5.60, art. 5.60.1).","evidenceIds":["e1","e6"]},"action":{"text":"Not keeping a register of each supply of non-contaminated soil materials with sequence number, date and hour, provenance and origin, carrier, quantity supplied and remarks on the batch including refused loads where applicable, is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The installation is classified under rubric 60 (scope of chapter 5.60, art. 5.60.1).","evidenceIds":["e6"]}],"exceptions":[{"text":"The register duty applies unless the environmental permit for the classified installation states otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Annex 1, art. 12 in the version from 3 November 2026.","evidenceIds":["e2"]},{"text":"Scope article VLAREM II art. 5.60.1: inserted by the Flemish Government decree of 31 May 2002, art. 4, I, from 29 June 2002, according to the bracketed note in the archived text (the Codex header carries no start date).","evidenceIds":["e7"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","The substantive register duty of VLAREM II art. 5.60.3, § 4, the rubric 60 thresholds and the rubric 60 exclusions are in lk-783027f4-8a6a-4c86-9020-33f16ea58c08; the separate acceptance conditions of § 2 are in lk-8c77a728-0fdd-4533-92af-0dba058a63ab. Both succeed the retired records lk-501532f6-85d9-4289-85fd-06bbff45140b (merged) and lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395 (split). The archived VLAREM II art. 5.60.1 header has no start date ('(vanaf )'), but the article text carries the bracketed note that it was inserted by the Flemish Government decree of 31 May 2002, art. 4, I, with effect from 29 June 2002; that date was not verified in the Belgian Official Gazette.","A construction company is concerned only if it operates a rubric 60 filling installation; one that only delivers soil is not the register keeper.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 12, in the version headed '(vanaf 2026-11-03)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified. The rows quoted are identical in the earlier version headed '(vanaf 2026-04-01)' of the same annex article.","LR5 improvement 2026-12-16: split from the compound record lk-68532ae2-f87b-4772-83f3-af4d88051f39, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREM II art. 5.60.3 § 4 register of a filling installation (rubric 60). Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON link and the text pointed at lk-501532f6-85d9-4289-85fd-06bbff45140b (MERGED) and lk-0eb3ad8f-ba22-4b86-89d6-a226dabcc395 (SPLIT), retired records (orchestrator graph finding DEPENDENCY_ON_INACTIVE); retargeted to lk-783027f4-8a6a-4c86-9020-33f16ea58c08, the active record of art. 5.60.3, § 4. The annex 1, art. 12 row and the DABM art. 16.6.6 fine were re-checked against the archived texts; no other change.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","LR5 improvement 2026-12-24: an Opus final review (run-lr5-opus-w22-fine-fa, package lp-344f446943fa70d8d30373ca, MINOR) found the statement that the start of the art. 5.60.1 scope wording is unknown overly cautious; it now gives the insertion note of the archived text (31 May 2002 decree, from 29 June 2002), not verified in the Gazette.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-68532ae2-f87b-4772-83f3-af4d88051f39","evidenceIds":["e1"],"note":"Atomic successor: VLAREM II art. 5.60.3 § 4 register of a filling installation (rubric 60)."},{"type":"DEPENDS_ON","target":"lk-783027f4-8a6a-4c86-9020-33f16ea58c08","evidenceIds":["e1"],"note":"Substantive register duty of VLAREM II art. 5.60.3, § 4 (with its permit reservation, the chapter 5.60 scope and the rubric 60 thresholds and exclusions) that the annex row lists, stated in that record."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-51bbddf11ef40c0360f1cb2d (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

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

### flemish-vlarel-2010 p-b28a630f39ac98c06d9a1b48 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART. 57. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-bdb3167304c98d66eb7e1e69 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
§ 1. Dienstverrichters die zijn gevestigd in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, en die over een aantoonbare beroepskwalificatie beschikken die in hun lidstaat of gewest toegang geeft tot het uitoefenen van het beroep van technicus, vermeld in artikel 6, 2°, zijn voor de tijdelijke en incidentele uitoefening van dat beroep vrijgesteld van het verkrijgen van een voorafgaande erkenning.
```

### flemish-vlarel-2010 p-80e28e756395ad9c5ef71178 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
§ 2. De personen, vermeld in paragraaf 1, brengen de bevoegde afdeling door middel van een schriftelijke verklaring, met daarin de gegevens over de verzekeringsdekking of soortgelijke individuele of collectieve vormen van bescherming inzake beroepsaansprakelijkheid, vooraf op de hoogte van het feit dat ze de vermelde diensten gaan verrichten in het Vlaamse Gewest. Overeenkomstig artikel 7 van de EU-Richtlijn 2005/36/EG worden bij die verklaring van de volgende documenten gevoegd :
1° een bewijs van de nationaliteit van de dienstverrichter;
2° een attest dat de houder ervan rechtmatig in een lidstaat gevestigd is om er de werkzaamheden in kwestie uit te oefenen, en dat hem op het moment van afgifte van het attest geen beroepsuitoefeningsverbod is opgelegd, ook niet tijdelijk;
3° een bewijs van beroepskwalificaties.
```

### flemish-vlarel-2010 p-a503433ca2eae0bdb00a12de (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
ART. 91. (vanaf 2013-05-03)
```

### flemish-vlarel-2010 p-2c1c256e6620333a0ccd02fe (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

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

### flemish-vlarel-2010 p-9b5e68cee2f72f0f9e49c5c4 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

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

### flemish-vlarel-2010 p-6c68374504d9888f251e54f2 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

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

### flemish-vlarel-2010 p-d62194cccf309d6badd7ce17 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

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

### flemish-vlarel-2010 p-90dca65d0595dbe20a64e255 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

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

### flemish-vlarel-2010 p-8cf2fac7aba6445c6e654217 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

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

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-ef6d55702522f2226d2921d8 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
13° azimut: richting waarnaar de directionele zendantenne is gericht (0°= noorden, 90°= oosten, 180°= zuiden, 270°= westen);
14° tilt : de hoek ten opzichte van het horizontale vlak waarin de zendantenne het meeste vermogen uitzendt;
15° horizontale openingshoek : hoek in het horizontale vlak waarin het meeste vermogen uitgezonden wordt;
16° verticale openingshoek : hoek in het verticale vlak waarin het meeste vermogen uitgezonden wordt;
17° winst : het quotiënt van de stralingsintensiteit in het vrije veld van een zendantenne in een bepaalde richting ten opzichte van de stralingsintensiteit die onder gelijke omstandigheden geproduceerd zou worden door een hypothetische ideale zendantenne die in alle richtingen evenveel straalt (isotrope zendantenne). Als geen specifieke richting is opgegeven, is dit de grootst mogelijke quotiënt over alle richtingen;
18° verandering aan een vast opgestelde zendantenne : elke wijziging van de technische karakteristieken (bijvoorbeeld azimut, afmetingen, hoogte vanaf het grondniveau tot het midden van de zendantenne, frequentie, het aan de antenne geleverde maximale vermogen, tilt, horizontale openingshoek, verticale openingshoek, stralingspatroon en winst) van een vast opgestelde zendantenne;
19° verblijfplaats : een plaats die voldoet aan een of meer van de volgende beschrijvingen :
a) lokaal van een gebouw waar personen kunnen verblijven, zoals lokalen van woningen, scholen, crèches, ziekenhuizen, rust- en verzorgingstehuizen;
b) bedrijfsruimte waar werknemers zich regelmatig bevinden;
c) speelplaatsen van scholen;
20° enkelvoudig SAR : het specifieke absorptietempo van een vast opgestelde zendantenne. Het specifieke absorptietempo is de hoeveelheid elektromagnetische energie die per tijdseenheid en per massa wordt geabsorbeerd.
21° operator: de uitbater van de frequentie die een vaste of tijdelijk opgestelde zendantenne gebruikt;
22° straalverbindingen: point-to-point-microgolfantennes die een smalle bundel elektromagnetische straling uitzenden en ontvangen met duidelijke en onbelemmerde zichtlijnen tussen beide uiteinden van een transmissiepad of verbinding.
23° Hgem, 30 min: gemiddelde (RMS) magnetische veldsterkte over een willekeurige periode van dertig minuten, uitgedrukt in A/m;
24° kennisgeving: overzicht van de technische gegevens en locaties van de vast opgestelde zendantennes dat voldoet aan de bepalingen van artikel 6.10.2.2bis voor een operator.
DEFINITIES WINDTURBINES (afdeling 5.20.6)
1° « slagschaduw » :
schaduw die afkomstig is van een bewegende rotor van een windturbine als de intensiteit van het ingestraalde zonlicht hoger is dan 120 W/m2 op een vlak loodrecht op de invalsrichting van de zon;
2° « verwachte slagschaduw » :
het aantal uren slagschaduw dat aan de hand van de aannames, vermeld in punt F14 van de toelichtingsbijlage bij de aanvraag van een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, vervat in bijlage 4B van titel I van het VLAREM, verwacht mag worden;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-3a2b1959e99c4326ddbe1127 (cited by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
3° « effectieve slagschaduw » :
het aantal uur slagschaduw dat effectief ter hoogte van een relevant slagschaduwgevoelig object opgetreden is, bepaald op basis van metingen of bepaald uit het logboek van de turbines;
4° « slagschaduwgevoelig object » :
een binnenruimte waar slagschaduw van windturbines hinder kan veroorzaken;
5° « slagschaduwkalender » :
een overzicht waarin voor elke dag van een jaar de tijdsspanne met de astronomisch maximaal mogelijke slagschaduwduur weergegeven wordt;
6° "tiphoogte" : masthoogte, vermeerderd met de helft van de rotordiameter.
DEFINITIES WERKZAAMHEDEN AAN BEPAALDE INSTALLATIES MET GEFLUOREERDE BROEIKASGASSEN OF OZONLAAGAFBREKENDE STOFFEN (HOOFDSTUK 4.4 (AFDELING 4.4.8), HOOFDSTUK 5.2 (ARTIKEL 5.2.2.5.2, § 9), HOOFDSTUK 5.15 (ARTIKEL 5.15.0.8), HOOFDSTUK 5.16 (ARTIKEL 5.16.3.3, § 1BIS) EN HOOFDSTUK 6.8 (ARTIKEL 6.8.1.1 EN AFDELING 6.8.2 TOT EN MET 6.8.6)
1° "installatie" : het samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, om een systeem te monteren op de plaats waar het zal worden geëxploiteerd, dat met zich meebrengt dat gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
2° "onderhoud" : alle activiteiten, met uitsluiting van terugwinning en controles op lekken als vermeld in artikel 4 van verordening (EU) nr. 517/2014 van het Europees Parlement en de Raad van 16 april 2014 betreffende gefluoreerde broeikasgassen en tot intrekking van Verordening (EG) nr. 842/2006 en artikel 23 van verordening (EG) nr. 1005/2009 van het Europees Parlement en de Raad van 16 september 2009 betreffende de ozonlaag afbrekende stoffen, die met zich brengen dat de circuits die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of daartoe ontworpen zijn, worden geopend, namelijk het toevoegen aan het systeem van gefluoreerde broeikasgassen, het verwijderen van een of meer onderdelen van het circuit of de apparatuur, het opnieuw monteren van twee of meer onderdelen van het circuit of de apparatuur, alsook het repareren van lekkages;
3° "reparatie" : het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevatten of nodig hebben voor de werking ervan, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
4° "buitendienststelling" : het definitieve stilleggen en buiten werking of gebruik stellen van een product of deel van de apparatuur dat gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen bevat;
5° "terugwinning" : het verzamelen en opslaan van gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen uit producten, waaronder houders, en apparatuur gedurende het onderhoud, dan wel voorafgaand aan de verwijdering van de producten of de apparatuur;
6° "koelinstallatie" : het geheel van de onderdelen en apparaten die nodig zijn voor de werking van een koelsysteem. Het gaat hier ook om luchtconditioneringsinstallaties en warmtepompen die een koelsysteem bevatten;
7° "brandbeveiligingsapparatuur" : de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen. Brandblussers maken hier ook deel van uit;
8° "elektrische schakelinrichtingen" : schakeltoestellen en combinaties daarvan met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en de omzetting van elektrische energie;
9° koelwagen: een motorvoertuig met een gewicht van meer dan 3,5 ton dat primair bestemd en gebouwd is om goederen te vervoeren en dat met een koeleenheid is uitgerust;
10° koelaanhangwagen: een voertuig dat bestemd en gebouwd is om door een vrachtwagen of een trekker te worden gesleept, primair om goederen te vervoeren en dat met een koeleenheid is uitgerust.
DEFINITIES HOUT (Hoofdstuk 5.19)
1° direct verwarmde droger: een droger waarbij hete gassen, afkomstig van een stookinstallatie of enige andere bron, in rechtstreeks contact staan met de te drogen deeltjes, strengen of vezels. Het drogen gebeurt door convectie;
```

### flemish-vlarem-ii-art-1-1-2-2026-12-12 p-5954bbb08d4f162920d32ad0 (context by lk-229f4b3e-5c85-4d95-83c0-596c519e4a51)

```text
2° indirect verwarmde droger: een droger waarbij het drogen uitsluitend wordt bereikt door stralings- en geleidingswarmte;
3° hybride verwarmde droger: indirect verwarmde droger waarbij een beperkt deel warme gassen van de verbrandingsinstallatie rechtstreeks over de deeltjes, strengen of vezels gevoerd wordt om de waterdamp af te voeren;
4° type droger: ofwel direct verwarmde, ofwel indirect verwarmde, ofwel hybride verwarmde droger;
5° bestaande droger: de som van alle types drogers van de inrichting die vóór 28 december 2002 zijn vergund en waarbij de som van de individuele capaciteiten bepalend is voor de capaciteitscategorie;
6° nieuwe droger: de individuele drooginstallatie die op of na 28 december 2002 is vergund en waarbij de individuele capaciteit bepalend is voor de capaciteitscategorie.
DEFINITIES MAGNETISCHE VELDEN VAN HOOGSPANNINGSVERBINDINGEN (hoofdstuk 2.18 en 6.14)
1° hoogspanningsverbindingen: de bovengrondse leidingen voor elektriciteit met een nominale spanning van 30 kV of hoger of de ondergrondse kabels voor elektriciteit met een nominale spanning van 30 kV of hoger.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-17ee056513ada598990056a9 (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d; excerpt; retrieve the complete passage with source.passages)

```text
ART 20. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
27, §1, eerste lid | Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
28, §2, eerste lid | Een oriënterend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Een verslag van het oriënterend bodemonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
29 | Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risicogrond.
30 | In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd: 1° in dat privatieve deel is of was een risico-inrichting gevestigd; 2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel. Het oriënterend bodemonderzoek wordt uitgevoerd o
[... 5893 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1afd1036620cb13d9ec93f34 (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
69, §2 | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat bodemverontreiniging een onmiddellijk gevaar vormt en veiligheidsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
70, §2, eerste volzin | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat voorzorgsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
78, tweede volzin | Het evaluatierapport wordt aan de bevoegde overheid en de OVAM overgemaakt.
96 | “Een erkende bodemsaneringsorganisatie heeft minstens de volgende taken met betrekking tot de activiteit waarvoor ze is opgericht: 1° het opmaken van een algemeen bodempreventieplan; 2° het stimuleren en optimaliseren van onderzoeks- en saneringsconcepten; 3° het verlenen van advies inzake preventie, beheersing, bodemonderzoek en bodemsanering van de bodemverontreiniging, alsook inzake de voorbereiding en opvolging van voorzorgsmaatregelen, aan de personen die met de bodemsaneringsorganisatie een overeenkomst hebben gesloten als vermeld in artikel 97, §1.
97, §2, eerste twee volzinnen | De erkende bodemsaneringsorganisatie voert de beschrijvende bodemonderzoeken en de bodemsaneringen waarvoor ze conform §1 een overeenkomst heeft gesloten uit overeenkomstig de termijnen die opgenomen zijn in het saneringsprogramma dat jaarlijks aan de OVAM ter goedkeuring moet worden voorgelegd. Dat saneringsprogramma omvat minstens de lijst en de prioriteit van alle beschrijvende bodemonderzoeken en bodemsaneringen waartoe de erkende bodemsaneringsorganisatie zich verbonden heeft overeenkomstig §1.
101, §1 | Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver.
101, §2 | De onderhandse akte waarin de overdracht van gronden wordt vastgelegd, bevat de inhoud van het bodemattest.
101, §3, eerste volzin | In alle akten betreffende de overdracht van gronden neemt de instrumenterende ambtenaar de verklaring van de overdrager of desgevallend de gemandateerde op dat de verwerver voor het sluiten van de overeenkomst op de hoogte is gebracht van de inhoud van het bodemattest.
101, §3, tweede volzin | De instrumenterende ambtenaar neemt tevens de inhoud van het bodemattest in de akte op.
102, §1, eerste lid, tweede lid, eerste zin | Risicogronden kunnen slechts overgedragen worden als er vooraf een oriënterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd. In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek.
102, §2 | Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
117 | In de akte houdende overdracht van de gronden vermeldt de instrumenterende ambtenaar dat de bepalingen van afdeling II werden toegepast.
122, §1 | Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
122, §3, eerste volzin | De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in §1.
123, §1 | Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
124, §1 | De Vlaamse Regering wijst de waterbodems aan waar de beheerder binnen een door haar bepaalde termijn op eigen initiatief en op eigen kosten een waterbodemonderzoek moet uitvoeren.
125, §3 | Een waterbodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure vastgesteld door de Vlaamse Regering. Bij ontstentenis van dergelijke standaardprocedure wordt het waterbodemonderzoek uitgevoerd volgens een code van goede praktijk.
142, tweede lid | Een siteonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vermeld in artikel 44, tweede lid, voor de bodem verontreinigende activiteit waarvoor de site is vastgesteld. Bij gebrek aan een dergelijke standaardprocedure wordt het siteonderzoek uitgevoerd volgens een code van goede praktijk. Een verslag van siteonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fc76ea0e8a62b1feb2ad5083 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d; excerpt; retrieve the complete passage with source.passages)

```text
ART 21. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
5 | De monsternemingen in het kader van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 worden uitgevoerd volgens de methodes die in het CMA zijn vastgesteld.
6, eerste lid | De analyses in het kader van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 worden uitgevoerd volgens de methodes die in het CMA zijn vastgesteld of volgens een methode die door de OVAM gelijkwaardig wordt verklaard.
61 | De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij het VLAREBO-besluit van 14 december 2007, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema : 1° een eerste maal : a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011; b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van het VLAREBO-besluit van 14 december 2007 is aangevat : voor 31 december 2015; c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van het VLAREBO-besluit van 14 december 2007 is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen zes jaar na de aanvang van de exploitatie; d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van het VLAREBO-besluit van 14 december 2007 is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen tien jaar na de aanvang van de exploitatie; 2° vervolgens periodiek om de tien jaar.
62 | De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij het VLAREBO-besluit van 14 december 2007, met de letter A zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema : 1° een eerste maal : a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013; b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van het VLAREBO-besluit van 14 december 2007 is aangevat : voor 31 december 2017; c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van het VLAREBO-besluit van 14 december 2007 is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie; d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van het VLAREBO-besluit van 14 december 2007 is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie; 2° vervolgens periodiek om de twintig jaar.
81, derde lid, tweede volzin | De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan.
86, tweede lid, eerste vijf zinnen | Binnen een termijn van tien dagen na ontvangst ervan maakt de burgemeester het bodemsaneringsproject gedurende dertig dagen bekend door aanplakking van een bericht op de plaats waar de bodemsaneringswerken gepland zijn en op de plaatsen die gereserveerd zijn voor de officiële berichten van bekendmaking. Gedurende diezelfde periode van dertig dagen legt hij het bodemsaneringsproject ter inzage bij de diensten van het gemeentebestuur. Tijdens die periode van bekendmaking kan iedereen schriftelijk bezwaren en opmerkingen richten aan het college van burgemeester en schepenen. Na afloop van de periode van bekendmaking maakt de burgemeester een proces-verbaal op over de ingediende bezwaren en opmerkingen. Uiterlijk vijftig dagen na ontvangst van het bodemsaneringsproject wordt het proces-verbaal aan de OVAM bezorgd.
89, §1, tweede lid, eerste zin | Als de OVAM aanvullingen of wijzigingen oplegt, kan ze een termijn bepalen waarbinnen het aangepaste bodemsaneringsproject aan de OVAM moet worden bezorgd.
103, eerste lid | De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken: 1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren; 2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben.
104, eerste zin | Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een beëdigd l
[... 812 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-46b5c172e1d82971fde71f49 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
ART 19. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 26 maart 2004 houdende regels tot uitvoering van het oppervlaktedelfstoffendecreet, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
14, § 2, tweede zin | De nieuwe vergunninghouder stelt het departement hiervan per beveiligde zending in kennis.
15, § 3, eerste lid | Indien de vergunninghouder een tijdelijke opslag van de uit zijn onderzoeksareaal gewonnen oppervlaktedelfstoffen voorziet op een perceel dat geen deel uitmaakt van de aanvraag, dient hij het departement daarvan schriftelijk en voorafgaandelijk op de hoogte te brengen, met opgave van de referenties van dit perceel. Dit geldt zowel voor percelen gelegen binnen als buiten het ontginningsgebied.
24 | Uiterlijk op 31 maart na elk volledig kalenderjaar vanaf de start van de vergunningstermijn bezorgt de vergunninghouder aan het departement een voortgangsrapport over de exploitatie en de eindafwerking in het voorbije kalenderjaar, in de vorm van een digitale zending in een geschikt uitwisselingsformaat, vastgesteld door het departement. Bij wijze van uitzondering heeft het eerste basisvoortgangsrapport betrekking op de periode vanaf de aanvang van de ontginning tot en met het einde van het eerste volledige kalenderjaar dat binnen de vergunningstermijn valt. De verplichting om jaarlijks een voortgangsrapport te bezorgen aan het departement, eindigt met een laatste basisvoortgangsrapport wanneer de eindafwerking volledig gerealiseerd is. Na een eerste basisvoortgangsrapport kunnen de daaropvolgende jaarlijkse voortgangsrapporten zich beperken tot het aanleveren van de gegevens die wijzigingen inhouden ten opzichte van de vorige voortgangsrapporten. Ook ingeval er in het voorbije kalenderjaar geen enkele wijziging is opgetreden, wordt dit aan het departement gemeld. In elk geval wordt om de vijf jaar een geactualiseerd basisvoortgangsrapport aan het departement bezorgd. Het basisvoortgangsrapport bevat minstens de volgende gegevens: 1° de stand van zaken betreffende de ontginning die bestaat uit een situeringsplan en een opgave van de ontgonnen hoeveelheden, eventueel opgesplitst in de verschillende soorten delfstoffen, en de gerealiseerde dieptes; 2° een digitaal grafisch opmetingsbestand, gerefereerd in het Lambert BD72-stelsel en de Tweede Algemene Waterpassing (TAW). Daarin zijn de volgende gegevens opgenomen: a) kadastrale gegevens; b) grens van de vergunning; c) situering van alle gebouwen; d) situering van de toegangswegen en uitbatingswegen; e) aanduiding van grachten, beken en andere waterlopen; f) aanduiding van de ontginningsfronten; g) voldoende hoogtepeilen van het maaiveld; h) voldoende hoogtepeilen van het oorspronkelijke reliëf binnen de vergunning, voor het gedeelte van de vergunning waar de ontginning aangevat wordt na 1 januari 2018; i) in geval van droge ontginning: voldoende hoogtepeilen langs taluds en ontginningsfronten; j) in geval van natte ontginning: voldoende peilpunten van de baggerzones; k) voldoende hoogtepeilen of voldoende peilpunten van de gerealiseerde opvullingen en de definitieve eindafwerking; l) aanduiding van waterplassen, slibbekkens en andere bekkens; m) aanduiding, met behulp van inkleuring of arcering, van de delen die niet in ontginning zijn of die onaangeroerd zijn, de delen die in ontginning, inclusief afgedekt, zijn, en de delen die hun eindafwerking gekregen hebben; n) aanduiding van de referentiepunten voor de opeenvolgende metingen; 3° een tabel met een bondige beschrijving van de referentiepunten, onder meer piket, grenspaal, merkteken en hoek van het gebouw, samen met de respectieve coördinaten in Lambert BD72/TAW; 4° de grondbalans met de geraamde hoeveelheden teelaarde en overige dekgronden, de werkelijk gerealiseerde depots, de hergebruikte teelaarde, dekgronden en tussenlagen in het kader van de eindafwerking of de nabestemming en de nog te reserveren teelaarde, dekgronden en tussenlagen; 5° een plan met de zonering en fasering van de ontginning en met vermelding van de oppervlakten van de verschillende zones; 6° de stand van zaken betreffende de realisatie van de eindafwerking, met opgave van de percelen of delen van percelen waarvan de eindafwerking is gerealiseerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d, lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-vlarebo-2007 p-2627fa28e7bc94282fd9996d (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
Overeenkomstig artikel II.31 van het bestuursdecreet van 7 december 2018 bezorgt de gemeente op eenvoudig schriftelijk verzoek informatie uit de gemeentelijke inventaris aan iedereen die erom vraagt.
```

### flemish-vlarebo-2007 p-b564b7b32e629bfb1133cd69 (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
De lijst van risico-inrichtingen wordt vastgesteld als volgt:
1° in bijlage I, gevoegd bij dit besluit (kolom 'Categorie'): de risico-inrichtingen waarvan de exploitatie is aangevat voor 1 juni 2015;
2° In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid: de risico-inrichtingen waarvan de exploitatie is aangevat na 31 mei 2015;
3° de uitvoering van brandblusoefeningen waarbij PFAS-houdend blusschuim gebruikt wordt of werd.
De volgende inrichtingen worden voor de toepassing van het Bodemdecreet en dit besluit niet beschouwd als risico-inrichtingen :
1° inrichtingen waarvan de sluiting dateert van voor 11 februari 1946;
2° tijdelijke inrichtingen en activiteiten als vermeld in artikel 5.1.1, 11°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
3° mobiele of verplaatsbare inrichtingen of activiteiten als vermeld in artikel 5.1.1, 10°, van Titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
4° de aanwending van afvalstoffen voor een functionele verharding boven op een bestaande bodem waarbij de afvalstoffen duidelijk onderscheidbaar zijn van het bodemmateriaal;
5° inrichtingen in het kader van bodemsaneringswerken waarvoor het conformiteitsattest van het bodemsaneringsproject of beperkt bodemsaneringsproject geldt als meldingsakte of omgevingsvergunning.
In kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid wordt aangegeven op welke risico-inrichtingen de onderzoeksplicht, vermeld in artikel 33bis van het Bodemdecreet, van toepassing is, en voor welke van die risico-inrichtingen de eenmalige onderzoeksplicht van artikel 33bis, § 2, van het Bodemdecreet wordt uitgevoerd vóór 7 januari 2014 en voor welke van die risico-inrichtingen vóór 7 juli 2015.
```

### flemish-vlarebo-2007 p-ce9a0cd053a5a723b2a4cfb2 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
In dit hoofdstuk wordt verstaan onder :
1° bouwkundig bodemgebruik : het niet-vormvaste gebruik van bodemmaterialen in een waterwerk, dijklichaam, wegenbouwkundig werk, bouwwerk en elk ander niet-vormvast gebruik van bodemmaterialen waarin de functie van de bodemmaterialen duidelijk te onderscheiden is van de functie van de onderliggende of omringende bodem;
2° eindgebruiker :
a) de eigenaar, exploitant of gebruiker van de ontvangende grond die de opdracht heeft gegeven om de bodemmaterialen te gebruiken;
b) de eigenaar of exploitant van de vergunde inrichting die de bodemmaterialen aanvaardt om ze te gebruiken in een vormvast product;
c) de waterloopbeheerder voor de oeverdeponie van bagger- en ruimingsspecie langs onbevaarbare waterlopen en grachten, beheerd door polders of wateringen ter uitvoering van de wet van 28 december 1967 op de onbevaarbare waterlopen en het koninklijk besluit van 30 januari 1958 houdende algemeen politiereglement van de polders en van de wateringen die stellen dat aangelanden de voorwerpen en stoffen, opgehaald uit de bedding van de waterloop, moeten laten plaatsen op hun grond;
3° fysisch scheiden : het wegnemen van een deel of het geheel van de steenfractie en andere bodemvreemde materialen dan stenen uit de bodemmaterialen;
4° initiatiefnemer van de werken :
a) de bouwheer van de grondwerken op de plaats van de uitgraving;
b) de waterloopbeheerder op de plaats van het baggeren of ruimen of degene die opdracht heeft gegeven tot het baggeren of het ruimen;
c) de bouwheer van de grondwerken op de plaats waar het bentonietslib vrijkomt;
d) de exploitant van de inrichting waar de grondbrij vrijkomt;
5° kadastrale werkzone: een geheel van gronden, met soortgelijke kenmerken die een gelijkwaardig betekenisvol effect op het milieu hebben of een gelijkwaardig betekenisvol risico voor de volksgezondheid inhouden, dat afgebakend wordt met het oog op het gebruik van bodemmaterialen in het kader van de uitvoering van een project.
De soortgelijke kenmerken hebben betrekking op de bodem, de functies die de bodem vervult of zal vervullen en de activiteiten die op de bodem worden uitgeoefend, in het bijzonder:
a) het bestemmingstype, de voormalige en huidige functie van de gronden;
b) de toekomstige functie van de gronden;
c) de verontreinigingshypothese voor de bodem van de gronden;
d) de verontreinigingskarakteristieken van de bodem van de gronden:
1) de verontreinigingstoestand;
2) het verspreidingspatroon;
```

### flemish-dabm-decree-1995 p-be03bb96565b3f776998d094 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
ART. 3.5.3. (vanaf 2026-11-03)
De Vlaamse Regering kan bepalen dat het verstrekken van gegevens, voorgeschreven door de regelgeving inzake leefmilieu, aan de Vlaamse Regering of aan rechtspersonen die van het Vlaamse Gewest afhangen, door middel van een milieujaarverslag gebeurt.
De Vlaamse Regering bepaalt de inhoud van het milieujaarverslag, alsmede de wijze waarop en de termijn waarbinnen het wordt medegedeeld. Ze bepaalt aan welke instelling of dienst het milieujaarverslag wordt medegedeeld. Zij kan aan die instelling of dienst opdragen het gehele of gedeeltelijke verslag of de gehele of gedeeltelijke inhoud ervan aan andere instellingen of diensten te bezorgen. Zij kan de verplichting tot het opstellen van een milieujaarverslag gefaseerd invoeren.
```

### flemish-dabm-decree-1995 p-a3b8677900575155d26288ba (cited by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
ART. 5.1.1. (vanaf 2026-11-03)
In deze titel wordt verstaan onder:
1° activiteiten: de werken en handelingen, vermeld in de indelingslijst;
2° decreet van 25 april 2014: het decreet van 25 april 2014 betreffende de omgevingsvergunning;
3° emissie: de directe of indirecte uitstoot van stoffen, trillingen, warmte, licht of geluid uit puntbronnen of diffuse bronnen van inrichtingen en activiteiten in de lucht, het water of de bodem;
4° exploitant: de natuurlijke persoon of rechtspersoon die een ingedeelde inrichting exploiteert of voor de rekening van wie ze wordt geëxploiteerd;
5° exploiteren: het installeren, in werking stellen, gebruiken of in stand houden van ingedeelde inrichtingen of het aanvangen en uitvoeren van ingedeelde activiteiten;
6° GPBV-installatie: een vaste technische eenheid waarin een of meer van de activiteiten en processen, vermeld in de indelingslijst, en aangeduid met de letter X in de vierde kolom van de indelingslijst, alsook andere op dezelfde locatie ten uitvoer gebrachte en daarmee rechtstreeks samenhangende activiteiten plaatsvinden die technisch in verband staan met de voormelde activiteiten en die gevolgen kunnen hebben voor de emissies en de verontreiniging;
7° indelingslijst: de lijst, vastgesteld door de Vlaamse Regering bestaande uit rubrieken die een omschrijving omvatten van de inrichtingen en activiteiten die ernstige risico's of hinder voor de mens en het milieu kunnen inhouden;
8° ingedeelde inrichting of activiteit: één inrichting of activiteit en de aanhorigheden ervan op een bepaalde locatie of, in voorkomend geval, meerdere inrichtingen of activiteiten en de aanhorigheden ervan op een bepaalde locatie die voor hun exploitatie als een samenhangend technisch geheel moeten worden beschouwd. Het feit dat verschillende inrichtingen en activiteiten een verschillend eigendomsstatuut hebben belet niet dat ze door hun onderlinge technische samenhang als één ingedeelde inrichting of activiteit kunnen worden beschouwd;
9° inrichtingen: de bedrijven, werkplaatsen, opslagplaatsen, installaties, machines en toestellen, als omschreven in de indelingslijst;
10° mobiele of verplaatsbare inrichtingen of activiteiten: de door de Vlaamse Regering aangewezen inrichtingen of activiteiten die vanwege hun aard op verschillende locaties al dan niet binnen een vergunde inrichting, kunnen worden ingezet;
11° tijdelijke inrichtingen en activiteiten: de door de Vlaamse Regering aangewezen inrichtingen en activiteiten die op tijdelijke basis, gedurende maximaal één jaar als ze verband houden met een bouwwerf of maximaal drie maanden in de overige gevallen, worden ingezet en waarvan de exploitatie geen blijvende gevolgen heeft voor de mens en het milieu;
12° veranderen van een ingedeelde inrichting of activiteit:
a) het wijzigen: het verplaatsen binnen de vergunde of gemelde ingedeelde inrichting of activiteit, of het aanwenden van een andere exploitatiemethode;
b) het uitbreiden: het vergroten in capaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte betrekking heeft;
c) het toevoegen: het vergroten in opslagcapaciteit, in drijfkracht of in oppervlakte op percelen waarop de geldende vergunning of meldingsakte geen betrekking heeft;
d) het splitsen van een ingedeelde inrichting of activiteit in meerdere ingedeelde inrichtingen of activiteiten voor zover geen afbreuk wordt gedaan aan de definitie van een ingedeelde inrichting of activiteit, vermeld in punt 8°.
13° verontreiniging: de directe of indirecte inbreng door menselijke activiteiten van stoffen, trillingen, warmte, geluid of geur in lucht, water of bodem, die de gezondheid van de mens of de milieukwaliteit kunnen aantasten, schade kunnen toebrengen aan materiële goederen, of de belevingswaarde van het milieu of een ander rechtmatig milieugebruik kunnen aantasten of in de weg kunnen staan.
```

### flemish-dabm-decree-1995 p-b310363f8e6cd87ad77ae885 (context by lk-742de5f8-6081-48c4-9784-4eb157a7404d)

```text
ART. 5.6.4. (vanaf 2026-11-03)
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ffbbea7a86eed6579fcb7ceb (context by lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9; excerpt; retrieve the complete passage with source.passages)

```text
5.43.2.36, 1° | de toezichthouder wordt vooraf op de hoogte gebracht van de datum en de uitvoerder van periodieke metingen. Als de meting niet uitgevoerd kan worden op het doorgegeven tijdstip, brengt de exploitant de toezichthouder daarvan uiterlijk 24 uren op voorhand op de hoogte;
5.43.2.36, 2° | voor continue metingen bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder. De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.30, §2 | De exploitant brengt de afdeling, bevoegd voor milieuhandhaving, op de hoogte van de resultaten van de controle van de geautomatiseerde meetsystemen.
5.43.3.31, eerste lid | De meet- of berekeningsresultaten worden ter inzage van de toezichthouder gehouden.
5.43.3.31, tweede lid | De exploitant registreert, verwerkt en presenteert die resultaten op zodanige wijze dat de toezichthouder kan controleren of de exploitatievoorwaarden en de emissiegrenswaarden die zijn opgenomen in de vergunning worden nageleefd.
5.43.3.31, derde lid | Voor continue metingen, uitgevoerd op stookinstallaties waarin biomassa wordt verbrand, bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder.
5.43.3.31, laatste lid | De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.32 | Voor stookinstallaties waarin biomassa wordt verbrand, wordt de toezichthouder vooraf op de hoogte gebracht van de datum en de uitvoerder van de periodieke metingen.
5.43.4.2, eerste lid | Iedere verandering van brandstof, van het zwavelgehalte van de vloeibare brandstof en van de uren van buitengebruikstelling, alsook iedere andere verandering die de toepasselijke emissiegrenswaarden beïnvloedt, wordt ingeschreven in een register, dat de exploitant ter beschikking houdt van de toezichthoudende overheid.
5.51.4.1 | De gebruiker houdt het verslag van de risicoanalyse en een register met GGO's en pathogene organismen, aangewend in het kader van ingeperkt gebruik, ter beschikking van de toezichthouders en de bevoegde instantie.
5.51.4.2, § 2, tweede lid, laatste zin | Dat controleprogramma moet ter beschikking gehouden worden van de toezichthoudende overheid.
5.53.3.2, § 1 | De meetinrichting is ofwel: 1° een vleugelradmeter of meter met schroef van het Woltman type; 2° een dynamische turbinemeter; 3° een elektromagnetische meter; 4° een ultrasone meter; 5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
5.53.3.2, § 2 | Een andere meter of meetmethode dan deze vermeld in § 1 is toegelaten mits gemotiveerde aanvraag door de exploitant en uitdrukkelijke toestemming van de vergunningverlenende overheid.
5.53.3.3, § 4 | Op elke meter staan volgende aanduidingen: 1° de naam van de fabricant of het merk van de meter; 2° het bouwjaar en het fabricagenummer; 3° de vermelding van de stroomrichting; 4° de maximale bedrijfsdruk indien deze hoger kan zijn dan 10 bar. Op koudwatermeters, zoals gedefinieerd in het koninklijk besluit van 18 februari 1977 betreffende de koudwatermeters, moeten bovendien ook volgende gegevens vermeld staan: 1° de metrologische klasse en het nominaal meetvermogen; 2° het modelgoedkeuringsteken; 3° het ijkmerkteken.
5.53.3.3, §5, derde zin | (...) een attest (...) dat op eenvoudig verzoek aan de met toezicht belaste ambtenaren wordt voorgelegd. (...)
5.53.3.3, §6, derde zin | (...) De stand van de meter wordt bij het wegnemen en het terugplaatsen genoteerd in een register. (...)
5.53.3.3, § 9 | De stand van iedere debietmeter wordt genoteerd in een register op de laatste kalenderdag van elk jaar waarin grondwater werd opgepompt en telkens wanneer, om welke reden ook, de debietmeter verwijderd of herplaatst wordt.
5.53.4.6, § 2. | De gegevens, bedoeld in artikel 5.53.4.5 en § 1, worden door de exploitant bijgehouden in een register, dat ter plaatse of in een gecentraliseerde databank van het bedrijf ter inzage wordt gehouden van de toezichthouders.
5.53.4.7 | De exploitant van een grondwaterwinning, waarvan het vergunde volume meer dan 30 000 m3 per jaar bedraagt, deelt elk jaar de resultaten van het voorgaande kalenderjaar mee van de gewonnen volumes grondwater per watervoerende laag, de analyses van het grondwater en de peilmetingen. Hij doet dit overeenkomstig de artikelen 2 en 3 van het besluit van de Vlaamse Regering tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van de deel IA en IV van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 7 januari 2005 tot wijziging van de besluiten van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, 18 maart 1997 houdende vaststelling van de modaliteiten voor aangifte van de opgepompte of gewonnen hoeveelheden grondwater door de maatschappijen die instaan voor de openbare drinkwatervoorziening ten behoeve van de bepaling van de heffing, 28 juni 2002 tot uitvoering van het Hoofdstuk IIIbis van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging en Hoofdstuk IVbis van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, 5 december 2003 tot vaststelling van het Vlaams reglement inzake afvalvoorkoming en -beheer, en 2 april 2004 tot invoering van het integrale milieujaarverslag.
5.53.4.8 | Ten laatste negentig dagen na het boren respectievelijk het herboren of de aanleg, wijziging of verbouwing van een grondwaterwinning of grondwaterwinningseenheid, waarvan het vergunde volume meer dan 30.000 m3 per jaar bedraagt, bezorgt de exploitant de volgende gegevens aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater : 7° de kwaliteit van het opgepompte grondwater
[... 180 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-8f669aa46c59c63588c9369e (cited by lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9; excerpt; retrieve the complete passage with source.passages)

```text
[... 4900 characters before]
 op basis van de vluchten voor een volledig jaar; ze worden per vliegtuigtype berekend voor de verschillende vliegroutes (landen en opstijgen) en voor de dagperiode, de avondperiode en de nachtperiode afzonderlijk.
5.57.1.2, § 5 | Binnen de verschillende Lden-geluidszones wordt het aantal potentieel sterk gehinderden bepaald, opgesplitst per betrokken gemeente. Tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit gebeurt de bepaling van het aantal potentieel sterk gehinderden op basis van de formule
5.57.2.2, § 2, tweede lid | De exploitant bezorgt een exemplaar van dit plan: 1° aan de afdeling Milieu, bevoegd voor de omgevingsvergunning; 2° aan de afdeling, bevoegd voor milieuhandhaving; 3° aan de afdeling, bevoegd voor de geluidshinder; 4° aan de Bestendige Deputatie van de provincie(s) waarover de geluidscontouren zich uitstrekken; 5° aan het college van burgemeester en schepenen van de gemeente(n) waarover de geluidscontouren zich uitstrekken.
5.57.2.2, § 3 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, worden het plan, bedoeld in § 2, en de gegevens, bedoeld in artikel 5.57.1.2, § 5, uiterlijk tegen 30 april van het jaar dat volgt op het jaar waarover de berekening gaat, bezorgd aan de in § 2 vermelde instanties.
5.60.3, § 1, laatste zin | De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
5.60.3, § 4 | Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin tenminste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen: 1° | | het volgnummer, de datum en het uur van de aanvoer; 2° | | de herkomst en de oorsprong; 3° | | de vervoerder; 4° | | de aangevoerde hoeveelheid; 5° | | opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is.
5.60.6 | De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen. De exploitant meldt elke effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
5.61.2, § 4 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd: 1° voor wat betreft de aanvoer: a) het volgnummer, de datum en het uur van de aanvoer van de uitgegraven bodem; b) de herkomst en oorsprong van de uitgegraven bodem; c) de vervoerder van de uitgegraven bodem; d) de hoeveelheid aangevoerde uitgegraven bodem; e) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aangevoerde uitgegraven bodem. 2° voor wat betreft de opslag: de plaats waar de geleverde partij opgeslagen ligt. 3° voor wat betreft de afvoer: a) de bestemming van de uitgegraven bodem; b) de vervoerder van de uitgegraven bodem; c) de hoeveelheid aangevoerde uitgegraven bodem;
6.3.0.3 |
[... 268 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3ccc12d753f14c7c432aef10 (context by lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9; excerpt; retrieve the complete passage with source.passages)

```text
6.5.4.1, eerste zin | Opslaginstallaties dienen geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.1, tweede en derde zin | Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een certificaat op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit certificaat vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.2 | Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk. Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het certificaat op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype.
6.5.4.3, eerste lid | Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht : - zijn erkenningsnummer; - de datum van de plaatsing van de opslaginstallatie; - de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
6.5.4.4, eerste volzin | Bij de oplevering van de opslaginstallatie bezorgt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aan de eigenaar het certificaat van de installatie samen met de certificaten of de beproevingsverslagen van de onderdelen ervan.
6.5.4.4, tweede volzin | De eigenaar van de opslaginstallatie draagt er zorg voor dat de exploitant(en) in het bezit is (zijn) van een kopie van het certificaat van de installatie.
6.5.5.2, § 2 | Van de termijn, vermeld in § 1, kan worden afgeweken bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur van de ondergrondse houder in te schatten, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders en/of het classificeren van houders naargelang de kwaliteitstoestand. De aanvaarding van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu bevoegd voor de omgevingsvergunning en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
6.10.2.2, § 1, eerste volzin | De exploitatie van een vast opgestelde zendantenne of de verandering van een vast opgestelde zendantenne is verboden zonder conformiteitsattest, met uitzondering van straalverbindingen.
6.10.2.2, § 2, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven zoals vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 2, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 3, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 3, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 5, laatste zin | Voor die antennes dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 6 | Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2bis, §1, eerste lid | Voor de vast opgestelde zendantennes, vermeld in artikel 6.10.2.2. en waarvoor een kennisgeving geldt, wordt voorafgaand aan de exploitatie een kennisgeving ingediend via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven.
6.10.2.2bis, §1, tweede lid | Deze kennisgeving bevat volgende elementen: 1° de gegevens van de aanvrager: naam van de aanvrager, naam van de operator, namelijk een rechtspersoon of een natuurlijke persoon, in voorkomend geval, de roepnaam, telefoonnummer van de aanvrager, e-mailadres van de aanvrager, volledig adres van de aanvrager en site met vast opgestelde zendantennes; 2° de gebruikte frequentie (MHz); 3° in voorkomend geval, de gebruikte technologie en of het gaat om een actief antennesysteem; 4° vermogen, geleverd aan de antenne (dBm); 5° hoogte (centerlijn) ten opzichte van het maaiveld (m); 6° in voorkomend geval, de aanduiding binnen- of buitenantenne; 7° in voorkomend geval, afmetingen van de antenne; 8° in voorkomend geval, de visuele impact; 9° de winst (dBi); 10° in voorkomend geval, azimut (° ), het noorden is nul, het oosten 90 enzovoort (stralingsrichting); 11° antennetype: fabrikant en referentie (indien van toepassing); 12° de coördinaten van de vast opgestelde zendantenne: de coördinaten worden in Lambert72 opgegeven.
6.10.2.8, § 1 | Elke operator die een conformiteitsattest aanvraagt, is een retributie verschuldigd.
6.10.2.8, § 4 | Een bewijs van betaling van de retributi
[... 60 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fbd49334d5f470d2e608348d (context by lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART 10. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1, §4, tweede lid | Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ebe74952adfbc4561d38629c (cited by lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9; excerpt; retrieve the complete passage with source.passages)

```text
ART 12. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
1.5.2.1, vierde lid, eerste zin | Bij elk volgend ingeperkt gebruik van risiconiveau 1 stuurt de gebruiker de risicoanalyse aan de technisch deskundige.
1.5.2.1, vierde lid, tweede zin | De technisch deskundige brengt de bevoegde instantie op de hoogte van de ontvangst van de risicoanalyse van het volgende gebruik van risiconiveau 1.
1.5.2.1, vierde lid, derde zin | De gebruiker kan de activiteit van risiconiveau 1 aanvangen de dag na de verzending van de risicoanalyse.
1.5.2.1, vierde lid, vierde zin | Zodra de technisch deskundige een probleem vaststelt met betrekking tot de risicoanalyse, informeert hij de bevoegde instantie daarover.
4.1.4.2 | De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
4.1.5.2 | Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherm
[... 5198 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c1992596fd3afdf4ef136c4a (context by lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9; excerpt; retrieve the complete passage with source.passages)

```text
4.1.9.2.3, §3, eerste en laatste lid | De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging. Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven. (…) Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder.
4.1.9.2.3, §3, tweede lid | De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan (…) het comité voor preventie en bescherming op het werk,(…)
4.1.9.2.4, §1 | De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging.
4.1.9.2.4, §2, eerste lid | De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder.
4.1.9.2.4, §2, tweede lid | Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt.
4.1.9.5.1, §1, 1° en 2° | De exploitant heeft ten aanzien van het comité voor preventie en bescherming op het werk de volgende verplichtingen: 1° de volgende documenten bezorgen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, een afschrift van het milieujaarverslag, vermeld in artikel 4.1.8.2; b) in voorkomend geval, een afschrift van de gevalideerde milieuverklaring; c) alle relevante documenten die verband houden met het milieu of de externe veiligheid en die door de milieureglementering opgelegd zijn; 2° de volgende documenten ter beschikking stellen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag, vermeld in artikel 4.1.8.2; b) alle al dan niet door de milieureglementering opgelegde relevante documenten die verband houden met het milieu en/of de externe veiligheid; inzonderheid de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming met toepassing van de milieureglementering aan de overheid moet verschaffen of ter inzage moet houden;
4.2.5.2.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.3.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.4.2, § 2 | De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthouders ligt.
4.3.2.2, § 3, derde lid, eerste zin | De afdeling, bevoegd voor milieuhandhaving dient tenminste 10 dagen vóór de aanvang van de werken in kennis gesteld van de aanleg van de in het eerste lid bedoelde meetputten.
4.3.2.2, § 3, derde lid, laatste zin | De exploitant moet een technische steekkaart, opgemaakt of geattesteerd door de aannemer die de meetputten heeft aangelegd, en die alle technische gegevens in verband met de constructie en de uitgevoerde testpomping bevat, ter beschikking houden van de toezichthouder.
4.3.2.3, § 3 | In het geval, vermeld in paragraaf 1, meldt de exploitant aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in paragraaf 2, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.
4.4.2.4, eerste volzin | De exploitant houdt de schoorsteenhoogteberekening, vermeld in artikel 4.4.2.3, ter beschikking van de toezichthouder.
4.4.5.3, § 1 | De in artikel 4.4.5.2. bedoelde exploitant dient zich in staat van paraatheid te houden voor het treffen van de in artikel 4.4.5.2. bedoelde maatregelen zodra: 1° ofwel het gemeten glijdend 24-uurgemiddelde (over een periode van 24 opeenvolgende uren) van zwaveldioxyde in de omgevingslucht hoger is dan 190 μg/m3; 2° ofwel gedurende drie opeenvolgende uren het gemeten uurgemiddelde van stikstofdioxide in de omgevingslucht hoger is dan 150 μg/m3.
4.4.6.2.1, § 4 | Het programma, vermeld in paragraaf 1, bestaat uit de volgende onderdelen : 1° een opdeling van de inrichting in productie-eenheden, als dat van toepassing is; 2° een inventaris van alle apparaten die het registratiecriterium overschrijden; 3° een meet- en herstelprogramma; 4° een berekening van de emissies; 5° een rapportering.
4.4.6.2.2,§ 2 | Als de meetwaarde van een gemeten apparaat het registratiecriterium overschrijdt, of als er bij een apparaat met een IR-camera een lek gedetecteerd wordt, worden binnen een termijn van twee maanden na de meting de volgende gegevens in een inventaris opgenomen of geactualiseerd: 1° identificatie van het apparaat : type, locatie, identificatienummer; 2° naam product; 3° beschrijving van de productstroom : a) gas of vloeibaar; b) gew% organische stoffen (exclusief methaan; vol% bij gassen), met een dampdruk groter dan 0,3 kPa bij 20 °C; 4° datum en resultaten van de uitgevoerde metingen; 5° de uitgevoerde herstelling en de datum van 
[... 1688 more characters]
```

### flemish-vlarem-ii-1995 p-f6480546b3323e0e3525f091 (context by lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART. 5.53.4.4. (vanaf )
[Gedurende ten minste twee maanden voorafgaand aan het oppompen van grondwater moe­ten wekelijkse peilme­tingen worden uitgevoerd in de peilputten, bedoeld in artikel 5.53.4.1. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999)]
```

### flemish-vlarem-ii-1995 p-28136c51a8ff752e516df673 (cited by lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART. 5.60.1. (vanaf )
[De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen, ingedeeld onder rubriek 60 van de indelingslijst. (ing. B.V.R. 31 mei 2002, art. 4, I: 29 juni 2002)]
```

### flemish-vlarem-ii-1995 p-dfc476515043af462dff1c4d (context by lk-7e571632-d8db-4f25-a4cd-6d2e6a3ce1e9)

```text
ART. 6.3.0.2. (vanaf )
Het gebruik en de intensiteit van licht­bronnen in open lucht zijn beperkt tot de noodwen­digheden inzake uitba­ting en vei­ligheid. De verlich­ting is dermate geconcipieerd dat niet-functionele lichtover­dracht naar de omgeving maximaal wordt beperkt.
```

