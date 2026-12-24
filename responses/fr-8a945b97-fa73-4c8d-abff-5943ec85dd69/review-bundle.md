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
  "seconds": 13.6,
  "detail": "run by the remote factory executor at 7de7ec7f20181b67ac0567fa2059c383dc02f5fe"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.0,
  "detail": "run by the remote factory executor at 7de7ec7f20181b67ac0567fa2059c383dc02f5fe"
 }
]
```

## lk-32c18857-231a-4149-8575-134ddd38cf55

- inputSha256: `2112359626ce925726bfc97f28a4ecaba62e660f8af5c64c90b9607565daef72`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (cited), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-32c18857-231a-4149-8575-134ddd38cf55","kind":"threshold","title":"Flemish heritage premium via call (Government decree Article 11.2.27, eligibility limit): only immovable heritage that is protected in its entirety qualifies","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"De minister kan een erfgoedpremie via oproep toekennen."}],"actor":{"text":"Applicant for a heritage premium via call.","evidenceIds":["e1","e2"]},"action":{"text":"Qualifies only for immovable heritage that is protected in its entirety.","evidenceIds":["e1"]},"conditions":[{"text":"The premium is requested via call.","evidenceIds":["e1","e2"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.27, version 1456018 (publisher start 2022-09-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The article does not define \"protected in its entirety\" (\"in zijn totaliteit beschermd\"). Whether a part of a property that is protected on its own counts as heritage protected in its entirety is not settled by this text.","The limit is stated for the call procedure. Article 11.2.1 does not state it for the standard procedure.","Negative scenario: if the application concerns a whole building of which only the facade is protected, the building does not meet this wording.","LR5 improvement 2026-12-23: split from lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","LR5 improvement 2026-12-24: the title no longer calls this the second paragraph. Article 71 of the Government decree of 2 September 2022 (p-f194f58342c6316a88d3aed0) inserts \"of bijdragen aan de doelstelling, vermeld in de oproep\" in \"artikel 11.2.27, derde lid\": words that now stand in the last paragraph, the derogation. The Codex separates the sentence starting \"Enkel onroerend erfgoed\" from the text before it by a single line break only, which fits that count. In that count this limit belongs to the first paragraph; that is an inference, because the text inserted by the decree of 11 December 2020 is not archived.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59","evidenceIds":["e1"],"note":"Eligibility limit of the compound record; e1 repeats its e2."}]}
```

## lk-52f0c7f1-9955-4fc7-9b24-14893652ffce

- inputSha256: `c09df34909f746d44076ccd5cd49dc8618c41209f80549271d9e074317251899`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-7c910dfb8b0af24acb6d6dc2 (context), flemish-vlarem-ii-1995/p-c96cb2d17fb4f01d4038edd3 (cited), flemish-vlarem-ii-1995/p-0f2dad5a17e923d03003cb5b (context), flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (cited), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context), flemish-vlarem-ii-1995/p-c887dee5735b115249c84479 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-52f0c7f1-9955-4fc7-9b24-14893652ffce","kind":"obligation","title":"VLAREM II art. 6.9.1.2 (groundwater extractions and borings that are not classified): clay plugs at the separating layers or cementing of the space between the inserted pipes and the borehole wall is mandatory","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de waterbeheersing van mijnverzakkingsgebieden"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"ART. 6.9.1.2. (vanaf 2010-03-05)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c96cb2d17fb4f01d4038edd3","quote":"[Afdeling 6.9.1. Winning van grondwater en boringen (ing. BVR 20 november 2009, art. 43)]"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet."},{"id":"e13","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ca45f1679cce85ee627f1080","versionStart":"2019-10-01","quote":"In toepassing van het derde lid van artikel 5.55.1.2 of artikel 6.9.1.2 worden boringen opgevuld van onder naar boven met een vulleiding en onder continue overdruk, waarbij de mond van de vulleiding zich steeds onder of op het niveau van de plaats van de opvulling bevindt om insluiting van lucht en dergelijke te voorkomen. De opvulling wordt uitgevoerd met een vorstbestendig vulmiddel met een geattesteerde doorlatendheid na uitharden van minder dan 10-8 m/s."}],"actor":{"text":"Whoever has a non-classified groundwater extraction or boring made, and the company that drills or builds it. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Place clay plugs at the level of the separating layers, or cement the space between the inserted pipes and the wall of the borehole (alternatives; one of them is mandatory).","evidenceIds":["e1"]},"conditions":[{"text":"The borehole belongs to a groundwater extraction or a boring that is not classified: chapter 6.9 applies to non-classified discharges into groundwater, groundwater extractions and borings (art. 6.9.0.1, version from 5 March 2010).","evidenceIds":["e2"]},{"text":"Vertical borings that rubric 55.1 of the classification list leaves unclassified in any location: borings for monitoring wells for soil and groundwater analyses or to comply with the environmental conditions of an installation; borings to comply with legal duties; foundation borings; geotechnical borings for soil stability down to 2.5 m below ground level. Unclassified only outside protection zone type III: deeper geotechnical borings for soil stability, and borings for thermal energy storage no deeper than the depth criterion of the map in annex 2quinquies (annex 1, version from 3 November 2026).","evidenceIds":["e3"]},{"text":"Groundwater extractions that rubric 53 leaves unclassified outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed to make or keep the use or operation of structures or sites possible, or for maintenance works on the structures on the site, except the dewatering classified in rubric 53.5, 1° (operation of public roads, tunnels included, or public transport infrastructure) or 53.5, 2° (water control in mining subsidence areas); and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up. Unclassified in any location: drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure (annex 1, version from 3 November 2026).","evidenceIds":["e4","e5","e6","e7"]},{"text":"For borings for thermal energy storage in boreholes, annex 5.53.1, chapter 3, point 3, works this rule out: the boring is filled from the bottom up through a filling pipe under continuous overpressure, with a frost-resistant filler whose attested permeability after hardening is below 10-8 m/s.","evidenceIds":["e13"]}],"exceptions":[{"text":"Classified groundwater extractions (rubric 53) fall under art. 5.53.2.1 and classified borings (rubric 55) under art. 5.55.1.2 instead. This is no exemption from the substance: both articles contain a rule on clay plugs or cementing at the separating layers.","evidenceIds":["e2","e8","e9"]},{"text":"Geotechnical borings for soil stability: annex 5.53.1, chapter 4, point 4, says that all borings for the soil investigation are sealed in principle, unless the contract documents say otherwise and specify which borings are to be sealed. The annex does not mention art. 6.9.1.2; whether it relaxes this rule is UNKNOWN, so it is not recorded as an exemption.","evidenceIds":["e12"]}],"timing":[{"text":"Article version from 5 March 2010; the section was inserted by the decree of 20 November 2009, art. 43, according to the Codex annotation.","evidenceIds":["e10","e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of arts. 6.9.0.1 and 6.9.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-e19cba0d7f931436365862de and p-aa81c5811fd8937d09cff552). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article names no addressee; the actor is inferred from the activity and from art. 6.9.1.1.","The words 'niet ingedeelde lozingen in grondwater, winning van grondwater en boringen' are read as covering non-classified extractions and non-classified borings. The text sets no minimum depth or diameter. Rubric 55.1 deals with vertical borings only; whether horizontal borings fall under chapter 6.9 is not stated and stays UNKNOWN.","The permeability limit is printed as '10-8 m/s' in the plain-text archive; it is read as 10 to the power of minus 8. The attest and drilling report of chapter 3, point 4, of the annex are not part of this record.","Whether a borehole that crosses no separating layer or only one aquifer needs more than sealing at the top follows from the facts on site; the article does not discuss it.","UNKNOWN: whether the article applies to boreholes made before 5 March 2010. No transitional rule for art. 6.9.1.2 was found in the archived chapter 6.9, although arts. 6.9.1.1quater, § 10, and 6.9.1.3, § 4, have one. The inserting decree of 20 November 2009 is not archived.","Good practice, the recognised drilling company and the notification of the supervisor (art. 6.9.1.1) are in lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; the ban on borings deeper than 2.5 m in protection zones type I and II (art. 6.9.1.1ter) is in lk-290a6499-51fa-4200-9775-9b45211ccaf0; the scope article 6.9.0.1 is also recorded in lk-3891b22d-79b7-46bd-be93-370db8d51c25. The code of good practice (annex 5.53.1, parts 1 and 2) is only partly archived as text and was not compared.","Parallel rules: lk-0e36440c-21fd-4a27-816b-95aec6f18c8e (art. 5.53.2.1, classified extractions) and lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d (art. 5.55.1.2, classified borings).","The other rules of the article are the separate records lk-a68ef47a-b686-4444-8550-3d3484e6b414 and lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f.","LR5 improvement 2026-12-24: split from lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b; scope, classification limits, parallel rules, start date and open points added.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an extraction or boring is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b","evidenceIds":["e1"],"note":"Atomic successor: art. 6.9.1.2, third sentence (clay plugs or cementing)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of the classification list (annex 1, rubrics 46 to 56), the latest version start among the quoted passages. Art. 6.9.1.2 itself is printed as a version from 5 March 2010, so the rule applied before this date with an earlier list."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of the classification list ends on 25 September 2027, but the archived version from 26 September 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10

- inputSha256: `f0eabb0ff200aa7770b300b582fa0198c8e61c6c2ebbe7aa6c7d8e139165b64c`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-d9c2c16004c48336cd251d0d (context), flemish-heritage-government-decree-2014/p-3641d4eee29f1692eb6fa4f5 (cited), flemish-heritage-government-decree-2014/p-f31a7d404c83790e195858ed (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10","kind":"exception","title":"Flemish heritage premium via call (Government decree Article 11.2.27, derogation from Article 11.2.1): the call can also admit energy-saving measures, security works and works imposed by other rules or contributing to the aim of the call","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3641d4eee29f1692eb6fa4f5","versionId":"1456018","versionStart":"2022-09-15","quote":"In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin."}],"actor":{"text":"Applicant for a heritage premium via call.","evidenceIds":["e1"]},"action":{"text":"Can also obtain the premium for energy-saving measures, security works, and works or services that other rules impose or that contribute to the aim stated in the call.","evidenceIds":["e1"]},"conditions":[{"text":"The call provides for it.","evidenceIds":["e1"]},{"text":"The conditions in the call are met.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.2.27, version 1456018 (publisher start 2022-09-15, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","The ordinary rule of Article 11.2.1, first paragraph, limits the premium to works or services needed to preserve or upgrade heritage features and elements. No separate record of that rule was found, so no typed link is made.","Negative scenario: energy-saving measures do not qualify on this basis if the call does not provide for them.","The other rules of the call stay applicable: the heritage must be protected in its entirety (lk-32c18857-231a-4149-8575-134ddd38cf55), works or services must not start before the award (Article 11.2.27/1, lk-6993e460-eb30-48f8-a323-9f198666c7f4) and the preselection dossier must meet the conditions of Article 11.2.27/3. The derogation names Article 11.2.1, first paragraph, only.","LR5 improvement 2026-12-23: split from lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59 (review claude-20261223-rv2a, package lp-2d95b02d727979f345a396ac).","LR5 improvement 2026-12-24: the title no longer calls this the fourth paragraph. Article 71 of the Government decree of 2 September 2022 (p-f194f58342c6316a88d3aed0) inserts \"of bijdragen aan de doelstelling, vermeld in de oproep\" in \"artikel 11.2.27, derde lid\": words that now stand in the last paragraph, the derogation. The Codex separates the sentence starting \"Enkel onroerend erfgoed\" from the text before it by a single line break only, which fits that count. In that count the derogation is the third paragraph.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-a649b47f-2cba-4fce-97e2-d0c5ad040f59","evidenceIds":["e1"],"note":"Last paragraph of the same Article 11.2.27 (the third in the count of the legislator), which the compound record left out."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-09-15","evidenceIds":["e1"],"note":"Start of the archived Codex Vlaanderen version of Art. 11.2.27, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a68ef47a-b686-4444-8550-3d3484e6b414

- inputSha256: `88c26bfb21da80afb03829c9751887debc8b54c588d53e0e78b808075895959e`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-7c910dfb8b0af24acb6d6dc2 (context), flemish-vlarem-ii-1995/p-c96cb2d17fb4f01d4038edd3 (cited), flemish-vlarem-ii-1995/p-0f2dad5a17e923d03003cb5b (context), flemish-vlarem-ii-1995/p-ca45f1679cce85ee627f1080 (context), flemish-vlarem-ii-1995/p-af4328cab758ed4881892285 (cited), flemish-vlarem-ii-1995/p-6f10454682d6b368ee3757b8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a68ef47a-b686-4444-8550-3d3484e6b414","kind":"obligation","title":"VLAREM II art. 6.9.1.2 (groundwater extractions and borings that are not classified): the borehole is sealed at the top to prevent pollution of the aquifers","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de waterbeheersing van mijnverzakkingsgebieden"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"ART. 6.9.1.2. (vanaf 2010-03-05)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c96cb2d17fb4f01d4038edd3","quote":"[Afdeling 6.9.1. Winning van grondwater en boringen (ing. BVR 20 november 2009, art. 43)]"},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-af4328cab758ed4881892285","versionStart":"2019-10-01","quote":"In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet."}],"actor":{"text":"Whoever has a non-classified groundwater extraction or boring made, and the company that drills or builds it. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Seal the borehole at the top to prevent pollution of the aquifers.","evidenceIds":["e1"]},"conditions":[{"text":"The borehole belongs to a groundwater extraction or a boring that is not classified: chapter 6.9 applies to non-classified discharges into groundwater, groundwater extractions and borings (art. 6.9.0.1, version from 5 March 2010).","evidenceIds":["e2"]},{"text":"Vertical borings that rubric 55.1 of the classification list leaves unclassified in any location: borings for monitoring wells for soil and groundwater analyses or to comply with the environmental conditions of an installation; borings to comply with legal duties; foundation borings; geotechnical borings for soil stability down to 2.5 m below ground level. Unclassified only outside protection zone type III: deeper geotechnical borings for soil stability, and borings for thermal energy storage no deeper than the depth criterion of the map in annex 2quinquies (annex 1, version from 3 November 2026).","evidenceIds":["e3"]},{"text":"Groundwater extractions that rubric 53 leaves unclassified outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed to make or keep the use or operation of structures or sites possible, or for maintenance works on the structures on the site, except the dewatering classified in rubric 53.5, 1° (operation of public roads, tunnels included, or public transport infrastructure) or 53.5, 2° (water control in mining subsidence areas); and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up. Unclassified in any location: drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure (annex 1, version from 3 November 2026).","evidenceIds":["e4","e5","e6","e7"]}],"exceptions":[{"text":"Classified groundwater extractions (rubric 53) fall under art. 5.53.2.1 and classified borings (rubric 55) under art. 5.55.1.2 instead. This is no exemption from the substance: both articles contain the same rule.","evidenceIds":["e2","e8","e9"]},{"text":"Geotechnical borings for soil stability: annex 5.53.1, chapter 4, point 4, says that all borings for the soil investigation are sealed in principle, unless the contract documents say otherwise and specify which borings are to be sealed. The annex does not mention art. 6.9.1.2; whether it relaxes this rule is UNKNOWN, so it is not recorded as an exemption.","evidenceIds":["e12"]}],"timing":[{"text":"Article version from 5 March 2010; the section was inserted by the decree of 20 November 2009, art. 43, according to the Codex annotation.","evidenceIds":["e10","e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of arts. 6.9.0.1 and 6.9.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-e19cba0d7f931436365862de and p-aa81c5811fd8937d09cff552). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article names no addressee; the actor is inferred from the activity and from art. 6.9.1.1.","The words 'niet ingedeelde lozingen in grondwater, winning van grondwater en boringen' are read as covering non-classified extractions and non-classified borings. The text sets no minimum depth or diameter. Rubric 55.1 deals with vertical borings only; whether horizontal borings fall under chapter 6.9 is not stated and stays UNKNOWN.","Whether a borehole that crosses no separating layer or only one aquifer needs more than sealing at the top follows from the facts on site; the article does not discuss it.","UNKNOWN: whether the article applies to boreholes made before 5 March 2010. No transitional rule for art. 6.9.1.2 was found in the archived chapter 6.9, although arts. 6.9.1.1quater, § 10, and 6.9.1.3, § 4, have one. The inserting decree of 20 November 2009 is not archived.","Good practice, the recognised drilling company and the notification of the supervisor (art. 6.9.1.1) are in lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; the ban on borings deeper than 2.5 m in protection zones type I and II (art. 6.9.1.1ter) is in lk-290a6499-51fa-4200-9775-9b45211ccaf0; the scope article 6.9.0.1 is also recorded in lk-3891b22d-79b7-46bd-be93-370db8d51c25. The code of good practice (annex 5.53.1, parts 1 and 2) is only partly archived as text and was not compared.","Parallel rules: lk-df018c77-af11-41cb-8d6b-fc47c68560c7 (art. 5.53.2.1, classified extractions) and lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d (art. 5.55.1.2, classified borings).","The other rules of the article are the separate records lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f and lk-52f0c7f1-9955-4fc7-9b24-14893652ffce.","LR5 improvement 2026-12-24: split from lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b; scope, classification limits, parallel rules, start date and open points added.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an extraction or boring is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b","evidenceIds":["e1"],"note":"Atomic successor: art. 6.9.1.2, first sentence (sealing the top)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of the classification list (annex 1, rubrics 46 to 56), the latest version start among the quoted passages. Art. 6.9.1.2 itself is printed as a version from 5 March 2010, so the rule applied before this date with an earlier list."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of the classification list ends on 25 September 2027, but the archived version from 26 September 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f

- inputSha256: `081fe27eaf9568c7e74ff6fa877673e6a1d7c7f07580950474150fe9bf08fcc2`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (cited), flemish-vlarem-ii-1995/p-50a3b23eef18fac2d3379951 (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-b9dbddf4eef21b1827f6c1d6 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c6834de3be56f462fcd8ba52 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-779b8663826b4b9250478780 (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-7fc0aeceae4d5d3fa56e8cda (context), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-616080d736b9a0de54f47319 (cited), flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03/p-c71c1ef07d662b2559e980e2 (cited), flemish-vlarem-ii-1995/p-71769b721271d454f9ad3a02 (context), flemish-vlarem-ii-1995/p-28087a67bb3a6c2f77d3d958 (cited), flemish-vlarem-ii-1995/p-e3e9f070588e63ce582bb01d (context), flemish-vlarem-ii-1995/p-6c0d337e1fc8ae4c4aa04e1c (context), flemish-vlarem-ii-1995/p-0293e28ca101d7915fcc3061 (cited), flemish-vlarem-ii-1995/p-15b510e355fbecf7c011b01b (context), flemish-vlarem-ii-1995/p-7c910dfb8b0af24acb6d6dc2 (context), flemish-vlarem-ii-1995/p-c96cb2d17fb4f01d4038edd3 (cited), flemish-vlarem-ii-1995/p-0f2dad5a17e923d03003cb5b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f","kind":"prohibition","title":"VLAREM II art. 6.9.1.2 (groundwater extractions and borings that are not classified): different aquifers may not be connected, neither through several filters in one borehole nor through the space between the well and the borehole wall","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e3","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c6834de3be56f462fcd8ba52","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering."},{"id":"e5","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-616080d736b9a0de54f47319","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e6","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer"},{"id":"e7","sourceId":"flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03","passageId":"p-c71c1ef07d662b2559e980e2","versionId":"1553171","versionStart":"2026-11-03","versionEnd":"2027-09-25","quote":"de waterbeheersing van mijnverzakkingsgebieden"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-28087a67bb3a6c2f77d3d958","quote":"Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0293e28ca101d7915fcc3061","versionStart":"2024-10-06","quote":"Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-06e50ffb12389ad913b211ba","versionStart":"2010-03-05","quote":"ART. 6.9.1.2. (vanaf 2010-03-05)"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c96cb2d17fb4f01d4038edd3","quote":"[Afdeling 6.9.1. Winning van grondwater en boringen (ing. BVR 20 november 2009, art. 43)]"}],"actor":{"text":"Whoever has a non-classified groundwater extraction or boring made, and the company that drills or builds it. The article names no addressee; both are inferred.","evidenceIds":["e1","e2"]},"action":{"text":"Do not connect different aquifers with each other, neither through several filters in one borehole nor through the space between the well and the wall of the borehole.","evidenceIds":["e1"]},"conditions":[{"text":"The borehole belongs to a groundwater extraction or a boring that is not classified: chapter 6.9 applies to non-classified discharges into groundwater, groundwater extractions and borings (art. 6.9.0.1, version from 5 March 2010).","evidenceIds":["e2"]},{"text":"Vertical borings that rubric 55.1 of the classification list leaves unclassified in any location: borings for monitoring wells for soil and groundwater analyses or to comply with the environmental conditions of an installation; borings to comply with legal duties; foundation borings; geotechnical borings for soil stability down to 2.5 m below ground level. Unclassified only outside protection zone type III: deeper geotechnical borings for soil stability, and borings for thermal energy storage no deeper than the depth criterion of the map in annex 2quinquies (annex 1, version from 3 November 2026).","evidenceIds":["e3"]},{"text":"Groundwater extractions that rubric 53 leaves unclassified outside protection zone type III: extraction only with a hand, foot or nose pump; extraction of at most 150 m³ a year used only for household purposes; dewatering of at most 150 m³ net a year needed to make or keep the use or operation of structures or sites possible, or for maintenance works on the structures on the site, except the dewatering classified in rubric 53.5, 1° (operation of public roads, tunnels included, or public transport infrastructure) or 53.5, 2° (water control in mining subsidence areas); and dewatering technically necessary for works, utilities or preliminary archaeological research with less than 1,000 m³ a day and less than 10,000 m³ a year, a lowering of the groundwater to at most 4 m below ground level and a period of at most 14 days after start-up. Unclassified in any location: drainage at private housing units, or to comply with legal duties for operating installations, public roads (tunnels included) or public transport infrastructure (annex 1, version from 3 November 2026).","evidenceIds":["e4","e5","e6","e7"]}],"exceptions":[{"text":"Classified groundwater extractions (rubric 53) fall under art. 5.53.2.1 and classified borings (rubric 55) under art. 5.55.1.2 instead. This is no exemption from the substance: both articles contain the same rule.","evidenceIds":["e2","e8","e9"]}],"timing":[{"text":"Article version from 5 March 2010; the section was inserted by the decree of 20 November 2009, art. 43, according to the Codex annotation.","evidenceIds":["e10","e11"]}],"limitations":["Source: archived Codex Vlaanderen consolidation of VLAREM II (Flemish government decree of 1 June 1995). The text of arts. 6.9.0.1 and 6.9.1.2 is identical in the archived copy with the versions in force on 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13, p-e19cba0d7f931436365862de and p-aa81c5811fd8937d09cff552). The Belgian Official Gazette text was not archived and not compared, so wording and dates rest on the publisher.","The article names no addressee; the actor is inferred from the activity and from art. 6.9.1.1.","The words 'niet ingedeelde lozingen in grondwater, winning van grondwater en boringen' are read as covering non-classified extractions and non-classified borings. The text sets no minimum depth or diameter. Rubric 55.1 deals with vertical borings only; whether horizontal borings fall under chapter 6.9 is not stated and stays UNKNOWN.","Whether a borehole that crosses no separating layer or only one aquifer needs more than sealing at the top follows from the facts on site; the article does not discuss it.","UNKNOWN: whether the article applies to boreholes made before 5 March 2010. No transitional rule for art. 6.9.1.2 was found in the archived chapter 6.9, although arts. 6.9.1.1quater, § 10, and 6.9.1.3, § 4, have one. The inserting decree of 20 November 2009 is not archived.","Good practice, the recognised drilling company and the notification of the supervisor (art. 6.9.1.1) are in lk-44ed7feb-9d40-4cf0-a1e5-3770b168e89f; the ban on borings deeper than 2.5 m in protection zones type I and II (art. 6.9.1.1ter) is in lk-290a6499-51fa-4200-9775-9b45211ccaf0; the scope article 6.9.0.1 is also recorded in lk-3891b22d-79b7-46bd-be93-370db8d51c25. The code of good practice (annex 5.53.1, parts 1 and 2) is only partly archived as text and was not compared.","Parallel rules: lk-f55b626d-3033-44ed-8e1b-583cfce84d88 (art. 5.53.2.1, classified extractions) and lk-42f3425a-bbde-4d8d-8f8b-22b19d60f07d (art. 5.55.1.2, classified borings).","The other rules of the article are the separate records lk-a68ef47a-b686-4444-8550-3d3484e6b414 and lk-52f0c7f1-9955-4fc7-9b24-14893652ffce.","LR5 improvement 2026-12-24: split from lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b; scope, classification limits, parallel rules, start date and open points added.","Research proposition only; empty arrays do not establish the absence of conditions. Whether an extraction or boring is classified, its permit conditions and later changes must be checked before use. Not legal advice and no executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-06e50ffb-1238-4ad9-a3b2-11baa7c49b2b","evidenceIds":["e1"],"note":"Atomic successor: art. 6.9.1.2, second sentence (no connection of aquifers)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-03","evidenceIds":["e3","e4","e5"],"note":"Start of the archived Codex Vlaanderen version of the classification list (annex 1, rubrics 46 to 56), the latest version start among the quoted passages. Art. 6.9.1.2 itself is printed as a version from 5 March 2010, so the rule applied before this date with an earlier list."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of the classification list ends on 25 September 2027, but the archived version from 26 September 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d8333f01-10dd-4800-859e-9ecf77fd8965

- inputSha256: `fadb8c33c607688ad667576cdf4cf0770438a49fab0840e6cad1306bd921c4ce`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-5c69255d59a4c361b4c4bcc3 (context), flemish-energy-decree-2010/p-b8eba2b4a4bbfa5b893cef2d (cited), flemish-energy-decree-2010/p-10b543eb2f4ecf0c07a452cf (context), flemish-energy-decree-2010/p-89b731b7f5ceb674cb2e6088 (context), flemish-energy-decree-2010/p-e172165596d972044ecf078b (cited), flemish-energy-decree-2010/p-c9e3bb5ce5b8e3ce108c20fd (cited), flemish-energy-decree-2010/p-817b2f4ff9f0fcb02cfaf197 (context), flemish-energy-decree-2010/p-a91b17d295c00e22315f4461 (context), flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (cited), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (context), flemish-energy-decree-2009/p-151898f73f0baf29dd0fcc02 (context), flemish-energy-decree-2009/p-33f5f7bab4c49d41e140256f (cited), flemish-energy-decree-2009/p-f172cd927ed50343734f4904 (cited), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-0488577c61ea1a0f542c1836 (context), flemish-energy-decree-2009/p-07e151715ad38b7d0955e0bc (cited), flemish-energy-decree-2009/p-8170d0b1b52659f492f9a480 (context), flemish-energy-decree-2010/p-a6ed129b25d42fd3032830cf (cited), flemish-energy-decree-2010/p-fefdee3c1a89aaa44de7fa6c (cited), flemish-energy-decree-2010/p-13a618f326bae84e2b8c23e0 (cited), flemish-energy-decree-2010/p-ca9e93dbb0185c209259ccfd (context), flemish-energy-decree-2010/p-f002a876d900b5412126e615 (cited), flemish-energy-decree-2010/p-3c636bd69313a48fb0b287d8 (context), flemish-energy-decree-2010/p-00fe90f3698c193dcca0fcde (cited), flemish-energy-decree-2010/p-529d425bbe28251596643a74 (cited), flemish-energy-decree-2010/p-0b569ef6c80341f0b276a9de (context), flemish-energy-decree-2010/p-44bdbc86c199ac6dd5693ae1 (context), flemish-energy-decree-2010/p-e487a1c26dd98bcd437093f4 (context), flemish-energy-decree-2010/p-8cff50bdb412c4ab927f21eb (cited), flemish-energy-decree-2010/p-d5bc6ad3123fe3a756ad22d2 (context), flemish-energy-decree-2010/p-974cd1eed331f1ce55f05175 (cited), flemish-energy-decree-2010/p-efafa341c8d85e5db9aa8242 (context), flemish-energy-decree-2010/p-984e6a627fe6078fd2c7cdb9 (context), flemish-energy-decree-2010/p-6df54e1ef4e62e035f3994f9 (cited), flemish-energy-decree-2010/p-3f13b4b8c5dfe2314ce6ddf2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d8333f01-10dd-4800-859e-9ecf77fd8965","kind":"obligation","title":"Flemish Energiebesluit art. 9.2.8/1, § 1, first and second paragraphs: an owner who creates or transfers a building right (opstalrecht) or long lease (erfpacht) on a non-residential building or non-residential building unit must have a non-residential EPC, at the latest at the first advertising or, without advertising, before the private deed or else the authentic deed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-b8eba2b4a4bbfa5b893cef2d","versionId":"1483084","versionStart":"2023-09-07","quote":"Een eigenaar die een opstalrecht of een erfpachtrecht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-e172165596d972044ecf078b","versionId":"1483087","versionStart":"2023-09-07","quote":"In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-c9e3bb5ce5b8e3ce108c20fd","versionId":"1483088","versionStart":"2023-09-07","quote":"In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-b8eba2b4a4bbfa5b893cef2d","versionId":"1483084","versionStart":"2023-09-07","quote":"Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-b8eba2b4a4bbfa5b893cef2d","versionId":"1483084","versionStart":"2023-09-07","quote":"1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-b8eba2b4a4bbfa5b893cef2d","versionId":"1483084","versionStart":"2023-09-07","quote":"2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-c3d6289294de78d0e6eb6f2d","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit."},{"id":"e9","sourceId":"flemish-energy-decree-2009","passageId":"p-33f5f7bab4c49d41e140256f","versionId":"1547365","versionStart":"2026-08-13","quote":"92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:\na) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;\nb) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nc) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;\nd) industriële gebouwen;"},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-f172cd927ed50343734f4904","versionId":"1547365","versionStart":"2026-08-13","quote":"e) werkplaatsen;\nf) ...;\ng) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;\nh) elektriciteitscabines;"},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-07e151715ad38b7d0955e0bc","versionId":"1547365","versionStart":"2026-08-13","quote":"68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;"},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-fefdee3c1a89aaa44de7fa6c","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"Elke niet-residentiële gebouweenheid wordt altijd beschouwd als geklimatiseerd."},{"id":"e14","sourceId":"flemish-energy-decree-2010","passageId":"p-529d425bbe28251596643a74","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :\na) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nb) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;\nc) werkplaatsen;\nd) industriële gebouweenheden;\ne) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;\nf) elektriciteitscabines;"},{"id":"e15","sourceId":"flemish-energy-decree-2010","passageId":"p-a6ed129b25d42fd3032830cf","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;"},{"id":"e16","sourceId":"flemish-energy-decree-2010","passageId":"p-f002a876d900b5412126e615","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 2. Het energieprestatiecertificaat niet-residentiële gebouwen heeft betrekking op één niet-residentiële gebouweenheid."},{"id":"e17","sourceId":"flemish-energy-decree-2010","passageId":"p-8cff50bdb412c4ab927f21eb","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden."},{"id":"e18","sourceId":"flemish-energy-decree-2010","passageId":"p-00fe90f3698c193dcca0fcde","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;"},{"id":"e19","sourceId":"flemish-energy-decree-2010","passageId":"p-974cd1eed331f1ce55f05175","versionId":"1536414","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen."},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-6df54e1ef4e62e035f3994f9","versionId":"1536416","versionStart":"2026-01-08","quote":"§ 4. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat kleine niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat kleine niet-residentiële gebouwen komt te vervallen."},{"id":"e21","sourceId":"flemish-energy-decree-2010","passageId":"p-13a618f326bae84e2b8c23e0","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;"}],"actor":{"text":"Owner creating or transferring superficies or emphyteusis over a non-residential building or unit","evidenceIds":["e1"]},"action":{"text":"Have an energy performance certificate for non-residential buildings (EPC NR) and make sure it is available in time.","evidenceIds":["e1","e5"]},"conditions":[{"text":"The object is a non-residential building or a non-residential building unit; art. 9.2.8/1 names both.","evidenceIds":["e1"]},{"text":"A non-residential building (niet-residentieel gebouw) is a building with a non-residential main use that is not one of the excluded buildings listed under the exceptions (Energy Decree of 8 May 2009, art. 1.1.3, 92°/1/0/1). Art. 1.1.1, § 1, of the Energiebesluit applies the definitions of the decree. For title IX a building is a whole building, or a part designed or adapted for separate use, for which energy is used to reach a specific indoor temperature (art. 1.1.1, § 2, 44°, a).","evidenceIds":["e8","e9","e10","e12"]},{"text":"For a non-residential unit (niet-residentiële eenheid), art. 1.1.1, § 2, 72°/0/1, requires a building unit with a non-residential main use that is not one of the excluded units listed under the exceptions. If a unit has parts with different uses, the main use is industry when the industrial parts take more than 70% of the useful floor area; otherwise it is the use other than industry with the largest useful floor area, and non-residential if no largest area can be determined (art. 1.1.1, § 2, 47°/2/1). Every non-residential building unit is regarded as climate-conditioned (art. 9.2.6, § 2).","evidenceIds":["e14","e21","e13"]},{"text":"The certificate relates to one non-residential building unit (art. 9.2.6, § 2) and concerns an existing building or unit (art. 1.1.1, § 2, 36°).","evidenceIds":["e16","e15"]}],"exceptions":[{"text":"Excluded from the term non-residential building (Energy Decree art. 1.1.3, 92°/1/0/1): stand-alone buildings with a total useful floor area below 50 m²; temporary buildings in principle used for no longer than two years; buildings used for worship and religious activities; industrial buildings, that is buildings meant for the production, processing, storage or handling of goods (art. 1.1.3, 68°/1/0); workshops (werkplaatsen); buildings of a farm not meant for housing; electricity cabins.","evidenceIds":["e9","e10","e11"]},{"text":"Excluded from the term non-residential unit (Energiebesluit art. 1.1.1, § 2, 72°/0/1): units in temporary buildings in principle used for no longer than two years; units used for worship and religious activities; workshops (werkplaatsen); industrial building units; units of an agricultural building not meant for housing; electricity cabins. This list has no 50 m² limit.","evidenceIds":["e14"]},{"text":"Alternative certificate, not an exemption: for a small non-residential unit an EPC for small non-residential buildings can be drawn up, by derogation from arts. 9.2.6 to 9.2.6/1 (art. 9.2.7/1, § 1). A small unit has a useful floor area of at most 500 m², and the contiguous whole of non-residential building units in the same building to which it belongs has at most 1000 m² and contains no non-residential unit above 500 m² (art. 1.1.1, § 2, 60°/1). No text read says that this certificate also meets art. 9.2.8/1 (see limitations).","evidenceIds":["e17","e18"]},{"text":"Art. 9.2.10: by way of derogation from art. 9.2.8/1, § 1, first paragraph, the owner or holder of a real right of a non-residential building or unit who already has a valid EPC at construction covering the whole building or the whole non-residential unit may use that certificate to meet the obligations of art. 9.2.8/1, § 1, second and third paragraphs, § 2 and § 3.","evidenceIds":["e2"]},{"text":"Art. 9.2.10/0, first paragraph: the obligation does not apply to authentic deeds with declaratory effect.","evidenceIds":["e3"]},{"text":"Art. 9.2.10/0, second paragraph: the split of a legal person, or its merger with or takeover by another legal person, does not give rise to the obligation for the buildings of those legal persons.","evidenceIds":["e4"]}],"timing":[{"text":"The certificate must be available: where the right is advertised, at the latest at the first publication of the advertisement; where it is not advertised, at the latest before the private deed is concluded or, if there is no private deed, before the authentic deed is executed (art. 9.2.8/1, § 1, second paragraph).","evidenceIds":["e5","e6","e7"]},{"text":"The EPC for non-residential buildings is valid for five years from the date it was drawn up (art. 9.2.6, § 4); the EPC for small non-residential buildings for ten years (art. 9.2.7/1, § 4). For both, the remaining validity lapses when a new certificate is drawn up for the same building or unit or when its function changes.","evidenceIds":["e19","e20"]}],"limitations":["Publisher version 1483084, recorded period 2023-09-07T00:00:00 to ?; this is source metadata, not verified legal applicability.","Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement.","LR5 improvement 2026-12-17: added the derogations of arts. 9.2.10 (EPC at construction, version 1483087) and 9.2.10/0 (declaratory authentic deeds; split, merger or takeover of legal persons, version 1483088), both from 7 September 2023 with no future version, and the availability timing of § 1, second paragraph. Art. 9.2.8/1 (version 1483084 from 7 September 2023) has no future version and is not amended by the Government decree of 29 May 2026. UNKNOWN: art. 9.2.10/1 lets the minister set, per building type, the date from which an EPC must be available for arts. 9.2.8 and 9.2.9 only; the archived text does not say whether such a date also governs art. 9.2.8/1, and no ministerial determination is archived. UNKNOWN: whether an EPC for small non-residential buildings (art. 9.2.7/1) meets this duty for a small non-residential unit is not stated in art. 9.2.8/1. The duties of § 1, third and fourth paragraphs (producing and handing over the certificate), § 2 and § 3 are separate rules. The earlier formal review no longer binds the changed record and was cleared.","Which definition governs: art. 9.2.8/1 speaks of a 'niet-residentieel gebouw' (the term of the Energy Decree) and a 'niet-residentiële gebouweenheid'. The defined term of the Energiebesluit is 'niet-residentiële eenheid', itself described as a building unit with a non-residential main use; reading the two as the same is an interpretation. The two lists of exclusions differ: only the decree has the 50 m² limit.","UNKNOWN: how the duty works for a building that also contains workshops or industrial units. The texts read do not define 'werkplaats', and the 70% rule is written for a building unit, not for a building.","UNKNOWN: art. 9.2.8/1, § 1, names only the owner (eigenaar), while arts. 9.2.9 and 9.2.10 also name the holder of a real right. Whether the holder of a building right or long lease who transfers that right to someone else is bound is not stated.","The expropriation exception of art. 9.2.8, § 4, refers only to §§ 1 to 3 of art. 9.2.8 and is not repeated in art. 9.2.8/1.","Independently of a transaction, large non-residential units have had to hold a valid EPC NR continuously since 1 January 2024, 2025 or 2026, depending on the user and floor area (art. 9.2.6/2, p-5c69255d59a4c361b4c4bcc3). That duty, with its own demolition exception, is not part of this record.","The definitions of art. 1.1.1 of the Energiebesluit are cited from the version valid to 31 December 2026; the archived version from 1 January 2027 has the same text for them. The definitions of the Energy Decree are cited from the version from 13 August 2026, archived without an end date; earlier versions were not compared.","LR5 improvement 2026-12-24: the title now names the two rights and the timing instead of 'real rights' in general; the definitions of non-residential building and unit with their exclusions, the main-use rule, the small-unit certificate and the validity periods were added, together with the open points on the actor and on mixed buildings."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-13","evidenceIds":["e9","e10","e11"],"note":"Start of the archived Codex Vlaanderen version of Art. 1.1.3 of the Energy Decree, the latest version start among the quoted passages. Art. 9.2.8/1 itself is archived from 7 September 2023. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived version of Art. 1.1.1 ends on 31 December 2026, but the archived version from 1 January 2027 repeats the words quoted here. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-heritage-government-decree-2014 p-d9c2c16004c48336cd251d0d (context by lk-32c18857-231a-4149-8575-134ddd38cf55, lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10)

```text
Na afloop van de werken of diensten bezorgt de premienemer het agentschap een gedocumenteerd overzicht van de uitgevoerde werken of diensten en vraagt hij schriftelijk of via het daarvoor voorziene digitale platform de uitbetaling van de premie. De premienemer voegt bij de aanvraag in voorkomend geval de nodige betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de premie, volledig betaald zijn.
Na controle van de ingediende stukken en van de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-heritage-government-decree-2014 p-3641d4eee29f1692eb6fa4f5 (cited by lk-32c18857-231a-4149-8575-134ddd38cf55, lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10)

```text
De minister kan een erfgoedpremie via oproep toekennen. Projecten worden geselecteerd via een preselectieronde met een jury waarna de geselecteerden een premiedossier kunnen indienen.
Enkel onroerend erfgoed dat in zijn totaliteit beschermd is, komt hiervoor in aanmerking.
De erfgoedpremie via oproep wordt berekend op de aanvaardbare kostenraming met toepassing van de premiepercentages, vermeld in onderafdeling 5.
In afwijking van artikel 11.2.1, eerste lid, kunnen energiebesparende maatregelen, beveiligingswerkzaamheden en werken of diensten die opgelegd zijn door andere regelgeving of bijdragen aan de doelstelling, vermeld in de oproep ook in aanmerking komen voor een erfgoedpremie via oproep als dit bepaald is in de oproep en als voldaan is aan de voorwaarden daarin.
```

### flemish-heritage-government-decree-2014 p-f31a7d404c83790e195858ed (context by lk-32c18857-231a-4149-8575-134ddd38cf55, lk-a00997ff-28e0-4cff-b644-b4ecff1ecf10)

```text
Het saldo van de erfgoedpremie kan, nadat de premienemer daar schriftelijk of via het daarvoor voorziene digitale platform toe verzoekt, worden uitbetaald nadat hij het agentschap in het bezit heeft gesteld van:
1° een eindverslag dat, als dat van toepassing is, de volgende documenten bevat:
a) de werfverslagen;
b) het proces-verbaal van de oplevering, aangevuld met een evaluatief relaas van de wijze waarop de aannemers de werken of diensten hebben uitgevoerd;
c) de resultaten of verslagen van onderzoeken, analyses en controles, uitgevoerd tijdens en na de werken;
d) een vergelijkend fotografisch verslag;
e) een opgave van de ontwerper(s), de hoofdaannemer en de onderaannemers met vermelding van de uitgevoerde werken of diensten en contactgegevens;
f) de richtlijnen voor verder beheer en onderhoud met het oog op de opgelegde toestandsrapporten;
g) de as-builtattesten, vermeld in artikel 4.2.9 van de Vlaamse Codex Ruimtelijke Ordening;
h) een beknopte toelichting bij de uitgevoerde werken of diensten en de verwerkte materialen die niet in het premiedossier opgenomen waren;
i) productfiches van de aangewende materialen die niet in het premiedossier vermeld waren;
2° een afrekening, die volgens post gerelateerd is aan de kostenraming;
3° betalingsbewijzen die aantonen dat de werken of diensten die in aanmerking komen voor de erfgoedpremie volledig betaald zijn.
4° als een aanvullende premie van 10%, als vermeld in artikel 11.2.12, § 1, werd toegekend, een uittreksel van een onderhoudslogboek dat betrekking heeft op de periode tussen de aanvraag en de toekenning van de premie.
In de oproep kan de minister de nadere regels voor de inhoud van de in te dienen documenten bepalen.
Na controle van de ingediende stukken en de uitgevoerde werken of diensten door het agentschap wordt de erfgoedpremie, in geval van akkoord, uitbetaald.
Als de aanvraag tot uitbetaling onvolledig is of geen onderzoek ten gronde toelaat, kan het agentschap binnen een termijn van 60 dagen, die ingaat op de dag na de dag waarop de aanvraag tot uitbetaling is ingediend, de aanvrager schriftelijk of via het daarvoor voorziene digitale platform vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarbinnen dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk of via het daarvoor voorziene digitale platform op de hoogte.
Als de uitgevoerde werken of diensten niet worden aanvaard, wordt gemeld waarom de uitbetaling wordt geweigerd. Het agentschap brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de beslissing.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (cited by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
ART. 6.9.1.2. (vanaf 2010-03-05)
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht.
BIJLAGE 4.2.5.2.(deel 2) (vanaf 2010-03-05)
Pesticiden
Organochloorpesticiden (OCP)
α-hexachloorcyclohexaan (alpha-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-hexachloorcyclohexaan (ss-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
γ-hexachloorcyclohexaan (gamma-HCH, lindaan) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
δ-hexachloorcyclohexaan (delta-HCH) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
aldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
isodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
dieldrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endrin | 1000 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
telodrin | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
hexachloorbenzeen (HCB) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloor | 500 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
heptachloorepoxide | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
α-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
β-endosulfan | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
endosulfansulfaat | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-50a3b23eef18fac2d3379951 (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
trans-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
cis-chloordaan | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
o,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDD | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDT | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
p,p'-DDE | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
2,3,5,6-tetrachloornitrobenzeen (tecnazene) | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
pentachloornitrobenzeen (quintozene) | 400 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
methoxychlor | 100 ng/l | 25 % | 25 % | WAC/IV/A/015 WAC/IV/A/028
Organofosforpesticiden (OPP)
azinfos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
azinfos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
bromophos-ethyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorfenvinphos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
chlorpyrifos-methyl | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
diazinon | 50 ng/l | 25 % | 25 % | WAC/IV/A/010 WAC/IV/A/028
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-b9dbddf4eef21b1827f6c1d6 (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
53.6. | 2° | | | met een opgepompt debiet van meer dan 30.000 m3/jaar en maximaal 100.000 m³/jaar, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
| 3° | | | met een opgepompt debiet van meer dan 100.000 m³/jaar, en alle putten zijn minder diep dan 500 meter ten opzichte van het maaiveld | | | | 1 | W | N
| 4° | | | met een diepte van 500 m of meer ten opzichte van het maaiveld. | | | | 1 | W, N | N
53.7. | andere boringen van grondwaterwinningsputten en grondwaterwinning voor de openbare watervoorziening dan de boringen, vermeld in subrubriek 53.1 | | | | | | | 1 | W | N
53.8. | andere boringen van grondwaterwinningsputten en grondwaterwinning dan de boringen, vermeld in rubriek 53.1 tot en met 53.7 en 53.12, waarvan
53.8. | 1° | | | het totaal opgepompte debiet kleiner is dan of gelijk is aan 5000 m³ per jaar en
53.8. | 1° | | | a) alle putten een diepte hebben die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 3
53.8. | 1° | | | b) minimaal één put een diepte heeft die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart in bijlage 2ter van dit besluit en niet ingedeeld in rubriek 53.8.1° c) | | | | 2 | T, W | N
53.8. | | | | c) het grondwater uitsluitend met een hand-, voet- of neuspomp wordt gewonnen, en die gelegen zijn binnen beschermingszone type III | | | | 3
53.8. | 2° | | | het totaal opgepompte debiet groter is dan 5000 m³ per jaar en kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | T, W | N
53.8. | 3° | | | het totaal opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | T, W | N
53.9. | [...]
53.10. | ...
53.11. | werken voor het onttrekken van grondwater: Er kan overlapping zijn met een of meer subrubrieken van rubriek 53.
53.11. | 1° | | | | onttrekken van grondwater, met inbegrip van het weer in de ondergrond brengen van grondwater, met een netto onttrokken debiet van 2500 m³ per dag of meer, andere dan die welke ingedeeld zijn in rubriek 53.11, 2° | | | 1 | W | N
53.11. | 2° | | | | onttrekken van grondwater met een debiet van 1000 m3 per dag of meer als de activiteit gelegen is in of een aanzienlijke invloed kan hebben op een gebied, zoals aangeduid ter uitvoering van het decreet van 14 juli 1993 houdende maatregelen ter bescherming van de kustduinen, of als de activiteit een betekenisvolle aantasting van de natuurlijke kenmerken van een speciale beschermingszone kan veroorzaken | | | 1 | W | N
53.12. | boren van grondwaterwinningsputten en grondwaterwinning met inbegrip van terugpompingen van belucht grondwater in dezelfde freatische watervoerende laag voor ondergrondse beluchting, waarbij:
53.12. | 1° | | | het totale netto opgepompte debiet kleiner is dan of gelijk is aan 30.000 m³ per jaar | | | | 2 | W | N
53.12. | 2° | | | het totale netto opgepompte debiet groter is dan 30.000 m³ per jaar | | | | 1 | W | N
54. | kunstmatig aanvullen van grondwater (op een andere wijze dan de wijzen, vermeld in rubriek 52, 53.1, 53.2, 53.5, 53.6, 53.12 en 64)
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c6834de3be56f462fcd8ba52 (cited by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
54. | het kunstmatig aanvullen van grondwater Opmerking: Onder deze rubriek valt niet: a. de infiltratie in de verzadigde en in de onverzadigde zone van hemelwater dat niet in aanraking is geweest met verontreinigende stoffen; b. de infiltratie van water via bekkens voor openbare watervoorziening; c. de irrigatie, zowel oppervlakkig als rechtstreeks in de wortelzone.
| a) met een debiet van minder dan 2500 m³ per dag, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 2 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
| b) met een debiet van 2500 m³ per dag of meer, en de inbrenging van het water gebeurt:
| 1° volledig in de onverzadigde zone of via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 2° minstens gedeeltelijk in de verzadigde zone van een freatische watervoerende laag, en niet via een bovengrondse infiltratievoorziening; | | | | | | | 1 | W | N
| 3° minstens gedeeltelijk in de verzadigde zone, en niet volledig in een freatische watervoerende laag. | | | | | | | 1 | W | N
55. | Boringen
55.1. | andere verticale boringen dan de boringen, vermeld in rubriek 52, 53, 54 en 55.3. De volgende boringen zijn niet ingedeeld: 1) boringen voor de aanleg van peilputten in het kader van bodem- en grondwateranalyses; 2) boringen voor de aanleg van peilputten ter naleving van de milieuvoorwaarden voor de exploitatie van inrichtingen; 3) boringen ter naleving van wettelijke verplichtingen; 4) funderingsboringen; 5) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond tot 2,5 m onder het maaiveld. De volgende boringen die buiten beschermingszone type III liggen, zijn niet ingedeeld: 1) geotechnische boringen voor het onderzoek naar de stabiliteit van de grond dieper dan 2,5 m onder het maaiveld; 2) boringen in het kader van thermische energieopslag in boorgaten waarvan de diepte beperkt blijft tot maximaal het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies, die bij dit besluit is gevoegd.
55.1. | 1° | tot en met een diepte van het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, en die liggen buiten een beschermingszone type III; | | | | | | 3
55.1. | 2° | dieper dan het dieptecriterium, zoals weergegeven op de kaart in bijlage 2quinquies bij dit besluit, of die liggen binnen een beschermingszone type III, met een diepte van minder dan 500 meter ten opzichte van het maaiveld. | | | | | | 2 | W | N
55.2. | boringen vanaf een diepte van 500 meter ten opzichte van het maaiveld, die niet ingedeeld zijn in de rubriek 53.6.3 | | | | | | | 1 | W,N | N
55.3. | boringen in verband met de opslag van kernafval, vanaf een diepte van 100 meter ten opzichte van het maaiveld | | | | | | | 1 | W,N | N
56. | Stuwen en overbrenging van water
56.1. | andere overbrenging van water dan de overbrenging van via leidingen aangevoerd drinkwater
56.1. | 1° | projecten voor de overbrenging van water tussen de stroomgebieden als die overbrenging tot doel heeft eventuele waterschaarste te voorkomen en de hoeveelheid overgebracht water 75 miljoen m³ of meer per jaar bedraagt | | | | | | 1 | W | B | M2
56.1. | 2° | in alle andere gevallen, projecten voor de overbrenging van water tussen stroomgebieden als het meerjarige gemiddelde jaardebiet van het bekken waaraan het water wordt onttrokken, meer bedraagt dan 2000 miljoen m3 en de hoeveelheid overgebracht water 5% van dat debiet overschrijdt | | | | | | 1 | W | B | M2
56.2. | stuwdammen en andere inrichtingen voor het stuwen of permanent of voor lange termijn opslaan van water
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-779b8663826b4b9250478780 (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
56.2. | 1° | als een nieuwe of extra hoeveelheid water:
56.2. | 1° | a) van 1 tot en met 10 miljoen m³ wordt gestuwd of opgeslagen | | | | | | 2 | W | N
56.2. | 1° | b) van meer dan 10 miljoen m³ wordt gestuwd of opgeslagen | | | | | | 1 | W | B | M2
56.2. | 2° | met een oppervlakte van 15 ha of meer of met een nuttige inhoud van 1 miljoen m³ of meer | | | | | | 1 | W | B | M2
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-7fc0aeceae4d5d3fa56e8cda (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
49.1. | poliklinieken en woonzorgcentra die erkend zijn door de Vlaamse Gemeenschap conform artikel 38 van het Woonzorgdecreet van 15 februari 2019 | | | | | | | 3
49.2. | ziekenhuizen, erkend door de Vlaamse Gemeenschap met toepassing van het koninklijk besluit van 10 juli 2008 houdende coördinatie van de wet betreffende de ziekenhuizen en andere verzorgingsinrichtingen | | | | | | | 2 | G
49.3. | […] | | | | | | | 2 | G
50. | Zout (strooizout) opslagplaatsen van strooizout, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, van meer dan 20 ton | | | | | | | 2 | | | | A
51. | INGEPERKT GEBRUIK VAN GENETISCH GEMODIFICEERDE OF PATHOGENE ORGANISMEN In deze rubriek wordt verstaan onder risiconiveau het risiconiveau dat resulteert uit de analyse van de risico’s van het gebruik van genetisch gemodificeerde organismen of pathogene organismen op de gezondheid van de mens en op het leefmilieu, volgens de voorschriften van afdeling 5.51.3 van dit besluit.
51.1. | genetisch gemodificeerde organismen (ggo’s): inrichtingen voor activiteiten, waarbij organismen genetisch worden gemodificeerd, of waar dergelijke genetisch gemodificeerde organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt
51.1. | Uitzondering: Deze rubriek is niet van toepassing op inrichtingen: - waar micro-organismen ontstaan door de aanwending van technieken of methoden van genetische modificatie, die opgesomd staan in bijlage 1.5.1.1.B van dit besluit; - waar ingeperkt gebruik plaatsvindt van uitsluitend typen van genetisch gemodificeerde micro-organismen (ggm’s) die op basis van de criteria van bijlage 1.5.1.2.A van dit besluit onschadelijk zijn voor de menselijke gezondheid en het milieu, opgesomd in bijlage 1.5.1.2.B van dit besluit; - waar de opslag, de kweek, het transport, de vernietiging, de verwijdering of het gebruik plaatsvindt van genetisch gemodificeerde organismen die op de markt zijn gebracht overeenkomstig richtlijn 2001/18/EG of krachtens andere communautaire wetgeving die voorziet in een specifieke milieurisicobeoordeling die vergelijkbaar is met die van richtlijn 2001/18/EG, op voorwaarde dat het ingeperkte gebruik in overeenstemming is met de voorwaarden die eventueel aan de toestemming of vergunning tot op de markt brengen zijn verbonden.
51.1. | 1° | | | inrichtingen voor activiteiten van risiconiveau 1 | | | | 3
51.1. | 2° | | | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | 1 | G | N
51.1. | 3° | | | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | 1 | G | A | M2
51.1. | 4° | | | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | 1 | G | A | M2
51.2. | Pathogene organismen
51.2. | andere inrichtingen dan de inrichtingen, vermeld in rubriek 51.1, voor activiteiten waarbij doelbewust pathogene organismen worden gekweekt, opgeslagen, getransporteerd, vernietigd, verwijderd of anderszins gebruikt :
51.2. | 1° | inrichtingen voor activiteiten van maximaal risiconiveau 2 | | | | | | 1 | G | N
51.2. | 2° | inrichtingen voor activiteiten van maximaal risiconiveau 3 | | | | | | 1 | G | A | M2
51.2. | 3° | inrichtingen voor activiteiten van maximaal risiconiveau 4 | | | | | | 1 | G | A | M2
52. | Indirecte lozingen in grondwater Uitzonderingen: 1° indirecte lozingen in grondwater waarvoor een toelating verleend is of een melding met aktename gedaan is overeenkomstig het besluit van de Vlaamse Regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water; 2° op voorwaarde dat de wettelijke bepalingen worden toegepast: a) de uitspreiding van meststoffen en pesticiden; b) de injectie van kooldioxidestromen met het oog op opslag in geologische formaties die door hun aard blijvend ongeschikt zijn voor andere doeleinden; c) het terugvoeren van bij de winning van aardwarmte opgepompt water in hetzelfde geothermische reservoir.
52.1. | handelingen binnen de waterwingebieden en de beschermingszone type I, II of III
52.1.1. | indirecte lozing in grondwater:
52.1.1. | 1° | | | indirecte lozing van huishoudelijk afvalwater in grondwater | | | | 2 | W
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-616080d736b9a0de54f47319 (cited by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
52.1.1. | 2° | | | indirecte lozing van bedrijfsafvalwater in grondwater | | | | 1 | M,W | A | M2 | O
52.1.2. | binnen de beschermingszones type III: niet elders ingedeelde handelingen die krachtens artikel 3 van het besluit van de Vlaamse Regering van 27 maart 1985 houdende reglementering van de handelingen binnen de waterwingebieden en de beschermingszones verboden zijn binnen de beschermingszones type II | | | | | | | 2 | W | | | A
52.2. | handelingen buiten de waterwingebieden en de beschermingszones type I, II of III: Uitzondering: 1° indirecte lozing van huishoudelijk afvalwater in grondwater is niet ingedeeld. 2° indirecte lozing van bedrijfsafvalwater in grondwater | | | | | | | 2 | W | | | O
53. | Winning van grondwater (De hierna vermelde debieten betreffen de totale capaciteit van alle grondwaterwinningen die samen met andere inrichtingen als een geheel moet worden beschouwd overeenkomstig de definitie van milieutechnische eenheid, vermeld in artikel 1.1.2 van van dit besluit.) Uitzondering: De hierna vermelde inrichtingen die buiten beschermingszone type III liggen zijn niet ingedeeld: a. een grondwaterwinning waaruit het water uitsluitend met een hand-, voet-, of neuspomp wordt opgepompt b. een grondwaterwinning tot maximaal 150 m³ per jaar, waarvan het water uitsluitend voor huishoudelijke doeleinden wordt gebruikt; c. een bemaling met een netto opgepompt debiet van maximaal 150 m³ per jaar, noodzakelijk om een van de volgende activiteiten uit te voeren: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk maken of houden; 2) onderhoudswerken uitvoeren aan die constructies die op het terrein aanwezig zijn, en voor andere toepassingen dan de toepassingen die ingedeeld zijn in rubriek 53.5, 1°, of 53.5, 2°, van de indelingslijst; d. een bemaling die technisch noodzakelijk is voor de volledige verwezenlijking van werken of de aanleg van nutsvoorzieningen, of die uitgevoerd wordt in het kader van een archeologisch vooronderzoek als vermeld in en conform het Onroerenderfgoeddecreet van 12 juli 2013, met inbegrip van het opnieuw in de ondergrond brengen van bemalingswater, met een opgepompt debiet van minder dan 1000 m³ per dag en minder dan 10.000 m³ per jaar en een verlaging van het grondwaterpeil tot maximaal vier meter onder het maaiveld gedurende een periode van maximaal veertien dagen na de opstart van de bemaling. Het nuttige gebruik tot 5000 m³ bemalingswater per jaar is inbegrepen in deze uitzondering.
| De hierna vermelde inrichtingen zijn niet ingedeeld, ongeacht de ligging in beschermingszone type III: een drainering bij particuliere wooneenheden uitvoeren of ter naleving van wettelijke verplichtingen voor de exploitatie van inrichtingen of voor de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.1. | aanleg en exploitatie van een grondwaterwinning, met inbegrip van het weer in de ondergrond brengen van grondwater in dezelfde watervoerende laag en het nuttige gebruik tot maximaal 5000 m³ grondwater, voor de uitvoering van:
| 1° proefbemalingen gedurende minder dan één maand; | | | | | | | 3
| 2° proefpompingen voor andere grondwaterwinningen dan bemalingen gedurende minder dan drie maanden. | | | | | | | 3
53.2. | bemaling die technisch noodzakelijk is voor de verwezenlijking van werken of de aanleg van nutsvoorzieningen, allebei met inbegrip van het weer in de ondergrond brengen van bemalingswater en het nuttige gebruik tot maximaal 5000 m³ bemalingswater per jaar:
53.2. | 1° | | met een netto opgepompt volume per IIOA van maximaal 30.000 m3 | | | | | 3
53.2. | 2° | | met een netto opgepompt volume per IIOA van meer dan 30.000 m3 en maximaal 180.000 m³, en
53.2. | 2° | | a) | | | | de verlaging van het grondwaterpeil wordt beperkt tot maximaal vier meter onder het maaiveld, en
53.2. | 2° | | | | | | 1° het netto opgepompt volume per dag bedraagt maximaal 1000 m³; | 3
53.2. | 2° | | | | | | 2° het netto opgepompt volume per dag bedraagt meer dan 1000 m³; | 2 | W, T | N
53.2. | 2° | | b) | | | | de verlaging van het grondwaterpeil bedraagt minstens voor een deel van de bemaling meer dan vier meter onder het maaiveld | 2 | W, T | N
| 3° | | met een netto opgepompt volume per IIOA van meer dan 180.000 m³ | | | | | 1 | W, T | N
53.3. | drainering om het gebruik of de exploitatie van gronden of terreinen mogelijk te maken of te houden, met inbegrip van herinfiltratie en lozing van drainagewater. Als het gedraineerde grondwater niet gravitair wordt afgevoerd, geldt naargelang de toepassing rubriek 53.2, 53.5, 53.8, 53.10 of 53.11, en niet rubriek 53.3.
53.3. | 1° een drainering voor landbouwdoeleinden op aaneengesloten percelen met een oppervlakte van 50 ha of meer | | | | | | | 1
53.3. | 2° andere bestaande drainering dan de drainering, vermeld in punt 1° | | | | | | | 3
53.3. | 3° andere historische drainering dan de drainering, vermeld in punt 1° en punt 2° | | | | | | | 3 | | N
```

### flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03 p-c71c1ef07d662b2559e980e2 (cited by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
53.3. | 4° nieuwe drainering, die minstens gedeeltelijk in of op een afstand van minder dan 500 meter van speciale beschermingszones of het Vlaams Ecologisch Netwerk of "valleigebied" of "vallei- en brongebied" ligt | | | | | | | 2
53.3. | 5° andere drainering, dan de drainering, vermeld in punt 1°, punt 2°, punt 3° en punt 4° | | | | | | | 3
53.4. | ...
53.5. | bemaling noodzakelijk om: 1) het gebruik of de exploitatie van constructies of terreinen mogelijk te maken of te houden; 2) onderhoudswerken uit te voeren aan de constructies die op het terrein aanwezig zijn.
53.5. | In deze rubriek is inbegrepen: het nuttige gebruik van bemalingswater tot maximaal 5000 m³ per jaar en het weer in de ondergrond brengen van bemalingswater. De bemaling is noodzakelijk voor:
53.5. | 1° | | | de exploitatie van openbare wegen (met inbegrip van tunnels) of infrastructuur voor openbaar vervoer
53.5. | | | | a) met een netto opgepompt debiet van maximaal 30.000 m³ per jaar | | | | 3
53.5. | | | | b) met een netto opgepompt debiet van meer dan 30.000 m³ per jaar; | | | | 2 | W
53.5. | 2° | | | de waterbeheersing van mijnverzakkingsgebieden, ook als dat water wordt gebruikt voor de openbare watervoorziening, als de diepte van de waterwinning:
| | | | a) minder dan 10 m bedraagt, met een opgepompt debiet van maximaal 5000 m3 per jaar; | | | | 3
| | | | b) minder dan 10 m bedraagt, met een opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) 10 m of meer bedraagt, of met een opgepompt debiet van meer dan 30.000 m3 per jaar; | | | | 1 | W | N
| 3° | | | voor andere doeleinden dan de doeleinden, vermeld in punt 1° en 2°
| | | | a) met een netto opgepompt debiet van meer dan 150 m³ per jaar tot maximaal 5000 m³ per jaar; | | | | 3
| | | | b) met een netto opgepompt debiet van meer dan 5000 m3 per jaar tot en met 30.000 m3 per jaar; | | | | 2 | W | N
| | | | c) met een netto opgepompt debiet van meer dan 30.000 m3 per jaar | | | | 1 | W | N
53.6. | aanleg en exploitatie van een grondwaterwinning die gebruikt wordt voor thermische energieopslag in watervoerende lagen, met inbegrip van terugpompingen en het nuttige gebruik van het spuiwater:
53.6. | 1° | | | met een opgepompt debiet van maximaal 30.000 m3/jaar, en
53.6. | | | | a) alle putten hebben een diepte die kleiner is dan of gelijk is aan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd; | | | | 3
53.6. | | | | b) minstens 1 put heeft een diepte die groter is dan het locatiespecifieke dieptecriterium, zoals weergegeven op de kaart die is opgenomen in bijlage 2quater, die bij dit besluit is gevoegd, en alle putten zijn minder diep dan 500 m ten opzichte van het maaiveld; | | | | 2 | W | N
```

### flemish-vlarem-ii-1995 p-71769b721271d454f9ad3a02 (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
ART. 5.53.1.3. (vanaf )
De exploitant neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedsstraal van een grondwaterwinning te vermijden. Indien door het onttrekken van het grondwater zet-tingsgevoelige gronden, inzonderheid veen en turf, ontwaterd kunnen worden, laat hij op zijn kosten voor de ingebruikname van de grondwaterwinning een plaatsbeschrijving uitvoeren van al de constructies gelegen in zettingsgevoelige gronden die door ontwatering een gevaar zijn voor de stabiliteit van deze constructies binnen de invloedszone. Op deze constructies worden zettingsbakens aangebracht en genivelleerd ten opzichte van een referentiepunt buiten de invloedszone. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-28087a67bb3a6c2f77d3d958 (cited by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
ART. 5.53.2.1. (vanaf )
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voor-komen. Het is verboden om verschillende watervoerende lagen met elkaar in verbinding te brengen, zowel via meerdere filters in één boorgat als via de ruimte tussen de boorput en de wand van het boorgat. Het plaatsen van kleistoppen ter hoogte van de scheidende lagen of het cementeren van de ruimte tussen de ingebrachte buizen en de wand van het boorgat is verplicht. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-e3e9f070588e63ce582bb01d (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
ART. 5.53.4.3. (vanaf )
In het geval van afgesloten watervoerende lagen mag het grondwaterpeil in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput van de grondwaterwinning niet dalen beneden een door de vergunningverlenende overheid bepaald peil (in meters onder het maaiveld). De ver-gunningverlenende overheid kan de plaatsing van een contactelektrode in een centraal aangelegde peilput of bij ontstentenis daarvan in elke grondwaterwinningsput die de winning stillegt wanneer dit peil bereikt wordt, opleggen. (ing. B.V.R. 19 januari 1999, art. 240, I: 1 mei 1999) ]
```

### flemish-vlarem-ii-1995 p-6c0d337e1fc8ae4c4aa04e1c (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
ART. 5.54.5. (vanaf 2024-10-06)
Na de start van het kunstmatig aanvullen worden bemonsteringen en analyses uitgevoerd van het water dat in de ondergrond wordt ingebracht. Voor die bemonsteringen en analyses gelden de volgende voorwaarden:
1° ze worden uitgevoerd door een erkend laboratorium in de discipline water, voor het deeldomein in kwestie, als vermeld in artikel 6, 5°, a), van het VLAREL van 19 november 2010;
2° tenzij anders bepaald in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of de activiteit, worden de bemonstering en analyses:
a) minstens jaarlijks uitgevoerd voor elk van de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit;
b) minstens driemaandelijks uitgevoerd voor:
i. pH, geleidbaarheid en temperatuur;
ii. de parameters, vermeld in artikel 5.54.4, §2, 3°, waarvoor in de voorafgaande jaarlijkse analyse, vermeld in punt a), meer dan 50% van de toetsingswaarde, vermeld in artikel 5.54.4, §1, van dit besluit, is aangetroffen. De parameters, vermeld in artikel 5.54.4, §2, 3°, b) en c), worden daarbij uitgezonderd;
c) de analyses kunnen aangevuld worden met de analyse van andere parameters dan de parameters, vermeld in artikel 5.54.4, §2, 3°, van dit besluit, die als relevant worden beoordeeld op basis van het vooronderzoek.
```

### flemish-vlarem-ii-1995 p-0293e28ca101d7915fcc3061 (cited by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
ART. 5.55.1.2. (vanaf 2024-10-06)
De boring wordt uitgevoerd volgens de regels van goed vakmanschap, zoals opgenomen in de code van goede praktijk voor boren, exploiteren en afsluiten van boorputten voor grondwaterwinning, vastgesteld in bijlage 5.53.1 bij dit besluit. Elke verontreiniging van het grondwater wordt vermeden, zowel tijdens de aanleg als tijdens de exploitatie. Het uitvoeren van een boring, aanleggen of wijzigen van de constructie in een boorgat en buiten dienst stellen van een boring mag vanaf 1 januari 2015 alleen gebeuren door een boorbedrijf, erkend volgens het VLAREL, voor de desbetreffende discipline, vermeld in artikel 6, 7°, a), van het voormelde besluit, als die activiteit niet uitgesloten is van het toepassingsgebied van een boorbedrijf, vermeld in artikel 6, 7°, a), van het voormelde besluit.
Het boorgat wordt bovenaan afgedicht om verontreiniging van de grondwaterlagen te voorkomen.
Het is verboden verschillende watervoerende lagen met elkaar in verbinding te brengen. Inzonderheid worden er ter hoogte van de scheidende lagen kleistoppen geplaatst of wordt de ruimte ter hoogte van scheidende lagen gecementeerd.
```

### flemish-vlarem-ii-1995 p-15b510e355fbecf7c011b01b (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
ART. 5.55.2.7. (vanaf 2024-10-06)
```

### flemish-vlarem-ii-1995 p-7c910dfb8b0af24acb6d6dc2 (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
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
6.9.0.1.
6.9.0.1. (05/03/2010 - ...)
```

### flemish-vlarem-ii-1995 p-c96cb2d17fb4f01d4038edd3 (cited by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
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
6.9.2.2.
6.9.2.2. (06/10/2024 - ...)
```

### flemish-vlarem-ii-1995 p-0f2dad5a17e923d03003cb5b (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414, lk-b397b9ff-85b6-4a1e-ac1e-5ce9c88a558f)

```text
[HOOFDSTUK 6.10. VAST OPGESTELDE ZENDANTENNES VOOR ELEKTROMAGNETISCHE GOLVEN (ing. BVR 16 december 2011, art. 6)]
[Afdeling 6.10.1. Algemene bepalingen (ing. BVR 16 december 2011, art. 6)]
6.10.1.1.
6.10.1.1. (23/01/2011 - ...)
6.10.1.2.
6.10.1.2. (31/07/2022 - ...)
[Afdeling 6.10.2. Milieuvoorwaarden voor vast opgestelde zendantennes (ing. BVR 16 december 2011, art. 6)]
6.10.2.1.
6.10.2.1. (31/07/2022 - ...)
6.10.2.2.
6.10.2.2. (14/10/2024 - ...)
6.10.2.2bis.
6.10.2.2bis. (31/07/2022 - ...)
6.10.2.3.
6.10.2.3. (31/07/2022 - ...)
6.10.2.4.
6.10.2.4. (31/07/2022 - ...)
6.10.2.5.
6.10.2.5. (31/07/2022 - ...)
6.10.2.6.
```

### flemish-vlarem-ii-1995 p-ca45f1679cce85ee627f1080 (cited by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414)

```text
- In hoofdstuk 1, deel III, fase 3, punt 11.2, eerste lid, worden de woorden « onder punt 12.1. » vervangen door de woorden « onder punt 11.1. »
- In hoofdstuk 1, deel III, fase 3, punt 12, eerste lid wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 2, punt 2, eerste lid worden tussen de woorden « aan de buitendienst van de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
(Zie BVR 24 april 2009, B.S. 15 juli 2009, artikelen 34 tot 48).
* Met ingang van 4 oktober 2014 worden de volgende wijzigingen aangebracht:
- in hoofdstuk 1, deel II, 13, en in hoofdstuk 1, deel III, fase 3, 12, worden de woorden “laboratorium erkend voor grondwateranalyses conform het besluit van de Vlaamse Regering van 29 juni 1994” telkens vervangen door de woorden “erkend laboratorium in de discipline water, deeldomein grondwater als vermeld in artikel 6, 5°, a), van het VLAREL”;
- in hoofdstuk 1, deel II, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- in hoofdstuk 1, deel III, fase 1, wordt voor punt 1 het volgende lid ingevoegd:
“Voordat de werkzaamheden worden opgestart, worden alle bestaande kabels en leidingen, conform KLIP (Kabel en Leiding Informatie Portaal ) en KLIM (Federaal kabel en Leiding Informatie Meldpunt) getraceerd. Daarmee rekening houdend wordt de bovenste twee meter onder het maaiveld uitgegraven.”.
- er worden een hoofdstuk 3 tot en met 5 toegevoegd, die luiden als volgt:
Hoofdstuk 3. Boringen in het kader van thermische energieopslag in boorgaten
Hieronder worden verticale boringen verstaan voor het plaatsen van zogenaamde bodemlussen. Dergelijke boringen zijn ook bekend onder de namen verticale bodemlussystemen, boorgat energieopslag (BEO) -en thermische energieopslag in boorgaten (BTES).
Naast de bepalingen die opgenomen zijn in de hoofdstukken 5.55 en 6.9 van dit besluit en de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. De leidingen die worden ingebouwd, bestaan uit materialen die niet reageren met de ondergrond en het grondwater waarin ze worden ingebracht en die in het geïnstalleerde milieu een voldoende levensduur hebben.
2. De leidingen worden neergelaten in het boorgat met behulp van een haspel of een geleidingswiel.
3. In toepassing van het derde lid van artikel 5.55.1.2 of artikel 6.9.1.2 worden boringen opgevuld van onder naar boven met een vulleiding en onder continue overdruk, waarbij de mond van de vulleiding zich steeds onder of op het niveau van de plaats van de opvulling bevindt om insluiting van lucht en dergelijke te voorkomen. De opvulling wordt uitgevoerd met een vorstbestendig vulmiddel met een geattesteerde doorlatendheid na uitharden van minder dan 10-8 m/s.
4. Een attest van het vulmiddel en de aangetoonde doorlatendheid na uitharden en de vorstbestendigheid ervan, wordt bijgevoegd bij het boorverslag dat wordt opgemaakt. Het boorverslag wordt ter inzage van de toezichthouder gehouden.De opvulling is voldoende uitgehard voordat de inrichting in gebruik genomen wordt.
5. Er worden tijdens de aanleg minimaal drie druktesten uitgevoerd: een voor het inbrengen van de leidingen in het boorgat, een na het opvullen van het boorgat en een na de volledige koppeling van de leidingen aan het gebouwsysteem. De druktesten worden uitgevoerd met water dat voldoet aan de milieukwaliteitsnormen voor grondwater.
6. Als een of meer leidingen van de inrichting buiten gebruik worden gesteld, wordt de vloeistof die erin aanwezig is afgepompt en vervangen door water dat voldoet aan de milieukwaliteitsnormen voor grondwater. Vervolgens wordt de leiding definitief afgesloten.
```

### flemish-vlarem-ii-1995 p-af4328cab758ed4881892285 (cited by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414)

```text
Hoofdstuk 4. Geotechnische boringen voor het onderzoek naar de stabiliteit van de grond
Dit hoofdstuk handelt over geotechnische boringen voor het onderzoek naar de stabiliteit van de grond. Het beschrijft de technische bepalingen bij geotechnische monsterontnames met als doel het onderkennen van de ondergrond, en eventueel monsternamen voor verdere beproeving in een geotechnisch laboratorium en licht de uitvoering van boringen voor de plaatsing van geotechnische monitoringapparatuur toe.
Samenvattend gaat het om de uitvoering van geotechnische boringen:
• met continue en discontinue monstername;
• voor de plaatsing van peilfilters;
• voor de plaatsing van waterspanningsmeters;
• voor de plaatsing van gronddrukmeters;
• voor de plaatsing van inclinometers;
• voor de plaatsing van extensometers;
Die boringen worden verricht volgens een eigen kwaliteitssysteem, of volgens een kwaliteitssysteem conform ISO 17025. De uitvoering is in elk geval conform :
• ISO 22475-1:2006 – Deel 1
• ISO/TS 22475-2:2006 – Deel 2
• Hoofdstuk 22 van het Standaardbestek voor Kunstwerken en Waterbouw SB260 (Belgisch Staatsblad: 29 juni 2012).
1. De boringen worden vanaf 1 januari 2015 verricht door boorbedrijven, erkend volgens het VLAREL, voor de discipline vermeld in artikel 6, 7°, c).
Het bedrijf dat de boringen verricht, heeft voldoende opgeleid en gekwalificeerd personeel in dienst om de kwaliteit van de boring, de monsterbehandeling en de beschrijving van de boring en monsters te garanderen. Verder moet de opdrachtnemer minstens een deskundige met specialisatie in de geotechniek in dienst hebben, die met de supervisie van het terreinwerk belast is (zie ISO/TS 22475-2:2006).
2. Tijdens de boring worden de voerbuizen continu mee geboord waarbij de regel geldt dat het boorgereedschap zich nooit dieper dan 0,5 m onder de verbuizing mag bevinden.
3. Bij het boren in zand onder de grondwaterstand, wordt het waterpeil in het boorgat ongeveer gelijk gehouden met de grondwaterstand, ter voorkoming van grondopstijging in de voerbuizen. Bij het voorkomen van artesisch grondwater is het nodig het waterpeil in het boorgat voldoende hoger dan het grondwaterpeil in te stellen.
4. In principe worden alle boringen ten behoeve van het grondonderzoek afgedicht, tenzij anders vermeld in de opdrachtdocumenten. In deze bijzondere gevallen wordt gespecificeerd welke boringen moeten worden afgedicht en welke niet. Een boring moet onmiddellijk na het uitvoeren van de proef opgevuld worden, met name tijdens het terugtrekken van de voerbuizen, van onder naar boven. De uitvoeringstechniek moet een volledige vulling van de boring garanderen. Uit de rapportering van het terreinonderzoek moeten de aantallen en de lengtes van de boringen kunnen worden afgeleid.
5. Van al de boringen wordt onmiddellijk na uitvoering van de proeven een duidelijke schets met bruikbare referenties opgemaakt en een digitale foto genomen. De belangrijkste gegevens van de proef (en de bijbehorende onderzoekslocatie) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het label van het onderzoekspunt;
```

### flemish-vlarem-ii-1995 p-6f10454682d6b368ee3757b8 (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce, lk-a68ef47a-b686-4444-8550-3d3484e6b414)

```text
- specificaties van de uitgevoerde in-situ-proeven, metingen of monsterontname (datum uitvoering, diepte, vaststelling);
- een duidelijke foto van de onderzoekslocatie met enkele duidelijke en blijvende referentiepunten op de achtergrond.
6. Tijdens het uitvoeren van de boring wordt een terreinboorstaat opgemaakt die moet worden voorgelegd bij het plaatsbezoek van de opdrachtgever en toezichthouder of binnen de week na het beëindigen van elke boring moet worden overgemaakt aan de opdrachtgever. Na elke boorcampagne levert de opdrachtnemer binnen de vijftien werkdagen in tweevoud een papieren en een digitaal rapport af bij de opdrachtgever. Dat rapport bevat minstens de volgende elementen en de eventueel in de opdrachtdocumenten gevraagde gegevens:
- het referentienummer van het rapport;
- de datum waarop het rapport opgesteld werd;
- de eventueel gewijzigde inplanting van de uitvoeringslocaties;
- de coördinaten van de uitvoeringslocaties (LAMBERT 72 + TAW-peil);
- een beschrijving van de uitvoeringsmodaliteiten (bemonsteringsmethode, opstelling);
- de bij de uitvoering aangemaakte terreinboorstaten;
- alle andere relevante vaststellingen, voorvallen, opmerkingen, enzovoort, die van belang zouden kunnen zijn bij de interpretatie van de boringen;
- de opgemeten waterpeilen;
- de belangrijkste gegevens per onderzoekslocaties en bijbehorende boring(en) worden samengevat in een technische fiche waarop de volgende informatie is terug te vinden:
- het referentienummer van het onderzoekspunt;
- de specificaties van de uitgevoerde boring(en) (datum uitvoering, diepte, vaststelling, type boring, diameter van het boorgat, wijze van heropvulling van het boorgat);
- per onderzoekslocatie een duidelijke foto met enkele referentiepunten op de achtergrond.
Boordata worden ook digitaal in het formaat, vastgesteld door de Databank Ondergrond Vlaanderen, worden bezorgd. De XML-bestanden voldoen aan de richtlijnen die de DOV heeft vastgelegd op de website http://dov.vlaanderen.be. Alleen voor data die conform de richtlijnen werden gevalideerd, is er voldaan aan voorgaande verplichting.
Hoofdstuk 5. Boringen in het kader van kathodische bescherming van gasleidingen
Dit hoofdstuk handelt over boringen in het kader van kathodische bescherming van gasleidingen.
Naast de bepalingen die opgenomen zijn in de hoofdstukken 1 en 2 van deze bijlage, zijn ook de volgende bepalingen van toepassing:
1. Ter verificatie van de vermoedelijke gelaagdheid van de ondergrond, vastgesteld tijdens het vooronderzoek, wordt tijdens de uitvoering elke vier meter een grondstaal genomen en bij iedere verandering van de aangeboorde formaties. Die informatie, samen met de waarden van de drukweerstand van de conus tijdens het boren, bepaalt de aanwezigheid en exacte diepte van kwetsbare watervoerende lagen. Die informatie is noodzakelijk om de nodige kleistoppen op de juiste positie te kunnen plaatsen om zo watervoerende grondlagen niet met elkaar in contact te brengen.
```

### flemish-vlarem-ii-1995 p-c887dee5735b115249c84479 (context by lk-52f0c7f1-9955-4fc7-9b24-14893652ffce)

```text
ART. 5.53.1. (vanaf 2019-10-01)
Bijlage 5.53.1. deel 1
Bijlage 5.53.1 deel 2
* Met ingang van 25 juli 2009 worden de volgende wijzigingen aangebracht:
- In punt 1°, b), van het onderdeel « Minimale technische eisen » wordt het woord « overdruk-bescherming » vervangen door het woord « overdrukbescherming ».
- In de laatste zin van de inleiding worden tussen de woorden « aan de afdeling » en de woorden « bevoegd voor grondwater » de woorden « van de Vlaamse Milieumaatschappij » ingevoegd.
- Het opschrift van deel I van hoofdstuk 1 wordt vervangen door wat volgt :
« Overzicht van de meest gebruikte boortechnieken ».
- In hoofdstuk 1, deel I, punt 1.2, derde lid, wordt het woord « deformaties » vervangen door de woorden « de formaties ».
- In hoofdstuk 1, deel II, punt 1, in fine, wordt het woord « buitendiameterdiameter » vervangen door het woord « buitendiameter ».
- In hoofdstuk 1, deel II, punt 11, derde lid (« materiaal van de peilbuis »), worden de woorden « voorkomen van lijmresten aan de binnenkant en ook aan de buitenkant (want dit is een verzwakking van de pvc) van de buis achterblijven » vervangen door de woorden « voorkomen dat lijmresten aan de binnenkant (en ook aan de buitenkant, want dat veroorzaakt een verzwakking van het pvc) van de buis achterblijven ».
- In hoofdstuk 1, deel II, punt 12.1, wordt de figuur « schema afwerking toezichtkamer » vervangen door het volgende schema
bijlage 3
- In hoofdstuk 1, deel II, punt 13, eerste lid, wordt het woord « erkent » vervangen door het woord « erkend ».
- In hoofdstuk 1, deel III, fase 2, punt 1, worden de volgende wijzigingen aangebracht :
1° de woorden « besteedt worden » worden vervangen door de woorden « besteed te worden »;
2° tussen de woorden « zoals eerder vermeld » en de woorden « dient de verbuizing » wordt het leesteken « , » ingevoegd.
- In hoofdstuk 1, deel III, fase 2, punt 4, eerste lid, wordt tussen de woorden « aan de binnenkant van de gecementeerde buis gehandhaafd » en het woord « worden » het woord « te » ingevoegd.
- In hoofdstuk 1, deel III, fase 3, punt 11.1, wordt de figuur « schema afwerking toezichtkamer » vervangen door het volgende schema
bijlage 3
```

### flemish-energy-decree-2010 p-5c69255d59a4c361b4c4bcc3 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:
1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de O.C.M.W.'s, autonome gemeentebedrijven, de extern verzelfstandigde agentschappen en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;
2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;
3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste lid en met behoud van toepassing van het derde en vierde lid kan de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige grote niet-residentiële gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan verplichting, vermeld in het eerste lid.
```

### flemish-energy-decree-2010 p-b8eba2b4a4bbfa5b893cef2d (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 1. Een eigenaar die een opstalrecht of een erfpachtrecht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.".
De eigenaar moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid draagt de eigenaar aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat niet-residentiële gebouwen over.
```

### flemish-energy-decree-2010 p-10b543eb2f4ecf0c07a452cf (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 2. Iedereen die een onderhandse akte voor de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid opmaakt, moet vermelden of er voor het gebouw of de niet-residentiële gebouweenheid een geldig energieprestatiecertificaat niet-residentiële gebouwen bestaat en of het ter kennis werd gebracht van de opstalhouder of erfpachthouder.
```

### flemish-energy-decree-2010 p-89b731b7f5ceb674cb2e6088 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
Een eigenaar of de houder van een zakelijk recht die een niet-residentieel gebouw of een niet-residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de nieuwe huurovereenkomst.
De eigenaar of de houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-huurder hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij het aangaan van een nieuwe huurovereenkomst verstrekt de eigenaar of de houder van een zakelijk recht van het gebouw de huurder een kopie van een geldig energieprestatiecertificaat niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-e172165596d972044ecf078b (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid.
```

### flemish-energy-decree-2010 p-c9e3bb5ce5b8e3ce108c20fd (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
De verplichting, vermeld in artikel 9.2.8, §1, eerste lid en artikel 9.2.8/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in artikel 9.2.8, § 1, eerste lid en artikel 9.2.8/1, §1, eerste lid.
```

### flemish-energy-decree-2010 p-817b2f4ff9f0fcb02cfaf197 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
De gebruiker van een publiek gebouw met een bruikbare vloeroppervlakte van minstens 250 m2 hangt het voorblad van een geldig energieprestatiecertificaat niet-residentiële gebouwen op een plaats die voor het publiek zichtbaar is in het gebouw of de niet-residentiële gebouweenheid waarop het betrekking heeft.
Als de gebruiker van het publieke gebouw, vermeld in het eerste lid, niet tegelijkertijd ook de eigenaar, of de houder van een zakelijk recht de erfpachter of de opstalhouder ervan is, dan wordt door de eigenaar, of de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het publieke gebouw bestaat door respectievelijk de erfpachter of de opstalhouder, een kopie van het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de gebruiker bezorgd.
In afwijking van het eerste en tweede lid, kan de gebruiker, eigenaar of de houder van een zakelijk recht die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichting, vermeld in het eerste en tweede lid.
```

### flemish-energy-decree-2010 p-a91b17d295c00e22315f4461 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
De personeelsleden van het VEKA worden aangesteld om de nodige controles met betrekking tot de openbaredienstverplichtingen, vermeld in titel VI, hoofdstuk IV, afdeling I, en titel VII, hoofdstukken XVI en XVII, uit te voeren, alsook om de overtredingen van de bepalingen, vermeld in titel VI, hoofdstuk IV, afdeling I, en titel VII, hoofdstukken XVI en XVII, op te sporen. Zij kunnen zich daarbij laten bijstaan door organisaties en personen die zij daartoe hebben aangewezen op grond van hun deskundigheid.
Het VEKA kan op elk moment bij de elektriciteitsdistributienetbeheerder of bij de beheerder van het plaatselijk vervoernet van elektriciteit alle inlichtingen en gegevens, inclusief individuele premiedossiers, opvragen die nodig zijn voor de uitvoering van de controle. De elektriciteitsdistributienetbeheerders bezorgen het VEKA op eenvoudig verzoek alle gevraagde informatie.
Met een schriftelijke en voorafgaande toestemming van de bewoner van een woning, wooneenheid of woongebouw of, in voorkomend geval, van de gebruiker van een ander gebouw dan een woning, wooneenheid of woongebouw kunnen de personeelsleden van het VEKA ter plaatse nagaan of aan de voorwaarden tot het verkrijgen van een premie, kortingbon of energiescan is voldaan.
Personeelsleden van het VEKA kunnen andere hen ter beschikking staande officiële documenten en gegevensbronnen, zoals de energieprestatiedatabank en de energieprestatiecertificaten zelf, consulteren om na te gaan of vermeldingen in premie-aanvraagdossiers correct zijn.
Als het VEKA vaststelt dat voor een elektriciteitsdistributienetbeheerder de op grond van artikel 6.4.1/12 uitgekeerde bedragen hoger zijn dan hetgeen nodig is ter dekking van de kosten voor de uitvoering van die openbaredienstverplichtingen, dan worden de eventueel onterecht uitgekeerde vergoedingen teruggevorderd.
Het VEKA houdt tot tien jaar na afloop van de verplichting, vermeld in deze afdeling, alle gegevens bij die noodzakelijk zijn om vast te stellen of de verleende vergoeding verenigbaar is met het besluit 2012/21/EU verenigbaar is en houdt die gegevens ter beschikking van de Europese Commissie.
```

### flemish-energy-decree-2010 p-c3d6289294de78d0e6eb6f2d (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-d10739ff268779d4b7556cf5 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
```

### flemish-energy-decree-2009 p-151898f73f0baf29dd0fcc02 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
78° leverancier : elke natuurlijke persoon of rechtspersoon die aan afnemers elektriciteit of aardgas verkoopt behoudens indien de verkoop plaatsvindt via een directe lijn, een directe leiding of privédistributienet;
78°/1 leveringscontract met een vaste looptijd en een vaste prijs: een contract voor de levering van elektriciteit of aardgas tussen een leverancier en een afnemer dat garandeert dat de contractuele voorwaarden, inclusief de prijs, voor de duur van het contract ongewijzigd blijven, maar dat voor een vaste prijs een piek- en dalprijsvariatie kan bevatten, en waarbij veranderingen in de uiteindelijke factuur uitsluitend het gevolg kunnen zijn van elementen die niet door de leveranciers worden bepaald, zoals belastingen, heffingen en openbaredienstverplichtingen;
79° lokale adviescommissie : commissie als vermeld in artikel 7 van het decreet van 20 december 1996 tot regeling van het recht op minimumlevering van elektriciteit, gas en water;
79° /0 lokale congestie: een situatie waarin een element van het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het koppelpunt met het plaatselijk vervoernet van elektriciteit of het transmissienet niet alle fysieke stromen kan opvangen zonder de operationele veiligheid in gevaar te brengen;
79° /1 lopende projecten : projecten met startdatum tot en met de eerstvolgende hieronder genoemde van toepassing zijnde datum :
a) 31 juli;
b) ...;
80° m3(n) : de hoeveelheid gas die, bij een temperatuur van nul graden Celsius en onder absolute druk van 1,01325 bar, een volume van één kubieke meter inneemt;
80° /1 marktdeelnemer: een natuurlijke persoon of rechtspersoon die elektriciteit aankoopt, verkoopt of produceert, flexibiliteits- of aggregatiediensten verleent of energieopslagdiensten exploiteert, met inbegrip van het plaatsen van handelsorders op een of meer elektriciteitsmarkten of op de markt voor lokale congestie, inclusief op balanceringsmarkten;
81° marktpartij : producent, aardgasinvoerder, distributienetbeheerder, beheerder van het plaatselijk vervoernet van elektriciteit, transmissienetbeheerder, de beheerder van het vervoernet, werkmaatschappij, aanbieder van energiediensten, leverancier, tussenpersoon, intermediair bij de aankoop van energie, energiegemeenschap van burgers, hernieuwbare-energiegemeenschap, bevrachter, dienstverleners van flexibiliteit, aanvrager van flexibiliteit, aggregatoren of evenwichtsverantwoordelijke;
82° marktintroductieproject : project voor het installeren en monitoren van het gebruik van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën die nog niet ruim verspreid zijn in het Vlaamse Gewest, door een particulier, een niet-commerciële instelling, een publiekrechtelijke persoon of een onderneming, die niet de ontwikkelaar, fabrikant of distributeur ervan is;
82° /1 meetgegevens: gegevens die verkregen worden door of gebaseerd zijn op een telling of meting door middel van een meetinrichting;
83° melding : de verplichte melding van de handelingen aan het college van burgemeester en schepenen, vermeld in artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
84° met een onderneming geassocieerde ondernemingen : de ondernemingen, met uitsluiting van de gemeenten en de netbeheerders, waarin de onderneming een deelneming bezit en waarin ze een invloed van betekenis uitoefent op de oriëntatie van het beleid; behoudens tegenbewijs wordt een invloed van betekenis vermoed als de stemrechten die aan deze deelneming verbonden zijn één vijfde of meer vertegenwoordigen van het totaal aantal stemrechten van de aandeel-houders of vennoten van deze ondernemingen;
85° met een onderneming verbonden ondernemingen : de ondernemingen, met uitsluiting van de gemeenten en de netbeheerders :
a) waarover de onderneming een controlebevoegdheid, vermeld in het Wetboek van vennootschappen, uitoefent;
b) die een controlebevoegdheid, vermeld in het Wetboek van vennootschappen, over de onderneming uitoefenen;
c) waarmee de onderneming een consortium, vermeld in het Wetboek van vennootschappen, vormt;
d) die, bij weten van haar bestuursorgaan, onder de controle staan van de ondernemingen, vermeld in a), b) en c) ;
86° middelgrote onderneming : ondernemingen die cumulatief aan de volgende voorwaarden voldoen :
```

### flemish-energy-decree-2009 p-33f5f7bab4c49d41e140256f (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
a) minder dan 250 werknemers tewerkstellen;
b) een jaaromzet hebben van maximaal 50 miljoen euro of een jaarlijks balanstotaal van maximaal 43 miljoen euro;
c) beantwoorden aan het zelfstandigheidscriterium;
86° /1 middenspanning: een nominaal spanningsniveau van meer dan 1000 volt en lager dan 30 kilovolt;
87° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
88°...
89° net : distributienet, plaatselijk vervoernet van elektriciteit, transmissienet, met inbegrip van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, vervoersnet, gesloten distributienet of privédistributienet;
90° netbeheerder : een elektriciteitsdistributienetbeheerder, een aardgasdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit;
91° neteigenaar : eigenaar van een net;
91°/1 netgebruiker : een natuurlijke persoon of rechtspersoon die elektriciteit of aardgas injecteert op of afneemt van een distributienet;
91° /2 netto-afname: de afname op een toegangspunt verminderd met de injectie van een productie-installatie aangesloten op hetzelfde toegangspunt;
92° niet-commerciële instellingen : scholen, universiteiten, verzorgingsinstellingen en andere gemeenschapsdiensten, verenigingen van mede-eigenaars, kerkfabrieken, verenigingen zonder winstoogmerk en feitelijke verenigingen die een filantropisch, wetenschappelijk, technisch of pedagogisch doel nastreven op het gebied van energie, milieubescherming of bestrijding van sociale uitsluiting;
92°/0 niet-energetisch verbruik: het gebruik van een brandstof als grondstof in een industrieel proces of als smeermiddel, vet, bitumen of oplosmiddel, maar niet voor het produceren van energie als primair doel;
92° /1 niet-frequentiegerelateerde ondersteunende dienst: een dienst die wordt gebruikt door een transmissie- of distributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit voor spanningsregeling in stationaire toestand, snelle blindstroominjecties, inertie voor plaatselijke netstabiliteit, kortsluitstroom of inzetbaarheid in eilandbedrijf;
92° /1/0 niet-gereserveerde technische flexibiliteit: onmiddellijke, als alle commerciële middelen, tenzij de aankoop ervan economisch niet efficiënt is, zijn uitgeput, flexibiliteit op verzoek van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, waarbij de deelname verplicht is in het kader van de exploitatie van het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit onder onvoorziene uitzonderlijke netuitbatingsomstandigheden, al dan niet met een gereguleerde compensatie als vermeld in artikel 4.1.17/5, § 2, eerste lid;
92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:
a) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
b) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;
c) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
d) industriële gebouwen;
```

### flemish-energy-decree-2009 p-f172cd927ed50343734f4904 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
e) werkplaatsen;
f) ...;
g) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;
h) elektriciteitscabines;
92° /1/1 nieuwe groenestroominstallatie: een nieuw opgerichte installatie die volledig zelfstandig en onafhankelijk elektriciteit uit hernieuwbare energiebronnen opwekt, en waarbij de noodzakelijke onderdelen van de installatie nog niet eerder gebruikt zijn in een groenestroominstallatie;
92° /1/2 nieuwe productie-installatie: een nieuwe groenestroominstallatie of een nieuwe warmte-krachtinstallatie;
92° /2 nieuwe projecten : projecten met startdatum na de eerstvolgende hieronder genoemde van toepassing zijnde datum :
a) 31 juli;
b) ...;
92° /2/1 nieuwe warmtekracht-installatie: een nieuw opgerichte installatie die volledig zelfstandig en onafhankelijk in één proces thermische warmte en elektrische of mechanische energie opwekt, en waarbij de noodzakelijke onderdelen van de installatie nog niet eerder gebruikt zijn in een warmtekracht-installatie;
92° /3 noodgroep: generatoren die uitsluitend tot bedoeling hebben om kritische belasting te voeden bij netuitval, en die verder enkel netgekoppeld worden om te testen of om een aanzienlijk of systematisch onevenwicht in de Belgische regelzone op te vangen zoals onder de tertiaire reserve omschreven in het koninklijk besluit van 19 december 2002 houdende een technisch reglement voor het beheer van het transmissienet van elektriciteit en de toegang ertoe;
92°/3/1 noodkoopwoning: een woning die uitsluitend door één of meer noodkopers en hun inwonende gezinsleden, die met de noodkopers een gemeenschappelijke huishouding voeren, als hoofdverblijfplaats gebruikt wordt zoals blijkt uit de inschrijvingen in het bevolkingsregister en die gekenmerkt wordt door structurele problemen op het vlak van veiligheid, gezondheid en/of kwaliteit en waaraan belang- rijke werkzaamheden moeten worden uitgevoerd:
a) die gericht zijn op een verbetering van de energieprestaties, gecombineerd met structurele en bouwfysische ingrepen en die tot doel hebben om het goed te laten beantwoorden aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021; en
b) waarvan de financiering middels een marktconforme lening aanleiding zou geven tot afbetalingsproblemen voor de eigenaar(s)-bewoner(s), zoals blijkt uit een solvabiliteitsonderzoek door het openbaar centrum voor maatschappelijk welzijn;
92°/3/2 noodkoper: de natuurlijke persoon die aan de volgende twee voorwaarden voldoet:
a) de noodkoper is:
1) hetzij alleen of samen met andere noodkopers voor de geheelheid volle eigenaar van een noodkoopwoning;
2) hetzij voor 100 procent de vruchtgebruiker van de noodkoopwoning en minstens ook gedeeltelijk de naakte eigenaar van die noodkoopwoning;
b) de noodkoper gebruikt de noodkoopwoning als hoofdverblijfplaats zoals blijkt uit de inschrijvingen in het bevolkingsregister;
92°/3/3 noodleverancier: een marktpartij die wordt aangewezen om de elektriciteitslevering of aardgaslevering aan afnemers over te nemen van een leverancier die diens activiteiten heeft gestaakt;
```

### flemish-energy-decree-2009 p-8ab2659d91532284df06d9d4 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
92°/4 ...;
92° /5 onafhankelijke dienstverlener van flexibiliteit: een dienstverlener van flexibiliteit die niet is aangesloten bij de leverancier van de afnemer of die een afzonderlijke evenwichtsverantwoordelijke heeft die geen evenwichtsverantwoordelijke van de afnemer is;
93° ondernemingen : elke natuurlijke persoon die een zelfstandig beroep uitoefent, de vennootschappen met rechtspersoonlijkheid, de Europese economische samenwerkingsverbanden en de economische samenwerkingsverbanden die beschikken over een exploitatiezetel in het Vlaamse Gewest of die zich ertoe verbinden in het Vlaamse Gewest een exploitatiezetel te vestigen;
93° /1 onderneming in moeilijkheden: een onderneming die zich in één van de volgende situaties bevindt:
a) in het geval van een vennootschap met beperkte aansprakelijkheid: meer dan de helft van haar geplaatste aandelenkapitaal is verdwenen door de opgebouwde verliezen. Dit is het geval wanneer het in mindering brengen van de opgebouwde verliezen op de reserves en alle andere elementen die doorgaans worden beschouwd als een onderdeel van het eigen vermogen van de onderneming, een negatief cumulatief bedrag oplevert dat hoger is dan de helft van het geplaatste aandelenkapitaal;
b) in het geval van een onderneming waarin ten minste een aantal van de vennoten onbeperkt aansprakelijk zijn voor de schulden van de onderneming: meer dan de helft van het kapitaal van de onderneming zoals dat in de boeken van de onderneming is vermeld, is door de gecumuleerde verliezen verdwenen;
c) tegen de onderneming loopt een collectieve insolventieprocedure of de onderneming voldoet volgens het nationale recht aan de criteria om, op verzoek van haar schuldeisers, aan een collectieve insolventieprocedure te worden onderworpen;
d) wanneer de onderneming reddingssteun heeft ontvangen en de lening nog niet heeft terugbetaald of de garantie nog niet heeft beëindigd, dan wel herstructureringssteun heeft ontvangen en nog steeds in een herstructureringsplan zit;
e) in het geval van een onderneming die geen kmo is: wanneer de afgelopen twee jaar:
1) de verhouding tussen de schulden en het eigen vermogen van de onderneming meer dan 7,5 bedroeg; en
2) de op basis van de EBITDA bepaalde rentedekkingsgraad van de onderneming lager lag dan 1,0;
94° ondersteunende dienst: een dienst die nodig is voor de exploitatie van een transmissie- of distributienet, voor de elektriciteitsmarkt, met inbegrip van balanceringsdiensten en niet-frequentiegerelateerde ondersteunende diensten, maar uitgezonderd congestiebeheer;
94° /1 onderwijsinstelling: alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, leersteuncentra, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
95° onrendabele top : het productieafhankelijk gedeelte van de inkomsten dat nodig is om de netto contante waarde van een investering op nul te doen uitkomen en die berekend wordt aan de hand van een cashflowberekening;
96° openbaar bestuur: alle volgende organisaties en rechtspersonen:
a) de publieke organisaties;
b) de overheidsinstanties, in zoverre ze niet reeds vallen onder punt a);
97° openbaredienstverplichting : verplichting die betrekking heeft op de sociaaleconomische, ecologische of technische aspecten van de energievoorziening;
97°/0 overheidsinstantie:
a) de publieke organisaties, vermeld in punt 104°/1, a), b), c), d), e), f), g), l) en m);
```

### flemish-energy-decree-2009 p-0488577c61ea1a0f542c1836 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
56° /0 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
56° /1/0 gebouwenpas: het instrument, vermeld in artikel 2, 1°, van het decreet van 30 november 2018 betreffende de gebouwenpas;
56° /1/0/1 gemeenteweg: een openbare weg, vermeld in artikel 2, 6°, van het decreet van 3 mei 2019 houdende de gemeentewegen;
56°/1/1 geothermische energie : energie die in de vorm van warmte onder het vaste aardoppervlak is opgeslagen;
56° /1/2 gereserveerde technische flexibiliteit: de flexibiliteit op verzoek van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, waarbij de deelname verplicht is in het kader van de exploitatie van het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden, met een gereguleerde compensatie, vermeld in artikel 4.1.17/5, § 1, eerste lid;
56/1° gemeenschappelijk deel : elke eenheid van aangrenzende lokalen die door meerdere EPB-eenheden samen gebruikt wordt en die behoort tot het beschermd volume van het gebouw;
56°/2 gesloten distributienet : een net dat gebruikt wordt voor de distributie van elektriciteit of aardgas binnen een geografisch afgebakende industriële of commerciële locatie of een geografisch afgebakende locatie met gedeelde diensten, dat, behoudens incidenteel, geen huishoudelijke afnemers van elektriciteit of aardgas voorziet, en dat aan een van de volgende vereisten voldoet :
a) om specifieke technische eisen of veiligheidseisen voorziet het in een geïntegreerde exploitatie of een geïntegreerd productieproces van de verschillende gebruikers van het net;
b) het distribueert primair elektriciteit of aardgas aan de eigenaar of beheerder van het net, of de ondernemingen die daarmee verbonden of geassocieerd zijn.
56° /3 gezondheidsvoorziening: een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
57° gestrande kosten : de kosten die ondernemingen moeten dragen ten gevolge van verplichtingen die ze in het verleden zijn aangegaan, maar die ze niet langer kunnen nakomen door de liberalisering van de betrokken sector;
58° groene stroom : elektriciteit die geproduceerd is uit een hernieuwbare energiebron;
59° groene warmte : warmte die geproduceerd is uit een hernieuwbare energiebron;
60° groenestroomcertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode een hoeveelheid elektriciteit heeft opgewekt uit hernieuwbare energiebronnen;
61° groenewarmtecertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode 1 000 kWh warmte heeft opgewekt uit hernieuwbare energiebronnen;
62° grote onderneming : onderneming die niet ressorteert onder de categorie kleine of middelgrote onderneming;
63° haalbaarheidsstudie : studie die de economische, sociale of juridische haalbaarheid van een concreet project onderzoekt;
```

### flemish-energy-decree-2009 p-07e151715ad38b7d0955e0bc (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
64° heffingsjaar : het kalenderjaar waarvoor de heffing, vermeld in titel XIV, is verschuldigd;
65° hernieuwbare energiebronnen: hernieuwbare niet-fossiele energiebronnen, namelijk wind, zon, waaronder thermische zonne-energie en fotovoltaïsche energie, geothermie, de omgeving, de getijden, de golfslagen en andere energie uit de oceanen, waterkracht, biomassa, stortgas, gas van rioolzuiveringsinstallaties en biogas;
65° /1 hernieuwbare-energiegemeenschap: een rechtspersoon die voldoet aan de vereisten, vermeld in artikel 4.8.2;
66° hernieuwbare energietechnologieën : technologieën die gebruikmaken van hernieuwbare energiebronnen;
66° /0 hoofdmeter: analoge meter, elektronische meter of digitale meter die energiestromen minstens meet en weergeeft en als eerste meter op een toegangspunt is aangesloten;
66° /1 hoogspanning: een nominaal spanningsniveau van 30 kilovolt of hoger;
67° huishoudelijke afnemer : elke natuurlijke persoon aangesloten op een aardgasdistributienet of een elektriciteitsdistributienet op een spanning gelijk aan 1 000 volt of minder, die elektriciteit of aardgas afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn, behoudens in het geval dat het leveringscontract voor de levering van elektriciteit respectievelijk aardgas op het afnamepunt in kwestie werd gesloten door een onderneming, als vermeld in artikel I.4, 1°, van het Wetboek van Economisch Recht;
67° /1 huishoudelijke afnemer van thermische energie: elke natuurlijke persoon die thermische energie afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn;
67° /2 huishoudelijke netgebruiker : een huishoudelijke afnemer of een natuurlijke persoon die aangesloten is op een aardgasdistributienet of een elektriciteitsdistributienet op een spanning gelijk aan 1000 volt of minder, die elektriciteit opwekt, biogas produceert of aardgas wint om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn;
68° hulpkrediet : een krediet dat ter beschikking wordt gesteld van een huishoudelijke afnemer, zodra het op de budgetmeter voor elektriciteit of op de budgetmeter voor aardgas opgeladen bedrag opgebruikt is;
68°/1 hydrothermische energie : energie die in de vorm van warmte in het oppervlaktewater is opgeslagen;
68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
68° /2 ingrijpende wijziging: wijziging van een warmte-krachtinstallatie, waarvan de motor ouder is dan tien jaar en/of waarvan de turbine ouder is dan vijftien jaar, en waarbij minstens de motor of de turbine vervangen wordt door een nog niet gebruikte motor of turbine. Indien een warmte-krachtinstallatie uit meerdere motoren of turbines bestaat, dan moeten alle motoren en turbines ouder zijn dan respectievelijk tien of vijftien jaar en moeten alle motoren en turbines vervangen worden door een nog niet gebruikte motor of turbine;
69° injecteren : het inbrengen van elektriciteit of aardgas in een distributienet of het plaatselijk vervoernet van elektriciteit, vanuit een net of door een producent;
69° /1 injecteren van thermische energie: het inbrengen van thermische energie in een warmte- of koudenet vanuit een warmte- of koudenet of door een producent van thermische energie;
70° injectiepunt : punt waar elektriciteit of aardgas in het net wordt geïnjecteerd;
70° /1 injectiepunt van thermische energie: punt waar thermische energie in een warmte- of koudenet wordt geïnjecteerd;
70°/1/1 inspectieprotocol: het document dat de Vlaamse Regering bepaalt en dat de werkwijze vastlegt voor de opmaak van het energieprestatie-certificaat waarin minstens bepaald wordt hoe de inspectie ter plaatse wordt uitgevoerd, alsook hoe de energiedeskundige de gegevens op een uniforme manier verzamelt, meet en omzet bij het gebruik van de certificatiesoftware;
70° /2 intermediair bij de aankoop van energie: elke natuurlijke persoon of rechtspersoon, anders dan een leverancier, die rechtstreeks of onrechtstreeks betrokken is bij het analyseren van contracten, bij het uitvoeren van prijsvergelijkingen waarbij al dan niet van contract kan worden veranderd, bij het samenbrengen van leveranciers en eindafnemers, bij het organiseren van groepsaankopen, bij het toewijzen van energieleveringen aan leveranciers en/of bij het sluiten van energiecontracten voor eindafnemers;
71° internationale luchtvaartbunkers : de hoeveelheid energie die geleverd wordt aan vliegtuigen die op buitenlandse luchthavens vliegen;
```

### flemish-energy-decree-2009 p-8170d0b1b52659f492f9a480 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
72° internationale scheepvaartbunkers : de hoeveelheid energie die geleverd wordt aan schepen die op buitenlandse havens varen;
72/1° K-peilvolume : elke eenheid van aaneengesloten lokalen die in hetzelfde gebouw gelegen zijn, die het voorwerp zijn van werken van dezelfde aard en die moeten voldoen aan dezelfde K-peileis;
73° ...;
74° karakteristiek jaarlijks primair energieverbruik : het conventioneel bepaalde jaarlijkse energieverbruik van een gebouw, uitgedrukt in primaire energie-equivalenten;
74° /0 ketellichaam: het geheel van onderdelen van een stookolieketel die niet instaan voor de verbranding van de brandstof maar wel voor de overdracht van de verbrandingswarmte naar water;
74° /1 klantengroep: iedere groep van distributienetgebruikers die elektriciteit, aardgas of biogas injecteren en/of afnemen van het distributienet en die zich kenmerkt door het type netwerk waarop de netgebruiker is aangesloten, het type aansluiting waarover die netgebruiker beschikt, de automatische compensatie van afgenomen en geïnjecteerde elektriciteit, het jaarverbruik, het type meetinstallatie, het toegangsvermogen, het piekvermogen of door het feit of die netgebruiker al dan niet elektriciteit of biogas injecteert op het netwerk waarop die netgebruiker is aangesloten, door het feit of die netgebruiker aan energiedelen of de verkoop van energie binnen een appartementsgebouw of multifunctioneel gebouw als vermeld in artikel 7.2.1, §1, tweede lid, 1°, en 7.2.3, §2, eerste lid, doet, of door het feit of die netgebruiker een beschermde afnemer is, met dien verstande dat één netgebruiker volgens zijn toegangspunten tot verschillende klantengroepen kan behoren;
75° kleine onderneming : ondernemingen die cumulatief aan de volgende voorwaarden voldoen :
a) minder dan 50 werknemers tewerkstellen;
b) een jaaromzet hebben van maximaal 10 miljoen euro of een jaarlijks balanstotaal van maximaal 10 miljoen euro;
c) beantwoorden aan het zelfstandigheidscriterium;
75°/1 kolencentrale : elektriciteitsproductie-eenheid waar producten met de GN-codes 2701, 2702, 2703 of 2704, zoals bedoeld in de EG-verordening nr. 2031/2001 van de Europese Commissie van 6 augustus 2001 tot wijziging van bijlage I van EEG-Verordening nr. 2658/87 van de Raad met betrekking tot de tarief- en statistieknomenclatuur en het gemeenschappelijke douanetarief, als brandstof worden of werden gebruikt;
75/2° kostenoptimaal niveau: het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, waarbij:
a) de laagste kosten worden bepaald aan de hand van de energiegerelateerde investeringskosten, de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de betrokken gebouwencategorie, inkomsten van geproduceerde energie), waar van toepassing en verwijderingskosten, waar van toepassing;
b) de resterende geraamde economische levensduur van een gebouw, waarbij de energieprestatie-eisen voor het gebouw in zijn geheel worden vastgesteld, hetzij op de geraamde economische levensduur van een onderdeel van een gebouw, waarbij de energieprestatie-eisen voor afzonderlijke onderdelen van gebouwen worden vastgesteld;
en dat binnen het scala van prestatieniveaus ligt waar de berekende kosten-batenanalyse over de geraamde economische levensduur positief is;
75° /3 kredietgever: de natuurlijke persoon of rechtspersoon, vermeld in artikel I.9, 34°, van het Wetboek van Economisch Recht;
76° kwalitatieve warmte-krachtinstallatie: warmte-krachtinstallatie waarvan het productieproces voldoet aan de kwaliteitsvoorwaarden die opgelegd zijn overeenkomstig artikel 7.1.2, § 4;
77° kwalitatieve warmte-krachtkoppeling: warmte-krachtkoppeling die voldoet aan de kwaliteitsvereisten, opgelegd overeenkomstig artikel 7.1.2, § 4;
77° /1 laagspanning: een nominaal spanningsniveau van 1000 volt of lager;
77°/2 leersteuncentrum: een centrum als vermeld in artikel 5, 10°, van het decreet van 5 mei 2023 over leersteun;
```

### flemish-energy-decree-2010 p-a6ed129b25d42fd3032830cf (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965; excerpt; retrieve the complete passage with source.passages)

```text
b) over de nodige expertise en kritische capaciteit beschikken op technisch, juridisch, financieel en boekhoudkundig vlak;
c) kunnen werken volgens het derde investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de doelgroep;
d) de sociale begeleiding van de doelgroep kunnen garanderen;
34° energie-intensieve vestiging: een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon met een jaarlijks finaal energiegebruik van ten minste 0,1 PJ;
35° energieprestatiecertificaat bij de bouw : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een nieuw gebouw, uitgedrukt in een of meer numerieke indicatoren;
35° /1 ...;
35° /2 energieprestatiecertificaat kleine niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand kleine niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
35° /3 energieprestatiecertificaat gemeenschappelijke delen: het certificaat waarin het resultaat is vermeld van de berekening van de energie-efficiëntie van de gemeenschappelijke delen van een bestaand appartementsgebouw, uitgedrukt in één of meer numerieke indicatoren;
36° energieprestatiecertificaat niet-residentiële gebouwen: het certificaat waarin het resultaat is vermeld van de bepaling van de totale energie-efficiëntie van een bestaand niet-residentieel gebouw of een bestaande niet-residentiële eenheid, uitgedrukt in een of meer numerieke indicatoren;
37° energieprestatiecertificaat residentiële gebouwen : het certificaat waarin het resultaat is vermeld van de berekening van de totale energie-efficiëntie van een bestaand residentieel gebouw of een bestaande residentiële eenheid, uitgedrukt in één of meer numerieke indicatoren
38° energiescan: een doorlichting die, op basis van een bezoek ter plaatse, een eerste beeld geeft van de energiesituatie en het energiebesparingspotentieel op het vlak van gebouwschil, verwarming, sanitair warm water, verlichting, elektrische apparaten en gedrag, en waarbij tijdens het eerste bezoek de energiefactuur kan worden gescreend met het oog op optimalisatie op basis van onder meer een leveranciersvergelijking, premies voor energiebesparende investeringen kunnen worden toegelicht en op de plaatsen waar dat zinvol wordt geacht, spaarlampen, een spaardouchekop, radiatorfolie, buisisolatie, tochtstrips, een timer voor een waterboiler, een stroomverdeeldoos met schakelaar kunnen worden geplaatst en radiatoren kunnen worden ontlucht, of een daaropvolgende dienstverlening ofwel eenmalig een dienstverlening gericht op begeleiding op maat voor kwetsbare groepen ofwel dienstverlening gericht op begeleiding bij de uitvoering van energiebesparende investeringen. In tegenstelling tot het eerste type dienstverlening kan het tweede type dienstverlening wel meerdere malen uitgevoerd worden op voorwaarde dat hierbij telkens andere soorten investeringen beoogd worden;
39° energiezorgsysteem : een systeem dat
[... 2980 characters after]
```

### flemish-energy-decree-2010 p-fefdee3c1a89aaa44de7fa6c (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
```

### flemish-energy-decree-2010 p-13a618f326bae84e2b8c23e0 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
```

### flemish-energy-decree-2010 p-ca9e93dbb0185c209259ccfd (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 1. Het energieprestatiecertificaat niet-residentiële gebouwen wordt opgemaakt door een energiedeskundige type D en bevat minstens de volgende gegevens :
1° de datum van opmaak van het energieprestatiecertificaat niet-residentiële gebouwen;
2° de identificatie van de energiedeskundige;
3° de gebouwspecifieke gegevens, zoals het adres en de bestemming;
4° de uitdrukking van de energieprestatie van het gebouw aan de hand van het kengetal niet-residentieel met vermelding van referentiewaarden;
5° de unieke code;
6° de aanbevelingen voor de kosteneffectieve verbetering van de energieprestatie van het gebouw.
De minister bepaalt nadere regels voor de vorm en de inhoud van het energieprestatiecertificaat niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-f002a876d900b5412126e615 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 2. Het energieprestatiecertificaat niet-residentiële gebouwen heeft betrekking op één niet-residentiële gebouweenheid.
In afwijking van het eerste lid, kan er een energieprestatiecertificaat niet-residentiële gebouwen opgemaakt worden voor een residentiële gebouweenheid wanneer er zich op eenzelfde eigen site van de eigenaar of de houder van het zakelijk recht minstens een eenheid met niet-residentiële bestemming bevindt.
Elke niet-residentiële gebouweenheid wordt altijd beschouwd als geklimatiseerd.
```

### flemish-energy-decree-2010 p-3c636bd69313a48fb0b287d8 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 3. De energiedeskundige type D maakt het energieprestatiecertificaat niet-residentiële gebouwen op met de certificatiesoftware niet-residentieel. Voor energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen.
Om de nodige gegevens te verzamelen per type niet-residentieel gebouw en om die gegevens in te voeren in de certificatiesoftware niet-residentieel, volgt de energiedeskundige type D het inspectieprotocol niet-residentieel.
Als de berekening aantoont dat de gebouweenheid niet zal voldoen aan de eerstvolgende labeleis, vermeld in de artikelen 9.2.6/3 en 9.2.7/3 geeft de energiedeskundige aan de aanvrager van het energieprestatiecertificaat advies over hoe de aanvrager kan voldoen aan die labeleis. De minister kan nadere regels bepalen over de wijze waarop het advies verstrekt kan worden.
De minister bepaalt voor welk type van niet-residentiële gebouwen de certificatiesoftware niet-residentieel kan worden gebruikt.
De minister kan de wijze bepalen waarop de energiedeskundige type D in het kader van de opmaak het energieprestatiecertificaat niet-residentiële gebouwen aan de aanvrager van het energieprestatiecertificaat bezorgt, en kan hierbij bepalen dat delen of bijlagen bij het energieprestatiecertificaat niet-residentiële gebouwen door de energiedeskundige type D enkel op elektronische wijze aan die aanvrager ter beschikking wordt gesteld. De minister kan bepalen dat het projectdossier, zoals beschreven in het inspectieprotocol niet-residentieel, aan de aanvrager overhandigd wordt, en op welke wijze dat moet gebeuren.
De minister kan verschillende berekeningsmethoden bepalen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen. Die berekeningsmethoden zijn gebaseerd op een berekend verbruik en op een gemeten energieverbruik.
```

### flemish-energy-decree-2010 p-00fe90f3698c193dcca0fcde (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
67° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
```

### flemish-energy-decree-2010 p-529d425bbe28251596643a74 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
67° /1 naastgelegen parkeerterrein: een parkeerterrein bij een gebouw dat wordt gebruikt door de gebruikers van het gebouw en dat op de eigen site ligt;
68° nachtmeter : elektriciteitsmeter waarmee het verbruik wordt gemeten tijdens de stille uren, zoals vastgelegd door de netbeheerder;
68/1° Na-isoleren : het aanbrengen van isolatiemateriaal aan de buitenzijde van, de binnenzijde van of tussen de bestaande scheidingsconstructie die het beschermd volume omhult;
68/2° natuurlijk bos: bos dat van nature is ontstaan en zich langs natuurlijke weg heeft ontwikkeld;
69° nettoafname : de afgenomen brutohoeveelheid elektriciteit, verminderd met de geïnjecteerde hoeveelheid elektriciteit op hetzelfde aansluitingspunt;
70° netto-elektriciteitsproductie :
a) voor de toepassing van titel VI, de geproduceerde elektriciteit, verminderd met de gemeten elektriciteitsafname of de equivalente elektriciteitsafname van de utiliteitsvoorzieningen die horen bij de productie-installatie. Als die utiliteitsvoorzieningen andere energiebronnen dan elektriciteit, mechanische energie of thermische energie gebruiken, wordt de equivalente elektriciteitsafname berekend als de elektriciteit die in een referentie-installatie met dezelfde hoeveelheid energie kan worden opgewekt. Voorzieningen die nodig zijn om de brandstof voor de productie-installatie te produceren, uitgaande van dierlijke mest, afvalwater of organisch-biologische afvalstoffen, worden niet als utiliteitsvoorzieningen beschouwd op voorwaarde dat wordt aangetoond dat het energieverbruik van die voorzieningen ook noodzakelijk is als ze niet zouden worden aangewend voor energierecuperatie;
b) voor de toepassing van titel X, de brutogeproduceerde elektriciteit, verminderd met de elektriciteitsafname van de utiliteitsvoorzieningen die bij de productie-installatie horen;
70° /1 niet-energiezuinige woning of appartement: een woning of collectief woongebouw met een energielabel E of F dat in het Vlaamse Gewest ligt en een appartement met een energielabel E of F dat in het Vlaamse Gewest ligt, en waarbij dat energielabel blijkt uit een energieprestatiecertificaat dat niet ouder is dan 2019;
71° niet-huishoudelijke eindafnemer : elke eindafnemer die niet voldoet aan de definitie van huishoudelijke eindafnemer;
72° ...;
72° /0/1 niet-residentiële eenheid: een gebouweenheid met niet-residentiële hoofdbestemming, met uitzondering van :
a) eenheden in tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;
b) eenheden die worden gebruikt voor erediensten en religieuze activiteiten;
c) werkplaatsen;
d) industriële gebouweenheden;
e) eenheden van een landbouwgebouw die niet voor bewoning bestemd zijn;
f) elektriciteitscabines;
72° /1 ...;
72° /1/1 ...;
```

### flemish-energy-decree-2010 p-0b569ef6c80341f0b276a9de (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
72° /1/1/1 no-regret maatregelen: "maatregelen met een terugverdientijd van minder dan drie jaar;
72°/1/2 nuttige groene warmte : groene warmte die voor ruimteverwarming of -koeling, sanitair warm water of als proceswarmte wordt aangewend, en die wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
72°/2 nuttige-groenewarmte-installatie : een installatie, gelegen in het Vlaamse Gewest die nuttige groene warmte opwekt en waarbij het geheel of een gedeelte van de in de installatie opgewekte warmte niet wordt gebruikt in een kwalitatieve warmtekrachtkoppelingsinstallatie of waarbij het geheel of een gedeelte van de in de installatie gebruikte warmte niet afkomstig is van een kwalitatieve warmtekrachtkoppelingsinstallatie;
73° nuttige warmte : warmte die in een warmtekrachtinstallatie wordt geproduceerd om aan een economisch aantoonbare vraag te voldoen;
73°/0 omgevingsenergie: van nature voorkomende thermische energie en geaccumuleerde energie in het milieu met afgebakende grenzen, die in de omgevingslucht, met uitzondering van afvoerlucht, of in oppervlakte- of rioolwater kan worden opgeslagen;
73/1° omgevingsvergunning voor stedenbouwkundige handelingen : de omgevingsvergunning voor stedenbouwkundige handelingen als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening en artikel 2, eerste lid, 7°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
73° /2 Omgevingsvergunningenbesluit: het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
74° onafhankelijke bestuurder : elke bestuurder die een natuurlijke persoon of een eenpersoonsvennootschap met een natuurlijke persoon als aandeelhouder is en die :
a) geen goederen of diensten levert aan en geen significant vermogensbelang heeft in een vennootschap of vereniging die goederen of diensten levert aan de netbeheerder, zijn werkmaatschappij of aan met de netbeheerder verbonden of geassocieerde ondernemingen;
b) geen lid is van het orgaan dat belast is met de dagelijkse leiding van de netbeheerder en die geen familiebanden tot en met de derde graad heeft met een lid van dat orgaan;
c) geen enkele functie of activiteit uitoefent, al dan niet bezoldigd, voor een producent, een invoerder van buitenlands aardgas, een houder van een leveringsvergunning, een tussenpersoon, een aanbieder van energiediensten, een ESCO, een aggregator of een dominerende aandeelhouder, en die zo'n functie of activiteit niet heeft uitgeoefend tijdens de twaalf maanden voor zijn benoeming als bestuurder van de netbeheerder;
d) geen enkele andere, directe of indirecte, relatie onderhoudt met een van de personen, vermeld in punt c), of met daarmee verbonden of geassocieerde ondernemingen die, volgens de Vlaamse Nutsregulator, zijn oordeel kunnen beïnvloeden;
75° onderste verbrandingswaarde : de hoeveelheid warmte die vrijkomt bij de volledige verbranding van een brandstof, zonder condensatie van de waterdamp in de verbrandingsgassen;
76° onderwijsinstelling : alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
77° ...;
77°/0 oorsprongsgebied: het geografisch omschreven gebied waar de grondstof voor bosbiomassa vandaan komt, waarvan betrouwbare en onafhankelijke informatie beschikbaar is en waar de omstandigheden voldoende homogeen zijn om het risico inzake de duurzaamheids- en rechtmatigheidskenmerken van de bosbiomassa te beoordelen;
77/1° Oplaadpunt voor hoog vermogen: een oplaadpunt met een vermogen boven 22 kW waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig; oplaadpunten voor hoog vermogen met wisselstroom (AC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het type 2, zoals nader omschreven in norm EN62196-2; oplaadpunten voor hoog vermogen met gelijkstroom (DC) voor elektrische voertuigen dienen vanwege de interoperabiliteit ten minste te zijn uitgerust met connectoren van het gecombineerde AC/DC laadsysteem van het type "Combo 2", zoals nader omschreven in norm EN62196-3;
77/2° oplaadpunt voor normaal vermogen: een oplaadpunt met een vermogen van hoogstens 22 kW, waarmee elektriciteit kan worden overgebracht op een elektrisch voertuig, met uitzondering van voorzieningen met een vermogen van hoogstens 3,7 kW, die in particuliere huishoudens zijn geïnstalleerd of waarvan de voornaamste doelstelling er niet in bestaat elektrische voertuigen op te laden, die niet publiek toegankelijk zijn en die uitgerust zijn met contactdozen of voertuigconnectoren van het type 2, zoals nader omschreven in norm EN62196-2;
78° organisch-biologische stoffen of afvalstoffen : organische stoffen van biologische oorsprong of afvalstoffen van biologische oorsprong, meer bepaald stoffen die via natuurlijke biologische processen in een korte tijdspanne kunnen worden omgezet in elementaire chemische bouwstenen;
78° /1 parkeergebouw: een bouwwerk dat een voor mensen toegankelijk overdekt geheel vormt en dat commercieel wordt uitgebaat om auto's te laten parkeren;
```

### flemish-energy-decree-2010 p-44bdbc86c199ac6dd5693ae1 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
27° energieaudit onderneming: een systematische procedure met de volgende doelstellingen:
a) toereikende informatie verzamelen over het huidige energiegebruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie, of van private of publieke diensten,
b) mogelijkheden voor kosteneffectieve energiebesparing signaleren en kwantificeren
c) verslag uitbrengen van de resultaten;
27° /1 energiebalans onderneming: een systematische procedure met als doel alle energiestromen in een bepaald jaar in een bepaald gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten te inventariseren, en een overzicht van het energiegebruiksprofiel te geven;
28° energieconsulentenproject : een samenhangend geheel van activiteiten voor een specifieke doelgroep die gericht zijn op de bevordering van rationeel energiegebruik en -beheer via het voeren van campagnes en acties of informatieverzameling en -verstrekking inzake rationeel energiegebruik of de organisatie van vorming over rationeel energiegebruik;
29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;
30°...;
31° ...;
32° energiedeskundige type D : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor niet-residentiële gebouwen opmaakt;
32° /1 energie-efficiënte stadsverwarming of -koeling: de leidingen van een stadsverwarmings- en stadskoelingssysteem die een van de volgende energiebronnen of technologieën gebruikt:
a) ten minste 50% warmte uit hernieuwbare energiebronnen als vermeld in artikel 7.4.1, § 7, vierde lid;
b) ten minste 50% restwarmte, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, tweede lid, 1°, a), 2°, a), en 3° ;
c) ten minste 50% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a) of b);
d) ten minste 75% warmte uit kwalitatieve warmte-krachtkoppeling, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, vijfde lid;
e) ten minste 75% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a), b) of d);
33° energiegebruik : het elektriciteitsgebruik en het energetische gebruik van energiedragers en niet het non-energetische gebruik van energiedragers in de vorm van als grondstof ingezette energiedragers;
33° /0 energiegemeenschap: een energiegemeenschap van burgers of een hernieuwbare-energiegemeenschap;
33/1 energiehuis: lokale entiteit, zoals vermeld in titel VIII van het Energiedecreet van 8 mei 2009, en instantie die op het niveau van één of meerdere gemeenten hetzij als kredietbemiddelaar, hetzij als kredietgever diensten gericht op energiebesparende investeringen en investeringen voor de woningkwaliteit aanbiedt aan de klant, en die in hoedanigheid van kredietgever en kredietbemiddelaar aan de volgende voorwaarden voldoet:
a) over rechtspersoonlijkheid beschikken;
```

### flemish-energy-decree-2010 p-e487a1c26dd98bcd437093f4 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
Als de eigenaar over een energieprestatiecertificaat niet-residentiële gebouwen beschikt, conform artikel 9.2.6, paragraaf 2, tweede lid, gelden voor de gebouwen en gebouweenheden de verplichtingen als vermeld in artikel 9.2.6/3.
```

### flemish-energy-decree-2010 p-8cff50bdb412c4ab927f21eb (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 1. In afwijking van artikel 9.2.6 tot en met 9.2.6/1 kan voor kleine niet-residentiële eenheden een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden.
§ 1/1. Het energieprestatiecertificaat kleine niet-residentiële gebouwen wordt opgemaakt door een energiedeskundige type A en bevat minstens de volgende gegevens:
1° de datum van opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen;
2° de identificatie van de energiedeskundige;
3° de gebouwspecifieke gegevens, zoals het adres en de bestemming;
4° de uitdrukking van de energieprestatie van het gebouw aan de hand van een of meer kengetallen niet-residentieel met vermelding van referentiewaarden;
5° een of meer unieke codes;
6° de aanbevelingen voor de kosteneffectieve verbetering van de energieprestatie van het gebouw.
De minister bepaalt nadere regels voor de vorm en de inhoud van het energieprestatiecertificaat kleine niet-residentiële gebouwen.
De minister kan verschillende berekeningsmethoden bepalen voor de opmaak van het energieprestatiecertificaat voor kleine niet-residentiële gebouwen. Die berekeningsmethoden kunnen gebaseerd zijn op een berekend verbruik of op een gemeten verbruik.
```

### flemish-energy-decree-2010 p-d5bc6ad3123fe3a756ad22d2 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 2. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft betrekking op één kleine niet-residentiële eenheid.
In afwijking van het eerste lid, kan er een energieprestatiecertificaat kleine niet-residentiële gebouwen opgemaakt worden voor een residentiële gebouweenheid wanneer er zich op eenzelfde eigen site van de eigenaar of de houder van het zakelijk recht minstens een eenheid met niet-residentiële bestemming bevindt.
Elke kleine niet-residentiële eenheid wordt altijd beschouwd als geklimatiseerd.
```

### flemish-energy-decree-2010 p-974cd1eed331f1ce55f05175 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 4. Het energieprestatiecertificaat niet-residentiële gebouwen heeft een geldigheidsduur van vijf jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat niet-residentiële gebouwen komt te vervallen.
```

### flemish-energy-decree-2010 p-efafa341c8d85e5db9aa8242 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 5. Het energieprestatiecertificaat niet-residentiële gebouwen kan alleen opgemaakt worden op verzoek van de eigenaar of de houder van een zakelijk recht en hun opdrachthouder, lasthebber of gevolmachtigde.
```

### flemish-energy-decree-2010 p-984e6a627fe6078fd2c7cdb9 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 3. De energiedeskundige type A maakt het energieprestatiecertificaat kleine niet-residentiële gebouwen op met de certificatiesoftware residentieel. Voor energiedeskundigen die niet kunnen beschikken over een elektronische identiteitskaart of een federaal token, kan de minister een alternatieve procedure vaststellen. Om de nodige gegevens te verzamelen per type klein niet- residentieel gebouw en per type kleine niet-residentiële eenheid en om die gegevens in te voeren in de certificatiesoftware residentieel, volgt de energiedeskundige type A het inspectieprotocol residentieel. Als voor een gebouw een geldig energieprestatiecertificaat gemeenschappelijke delen beschikbaar is, maakt de energiedeskundige type A verplicht gebruik van de gegevens uit dat certificaat voor de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen.
De minister bepaalt voor welk type van kleine niet-residentiële gebouwen en type van kleine niet-residentiële eenheden de certificatiesoftware residentieel kan worden gebruikt.
De minister kan de wijze bepalen waarop de energiedeskundige type A in het kader van de opmaak het energieprestatiecertificaat kleine niet-residentiële gebouwen aan de aanvrager van het energieprestatiecertificaat bezorgt, en kan hierbij bepalen dat delen of bijlagen bij het energieprestatiecertificaat kleine niet-residentiële gebouwen door de energiedeskundige type A enkel op elektronische wijze aan die aanvrager ter beschikking wordt gesteld.
```

### flemish-energy-decree-2010 p-6df54e1ef4e62e035f3994f9 (cited by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 4. Het energieprestatiecertificaat kleine niet-residentiële gebouwen heeft een geldigheidsduur van tien jaar. Die periode vangt aan op de datum van de opmaak van het energieprestatiecertificaat kleine niet-residentiële gebouwen. Indien gedurende de geldigheidsduur van een energieprestatiecertificaat kleine niet-residentiële gebouwen voor hetzelfde gebouw of dezelfde gebouweenheid echter een nieuw energieprestatiecertificaat wordt opgemaakt, of indien het gebouw of die gebouweenheid van functie verandert, dan heeft dit als gevolg dat de resterende geldigheidsduur van het bestaande energieprestatiecertificaat kleine niet-residentiële gebouwen komt te vervallen.
```

### flemish-energy-decree-2010 p-3f13b4b8c5dfe2314ce6ddf2 (context by lk-d8333f01-10dd-4800-859e-9ecf77fd8965)

```text
§ 5. Het energieprestatiecertificaat kleine niet-residentiële gebouwen kan alleen opgemaakt worden op verzoek van de eigenaar of de houder van een zakelijk recht en hun opdrachthouder, lasthebber of gevolmachtigde.
```

