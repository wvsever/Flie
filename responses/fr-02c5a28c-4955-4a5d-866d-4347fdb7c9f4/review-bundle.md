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
  "detail": "run by the remote factory executor at 4a307a8d53511cb19265449725d05e976f7f1abd"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.3,
  "detail": "run by the remote factory executor at 4a307a8d53511cb19265449725d05e976f7f1abd"
 }
]
```

## lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee

- inputSha256: `d8a8bde9b47e8c0257008af88fec5bd9b18884d66237fabba04682065a4f509c`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-1995/p-78cb4f9a8cb1a88e68c8660a (context), flemish-vlarem-ii-1995/p-d6462a4e2b1c2cccaa5a5bd2 (cited), flemish-vlarem-ii-1995/p-e314e1aae33aa11d42d45f08 (context), flemish-vlarem-ii-1995/p-b1247c6feb969ab80e2f4e4b (context), flemish-vlarem-ii-1995/p-324cd789d45b6f698ef64d1a (cited), flemish-vlarem-ii-1995/p-a524a4fb5ada49b4727ecf03 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-3ba592917dcd3eb053426351 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-9825f35ee96adeca1327b5db (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-e39b26cf2f02b4a79eb32008 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-25d46c1aa5c1bdd5a1479d0e (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-ab93d0fba0dbc9eab3c3fa41 (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-f51e28b1c59c89e6b9f01a10 (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-0e91d2cbf37216562c5d112d (context), flemish-environment-agriculture-amendment-decree-2019-05-03/p-c61c841647ac93461b6b400e (cited), flemish-environment-agriculture-amendment-decree-2019-05-03/p-e0192d1e9090e499022cbdb4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee","kind":"obligation","title":"VLAREM II art. 5.32.8.2.2.1 (version from 1 October 2019; subsection 5.32.8.2.2, hot whirlpools, rubric 32.8): the text reads that the bottom of a swimming pool ('zwembad') permitted or acknowledged after 1 October 2019 is slip-resistant; whether it governs hot whirlpools (its placement) or every swimming pool as defined in art. 1.1.2, which excludes hot whirlpools (its wording), is unresolved and left to a human decision","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6462a4e2b1c2cccaa5a5bd2","versionStart":"2019-10-01","quote":"ART 5.32.8.2.2.1. (vanaf 2019-10-01)"},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-d6462a4e2b1c2cccaa5a5bd2","versionStart":"2019-10-01","quote":"De bodem van een zwembad dat vergund of geakteerd is na 1 oktober 2019, is slipwerend."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-324cd789d45b6f698ef64d1a","versionStart":"2024-03-09","quote":"Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld."},{"id":"e4","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-9825f35ee96adeca1327b5db","quote":"Art. 2. In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne"},{"id":"e5","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-ab93d0fba0dbc9eab3c3fa41","quote":"Vaste baden, open zwemgelegenheden en zones voor waterrecreatie (afdeling 5.32.8)"},{"id":"e6","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-ab93d0fba0dbc9eab3c3fa41","quote":"b) zwembaden, al dan niet overdekt: de andere circulatiebaden dan natuurlijke zwembaden, hot whirlpools en therapiebaden;"},{"id":"e7","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-ab93d0fba0dbc9eab3c3fa41","quote":"c) hot whirlpools: de circulatiebaden die voorzien zijn van zitbanken met een maximale diepte van één meter"},{"id":"e8","sourceId":"flemish-environment-agriculture-amendment-decree-2019-05-03","passageId":"p-c61c841647ac93461b6b400e","quote":"Art. 306. Dit besluit treedt in werking op 1 oktober 2019."}],"actor":{"text":"The operator of a classified bath within section 5.32.8 (rubric 32.8).","evidenceIds":["e3"]},"action":{"text":"The bottom of the bath concerned, permitted or acknowledged after 1 October 2019, is slip-resistant; which bath is concerned is unresolved (see limitations).","evidenceIds":["e2"]},"conditions":[{"text":"Section 5.32.8 applies to the installations of rubric 32.8 of the classification list, except installations attached to hotels or apartment buildings that are not open to the public (art. 5.32.8.1.1).","evidenceIds":["e3"]},{"text":"Permitted or acknowledged (vergund of geakteerd) after 1 October 2019.","evidenceIds":["e2"]},{"text":"Defined terms for section 5.32.8 (art. 1.1.2, inserted by art. 2 of the Flemish government decree of 3 May 2019, in force on 1 October 2019 under its art. 306): 'zwembaden', covered or not, are the circulation baths other than natural swimming pools, hot whirlpools and therapy baths; 'hot whirlpools' are circulation baths fitted with seats, with a maximum depth of one metre (with further criteria). Art. 5.32.8.2.2.1 uses the defined term 'zwembad'; see limitations for the open interpretation.","evidenceIds":["e4","e5","e6","e7","e8"]}],"timing":[{"text":"Applies to baths permitted or acknowledged after 1 October 2019; article version from 1 October 2019.","evidenceIds":["e1","e2"]}],"limitations":["Source: VLAREM II (Flemish government decree of 1 June 1995, numac 1995035883), Codex Vlaanderen open-data copy converted to plain text (flemish-vlarem-ii-1995); the passages carry no version ID. Force (LR5 improvement 2026-12-24): the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 5.32.8.2.2.1 only as '01/10/2019 - ...' and art. 5.32.8.1.1 as '09/03/2024 - ...' in its table of contents with no other version, and its text of these provisions is the same as in flemish-vlarem-ii-1995 (compared with soft hyphens disregarded); a consolidation is not the Belgian Official Gazette, whose texts were not read.","Open interpretation, for human decision: art. 5.32.8.2.2.1 is the first article under 'Onderafdeling 5.32.8.2.2. Hot whirlpools', heading 'Architectonische normen', and its neighbours (arts. 5.32.8.2.2.2 to 5.32.8.2.2.4) concern hot whirlpools, while swimming pools, therapy baths and natural pools have their own slip-resistance rule for the shallow part down to 1.35 m in art. 5.32.8.2.1.2 § 2 (stated in lk-19189dfb-c7fd-4f1e-a975-84746416710a). Against that placement stands the wording: art. 1.1.2 defines 'zwembaden' for section 5.32.8 as the circulation baths other than natural swimming pools, hot whirlpools and therapy baths, and defines hot whirlpools as a separate kind of circulation bath (wording of the decree of 3 May 2019, art. 2, in force on 1 October 2019; the archived consolidated versions of art. 1.1.2 from 3 November 2026 in flemish-vlarem-ii-1995 and from 12 December 2026 in flemish-vlarem-ii-art-1-1-2-2026-12-12 have the same wording of these two definitions; versions in between were not read). Art. 5.32.8.2.2.2, in the same subsection, also uses 'zwembad' for a bath other than the hot whirlpool ('is de hot whirlpool altijd aangesloten op een waterbehandelingssysteem dat deel uitmaakt van een inrichting met een zwembad', flemish-vlarem-ii-1995, p-e314e1aae33aa11d42d45f08). Two readings: (a) it applies to hot whirlpools permitted or acknowledged after 1 October 2019, which requires setting aside the defined term 'zwembad'; (b) it applies, as the defined term reads, to every swimming pool within that definition permitted or acknowledged after 1 October 2019, over the whole bottom, and not to hot whirlpools. The placement supports (a); the defined wording supports (b). The minister's report to the Flemish Government published with the decree of 3 May 2019 (flemish-environment-agriculture-amendment-decree-2019-05-03, p-f31e80b87638e65549cb8d17) explains arts. 5.32.8.2.1.2 § 2, 5.32.8.2.2.1 and 5.32.8.3.1 as imposing 'voor de nieuwe dompelbaden en de nieuwe hot whirlpools de bodem van het zwembad slipwerend'; that report is explanatory material, not binding text, and does not change the article's wording. No corrigendum, court decision or authoritative interpretation was read. Flie must not apply either reading as a rule, nor infer an exemption, until a human decides.","LR5 improvement 2026-12-24 (split from lk-e84218fd-1ad5-4e0c-b849-c68abbac078a): this record states art. 5.32.8.2.2.1 only, the ambiguous article being kept apart; the immersion-bath rule of art. 5.32.8.3.1 is stated in lk-95cded9e-65db-4a51-8f62-f79fcce67055; the swimming-pool rule of art. 5.32.8.2.1.2 § 2 is no longer listed as a condition.","LR5 improvement 2026-12-25: added the art. 1.1.2 definitions of 'zwembaden' and 'hot whirlpools' for section 5.32.8 (inserted by the decree of 3 May 2019, in force on 1 October 2019) as a condition and restated the open interpretation with them; the question stays open for a human decision.","The rules bind the operator; a pool builder or renovator is concerned only through the operator's order.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-e84218fd-1ad5-4e0c-b849-c68abbac078a","evidenceIds":["e2"],"note":"Atomic successor: art. 5.32.8.2.2.1 (subsection on hot whirlpools; 'zwembad' ambiguity kept open)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-09","evidenceIds":["e3","e1"],"note":"Latest start among the quoted parts: VLAREM II art. 5.32.8.1.1, which sets the scope of section 5.32.8, is archived in the version from 9 March 2024. Art. 5.32.8.2.2.1 itself has stood in this wording since 1 October 2019 and concerns pools permitted or acknowledged after that day, so the rule very probably applied from then. The date does not settle whether the article covers hot whirlpools only or every swimming pool."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-290a6499-51fa-4200-9775-9b45211ccaf0

- inputSha256: `3b923f73dbcde8e45edfcf4aaf370f7f6f376907affa8b141db7583e84e18514`
- dependencyDigests: `{"lk-3891b22d-79b7-46bd-be93-370db8d51c25": "57f128f1ea6b38b22c9e80566f395b71e237a3fa976d3e58c9462a95f2f9d039"}`
- passages: flemish-vlarem-ii-1995/p-7031adb5640329e6c78901f1 (context), flemish-vlarem-ii-1995/p-c67e0db8ea46bb7d9310854e (cited), flemish-vlarem-ii-1995/p-a9c123f096449e8f9ccf302e (context), flemish-vlarem-ii-1995/p-e3b915f8b49a954309af79ea (context), flemish-vlarem-ii-1995/p-3891b22d79b716bd4e93370d (cited), flemish-vlarem-ii-1995/p-06e50ffb12389ad913b211ba (context), flemish-vlarem-ii-1995/p-09551c0421e96ed133027ca0 (context), flemish-vlarem-ii-1995/p-b91530af477835aa355d543a (cited), flemish-vlarem-ii-1995/p-f4a738f4a0c32c6646e41b2e (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-814a94a09a6922dd4e00b772 (context), flemish-vlarem-ii-1995-codex-2026-12-13/p-fe63b1fb2b5080806ac03053 (cited), flemish-vlarem-ii-1995-codex-2026-12-13/p-eca757acf2ec71fc96e16e46 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-290a6499-51fa-4200-9775-9b45211ccaf0","kind":"prohibition","title":"Non-classified groundwater extractions and borings in drinking-water protection zones (VLAREM II Part 6, art. 6.9.1.1ter, from 1 October 2019): constructing or using non-classified groundwater extractions or borings, other than piezometers, deeper than 2.5 m below ground level and wholly or partly in a type I or II protection zone of a public water-supply extraction is prohibited; classified extractions and borings (rubrics 53 and 55) are covered by arts. 5.53.1.4 and 5.55.1.1, not by this article","jurisdiction":"BE-VLG","regulatoryIds":["REG-d6256ca1-cf27-4201-b58a-4f3c6cec447c","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c67e0db8ea46bb7d9310854e","versionStart":"2019-10-01","quote":"Het is verboden grondwaterwinningen en boringen, met uitzondering van peilputten, aan te leggen of te gebruiken als deze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones."},{"id":"e2","sourceId":"flemish-vlarem-ii-1995","passageId":"p-3891b22d79b716bd4e93370d","versionStart":"2010-03-05","quote":"Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen."},{"id":"e3","sourceId":"flemish-vlarem-ii-1995","passageId":"p-b91530af477835aa355d543a","quote":"DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN"},{"id":"e4","sourceId":"flemish-vlarem-ii-1995","passageId":"p-c67e0db8ea46bb7d9310854e","versionStart":"2019-10-01","quote":"ART 6.9.1.1ter. (vanaf 2019-10-01)"},{"id":"e5","sourceId":"flemish-vlarem-ii-1995-codex-2026-12-13","passageId":"p-fe63b1fb2b5080806ac03053","quote":"6.9.1.1ter. (01/10/2019 - ...)"}],"actor":{"text":"Anyone who constructs or uses a groundwater extraction or boring that is not a classified installation (VLAREM II Part 6, chapter 6.9).","evidenceIds":["e1","e2","e3"]},"action":{"text":"Do not construct or use a non-classified groundwater extraction or boring deeper than 2.5 m below ground level that lies wholly or partly in a type I or II protection zone of groundwater extractions for public water supply.","evidenceIds":["e1","e2"]},"conditions":[{"text":"The zone is a type I or II protection zone delimited under the Flemish Government decree of 27 March 1985 on water-catchment areas and protection zones.","evidenceIds":["e1"]},{"text":"Chapter 6.9 lies in Part 6 of VLAREM II ('Milieuvoorwaarden voor niet-ingedeelde inrichtingen') and applies to non-classified discharges into groundwater, groundwater extractions and borings (art. 6.9.0.1): the extraction or boring is not a classified installation.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Piezometers ('peilputten') are excluded from the prohibition.","evidenceIds":["e1"]}],"quantities":[{"text":"Depth threshold: deeper than 2.5 m below ground level ('maaiveld').","evidenceIds":["e1"]}],"limitations":["Whether a particular construction dewatering, geothermal or foundation boring is a 'grondwaterwinning' or 'boring' within this provision, and whether it is a classified installation (rubric 53 or 55 of the classification list), was not checked here. A classified installation is not covered by this article: VLAREM II art. 5.53.1.4 (rubric 53, version from 31 March 2012; flemish-vlarem-ii-1995, p-c7c14940e11209a1d52d2c93) and art. 5.55.1.1 (rubric 55, version from 31 March 2012; p-b006366cb1108faae43652c3) contain their own prohibition for installations deeper than 2.5 m in a type I or II protection zone ('aan te leggen of te exploiteren'), art. 5.53.1.4 with the exception 'tenzij ze noodzakelijk zijn voor de productie van drinkwater'; those rules are not stated in this record. Whether derogations exist elsewhere (permit, protection-zone rules) was not checked.","The current maps of protection zones were not consulted; Flie cannot determine from an address whether a site lies in such a zone.","Archived Codex Vlaanderen consolidation of VLAREM II (flemish-vlarem-ii-1995, SHA-256 1acee144…), plain text without version IDs; the article heading gives the start date of the archived wording. LR5 improvement 2026-12-25: the archived Codex Vlaanderen consolidation of 13 December 2026 (flemish-vlarem-ii-1995-codex-2026-12-13) lists art. 6.9.1.1ter only as '01/10/2019 - ...' and art. 6.9.0.1 only as '05/03/2010 - ...' in its table of contents and gives the same wording of both; a consolidation is not the Belgian Official Gazette, whose texts were not read, and an earlier version of art. 6.9.1.1ter before 1 October 2019 was not checked.","Research proposition, not validated, not legal advice and not an executable rule; empty arrays do not establish the absence of conditions or exceptions, and applicability to a given company, site or installation (classification in the VLAREM I list, permit conditions) was not checked.","LR5 improvement 2026-12-25: title, actor, action and scope condition limited to non-classified groundwater extractions and borings (Part 6, art. 6.9.0.1), with a pointer to the separate prohibitions for classified installations of rubrics 53 and 55 (arts. 5.53.1.4 and 5.55.1.1); dated validity and a dependency on the chapter-scope record added."],"authorityType":"LEGISLATION","relationships":[{"type":"DEPENDS_ON","target":"lk-3891b22d-79b7-46bd-be93-370db8d51c25","evidenceIds":["e2"],"note":"Scope of chapter 6.9 (art. 6.9.0.1): non-classified discharges into groundwater, groundwater extractions and borings."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-10-01","evidenceIds":["e4"],"note":"Start of the archived wording of art. 6.9.1.1ter (the latest start among the quoted articles; art. 6.9.0.1 is archived in the version from 5 March 2010). An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","evidenceIds":["e5"],"note":"No end date in the archived texts; the Codex consolidation of 13 December 2026 lists only the version from 1 October 2019. Official Gazette amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarem-ii-1995 p-78cb4f9a8cb1a88e68c8660a (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
a) de baders staan onder rechtstreeks en constant toezicht van ten minste één toezichthoudende persoon, die zich uitsluitend aan die activiteit wijdt en zich permanent in de buurt van de kaden bevindt;
b) de toezichthoudende personen zijn vertrouwd met reanimatietechnieken en worden ten minste één keer per jaar in die technieken geoefend. Het bewijs van deelname aan de meest recente bijscholing is door de toezichthouder consulteerbaar op de plaats van de exploitatie.
```

### flemish-vlarem-ii-1995 p-d6462a4e2b1c2cccaa5a5bd2 (cited by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
ART 5.32.8.2.2.1. (vanaf 2019-10-01)
De bodem van een zwembad dat vergund of geakteerd is na 1 oktober 2019, is slipwerend.
```

### flemish-vlarem-ii-1995 p-e314e1aae33aa11d42d45f08 (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
ART 5.32.8.2.2.2. (vanaf 2019-10-01)
Waterbehandelingssysteem
Als het water ontsmet wordt op basis van chloor, is de hot whirlpool altijd aangesloten op een waterbehandelingssysteem dat deel uitmaakt van een inrichting met een zwembad, of op een bufferbak met een nuttige inhoud van ten minste 20 m3.
Het waterbehandelingssysteem voor hot whirlpools is uitgevoerd conform artikel 5.32.8.2.1.6, § 1, 1° tot en met 5°.
Het water heeft een debiet van 3 m3 per bader per uur en een turn-over van maximaal tien minuten.
Bij de doorstroming wordt 100% van het water via de bovenafvoer verwijderd.
Bij eenmalig gebruik van de hot whirlpool, hetzij eenmalig door één persoon of eenmalig maar gelijktijdig door verschillende personen, waarbij het aangevoerde water afkomstig is van een buffersysteem na de waterbehandelingsinstallatie, vervallen de vereisten vermeld in het derde en het vierde lid.
```

### flemish-vlarem-ii-1995 p-b1247c6feb969ab80e2f4e4b (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
§3. Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, van toepassing op de inrichtingen, vermeld in paragraaf 1.
De exploitant treft de nodige maatregelen om de geluidsproductie aan de bron en de geluidsoverdracht naar de omgeving te beperken en vermeldt die in een register of, in voorkomend geval, in een project-MER. Ook de controle en de wijze van de controle op de maatregelen worden in het register, in voorkomend geval in het project-MER, vermeld. Naargelang van de omstandigheden en de technologisch verantwoorde mogelijkheden volgens de huidige stand van de techniek wordt daarbij gebruikgemaakt van de oordeelkundige schikking van de geluidsbronnen, geluidsarme installaties, geluidsisolatie of -absorptie of -afscherming.
In afwijking van het eerste lid, zijn de geluidsnormen, vermeld in hoofdstuk 4.5, niet van toepassing op de inrichtingen bedoeld in punt 1° van subrubriek 32.9 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-324cd789d45b6f698ef64d1a (cited by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
ART. 5.32.8.1.1. (vanaf 2024-03-09)
Deze afdeling is van toepassing op de inrichtingen, vermeld in rubriek 32.8 van de indelingslijst, met uitzondering van de inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld. De voormelde inrichtingen die verbonden zijn aan hotels of appartementsgebouwen die niet voor het publiek worden opengesteld, moeten wel voldoen aan de bepalingen van deze afdeling die betrekking hebben op het waterbehandelingssysteem alsook op de kwaliteitsvereisten van het water en de opslag van chemicaliën.
Specifiek voor open zwemgelegenheden en zones voor waterrecreatie zijn, wat deze subafdeling betreft, alleen artikel 5.32.8.1.1 en artikel 5.32.8.1.10, §1 en §4, van toepassing.
Specifiek voor vrije zwemzones is, wat deze subafdeling betreft, alleen dit artikel van toepassing.
```

### flemish-vlarem-ii-1995 p-a524a4fb5ada49b4727ecf03 (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
ART 5.32.8.4.1.5. (vanaf 2024-03-09)
Als er stortbaden aanwezig zijn, zijn die voorzien van water met aangepaste temperatuur, dat afkomstig is van een warmwaterinstallatie met water van ten minste 60°C. Het mengventiel is in de onmiddellijke nabijheid van het stortbad geplaatst.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-3ba592917dcd3eb053426351 (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
Artikel 1. Dit besluit voorziet in de gedeeltelijke omzetting van bijlage III van de richtlijn 1999/31/EG van de Raad van 26 april 1999 betreffende het storten van afvalstoffen, in de gedeeltelijke omzetting van artikel 6, negende lid, van de richtlijn 2014/94/EU van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de uitrol van infrastructuur voor alternatieve brandstoffen, in de gedeeltelijke omzetting van artikel 5, tweede lid, van de richtlijn 2014/94/EU van het Europees Parlement en de Raad van 22 oktober 2014 betreffende de uitrol van infrastructuur voor alternatieve brandstoffen, in de gedeeltelijke omzetting van bijlage I van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies en in de gedeeltelijke omzetting van artikel 23(6) van de richtlijn 2010/75/EU van het Europees Parlement en de Raad van 24 november 2010 inzake industriële emissies.
HOOFDSTUK 1. - Wijzigingen van titel II van het VLAREM
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-9825f35ee96adeca1327b5db (cited by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
Art. 2. In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 27 oktober 2017, worden de volgende wijzigingen aangebracht:
1° in "Definities algemeen" wordt de definitie "voertuig" vervangen door wat volgt:
"- voertuig: elk middel van vervoer te land of in de lucht, alsook alle verrijdbaar landbouw- of bedrijfsmaterieel;";
2° aan "Definities algemeen" worden de volgende definities toegevoegd:
"-motorvoertuig: elk voertuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- aanhangwagen: elk niet-zelfaangedreven voertuig op wielen dat is ontworpen en gebouwd om door een motorvoertuig te worden getrokken;
- vaartuig: elk middel van vervoer te water;
- motorvaartuig: elk vaartuig dat zich op eigen kracht voortbeweegt en wordt aangedreven door een motor, ongeacht de gebruikte brandstof;
- geïnstalleerde totale drijfkracht: het gezamenlijk vermogen van de (vast opgestelde) motoren, rechtstreeks gerelateerd aan de activiteit in de rubriek.";
3° in "Definities afvalstoffenverwerking (hoofdstuk 5.2.)", "Algemeen", wordt de definitie "voertuigwrak" vervangen door wat volgt:
"- voertuigwrak: elk motorvoertuig dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen;";
4° aan "Definities afvalstoffenverwerking (hoofdstuk 5.2.)", "Algemeen", worden de volgende definities toegevoegd:
"- geaccidenteerd motorvoertuig: elk motorvoertuig dat ten gevolge van een ongeval ernstige schade vertoont waardoor er een risico bestaat dat vloeistoffen lekken;
- afgedankt voertuig: elk voertuig als vermeld in artikel 1.2.1, § 3, 7°, van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA), dat een afvalstof is als vermeld in artikel 3, 1°, van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, en elk voertuig als vermeld in artikel 5.2.4.2 van het besluit van de Vlaamse Regering van 17 februari 2012 tot vaststelling van het Vlaams reglement betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (VLAREMA);
- recyclagepark: historisch gekend als containerpark. Een inrichting waar particulieren en eventueel ook bedrijven onder toezicht op vastgestelde dagen en uren bepaalde huishoudelijke afvalstoffen en eventueel met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen kunnen deponeren;
- minirecyclagepark: een vast recyclagepark waar kleine hoeveelheden huishoudelijke afvalstoffen of met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen aangebracht, ingezameld en opgeslagen worden;
5° in "Definities afvalstoffenverwerking (hoofdstuk 5.2.)", "Verbrandingsinrichtingen voor afvalstoffen" wordt de definitie "verbrandingsinrichting" opgeheven;
6° "Definities dieren/opslag mest (Hoofdstukken 5.9. en 5.28.)" wordt vervangen door wat volgt:
"Definities dieren/opslag mest (hoofdstuk 5.9 en 5.28):
1° vee: alle dieren die voor gebruiks- of winstdoeleinden worden gehouden;
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-e39b26cf2f02b4a79eb32008 (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
2° gevogelte: alle vogels die ouder zijn dan één week en die in gevangenschap worden gehouden;
3° varkens: zeugen, beren of gebruiksvarkens die ouder zijn dan tien weken;
4° zeug: een vrouwelijk varken dat na de eerste worp in productie wordt gehouden;
5° gedekte jonge zeug: een gedekt vrouwelijk varken, ongeacht de leeftijd, tot het moment van de eerste worp;
6° grote zoogdieren: dieren zoals paarden, koeien en runderen die gespeend zijn;
7° kleine herkauwers: dieren zoals geiten, schapen, hertachtigen, alpaca's en lama's die gespeend zijn;
8° kleine zoogdieren: dieren zoals konijnen, knaagdieren en katten die gespeend zijn;
9° pelsdieren: dieren zoals vossen, marterachtigen, beverachtigen en chinchilla's die gespeend zijn;
10° honden: honden vanaf een leeftijd van zes maanden;
11° meststof: elke stof die een of meer stikstof- of fosforverbindingen bevat en die op het land wordt gebruikt ter bevordering van de gewasgroei, met inbegrip van dierlijke mest, afval van visteeltbedrijven en zuiveringsslib;
12° kunstmest: elke speciaal vervaardigde stof die een of meer mineralen bevat en die wordt aangebracht ter bevordering van de gewasgroei;
13° dierlijke mest: de excrementen van vee of een mengsel van strooisel en excrementen van vee, alsook producten daarvan, met inbegrip van champost en van afval van visteeltbedrijven;
14° andere meststoffen: alle meststoffen die noch kunstmest, noch dierlijke mest zijn;
15° mengmest: dierlijke mest in vloeibare vorm waarvan het gehalte aan droge stof lager dan 20% is;
16° vaste dierlijke mest: andere dierlijke mest dan mengmest;
17° andere vaste meststoffen: andere meststoffen met een droge stofgehalte van ten minste 20%;
18° andere vloeibare meststoffen: andere meststoffen die noch andere vaste meststoffen noch effluenten zijn;
19° effluenten: de meststoffen die ontstaan zijn uit de biologische behandeling door middel van nitrificatie en denitrificatie van dierlijke mest of andere meststoffen, met uitzondering van het ontstane slib van de biologische verwerking;
20° opslagplaats voor vaste dierlijke mest: een permanente stapelplaats voor vaste dierlijke mest;
21° opslagplaats voor mengmest: een boven- of ondergronds reservoir voor de opslag van mengmest;
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-25d46c1aa5c1bdd5a1479d0e (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
14° in "Definities ontspanningsinrichtingen (Hoofdstuk 5.32.)" worden de definities "Schietstanden in lokaal (afdeling 5.32.7.)" en de definities "Schietstanden open lucht (afdeling 5.32.8.)" vervangen door wat volgt:
"Schietstanden (afdeling 5.32.7)
1° Ek1: de kinetische energie van de kogel op één meter van de loopmonding;
2° niet-vuurwapen: elk wapen dat een of meer projectielen afschiet waarvan de voortstuwing niet resulteert uit de verbranding van kruit;
3° vuurwapen: elk wapen dat een of meerdere projectielen afschiet waarvan de voortstuwing resulteert uit de verbranding van kruit;
4° dynamische schietactiviteiten: schietdiscipline waarbij de schutters vanaf wisselende standplaatsen in de schietruimte schieten;
5° schietrichting: de richting waarin bij normaal gepland schietgedrag de projectielen worden afgevuurd.
Schietstanden in een lokaal (afdeling 5.32.7)
1° schietstand: een afgesloten constructie, die ervoor zorgt dat een projectiel het gebouw niet kan verlaten en minimaal uit de volgende ruimten bestaat:
a) de schietruimte: de ruimte waar effectief geschoten wordt en waarin de schietzone zich bevindt;
b) de schietzone: de ruimte tussen de schutter en het doel.
Schietstanden in openlucht (5.32.7bis)
1° schietstand: het geheel van schietplaats, schietveld en aanwezige infrastructuur die het mogelijk maakt om een schietstand te exploiteren;
2° schietterrein: het geheel van de percelen waarop een schietstand ingericht is;
3° schietveld: het gedeelte van het schietterrein vanaf de standplaats van de schutters, dat bij normaal schietgedrag door de projectielen bestreken kan worden;
4° onveilige zone: de zone waarin kogels kunnen terecht komen, zijnde het maximale bereik van de afgevuurde munitie;
5° traditioneel buksschieten: het schieten met een zware buks vanaf een vaste aanlegpaal op een hark in de buitenlucht. Het schieten vindt plaats in een schietstand, gekoppeld aan een folkloristische schuttersgilde;
6° traditioneel klepschieten: het schieten met een lang wapen (karabijn) vanaf een vaste aanlegpaal op een klep in de buitenlucht. Het schieten vindt plaats in een schietstand, gekoppeld aan een folkloristische schuttersgilde;
7° HLTS: de Handreiking Limburgs traditioneel schieten, opgemaakt onder de hoede van het college van gedeputeerde staten van Limburg (Nederland);
8° aanlegpaal: een paal met bovenaan een horizontale steunbalk waarop de zware buks steunt tijdens het schieten;
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-ab93d0fba0dbc9eab3c3fa41 (cited by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
9° hark: een schietdoel dat bestaat uit drie of vijf staanders, die elk weer voorzien zijn van dwarslatjes waarop houten bolletjes of blokjes zijn aangebracht;
10° schietboom: een paal waarop de hark is aangebracht;
11° ogief: de voorkant van een kogel;
12° affuit: een voorziening waarin de buks wordt geklemd op de aanlegpaal en die zo kan worden afgesteld dat de bewegingsvrijheid van de buks voldoende beperkt wordt om alle kogels in de kogelvanger af te vangen;
13° buksmeester: een functionaris die er tijdens schietactiviteiten verantwoordelijk voor is dat de regelgeving wordt nageleefd.";
15° in "Definities ontspanningsinrichtingen (Hoofdstuk 5.32.)" worden de definities "Zwembaden (afdeling 5.32.9.)" vervangen door wat volgt:
"Vaste baden, open zwemgelegenheden en zones voor waterrecreatie (afdeling 5.32.8)
"1° vaste baden:
a) Circulatiebaden: de baden waarbij het water voortdurend wordt afgevoerd en waarbij het afgevoerde water na behandeling door een zuiveringsinstallatie geheel of gedeeltelijk in het bad wordt teruggebracht. Circulatiebaden zijn de zwembaden, natuurlijke zwembaden, hot whirlpools en therapiebaden;
b) zwembaden, al dan niet overdekt: de andere circulatiebaden dan natuurlijke zwembaden, hot whirlpools en therapiebaden;
c) hot whirlpools: de circulatiebaden die voorzien zijn van zitbanken met een maximale diepte van één meter, waarin er vanuit de bodem of wand lucht geïnjecteerd wordt, en die gevuld worden met water van meer dan 32 ° C;
d) plonsbaden: de onverwarmde openlucht baden met een diepte van maximaal 35 cm, waar continu vers suppletiewater doorstroomt;
e) dompelbaden: de baden waar continu vers suppletiewater doorstroomt, waarin de gebruiker zich kortstondig kan onderdompelen;
f) therapiebaden: de circulatiebaden die uitsluitend aangewend worden voor medische behandelingsdoeleinden;
g) natuurlijke zwembaden: overdekte circulatiebaden of circulatiebaden in de openlucht die volledig zijn afgescheiden van grond- en oppervlaktewater en die aangesloten zijn op minstens één ecologisch zuiveringssysteem;
2° open zwemgelegenheden en zones voor waterrecreatie: de vijvers, meren en niet-openbare waterlopen, met uitzondering van zeebadzones, waar een of meer van de volgende activiteiten worden beoefend: zwemmen, duiken, windsurfen, waterskiën;
3° vers water: het water dat voldoet aan de microbiologische parameters in de volgende tabel. In de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit of de akte van melding kunnen op advies van de afdeling, bevoegd voor het toezicht op de volksgezondheid, bijkomende kwaliteitseisen worden opgelegd.
parameter parameterwaarde
Escherichia coli 0/100 ml
enterokokken 0/100 ml
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-f51e28b1c59c89e6b9f01a10 (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
4° toezichthoudend persoon: elke persoon die de exploitant op een bepaald ogenblik aangewezen heeft is voor het toezicht op de veiligheid van de baders (redders en toezichters);
5° toezichter: een toezichthoudend persoon die geen redder is en die, als de veiligheid van de baders in het gedrang komt, de aanwezige redder waarschuwt.";
16° in "Definities ontspanningsinrichtingen (Hoofdstuk 5.32.)", "Omlopen voor motorvoertuigen (afdeling 5.32.10.)", worden de definitie "motorvoertuig" en de definitie "motorvaartuig" opgeheven;
17° in "Definities oppervlaktewater- en grondwaterbescherming (integraal waterbeleid) (Hoofdstukken 2.3., 4.2., 5.3 en 6.2 (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55 en 6.9 (grondwater)", "Algemeen", wordt in de definitie "gevaarlijke stoffen" de zinsnede "5BIS.15.5.4.3.4, 5BIS.15.5.4.3.5, 5BIS.19.8.4.5.4 en 5BIS.19.8.4.5.5," opgeheven;
18° in "Definities oppervlaktewater- en grondwaterbescherming (integraal waterbeleid) (Hoofdstukken 2.3., 4.2., 5.3 en 6.2 (oppervlaktewater) en 2.4., 4.3., 5.52., 5.53., 5.54., 5.55 en 6.9 (grondwater)", "Afvalwatercontroles", wordt in de definitie "referentiemeetmethode" het woord "omvatten" vervangen door de zinsnede "omvatten, in voorkomend geval met inbegrip van de validatie- en kwaliteitseisen voor die methoden";
19° in "Definities stuivende stoffen" wordt punt 2° vervangen door wat volgt:
"2° overslaghoeveelheid van stuivende stoffen: de aan- of afgevoerde hoeveelheden stuivende stoffen naar of van het terrein van de inrichting, afhankelijk van welke van de twee het grootst is, inclusief de rechtstreekse overslag van stoffen tussen twee transportmiddelen. Bij het bepalen van de overslaghoeveelheid worden stoffen van stuifcategorie SC3 als vermeld in artikel 4.4.7.2.1, eerste lid, 3°, maar voor 10% in rekening gebracht;";
20° in "Definities zeehavengebieden (Hoofdstuk 5.48)" worden aan de definitie "voorkaaien" de volgende zinnen toegevoegd:
"De volgende bepalingen zijn voor dit uitzonderingsregime van belang:
1° zeehavengebied: zeehavens van Antwerpen, Gent, Oostende en Zeebrugge zoals vermeld in het decreet van 2 maart 1999 houdende het beleid en beheer van de zeehavens;
2° de doorvoeropslag op de voorkaai vindt plaats conform de havenreglementering en de voorwaarden van de havenkapitein op een aangeduid stuk op de voorkaai. De havenkapitein garandeert, waar nodig, met zijn voorwaarden een hoog niveau van bescherming;
3° kortstondige opslag: opslag waarvoor de termijn geldt die de havenkapitein bepaalt. Die termijn kan variëren naargelang het risico van de goederen, maar bedraagt maximaal dertig dagen bij IMDG-goederen;
4° de doorvoeropslag van containers, RoRo en stukgoed valt onder het uitzonderingsregime, maar natte bulkgoederen niet. Droge bulkgoederen vallen ook niet onder het uitzonderingsregime, behalve bij uitzonderlijke, niet-permanente, kortstondige opslag, waarbij de richtlijnen van de havenkapitein met betrekking tot beperking van stofverspreiding worden gevolgd;
5° het gaat om tussentijdse opslag. Vervoersdocumenten maken duidelijk dat de opslag plaatsvindt in afwachting van een verdere bestemming;
6° de activiteit beperkt zich tot een behandeling, en dus geen verwerking, van goederen die inherent is aan laad- en losactiviteiten.";
21° in "Definities activiteiten die gebruikmaken van organische oplosmiddelen (hoofdstuk 5.59)" wordt in punt 29° het woord "auto's" telkens vervangen door het woord "personenwagens" en wordt het woord "bussen" vervangen door het woord "autobussen";
22° in de titel "Definities werkzaamheden aan bepaalde installaties met gefluoreerde broeikasgassen of ozonlaagafbrekende stoffen (hoofdstuk 4.4 (afdeling 4.4.8), hoofdstuk 5.2 (artikel 5.2.2.5.2, § 9), hoofdstuk 5.15 (artikel 5.15.0.8), hoofdstuk 5.16 (artikel 5.16.3.3, § 1bis), hoofdstuk 5bis.15.5 (artikel 5bis.15.5.2.3, § 1, artikel 5bis.15.5.4.5.4, § 1, en artikel 5bis.15.5.4.5.7, § 2), hoofdstuk 5bis.19.8 (artikel 5bis.19.8.4.8.4, § 1, en artikel 5bis.19.8.4.8.7, § 2) en hoofdstuk 6.8 (artikel 6.8.1.1 en afdeling 6.8.2 tot en met 6.8.6))" wordt de zinsnede ", hoofdstuk 5bis.15.5 (artikel 5bis.15.5.2.3, § 1, artikel 5bis.15.5.4.5.4, § 1, en artikel 5bis.15.5.4.5.7, § 2), hoofdstuk 5bis.19.8 (artikel 5bis.19.8.4.8.4, § 1, en artikel 5bis.19.8.4.8.7, § 2)" opgeheven.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-0e91d2cbf37216562c5d112d (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
De inrichtingen voor het ontvetten van metalen of voorwerpen uit metaal met organische oplosmiddelen die vallen onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in deze rubriek.
[...]
1° gehalogeneerde oplosmiddelen of oplosmiddelen met een vlampunt tot en met 55 ° C met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) 1) 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied
2) 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
2° andere organische oplosmiddelen met een totaal inhoudsvermogen van de baden en de spoelbaden of van de opvangrecipiënten voor de opvang van de gebruikte chemicaliën als niet gebruikgemaakt wordt van behandelingsbaden en spoelbaden, van:
a) 1) 10 l tot en met 1000 l, als de inrichting volledig is gelegen in een industriegebied
2) 10 l tot en met 300 l, als de inrichting volledig of gedeeltelijk is gelegen in een ander gebied dan industriegebied
19.8. 2°. v) stookinstallaties zonder elektriciteitsproductie, met een totaal warmtevermogen van maximaal:
1) 300 kW tot en met 2000 kW als de inrichting
i) volledig gelegen is in een industriegebied
ii) gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas
2) 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in 1) 43.1 het stoken in installaties, met uitzondering van stationaire motoren en gasturbines, met een totaal nominaal thermisch ingangsvermogen van:
opmerkingen:
De stookinstallaties die vallen onder de toepassing van rubriek 15.5 en rubriek 19.8, zijn niet ingedeeld in deze rubriek.
[...]
1° a) 300 kW tot en met 2000 kW, als de inrichting volledig gelegen is in een industriegebied en gestookt wordt met vloeibare brandstoffen, aardgas of vloeibaar gemaakt gas
b) 300 kW tot en met 2000 kW, als de inrichting volledig of gedeeltelijk gelegen is in een ander gebied dan industriegebied en gestookt wordt met aardgas
c) 300 kW tot en met 500 kW in de andere gevallen dan de gevallen, vermeld in a) en b)
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-c61c841647ac93461b6b400e (cited by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
Art. 306. Dit besluit treedt in werking op 1 oktober 2019.
```

### flemish-environment-agriculture-amendment-decree-2019-05-03 p-e0192d1e9090e499022cbdb4 (context by lk-15af6ba6-01fd-4387-9d0d-5b366cd9b7ee)

```text
Art. 307. De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid, en de Vlaamse minister, bevoegd voor de landbouw, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
BIJLAGEN.
Art. N. Bijlagen.
(Beeld niet opgenomen om technische redenen, zie B.St. van 26-09-2019, p. 88895)
```

### flemish-vlarem-ii-1995 p-7031adb5640329e6c78901f1 (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART 6.9.1.1bis. (vanaf 2019-10-01)
De gebruiker van de grondwaterwinning neemt alle voorzorgen teneinde schade aan onroerende goederen binnen de invloedstraal van een grondwaterwinning te vermijden.
```

### flemish-vlarem-ii-1995 p-c67e0db8ea46bb7d9310854e (cited by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART 6.9.1.1ter. (vanaf 2019-10-01)
Het is verboden grondwaterwinningen en boringen, met uitzondering van peilputten, aan te leggen of te gebruiken als deze zich dieper dan 2,5 m onder het maaiveld bevinden en geheel of gedeeltelijk liggen in een beschermingszone van het type I of II van grondwaterwinningen, bestemd voor de openbare watervoorziening, zoals afgebakend in uitvoering van het besluit van de Vlaamse Regering van 27 maart 1985 houdende nadere regelen voor de afbakening van waterwingebieden en beschermingszones.
```

### flemish-vlarem-ii-1995 p-a9c123f096449e8f9ccf302e (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART. 1.2.3.1. (vanaf 2020-04-03)
```

### flemish-vlarem-ii-1995 p-e3b915f8b49a954309af79ea (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
§ 7. Ventilatie- en andere openingen zijn voorzien van roos­ters en/of vliegengaas.
```

### flemish-vlarem-ii-1995 p-3891b22d79b716bd4e93370d (cited by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
ART. 6.9.0.1. (vanaf 2010-03-05)
Dit hoofdstuk is van toepassing op niet ingedeelde lozingen in grondwater, winning van grondwater en boringen.
```

### flemish-vlarem-ii-1995 p-06e50ffb12389ad913b211ba (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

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

### flemish-vlarem-ii-1995 p-09551c0421e96ed133027ca0 (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
Algemeen
5bis.19.8.4.13.1.
5bis.19.8.4.13.1. (01/10/2019 - ...)
5bis.19.8.4.13.2.
5bis.19.8.4.13.2. (01/10/2019 - ...)
Stookinstallaties gevoed met vloeibare brandstoffen
5bis.19.8.4.13.3.
5bis.19.8.4.13.3. (01/10/2019 - ...)
Stookinstallaties gevoed met gasvormige brandstoffen
5bis.19.8.4.13.4.
5bis.19.8.4.13.4. (01/10/2019 - ...)
Meetverplichtingen
5bis.19.8.4.13.5.
5bis.19.8.4.13.5. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.14. Motoren met inwendige verbranding behorende bij elektrische noodgroep
5bis.19.8.4.14.1.
5bis.19.8.4.14.1. (01/10/2019 - ...)
Gasmotoren
5bis.19.8.4.14.2.
5bis.19.8.4.14.2. (01/10/2019 - ...)
```

### flemish-vlarem-ii-1995 p-b91530af477835aa355d543a (cited by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
Dieselmotoren
5bis.19.8.4.14.3.
5bis.19.8.4.14.3. (01/10/2019 - ...)
Subafdeling 5bis.19.8.4.15. Elektrische installatie behorende bij elektrische noodgroep
5bis.19.8.4.15.1.
5bis.19.8.4.15.1. (01/10/2019 - ...)
5bis.19.8.4.15.2.
5bis.19.8.4.15.2. (01/10/2019 - ...)
5bis.19.8.4.15.3.
5bis.19.8.4.15.3. (01/10/2019 - ...)
DEEL 6 MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
HOOFDSTUK 6.1. TOEPASSINGSGEBIED VAN DE MILIEUVOORWAARDEN VOOR NIET-INGEDEELDE INRICHTINGEN
6.1.0.1.
6.1.0.1. (23/02/2017 - ...)
6.1.0.2.
6.1.0.2. (01/01/2019 - ...)
6.1.0.3.
6.1.0.3. (25/06/2009 - ...)
HOOFDSTUK 6.2. BEHEERSING VAN OPPERVLAKTEWATERVERONTREINIGING
Afdeling 6.2.1. [... (opgeh. BVR 23 december 2011, art. 197, I: 31 maart 2012)]
```

### flemish-vlarem-ii-1995 p-f4a738f4a0c32c6646e41b2e (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
6.2.1.1.
6.2.1.1. (31/03/2012 - ...)
6.2.1.2.
6.2.1.2. (... - ...)
6.2.1.2. (... - ...)
6.2.1.3.
6.2.1.3. (31/03/2012 - ...)
6.2.1.4.
6.2.1.4. (31/03/2012 - ...)
Afdeling 6.2.2. Niet-ingedeelde lozingen van hemelwater, van bemalingswater, van huishoudelijk afvalwater afkomstig van woongelegenheden en van huishoudelijk afvalwater, ander dan afkomstig van woongelegenheden, [met een debiet van maximaal 600 m3/jaar (verv. BVR 23 december 2011, art. 198, I: 31 maart 2012)] in een gemeente waarvoor het gemeentelijk zoneringsplan definitief is vastgesteld
Subafdeling 6.2.2.1. Algemeen
6.2.2.1.1.
6.2.2.1.1. (04/10/2014 - ...)
6.2.2.1.2.
6.2.2.1.2. (08/04/2025 - ...)
Subafdeling 6.2.2.2. De lozing van huishoudelijk afvalwater in het centrale gebied of het collectief geoptimaliseerde buitengebied
6.2.2.2.1.
6.2.2.2.1. (05/09/2016 - ...)
Subafdeling 6.2.2.3. De lozing van huishoudelijk afvalwater in het collectief te optimaliseren buitengebied
6.2.2.3.1.
```

### flemish-vlarem-ii-1995-codex-2026-12-13 p-814a94a09a6922dd4e00b772 (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-fe63b1fb2b5080806ac03053 (cited by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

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

### flemish-vlarem-ii-1995-codex-2026-12-13 p-eca757acf2ec71fc96e16e46 (context by lk-290a6499-51fa-4200-9775-9b45211ccaf0)

```text
6.9.2.2.
6.9.2.2. (06/10/2024 - ...)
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
```

