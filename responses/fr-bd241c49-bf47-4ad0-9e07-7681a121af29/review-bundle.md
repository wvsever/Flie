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
  "seconds": 10.3,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.1,
  "detail": "run by the remote factory executor at 6e7eb119c4a9a06009b28eb0cc5fe7e505185c35"
 }
]
```

## lk-45e3b5d9-db66-4fba-8950-92ca394f8299

- inputSha256: `1ed36e79484132fb2e9075cf979993498a12831cb2f84e9f7c9d2a5281eeab86`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-dd548b7f4e9e67fabc22086b (context), flemish-vlarem-ii-1995/p-76b9ca247a2b39a0f7d2e1a3 (cited), flemish-vlarem-ii-1995/p-2caa81e28b60f75ad2e528ad (cited), flemish-vlarem-ii-1995/p-27cbe38b26c94a6b48b436d4 (cited), flemish-vlarem-ii-1995/p-e58056b7286e2a3a785795fe (cited), flemish-vlarem-ii-1995/p-38d0ed5c817b306df9cbf997 (context), flemish-vlarem-ii-1995/p-1c7e271f764e626da1757b8b (context), flemish-vlarem-ii-1995/p-4c4f21627c46eacc47da6b28 (cited), flemish-vlarem-ii-1995/p-1c168efe819523938ba2b3a0 (cited), flemish-vlarem-ii-1995/p-8de4c898266316b00a8a4a4b (cited), flemish-vlarem-ii-1995/p-477abe92d5c5e8c01d510586 (cited), flemish-vlarem-ii-1995/p-3db6330df5d8a3ab65656449 (cited), flemish-vlarem-ii-1995/p-f49ea190a66ab053235f03ab (context)

```json
{"schemaVersion":"1.1.0","id":"lk-45e3b5d9-db66-4fba-8950-92ca394f8299","kind":"exception","title":"VLAREM II arts. 5.6.1.2.11 §§ 1-3 and 5.17.4.2.11 §§ 1-4 (underground tanks, versions from 1 January 2025): tanks for flammable liquids and for dangerous liquids of groups 1 and 2 permitted on 1 January 1993 (or with a renewal pending then), in use on 1 September 1991 without classification under the ARAB, or notified before 1 July 1993 are existing tanks (group 3 tanks: permitted on 1 May 1999 or with a renewal pending then), and remain so on permit renewal (also gas-oil or fuel-oil tanks of rubric 17.3.2.1.1, 1°, a) first filled before 1 August 1995); the distance and prohibition rules and the construction and installation rules for tanks, pipes and filling point do not apply to them, but their first general inspection was due by dates between 1997 and 2003 and periodic inspections follow afterwards","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-76b9ca247a2b39a0f7d2e1a3","versionStart":"2025-01-01","quote":"ART. 5.6.1.2.11. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2caa81e28b60f75ad2e528ad","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.\nDeze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-27cbe38b26c94a6b48b436d4","versionStart":"2025-01-01","quote":"§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse.\nproduct | klasse | ligging t.o.v. waterwingebieden of beschermingszones\n| | binnen | buiten\nBrandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999\nBrandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000\nIn afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e58056b7286e2a3a785795fe","versionStart":"2025-01-01","quote":"Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-4c4f21627c46eacc47da6b28","versionStart":"2025-01-01","quote":"ART. 5.17.4.2.11. (vanaf 2025-01-01)"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:\n1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;\n2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;\n3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.\nDeze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1c168efe819523938ba2b3a0","versionStart":"2025-01-01","quote":"In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld."},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-477abe92d5c5e8c01d510586","versionStart":"2025-01-01","quote":"§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders."},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:\nproduct | klasse | ligging t.o.v. waterwingebieden of beschermingszones\n| | Binnen | buiten\nGevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999\nGevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999\nGevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000\nGevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003"},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3db6330df5d8a3ab65656449","versionStart":"2025-01-01","quote":"In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002."},{"id":"e12","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8de4c898266316b00a8a4a4b","versionStart":"2025-01-01","quote":"§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.\nDeze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit."}],"actor":{"text":"Operator of an underground tank for flammable or dangerous liquids that qualifies as an existing tank.","evidenceIds":["e2","e7"]},"action":{"text":"Is not bound by the distance and prohibition rules or the construction and installation rules of the subsection for the tank, its pipes and filling point, but remains subject to the general and periodic inspections.","evidenceIds":["e3","e9","e4","e5"]},"conditions":[{"text":"For flammable liquids and dangerous liquids of groups 1 and 2, existing tanks are those permitted on 1 January 1993 or with a permit renewal pending on that date, those already in use on 1 September 1991 that were not classified under title I of the ARAB, and those notified before 1 July 1993 under title I of VLAREM; they keep that status on permit renewal.","evidenceIds":["e2","e7"]},{"text":"For dangerous liquids of group 3, existing tanks are those whose operation was permitted on 1 May 1999 or whose permit renewal was pending on that date; they keep that status on permit renewal.","evidenceIds":["e12"]},{"text":"For dangerous liquids, gas-oil or fuel-oil tanks under rubric 17.3.2.1.1, 1°, a), first filled before 1 August 1995 are also existing tanks.","evidenceIds":["e8"]}],"timing":[{"text":"First general inspection by 1 August 1997 to 1 August 2000 for flammable liquids and by 1 August 1997 to 1 January 2003 for dangerous liquids, depending on class and location; for heating gas-oil or fuel-oil tanks of rubric 17.3.2.1.1, 1°, before 1 August 2002; afterwards periodic inspections under arts. 5.6.1.2.8-5.6.1.2.9 or 5.17.4.2.8-5.17.4.2.9.","evidenceIds":["e4","e5","e10","e11"]},{"text":"Article versions from 1 January 2025.","evidenceIds":["e1","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); arts. 5.6.1.2.11 and 5.17.4.2.11 are shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 5.6 covers classified storage of flammable liquids (rubric 6.4) and section 5.17.4 classified stores of dangerous liquids (rubric 17, groups 1-3 defined in art. 1.1.2); which regime applies to a given depot tank depends on its classification and CLP labelling (see lk-0790c314-d81f-4c19-b221-5fb807f4d6c4) and was not verified; the environmental permit may set other or additional conditions.","Context read but not quoted: art. 5.6.1.2.11 §§ 4 and 6 and art. 5.17.4.2.11 §§ 5 and 7 (existing tanks equipped with overfill, leak detection and cathodic protection by dates in 1998-2005; a replacement tank must meet all rules except the separation distances). For a renovation or replacement job, the replacement rule matters most: the new tank loses the existing-tank exemption.","'ARAB' is the Algemeen Reglement voor de Arbeidsbescherming. All first-inspection dates lie in the past; whether a given tank qualifies as existing depends on permit history Flie cannot verify.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-4685d3e2-6614-409c-b846-b42079a864c8

- inputSha256: `141a19f3c154d619c5faf4b1e24acbdd99120a1f1639f36db520640e46028d67`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-3f691722ff6d3e4d0f7793f9 (context), flemish-vlarem-ii-1995/p-7fddc94ac28e98cde4e68c4b (cited), flemish-vlarem-ii-1995/p-f19c3bab77373071b816d016 (cited), flemish-vlarem-ii-1995/p-78df56ae8cbab3ad7810676c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4685d3e2-6614-409c-b846-b42079a864c8","kind":"definition","title":"VLAREM II art. 5.2.4.1.7 § 1 (landfills for inert waste, category 3, version from 8 April 2024): a category 3 landfill may receive inert waste meeting the § 4 criteria, including waste from construction, demolition, repair and maintenance of buildings, roads, structures and engineering works (except asbestos-containing waste, asphalt, wood, plastics and other synthetics used in construction) and excavated material in its natural state from Tertiary or Quaternary deposits (sand, clay, loam, marl, gravel)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7fddc94ac28e98cde4e68c4b","versionStart":"2024-04-08","quote":"ART. 5.2.4.1.7. (vanaf 2024-04-08)\nCriteria voor stortplaatsen voor inerte afvalstoffen"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1 kunnen op een categorie 3 stortplaats als vermeld in subrubriek 2.3.6, a) van de indelingslijst, inerte afvalstoffen, zoals gedefinieerd in artikel 1.1.2 « Definities afvalstoffenverwerking », die voldoen aan de in § 4 vermelde criteria, worden gestort."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"1° afvalstoffen, afkomstig van de bouw, de afbraak, de herstelling en het onderhoud van gebouwen, wegen, constructies en kunstwerken met uitzondering van asbesthoudende afvalstoffen, asfalt, hout, plastiek en andere kunststoffen aangewend in de bouwsector;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f19c3bab77373071b816d016","versionStart":"2024-04-08","quote":"2° afvalstoffen, afkomstig van het uitgraven van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiair of kwartair tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen);"}],"actor":{"text":"Operator of a category 3 (inert waste) landfill and, indirectly, a construction company delivering waste to it.","evidenceIds":["e1","e2"]},"action":{"text":"Inert waste as defined in art. 1.1.2 that meets the § 4 criteria may be landfilled on a category 3 landfill.","evidenceIds":["e2"]},"conditions":[{"text":"Construction and demolition waste from buildings, roads, structures and engineering works is listed.","evidenceIds":["e3"]},{"text":"Excavated materials in their natural state are listed only if they come from Tertiary or Quaternary geological deposits (sand, clay, loam, marl and gravel deposits).","evidenceIds":["e4"]}],"exceptions":[{"text":"Asbestos-containing waste, asphalt, wood, plastics and other synthetics used in the construction sector are excluded from the construction-waste entry.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.2.4.1.7 is shown in its version 'vanaf 2024-04-08'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Paragraph 2 (p-78df56ae8cbab3ad7810676c, read as context) further limits acceptance to the waste expressly allowed in the landfill's environmental permit; the § 4 leaching and organic limits were not restated here.","Duty of the landfill operator; a waste producer's own obligations (VLAREMA, soil-movement rules) are outside this passage.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0

- inputSha256: `997f71cd683ebaae3c365d49828b58304f0605800dc3360e1dac70d0dd595e40`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-5c55f993247e4c3872de6dee (context), flemish-vlarem-ii-1995/p-ba0b0de9b2f5ff9755e3678c (cited), flemish-vlarem-ii-1995/p-1feb00f985dafda0c2b9a34d (cited), flemish-vlarem-ii-1995/p-319024e51a70d8bfa3b292e9 (context), flemish-vlarem-ii-1995/p-70c0024b3babbd976ae52dc5 (context), flemish-vlarem-ii-1995/p-7994c675b60f28b2be8bcd8a (cited), flemish-vlarem-ii-1995/p-880f808d7ad283d5f0e9d0ad (context)

```json
{"schemaVersion":"1.1.0","id":"lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0","kind":"obligation","title":"VLAREM II chapter 6.12 (arts. 6.12.1, 6.12.2 and 6.12.8): for all outdoor building, demolition and infrastructure works carried out by a contractor, the executor of the works takes the necessary measures to keep dust emissions as low as possible; the duties of arts. 6.12.2 to 6.12.7 apply from 1 January 2017","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-ba0b0de9b2f5ff9755e3678c","versionStart":"2016-09-05","quote":"Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-1feb00f985dafda0c2b9a34d","versionStart":"2016-09-05","quote":"De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7994c675b60f28b2be8bcd8a","versionStart":"2016-09-05","quote":"De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7."}],"actor":{"text":"The executor of the works (uitvoerder van de werken).","evidenceIds":["e2"]},"action":{"text":"Take the necessary measures to keep dust emissions during building, demolition and infrastructure works as low as possible.","evidenceIds":["e2"]},"conditions":[{"text":"Outdoor building, demolition or infrastructure works carried out by a contractor.","evidenceIds":["e1"]}],"timing":[{"text":"The duties of arts. 6.12.2 to 6.12.7 apply to the executor from 1 January 2017.","evidenceIds":["e3"]}],"limitations":["Chapter 6.12 sits in part 6 (conditions for non-classified installations); the source's heading records its insertion by the Flemish government decree of 18 March 2016 with effect from 5 September 2016. Who the 'uitvoerder van de werken' is when a main contractor subcontracts was not researched.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344

- inputSha256: `a6c7047220f47c70f43454e2ce4e41de0f8d46abd145bc19718550e35b168bc7`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-28bbdbf39532d9e4451d2714 (context), flemish-vlarem-ii-1995/p-c2725fe15e6d8116eaf96dcb (cited), flemish-vlarem-ii-1995/p-4c038979db98f02370a19dbc (context), flemish-vlarem-ii-1995/p-03e73f6c3f5f174fa8148992 (context), flemish-vlarem-ii-1995/p-0f774482b41e248fe316019b (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344","kind":"prohibition","title":"VLAREM II art. 6.5.1.5 (private heating-oil storage installations, version from 1 January 2025): the tank may only contain the fuels it was built for, spills during filling are prevented, each filling is supervised by the person or legal person responsible for using or maintaining the tank or an appointee, a tank with a red marking plate or without a plate cannot be filled, and before delivery the installation certificate or last periodic-check certificate is shown at the fuel supplier's request","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2725fe15e6d8116eaf96dcb","versionStart":"2025-01-01","quote":"ART. 6.5.1.5. (vanaf 2025-01-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2725fe15e6d8116eaf96dcb","versionStart":"2025-01-01","quote":"De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c2725fe15e6d8116eaf96dcb","versionStart":"2025-01-01","quote":"Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-0f774482b41e248fe316019b","versionStart":"2025-01-01","quote":"De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt."}],"actor":{"text":"Person responsible for using or maintaining a private heating-oil tank (or an appointee), and the fuel supplier.","evidenceIds":["e2","e3","e4"]},"action":{"text":"Fills the tank only with the fuels it was built for, prevents spills, supervises every filling, and does not fill a tank with a red marking plate or without a plate.","evidenceIds":["e2","e3"]},"conditions":[{"text":"Before delivery, at the fuel supplier's request, the installation certificate or the certificate of the last periodic check is shown.","evidenceIds":["e3"]}],"timing":[{"text":"Article version from 1 January 2025.","evidenceIds":["e1"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 6.5.1.5 is shown in the version 'vanaf 2025-01-01', the only version of these provisions in the archived text. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Chapter 6.5 (part 6, rules for installations that are not classified) applies to private storage installations whose fuel-oil tank holds less than 5,000 kg and serves to heat a building used mainly as a dwelling (art. 6.5.1.1); it is the regime most relevant to heating installers and renovation contractors. Whether an installation falls under chapter 6.5 or a classified regime was not verified for any case.","The colours of the marking plate and the filling ban are detailed in art. 6.5.5.2 (§ 5, p-bd4ee306f6371a70a33b263d, read as context; § 3 on orange plates is a separate proposition).","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-4c823001-9cb7-413a-903b-32e3bfbb98e5

- inputSha256: `25b420906ad5bfd8cafc804284d1fe4e7a5ba81ffa6522d2a4971278ff3f5282`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-febb129f11bede889110a7f2 (context), flemish-vlarem-ii-1995/p-d5c6d60db8ebe82314cea22c (cited), flemish-vlarem-ii-1995/p-3907a264618b643191ed40f2 (context), flemish-vlarem-ii-1995/p-66cdd80be9a58f8f4dc226cf (context), flemish-vlarem-ii-1995/p-e1a937e271eb4082f070f297 (cited), flemish-vlarem-ii-1995/p-afccabccf53dbfaff318e710 (cited), flemish-vlarem-ii-1995/p-c9be80d4a82f87227ffcdeb9 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4c823001-9cb7-413a-903b-32e3bfbb98e5","kind":"threshold","title":"VLAREM II annex 1, classification list, rubric 15 (version from 3 November 2026): a covered or uncovered space where 3 to 25 motor vehicles or trailers other than passenger cars, mopeds, motorcycles or rail vehicles are parked is class 3, more than 25 class 2; a workshop for inspection, repair and maintenance of motor vehicles is class 3, or class 2 with more than 10 inspection pits or lifts in an industrial area or more than 4 elsewhere; non-domestic vehicle washing is class 3 in an industrial area and elsewhere class 3 below 10 and class 2 from 10 vehicles a day","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d5c6d60db8ebe82314cea22c","versionStart":"2026-11-03","quote":"Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:\n1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3\n2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A\n15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:\n1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A\n2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e1a937e271eb4082f070f297","versionStart":"2026-11-03","quote":"15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:\n1° | volledig gelegen in een industriegebied | 3\n2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:\na) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-afccabccf53dbfaff318e710","versionStart":"2026-11-03","quote":"b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2"}],"actor":{"text":"A contractor that parks its trucks, vans that are not passenger cars, machine trailers or other vehicles at a yard, or maintains or washes them there.","evidenceIds":["e3","e4","e5"]},"action":{"text":"Classifies the parking space under rubric 15.1 by the number of vehicles or trailers other than passenger cars, mopeds, motorcycles and rail vehicles, its workshop under 15.2 or 15.3 by the number of pits or lifts, and its non-domestic washing installation under 15.4.","evidenceIds":["e3","e4","e5","e6"]},"conditions":[{"text":"Rubric 15.1: 3 to 25 such vehicles or trailers class 3; more than 25 class 2.","evidenceIds":["e3"]},{"text":"Rubrics 15.2-15.3: workshops (including bodywork) class 3, but class 2 with more than 10 pits or lifts wholly in an industrial area or more than 4 elsewhere.","evidenceIds":["e4"]},{"text":"Rubric 15.4: wholly in an industrial area class 3; elsewhere class 3 below 10 vehicles and trailers washed a day and class 2 from 10 a day.","evidenceIds":["e5","e6"]}],"exceptions":[{"text":"Passenger cars, mopeds, motorcycles and rail vehicles under the rail code do not count for rubric 15.1; their definitions refer to the royal decrees of 15 March 1968 and 1 December 1975.","evidenceIds":["e2","e3"]}],"timing":[{"text":"Rubric block in its version from 3 November 2026.","evidenceIds":["e1"]}],"quantities":[{"text":"3 and 25 vehicles (15.1); 4 and 10 pits or lifts (15.3); 10 vehicles washed a day (15.4).","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); the rubric block is headed 'Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","The classification list (annex 1 to VLAREM II, 'BIJLAGE 1. INDELINGSLIJST') is extracted as table rows separated by '|' (rubric | description | class | remarks | coordinator | environmental management system | VLAREBO); the passage index mechanically labels these rows 'Art. 5.59.1.2 §3', which is an extraction artefact and not the legal locator. Empty cells and row breaks were read from the extraction and must be checked in the authentic annex.","Whether a van counts as a 'personenwagen' follows from the technical regulation of 15 March 1968, not read here. The rubric 15.6 storage of accident-damaged vehicles and wrecks was read but not claimed. Areas follow the 'gebied' definition (companion proposition).","Whether a classified installation of class 1 or 2 needs an environmental permit and one of class 3 a notification follows from the decree of 25 April 2014 and DABM, not from this passage; the class shown here is not by itself proof of permit status, and an existing permit may set other conditions.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-4cc88f44-1e63-4c0c-b51a-a86728784161

- inputSha256: `f46511bfe9985cf679fd69b562da6e8f5dc26806810b8cdcf9717eb4e0ec9abd`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-4411380cae45dd9afbe2dacc (context), flemish-vlarem-ii-1995/p-7731d5b223eff5621f830f7f (cited), flemish-vlarem-ii-1995/p-7342487f745b6fe9297611e4 (context), flemish-vlarem-ii-1995/p-7dd52f5af161c5e386c953b0 (context), flemish-vlarem-ii-1995/p-8c6590ee880f7a94eb9e9b61 (cited), flemish-vlarem-ii-1995/p-89e4683ae3557a04d5534fc0 (context), flemish-vlarem-ii-1995/p-6989e4aff26ab555d3b2a62b (context), flemish-vlarem-ii-1995/p-fa3cdc80bb33c92285de2833 (cited), flemish-vlarem-ii-1995/p-cea91233db06dd29c3064a5c (context), flemish-vlarem-ii-1995/p-7a35ec4dea494716b8d145bf (context), flemish-vlarem-ii-1995/p-2f86736cd593167aa248f475 (cited), flemish-vlarem-ii-1995/p-499c57cce53305d51c239173 (cited), flemish-vlarem-ii-1995/p-c4880f4c17af41a37506e2ed (context), flemish-vlarem-ii-1995/p-4140b83a8ad20e7b1d9dadf6 (context), flemish-vlarem-ii-1995/p-3d112a522461e64f6d17efe1 (cited), flemish-vlarem-ii-1995/p-9b5a378b2a2061b2b0f0841c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4cc88f44-1e63-4c0c-b51a-a86728784161","kind":"prohibition","title":"VLAREM II art. 4.2.2.1 (version from 23 February 2017), industrial wastewater without hazardous substances: industrial wastewater discharged under section 4.2.2, into surface water or the public sewer, may not contain substances of annex 2C (or of its families and groups) in concentrations above the classification criteria in the column 'indelingscriterium GS' of annex 2.3.1, art. 3, nor any other substance at a level harmful to human health, flora or fauna; for discharge into surface water the same applies to substances that can cause eutrophication; above those criteria the water counts as industrial wastewater with hazardous substances, which may be discharged only for substances with emission limits in the permit (art. 4.2.3.1)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"ART. 4.2.2.1. (vanaf 2017-02-23)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C,"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7731d5b223eff5621f830f7f","versionStart":"2017-02-23","quote":"Hetzelfde geldt eveneens voor de lozing in oppervlaktewateren van stoffen die eutrofiring van de ontvangende wateren kunnen veroorzaken."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-8c6590ee880f7a94eb9e9b61","quote":"Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat"},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-fa3cdc80bb33c92285de2833","versionStart":"2019-01-01","quote":"4° kolom \"Indelingscriterium GS\": de concentratie vanaf wanneer het afvalwater beschouwd moet worden als \"bedrijfsafvalwater met gevaarlijke stoffen\";"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f86736cd593167aa248f475","versionStart":"2017-02-23","quote":"LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU"},{"id":"e8","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f86736cd593167aa248f475","versionStart":"2017-02-23","quote":"7) | metalen en metaalverbindingen"},{"id":"e9","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2f86736cd593167aa248f475","versionStart":"2017-02-23","quote":"5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen"},{"id":"e10","sourceId":"flemish-vlarem-ii-1995","passageId":"p-499c57cce53305d51c239173","versionStart":"2017-02-23","quote":"Lijst II omvat de stoffen, vermeld in artikel 3, in de kolom ‘Parameter’, van bijlage 2.3.1 van titel II van het VLAREM."},{"id":"e11","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3d112a522461e64f6d17efe1","versionStart":"2019-01-01","quote":"3° Van de gevaarlijke stoffen als bedoeld in bijlage 2C, mogen in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, enkel die stoffen worden geloosd waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld overeenkomstig het bepaalde in art. 2.3.6.1."}],"actor":{"text":"The operator of a classified installation that discharges industrial wastewater without hazardous substances (section 4.2.2), into ordinary surface water or the public sewer.","evidenceIds":["e2","e5"]},"action":{"text":"Ensures that the discharged industrial wastewater contains no annex 2C substances above the classification criteria (GS column of annex 2.3.1, art. 3) and no other substance at a level harmful to human health, flora or fauna.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The GS classification criterion is the concentration from which wastewater must be treated as 'industrial wastewater with hazardous substances'.","evidenceIds":["e6"]},{"text":"Annex 2C covers, among others, list I families and groups such as metals and metal compounds and persistent hydrocarbons, and list II the substances named in the 'Parameter' column of annex 2.3.1, art. 3.","evidenceIds":["e7","e8","e9","e10"]},{"text":"For discharge into surface water, the ban also covers substances that can cause eutrophication of the receiving water.","evidenceIds":["e4"]}],"exceptions":[{"text":"Art. 4.2.3.1, 3°: hazardous substances of annex 2C above the GS criteria may be discharged only where the environmental permit sets emission limits for them; such water then falls under section 4.2.3, not 4.2.2.","evidenceIds":["e11"]}],"limitations":["Written in the phase 2 follow-up of batch P1-080 (9 December 2026), which resolves the report's open point that art. 4.2.2.1 (assigned passage p-7731d5b223eff5621f830f7f, package rq-8f4beda718ca93cf4f8ba0a754dc463a) needed annexes 2C and 2.3.1. Context passages of flemish-vlarem-ii-1995: the table of contents (section 4.2.2 heading), annex 2C (p-2f86736cd593167aa248f475, p-499c57cce53305d51c239173), annex 2.3.1 art. 3 § 4 legend (p-fa3cdc80bb33c92285de2833) and art. 4.2.3.1 (p-3d112a522461e64f6d17efe1).","Source: Codex Vlaanderen open-data consolidation of VLAREM II archived as plain text; the passages carry no version ID. Force: the Codex Vlaanderen consolidation, compared on 9 December 2026 (phase 2 follow-up), shows the versions quoted here of art. 4.2.2.1 (from 23 February 2017), annex 2 with annex 2C (from 23 February 2017), annex 2.3.1 art. 3 (from 1 January 2019) and art. 4.2.3.1 (from 1 January 2019) as current, with no later or future version; force rests on the Codex consolidation. Amending decrees (round 3 follow-up, 10 December 2026): the three VLAREM II amending decrees saved in December 2026 were read in full (Codex copies of the decrees as published): the industrial-emissions decree of 1 October 2026 (flemish-vlarem-ii-industrial-emissions-amendment-decree-2026-10-01, Gazette 20 November 2026, in force 3 November 2026 under its art. 76, except arts. 51 to 56, 58 to 60 and 64, which amend VLAREL from 1 January 2027), the air-quality decree of 1 October 2026 (flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01, in force 11 December 2026) and the chemical waste-gas decree of 12 September 2025 (flemish-vlarem-ii-chemical-waste-gas-bat-amendment-decree-2025-09-12, Gazette 25 November 2025; its VLAREM II amendments apply from 5 December 2025 or, under its art. 100, from 12 December 2026). None of them amends art. 4.2.2.1, art. 4.2.3.1, annex 2 with annex 2C or annex 2.3.1. The industrial-emissions decree replaces rubric 3.6 of the classification list (waste-water treatment installations, art. 41, 43°) and adds art. 4.2.1.4 (account taken of an external treatment plant when emission limits for indirect discharges are set in a permit); neither changes the rule quoted here. The versions from 23 February 2017 come from the Flemish government decree of 27 November 2015 implementing the environmental permit decree, which is archived (flemish-permit-government-decree-2015, in force 23 February 2017 under its art. 798): its art. 215 (p-e4d33f4c05e832596a7fbe87) only deletes the words 'van titel II van het Vlarem' from art. 4.2.2.1, and its art. 544 (p-a03333d2323e911495279edd) inserts annex 2 into VLAREM II, but the archived copy holds only the headings of that decree's annexes, not their text. The decree behind the versions from 1 January 2019 of art. 4.2.3.1 and annex 2.3.1, art. 3 is not archived, and the decrees that wrote the rest of art. 4.2.2.1 were not traced in the archive, so that wording and the text of annex 2 with annex 2C still rest on Codex.","The per-substance GS values (for example for benzene, metals or mineral oil) are in the long table of annex 2.3.1, art. 3, parts 1 to 5, which was read only for its legend; no value is proposed here. § 3 of that article adds that where a criterion is below the reporting limit of annex 4.2.5.2, the reporting limit applies. The quoted article text contains extraction artefacts ('oppervlak-tewateren', 'eutrofiring'); quotes keep them.","Scope: section 4.2.2 applies to discharges of classified installations; whether a company's vehicle or machine wash area or yard drainage is a classified discharge (rubric 3 of the classification list) was not checked. The general discharge limits of art. 4.2.2.1.1 (surface water) and 4.2.2.3.1 (public sewer, see lk-b90a71b4-c8fe-4ce0-86f2-763f02c89725) apply alongside.","For Flie: if a depot has a wash bay with a discharge permit, Flie could hold the permit and any sampling reports as documents; Flie must not judge whether water contains hazardous substances.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14

- inputSha256: `dc8c6c22d557133b93bcd417cbcdc6f0fb046eda083f59e261c2cd101d4634eb`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-c39c298723d08d9be2fb5b34 (context), flemish-vlarem-ii-1995/p-2ab328d4b08fb733dae4bd93 (cited), flemish-vlarem-ii-1995/p-04b9574253140d50a1312347 (context), flemish-vlarem-ii-1995/p-f9fb10f1e3e08219f3e41c81 (context), flemish-vlarem-ii-1995/p-3635f90ffdd36990cb507b64 (cited), flemish-vlarem-ii-1995/p-deeabd71f8da32adc8be24fc (context), flemish-vlarem-ii-1995/p-8a3f2bbbb5eb8d9759824ae6 (context), flemish-vlarem-ii-1995/p-44e9973dcf21be4c7b1a2020 (cited), flemish-vlarem-ii-1995/p-38541cd67662003d455be2d0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14","kind":"obligation","title":"VLAREM II art. 5.6.1.3.8 (above-ground storage of flammable liquids): unless the environmental permit provides otherwise, tanks stand at least 0.5 m from each other and at least half their height from the inner walls of the bund or the foot of the dykes; the second distance does not apply to double-walled or jacketed tanks that keep leaks inside the bund, or to liquids with a flash point above 100 °C or extra heavy fuel oil whose viscosity keeps leaks inside the bund","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ab328d4b08fb733dae4bd93","versionStart":"2017-02-23","quote":"Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bedraagt de afstand tussen de houders onderling ten minste 0,5 m en tussen de houders en de binnenwanden van de inkuiping of de onderkant van de dammen ten minste de helft van de hoogte van de houders."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-2ab328d4b08fb733dae4bd93","versionStart":"2017-02-23","quote":"Deze laatste verplichting vervalt:\n1° bij opslag van gevaarlijke vloeistoffen in dubbelmantelhouders of houders met ringmantel of een gelijkwaardige afscherming, die er voor zorgt dat eventuele lekvloeistof binnen de inkuiping terechtkomt, of\n2° bij opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C of extra zware stookolie, ongeacht het vlampunt, en een voldoende viscositeit waardoor de eventuele lekvloeistof binnen de inkuiping terechtkomt."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3635f90ffdd36990cb507b64","versionStart":"2015-06-01","quote":"Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst."},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44e9973dcf21be4c7b1a2020","versionStart":"2026-11-03","quote":"6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-44e9973dcf21be4c7b1a2020","versionStart":"2026-11-03","quote":"| 1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt"}],"actor":{"text":"The operator of a classified installation storing flammable liquids in above-ground containers.","evidenceIds":["e1"]},"action":{"text":"Keep the stated distances between containers and between containers and the bund walls.","evidenceIds":["e1"]},"conditions":[{"text":"Section 5.6.1 applies to storage places for flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1, § 1).","evidenceIds":["e3"]},{"text":"Rubric 6.4 (classification list, version from 3 November 2026) covers storage places for flammable liquids from a total capacity of 200 litres; its lowest class excludes joint storage of less than 5 tonnes of gas oil, diesel, light heating oil and similar fuels at a property used mainly as a dwelling.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Other provisions in the environmental permit.","evidenceIds":["e1"]},{"text":"The distance to the bund walls lapses for double-walled or jacketed tanks (or equivalent) keeping leaks inside the bund, and for liquids with a flash point above 100 °C or extra heavy fuel oil whose viscosity keeps leaks inside the bund.","evidenceIds":["e2"]}],"quantities":[{"text":"At least 0.5 m between containers; at least half the container height between containers and the bund's inner walls.","evidenceIds":["e1"]}],"limitations":["The article belongs to subsection 5.6.1.3 (above-ground storage of flammable liquids) per the source's table of contents, which shows this version (from 23 February 2017) as current; other articles of the subsection have versions from 1 January 2025. Art. 5.6.1.3.7 sets the bund capacity and art. 5.6.1.3.1 exempts double-walled containers with permanent leak detection from the bund; they are not claimed here. Art. 5.6.1.1.1, § 2 excludes short storage linked to transport.","Archived VLAREM II text from Codex Vlaanderen open data (versions in force on 6 December 2026 according to the source register); the passage has no version ID. Later amendments, the authentic Belgian Official Gazette publication and the exact effective period were not verified.","Research proposition reviewed by Fable against the saved texts, not validated, not a legal conclusion and not an executable rule. Empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6

- inputSha256: `a5dec132df91d9d275f58c84ba0ab733eb254f91ae79e4b825fb1141c6f4518f`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-a2300d3a73ff4ef366d18961 (context), flemish-vlarem-ii-1995/p-a4f55eb337eb0996be2c044a (cited), flemish-vlarem-ii-1995/p-58194de3c671807a6bd4c83c (context), flemish-vlarem-ii-1995/p-9c9bd04ff698539b79e9b087 (cited), flemish-vlarem-ii-1995/p-c6a3338c6e1a5a4193a5d705 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6","kind":"obligation","title":"VLAREM II art. 5.6.1.1.10, first subparagraph 1°-5° and 8°, and art. 5.6.1.1.11 (storage of flammable liquids, version from 1 January 2025): filling fixed tanks and tank vehicles requires measures against spills and soil and water pollution, a screwed or equivalent hose coupling, supervision by the operator or an appointee able to intervene at once, an overfill system under annex 5.17.7 (an audible warning at 95% heard by the supplier, or automatic shut-off at no more than 98%; for tanks placed before 1 January 2025 an alarm whistle suffices until 31 December 2027), a level-measuring facility, and no filling with another liquid than designed for unless an expert shows suitability; the overfill system is built and checked under annex 5.17.7 and carries an identification plate","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.10. (vanaf 2025-01-01)\nMet betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;\n2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;\n3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;"},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:\na) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;\nb) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;\n5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-a4f55eb337eb0996be2c044a","versionStart":"2025-01-01","quote":"8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit."},{"id":"e5","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"ART. 5.6.1.1.11. (vanaf 2025-01-01)\nHet systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.\nDe controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"Op elk systeem tegen overvulling wordt een kenplaat aangebracht"},{"id":"e7","sourceId":"flemish-vlarem-ii-1995","passageId":"p-9c9bd04ff698539b79e9b087","versionStart":"2025-01-01","quote":"De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd."}],"actor":{"text":"Operator of a classified storage of flammable liquids (for example a fuel tank at a depot).","evidenceIds":["e1"]},"action":{"text":"Prevents spills, couples the filling hose by screw coupling or equivalent, supervises each filling, fits an overfill warning or overfill protection and a level gauge, and fills a tank only with the liquid it was designed for.","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"Supervision is organised so that the filling can be controlled and, in case of an incident, intervention is immediate.","evidenceIds":["e2"]},{"text":"The overfill system is manufactured under a code of good practice of annex 5.17.7; construction is checked under that annex (one prototype test per model for series-built systems with a declaration of conformity) and an identification plate is fitted.","evidenceIds":["e5","e7","e6"]}],"exceptions":[{"text":"A tank can be filled with another liquid only after an examination under annex 5.17.2 by an environmental expert in the discipline of containers for gases or hazardous substances, or by a competent expert, proves suitability.","evidenceIds":["e4"]},{"text":"Tanks placed before 1 January 2025 with only an alarm whistle meet the overfill rule until 31 December 2027.","evidenceIds":["e3"]}],"timing":[{"text":"Alarm-whistle transition until 31 December 2027; article versions from 1 January 2025.","evidenceIds":["e1","e3","e5"]}],"quantities":[{"text":"Audible warning when the tank is 95% full; automatic shut-off at a maximum of 98%.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…); art. 5.6.1.1.10 and 5.6.1.1.11 is shown in its version 'vanaf 2025-01-01'. Whether that version is still in force on 9 December 2026, and any later amendment, was not verified.","Section 5.6.1 applies to storage of flammable liquids classified under rubric 6.4 of the classification list (art. 5.6.1.1.1 § 1, older version, read as context); whether a contractor's diesel tank at a depot is classified, and in which class, depends on VLAREM I thresholds not checked here.","Annexes 5.17.2 and 5.17.7 were not read.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-5023e19c-639d-49f0-9051-89ff3c3ce65b

- inputSha256: `76bdef99810f699be78c849508d92a2a4f8ca3251f0887bf5970c3f3dabf60be`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-88ac6cdbf5634a15a1417559 (context), flemish-vlarem-ii-1995/p-7031adb5640329e6c78901f1 (cited), flemish-vlarem-ii-1995/p-c67e0db8ea46bb7d9310854e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5023e19c-639d-49f0-9051-89ff3c3ce65b","kind":"obligation","title":"Groundwater extraction, damage to nearby buildings (VLAREM II art. 6.9.1.1bis, from 1 October 2019): the user of a groundwater extraction takes all precautions to avoid damage to immovable property within the extraction's radius of influence","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-7031adb5640329e6c78901f1","versionStart":"2019-10-01","quote":"De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden."}],"actor":{"text":"The user ('gebruiker') of a groundwater extraction.","evidenceIds":["e1"]},"action":{"text":"Take all precautions to avoid damage to immovable property (buildings, structures) within the radius of influence of the groundwater extraction.","evidenceIds":["e1"]},"conditions":[{"text":"Applies within the radius of influence ('invloedstraal') of the extraction; the provision gives no distance or method to determine that radius.","evidenceIds":["e1"]}],"limitations":["Chapter 6.9 sits in the part of VLAREM II on activities not classified as such; whether construction dewatering ('bemaling') of a given site is covered by chapter 6.9, by rubric 53 conditions (chapter 5.53) or by both depends on the VLAREM I classification and was not checked.","The provision states a duty of care but no specific measure (monitoring of settlement, condition surveys, recharge); what counts as 'all precautions' is not defined here.","Archived Codex Vlaanderen consolidation of VLAREM II (SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. Whether this wording is still in force on the date of use, and later amendments, were not verified against the Belgian Official Gazette.","Research proposition reviewed by Fable against the saved texts, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked."]}
```

## lk-520fbb18-1918-4184-bf77-6ad9652188d7

- inputSha256: `bd26da8f19159228e57b964c5f00e6a49ed3fa1b3b36774e51b6bdd1c694888a`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-807c9b4f2b37d04fbf5e4f9e (context), flemish-vlarem-ii-1995/p-e40ba8319afc6f0d3790d8be (cited), flemish-vlarem-ii-1995/p-32d1b431df1f0da22c14111f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-520fbb18-1918-4184-bf77-6ad9652188d7","kind":"obligation","title":"VLAREM II art. 4.1.7.3, spilled pollutants: without prejudice to section 4.1.12 (risk control), spilled polluting substances, diluted or not, are removed in accordance with the applicable regulations","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40ba8319afc6f0d3790d8be","versionStart":"2013-09-20","quote":"Met behoud van de toepassing van afdeling 4.1.12 moeten gemorste, al dan niet verdunde, verontreinigende stoffen verwijderd overeenkomstig de van toepassing zijnde reglementering."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-e40ba8319afc6f0d3790d8be","versionStart":"2013-09-20","quote":"Verwijderen van gemorste verontreinigende stoffen"}],"actor":{"text":"The operator of a classified installation in Flanders (the article names no actor; Part 4 binds the operator).","evidenceIds":["e1"]},"action":{"text":"Removes spilled polluting substances, diluted or not, in accordance with the applicable regulations (waste and soil rules).","evidenceIds":["e1","e2"]},"conditions":[{"text":"Applies alongside the incident rules of section 4.1.12.","evidenceIds":["e1"]}],"limitations":["Research package rq-080cf3e16f608c5f4bbdd97dd35b701f (flemish-vlarem-ii-1995). Assigned passages p-e40ba8319afc6f0d3790d8be.","Source: VLAREM II (Flemish government decree of 1 June 1995), Codex Vlaanderen open data converted to plain text. The Codex consolidation on 9 December 2026 shows the cited version (art. 4.1.7.3, from 20 September 2013) as current, with no later or announced version. A Codex consolidation is not the Belgian Official Gazette: the amending decrees published there were not read.","Part 4 of VLAREM II sets general environmental conditions for classified installations or activities (ingedeelde inrichtingen) and applies to the whole environmental-technical unit (art. 4.1.0.1, not cited). The duty is the operator's (exploitant) under the environmental permit or notification; whether a company depot, workshop, fuel storage or a temporary site installation (for example dewatering) is a classified installation, and who its operator is, was not checked.","The 'applicable regulations' (waste decree, VLAREMA, soil decree) were not read. Art. 4.1.7.4 (assigned passage p-32d1b431df1f0da22c14111f) is shown as '...' (no text) in this version.","For Flie: a fuel or oil spill on a site or depot could be logged with photos and the disposal evidence (waste receipt) as for other site waste.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-dd548b7f4e9e67fabc22086b (context by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
ART. 5.6.1.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.6.1.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.6.1.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de bedoelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn.
Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit reglement, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus, om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of in een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.6.1.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-76b9ca247a2b39a0f7d2e1a3 (cited by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
ART. 5.6.1.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-2caa81e28b60f75ad2e528ad (cited by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
§1. Als bestaande houders voor de opslag van brandbare vloeistoffen worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-27cbe38b26c94a6b48b436d4 (cited by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
§2. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-e58056b7286e2a3a785795fe (cited by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
§3. Het algemeen onderzoek, vermeld in artikel 5.6.1.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging en de klasse.
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Brandbare vloeistoffen | 3 | 1 augustus 1998 | 1 augustus 2000
In afwachting van dit algemeen onderzoek mogen de houders in werking worden gehouden.
Voor dezelfde data wordt een corrosiviteitsonderzoek overeenkomstig artikel 5.6.1.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.6.1.2.8 en 5.6.1.2.9.
```

### flemish-vlarem-ii-1995 p-38d0ed5c817b306df9cbf997 (context by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
§4. Met behoud van de toepassing van de bijzondere voorwaarden die in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn opgelegd, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan deze afdeling ;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Brandbare vloeistoffen | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Brandbare vloeistoffen | 3 | 1 augustus 1999 | 1 augustus 2001
```

### flemish-vlarem-ii-1995 p-1c7e271f764e626da1757b8b (context by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
ART. 5.17.4.2.10. (vanaf 2025-01-01)
Houders waarvan de vulleiding voorzien is van een groene klever of plaat, vermeld in artikel 5.17.4.2.9, mogen worden gevuld, bijgevuld en geëxploiteerd.
Houders waarvan de vulleiding voorzien is van een oranje klever of plaat, vermeld in artikel 5.17.4.2.9, mogen nog worden gevuld of bijgevuld en geëxploiteerd tijdens een overgangsperiode van maximum zes maanden die ingaat de eerste van de maand volgend op de maand vermeld op de voormelde oranje klever of plaat. In dit geval wordt een nieuwe controle uitgevoerd vóór het verstrijken van voormelde termijn. Het verlenen van een oranje klever of plaat is eenmalig voor de vastgestelde gebreken, met andere woorden de oranje klever of plaat wordt, afhankelijk van het al dan niet voldoen van de voorheen vastgestelde gebreken aan de bepalingen van dit besluit, gevolgd door een groene of rode klever.
In afwijking van het tweede lid kan deze overgangsperiode van zes maanden door de deskundige of erkend technicus uitzonderlijk verlengd worden voor maatregelen die niet binnen de zes maanden uitgevoerd kunnen worden. De maatregelen en termijnen worden in dit geval schriftelijk vastgelegd. De deskundige of erkend technicus volgt de implementatie van de maatregelen verder op en beslist of frequentere tussentijdse controles op de betrokken houder en de installatie nodig zijn. Indien na afloop van de overgangsperiode de initieel vastgestelde gebreken niet verholpen werden, krijgt de houder en de installatie een rode klever of plaat.
Het is verboden houders waarvan de vulleiding voorzien is van een rode klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen. De exploitant treft alle nodige maatregelen, overeenkomstig het attest van de erkende milieudeskundige, bevoegd deskundige of stookolietechnicus om de opslaginstallatie terug in goede staat te brengen waarna de opslaginstallatie terug aan een controle wordt onderworpen. Binnen de veertien dagen nadat een rode klever of plaat aangebracht werd, maakt de erkende milieudeskundige, bevoegde deskundige of de stookolietechnicus hiervan melding bij de toezichthouder en, als het gaat om houders die zich bevinden in waterwingebied of een beschermingszone van type I, II of III van grondwaterwinningen die bestemd is voor de openbare watervoorziening, ook bij de betrokken drinkwatermaatschappij.
Het is eveneens verboden houders waarvan de vulleiding niet voorzien is van een klever of plaat, vermeld in artikel 5.17.4.2.9, te vullen of te laten vullen.
```

### flemish-vlarem-ii-1995 p-4c4f21627c46eacc47da6b28 (cited by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
ART. 5.17.4.2.11. (vanaf 2025-01-01)
```

### flemish-vlarem-ii-1995 p-1c168efe819523938ba2b3a0 (cited by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
§1. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 1 en 2 worden beschouwd:
1° houders waarvan de exploitatie is vergund op 1 januari 1993 of waarvoor de aanvraag tot hernieuwing van de milieuvergunning op voornoemde datum in behandeling was bij de bevoegde overheid;
2° houders die op 1 september 1991 reeds in gebruik waren genomen en niet in toepassing van titel I van het Algemeen Reglement voor de arbeidsbescherming als gevaarlijk, ongezond of hinderlijke inrichting waren ingedeeld;
3° houders waarvoor vóór 1 juli 1993 de melding is geschied overeenkomstig titel I van het VLAREM.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
In afwijking van het eerste lid, worden ook als bestaande houders voor de opslag van gasolie of stookolie beschouwd, de houders die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, a) van de indelingslijst en die vóór 1 augustus 1995 een eerste maal zijn gevuld.
```

### flemish-vlarem-ii-1995 p-8de4c898266316b00a8a4a4b (cited by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
§2. Als bestaande houders voor de opslag van gevaarlijke vloeistoffen van groep 3 worden beschouwd de houders waarvan de exploitatie is vergund op 1 mei 1999 of waarvoor de aanvraag tot hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit op voornoemde datum in behandeling was bij de bevoegde overheid.
Deze houders blijven bestaande houders, ook bij hernieuwing van de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit.
```

### flemish-vlarem-ii-1995 p-477abe92d5c5e8c01d510586 (cited by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
§3. De afstands- en verbodsregels alsmede de bepalingen van deze afdeling betreffende de constructie- en de installatiewijze van de houders, de bijhorende leidingen en het vulpunt zijn niet van toepassing op bestaande houders.
```

### flemish-vlarem-ii-1995 p-3db6330df5d8a3ab65656449 (cited by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
§4. Het algemeen onderzoek, vermeld in artikel 5.17.4.2.8, §2, wordt een eerste maal uitgevoerd uiterlijk op de data vermeld in onderstaande tabel, afhankelijk van de ligging, de aard van de opgeslagen vloeistof en de klasse:
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | Binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1997 | 1 augustus 1999
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2002 | 1 januari 2003
Voor dezelfde data wordt een corrosiviteitsonderzoek conform artikel 5.17.4.2.4, §3, uitgevoerd op de volgende ingegraven metalen houders met een individueel waterinhoudsvermogen vanaf 5000 l of voor de opslag van gevaarlijke vloeistoffen van groep 2 vanaf 10.000 l evenals de leidingen die erbij horen:
1° enkelwandige houders;
2° dubbelwandige houders binnen een waterwingebied of een beschermingszone type I en II;
3° dubbelwandige houders binnen de omgeving van elektrische geleiders waar belangrijke zwerfstromen aanwezig kunnen zijn.
Vanaf de datum van het eerste algemeen onderzoek worden de periodieke onderzoeken uitgevoerd volgens artikel 5.17.4.2.8 en 5.17.4.2.9.
In afwijking van het eerste en derde lid, worden voor bestaande houders voor de opslag van gasolie of stookolie die onder de toepassing vallen van rubriek 17.3.2.1.1, 1°, van de indelingslijst en bestemd zijn voor de verwarming van gebouwen, het algemeen onderzoek en het corrosiviteitsonderzoek of in vervanging de controlemethode zoals beschreven in artikel 5.17.4.2.8,§3, een eerste maal uitgevoerd vóór 1 augustus 2002.
```

### flemish-vlarem-ii-1995 p-f49ea190a66ab053235f03ab (context by lk-45e3b5d9-db66-4fba-8950-92ca394f8299)

```text
§5. Met behoud van de toepassing van de bijzondere voorwaarden die zijn opgelegd in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de bestaande houders uiterlijk op de data vermeld in onderstaande tabel uitgerust met:
1° een overvulwaarschuwings- of overvulbeveiligingssysteem dat voldoet aan bijlage 5.17.7;
2° een lekdetectiesysteem dat voldoet aan bijlage 5.17.3;
3° een kathodische bescherming die voldoet aan dit hoofdstuk;
product | klasse | ligging t.o.v. waterwingebieden of beschermingszones
| | binnen | buiten
Gevaarlijke vloeistoffen van groep 1 | 1, 2, 3 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 1, 2 | 1 augustus 1998 | 1 augustus 2000
Gevaarlijke vloeistoffen van groep 2 | 3 | 1 augustus 1999 | 1 augustus 2001
Gevaarlijke vloeistoffen van groep 3 | 1, 2, 3 | 1 januari 2003 | 1 januari 2005
```

### flemish-vlarem-ii-1995 p-3f691722ff6d3e4d0f7793f9 (context by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 6. De opslaghandelingen worden zodanig verricht dat schade aan onderdelen die vloeistoffen bevatten of aan onderdelen voor nuttige toepassing en reserveonderdelen voorkomen wordt.
```

### flemish-vlarem-ii-1995 p-7fddc94ac28e98cde4e68c4b (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
ART. 5.2.4.1.7. (vanaf 2024-04-08)
Criteria voor stortplaatsen voor inerte afvalstoffen
```

### flemish-vlarem-ii-1995 p-f19c3bab77373071b816d016 (cited by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 1. Onverminderd de bepalingen van artikel 5.2.4.1.2, § 1 kunnen op een categorie 3 stortplaats als vermeld in subrubriek 2.3.6, a) van de indelingslijst, inerte afvalstoffen, zoals gedefinieerd in artikel 1.1.2 « Definities afvalstoffenverwerking », die voldoen aan de in § 4 vermelde criteria, worden gestort.
Het betreft meer bepaald volgende afvalstoffen :
1° afvalstoffen, afkomstig van de bouw, de afbraak, de herstelling en het onderhoud van gebouwen, wegen, constructies en kunstwerken met uitzondering van asbesthoudende afvalstoffen, asfalt, hout, plastiek en andere kunststoffen aangewend in de bouwsector;
2° afvalstoffen, afkomstig van het uitgraven van materialen of stoffen in hun natuurlijke staat, voor zover ze afkomstig zijn van geologische afzettingen die tot het tertiair of kwartair tijdperk behoren (zand-, klei-, leem, mergel en grindafzettingen);
3° andere inerte afvalstoffen die voldoen aan de criteria, vermeld in § 4;
```

### flemish-vlarem-ii-1995 p-78df56ae8cbab3ad7810676c (context by lk-4685d3e2-6614-409c-b846-b42079a864c8)

```text
§ 2. Als beperking op § 1 mogen op een categorie 3 stortplaats slechts die afvalstoffen worden aanvaard die uitdrukkelijk in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit zijn toegelaten.
```

### flemish-vlarem-ii-1995 p-5c55f993247e4c3872de6dee (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART. 6.11.1. (vanaf 2016-09-05)
Met behoud van de toepassing van het Veldwetboek, het Bosdecreet van 13 juni 1990 en het decreet Natuurbehoud van 21 oktober 1997, is de verbranding in open lucht van welke stoffen ook verboden, behalve als het gaat om :
1° het maken van vuur in open lucht in bos- en natuurgebieden, als beheermaatregel wanneer afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven of als die activiteit als beheermaatregel is opgenomen in een goedgekeurd beheerplan of vergund door het Agentschap voor Natuur en Bos zoals voorzien in het Bosdecreet en het decreet Natuurbehoud;
2° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van eigen bedrijfslandbouwkundige werkzaamheden, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
3° de verbranding in open lucht van plantaardige afvalstoffen die afkomstig zijn van het onderhoud van landschapselementen, als afvoer of verwerking ter plaatse van het biomassa-afval niet mogelijk is;
4° de verbranding in open lucht van plantaardige afvalstoffen als dat vanuit fytosanitair oogpunt noodzakelijk is;
5° het verbranden van droog onbehandeld hout bij het maken van een kampvuur;
6° het verbranden van droog onbehandeld hout of een vaste fossiele brandstof in een sfeerverwarmer;
7° het verbranden van dierlijk afval, in overeenstemming met de bepalingen, vermeld in artikel 6 van het besluit van de Vlaamse Regering van 21 juni 2013 betreffende dierlijke bijproducten en afgewerkte producten. Die activiteit mag pas plaatsvinden met schriftelijke toestemming van de toezichthouder;
8° het verbranden van droog brandbaar materiaal, met uitzondering van afvalstoffen, droog onbehandeld hout en onversierde kerstbomen in het kader van folkloristische evenementen. Die activiteit mag pas plaatsvinden als de gemeentelijke overheid schriftelijke toestemming heeft gegeven en de activiteit op een afstand van meer dan 100 meter van bewoning plaatsvindt;
9° de verbranding in open lucht, met uitzondering van afvalstoffen, in het kader van blusoefeningen, uitgevoerd door de brandweer van een gemeente, regio of bedrijf of door de civiele bescherming.
```

### flemish-vlarem-ii-1995 p-ba0b0de9b2f5ff9755e3678c (cited by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.1. (vanaf 2016-09-05)
Dit hoofdstuk is van toepassing op alle bouw-, sloop- en infrastructuurwerken in openlucht die worden uitgevoerd door een aannemer.
```

### flemish-vlarem-ii-1995 p-1feb00f985dafda0c2b9a34d (cited by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.2. (vanaf 2016-09-05)
De uitvoerder van de werken neemt de nodige maatregelen om stofemissies tijdens bouw-, sloop- en infrastructuurwerken zo laag mogelijk te houden.
```

### flemish-vlarem-ii-1995 p-319024e51a70d8bfa3b292e9 (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.3. (vanaf 2016-09-05)
De uitvoerder van de werken neemt maatregelen om de stofemissies die afkomstig zijn van breekwerken, zandstralen, polijsten, slijpen, boren, frezen, zagen en slopen, te voorkomen. Daarvoor neemt de uitvoerder van de werken, rekening houdend met de lokale situatie, minstens een van de volgende maatregelen, voor zover ze realiseerbaar zijn rekening houdend met de veiligheidsvoorschriften en met de veiligheid van gebruikers van de openbare weg :
1° de afscherming van de locatie waar de activiteiten worden uitgevoerd, met doeken of zeilen zodat stofverspreiding naar de omgeving wordt voorkomen;
2° de beneveling van de locatie waar de activiteiten worden uitgevoerd;
3° de bevochtiging ter hoogte van de apparatuur die leidt tot stofvorming;
4° het gebruik van een rechtstreekse stofafzuiging op breekhamers, polijstmachines, slijpschijven, boormachines, freesmachines en schuurmachines.
Dit artikel is niet van toepassing op werven waarvan de totale duur van de werken minder dan een dag bedraagt.
```

### flemish-vlarem-ii-1995 p-70c0024b3babbd976ae52dc5 (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.7. (vanaf 2016-09-05)
De uitvoerder van de werken stelt voor het eigen personeel en het personeel van derden procedures en instructies ter beschikking voor het transport, laden en lossen van stuivende stoffen en voor sloopwerken, breekwerken, zandstralen, polijsten, slijpen, boren, frezen en zagen. Die procedures en instructies bevatten minstens de relevante elementen die worden vermeld in bijlage 6.12.
```

### flemish-vlarem-ii-1995 p-7994c675b60f28b2be8bcd8a (cited by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
ART 6.12.8. (vanaf 2016-09-05)
De uitvoerder van de werken moet vanaf 1 januari 2017 voldoen aan de verplichtingen, vermeld in artikel 6.12.2. tot en met artikel 6.12.7.
BIJLAGE 4.4.3. (vanaf 2016-09-05)
Bijlage 4.4.3 Lucht : meetfrequenties
Parameter | meetfrequentie
algemeen (artikel 4.4.4.1.) | SOx, NOx, totaal stof | zie artikel 4.4.4.1.
de volgende stoffen, bij een massastroom van 0,5g/h of meer : | - benzo(a)pyreen - dibenzo(a,h)antraceen - 2-naftylamine - beryllium en zijn verbindingen - chroom VI-verbindingen, - ethyleenimine | maandelijks
de volgende anorganische stoffen, bij een massastroom van 1 g/h of meer : | - cadmium en zijn verbindingen - kwik en zijn verbindingen - thallium en zijn verbindingen | maandelijks
de volgende stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseentrioxide en arseenpentoxide - arseenzuren en hun zouten - 3,3'-dichloorbenzidine - dimethylsulfaat - nikkel (nikkelmetaal, nikkelsulfide en sulfidische ertsen, nikkeloxide en nikkelcarbonaat, nikkeltetracarbonyl) | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 5 g/h of meer : | - arseen en zijn verbindingen, met uitzondering van arseenwaterstof - nikkel en zijn verbindingen - seleen en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 10 g/h of meer : | - arseenwaterstof -chloorcyaan - fosgeen - fosforwaterstof | maandelijks
de volgende stoffen, bij een massastroom per stof van 25 g/h of meer : | - acrylonitril - benzeen - 1,3-butadieen - 1-chloor-2,3-epoxypropaan (epichloorhydrine) - 1,2- dibroomethaan - 1,2-epoxypropaan - ethyleenoxide - hydrazine - vinylchloride | maandelijks
de volgende anorganische stoffen, bij een massastroom per stof van 25 g/h of meer : | - antimoon en zijn verbindingen - lood en zijn verbindingen - chroom en zijn verbindingen - kobalt en zijn verbindingen - gemakkelijk oplosbare cyaniden - gemakkelijk oplosbare fluoriden - koper en zijn verbindingen - mangaan en zijn verbindingen - platina en zijn verbindingen - vanadium en zijn verbindingen - tin en zijn verbindingen | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 50 g/h of meer : | - broom en zijn gasvormige verbindingen - chloorgas - cyaanwaterstof - fluor en zijn gasvormige verbindingen - zwavelwaterstof | maandelijks
de volgende organische stoffen, bij een massastroom per stof van 100 g/h of meer : | - acetaldehyde - acrylzuur - alkylloodverbindingen - aniline - bifenyl - chlooraceetaldehyde - chloorazijnzuur - chloormethaan - a -chloortolueen - 1,2-dichloorbenzeen - 1,2-dichloorethaan - 1,1-dichloorethyleen - dichloorfenolen - di-ethylamine - dimethylamine - 1,4-dioxaan - ethylacrylaat - ethylamine - fenol - formaldehyde - 2-furaldehyde - cresolen - maleïnezuuranhydride - methylacrylaat - 2,4-tolueendi-isocyanaat - mierenzuur - nitrobenzeen -nitrocresolen - nitrofenolen - nitrotoluenen - 2-propenal - pyridine - 1,1,2,2-tetrachloorethaan - tetrachloormethaan - thioalcoholen (mercaptanen) - thio-ethers - o-toluïdine - 1,1,2-trichloorethaan - trichloormethaan - trichloorfenolen - tri-ethylamine - xylenolen (behalve 2,4-xylenol) | maandelijks
de volgende gasvormige anorganische stoffen, bij een massastroom van 300 g/h of meer : | - gasvormige anorganische chloorverbindingen (met uitzondering van chloorcyanide en chloorgas) | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 2000 g/h of meer : | - azijnzuur - 2-butoxyethanol - butyraldehyde - chloorbenzeen - 2-chloor-1,3-butadieen - 2-chloorpropaan - cyclohexanon - 1,4-dichloorbenzeen - 1,1-dichloorethaan - bis(2-ethylhexyl)ftalaat - N,N-dimethylformamide - 2,6-dimethylheptaan-4-on - 2-ethoxyethanol - ethylbenzeen - furfurylalcohol - 2,2'-iminodiethanol - isopropenylbenzeen - isopropylbenzeen - 2-methoxyethanol - methylacetaat - methylcyclohexanon - methylformiaat - methylmethacrylaat - naftaleen - propionaldehyde - propionzuur - styreen - tetrachloorethyleen - tetrahydrofuraan - tolueen - 1,1,1-trichloorethaan - trichloorethyleen - trimethylbenzeen - vinylacetaat - 2,4-xylenol - xylenen - zwavelkoolstof | driemaandelijks
de volgende organische stoffen, bij een massastroom per stof van 3000 g/h of meer : | - aceton - alkylalcohol - butanon - butylacetaat - chloorethaan - dibutylether - dichloordifluormethaan - 1,2-dichloorethyleen - dichloormethaan - di-ethylether - di-isopropylether - dimethylether - ethylacetaat - ethyleenglycol - 4-hydroxy-4-methyl-2-pentanon - methylbenzoaat - 4-methyl-2-pentanon - N-methylpyrrolidon - olefinische koolwaterstoffen (behalve 1,3-butadieen) - paraffinische koolwaterstoffen (behalve methaan) - pinenen - trichloorfluormethaan | halfjaarlijks
de volgende gasvormige anorganische stoffen, bij een massastroom per stof van 5000 g/h of meer : | - koolstofmonoxide | maandelijks
de volgende vezelachtige silicaten, bij een afgasstroom van 5000 m3/uur of meer : | de volgende vezelachtige silicaten (asbest) : - actinoliet - amosiet (bruin asbest) - anthofylliet - chrysotiel (wit asbest) - crocidoliet (blauw asbest) - tremoliet | maandelijks
```

### flemish-vlarem-ii-1995 p-880f808d7ad283d5f0e9d0ad (context by lk-47fc96ea-0150-4f88-8cbd-c20a50ea08c0)

```text
BIJLAGE 4.5.7.1. (vanaf 2016-09-05)
Grenswaarden voor het gemiddelde niveau van de kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA05,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 10 | toepasselijke waarde + 5 | toepasselijke waarde + 5
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.2. (vanaf 2016-09-05)
Grenswaarden voor het niveau van de hoogste kortstondige geluidsverhogingen, veroorzaakt door het laden en lossen van goederen
GRENSWAARDEN UITGEDRUKT ALS LA01,T in dB(A)
overdag (7 uur - 19 uur) | 's avonds (19 uur - 22 uur) | 's nachts (22 uur - 23 uur en 6 uur - 7 uur)
toepasselijke waarde + 15 | toepasselijke waarde + 10 | toepasselijke waarde + 10
toepasselijke waarde : richtwaarde in bijlage 4.5.4
BIJLAGE 4.5.7.3. (vanaf 2016-09-05)
Code van goede praktijk inzake laad- en losverrichtingen in de dagrand
1. Factoren inzake het menselijke handelen
In wat hierna volgt, wordt een niet-limitatieve lijst van maatregelen weergegeven voor de bestuurder van de vrachtwagen en andere personen.
1° De bestuurder van de vrachtwagen :
a) is op de hoogte van de opbouw van de inrichting als die een invloed heeft op de belevering (toegangswegen, ligging van de laad- en losplaats ...);
b) is op de hoogte van de wettelijke vereisten die op de inrichting en de directe omgeving van toepassing zijn en die een invloed kunnen hebben op de belevering;
c) volgt de vooraf overeengekomen route van en naar de inrichting, alsook op het terrein van de inrichting;
```

### flemish-vlarem-ii-1995 p-28bbdbf39532d9e4451d2714 (context by lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344)

```text
ART. 6.5.1.3. (vanaf 2025-01-01)
De houder is uitgerust met:
1° een van de volgende systemen conform bijlage 5.17.7:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die geplaatst is voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2035;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
2° een ontluchtingssysteem dat uitmondt op een plaats waar de mogelijke hinder voor de buurt zo beperkt mogelijk is. Alle nodige maatregelen worden getroffen om waterinfiltratie via het ontluchtingssysteem te voorkomen;
3° een mogelijkheid tot peilmeting.
```

### flemish-vlarem-ii-1995 p-c2725fe15e6d8116eaf96dcb (cited by lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344)

```text
ART. 6.5.1.5. (vanaf 2025-01-01)
De houder mag alleen gevuld zijn met die brandstoffen waarvoor hij gebouwd is. De nodige maatregelen dienen genomen om het morsen van brandstof tijdens het vullen te voorkomen. Elke vulverrichting gebeurt onder het toezicht van de persoon, rechtspersoon of zijn aangestelde die instaat voor het gebruik of het in stand houden van de houder.
Een houder met een rode merkplaat of een houder waarvan de merkplaat ontbreekt, kan niet worden gevuld. Vóór de levering wordt op verzoek van de brandstofleverancier het attest van de installatie of het attest van de laatste periodieke controle voorgelegd.
```

### flemish-vlarem-ii-1995 p-4c038979db98f02370a19dbc (context by lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344)

```text
ART. 6.5.2.2. (vanaf 2025-01-01)
De houders dienen in of boven een inkuiping geplaatst.
Dubbelwandige houders en prefabconstructies als vermeld in artikel 6.5.2.1., dienen niet in of boven een inkuiping geplaatst mits ze uitgerust zijn met een permanent lekdetectiesysteem. Het lekdetectiesysteem beantwoordt aan de bepalingen, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
Een inkuiping mag alleen de houder en zijn toebehoren omvatten. Enkel de leidingen vereist voor de exploitatie van de houder mogen door de inkuiping gevoerd worden en wel boven het peil dat bereikt zou zijn wanneer de inkuiping gevuld zou zijn met de totale nominale inhoud van de erin geplaatste houders.
Indien zich hemelwater in de inkuiping kan bevinden dienen de nodige maatregelen getroffen om dit regelmatig te verwijderen zonder vervuiling van het milieu. Ongeacht de hoeveelheid water die zich eventueel in de inkuiping bevindt, moet deze steeds de totale maximale inhoud van de erin geplaatste houders kunnen opvangen.
```

### flemish-vlarem-ii-1995 p-03e73f6c3f5f174fa8148992 (context by lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344)

```text
§3. Bij definitieve buitengebruikstelling van houders, al dan niet wegens lekken, wordt binnen een termijn van 36 maanden de houder geledigd, gereinigd en verwijderd met behoud van de toepassing van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen.
Bij materiële onmogelijkheid tot verwijderen van de houder, wordt binnen dezelfde termijn, in overleg met een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen of met een bevoegd deskundige of voor de opslag van gevaarlijke vloeistoffen van groep 2 bestemd voor de verwarming van gebouwen met een erkende stookolietechnicus, de houder geledigd, gereinigd en worden de nodige maatregelen getroffen voor explosiebeveiliging en om bodem- en grondwaterverontreiniging te voorkomen..
Vanaf 1 juni 2015 stelt de deskundige of de erkende stookolietechnicus naar aanleiding van de buitengebruikstelling van de houder een attest op waaruit ondubbelzinnig moet blijken dat de buitengebruikstelling werd uitgevoerd volgens de regels van het vak. Dit attest vermeldt bovendien de naam en het erkenningsnummer van de deskundige of de erkende stookolietechnicus. De Vlaamse minister kan de verdere minimaal vereiste inhoud en de vorm van het attest vaststellen.
```

### flemish-vlarem-ii-1995 p-0f774482b41e248fe316019b (cited by lk-4b4f4ae7-fdbe-4741-ae57-50ec43ae4344)

```text
ART. 6.5.1.1. (vanaf 2025-01-01)
De bepalingen van dit hoofdstuk zijn van toepassing op particuliere opslaginstallaties waarvan de stookolietank een inhoud heeft van minder dan 5.000 kg. Met opslaginstallatie wordt bedoeld het geheel van vaste houder(s), het systeem tegen overvulling, leidingen, in voorkomend geval inkuiping en lekdetectiesysteem en alle toebehoren tot aan de verbrandingsinstallatie en dienstig voor de verwarming van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt.
De opslaginstallaties en hun onderdelen dienen gebouwd, getransporteerd, geplaatst en aangesloten volgens bijlage 5.17.2 en de toepasselijke codes van goede praktijk.
```

### flemish-vlarem-ii-1995 p-febb129f11bede889110a7f2 (context by lk-4c823001-9cb7-413a-903b-32e3bfbb98e5)

```text
c) | in een agrarisch gebied :
1° met plaatsen voor 50 tot en met 400 gespeende dieren | 2
2° met plaatsen voor meer dan 400 gespeende dieren | 1 | | N
9.7. | Kleine zoogdieren Inrichtingen waarin konijnen, knaagdieren, katten, en dergelijke, andere dan deze ingedeeld in rubriek 9.1, 9.8 en 9.9, gefokt of gehouden worden: met inbegrip van: - de installatie(s) voor de bewerking of verwerking van dierlijke mest afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de installatie(s) voor de compostering van dierlijke mest afkomstig van de op die plaats geproduceerde dierlijke mest met groenafval afkomstig van de eigen inrichting en de bij de inrichting horende gronden.
a) | in een gebied ander dan woongebieden met landelijk karakter en agrarische gebieden:
1° | met plaatsen voor 20 tot en met 50 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 50 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
b) | in een woongebied met landelijk karakter:
1° | met plaatsen voor 20 tot en met 100 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 100 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
c) | in een agrarisch gebied:
1° | met plaatsen voor 20 tot en met 150 gespeende dieren, met uitzondering van konijnen | 3
2° | met plaatsen voor meer dan 150 tot en met 10.000 gespeende dieren | 2
3° | met plaatsen voor meer dan 10.000 gespeende dieren | 1 | | N
9.8. | Inrichtingen waarin pelsdieren worden gehouden, andere dan deze vermeld in rubriek 9.1 en 9.7 (vossen, marterachtigen, beverachtigen, chinchilla's en dergelijke): met inbegrip van: - de inrichtingen voor de bewerking of verwerking van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, zonder bijmenging van afval - de inrichtingen voor de compostering van dierlijke mest, afkomstig van de op die plaats geproduceerde dierlijke mest, met groenafval, afkomstig van de eigen inrichting en van de gronden die bij de inrichting horen
a) | 20 tot en met 300 dieren | 3
b) | meer dan 300 tot en met 5.000 dieren | 2 | | N
c) | meer dan 5000 dieren | 1 | | N
```

### flemish-vlarem-ii-1995 p-d5c6d60db8ebe82314cea22c (cited by lk-4c823001-9cb7-413a-903b-32e3bfbb98e5)

```text
9.9. | honden: inrichtingen waarin honden worden gehouden, inrichtingen voor het africhten van honden, hondenkennels en dergelijke:
1° | 5 tot en met 10 volwassen dieren | 3
2° | meer dan 10 volwassen dieren | 2 | | N
Art. Rubriek 10 tot 15.6. (vanaf 2026-11-03)
10. | Dranken
10.1. | mouterijen, bierbrouwerijen, alsook inrichtingen voor het bereiden van spuitwaters, frisdranken, alcoholische dranken of likeuren, cider, vruchtenwijn, schuimwijn, enzovoort, alsook drankconditioneringsbedrijven en bottelarijen, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
10.2. | spiritus- en gistfabrieken, met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N
3° | a) | meer dan 1 000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N
10.3. | [...]
```

### flemish-vlarem-ii-1995 p-3907a264618b643191ed40f2 (context by lk-4c823001-9cb7-413a-903b-32e3bfbb98e5)

```text
11. | Drukkerijen en grafische industrie: (drukken op papier, weefsel, metaal, kunststoffen enzovoort, fotografische bewerkingen, boekbinden):
11.1. | inrichtingen voor het drukken in de ruimste zin, inzonderheid hoogdruk, vlakdruk, diepdruk, flexodruk, zeefdruk, uitvlokken, fotokopie, microfilm, planafdruk, aanmaken van gedrukte schakelingen, elektronische druk, op papier, metaal, glas (behalve de versiering van hol glas), plastic, weefsel en alle andere metalen. opmerking Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt. Met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
Een individueel in een lokaal opgesteld toestel voor fotokopie, planafdruk of elektronische druk is niet ingedeeld, ook niet als de totale drijfkracht van alle dergelijk individueel opgestelde toestellen binnen een ingedeelde inrichting of een milieutechnische eenheid 5 kW of meer bedraagt.
11.2. | zetten, voorbereidingen en afwerkingen van de grafische industrie zoals het grafisch ontwerpen, het zetten en opmaken, de fotoreprografie, de clicherie, het graveren van platen en stempels, het binden, het afwerken en de veredeling, met inbegrip van labo's voor foto-ontwikkeling: met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | N | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | N | | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | N | | A
11.3. | reproductie en duplicering van audiovisuele communicatie met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | N
```

### flemish-vlarem-ii-1995 p-66cdd80be9a58f8f4dc226cf (context by lk-4c823001-9cb7-413a-903b-32e3bfbb98e5)

```text
12.3 | | ...
12.4. | inrichtingen voor het vervaardigen van elektrische en elektronische toestellen, gedrukte schakelingen, chips, zonnecellen en geleiders met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | A
12.5. | | | Shuntreactoren | 2
12.6 | de fabricage van batterijen, met uitzondering van uitsluitend assemblage, met een productiecapaciteit van:
1° 1000 tot 5000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 2
2° 5000 tot 15.000 ton batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | | B | M2 | O
3° 15.000 ton of meer batterijcellen per jaar (kathode, anode, elektrolyt, separator, omhulsel) | 1 | M,X | A | M1 | O,S
13. | Farmaceutische stoffen
13.1. | inrichtingen voor het industrieel bereiden of het formuleren van farmaceutische stoffen | 1 | M | A | M2 | A
13.2. | inrichtingen voor het conditioneren en het verpakken van farmaceutische stoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3
2° | a) | meer dan 200 kW, als de inrichting volledig is gelegen in een industriegebied | 2
b) | meer dan 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2
```

### flemish-vlarem-ii-1995 p-e1a937e271eb4082f070f297 (cited by lk-4c823001-9cb7-413a-903b-32e3bfbb98e5)

```text
13.3. | opslagplaatsen voor farmaceutische stoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 48, met een capaciteit van meer dan 10 ton | 2 | T
14. | Fotografische producten (lichtgevoelige films, platen papier enzovoort) inrichtingen voor het vervaardigen van fotografische producten met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, als de inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | | B | M2 | B
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | | B | M2 | B
15. | Garages, parkeerplaatsen en herstellingswerkplaatsen voor motorvoertuigen Voor de definitie van personenwagen wordt verwezen naar artikel 1, § 2, 44°, van het koninklijk besluit van 15 maart 1968 houdende het algemeen reglement op de technische eisen waaraan de auto's, hun aanhangwagens, hun onderdelen en hun veiligheidstoebehoren moeten voldoen. Voor de definitie van bromfietsen en motorfietsen wordt verwezen naar artikel 2.17 en artikel 2.18 van het koninklijk besluit van 1 december 1975 houdende het algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg.
15.1. | Al dan niet overdekte ruimte waarin de volgende voertuigen gestald worden:
1° | 3 tot en met 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 3
2° | meer dan 25 motorvoertuigen of aanhangwagens, die geen personenwagens, bromfietsen, motorfietsen of voertuigen zoals gedefinieerd in artikel 3, 73°, van de spoorcodex van 30 augustus 2013 zijn | 2
15.2. | andere werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden) dan de werkplaatsen, vermeld in rubriek 15.3 | 3 | | | | A
15.3. | werkplaatsen voor het nazicht, het herstellen en het onderhouden van motorvoertuigen (met inbegrip van carrosseriewerkzaamheden), met gebruik van meer dan:
1° | 10 schouwputten of hefbruggen, als de inrichting volledig is gelegen in een industriegebied | 2 | | | | A
2° | 4 schouwputten of hefbruggen, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan het industriegebied, vermeld in 1° | 2 | | | | A
15.4. | niet-huishoudelijke inrichtingen voor het wassen van motorvoertuigen en hun aanhangwagens:
1° | volledig gelegen in een industriegebied | 3
2° | volledig of gedeeltelijk gelegen in een ander gebied dan het industriegebied, vermeld in 1°, waarin:
a) | minder dan 10 motorvoertuigen en hun aanhangwagens per dag worden gewassen | 3
```

### flemish-vlarem-ii-1995 p-afccabccf53dbfaff318e710 (cited by lk-4c823001-9cb7-413a-903b-32e3bfbb98e5)

```text
b) | 10 en meer motorvoertuigen en hun aanhangwagens per dag worden gewassen | 2
15.5. | ...
15.6. | Het al dan niet overdekt stallen van geaccidenteerde voertuigen of van voertuigwrakken waarvan de opslag niet is ingedeeld in de rubriek 2.2.2, d), van:
1° | maximaal 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 3 | | | | A
2° | meer dan 25 ton geaccidenteerde voertuigen of voertuigwrakken, waarbij nooit meer dan 15 ton voertuigwrakken gestald mogen worden | 2 | | | | B
| Opmerking: Indien meer dan 15 ton voertuigwrakken gestald worden, wordt dit ingedeeld onder rubriek 2.2.2, d).
Art. Rubriek 16 tot 18.7. (vanaf 2026-11-03)
16. | Behandelen van gassen
16.1 | de productie (met inbegrip van de gasraffinage) of omzetting van gassen, cokesgas uitgezonderd:
1° gasraffinaderijen | 1 | M,X | A | M1 | O,S
2° de productie van waterstof door elektrolyse met een productiecapaciteit van: a) tot en met 1 ton per dag b) meer dan 1 ton per dag tot en met 10 ton per dag c) meer dan 10 ton per dag tot en met 50 ton per dag d) meer dan 50 ton per dag
3
2
1 | | B | M2
1 | M,X | A | M1 | O,S
3° overige, met een productiecapaciteit van: a) 1 Nm3/h tot en met 10 Nm3/h b) meer dan 10 Nm3/h tot en met 100 Nm3/h c) meer dan 100 Nm3/h
3
2
1 | | A | M2 | B
16.2. | Inrichtingen voor het niet-huishoudelijk scheiden, langs fysische weg, cokesgas uitgezonderd, van: | 1 | | A | P
```

### flemish-vlarem-ii-1995 p-c9be80d4a82f87227ffcdeb9 (context by lk-4c823001-9cb7-413a-903b-32e3bfbb98e5)

```text
Uitzondering: membraanstikstofgeneratoren en membraanfilters voor het vullen van banden en voor laboratoriumtoepassingen Opmerking: Onder "gekenmerkt door het gevarenpictogram" wordt verstaan: het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement op het etiket, of het voorkomen van een of meerdere van de gevarenpictogrammen GH501 tot en met GH509, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatiebeleid
1° gassen op basis van de etikettering niet gekenmerkt door een gevarenpictogram GH504 | 3
2° andere gassen dan vermeld in punt 1° en punt 3° | 2
3° Gassen op basis van de etikettering gekenmerkt door het gevarenpictogram GH502 of GH506 | 1 | | A | M2
16.3. | Inrichtingen voor het fysisch behandelen van gassen (samenpersen - ontspannen): Uitzondering: luchtcompressoren tijdelijk ingezet bij wegenis-, bouw- en sloopactiviteiten zijn niet ingedeeld;
1° Koelinstallaties, warmtepompen en airconditioninginstallaties, met een gezamenlijke hoeveelheid van meer dan 2000 ton CO2-equivalent | 1
2° Koelinstallaties, luchtcompressoren, warmtepompen, airconditioninginstallaties, en andere installaties voor het fysisch behandelen van gassen, met uitzondering van inrichtingen die ingedeeld zijn in rubriek 16.9, c), met een geïnstalleerde totale drijfkracht van:
| a) 5 kW tot en met 200 kW | 3
| b) meer dan 200 kW | 2 | T
3° Installaties voor de vloeibaarmaking van koolstofdioxide, inclusief bijhorende installaties voor de zuivering van koolstofdioxide, voor het vervoer van koolstofdioxidestromen voor geologische opslag | 1 | N, Yk | | M1
16.4. | inrichtingen voor het niet-huishoudelijk vullen van verplaatsbare recipiënten en voor de bevoorrading van motorvoertuigen, met uitzondering van de inrichtingen, vermeld in rubriek 16.9, met:
1° | gevaarlijke gassen, op basis van de etikettering gekenmerkt door het gevarenpictogram GHS02 ( ) of GHS06 ( ) | 1 | | B | M2
2° | andere gassen dan de gevaarlijke gassen, vermeld in punt 1° | 2
Opmerking Onder “gekenmerkt zijn door een gevarenpictogram” wordt verstaan: a) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement op het etiket b) het voorkomen van een of meer van de gevarenpictogrammen GHS01 tot en met GHS09, als etiketteringselement in hoofdstuk 2 van het veiligheidsinformatieblad.
16.5. | ontspanningsstations voor gassen, met een maximumdebiet van meer dan 20.000 Nm3/h | 1 | | B | M2
16.6. | gasautoklaven met een inhoudsvermogen van:
1° | 25 tot en met 500 l | 2 | | N
2° | meer dan 500 l | 1 | | N
16.7. | […]
16.8. | […]
```

### flemish-vlarem-ii-1995 p-4411380cae45dd9afbe2dacc (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
§ 2. De gevalideerde milieuaudit moet door de exploitant gedurende ten minste 5 jaar bewaard worden en ter beschikking gehouden van de toezichthouder.
```

### flemish-vlarem-ii-1995 p-7731d5b223eff5621f830f7f (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 4.2.2.1. (vanaf 2017-02-23)
Het onder deze afdeling bedoelde bedrijfsafvalwater, ongeacht of het in gewone oppervlak-tewateren dan wel in de openbare riolering wordt geloosd, mag binnen de in art. 1.1.2. gegeven omschrijving, geen stoffen bevatten in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, die conform bijlage 2C als gevaarlijke stof zijn te beschouwen of die behoren tot de families en groepen van stoffen vermeld in deze bijlage 2C, noch enige andere stoffen met een gehalte dat rechtstreeks of onrechtstreeks schadelijk zou kunnen zijn voor de gezondheid van de mens, van de flora of de fauna. Hetzelfde geldt eveneens voor de lozing in oppervlaktewateren van stoffen die eutrofiring van de ontvangende wateren kunnen veroorzaken.
```

### flemish-vlarem-ii-1995 p-7342487f745b6fe9297611e4 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 4.2.4.1. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-7dd52f5af161c5e386c953b0 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
4.1.12.5. (20/09/2013 - ...)
[Afdeling 4.1.13. GPBV-installaties (ing. BVR 7 juni 2013, art. 74, I: 1 september 2013)]
4.1.13.1.
4.1.13.1. (02/10/2014 - ...)
4.1.13.2.
4.1.13.2. (02/10/2014 - ...)
4.1.13.3.
4.1.13.3. (02/10/2014 - ...)
4.1.13.4.
4.1.13.4. (02/10/2014 - ...)
4.1.13.5.
4.1.13.5. (02/10/2014 - ...)
HOOFDSTUK 4.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 4.2.1. Toepassingsgebied en algemene bepalingen
4.2.1.1.
4.2.1.1. (08/04/2025 - ...)
4.2.1.2.
4.2.1.2. (08/04/2025 - ...)
4.2.1.3.
4.2.1.3. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-8c6590ee880f7a94eb9e9b61 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
4.2.1.4.
4.2.1.4. (03/11/2026 - ...)
TUSSENTITEL: LOZING VAN BEDRIJFSAFVALWATER EN KOELWATER
Afdeling 4.2.2. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat
4.2.2.1.
4.2.2.1. (23/02/2017 - ...)
Subafdeling 4.2.2.1. Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat in de gewone oppervlaktewateren [... (geschr. BVR 23 december 2011, art. 40, I: 31 maart 2012)]
4.2.2.1.1.
4.2.2.1.1. (31/03/2012 - ...)
Subafdeling 4.2.2.2. [... (opgeh. BVR 23 december 2011, art. 42, I: 31 maart 2012)]
4.2.2.2.1.
4.2.2.2.1. (31/03/2012 - ...)
4.2.2.2.2.
4.2.2.2.2. (31/03/2012 - ...)
Subafdeling 4.2.2.3. [Lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, in de openbare riolering (verv. BVR 23 december 2011, art. 43, I: 31 maart 2012)]
4.2.2.3.1.
4.2.2.3.1. (19/04/2014 - ...)
4.2.2.3.2.
4.2.2.3.2. (01/08/2008 - ...)
4.2.2.3.3.
```

### flemish-vlarem-ii-1995 p-89e4683ae3557a04d5534fc0 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
4.2.2.3.3. (01/08/2008 - ...)
Afdeling 4.2.3. Lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen bevat
4.2.3.1.
4.2.3.1. (01/01/2019 - ...)
[Afdeling 4.2.3bis. Werking en onderhoud van een koolwaterstofafscheider (ing. BVR 3 mei 2019, art. 18, I: 1 oktober 2019)]
4.2.3bis.1.
4.2.3bis.1. (01/10/2019 - ...)
4.2.3bis.2.
4.2.3bis.2. (01/10/2019 - ...)
4.2.3bis.3.
4.2.3bis.3. (01/10/2019 - ...)
4.2.3bis.4.
4.2.3bis.4. (01/10/2019 - ...)
4.2.3bis.5.
4.2.3bis.5. (01/01/2025 - ...)
Afdeling 4.2.4. Lozing van koelwater
4.2.4.1.
4.2.4.1. (23/02/2017 - ...)
TUSSENTITEL: METINGEN EN CONTROLE BIJ LOZING VAN BEDRIJFSAFVALWATER, BEMALINGSWATER, KOELWATER EN INFLUENT/EFFLUENT VAN WATERZUIVERINGSINSTALLATIES
Afdeling 4.2.5. Metingen en controle
```

### flemish-vlarem-ii-1995 p-6989e4aff26ab555d3b2a62b (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
§ 3. Voor de indelingscriteria die lager liggen dan de rapportagegrens, vermeld in artikel 4 van bijlage 4.2.5.2 van titel II van het VLAREM, geldt dat de bedrijven vergunningsplichtig zijn voor deze parameter zodra de concentratie in het afvalwater boven de rapportagegrens ligt. Als de rapportagegrens in de toekomst evolueert tot onder het indelingscriterium, geldt uiteraard het indelingscriterium.
```

### flemish-vlarem-ii-1995 p-fa3cdc80bb33c92285de2833 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
§ 4. Voor de onderstaande tabel geldt de onderstaande legende:
1° kolommen "Milieukwaliteitsnorm gemiddelde" (JG-MKN): in deze kolommen is de milieukwaliteitsnorm uitgedrukt als jaargemiddelde. Tenzij anders is aangegeven, is die van toepassing op de totale concentratie van alle isomeren;
2° kolommen "Milieukwaliteitsnorm maximum" (MAC-MKN): in deze kolommen is de milieukwaliteitsnorm uitgedrukt als maximaal aanvaardbare concentratie. Als voor de MAC-MKN "niet van toepassing" wordt aangegeven, worden de JG-MKN-waarden verondersteld bescherming te bieden tegen kortdurende verontreinigingspieken in continue lozingen, aangezien die aanzienlijk lager liggen dan de op basis van acute toxiciteit afgeleide waarden. Als voetnoot (D) van toepassing is, betekent dit dat er onvoldoende data beschikbaar waren om een MAC-MKN af te leiden;
3° kolom "Biotanorm": in deze kolom wordt de biotanorm vermeld;
4° kolom "Indelingscriterium GS": de concentratie vanaf wanneer het afvalwater beschouwd moet worden als "bedrijfsafvalwater met gevaarlijke stoffen";
5° kolom "Europese context": daarin wordt aangegeven of de stof genormeerd is vanuit Europa, en wordt vastgelegd wat de prioritaire stoffen zijn en de prioritair gevaarlijke stoffen conform lijst III van bijlage 2C;
6° PS = prioritaire stof: voor deze stoffen moeten conform artikel 1.2.2, eerste lid, 2°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 maatregelen getroffen worden die gericht zijn op progressieve vermindering;
7° PGS = prioritair gevaarlijke stof: daarvoor moeten conform artikel 1.2.2, eerste lid, 2°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 maatregelen getroffen worden met het oog op stopzetting of geleidelijke beëindiging van lozingen, emissies en verliezen;
8° VS = een aantal verontreinigende stoffen: bij de Europese richtlijn Gevaarlijke Stoffen (2006/11/EG - dat is de gecodificeerde versie van de vroegere richtlijn 76/464/EEG) werden indertijd via een aantal dochterrichtlijnen voor achttien parameters milieukwaliteitsnormen opgelegd. Tien van die stoffen zijn opnieuw opgenomen als prioritaire stof en krijgen een nieuwe norm op Europees niveau. De acht overige parameters worden niet aangeduid als prioritaire stof (en vallen dus onder "andere verontreinigende stoffen"); hun bestaande norm is overgenomen in richtlijn 2008/105/EG;
9° () = het volgnummer van de stof of stofgroep, vermeld in de richtlijnen 2008/105/EG en 2013/39/EG en overgenomen in lijst III van bijlage 2C.
10° kolom "CAS-nummer": het nummer van de stof of stofgroep volgens de CAS-nummering (Chemical Abstract Services).
| | | RIVIEREN EN MEREN | OVERGANGSWATER
CAS- nummer | Parameter | Eenheid | Milieu-kwaliteitsnorm gemiddelde (JG-MKN) | Milieu-kwaliteitsnorm maximum (MAC-MKN) | Milieu-kwaliteitsnorm gemiddelde (JG-MKN) | Milieu-kwaliteitsnorm maximum (MAC-MKN) | Biota-norm (µg/kg nat gewicht) | Indelings-criterium GS | Europese Context
gevaarlijke stoffen: organische stoffen
309-00-2 | aldrin | µg/l | Σ = 0,01 | niet van toepassing | Σ = 0,005 | niet van toepassing | | Σ = 0,01 | VS
60-57-1 | dieldrin
72-20-8 | endrin
465-73-6 | isodrin
95-85-2 | 2-amino-4-chloorfenol | µg/l | 10 | niet van toepassing | 10 | niet van toepassing | | 10
2642-71-9 | azinfos-ethyl | µg/l | 0,01 | 0,1 | 0,01 | 0,1 | | 0,01
```

### flemish-vlarem-ii-1995 p-cea91233db06dd29c3064a5c (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
86-50-0 | azinfos-methyl | µg/l | 0,002 | 0,01 | 0,002 | 0,01 | | 0,002
71-43-2 | benzeen | µg/l | 10 | 50 | 8 | 50 | | 10 | PS (4)
92-87-5 | benzidine | µg/l | 0,6 | 6 | 0,6 | 6 | | 0,6
100-44-7 | alfa-chloortolueen (benzylchloride) | µg/l | 1 | 10 | 1 | 10 | | 1
98-87-3 | alfa-alfa-dichloortolueen (benzalchloride) | µg/l | 5 | niet van toepassing | 5 | niet van toepassing | | 5
74070-46-5 | aclonifen | µg/l | 0,12 | 0,12 | 0,012 | 0,012 | | 0,12 | PS (38)
42576-02-3 | bifenox | µg/l | 0,012 | 0,04 | 0,0012 | 0,004 | | 0,012 | PS (39)
28159-98-0 | cybutryne | µg/l | 0,0025 | 0,016 | 0,0025 | 0,016 | | 0,0025 | PS (40)
52315-07-8 | cypermethrin | µg/l | 0,00008 | 0,0006 | 0,000008 | 0,00006 | | 0,00008 | PS (41)
(A) | dioxinen en dioxineachtige verbindingen | µg/l | | | | | 0,0065 (B)(C) | rapportagegrens | PGS (37)
92-52-4 | difenyl | µg/l | 2 | 10 | 2 | 10 | | 2
56-23-5 | koolstoftetra- chloride | µg/l | 12 | niet van toepassing | 12 | niet van toepassing | | 12 | VS
302-17-0 | trichlooracetal-dehyde-hydraat | µg/l | 500 | 5000 | 500 | 5000 | | 500
57-74-9 | cis-chloordaan trans-chloordaan | µg/l | Σ = 0,002 | Σ = 0,04 | Σ = 0,002 | Σ = 0,04 | | Σ = 0,002
79-11-8 | chloorazijnzuur | µg/l | 0,6 | 3 | 0,6 | 3 | | 0,6
95-51-2 | o-chlooraniline | µg/l | Σ = 1 | Σ = 5 | Σ = 1 | Σ = 5 | | Σ = 1
108-42-9 | m-chlooraniline
106-47-8 | p-chlooraniline
108-90-7 | chloorbenzeen | µg/l | 6 | 40 | 6 | 40 | | 6
97-00-7 | 1-chloor-2,4-dinitrobenzeen | µg/l | 5 | 20 | 5 | 20 | | 5
```

### flemish-vlarem-ii-1995 p-7a35ec4dea494716b8d145bf (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
12) | stoffen die een ongunstige invloed uitoefenen op de zuurstofbalans (en die kunnen worden gemeten met behulp van parameters zoals BZV en CZV)
Bijlage 2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER
2B LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN GRONDWATER (EG-richtlijn 2000/60/EG van 23 oktober 2000):
Lijst I - Families en groepen van stoffen
Lijst I omvat de afzonderlijke stoffen van de onderstaande families of groepen van stoffen, met uitzondering van de stoffen die, gezien het geringe risico van toxiciteit, persistentie en bioaccumulatie, niet geschikt voor lijst I worden geacht.
Dergelijke stoffen die, gezien de toxiciteit, de persistentie en de bioaccumulatie, geschikt zijn voor lijst II, moeten op die lijst worden opgenomen.
1. | organische halogeenverbindingen en stoffen waaruit in water dergelijke verbindingen kunnen ontstaan
2. | organische fosforverbindingen
3. | organische tinverbindingen
4. | stoffen die in of via het water een kankerverwekkende, mutagene of teratogene werking hebben
5. | kwik en kwikverbindingen
6. | cadmium en cadmiumverbindingen
7. | minerale oliën en koolwaterstoffen
8. | cyaniden
Lijst II - Families en groepen van stoffen
Lijst II omvat afzonderlijke stoffen en categorieën van stoffen van de onderstaande families en groepen van stoffen die een schadelijke werking op het grondwater zouden kunnen hebben.
1) | De volgende metalloïden en metalen, alsook verbindingen ervan: 1. | zink 2. | koper 3. | nikkel 4. | chroom 5. | lood 6. | selenium 7. | arsenicum 8. | antimoon 9 | molybdeen 10. | titaan 11. | tin 12. | barium 13 | beryllium 14. | borium 15. | uranium 16. | vanadium 17. | kobalt 18. | thallium 19. | tellurium 20. | zilver
2. | biociden en derivaten daarvan, die niet in lijst I vermeld zijn
3. | stoffen met een schadelijke werking op de smaak of de geur van het grondwater, alsook verbindingen waaruit dergelijke stoffen in het water kunnen ontstaan, en die het water ongeschikt voor menselijke consumptie kunnen maken.
4. | organische siliciumverbindingen die toxisch of persistent zijn, en stoffen waaruit dergelijke verbindingen in het water kunnen ontstaan, met uitzondering van de stoffen die biologisch onschadelijk zijn of die in het water snel worden omgezet in onschadelijke stoffen
```

### flemish-vlarem-ii-1995 p-2f86736cd593167aa248f475 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
5. | anorganische fosforverbindingen en elementair fosfor
6. | fluoriden
7. | ammoniak en nitrieten
Bijlage 2C LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU
BIJLAGE 2C.
LIJST VAN GEVAARLIJKE STOFFEN VOOR LOZING IN AQUATISCH MILIEU
(EG-richtlijn 2000/60/EG van 23 oktober 2000)
Lijst I. Families en groepen van stoffen
Lijst I omvat sommige afzonderlijke stoffen die deel uitmaken van de volgende families en groepen van stoffen die in hoofdzaak moeten worden gekozen op basis van hun toxiciteit, persistentie en bioaccumulatie, met uitzondering van de stoffen die biologisch onschadelijk zijn of die snel worden omgezet in biologisch onschadelijke stoffen:
1) | organische halogeenverbindingen en stoffen die in water dergelijke verbindingen kunnen vormen
2) | organische fosforverbindingen
3) | organische tinverbindingen
4) | stoffen en preparaten, of de afbraakproducten daarvan, waarvan is aangetoond dat ze carcinogene of mutagene eigenschappen hebben, of eigenschappen die in of via het aquatische milieu gevolgen kunnen hebben voor steroïdogene functies, schildklierfuncties, de voortplanting of andere hormonale functies
5) | persistente koolwaterstoffen en persistente en bioaccumuleerbare organische toxische stoffen
6) | cyaniden
7) | metalen en metaalverbindingen
8) | arseen en arseenverbindingen
9) | biociden en gewasbeschermingsmiddelen
10) | stoffen die rechtstreeks of onrechtstreeks schadelijk kunnen zijn voor de gezondheid van de mens, van de flora of de fauna
Lijst II. Bij naam genoemde gevaarlijke stoffen
```

### flemish-vlarem-ii-1995 p-499c57cce53305d51c239173 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
Lijst II omvat de stoffen, vermeld in artikel 3, in de kolom ‘Parameter’, van bijlage 2.3.1 van titel II van het VLAREM.
Lijst III Lijst van prioritaire stoffen op het gebied van het waterbeleid
Lijst III Lijst van prioritaire stoffen op het gebied van het waterbeleid, ter gedeeltelijke omzetting van richtlijn 2013/39/EU van het Europees Parlement en de Raad van 12 augustus 2013 tot wijziging van Richtlijn 2000/60/EG en Richtlijn 2008/105/EG wat betreft prioritaire stoffen op het gebied van het waterbeleid
LIJST VAN PRIORITAIRE STOFFEN OP HET GEBIED VAN HET WATERBELEID
Nummer | CAS-nummer (1) | EU-nummer (2) | Naam van de prioritaire stof (3) | Aangewezen alsprioritair gevaarlijke stof
(1) | 15972-60-8 | 240-110-8 | alachloor
(2) | 120-12-7 | 204-371-1 | antraceen | X
(3) | 1912-24-9 | 217-617-8 | atrazine
(4) | 71-43-2 | 200-753-7 | benzeen
(5) | n.v.t. | n.v.t. | gebromeerde difenylethers | X (4)
(6) | 7440-43-9 | 231-152-8 | cadmium en cadmiumverbindingen | X
(7) | 85535-84-8 | 287-476-5 | chlooralkanen C 10-13 | X
(8) | 470-90-6 | 207-432-0 | chloorfenvinfos
(9) | 2921-88-2 | 220-864-4 | chloorpyrifos (chloorpyrifosethyl)
(10) | 107-06-2 | 203-458-1 | 1,2-dichloorethaan
(11) | 75-09-2 | 200-838-9 | dichloormethaan
(12) | 117-81-7 | 204-211-0 | di(2-ethylhexyl)ftalaat (DEHP) | X
(13) | 330-54-1 | 206-354-4 | diuron
(14) | 115-29-7 | 204-079-4 | endosulfan | X
(15) | 206-44-0 | 205-912-4 | fluoranteen
```

### flemish-vlarem-ii-1995 p-c4880f4c17af41a37506e2ed (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
(16) | 118-74-1 | 204-273-9 | hexachloorbenzeen | X
(17) | 87-68-3 | 201-765-5 | hexachloorbutadieen | X
(18) | 608-73-1 | 210-168-9 | hexachloorcyclohexaan | X
(19) | 34123-59-6 | 251-835-4 | isoproturon
(20) | 7439-92-1 | 231-100-4 | lood en loodverbindingen
(21) | 7439-97-6 | 231-106-7 | kwik en kwikverbindingen | X
(22) | 91-20-3 | 202-049-5 | naftaleen
(23) | 7440-02-0 | 231-111-4 | nikkel en nikkelverbindingen
(24) | n.v.t. | n.v.t. | nonylfenolen | X (5)
(25) | n.v.t. | n.v.t. | octylfenolen (6)
(26) | 608-93-5 | 210-172-0 | pentachloorbenzeen | X
(27) | 87-86-5 | 201-778-6 | pentachloorfenol
(28) | n.v.t. | n.v.t. | polycyclische aromatische koolwaterstoffen (PAK) (7) | X
(29) | 122-34-9 | 204-535-2 | simazine
(30) | n.v.t. | n.v.t. | tributyltinverbindingen | X (8)
(31) | 12002-48-1 | 234-413-4 | trichloorbenzenen
(32) | 67-66-3 | 200-663-8 | trichloormethaan (chloroform)
(33) | 1582-09-8 | 216-428-8 | trifluraline | X
(34) | 115-32-2 | 204-082-0 | dicofol | X
(35) | 1763-23-1 | 217-179-8 | perfluoroctaansulfonzuur en de derivaten ervan (PFOS) | X
```

### flemish-vlarem-ii-1995 p-4140b83a8ad20e7b1d9dadf6 (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 2.3.6.2. (vanaf 2019-01-01)
Overeenkomstig de bepalingen van de Richtlijn 91/271/EEG:
- worden de controlegegevens met betrekking tot de naleving van de door dit reglement aan stedelijke water-zuiveringsinstallaties gestelde eisen bewaard en binnen 6 maanden na ontvangst van een verzoek daartoe door de Vlaamse Milieumaatschappij via de geëigende kanalen ter beschikking gesteld van de EU-Commissie;
- wordt door de Vlaamse Milieumaatschappij via de geëigende kanalen aan de EU-Commissie uiterlijk op 1 januari 1996 informatie verstrekt over het programma dat voor de tenuitvoerlegging van de Richtlijn 91/271/EEG inzake de behandeling van stedelijk afvalwater dient opgesteld.
- dient de Vlaamse Milieumaatschappij om de twee jaar een rapport te publiceren over de situatie inzake de afvoer van stedelijk afvalwater en slib in het Vlaamse Gewest. De in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap moet hiertoe aan de Vlaamse Milieumaatschappij de nodige informatie betreffende de afvoer van slib verstrekken. Deze rapporten worden be-schikbaar gehouden voor overmaking aan de Commissie.
- stelt de Vlaamse Milieumaatschappij om de twee jaar het programma voor de behandeling van stedelijk afvalwater voor het Vlaamse Gewest op overeenkomstig de tabellen in Beschikking 93/481/EU. Deze informatie wordt conform artikel 17 van de richtlijn via de geigende kanalen aan de Commissie ter beschikking gesteld telkens uiterlijk op 30 juni en het volgende programma uiterlijk op 30 juni 1996.
- moet de Vlaamse Milieumaatschappij het net voor het meten van de waterkwaliteit van de oppervlaktewateren permanent afstemmen op de lozingen van de zuiveringsinstallaties en op de rechtstreekse lozingen van bedrijven wan-neer mag worden verwacht dat het ontvangende milieu significant zal worden benvloed, en dit indien het lozingen betreft van installaties die tenminste 4.000 i.e. vertegenwoordigen (onder rechtstreekse lozing wordt verstaan elke lo-zing die niet via openbare waterzuiveringssystemen in ontvangende wateren wordt geloosd).
- organiseert de Vlaamse Milieumaatschappij, indien het Vlaams Gewest in kennis wordt gesteld van een nadelige beïnvloeding van wateren die onder de jurisdictie van een Lidstaat van de EU of de bevoegdheid van het Brusselse Hoofdstedelijk Gewest of het Waalse Gewest vallen door lozingen van stedelijk afvalwater uit het Vlaamse Gewest, het nodige overleg om na te gaan om welke lozingen het gaat en welke maatregelen aan de bron moeten worden genomen om de getroffen wateren te beschermen.
- worden alle oppervlaktewateren van het Vlaamse Gewest overeenkomstig art. 5, lid 1 van Richtlijn 91/271/EEG aan-geduid als "kwetsbaar gebied". In het Vlaamse Gewest worden geen "minder kwetsbare gebieden" als bedoeld in art. 6, lid 1 van dezelfde Richtlijn, aangewezen.
- wordt op het gehele grondgebied van het Vlaamse Gewest een minimumpercentage van de vermindering van de totale vracht voor de totaliteit van de openbare waterzuiveringsinstallaties vastgelegd van tenminste 75 % voor de totale fosfor en tenminste 75 % voor de totale stikstof.
- indien de in artikel 2.6.1.1.1. van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018 bedoelde vennootschap gebruik wenst te maken van de uitzonderingsbepaling opgenomen in voetnoot (5) bij bijlage 5.3.1.a. van titel II van het VLAREM, is deze vennootschap gelast op basis van een wetenschappelijke studie aan te tonen dat hiermee op jaarbasis hetzelfde beschermingsniveau wordt verkregen; in dit geval stelt de Vlaamse Mi-lieumaatschappij, via de geëigende kanalen, de Commissie hiervan in kennis.
```

### flemish-vlarem-ii-1995 p-3d112a522461e64f6d17efe1 (cited by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 4.2.3.1. (vanaf 2019-01-01)
1° Onverminderd de in dit besluit vastgestelde emissiegrenswaarden dient de lozing van gevaarlijke stoffen van bijlage 2C maximaal te worden voorkomen door de toepassing van de beste beschikbare technieken.
2° Voor de lozing van bedrijfsafvalwater dat één of meer gevaarlijke stoffen van bijlage 2C bevat gelden dezelfde algemene emissiegrenswaarden als in de Afdeling 4.2.2. voorgeschreven voor de lozing van bedrijfsafvalwater dat geen gevaarlijke stoffen bevat, behoudens het bepaalde onder 3° hierna.
3° Van de gevaarlijke stoffen als bedoeld in bijlage 2C, mogen in concentraties hoger dan de indelingscriteria, vermeld in de kolom « indelingscriterium GS (gevaarlijke stoffen) » van artikel 3 van bijlage 2.3.1, enkel die stoffen worden geloosd waarvoor in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit emissiegrenswaarden zijn vastgesteld overeenkomstig het bepaalde in art. 2.3.6.1.
Deze emissiegrenswaarden bepalen:
a) de in de lozingen toelaatbare maximumconcentratie van een stof; in geval van verdunning moet de in dit besluit voor bedoelde stof vastgestelde emissiegrenswaarde worden gedeeld door de verdunningsfactor;
b) de in de lozingen toelaatbare maximumhoeveelheid van een stof tijdens een of meer bepaalde perioden; zo nodig kan deze hoeveelheid bovendien worden uitgedrukt in een gewichtseenheid van de verontreinigende stof per eenheid van het element dat kenmerkend is voor de verontreinigende werkzaamheid (bijvoorbeeld gewichtseenheid per grondstof of per eenheid produkt).
c) als het geloosde bedrijfsafvalwater afkomstig is van het gebruik van gewoon oppervlaktewater of van grondwater of van water bestemd voor menselijke consumptie als vermeld in artikel 2.1.2, 32°, van het decreet van 18 juli 2003 betreffende het integraal waterbeleid, gecoördineerd op 15 juni 2018, kunnen de emissiegrenswaarden, vermeld in punt a) en b), vermeerderd worden met het gehalte of de hoeveelheid in het opgenomen water, als dat principe vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit bijkomend aan de opgelegde norm.
```

### flemish-vlarem-ii-1995 p-9b5a378b2a2061b2b0f0841c (context by lk-4cc88f44-1e63-4c0c-b51a-a86728784161)

```text
ART. 5.2.1.4. (vanaf 2019-01-01)
```

### flemish-vlarem-ii-1995 p-c39c298723d08d9be2fb5b34 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§ 9. De afwatering van de beëindigde stortvakken gebeurt zo dat het regenwater zonder te worden verontreinigd kan afvloeien of worden weggepompt.
```

### flemish-vlarem-ii-1995 p-2ab328d4b08fb733dae4bd93 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.1.3.8. (vanaf 2017-02-23)
Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, bedraagt de afstand tussen de houders onderling ten minste 0,5 m en tussen de houders en de binnenwanden van de inkuiping of de onderkant van de dammen ten minste de helft van de hoogte van de houders.
Deze laatste verplichting vervalt:
1° bij opslag van gevaarlijke vloeistoffen in dubbelmantelhouders of houders met ringmantel of een gelijkwaardige afscherming, die er voor zorgt dat eventuele lekvloeistof binnen de inkuiping terechtkomt, of
2° bij opslag van brandbare vloeistoffen met een vlampunt van meer dan 100 °C of extra zware stookolie, ongeacht het vlampunt, en een voldoende viscositeit waardoor de eventuele lekvloeistof binnen de inkuiping terechtkomt.
```

### flemish-vlarem-ii-1995 p-04b9574253140d50a1312347 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.2.3.3. (vanaf 2017-02-23)
```

### flemish-vlarem-ii-1995 p-f9fb10f1e3e08219f3e41c81 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
ART. 5.6.1.1.1. (vanaf 2015-06-01)
```

### flemish-vlarem-ii-1995 p-3635f90ffdd36990cb507b64 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§1. Deze afdeling is van toepassing op de opslagplaatsen voor brandbare vloeistoffen zoals ingedeeld in rubriek 6.4 van de indelingslijst. <?xml:namespace prefix = o ns = "urn:schemas-microsoft-com:office:office" />
```

### flemish-vlarem-ii-1995 p-deeabd71f8da32adc8be24fc (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
§2. De kortstondige opslag samenhangend met het vervoer over de weg, per spoor, over binnenwateren of zeewateren of door de lucht, met inbegrip van laden en lossen en de overbrenging naar of van een andere tak van vervoer in havens, op kaden of in spoorwegemplacementen is niet onderworpen aan de voorschriften van dit besluit.
Wanneer de vloeistoffen, vermeld in dit besluit, echter worden opgeslagen in opslagplaatsen die gelegen zijn in havens, langs kaden of spoorwegemplacementen en die bestemd zijn om regelmatig dergelijke vloeistoffen kortstondig op te slaan, dan zijn deze opslagplaatsen wel onderworpen aan de voorschriften van dit besluit.
```

### flemish-vlarem-ii-1995 p-8a3f2bbbb5eb8d9759824ae6 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
5. | Pesticiden (biociden en gewasbeschermingsmiddelen)
5.1. | inrichtingen voor het bereiden of het formuleren van pesticiden | 1 | G,M | A | M2 | B
5.2. | inrichtingen voor het verpakken van pesticiden | 2 | G | | | B
5.3. | opslagplaatsen, met uitzondering van de opslagplaatsen, vermeld in rubriek 17 en 48, voor pesticiden van:
1° | a) | meer dan 0,5 ton tot en met 1 ton | 3
| b) | meer dan 1 ton tot en met 2 ton | 3 | | | | A
2° | meer dan 2 ton | 2 | G,T | | | A
5.4. | [...]
5.5. | fabricage van pesticiden (Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.) | 1 | G,M,X | A | M1 | B,S
5.6. | inrichtingen voor het schoonmaken van apparatuur, met uitzondering van hand- en rugspuitapparatuur, voor de toepassing van gewasbeschermingsmiddelen, die horen bij een inrichting voor de opslag en het behandelen van restvloeistoffen | 2 | G,T
6. | Brandstoffen en brandbare vloeistoffen
6.1. | inrichtingen voor het mechanisch behandelen en verwerken van vaste brandstoffen met een geïnstalleerde totale drijfkracht van:
1° | a) | 5 kW tot en met 200 kW, alsde inrichting volledig is gelegen in een industriegebied | 3 | | | | O
b) | 5 kW tot en met 100 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 3 | | | | O
2° | a) | meer dan 200 kW tot en met 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 2 | T | | | A
b) | meer dan 100 kW tot en met 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 2 | T | | | A
3° | a) | meer dan 1000 kW, als de inrichting volledig is gelegen in een industriegebied | 1 | T | B | M2 | A
b) | meer dan 500 kW, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied | 1 | T | B | M2 | A
6.2. | opslagplaatsen voor vaste brandstoffen, met uitzondering van de opslagplaatsen, vermeld in rubriek 19.6 en rubriek 48:
1° | in woon- en woonuitbreidingsgebieden, opslagplaatsen met een capaciteit van meer dan 5 ton en met een oppervlakte van:
```

### flemish-vlarem-ii-1995 p-44e9973dcf21be4c7b1a2020 (cited by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
a) | maximaal 2,5 ha | 2 | | | | O
b) | meer dan 2,5 ha | 1 | | B | M2 | A
2° | in andere gebieden, opslagplaatsen met een capaciteit van meer dan 20 ton en met een oppervlakte van:
a) | maximaal 10 ha | 2 | | | | O
b) | meer dan 10 ha | 1 | | B | M2 | A
6.3. | [...]
6.4. | opslagplaatsen voor brandbare vloeistoffen met een totale opslagcapaciteit van:
| 1° | 200 l tot en met 50.000 l uitgezonderd de gezamenlijke opslag van minder dan 5 ton gasolie, diesel, lichte stookolie en gelijkaardige brandstoffen bij de woonfunctie van een onroerend goed dat hoofdzakelijk als woongelegenheid wordt gebruikt | 3
| 2° | meer dan 50.000 l tot en met 5.000.000 l | 2 | | | | A*
| 3° | meer dan 5.000.000 l | 1 | | B | M2 | B*
6.5. | brandstofverdeelinstallaties voor motorvoertuigen, namelijk installaties voor het vullen van brandstoftanks van motorvoertuigen met vloeibare koolwaterstoffen, bestemd voor de voeding van de erop geïnstalleerde motor(en):
1° | inrichtingen met maximaal 2 verdeelslangen | 3
2° | overige inrichtingen | 2 | | B | | B
7. | Chemicaliën (zie ook rubriek 17)
7.1. | Inrichtingen of activiteiten die niet elders ingedeeld zijn voor de productie of behandeling van organische of anorganische chemicaliën, waarbij gebruikgemaakt wordt van:· · distillatie · extractie · solvatie · menging met een jaarcapaciteit:
1° | tot en met 1000 ton | 3 | | | | B
2° | van meer dan 1000 ton tot en met 10.000 ton | 2 | G | | | B
3° | van meer dan 10.000 ton | 1 | G,M | A | M2 | B
7.2. | [...]
7.3. | [...]
```

### flemish-vlarem-ii-1995 p-38541cd67662003d455be2d0 (context by lk-4f7cfb1f-13ec-4bc0-82b9-b2f64f9e3c14)

```text
7.4. | [...]
7.5. | [...]
7.6. | [...]
7.7. | [...]
7.8. | [...]
7.9. | [...]
7.10. | [...]
7.11. | De fabricage van: (Er kan een overlapping zijn met de deelrubrieken van rubriek 7, 13 en 38. Onder fabricage in de zin van deze rubriek wordt verstaan de fabricage van de stoffen of groepen van stoffen, vermeld in deze rubriek, op industriële schaal door chemische of biologische omzetting.)
1° | organisch-chemische producten, zoals:
| a) | eenvoudige koolwaterstoffen (lineaire of cyclische, verzadigde of onverzadigde, alifatische of aromatische) | 1 | G,M,X | A | M1 | B,S
| b) | zuurstofhoudende koolwaterstoffen, zoals alcoholen, aldehyden, ketonen, carbonzuren, esters en mengsels van esters, acetaten, ethers, peroxiden, epoxyharsen | 1 | G,M,X | A | M1 | B,S
| c) | zwavelhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| d) | stikstofhoudende koolwaterstoffen, zoals aminen, amiden, nitroso-, nitro- en nitraatverbindingen, nitrillen, cyanaten, isocyanaten | 1 | G,M,X | A | M1 | B,S
| e) | fosforhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| f) | halogeenhoudende koolwaterstoffen | 1 | G,M,X | A | M1 | B,S
| g) | Organometaalverbindingen | 1 | G,M,X | A | M1 | B,S
| h) | kunststofmaterialen (polymeren, kunstvezels, cellulosevezels) | 1 | G,M,X | A | M1 | B,S
| i) | synthetische rubber | 1 | G,M,X | A | M1 | B,S
| j) | kleurstoffen en pigmenten | 1 | G,M,X | A | M1 | B,S
| k) | tensioactieve stoffen en tensiden | 1 | G,M,X | A | M1 | B,S
```

### flemish-vlarem-ii-1995 p-a2300d3a73ff4ef366d18961 (context by lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6)

```text
§1. De exploitant staat in voor het toezicht op de laad- en losactiviteiten van kunststof granulaat op de ingedeelde inrichting of activiteit en zorgt ervoor dat bij het verlaten van de ingedeelde inrichting of activiteit:
1° de laadruimte van de container of trailer van het voertuig veegschoon is na het lossen;
2° het laadcompartiment van het voertuig goed afgesloten is om verliezen te voorkomen;
3° de buitenkant van het voertuig vrij is van kunststof granulaat.
De exploitant verzamelt de restladingen kunststof granulaat en het veegvuil in een recipiënt dat daarvoor is bestemd. Als dat mogelijk is, worden de restladingen kunststof granulaat en het veegvuil opnieuw ingezet als grondstof. Als de restladingen kunststof granulaat en het veegvuil niet opnieuw als grondstof kunnen worden ingezet, worden ze opgehaald en afgevoerd conform de regelgeving over afvalstoffen.
```

### flemish-vlarem-ii-1995 p-a4f55eb337eb0996be2c044a (cited by lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6)

```text
ART. 5.6.1.1.10. (vanaf 2025-01-01)
Met betrekking tot het vullen van de vaste houders en tankwagens gelden de volgende regels:
1° de nodige maatregelen worden getroffen om het morsen van brandbare vloeistoffen en verontreiniging van de bodem, het grond- en oppervlaktewater te voorkomen;
2° de soepele slang, die dient voor het bevoorraden, wordt door een toestel met schroefkoppeling of een gelijkwaardig systeem met de opening van de houder of van de kanalisatie verbonden;
3° elke vulverrichting gebeurt onder het toezicht van de exploitant of zijn aangestelde; dit toezicht wordt zo georganiseerd dat de vuloperatie kan gecontroleerd worden en in geval van een incident onverwijld kan worden ingegrepen;
4° om overvulling te voorkomen, wordt bij de vaste houders in een van de volgende systemen tegen overvulling voorzien conform bijlage 5.17.7, die bij dit besluit is gevoegd:
a) een overvulwaarschuwingssysteem met een akoestisch signaal dat verwittigt zodra de te vullen houder voor 95% is gevuld, en dat hoorbaar is voor de leverancier. Het voormelde systeem kan mechanisch of elektronisch zijn. Een houder die is geplaatst voor 1 januari 2025, met alleen een alarmfluit als waarschuwingssysteem is maar afdoende tot en met 31 december 2027 om te voldoen aan deze bepaling;
b) een overvulbeveiligingssysteem waarbij de vloeistoftoevoer automatisch wordt afgesloten zodra de te vullen houder voor maximaal 98% is gevuld. Het voormelde systeem kan mechanisch of elektronisch zijn;
5° elke houder wordt voorzien van een mogelijkheid tot peilmeting;
6° de standplaats van de tankwagen of -wagon, de zones waar de vul- en lospunten van de vaste houders gegroepeerd zijn, en de vulzones bij de verdeelinstallatie bevinden zich altijd op het terrein van de inrichting, zijn voldoende draagkrachtig en bestand tegen de vloeistoffen die er verladen worden. Om gelekte vloeistoffen te kunnen opvangen en afvoeren, en brandverspreiding tegen te gaan, zijn de voormelde zones op de volgende wijze uitgerust:
a) de standplaats van de tankwagen of -wagon voor het vullen van de vaste houders is uitgerust met een vaste vloeistofdichte zone van minimaal 8 m² waarboven de pompen van de tankwagen of -wagon en de aansluitingen tussen de tankwagen of -wagon en de leidingen naar de vul- en lospunten zich moeten bevinden. De voormelde vaste vloeistofdichte zone wordt duidelijk en onuitwisbaar gemarkeerd, behalve als de volledige standplaats van de tankwagen of -wagon vloeistofdicht is ingericht. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
b) de volledige standplaats van de tankwagen of -wagon voor het vullen van de tankwagen of -wagon is uitgerust met een vaste vloeistofdichte zone. De voormelde vaste vloeistofdichte zone is voorzien van de nodige hellingen en eventueel opstaande randen, zodat alle gelekte vloeistoffen afvloeien naar een opvangsysteem, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
c) als de vul- en lospunten van de vaste houders zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden, is die zone rond de vul- en lospunten voorzien van een vaste vloeistofdichte voorziening;
d) eventuele koppelingen van leidingen tussen de tankwagen of -wagon en de vul- en lospunten zijn voorzien van een vloeistofdichte voorziening, wanneer deze zich buiten de inkuiping en buiten de vaste vloeistofdichte zone bevinden;
e) de vulzones bij de verdeelinstallatie zijn vloeistofdicht uitgevoerd;
f) de opgevangen vloeistoffen worden verwijderd conform de reglementaire bepalingen, met name over de verwijdering van afvalstoffen;
g) naargelang de eigenschappen van de opgeslagen producten en de manier en frequentie van verladen bepaalt de exploitant de capaciteit en inrichting van het opvangsysteem, en treft de exploitant de nodige bijkomende maatregelen ter bescherming van mens en milieu, rekening houdend met de bepalingen, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd;
7° afdoende maatregelen worden getroffen voor het handhaven van de opslag bij atmosferische druk;
Het ondergronds verluchtings- en dampterugvoerleidingwerk voldoet aan dezelfde eisen als het overige leidingwerk; het bovengronds geïnstalleerd verluchtingsleidingwerk is bovendien mechanisch voldoende sterk;
8° een houder kan niet gevuld worden met een andere vloeistof dan de vloeistof waarvoor de houder is ontworpen, tenzij na een onderzoek conform bijlage 5.17.2, die bij dit besluit is gevoegd, door een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen, of door een bevoegd deskundige is bewezen dat die houder geschikt is en dat de installatie voldoet aan de voorschriften, vermeld in dit besluit.
```

### flemish-vlarem-ii-1995 p-58194de3c671807a6bd4c83c (context by lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6)

```text
In afwijking van het eerste lid, 6°, kunnen gelijkwaardige voorzieningen of maatregelen in de omgevingsvergunning worden toegelaten.
Het eerste lid, 6°, is niet van toepassing op:
1° opslagplaatsen die uitsluitend bestemd zijn voor de verwarming van gebouwen;
2° opslagplaatsen van brandbare vloeistoffen die in klasse 3 zijn ingedeeld.
```

### flemish-vlarem-ii-1995 p-9c9bd04ff698539b79e9b087 (cited by lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6)

```text
ART. 5.6.1.1.11. (vanaf 2025-01-01)
Het systeem tegen overvulling wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd systeem tegen overvulling wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.7, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde systemen tegen overvulling kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.7, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwd systeem tegen overvulling over een verklaring van conformiteit conform bijlage 5.17.7, die bij dit besluit is gevoegd.
Op elk systeem tegen overvulling wordt een kenplaat aangebracht conform bijlage 5.17.7, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-c6a3338c6e1a5a4193a5d705 (context by lk-4fb45f9d-1fb6-4fa5-9d13-2cf5b3751ea6)

```text
ART 5.6.1.1.14. (vanaf 2025-01-01)
Het permanente lekdetectiesysteem wordt vervaardigd conform een code van goede praktijk als vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van een afzonderlijk gebouwd lekdetectiesysteem wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt over het verslag van de controle op de bouw, vermeld in bijlage 5.17.3, die bij dit besluit is gevoegd.
De controle op de bouw van in serie gebouwde lekdetectiesystemen kan worden beperkt tot één prototypekeuring per model en wordt uitgevoerd conform bijlage 5.17.3, die bij dit besluit is gevoegd. De exploitant beschikt voor elk in serie gebouwde lekdetectiesysteem over een verklaring van conformiteit conform bijlage 5.17.3, die bij dit besluit is gevoegd.
Op elk lekdetectiesysteem wordt een kenplaat aangebracht conform bijlage 5.17.3, die bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-1995 p-88ac6cdbf5634a15a1417559 (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
Artikel 6.3.0.2, 6.3.0.3 en 6.3.0.4 zijn niet van toepassing bij muziekactiviteiten in openlucht als een toelating is verkregen van het college van burgemeester en schepenen voor die muziekactiviteit als vermeld in artikel 6.7.3, § 3. Die uitzondering geldt alleen voor lichtbronnen die worden gebruikt voor het optreden en, als dat nodig is, voor de testperiodes die nodig zijn om de lichtbronnen voorafgaand aan de muziekactiviteit af te stellen.
De lichtbronnen worden zo afgesteld dat ze maximaal de doelzone voor het podium verlichten en naburige percelen en panden niet aanstralen. Het is verboden het luchtruim met sky-tracers, zoeklichten of vergelijkbare armaturen te verlichten.
```

### flemish-vlarem-ii-1995 p-7031adb5640329e6c78901f1 (cited by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART 6.9.1.1bis. (vanaf 2019-10-01)
De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden.
```

### flemish-vlarem-ii-1995 p-c67e0db8ea46bb7d9310854e (context by lk-5023e19c-639d-49f0-9051-89ff3c3ce65b)

```text
ART 6.9.1.1ter. (vanaf 2019-10-01)
Het is verboden grondwaterwinningen en boringen, met uitzondering van peilputten, aan te leggen of te gebruiken als deze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones.
```

### flemish-vlarem-ii-1995 p-807c9b4f2b37d04fbf5e4f9e (context by lk-520fbb18-1918-4184-bf77-6ad9652188d7)

```text
ART. 4.1.5.3. (vanaf 2013-09-20)
Als de zuiveringstechnische voorzieningen van een inrichting wegens storing of enige andere oorzaak uitvallen, of als om enige andere reden de emissie- of immissienormen worden overschreden, brengt de exploitant de toezichthouder daarvan onverwijld op de hoogte.
```

### flemish-vlarem-ii-1995 p-e40ba8319afc6f0d3790d8be (cited by lk-520fbb18-1918-4184-bf77-6ad9652188d7)

```text
ART. 4.1.7.3. (vanaf 2013-09-20)
Verwijderen van gemorste verontreinigende stoffen
Met behoud van de toepassing van afdeling 4.1.12 moeten gemorste, al dan niet verdunde, verontreinigende stoffen verwijderd overeenkomstig de van toepassing zijnde reglementering.
```

### flemish-vlarem-ii-1995 p-32d1b431df1f0da22c14111f (context by lk-520fbb18-1918-4184-bf77-6ad9652188d7)

```text
ART. 4.1.7.4. (vanaf 2013-09-20)
...
```

