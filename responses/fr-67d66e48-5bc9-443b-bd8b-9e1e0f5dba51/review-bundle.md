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
  "seconds": 15.5,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-690a723d-dc8a-470b-8e7a-986243575fa6

- inputSha256: `79cc85bb24baf6331d1a9a4e0163125560de7dc471bd09f446396105241200c9`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "7408c4900ccb17564a78f860578c63497410f2c68286231851301b3766500d53"}`
- passages: dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (cited), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-690a723d-dc8a-470b-8e7a-986243575fa6","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 4.2 (not Brussels since 27 October 2022): in vehicles registered in Belgium, the place of the main switch controls is clearly marked with the bilingual inscription HOOFDSCHAKELAAR-INTERRUPTEUR or a clear pictogram","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-56c93f79c554b915537ef928","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"3° \" voertuig \" : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."}],"actor":{"text":"Worded in the passive. No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e2","e4","e13"]},"action":{"text":"The place of the controls of the main switch (hoofdschakelaar) must be clearly indicated, either with the bilingual inscription HOOFDSCHAKELAAR-INTERRUPTEUR or with a clear pictogram.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The transport is carried out with vehicles registered in Belgium.","evidenceIds":["e1","e3"]},{"text":"Vehicle (Art. 1, 3°): a motor vehicle for road use with at least four wheels and a design maximum speed above 25 km/h, and any trailer. Vehicles that run on rails, mobile machinery and agricultural and forestry tractors are excepted, provided that they do not drive faster than 40 km/h when carrying dangerous goods.","evidenceIds":["e5"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e6"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e9"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, allow clearly defined, temporary transports on Belgian territory under conditions other than those of the decree (Art. 12).","evidenceIds":["e8"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e10","e11"]}],"timing":[{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e12"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at point 4.2; the archive shows no separate Walloon version of the annex. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","Point 4.2 does not say which vehicles must have a main switch, or define the term. The ADR is not archived and was not read, so this is UNKNOWN; the record does not say that every vehicle carrying dangerous goods needs one.","The text sets no size, colour or model for the inscription or the pictogram. The archived text prints a stray apostrophe after INTERRUPTEUR. Vehicles registered outside Belgium are not covered by point 4.","Art. 27 allows, for domestic transport, certain older vehicles that do not conform to the ADR; the text does not say how point 4 applies to them. Point 4.1 (fire extinguishers) has its own record, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e6"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e9","e12"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and no amendment marker stands in the quoted rule. The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-78394054-3e98-4fb9-bac2-8d407293bf87

- inputSha256: `5ffade4f4d8c4070edb878c6e7c324c78a5d7cef0c2ef2034d3a0df5c2a55e59`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (context), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (cited), dangerous-goods-royal-decree-2009/p-902c55377a3abdd389c36d8b (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-78394054-3e98-4fb9-bac2-8d407293bf87","kind":"obligation","title":"Base decree derogation permit copy with transport document","jurisdiction":"UNKNOWN","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-9cc158736a084b65009435fe","quote":"Als een transport wordt verricht met toepassing van een afwijking die werd verleend overeenkomstig dit hoofdstuk dient een kopij van de toestemming tot afwijking bij het transportdocument te worden gevoegd."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Party carrying out a transport under an authorized chapter IV derogation.","evidenceIds":["e1"]},"action":{"text":"Attach a copy of the permission to the transport document.","evidenceIds":["e1"]},"limitations":["Archived base wording only; regional replacement/repeal provisions, competence, current ADR/RID, scope and exemptions require separate verification. Do not infer nationwide current applicability.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-07-10","evidenceIds":["e2"],"note":"Art. 13 of the royal decree of 28 June 2009 carries no amendment marker in the version quoted, so it applies since the decree entered into force on 10 July 2009 (Justel header; the decree has no start clause of its own). For the Brussels-Capital Region the article is shown as repealed from 27 October 2022, and for rail from 7 December 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c

- inputSha256: `e4a0d88ade8a45ef99945e992d688e975ceaf581604363c6f31101b44cbb58fa`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-2b18f60543d1034a7d6e9ee2 (context), dangerous-goods-royal-decree-2009/p-234c8989eceafbee81fcb853 (cited), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c","kind":"deadline","title":"Base decree derogation validity","jurisdiction":"UNKNOWN","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-234c8989eceafbee81fcb853","quote":"Afwijkingen uit hoofde van de artikelen 8 en 9 gelden voor een periode van maximum zes jaar vanaf de datum van toestemming. Deze datum wordt vastgesteld in het toestemmingsbesluit. Tenzij anders is vermeld, zijn afwijkingen geldig voor een periode van zes jaar."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Holders of derogations under articles 8 and 9.","evidenceIds":["e1"]},"action":{"text":"Derogations run for at most six years from the permission date, normally six years unless specified otherwise.","evidenceIds":["e1"]},"timing":[{"text":"From permission date fixed by decision.","evidenceIds":["e1"]}],"quantities":[{"text":"Maximum six years.","evidenceIds":["e1"]}],"limitations":["Archived base wording only; regional replacement/repeal provisions, competence, current ADR/RID, scope and exemptions require separate verification. Do not infer nationwide current applicability.","Partial package research; empty claim arrays do not establish absence of conditions or exceptions. No executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2009-07-10","evidenceIds":["e2"],"note":"Art. 10 of the royal decree of 28 June 2009 carries no amendment marker in the version quoted, so it applies since the decree entered into force on 10 July 2009 (Justel header; the decree has no start clause of its own). For the Brussels-Capital Region the article is shown as repealed from 27 October 2022, and for rail from 7 December 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5

- inputSha256: `acd9e39dbb4cf676dc56fa68dcf2caf1314b9dc25087ed25bdfc93c7b8fde510`
- dependencyDigests: `{"lk-f7af966f-df28-4c88-818f-26be9a448e9b": "cac3ea57809c583715a6da09d68b98d94caff2c838d7f73896021377adc4b99a"}`
- passages: dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (cited), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (context), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.4: an IBC owner or holder that wants permission to do its own periodic inspections must file a dossier with the minister's delegate, containing the institution's report, the identity of the person responsible and an image of the mark used","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :\n- het rapport van de erkende instelling, bedoeld in 2.3;\n- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;\n- een afbeelding van het gebruikte waarmerk."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Owner or holder of IBCs that seeks the permission.","evidenceIds":["e1","e2"]},"action":{"text":"Must file a dossier with the minister's delegate containing: the report of the recognised institution under point 2.3; the name and identification details of the person responsible for the periodic tests and inspections of the IBCs; and an image of the mark used.","evidenceIds":["e1"]},"conditions":[{"text":"The owner or holder of intermediate bulk containers (IBCs) wants to carry out the periodic leakproofness tests and inspections itself, instead of having a recognised institution do them; it then needs to meet the conditions of point 2.2 and have the permission of the minister's delegate.","evidenceIds":["e3","e2"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]}],"limitations":["Not a dossier required of every carrier or IBC owner. The text sets no filing deadline or form.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-864272d3-0e10-4d82-86d8-40d917369d70, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-864272d3-0e10-4d82-86d8-40d917369d70","evidenceIds":["e1"],"note":"Successor for point 2.4, first paragraph: the dossier of the owner or holder."},{"type":"DEPENDS_ON","target":"lk-f7af966f-df28-4c88-818f-26be9a448e9b","evidenceIds":["e1"],"note":"The dossier must contain the report drawn up under point 2.3."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e6","e8"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and annex point 2.1, which opens this regime, was replaced from 2 March 2012 (royal decree of 17 February 2012, art. 9). The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6

- inputSha256: `fd701a95f84562311d9f756137cdd8be831c1cf65c60e43cd41b17b36a68e8ac`
- dependencyDigests: `{"lk-b87b7a13-68e8-4060-97e5-a86d497f4c87": "6ae62ed84ae0e3f58ad0a515e870f2fecfb1b83a55e3ef2ed506aa221a94bb27"}`
- passages: dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (context), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (cited), dangerous-goods-royal-decree-2009/p-62249fd95038a2de4e0714e8 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.6: if the new visit again shows deficiencies, the recognised institution informs the minister's delegate immediately","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste één maal per jaar gecontroleerd door een erkende instelling."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"The recognised institution that made the new visit.","evidenceIds":["e1"]},"action":{"text":"Informs the minister's delegate of the repeated deficiencies.","evidenceIds":["e1"]},"conditions":[{"text":"The owner or holder has the permission under point 2.4 to carry out the periodic tests and inspections itself; it is checked by a recognised institution at least once a year.","evidenceIds":["e2"]},{"text":"Deficiencies are found again during the new visit that followed an earlier check with deficiencies.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]}],"timing":[{"text":"Immediately (onmiddellijk).","evidenceIds":["e1"]}],"limitations":["The text does not define \"immediately\" in days and prescribes no form.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-510c1a3a-0552-412b-bb82-464147b6a031, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-510c1a3a-0552-412b-bb82-464147b6a031","evidenceIds":["e1"],"note":"Successor for point 2.6, third paragraph, first sentence: immediate notice of repeated deficiencies."},{"type":"DEPENDS_ON","target":"lk-b87b7a13-68e8-4060-97e5-a86d497f4c87","evidenceIds":["e1"],"note":"The duty arises from the findings of the new visit."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e6","e8"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and annex point 2.1, which opens this regime, was replaced from 2 March 2012 (royal decree of 17 February 2012, art. 9). The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537

- inputSha256: `30315295764fab58f70a2462a1e88f796c42906f6ded1d29143683153d375974`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "7408c4900ccb17564a78f860578c63497410f2c68286231851301b3766500d53"}`
- passages: dangerous-goods-royal-decree-2009/p-d5bb16d5b3a3ef3b79f33a92 (context), dangerous-goods-royal-decree-2009/p-43610a61a2fdbf902244602e (cited), dangerous-goods-royal-decree-2009/p-416017f1609beaba3e506541 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (context), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (cited), dangerous-goods-royal-decree-2009/p-5c652b48b1a758614b20ee41 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, Art. 20: a recognised institution informs the minister's delegate when its check or inspection of a road tank (not for class 2 goods) is negative","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Indien, voor de vaste of afneembare tanks bestemd voor het vervoer over de weg van andere gevaarlijke goederen dan die van klasse 2, de resultaten van de nazichten of van de keuringen die door een erkende instelling op een tank worden uitgevoerd negatief zijn, brengt deze de gemachtigde van de Minister hiervan op de hoogte."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d631ed0d495f6858076b7ea0","quote":"Art. 17. De Minister erkent de instellingen die gemachtigd zijn om de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, overeenstemmingsbeoordelingen uit te voeren"},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-43610a61a2fdbf902244602e","quote":"Art. 20_BRUSSELS_HOOFDSTEDELIJK_GEWEST.\n[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"The recognised institution that carried out the check or inspection. The Minister recognises these institutions (Art. 17).","evidenceIds":["e1","e2"]},"action":{"text":"Informs the minister's delegate of the negative results.","evidenceIds":["e1"]},"conditions":[{"text":"The tank is a fixed or removable tank intended for the carriage by road of dangerous goods other than those of class 2.","evidenceIds":["e1"]},{"text":"The results of the checks or inspections that the institution carried out on the tank are negative.","evidenceIds":["e1"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows Art. 20 as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e3"]}],"limitations":["The text sets no time limit and no form for the notice. The notice is due whether or not the tank is checked again.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). It prints no version dates. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The archive shows no separate Flemish or Walloon version of this article, only the Brussels repeal; the Brussels rules that replaced it are not archived and were not read. The royal decree of 2 November 2017 on rail transport is not archived; only the title note about it was read. ADR and RID are not archived and were not read.","The rail repeal shown in the title note of the decree (from 7 December 2017) does not affect this article, which concerns road tanks only. Not an instruction for handling or transporting goods.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): created as an atomic successor of lk-9617c33c-aec5-4780-a530-76ea183da52f, which joined the notice of negative results with the rule on repeat checks. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-9617c33c-aec5-4780-a530-76ea183da52f","evidenceIds":["e1"],"note":"Successor for Art. 20, first paragraph: notice of negative results."},{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e1"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\"."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e3","e4"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and no amendment marker stands in the quoted rule. The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b87b7a13-68e8-4060-97e5-a86d497f4c87

- inputSha256: `6ae62ed84ae0e3f58ad0a515e870f2fecfb1b83a55e3ef2ed506aa221a94bb27`
- dependencyDigests: `{"lk-f793ddba-9b96-4760-b439-e4d89770c3f3": "c3d8c37915a70ba844f3d3bb3b1e9c690739c2ac3522266bbdf49473982f45d5"}`
- passages: dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (context), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (cited), dangerous-goods-royal-decree-2009/p-62249fd95038a2de4e0714e8 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b87b7a13-68e8-4060-97e5-a86d497f4c87","kind":"deadline","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.6: when a check of an authorised IBC owner or holder shows deficiencies, the same recognised institution makes a new visit within three months and informs the minister's delegate","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e12be6a0c759bbf409f16f5f","quote":"2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste één maal per jaar gecontroleerd door een erkende instelling."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"The recognised institution that made the check.","evidenceIds":["e1"]},"action":{"text":"Makes a new visit to the authorised owner or holder and informs the minister's delegate.","evidenceIds":["e1"]},"conditions":[{"text":"The owner or holder has the permission under point 2.4 to carry out the periodic tests and inspections itself; it is checked by a recognised institution at least once a year.","evidenceIds":["e2"]},{"text":"The check shows deficiencies concerning these provisions.","evidenceIds":["e1"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e3","e4"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e5"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e6"]}],"timing":[{"text":"The new visit takes place within a period of three months.","evidenceIds":["e1"]}],"limitations":["The text does not state from which day the three months run, or when and about what exactly the delegate must be informed at this stage; these points stay UNKNOWN.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-510c1a3a-0552-412b-bb82-464147b6a031, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-510c1a3a-0552-412b-bb82-464147b6a031","evidenceIds":["e1"],"note":"Successor for point 2.6, second paragraph: follow-up visit and informing the delegate."},{"type":"DEPENDS_ON","target":"lk-f793ddba-9b96-4760-b439-e4d89770c3f3","evidenceIds":["e2"],"note":"The check concerns an owner or holder with the permission under point 2.4."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e5","e7"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and annex point 2.1, which opens this regime, was replaced from 2 March 2012 (royal decree of 17 February 2012, art. 9). The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9

- inputSha256: `7408c4900ccb17564a78f860578c63497410f2c68286231851301b3766500d53`
- dependencyDigests: `{}`
- passages: dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","kind":"definition","title":"Royal decree of 28 June 2009 on dangerous goods, Arts. 1, 9° and 2: scope of the decree, covering national and international transport including loading, unloading, transfer to another mode and necessary stops; the rail part was repealed from 7 December 2017","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :"},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"9° [1 gevaarlijke goederen \" : de in paragraaf 1.2.1 van het RID en het ADR als dusdanig gedefinieerde goederen die behoren tot de klassen 2, 3 behalve [2 UN-nummers]2 1204, 2059, 3343, 3357 en 3064, 4.1 behalve UNO-nummers 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 en 3344, 4.2, 4.3, 5.1 behalve [2 UN-nummers]2 1942, 2067, 2426 en 3375, 5.2, 6.1, 6.2, 8 en 9 behalve [2 UN-nummer]2 3268.]1"},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"[Koninklijk besluit betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen]"},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Art. 2_BRUSSELS_HOOFDSTEDELIJK_GEWEST.\n[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"(2)<KB 2013-12-21/53, art. 15, 003; Inwerkingtreding : 01-02-2014>"},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Scope rule without an addressee: it covers national and international transport of dangerous goods, originally by road or rail; for the present reading by road only, see the exceptions.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Unless expressly provided otherwise, the decree applies to that transport, including loading and unloading, transfer from or to another transport mode and the necessary stops during the transport.","evidenceIds":["e1"]},"conditions":[{"text":"\"Dangerous goods\" has a restricted meaning (Art. 1, 9°): goods defined as such in 1.2.1 of the RID and the ADR that belong to class 2; class 3 except UN 1204, 2059, 3343, 3357 and 3064; class 4.1 except UN 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 and 3344; classes 4.2 and 4.3; class 5.1 except UN 1942, 2067, 2426 and 3375; classes 5.2, 6.1, 6.2 and 8; and class 9 except UN 3268.","evidenceIds":["e7"]}],"exceptions":[{"text":"Express provisions to the contrary.","evidenceIds":["e1"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by or under the responsibility of the armed forces, or to transport that takes place wholly within an enclosed area (Art. 2, second paragraph).","evidenceIds":["e2","e3","e4"]},{"text":"Explosive and radioactive substances: the title of the decree excludes them, and the definition in Art. 1, 9°, does not list classes 1 and 7.","evidenceIds":["e8","e7"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then this archived decree can concern road transport (ADR) only.","evidenceIds":["e5","e6"]},{"text":"Brussels-Capital Region: the archive shows Art. 2 as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e9"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). It prints no version dates. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The archive shows no separate Flemish or Walloon version of this article, only the Brussels repeal; the Brussels rules that replaced it are not archived and were not read. The royal decree of 2 November 2017 on rail transport is not archived; only the title note about it was read. ADR and RID are not archived and were not read.","The archived Flemish and Walloon versions of Art. 1 have the same text of point 9° as the base version. Goods outside the definition can fall under other rules; those were not examined. What counts as an enclosed area is not defined in Art. 2.","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","Review 2026-12-10 (Fable, against the saved texts): added the two exclusions of art. 2, second paragraph, from the cited passage, because the scope statement left them out.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b26-im2): the restricted definition, the exclusion in the title, the rail repeal and the Brussels repeal were added with quotations, and the jurisdiction was changed from UNKNOWN to BE. Not yet independently reviewed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e9","e10","e11"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and the quoted definition in art. 1, 9°, has had its present wording since 1 February 2014. The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cc722313-f944-407b-8266-ab8a498ca193

- inputSha256: `1ca4c396a612521e7e6f5e5b25099a1c04e41f62f7c7e3c69ba859b9079e8b29`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "7408c4900ccb17564a78f860578c63497410f2c68286231851301b3766500d53"}`
- passages: dangerous-goods-royal-decree-2009/p-db445167a0cff795209c0b32 (cited), dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (cited), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (context), dangerous-goods-royal-decree-2009/p-ed7372eb9233426bcacd95f6 (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (cited), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-62249fd95038a2de4e0714e8 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc722313-f944-407b-8266-ab8a498ca193","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 3.3.2 (not Brussels since 27 October 2022): every tank or battery vehicle carries on its rear the operator's name or identifying letters and the telephone number to call in an accident, in characters at least 7 cm high and 1 cm wide; for tanks whose approval certificate is drawn up in Belgium","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-50a4bdcabe1390aa0f0b03c6","quote":"3.3.2. Op de achterkant van elk tank- of batterijvoertuig (wagen, oplegger of aanhangwagen) moeten volgende gegevens aangebracht worden : de naam of de kenletters van de ondernemer en het telefoonnummer van de ondernemer of van het kantoor der firma, die bij ongeval moet verwittigd worden."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-50a4bdcabe1390aa0f0b03c6","quote":"De letters en cijfers van deze aanduidingen moeten ten minste 7 cm hoog en 1 cm breed zijn."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-c7d65d335fca8db241320c1c","quote":"3.3.2. Op de achterkant van elk tank- of batterijvoertuig (wagen, oplegger of aanhangwagen) moeten volgende gegevens aangebracht worden : de naam of de kenletters van de ondernemer en het telefoonnummer van de ondernemer of van het kantoor der firma, die bij ongeval moet verwittigd worden."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-c7d65d335fca8db241320c1c","quote":"De letters en cijfers van deze aanduidingen moeten ten minste 7 cm hoog en 1 cm breed zijn."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-db445167a0cff795209c0b32","quote":"De kenmerken en opschriften op de tanks waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten."},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-c7d65d335fca8db241320c1c","quote":"De kenmerken en opschriften op de tanks waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten."},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-50a4bdcabe1390aa0f0b03c6","quote":"3.4.1. De bepalingen van de punten 3.1.2, 3.2 en 3.3 van onderhavige bijlage gelden ook voor kunststoftanks."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e14","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"},{"id":"e15","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."},{"id":"e16","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"(3)<BVR 2023-06-02/03, art. 3, 019; Inwerkingtreding : 07-07-2023>"}],"actor":{"text":"Worded in the passive; the information shown is that of the operator (ondernemer). No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e1","e3","e15"]},"action":{"text":"The following must be shown on the rear of every tank or battery vehicle (lorry, semi-trailer or trailer): the name or the identifying letters of the operator, and the telephone number of the operator or of the firm's office that must be notified in an accident.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The introduction of point 3.3 covers the marks and inscriptions on tanks whose approval certificate is drawn up in Belgium.","evidenceIds":["e5","e6"]},{"text":"The provisions of point 3.3 also apply to plastic tanks (point 3.4.1).","evidenceIds":["e7"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e8"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e11"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e9"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, allow clearly defined, temporary transports on Belgian territory under conditions other than those of the decree (Art. 12).","evidenceIds":["e10"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e12","e13"]}],"timing":[{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e14"]}],"quantities":[{"text":"The letters and figures are at least 7 cm high and 1 cm wide.","evidenceIds":["e2","e4"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at this point; the archive shows no separate Walloon version of the annex. In the Flemish version the 2023 amendment changed only the introduction of point 3.4 on plastic tanks. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","The condition on the approval certificate comes from the introduction of point 3.3, while point 3.3.2 says \"every\" tank or battery vehicle. It is read here as limited by that introduction; the text does not say this expressly. It is not limited to vehicles registered in Belgium.","The text does not define \"ondernemer\" (operator) or \"tankvoertuig\" (tank vehicle), and does not say who must fix the information, in which language or colour, or whether the number must be answered at all times. Battery vehicle and the tank types refer to section 1.2.1 of the ADR (Art. 1, 10°), which is not archived and was not read. Whether an ordinary lorry with a separate small fuel tank is covered was not determined.","The identification plate of point 3.3.1 and the ADR's own marking and placarding rules are separate and not restated.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e8"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-07","evidenceIds":["e16","e11","e14"],"note":"Latest start among the parts this record states. The record also covers plastic tanks (annex point 3.4.1); the opening words of point 3.4, which say which plastic tanks are meant, were changed for the Flemish Region from 7 July 2023 (Flemish Government decree of 2 June 2023, art. 3). The Brussels repeal dates from 27 October 2022. Point 3.3.2 itself carries no amendment marker and stands in the royal decree of 28 June 2009, in force since 10 July 2009, so it applied earlier. The amending decrees are not archived; the dates rest on the Justel notes."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-edc3a459-8300-48cb-84e9-ea87eebfb303

- inputSha256: `49e1ea4ab672bf9b3b3019d1c464a10efe64769a2d2d98cef13231e338463504`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "7408c4900ccb17564a78f860578c63497410f2c68286231851301b3766500d53"}`
- passages: dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (cited), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-edc3a459-8300-48cb-84e9-ea87eebfb303","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 4.1, 3° (not Brussels since 27 October 2022): in vehicles registered in Belgium, the fire extinguishers referred to in section 8.1.4.1 a) of the ADR must be in the cab within the driver's reach","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-56c93f79c554b915537ef928","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"3° \" voertuig \" : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Worded in terms of the equipment. No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"The fire extinguishers referred to in section 8.1.4.1 a) of the ADR must be in the cab within the driver's reach.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The transport is carried out with vehicles registered in Belgium.","evidenceIds":["e1","e5"]},{"text":"The extinguisher is one referred to in section 8.1.4.1 a) of the ADR; the rule does not extend to the other extinguishers of section 8.1.4.","evidenceIds":["e2","e3"]},{"text":"Vehicle (Art. 1, 3°): a motor vehicle for road use with at least four wheels and a design maximum speed above 25 km/h, and any trailer. Vehicles that run on rails, mobile machinery and agricultural and forestry tractors are excepted, provided that they do not drive faster than 40 km/h when carrying dangerous goods.","evidenceIds":["e6"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e7"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e8"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e9"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, grant individual permits for transports of dangerous goods on Belgian territory that the decree prohibits, or allow such transports under conditions other than those of the decree, provided that the transports are clearly defined and temporary (Art. 12).","evidenceIds":["e10"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e11","e12"]}],"timing":[{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e13"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at point 4.1; the archive shows no separate Walloon version of the annex. The French text and the authentic Gazette text were not compared. No amendment marker stands inside point 4.1 in either version; the annex as a whole was amended several times, and the wording of 2009 was not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","The ADR is not archived and was not read: which vehicles need extinguishers, how many and of which capacity, and which exemptions exist for small quantities are UNKNOWN here. Which extinguishers section 8.1.4.1 a) means is also UNKNOWN. This record does not say that every vehicle carrying dangerous goods needs an extinguisher.","Art. 27 allows, for domestic transport, certain older vehicles that do not conform to the ADR; the text does not say how point 4 applies to them. Vehicles registered outside Belgium are not covered by point 4.","Other rules of point 4: point 4.1, 1° (conformity mark) in lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7; point 4.1, 2° (final validity date) in lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5; point 4.2 (main switch) in lk-690a723d-dc8a-470b-8e7a-986243575fa6.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b","evidenceIds":["e2","e3"],"note":"Successor for the place in the cab (3°)."},{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e7"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e8","e13"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and no amendment marker stands in the quoted rule. The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5

- inputSha256: `476678d084746d41413187b7117d0c7ce3df781a879eb7d2a28da9086ea16c70`
- dependencyDigests: `{"lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7": "0af88a0ed1d593cae7ceacb0df7ecb3be05388711d171d45a28ae7638cf3bf9c", "lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "7408c4900ccb17564a78f860578c63497410f2c68286231851301b3766500d53"}`
- passages: dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (cited), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5","kind":"deadline","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 4.1, 2° (not Brussels since 27 October 2022): in vehicles registered in Belgium, fire extinguishers with the BENOR V conformity mark have a final validity date five years after their date of manufacture","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-56c93f79c554b915537ef928","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"3° \" voertuig \" : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"},{"id":"e14","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR."},{"id":"e15","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR."}],"actor":{"text":"Worded in terms of the equipment. No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e1","e2","e3","e4"]},"action":{"text":"Fire extinguishers with the BENOR V conformity mark have a final validity date equal to the date of manufacture plus five years.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The transport is carried out with vehicles registered in Belgium.","evidenceIds":["e1","e5"]},{"text":"The extinguisher carries the BENOR V conformity mark.","evidenceIds":["e2","e3"]},{"text":"Vehicle (Art. 1, 3°): a motor vehicle for road use with at least four wheels and a design maximum speed above 25 km/h, and any trailer. Vehicles that run on rails, mobile machinery and agricultural and forestry tractors are excepted, provided that they do not drive faster than 40 km/h when carrying dangerous goods.","evidenceIds":["e6"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e7"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e8"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e9"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, grant individual permits for transports of dangerous goods on Belgian territory that the decree prohibits, or allow such transports under conditions other than those of the decree, provided that the transports are clearly defined and temporary (Art. 12).","evidenceIds":["e10"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Extinguishers with the BENOR V mark have a final validity date of the date of manufacture plus five years.","evidenceIds":["e2","e3"]},{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e13"]}],"quantities":[{"text":"Five years from the date of manufacture, for extinguishers with the BENOR V mark.","evidenceIds":["e2","e3"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at point 4.1; the archive shows no separate Walloon version of the annex. The French text and the authentic Gazette text were not compared. No amendment marker stands inside point 4.1 in either version; the annex as a whole was amended several times, and the wording of 2009 was not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","The limit is stated only for extinguishers with the BENOR V mark; the text gives no limit for those with another recognised mark.","Point 2° does not repeat the words \"prescribed by section 8.1.4 of the ADR\". Whether it also covers BENOR V extinguishers carried in addition to the prescribed ones is not stated: UNKNOWN. Nor does it say what must happen to an extinguisher after its final validity date.","The ADR is not archived and was not read: which vehicles need extinguishers, how many and of which capacity, and which exemptions exist for small quantities are UNKNOWN here. Inspection and sealing rules, if any, in the ADR are not restated.","Art. 27 allows, for domestic transport, certain older vehicles that do not conform to the ADR; the text does not say how point 4 applies to them. Vehicles registered outside Belgium are not covered by point 4.","Other rules of point 4: point 4.1, 1° (conformity mark) in lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7; point 4.1, 3° (place in the cab) in lk-edc3a459-8300-48cb-84e9-ea87eebfb303; point 4.2 (main switch) in lk-690a723d-dc8a-470b-8e7a-986243575fa6.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b","evidenceIds":["e2","e3"],"note":"Successor for the final validity date (2°)."},{"type":"DEPENDS_ON","target":"lk-3afc83cf-efd0-48fb-b999-f842d7bc87e7","evidenceIds":["e14","e2","e15","e3"],"note":"That record states the conformity mark rule of 1°, including the BENOR V mark on which 2° builds."},{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e7"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e8","e13"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and no amendment marker stands in the quoted rule. The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f793ddba-9b96-4760-b439-e4d89770c3f3

- inputSha256: `c3d8c37915a70ba844f3d3bb3b1e9c690739c2ac3522266bbdf49473982f45d5`
- dependencyDigests: `{"lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5": "acd9e39dbb4cf676dc56fa68dcf2caf1314b9dc25087ed25bdfc93c7b8fde510"}`
- passages: dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (cited), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (context), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f793ddba-9b96-4760-b439-e4d89770c3f3","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.4: the minister's delegate gives an IBC owner or holder permission to do its own periodic inspections if the dossier shows that all conditions of point 2.2 are met","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Delegate of the Minister (gemachtigde van de Minister).","evidenceIds":["e1"]},"action":{"text":"Gives the owner or holder of IBCs the permission to carry out periodic tests and inspections on IBCs.","evidenceIds":["e1"]},"conditions":[{"text":"The dossier filed under point 2.4 shows that all conditions of point 2.2 are met.","evidenceIds":["e1"]},{"text":"The owner or holder of intermediate bulk containers (IBCs) wants to carry out the periodic leakproofness tests and inspections itself, instead of having a recognised institution do them; it then needs to meet the conditions of point 2.2 and have the permission of the minister's delegate.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]}],"limitations":["The text sets no decision deadline and no period of validity, and does not describe a refusal. The other provisions of the decree on the delegate were not analysed here.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-864272d3-0e10-4d82-86d8-40d917369d70, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-864272d3-0e10-4d82-86d8-40d917369d70","evidenceIds":["e1"],"note":"Successor for point 2.4, last paragraph: the permission given by the delegate."},{"type":"DEPENDS_ON","target":"lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5","evidenceIds":["e1"],"note":"The permission is decided on the dossier of the owner or holder."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e6","e8"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and annex point 2.1, which opens this regime, was replaced from 2 March 2012 (royal decree of 17 February 2012, art. 9). The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f7af966f-df28-4c88-818f-26be9a448e9b

- inputSha256: `cac3ea57809c583715a6da09d68b98d94caff2c838d7f73896021377adc4b99a`
- dependencyDigests: `{"lk-1bd5a3d8-2465-4473-808c-daf7e71adea4": "62cb7b9c00c6aa5719ecd42315c9e0abf5f59ef43a2bbc9f4402d4447c1e55f9"}`
- passages: dangerous-goods-royal-decree-2009/p-d1decad2f0726a349dc29f0c (cited), dangerous-goods-royal-decree-2009/p-24531d00a08d286705c74e3e (cited), dangerous-goods-royal-decree-2009/p-e12be6a0c759bbf409f16f5f (context), dangerous-goods-royal-decree-2009/p-93c9305fa485157711dcf44f (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f7af966f-df28-4c88-818f-26be9a448e9b","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 2.3: a recognised institution must check whether an IBC owner or holder that wants to do its own periodic inspections meets the conditions of point 2.2, and draws up a report","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-24531d00a08d286705c74e3e","quote":"2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-d1decad2f0726a349dc29f0c","quote":"2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"}],"actor":{"text":"Recognised institution.","evidenceIds":["e1"]},"action":{"text":"Must check whether the conditions of point 2.2 are met and draws up a report of that check.","evidenceIds":["e1"]},"conditions":[{"text":"The owner or holder of intermediate bulk containers (IBCs) wants to carry out the periodic leakproofness tests and inspections itself, instead of having a recognised institution do them; it then needs to meet the conditions of point 2.2 and have the permission of the minister's delegate.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"Rail: the archived title note says the provisions on transport by rail were repealed by the royal decree of 2 November 2017, Art. 28, with effect from 7 December 2017. Since then the archived decree can concern road transport (ADR) only.","evidenceIds":["e4","e5"]},{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e6"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]}],"limitations":["The text sets no time limit for the check or the report and does not say who orders it.","Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025), base version of the annex (Art. N). The archived Flemish Region version of the annex has the same wording at this point; it was not made the evidence. The archive prints no version dates for this text. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The Brussels ministerial decree of 13 October 2023 (numac 2023046501), named in the record this one was split from as containing a corresponding rule, is not archived and was not read. ADR and RID, including chapter 6.5 on IBCs, are not archived and were not read. No current nationwide or rail obligation is inferred.","UNKNOWN: whether the exclusions of Art. 2, which are worded for the transport itself, also take an IBC used only in such transport out of the inspection rules of the annex. The text does not say.","Product scope: contextual research on specialised, authorised self-inspection of IBCs; not a duty of an ordinary construction carrier and outside the present transport-document, equipment and exemption feature scope. Product relevance is separate from legal correctness (ADR 0061). Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions.","LR5 improvement 2026-12-23 (Opus, session claude-20261223-b28-im1): created as an atomic successor of lk-864272d3-0e10-4d82-86d8-40d917369d70, which joined three steps with different actors and triggers. Not yet independently reviewed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-864272d3-0e10-4d82-86d8-40d917369d70","evidenceIds":["e1"],"note":"Successor for point 2.3: check and report by the recognised institution."},{"type":"DEPENDS_ON","target":"lk-1bd5a3d8-2465-4473-808c-daf7e71adea4","evidenceIds":["e1"],"note":"The check covers the conditions of point 2.2. The target states points 2.2.1 to 2.2.3 only; points 2.2.4 (equipment) and 2.2.5 (manual and signed declaration) have no record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-10-27","evidenceIds":["e6","e8"],"note":"Latest start among the parts this record states: the repeal for the Brussels-Capital Region from 27 October 2022 (Brussels Government decree of 22 September 2022, art. 30, as shown in the Justel note). The rule itself is older: the royal decree of 28 June 2009 entered into force on 10 July 2009, and annex point 2.1, which opens this regime, was replaced from 2 March 2012 (royal decree of 17 February 2012, art. 9). The repeal date rests on the Justel note; the Brussels decree itself is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116

- inputSha256: `a9b0cdf26ceb116e4d3c16055b16db4a301f0f1d85e2bc8dd8397cdd7af72121`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (context), eu-ai-act-regulation-2024-1689/p-258688cd1d4c680f9b26d004 (cited), eu-ai-act-regulation-2024-1689/p-47bee2b7107ca9cea49bfb56 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116","kind":"obligation","title":"AI Act market surveillance access to high-risk AI documentation and datasets","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-258688cd1d4c680f9b26d004","quote":"Onverminderd de bevoegdheden krachtens Verordening (EU) 2019/1020, en voor zover relevant en beperkt tot wat nodig is om hun taken uit te voeren, verlenen aanbieders de markttoezichtautoriteiten volledige toegang tot de documentatie en tot de datasets voor het trainen, valideren en testen die worden gebruikt voor de ontwikkeling van AI-systemen met een hoog risico, onder meer, in voorkomend geval en met inachtneming van beveiligingswaarborgen, via applicatieprogramma-interfaces („API’s”) of andere relevante technische middelen en instrumenten die toegang op afstand mogelijk maken."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Providers of high-risk AI systems.","evidenceIds":["e1"]},"action":{"text":"Give market surveillance authorities full access to relevant documentation and development training, validation and test datasets.","evidenceIds":["e1"]},"conditions":[{"text":"Access limited to what is relevant and necessary for authority tasks; remote access where appropriate subject to security safeguards.","evidenceIds":["e1"]}],"limitations":["Archived consolidated text of 27 July 2026; verify authentic acts, commencement dates, roles, system classification and linked provisions. For the sectoral authority, consult the derogation in Article 74(3), second subparagraph. No classification of Flie is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e2","e3","e4","e5"],"note":"Latest start among the parts the rule needs. Article 74(12) of Regulation (EU) 2024/1689 (AI Act) is in Chapter IX, which falls under the general application date of 2 August 2026. It concerns high-risk systems, and the classification and requirements of Chapter III, Sections 1 to 3, apply only from 2 December 2027 (Annex III) and 2 August 2028 (Article 6(1) and Annex I) under Article 113, as changed by Regulation (EU) 2026/1744. From 2 August 2028 the rule applies to every group in the record. It applies earlier to Annex III systems, and whether it already has effect between 2 August 2026 and 2 December 2027 is not settled in the archived text."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0e4aff7a-9f73-4a2a-8434-f68303260fe0

- inputSha256: `7ff6f2d2fc9a2681da4ce713128fe95c3d54d18a083a1b6f31f1b77de7f64243`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-cca9b2cd66b1202351ab0de7 (context), eu-ai-act-regulation-2024-1689/p-9f7362368c322e877dbee96a (cited), eu-ai-act-regulation-2024-1689/p-fa71ee8deadcc40e585c2f5a (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context), eu-ai-act-regulation-2024-1689/p-4cc2465851bc3481408dccbf (cited), eu-ai-act-regulation-2024-1689/p-8b57b06bbb8864f1a33f2266 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0e4aff7a-9f73-4a2a-8434-f68303260fe0","kind":"obligation","title":"Providers and deployers of AI systems must take measures to support the AI literacy of their staff and of others who operate or use the systems on their behalf","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9f7362368c322e877dbee96a","quote":"Aanbieders en gebruiksverantwoordelijken van AI-systemen nemen maatregelen om de ontwikkeling van AI-geletterdheid van hun personeel en andere personen die namens hen AI-systemen exploiteren en gebruiken, te ondersteunen"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9f7362368c322e877dbee96a","quote":"Deze verplichting houdt niet in dat aanbieders of gebruiksverantwoordelijken een bepaald niveau van AI-geletterdheid moeten waarborgen voor personen."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-9f7362368c322e877dbee96a","quote":"en houden daarbij rekening met hun technische kennis, ervaring, onderwijs en opleiding en de context waarin de AI-systemen zullen worden gebruikt, evenals met de personen of groepen personen ten aanzien van wie de AI-systemen zullen worden gebruikt."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4cc2465851bc3481408dccbf","quote":"02024R1689 — NL — 27.07.2026 — 001.001"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-4cc2465851bc3481408dccbf","quote":"24.7.2026"}],"actor":{"text":"Providers and deployers of AI systems, whether or not the system is high-risk.","evidenceIds":["e1"]},"action":{"text":"Take measures to support the development of AI literacy of their staff and of other persons who operate and use AI systems on their behalf.","evidenceIds":["e1"]},"conditions":[{"text":"The measures take into account the technical knowledge, experience, education and training of those people, the context in which the AI systems will be used, and the persons or groups of persons on whom the systems will be used.","evidenceIds":["e3"]}],"exceptions":[{"text":"Providers and deployers need not guarantee a particular level of AI literacy for anyone.","evidenceIds":["e2"]}],"timing":[{"text":"Chapter I, which contains Article 4, applies from 2 February 2025.","evidenceIds":["e4"]}],"limitations":["Read in the archived Dutch consolidated text of 27 July 2026, which is for information only and includes Regulation (EU) 2026/1744 (OJ L 1744, 24.7.2026) and two corrigenda. The authentic Official Journal acts, the amending regulation itself and any change after 27 July 2026 are not in the archive.","Article 4 is marked as replaced by Regulation (EU) 2026/1744. The quoted wording stands in the consolidation dated 27 July 2026; the earlier wording, and the provision fixing the day on which the new wording took effect, are not in the archive. The quoted wording must not be read back to 2 February 2025.","The exclusions of Article 2 (for example personal non-professional use) are not modelled here.","Research proposition, not validated and not an executable rule. Empty claim lists do not establish that no other condition or exception exists."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-07-27","evidenceIds":["e5","e6","e4"],"note":"Start of the present wording of Article 4 of Regulation (EU) 2024/1689 (AI Act), which Regulation (EU) 2026/1744 (Official Journal of 24 July 2026) replaced. The archived consolidated version that contains it is dated 27 July 2026. The entry-into-force article of the amending regulation is not archived, so the exact day rests on that consolidation date. Chapter I, with an earlier wording of Article 4, has applied since 2 February 2025."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-114e576b-95e3-44c8-9d69-bb2584b846f1

- inputSha256: `4c7ef4b117b11d48178f1247106ef46edda65366508979104dc6d97face95f02`
- dependencyDigests: `{}`
- passages: eu-ai-act-regulation-2024-1689/p-3bc4777ca9ec8fd289f150cf (context), eu-ai-act-regulation-2024-1689/p-3bc31c3def1d257afeaf7bcd (cited), eu-ai-act-regulation-2024-1689/p-b7ba3d47d672815bd23ab72c (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-114e576b-95e3-44c8-9d69-bb2584b846f1","kind":"obligation","title":"High-risk AI instructions: human oversight and log mechanisms","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc31c3def1d257afeaf7bcd","quote":"de in artikel 14 bedoelde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van de AI-systemen met een hoog risico door gebruiksverantwoordelijken te vergemakkelijken;"},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3bc31c3def1d257afeaf7bcd","quote":"in voorkomend geval, een beschrijving van de mechanismen in het AI-systeem met een hoog risico die gebruiksverantwoordelijken in staat stellen de logs naar behoren te verzamelen, op te slaan en te interpreteren overeenkomstig artikel 12."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:"},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en"},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt"}],"actor":{"text":"Provider preparing the instructions under article 13.","evidenceIds":["e1"]},"action":{"text":"Describe human oversight measures and technical measures facilitating output interpretation.","evidenceIds":["e1"]},"conditions":[{"text":"Where applicable, describe mechanisms enabling deployers to collect, store and interpret logs properly under article 12.","evidenceIds":["e2"]}],"limitations":["Archived consolidated text; verify articles 2, 6, 113, relevant annexes, authentic amendments and role-specific applicability. No classification of Flie as high-risk is inferred.","Research proposition reviewed by Fable against the saved texts, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2028-08-02","evidenceIds":["e3","e4","e5"],"note":"Future rule. Article 13 of Regulation (EU) 2024/1689 (AI Act) is in Chapter III, Sections 1 to 3. Under Article 113, as changed by Regulation (EU) 2026/1744, those sections apply from 2 December 2027 to Annex III high-risk systems and from 2 August 2028 to high-risk systems under Article 6(1) and Annex I. The record covers both groups, so the later date is given: for Annex III systems, which include AI for recruitment and staff management, the rule already applies from 2 December 2027."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidated text of 27 July 2026; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### dangerous-goods-royal-decree-2009 p-50a4bdcabe1390aa0f0b03c6 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
3.3.2. Op de achterkant van elk tank- of batterijvoertuig (wagen, oplegger of aanhangwagen) moeten volgende gegevens aangebracht worden : de naam of de kenletters van de ondernemer en het telefoonnummer van de ondernemer of van het kantoor der firma, die bij ongeval moet verwittigd worden.
De letters en cijfers van deze aanduidingen moeten ten minste 7 cm hoog en 1 cm breed zijn.
3.4. Tanks uit kunststof
De door hoofdstuk 6.9 van het RID en van het ADR beoogde tanks uit kunststof, waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.4.1. De bepalingen van de punten 3.1.2, 3.2 en 3.3 van onderhavige bijlage gelden ook voor kunststoftanks.
3.4.2. Bij de beproevingen van atmosferische tanks uit gewapende kunststof mag gebruik gemaakt worden van hydraulische druk of van druk uitgeoefend met behulp van een luchtkussen, maar niet van luchtdruk.
3.5 Voor de bouw volgens een goedkeuringscertificaat afgeleverd door een der erkende instellingen bedoeld in artikel 17 van dit besluit, dient de fabrikant een vergunning te bekomen van die erkende instelling alvorens de bouw van de tank aan te vatten.
3.5.1. Om deze vergunning te verkrijgen moet hij de hiernavolgende documenten indienen bij die instelling.
3.5.1.1. Een fabricageschema dat op zijn minst de volgende inlichtingen bevat :
- het goedkeuringsnummer van het prototype;
- de afmetingen van de tank;
en voor vaste tanks :
- de afmetingen van het chassis;
- het bevestigingssysteem van de tank(s) op het chassis;
- de ligging van het zwaartepunt van de tankwagon, de tankoplegger of de tankaanhangwagen.
3.5.1.2. Een inlichtingsfiche die o.m. de volgende gegevens bevat :
- de lijst, de plaatsing en de bescherming van de gebruikte uitrustingen;
- de mechanische eigenschappen en de dikte van de basisfabricagematerialen.
- de tank-code en, in voorkomend geval, de aard van de te vervoeren producten.
3.5.1.3. De goedkeuringsattesten betreffende de lasmethoden.
```

### dangerous-goods-royal-decree-2009 p-7dadd6773e21a31e2d23a387 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
3.5.1.4. Geldige bekwaamheidsverklaringen van de lassers.
3.5.2. De erkende instelling gaat na of het constructieplan in overeenstemming is met het goedkeuringscertificaat en beantwoordt aan de reglementering. Indien dit het geval is verleent ze de toelating voor constructie.
3.5.3. De voorafgaande bepalingen van 3.5 zijn niet van toepassing op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur.
4. VEILIGHEIDSUITRUSTING
De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :
4.1 Brandblusapparaten
1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR.
2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar.
3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden.
4.2 Hoofdschakelaar
De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram.
5. CONSTRUCTIE EN GOEDKEURING VAN VOERTUIGEN
Voor de voertuigen ingeschreven in België mogen de schokbrekers bij tankvoertuigen niet rechtstreeks aan de tank bevestigd zijn.
6. PRECISERINGEN
6.1. De gemachtigde van de Minister kan zo nodig via richtlijnen de uitvoeringsdetails preciseren van de bepalingen die betrekking hebben op deze bijlage.
Gezien om te worden gevoegd bij Ons besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke stoffen, met uitzondering van ontplofbare en radioactieve stoffen.
----------
(1)<KB 2012-02-17/02, art. 9, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 19, 003; Inwerkingtreding : 01-02-2014>
Art. N_VLAAMS_GEWEST.
```

### dangerous-goods-royal-decree-2009 p-d35b50fc5a1a962ec0f0db1d (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Bijlage.
Preciseringen met betrekking tot de bepalingen van het RID en van het ADR.
1. TOEZICHT OP DE VERVAARDIGING, RECONSTRUCTIE OF RECONDITIONERING VAN VERPAKKINGEN, IBC'S EN GROTE VERPAKKINGEN
1.1. Het toezicht op de vervaardiging, reconstructie of reconditionering :
- van de door de hoofding van hoofdstukken 6.1 en 6.3 van het RID en van het ADR beoogde verpakkingen;
- van de door de hoofding van hoofdstuk 6.5 van het RID en van het ADR beoogde IBC's;
- van de door de hoofding van hoofdstuk 6.6 van het RID en van het ADR beoogde grote verpakkingen,
die van een in België afgeleverd UN-, RID/ADR- of reconditioneringskenmerk voorzien worden, bestaat uit de interne inspectie, uitgeoefend door de fabrikant, en het extern toezicht, uitgeoefend door een door de Minister erkende instelling.
1.2. De interne inspectie wordt in overeenstemming met de instructies van de gemachtigde van de Minister uitgevoerd en bestaat uit de initiële controle, de fabricagecontrole, de eindcontrole en het optekenen van de resultaten.
1.2.1. Bij de initiële controle, vóór de vervaardiging, reconstructie of reconditionering, moet men er zich van vergewissen dat de grondstof, de voorwerpen en de andere materialen die gaan gebruikt worden overeenstemmen met die welke bij de prototypekeuring gebruikt werden.
1.2.2. De fabricagecontrole bestaat uit :
- het testen van de vervaardigings-, reconstructie-, reconditionerings- en controle-installaties met verloren stalen bij het opstarten van de vervaardiging, reconstructie of reconditionering en telkens wanneer de uitrusting aangepast wordt;
- controles op het proces en op het eindproduct tijdens de vervaardiging, reconstructie of reconditionering.
1.2.3. Als eindcontrole worden de verpakkingen, IBC's of grote verpakkingen na de vervaardiging, reconstructie of reconditionering geïnspecteerd. Iedere IBC en iedere grote verpakking moet afzonderlijk geschouwd worden voor hij in gebruik wordt genomen.
De dichtheidsbeproeving voorafgaand aan de ingebruikname van de IBC's wordt door de fabrikant verricht.
1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard.
1.2.5. De interne inspectie moet door competent personeel uitgeoefend worden.
1.2.6. De fabrikant moet over de vereiste installaties beschikken om de interne inspectie uit te voeren.
1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens één keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier.
1.4. Maatregelen in geval van tekortkoming
```

### dangerous-goods-royal-decree-2009 p-c7d65d335fca8db241320c1c (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
1° op de tanks die uitsluitend binnenlands vervoer verrichten van :
- stoffen van de klasse 3 met een vlampunt groter dan 23 °C en kleiner dan of gelijk aan 60 °C, zonder nevengevaren;
- stoffen van [2 UN-nummer]2 1202 met een vlampunt groter dan 60 °C en kleiner dan of gelijk aan 100 °C;
- stoffen van UN-nummers 3256 en 3257.
2° op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur en die voldoen aan een van de in paragraaf 6.8.2.6 of 6.8.3.6 van het ADR vermelde normen;
3° op de tanks waarvan de uitrusting ontworpen werd overeenkomstig één van de in paragraaf 6.8.2.6 van het ADR vermelde normen met betrekking op de uitrusting.
3.2.2. Bescherming van de uitrustingen
Bij de vaste tanks wordt aangenomen dat aan de eisen van paragraaf 6.8.2.2.1 van het ADR betreffende de bescherming van de uitrustingen tegen de risico's van afrukking of beschadiging is voldaan indien de structuur- en dienstuitrustingen die rechtstreeks op de houder zijn bevestigd op de volgende plaatsen aangebracht worden :
- aan de onderkant van de houder, in een sector die reikt over een hoek van 60° aan weerszijden van zijn onderste beschrijvende rechte;
- aan de bovenkant van de houder, in een sector die reikt over een hoek van 30° aan weerszijden van zijn bovenste beschrijvende rechte, indien een bescherming het (of de) toebehoren volledig omsluit; de hoogte van deze bescherming moet groter zijn dan die van het (of de) te beschermen toebehoren en de bescherming mag niet vervormen door de inwerking van het totaal gewicht van het voertuig en zijn nuttige last, in omgekantelde stand;
- op de achterste en voorste wand van de houder, buiten de welvingsstraal en de rechte rand; elk deel van de uitrusting op de achterwand van de houder moet zich ten minste 10 cm vóór het achterste punt van de schokbreker bevinden.
Voor elk ander constructietype moeten de erkende instellingen zich er vooraf mee akkoord verklaren, na er zich van vergewist te hebben dat aan de vereisten van 6.8.2.2.1 van het ADR is voldaan.
3.3. Kenmerken
De kenmerken en opschriften op de tanks waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.3.1. Het kenplaatje van tank- of batterijvoertuigen moet gemakkelijk waarneembaar en leesbaar zijn voor een waarnemer die op de grond staat.
3.3.2. Op de achterkant van elk tank- of batterijvoertuig (wagen, oplegger of aanhangwagen) moeten volgende gegevens aangebracht worden : de naam of de kenletters van de ondernemer en het telefoonnummer van de ondernemer of van het kantoor der firma, die bij ongeval moet verwittigd worden.
De letters en cijfers van deze aanduidingen moeten ten minste 7 cm hoog en 1 cm breed zijn.
3.4. Tanks uit kunststof
De door hoofdstuk 6.9 [3 en 6.13]3 van het RID en van het ADR beoogde tanks uit kunststof, waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.4.1. De bepalingen van de punten 3.1.2, 3.2 en 3.3 van onderhavige bijlage gelden ook voor kunststoftanks.
```

### dangerous-goods-royal-decree-2009 p-56c93f79c554b915537ef928 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
3.4.2. Bij de beproevingen van atmosferische tanks uit gewapende kunststof mag gebruik gemaakt worden van hydraulische druk of van druk uitgeoefend met behulp van een luchtkussen, maar niet van luchtdruk.
3.5 Voor de bouw volgens een goedkeuringscertificaat afgeleverd door een der erkende instellingen bedoeld in artikel 17 van dit besluit, dient de fabrikant een vergunning te bekomen van die erkende instelling alvorens de bouw van de tank aan te vatten.
3.5.1. Om deze vergunning te verkrijgen moet hij de hiernavolgende documenten indienen bij die instelling.
3.5.1.1. Een fabricageschema dat op zijn minst de volgende inlichtingen bevat :
- het goedkeuringsnummer van het prototype;
- de afmetingen van de tank;
en voor vaste tanks :
- de afmetingen van het chassis;
- het bevestigingssysteem van de tank(s) op het chassis;
- de ligging van het zwaartepunt van de tankwagon, de tankoplegger of de tankaanhangwagen.
3.5.1.2. Een inlichtingsfiche die o.m. de volgende gegevens bevat :
- de lijst, de plaatsing en de bescherming van de gebruikte uitrustingen;
- de mechanische eigenschappen en de dikte van de basisfabricagematerialen.
- de tank-code en, in voorkomend geval, de aard van de te vervoeren producten.
3.5.1.3. De goedkeuringsattesten betreffende de lasmethoden.
3.5.1.4. Geldige bekwaamheidsverklaringen van de lassers.
3.5.2. De erkende instelling gaat na of het constructieplan in overeenstemming is met het goedkeuringscertificaat en beantwoordt aan de reglementering. Indien dit het geval is verleent ze de toelating voor constructie.
3.5.3. De voorafgaande bepalingen van 3.5 zijn niet van toepassing op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur.
4. VEILIGHEIDSUITRUSTING
De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :
```

### dangerous-goods-royal-decree-2009 p-e7b68433930361105849a232 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
4.1 Brandblusapparaten
1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR.
2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar.
3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden.
4.2 Hoofdschakelaar
De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram.
5. CONSTRUCTIE EN GOEDKEURING VAN VOERTUIGEN
Voor de voertuigen ingeschreven in België mogen de schokbrekers bij tankvoertuigen niet rechtstreeks aan de tank bevestigd zijn.
6. PRECISERINGEN
6.1. De gemachtigde van de Minister kan zo nodig via richtlijnen de uitvoeringsdetails preciseren van de bepalingen die betrekking hebben op deze bijlage.
Gezien om te worden gevoegd bij Ons besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke stoffen, met uitzondering van ontplofbare en radioactieve stoffen.
----------
(1)<KB 2012-02-17/02, art. 9, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 19, 003; Inwerkingtreding : 01-02-2014>
(3)<BVR 2023-06-02/03, art. 3, 019; Inwerkingtreding : 07-07-2023>
Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-3e564a067acfabc3a7d7e47a (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Handtekening
Gegeven te Brussel, 28 juni 2009.
ALBERT
Van Koningswege :
De Eerste Minister,
H. VAN ROMPUY
De Vice-Eerste Minister en Minister van Financiën en Institutionele Hervormingen,
D. REYNDERS
De Minister van Binnenlandse Zaken,
G. DE PADT
De Staatssecretaris voor Mobiliteit,
E. SCHOUPPE
```

### dangerous-goods-royal-decree-2009 p-2a7737000c85e1d7ef2c28f7 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied
```

### dangerous-goods-royal-decree-2009 p-79996dc48743b4ef480cbd57 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Artikel 1.[3 Le présent arrêté transpose partiellement la Directive 2008/68/CE du Parlement européen et du Conseil du 24 septembre 2008 relative au transport intérieur des marchandises dangereuses, modifiée par les Directives 2010/61/UE de la Commission du 2 septembre 2010, 2012/45/UE de la Commission du 3 décembre 2012, 2014/103/UE de la Commission du 21 novembre 2014 et 2016/2309 de la Commission du 16 décembre 2016 . ]3
Voor de toepassing van dit besluit wordt verstaan onder :
1° " ADR " : het Europese verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg, ondertekend te Genève op 30 september 1957, als gewijzigd;
2° " RID " : het reglement betreffende het internationaal vervoer van gevaarlijke goederen per spoor, als opgenomen in bijlage C bij het Verdrag betreffende het internationale spoorwegvervoer (COTIF), gesloten te Vilnius op 3 juni 1999, als gewijzigd;
3° " voertuig " : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;
4° " wagon " : spoorvoertuig zonder eigen aandrijving dat op eigen wielen op rails rijdt en wordt gebruikt voor het vervoer van goederen;
5° " Minister " : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort;
6° [2 "Gemachtigde van de minister" : de directeur-generaal van het directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer voor wat betreft de toepassing van de voorschriften van het ADR - de directeur van de nationale veiligheidsinstantie van de spoorwegen voor wat betreft de toepassing van de voorschriften van het RID;]2
7° " klassen " : de klassen van gevaarlijke goederen opgesomd in paragraaf 2.1.1.1 van het RID en het ADR;
8° [2 "UN-nummer" : het uit vier cijfers bestaande identificatienummer van de gevaarlijke goederen overeenkomstig de "Model Regulations", opgenomen als bijlage bij de "Recommendations on the Transport of Dangerous Goods", gepubliceerd door de Verenigde Naties, in zijn meest recente uitgave;]2
9° [1 gevaarlijke goederen " : de in paragraaf 1.2.1 van het RID en het ADR als dusdanig gedefinieerde goederen die behoren tot de klassen 2, 3 behalve [2 UN-nummers]2 1204, 2059, 3343, 3357 en 3064, 4.1 behalve UNO-nummers 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 en 3344, 4.2, 4.3, 5.1 behalve [2 UN-nummers]2 1942, 2067, 2426 en 3375, 5.2, 6.1, 6.2, 8 en 9 behalve [2 UN-nummer]2 3268.]1
10° " verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, [1 vacuümtank voor afvalstoffen]1 vaste tank, afneembare tank, mobiele tank, tankcontainer, wissellaadtank, transporteenheid, batterijvoertuig " : verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, vaste tank, afneembare tank, mobiele tank, tankcontainer, transporteenheid, batterijvoertuig gedefinieerd in afdeling 1.2.1 van het RID en het ADR;
11° " bevoegde overheid " voor de toepassing van de voorschriften van het RID en het ADR : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort, zijn gemachtigde of elke andere instantie die uitdrukkelijk aangeduid is voor een bijzonder geval.
----------
(1)<KB 2012-02-17/02, art. 6, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 15, 003; Inwerkingtreding : 01-02-2014>
(3)<BESL 2017-11-16/19, art. 2, 008; Inwerkingtreding : 11-01-2018>
Art. 1_WAALS_GEWEST.
[9 Bij dit besluit wordt Richtlijn 2008/68/EG van het Europees Parlement en de Raad van 24 september 2008 betreffende het vervoer van gevaarlijke goederen over land, gewijzigd bij de Richtlijnen 2010/61/EU van de Commissie van 2 september 2010, 2012/45/EU van de Commissie van 3 december 2012, 2014/103/EU van de Commissie van 21 november 2014, 2016/2309/EU van de Commissie van 16 december 2016, 2018/217 van de Commissie van 31 januari 2018, 2018/1846/EU van de Commissie van 23 november 2018, 2020/1833/EU van de Commissie van 2 oktober 2020, 2022/2407/EU van de Commissie van 20 september 2022 en 2025/149/EU van de Commissie van 15 november 2024, gedeeltelijk omgezet.]9
Voor de toepassing van dit besluit wordt verstaan onder :
```

### dangerous-goods-royal-decree-2009 p-e124f3e87a65da328fe6b514 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
1° " ADR " : het Europese verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg, ondertekend te Genève op 30 september 1957, als gewijzigd;
2° " RID " : het reglement betreffende het internationaal vervoer van gevaarlijke goederen per spoor, als opgenomen in bijlage C bij het Verdrag betreffende het internationale spoorwegvervoer (COTIF), gesloten te Vilnius op 3 juni 1999, als gewijzigd;
3° " voertuig " : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;
4° " wagon " : spoorvoertuig zonder eigen aandrijving dat op eigen wielen op rails rijdt en wordt gebruikt voor het vervoer van goederen;
5° " Minister " : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort;
6° [2 "Gemachtigde van de minister" : de directeur-generaal van het directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer voor wat betreft de toepassing van de voorschriften van het ADR - de directeur van de nationale veiligheidsinstantie van de spoorwegen voor wat betreft de toepassing van de voorschriften van het RID;]2
7° " klassen " : de klassen van gevaarlijke goederen opgesomd in paragraaf 2.1.1.1 van het RID en het ADR;
8° [2 "UN-nummer" : het uit vier cijfers bestaande identificatienummer van de gevaarlijke goederen overeenkomstig de "Model Regulations", opgenomen als bijlage bij de "Recommendations on the Transport of Dangerous Goods", gepubliceerd door de Verenigde Naties, in zijn meest recente uitgave;]2
9° [1 gevaarlijke goederen " : de in paragraaf 1.2.1 van het RID en het ADR als dusdanig gedefinieerde goederen die behoren tot de klassen 2, 3 behalve [2 UN-nummers]2 1204, 2059, 3343, 3357 en 3064, 4.1 behalve UNO-nummers 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 en 3344, 4.2, 4.3, 5.1 behalve [2 UN-nummers]2 1942, 2067, 2426 en 3375, 5.2, 6.1, 6.2, 8 en 9 behalve [2 UN-nummer]2 3268.]1
10° " verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, [1 vacuümtank voor afvalstoffen]1 vaste tank, afneembare tank, mobiele tank, tankcontainer, wissellaadtank, transporteenheid, batterijvoertuig " : verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, vaste tank, afneembare tank, mobiele tank, tankcontainer, transporteenheid, batterijvoertuig gedefinieerd in afdeling 1.2.1 van het RID en het ADR;
11° " bevoegde overheid " voor de toepassing van de voorschriften van het RID en het ADR : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort, zijn gemachtigde of elke andere instantie die uitdrukkelijk aangeduid is voor een bijzonder geval.
----------
(1)<KB 2012-02-17/02, art. 6, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 15, 003; Inwerkingtreding : 01-02-2014>
(3)<BWG 2015-12-03/31, art. 2, 006; Inwerkingtreding : 20-01-2016>
(4)<BWG 2017-10-26/05, art. 2, 009; Inwerkingtreding : 13-11-2017>
(5)<BWG 2018-06-14/09, art. 2, 012; Inwerkingtreding : 07-07-2018>
(6)<BWG 2019-05-23/37, art. 2, 014; Inwerkingtreding : 23-08-2019>
(7)<BWG 2021-12-03/04, art. 1, 017; Inwerkingtreding : 13-12-2021>
(8)<BWG 2023-12-14/27, art. 1, 020; Inwerkingtreding : 29-01-2024>
```

### dangerous-goods-royal-decree-2009 p-a1dbf4944843b308df60975e (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
(5)<BVR 2017-12-01/07, art. 2, 010; Inwerkingtreding : 18-12-2017>
(6)<BVR 2018-06-22/03, art. 2, 011; Inwerkingtreding : 03-07-2018>
(7)<BVR 2019-06-07/17, art. 6, 015; Inwerkingtreding : 29-09-2019>
(8)<BVR 2021-06-04/17, art. 3, 016; Inwerkingtreding : 04-07-2021>
(9)<BVR 2023-06-02/03, art. 2, 019; Inwerkingtreding : 07-07-2023>
(10)<BVR 2025-06-20/01, art. 4, 021; Inwerkingtreding : 05-07-2025>
Art. 1_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-496b504088b9721cfc25943c (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Art. 2. Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer.
De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :
- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;
- dat volledig binnen een afgesloten gebied plaatsvindt.
De bijlage bij dit besluit voorziet bepalingen inzake :
- de bouw en periodieke keuring van houders;
- de bouw van tanks en voertuigen;
- de uitrusting van de voertuigen.
Art. 2_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8cb819e0ac95dc04f85b4f63 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Art. 3. De Minister of de gemachtigde van de Minister kan voor het nationale en internationale vervoer van gevaarlijke goederen specifieke veiligheidsvoorschriften instellen met betrekking tot :
- het vervoer van gevaarlijke goederen met voertuigen of wagons, voor zover dit niet onder het toepassingsgebied van dit besluit valt;
- voor zover van toepassing, het gebruik van voorgeschreven routes, of het gebruik van voorgeschreven vormen van vervoer;
- specifieke voorschriften voor het vervoer van gevaarlijke goederen met personentreinen.
Deze beslissing wordt gemotiveerd en zowel aan de betrokken gewestregeringen, als aan de Europese Commissie meegedeeld.
Art. 3_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK II. - Algemene bepalingen
HOOFDSTUK II. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-aa7aa9fcd7e0706ae4dfb2ab (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 11. De gemachtigde van de Minister kan een overeenkomstig artikel 8 of 9 verleende afwijking uitbreiden, mits voorafgaand akkoord door de Europese Commissie.
Art. 11_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-7fcaf31f04180a26cedb3ea0 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-78394054-3e98-4fb9-bac2-8d407293bf87, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 12. De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn.
Art. 12_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-9cc158736a084b65009435fe (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-78394054-3e98-4fb9-bac2-8d407293bf87, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 13. Als een transport wordt verricht met toepassing van een afwijking die werd verleend overeenkomstig dit hoofdstuk dient een kopij van de toestemming tot afwijking bij het transportdocument te worden gevoegd.
Art. 13_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8bfbead62ae3427342db6738 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-78394054-3e98-4fb9-bac2-8d407293bf87, lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
NL
FR
DE
Andere informatie en diensten van de overheid: www.belgium.be
Menu
Belgisch Staatsblad
Bijlage van de
Rechtspersonen
Justel
databank
FAQ
Home
Justel databank
Dossiernummer : 2009062801
Naar boven
Naar boven
```

### dangerous-goods-royal-decree-2009 p-8bd8bf993a47b99be8c73b6c (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-78394054-3e98-4fb9-bac2-8d407293bf87, lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Titel
2009014168
28 JUNI 2009. - [Koninklijk besluit betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen] (NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017) <KB 2013-12-21/53, art. 14, 003; Inwerkingtreding : 01-02-2014> (NOTA : Raadpleging van vroegere versies vanaf 30-06-2009 en tekstbijwerking tot 27-11-2025)
Bron: Mobiliteit en Vervoer
Publicatie: 30 juni 2009
Nummer: 2009014168
bladzijde: 45048
Dossiernummer: 2009-06-28/01
Inwerkingtreding : 10 juli 2009
Erratum :Publicatie van 27 mei 2011, nummer 2011014135, bladzijde 31700 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1998014336 2003014060
21 gearchiveerde versies
31 uitvoeringbesluiten
```

### dangerous-goods-royal-decree-2009 p-3252b7eadadc47d00f15566c (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-78394054-3e98-4fb9-bac2-8d407293bf87, lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c, lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied
```

### dangerous-goods-royal-decree-2009 p-901b7b3a0766f08a91da8e36 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 15. De lijsten met afwijkingen die werden toegestaan door de gemachtigde van de Minister op basis van de artikelen 8, 9 of 14 worden als uittreksel gepubliceerd in het Belgisch Staatsblad.
Art. 15_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK V. - Plichten van de betrokkenen
HOOFDSTUK V. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-826fa182177189b5be79d432 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 16.Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit.
De eventuele commissionairs-expediteurs en de vervoerscommissionairs zijn onderworpen aan dezelfde verplichtingen als de verzender.
Wanneer de goederen bij de fabrikant of bij de handelaar zelf worden geladen, is deze eveneens onderworpen aan de voorschriften van paragraaf 1.4.2.1.1 van het RID en het ADR die op de verzender toepasselijk zijn.
De verzender moet zich ervan vergewissen dat het vervoerdocument aan de eisen van paragraaf 5.4.1. van het RID en het ADR beantwoordt.
[1 De onderneming moet de opleidingsgeschiedenis van de werknemer zoals bepaald in paragrafen 1.3.3 en 1.10.2.4 van het RID en het ADR bijhouden gedurende een periode van minimum vijf jaar en ter beschikking houden van de werknemer en de bevoegde overheid.]1
----------
(1)<KB 2012-02-17/02, art. 8, 002; Inwerkingtreding : 02-03-2012>
Art. 16_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK VI. - Erkenning van instellingen
HOOFDSTUK VI. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-d631ed0d495f6858076b7ea0 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537, lk-cc722313-f944-407b-8266-ab8a498ca193, lk-edc3a459-8300-48cb-84e9-ea87eebfb303, lk-ef7f6c1a-c3c1-43f3-8be6-9ad087b89aa5)

```text
Art. 17. De Minister erkent de instellingen die gemachtigd zijn om de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, overeenstemmingsbeoordelingen uit te voeren en toezicht op de interne inspectiedienst uit te oefenen die in het RID en het ADR zijn voorgeschreven.
Art. 17_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-902c55377a3abdd389c36d8b (context by lk-78394054-3e98-4fb9-bac2-8d407293bf87)

```text
Art. 14. De tijdelijke afwijkingen die worden gesloten tussen België en één of meerdere lidstaten of verdragsluitende partijen overeenkomstig respectievelijk paragraaf 1.5.1 van het RID of het ADR zijn ook van toepassing op het nationaal vervoer.
Art. 14_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-2b18f60543d1034a7d6e9ee2 (context by lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c)

```text
Art. 9. Op voorwaarde dat de veiligheid niet in het gedrang komt en op voorwaarde dat de Europese Commissie voorafgaand zijn akkoord verleent, kan de gemachtigde van de Minister voor het nationaal vervoer afwijkingen van het bepaalde in het RID of het ADR toestaan geval van :
- plaatselijk vervoer van gevaarlijke goederen over een korte afstand, of;
- plaatselijk vervoer per spoor op specifieke trajecten die deel uitmaken van een welbepaald industrieel proces en onder duidelijke omschreven voorwaarden streng gecontroleerd wordt.
Art. 9_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-234c8989eceafbee81fcb853 (cited by lk-9a4707f0-0ed6-4566-92bf-43de1de3d48c)

```text
Art. 10. Afwijkingen uit hoofde van de artikelen 8 en 9 gelden voor een periode van maximum zes jaar vanaf de datum van toestemming. Deze datum wordt vastgesteld in het toestemmingsbesluit. Tenzij anders is vermeld, zijn afwijkingen geldig voor een periode van zes jaar.
Afwijkingen worden zonder discriminatie toegepast.
Art. 10_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-d1decad2f0726a349dc29f0c (cited by lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard.
1.2.5. De interne inspectie moet door competent personeel uitgeoefend worden.
1.2.6. De fabrikant moet over de vereiste installaties beschikken om de interne inspectie uit te voeren.
1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens één keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier.
1.4. Maatregelen in geval van tekortkoming
1.4.1. In het raam van de interne inspectie
Indien tekortkomingen t.o.v. het prototype worden vastgesteld moeten alle verpakkingen, IBC's of grote verpakkingen, die vervaardigd, gereconstrueerd of gereconditioneerd werden sinds de laatste controle waarbij de overeenstemming met het prototype werd vastgesteld, individueel gecontroleerd worden en het UN-, RID/ADR- of reconditioneringskenmerk wordt uitgewist op deze die de tekortkomingen vertonen. Op de verpakkingen, IBC's of grote verpakkingen die na het vaststellen van de tekortkomingen worden vervaardigd, gereconstrueerd of gereconditioneerd, mag het UN-, RID/ADR- of reconditioneringskenmerk pas weer aangebracht worden nadat de overeenstemming met het prototype opnieuw is aangetoond.
1.4.2. In het raam van het extern toezicht
Indien tekortkomingen ten opzichte van het prototype worden vastgesteld, gaat men te werk zoals aangegeven in punt 1.4.1 van onderhavige bijlage.
Indien blijkt dat de interne inspectie tekort schiet, eist de erkende instelling dat de fabrikant, reconstrueerder of reconditioneerder de in punt 1.2 van onderhavige bijlage vermelde instructies naleeft.
De erkende instelling brengt de Minister en zijn gemachtigde van de tekortkomingen op de hoogte.
De erkende instelling voert binnen de drie maanden steekproefsgewijs bijkomende testen uit.
Indien opnieuw dezelfde tekortkomingen vastgesteld worden,
- brengt de erkende instelling in voorkomend geval de Minister en zijn gemachtigde daarvan op de hoogte;
- trekt de Minister het UN-, RID/ADR- of reconditioneringskenmerk van de desbetreffende verpakking, IBC of grote verpakking in.
1.5. De kosten die het extern toezicht met zich meebrengt zijn ten laste van de aanvrager van het UN- of RID/ADR kenmerk of van de reconditioneerder.
Wanneer het extern toezicht zowel bij de gebruiker als bij de producent dient plaats te vinden, zijn de kosten die dit extern toezicht met zich brengt ten laste van de twee betrokkenen.
2. PERIODIEKE BEPROEVINGEN OP DE IBC'S
2.1. [1 Op de IBC's die van een UN-kenmerk voorzien zijn, worden de beproevingen en de inspecties overeenkomstig 6.5.4.4.1 b), 6.5.4.4.2 b) en 6.5.4.5.2 van het RID en van het ADR ofwel door een erkende instelling ofwel volgens de hieronder voorziene modaliteiten door de eigenaar of de houder van IBC's uitgevoerd.]1
2.2. Om de periodieke dichtheidsbeproevingen en de inspecties op IBC's te mogen uitvoeren, moet de eigenaar of de houder van IBC's voldoen aan de voorwaarden van 2.2 en de toelating van de gemachtigde van de Minister hebben gekregen.
```

### dangerous-goods-royal-decree-2009 p-24531d00a08d286705c74e3e (cited by lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
2.2.1. De eigenaar of de houder van IBC's moet houder zijn van ISO-certificatie van de reeks 9000 die verenigbaar is met de beoogde activiteit en die ten minste de productie of de verzending van gevaarlijke goederen dekt.
2.2.2. De eigenaar of de houder van IBC's moet gedekt zijn tegen elke schade die door de periodieke beproevingen of inspectie op IBC's wordt veroorzaakt.
2.2.3. De dienst die belast is met de periodieke keuringen en inspecties op IBC's moet onafhankelijk gestructureerd zijn van de commerciële- en/of productieafdeling.
2.2.4. De eigenaar of de houder van IBC's moet over de geschikte uitrusting beschikken om de periodieke keuringen en inspecties op IBC's uit te voeren; in het bijzonder moeten de meetapparaten gekalibreerd zijn en hun precisie aangeven.
2.2.5. De persoon belast met de periodieke keuring en inspecties beschikt over een handleiding met de verschillende handelingen die tijdens deze keuringen moeten worden gerespecteerd. De persoon belast met de controle en de chef van de onderneming of zijn vertegenwoordiger ondertekenen en dateren een verklaring dat de richtlijnen werden gerespecteerd.
2.3. Een erkende instelling dient te controleren of aan de in 2.2 vermelde voorwaarden wordt voldaan en stelt van deze controle een rapport op.
2.4. De eigenaar of de houder van IBC's dient bij de gemachtigde van de Minister een dossier in dat de volgende elementen bevat :
- het rapport van de erkende instelling, bedoeld in 2.3;
- de naam en de identificatiegegevens van de persoon die verantwoordelijk is voor de periodieke keuringen en inspecties op de IBC's;
- een afbeelding van het gebruikte waarmerk.
Indien uit dit dossier blijkt dat aan alle voorwaarden van 2.2 is voldaan, geeft de gemachtigde van de Minister aan de eigenaar of de houder van IBC's de toelating om periodieke keuringen en inspecties op IBC's uit te voeren.
2.5. De periodieke keuringen en inspecties moeten overeenkomstig het RID of het ADR worden uitgevoerd.
De keuringsrapporten moeten ten minste volgende gegevens vermelden :
1° volgende identificatiegegevens van de IBC :
- naam en adres van de eigenaar;
- naam en adres van de fabrikant;
- constructienummer;
- datum van fabrikatie;
- het kenmerk overeenkomstig het RID of het ADR;
2° datum en plaats van de dichtheidskeuring, de toegepaste druk en het bekomen resultaat;
```

### dangerous-goods-royal-decree-2009 p-e12be6a0c759bbf409f16f5f (cited by lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
3° de inwendige en uitwendige staat van de IBC, de staat van zijn kenmerk en de werking van de dienstuitrusting;
4° de conclusie van het rapport, te weten of de IBC al dan niet overeenstemt met de voorschriften van het RID of het ADR;
5° de naam en de handtekening van de verantwoordelijke voor de keuring en de inspectie.
Indien de periodieke keuring voldoening geeft, brengt de eigenaar of houder van IBC's de datum aan, overeenkomstig het RID of het ADR, en zijn waarmerk.
De eigenaar of houder van de IBC houdt gedurende tenminste vijf jaar een register bij van de uitgevoerde keuringen en inspecties; dit register wordt ter beschikking gehouden van de erkende instelling.
2.6. Elke eigenaar of houder van IBC's die overeenkomstig punt 2.4 van onderhavige bijlage de toelating heeft gekregen om periodieke keuringen en inspecties op IBC's uit te voeren wordt ten minste één maal per jaar gecontroleerd door een erkende instelling.
Elke controle die tekortkomingen aan het licht brengt betreffende deze bepalingen, geeft aanleiding tot een nieuw bezoek door dezelfde erkende instelling binnen een periode van drie maand. Deze licht de gemachtigde van de Minister in.
Indien tijdens dit nieuw bezoek opnieuw tekortkomingen worden vastgesteld, licht de erkende instelling onmiddellijk de gemachtigde van de Minister in. Deze trekt de toelating in om de periodieke keuringen en inspecties op IBC's uit te voeren.
2.7. De kosten betreffende de controles uitgevoerd door de erkende instelling zijn ten laste van de eigenaar of de houder van IBC's.
3. BEPALINGEN VAN TOEPASSING OP TANKS
3.1. De constructie van de door hoofdstuk 6.8 en 6.10 van het RID en van het ADR beoogde tanks, waarvan het goedkeuringscertificaat in België wordt opgesteld, is onderworpen aan de hieronder voorziene modaliteiten.
3.1.1. Om te voldoen aan de eisen van 6.8.2.1.8 van het RID en van het ADR in verband met het vaststellen van de ongevoeligheid voor brosse breuk en voor barstverwekkende spanningscorrosie, dient het door de constructeur verstrekt certificaat ten minste overeen te stemmen met niveau 3.1 van de norm EN 10 204.
3.1.2. Voor elk tankprototype van tankvoertuigen moeten de erkende instellingen op basis van de berekeningen of van de uitgevoerde proeven garanderen dat de vasthechting van de tank aan het chassis beantwoordt aan de vereisten van 6.8.2.1.1 van het ADR. De constructeur van het chassis, [2 , verantwoordelijke voor de opbouw van de tank op het chassis,]2 of de invoerder ervan in België, moet bovendien schriftelijk verklaren dat de voorgenomen vasthechting de veiligheid van het chassis niet in gevaar brengt.
3.1.3. Bescherming tegen beschadiging van de tank
3.1.3.1. Bij vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vóór 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.1.1, 3.1.3.1.2 of 3.1.3.1.3 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.1.1. De houder wordt op de twee zijkanten en op een hoogte, gelegen tussen zijn horizontale middellijn en zijn onderste helft, voorzien van een bescherming tegen zijdelingse schokken, die bestaat uit een profiel dat tenminste 25 mm buiten de uiterste omtrek van de houder uitsteekt. Indien deze bescherming vervaardigd is uit zacht staal of materiaal van een hogere weerstand, moet de traagheidsmodulus van de rechte doorsnede van dit profiel tenminste gelijk zijn aan 5 cm 3 waarbij de kracht horizontaal gericht is en loodrecht op de rijrichting. Indien materialen met een lagere weerstand worden gebruikt, moet de traagheidsmodulus evenredig met de rekgrenzen verhoogd worden. De bescherming tegen het omkantelen kan bestaan uit versterkingsringen, beschermkappen, of elementen in de dwarsrichting of in de langsrichting met een zodanig profiel dat in geval van omkanteling de uitrusting op het bovenste gedeelte van de houder niet beschadigd wordt.
3.1.3.1.2. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal of materialen met hogere weerstand moet de totale dikte van tankwand en bescherming samen ten minste 6 mm bedragen; voor materialen met een lagere weerstand moet de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden;
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.1.3. Indien de houders dubbelwandig uitgevoerd zijn
```

### dangerous-goods-royal-decree-2009 p-93c9305fa485157711dcf44f (context by lk-a9602d90-0e27-4f3e-ac5b-d0d87f79b0e5, lk-f793ddba-9b96-4760-b439-e4d89770c3f3, lk-f7af966f-df28-4c88-818f-26be9a448e9b)

```text
Art. 33.De Minister van Binnenlandse Zaken, de Minister van Financiën en de Minister bevoegd voor het Vervoer te Land, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Art. 33_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
BIJLAGE.
Art. N. Bijlage.
Preciseringen met betrekking tot de bepalingen van het RID en van het ADR.
1. TOEZICHT OP DE VERVAARDIGING, RECONSTRUCTIE OF RECONDITIONERING VAN VERPAKKINGEN, IBC'S EN GROTE VERPAKKINGEN
1.1. Het toezicht op de vervaardiging, reconstructie of reconditionering :
- van de door de hoofding van hoofdstukken 6.1 en 6.3 van het RID en van het ADR beoogde verpakkingen;
- van de door de hoofding van hoofdstuk 6.5 van het RID en van het ADR beoogde IBC's;
- van de door de hoofding van hoofdstuk 6.6 van het RID en van het ADR beoogde grote verpakkingen,
die van een in België afgeleverd UN-, RID/ADR- of reconditioneringskenmerk voorzien worden, bestaat uit de interne inspectie, uitgeoefend door de fabrikant, en het extern toezicht, uitgeoefend door een door de Minister erkende instelling.
1.2. De interne inspectie wordt in overeenstemming met de instructies van de gemachtigde van de Minister uitgevoerd en bestaat uit de initiële controle, de fabricagecontrole, de eindcontrole en het optekenen van de resultaten.
1.2.1. Bij de initiële controle, vóór de vervaardiging, reconstructie of reconditionering, moet men er zich van vergewissen dat de grondstof, de voorwerpen en de andere materialen die gaan gebruikt worden overeenstemmen met die welke bij de prototypekeuring gebruikt werden.
1.2.2. De fabricagecontrole bestaat uit :
- het testen van de vervaardigings-, reconstructie-, reconditionerings- en controle-installaties met verloren stalen bij het opstarten van de vervaardiging, reconstructie of reconditionering en telkens wanneer de uitrusting aangepast wordt;
- controles op het proces en op het eindproduct tijdens de vervaardiging, reconstructie of reconditionering.
1.2.3. Als eindcontrole worden de verpakkingen, IBC's of grote verpakkingen na de vervaardiging, reconstructie of reconditionering geïnspecteerd. Iedere IBC en iedere grote verpakking moet afzonderlijk geschouwd worden voor hij in gebruik wordt genomen.
De dichtheidsbeproeving voorafgaand aan de ingebruikname van de IBC's wordt door de fabrikant verricht.
```

### dangerous-goods-royal-decree-2009 p-62249fd95038a2de4e0714e8 (context by lk-aad3d82c-738f-4ace-b88d-ff5c1d7cc6b6, lk-b87b7a13-68e8-4060-97e5-a86d497f4c87, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
- met vacuüm tussen beide wanden, moet de som van de dikten van de metalen buitenwand en van de houder tenminste gelijk zijn aan de minimale wanddikte, vastgesteld in randnummer 211127 (3) van het ADR van 1999; de wanddikte van de houder zelf mag niet lager zijn dan de minimale wanddikte, vastgesteld in randnummer 211127 (4) van het ADR van 1999;
- met een tussenlaag uit vaste stof van ten minste 50 mm dikte, moet de buitenste wand ten minste 0,5 mm dik zijn indien hij uit zacht staal vervaardigd is of ten minste 2 mm indien hij bestaat uit met glasvezels versterkte kunststof; als tussenlaag mag vast schuim worden gebruikt (dat een even groot absorbtievermogen van schokken heeft als bijvoorbeeld polyurethaanschuim); de buitenwand moet ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.3.2. Voor vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vanaf 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.2.1 of 3.1.3.2.2 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.2.1. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal moet de som van de wanddikte van de tank en van de dikte van de bescherming ten minste 5 mm bedragen; voor andere materialen moet :
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR geëiste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacuümtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door één der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
```

### dangerous-goods-royal-decree-2009 p-d5bb16d5b3a3ef3b79f33a92 (context by lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537)

```text
Art. 19. De instellingen dienen de instructies na te leven die hen door de Minister of zijn gemachtigde worden gegeven.
De instellingen melden onverwijld aan de Minister of aan zijn gemachtigde :
- elke wijziging van de statuten van de instelling;
- elke wijziging van organisatorische of technische aard die de naleving van de machtigingsvoorwaarden kunnen beïnvloeden;
- elke intrekking of wijziging van de in artikel 18, tweede alinea bedoelde accreditatie;
- elke aanvraag tot uitbreiding van de in artikel 18, tweede alinea bedoelde accreditatie.
De instellingen dienen, op aanvraag van de Minister of van zijn gemachtigde, onverwijld alle informatie te verstrekken die betrekking heeft op de activiteiten en de werking van de instelling, of die van belang is voor het toezicht op de naleving van de bepalingen van dit besluit.
Art. 19_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-43610a61a2fdbf902244602e (cited by lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537)

```text
Art. 20. Indien, voor de vaste of afneembare tanks bestemd voor het vervoer over de weg van andere gevaarlijke goederen dan die van klasse 2, de resultaten van de nazichten of van de keuringen die door een erkende instelling op een tank worden uitgevoerd negatief zijn, brengt deze de gemachtigde van de Minister hiervan op de hoogte.
Wanneer de nazichten of de keuringen opnieuw plaatsvinden, dienen deze door dezelfde instelling te worden uitgevoerd.
Art. 20_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-416017f1609beaba3e506541 (context by lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537)

```text
Art. 21. De machtigingsaanvraag moet :
- gericht worden aan de Minister of zijn gemachtigde;
- een gedetailleerde opsomming van de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, evaluaties en toezichten bevatten waarvoor de machtiging wordt aangevraagd;
- vergezeld zijn van :
- stukken waaruit blijkt dat de instelling voldoet aan de bepalingen opgenomen in artikel 18;
- een verklaring waarin de instelling zich ertoe verbindt te voldoen aan de bepalingen van artikelen 19 en 20;
- zo nodig, een kopij van de verslagen van de door de accreditatie-instelling uitgevoerde audits.
Er wordt verondersteld dat de instelling over voldoende technische bekwaamheid beschikt in het domein waarop de aanvraag betrekking heeft, wanneer de in artikel 18, § 2, vermelde accreditatie expliciet verwijst naar het toepassingsgebied van het huidig besluit of wanneer uit het voorwerp van deze accreditatie duidelijk blijkt dat de accreditatie dit toepassingsgebied dekt.
Art. 21_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-5c652b48b1a758614b20ee41 (context by lk-b4a3a24a-1f86-4f0e-aecf-2258445a5537)

```text
Art. 18. De erkende instellingen moeten :
- over de ervaring, uitrusting en het nodige personeel beschikken om de taak die hen wordt toegekend te verzekeren;
- beantwoorden aan de verplichtingen opgenomen in het RID of het ADR;
- een rechtspersoon zijn die een exploitatiezetel heeft in België.
Indien het RID of het ADR een accreditatie eist overeenkomstig een norm van de serie NBN-EN-45 000 of ISO-NBN-EN 17 000 tot bepaling van de algemene criteria inzake beproevingslaboratoria, inspectie- en certificatie-instellingen of aan de vereisten van gelijkwaardige normen of normalisatiedocumenten, moet de instelling geaccrediteerd worden overeenkomstig deze normen door het accreditatiesysteem dat opgericht werd in toepassing van de wet van 20 juli 1990 betreffende de accreditatie van instellingen voor de conformiteitsbeoordeling.
Art. 18_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-db445167a0cff795209c0b32 (cited by lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
- het type;
- de uiterst toegelaten werkingsvoorwaarden (druk, temperatuur,...).
Deze gegevens dienen leesbaar te zijn nadat de uitrusting gemonteerd is.
Ze mogen desnoods op een plaatje geplaatst worden dat aan corrosie weerstaat en dat op duurzame wijze op de uitrusting vastgehecht wordt (bij voorkeur met behulp van klinknageltjes).
3.2.1.5. De voorafgaande bepalingen van 3.2.1 zijn niet van toepassing :
1° op de tanks die uitsluitend binnenlands vervoer verrichten van :
- stoffen van de klasse 3 met een vlampunt groter dan 23 °C en kleiner dan of gelijk aan 60 °C, zonder nevengevaren;
- stoffen van [2 UN-nummer]2 1202 met een vlampunt groter dan 60 °C en kleiner dan of gelijk aan 100 °C;
- stoffen van UN-nummers 3256 en 3257.
2° op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur en die voldoen aan een van de in paragraaf 6.8.2.6 of 6.8.3.6 van het ADR vermelde normen;
3° op de tanks waarvan de uitrusting ontworpen werd overeenkomstig één van de in paragraaf 6.8.2.6 van het ADR vermelde normen met betrekking op de uitrusting.
3.2.2. Bescherming van de uitrustingen
Bij de vaste tanks wordt aangenomen dat aan de eisen van paragraaf 6.8.2.2.1 van het ADR betreffende de bescherming van de uitrustingen tegen de risico's van afrukking of beschadiging is voldaan indien de structuur- en dienstuitrustingen die rechtstreeks op de houder zijn bevestigd op de volgende plaatsen aangebracht worden :
- aan de onderkant van de houder, in een sector die reikt over een hoek van 60° aan weerszijden van zijn onderste beschrijvende rechte;
- aan de bovenkant van de houder, in een sector die reikt over een hoek van 30° aan weerszijden van zijn bovenste beschrijvende rechte, indien een bescherming het (of de) toebehoren volledig omsluit; de hoogte van deze bescherming moet groter zijn dan die van het (of de) te beschermen toebehoren en de bescherming mag niet vervormen door de inwerking van het totaal gewicht van het voertuig en zijn nuttige last, in omgekantelde stand;
- op de achterste en voorste wand van de houder, buiten de welvingsstraal en de rechte rand; elk deel van de uitrusting op de achterwand van de houder moet zich ten minste 10 cm vóór het achterste punt van de schokbreker bevinden.
Voor elk ander constructietype moeten de erkende instellingen zich er vooraf mee akkoord verklaren, na er zich van vergewist te hebben dat aan de vereisten van 6.8.2.2.1 van het ADR is voldaan.
3.3. Kenmerken
De kenmerken en opschriften op de tanks waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.3.1. Het kenplaatje van tank- of batterijvoertuigen moet gemakkelijk waarneembaar en leesbaar zijn voor een waarnemer die op de grond staat.
```

### dangerous-goods-royal-decree-2009 p-ed7372eb9233426bcacd95f6 (context by lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR geëiste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacuümtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door één der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
- het type;
- de uiterst toegelaten werkingsvoorwaarden (druk, temperatuur,...).
Deze gegevens dienen leesbaar te zijn nadat de uitrusting gemonteerd is.
Ze mogen desnoods op een plaatje geplaatst worden dat aan corrosie weerstaat en dat op duurzame wijze op de uitrusting vastgehecht wordt (bij voorkeur met behulp van klinknageltjes).
3.2.1.5. De voorafgaande bepalingen van 3.2.1 zijn niet van toepassing :
```

### eu-ai-act-regulation-2024-1689 p-719d45e30cefe37736a8ab6f (context by lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116)

```text
Artikel 74
Markttoezicht op en controle van AI-systemen op de markt van de Unie
1.
Verordening (EU) 2019/1020 is van toepassing op AI-systemen die onder deze verordening vallen. Ten behoeve van de doeltreffende handhaving van deze verordening geldt echter het volgende:
a)
verwijzingen naar een marktdeelnemer krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle in artikel 2, lid 1, van deze verordening geïdentificeerde operators;
b)
verwijzingen naar een product krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle AI-systemen die binnen het toepassingsgebied van deze verordening vallen.
2.
In het kader van hun rapportageverplichtingen krachtens artikel 34, lid 4, van Verordening (EU) 2019/1020 brengen de markttoezichtautoriteiten jaarlijks aan de Commissie en de bevoegde nationale mededingingsautoriteiten verslag uit over alle informatie die in het kader van markttoezichtactiviteiten is verkregen en die van belang kan zijn voor de toepassing van het Unierecht inzake mededingingsregels. Daarnaast brengen zij de Commissie jaarlijks verslag uit over het gebruik van verboden praktijken in de loop van dat jaar en over de maatregelen die genomen zijn.
3.
Voor AI-systemen met een hoog risico met betrekking tot producten waarop de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, is voor de toepassing van deze verordening de markttoezichtautoriteit de autoriteit die verantwoordelijk is voor markttoezichtactiviteiten uit hoofde van die rechtshandelingen.
In afwijking van de eerste alinea kunnen de lidstaten in passende omstandigheden een andere relevante autoriteit aanwijzen om als markttoezichtautoriteit op te treden, mits zij zorgen voor coördinatie met de relevante sectorale markttoezichtautoriteiten die verantwoordelijk zijn voor de handhaving van de in bijlage I vermelde harmonisatiewetgeving van de Unie.
4.
De in de artikelen 79 tot en met 83 van deze verordening bedoelde procedures zijn niet van toepassing op AI-systemen die verband houden met producten waarop in de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, indien de betrokken rechtshandelingen reeds voorzien in procedures die een gelijkwaardig niveau van bescherming waarborgen en hetzelfde doel hebben. In dergelijke gevallen zijn in plaats daarvan de betrokken sectorale procedures van toepassing.
5.
Onverminderd de bevoegdheden van markttoezichtautoriteiten krachtens artikel 14 van Verordening (EU) 2019/1020 kunnen markttoezichtautoriteiten met het oog op de doeltreffende handhaving van deze verordening de in artikel 14, lid 4, punten d) en j), van die verordening bedoelde bevoegdheden naargelang van het geval op afstand uitoefenen.
6.
Voor AI-systemen met een hoog risico die in de handel worden gebracht, in gebruik worden gesteld of worden gebruikt door financiële instellingen die onder het Unierecht inzake financiële diensten vallen, is de markttoezichtautoriteit voor de toepassing van deze verordening de relevante nationale autoriteit die verantwoordelijk is voor het financiële toezicht op die instellingen krachtens die wetgeving, voor zover het in de handel brengen, in gebruik stellen of gebruik van het AI-systeem rechtstreeks verband houdt met de verlening van die financiële diensten.
7.
```

### eu-ai-act-regulation-2024-1689 p-258688cd1d4c680f9b26d004 (cited by lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116)

```text
In afwijking van lid 6 kan in gerechtvaardigde omstandigheden en op voorwaarde dat er coördinatie wordt gewaarborgd, een andere relevante autoriteit door de lidstaat als markttoezichtautoriteit worden aangewezen voor de toepassing van deze verordening.
Nationale markttoezichtautoriteiten die toezicht houden op gereglementeerde kredietinstellingen die onder Richtlijn 2013/36/EU vallen en die deelnemen aan het bij Verordening (EU) nr. 1024/2013 ingestelde gemeenschappelijk toezichtsmechanisme, moeten onverwijld bij de Europese Centrale Bank alle informatie melden die zij bij hun markttoezichtactiviteiten hebben verkregen en die potentieel van belang kan zijn voor de in die verordening nader bepaalde prudentiële-toezichtstaken van de Europese Centrale Bank.
8.
Voor AI-systemen met een hoog risico die zijn vermeld in punt 1 van bijlage III, bij deze verordening, voor zover die systemen worden gebruikt voor rechtshandhavingsdoeleinden, grenstoezicht en rechtsbedeling en democratie, en voor AI-systemen met een hoog risico die zijn vermeld in de punten 6, 7 en 8 van bijlage III, bij deze verordening wijzen de lidstaten als markttoezichtautoriteiten voor de toepassing van deze verordening hetzij de bevoegde toezichthoudende autoriteiten voor gegevensbescherming krachtens Verordening (EU) 2016/679 of Richtlijn (EU) 2016/680 aan, hetzij een andere autoriteit die is aangewezen onder dezelfde voorwaarden van de artikelen 41 tot en met 44 van Richtlijn (EU) 2016/680. De markttoezichtactiviteiten mogen geenszins afbreuk doen aan de onafhankelijkheid van gerechtelijke instanties of anderszins afbreuk doen aan hun activiteiten wanneer zij optreden in hun gerechtelijke hoedanigheid.
9.
Indien instellingen, organen of instanties van de Unie binnen het toepassingsgebied van deze verordening vallen, treedt de Europese Toezichthouder voor gegevensbescherming als hun markttoezichtautoriteit op, behalve ten aanzien van het Hof van Justitie van de Europese Unie in zijn gerechtelijke hoedanigheid.
10.
De lidstaten faciliteren de coördinatie tussen krachtens deze verordening aangewezen markttoezichtautoriteiten en andere relevante nationale autoriteiten of instanties die toezicht houden op de toepassing van de in bijlage I vermelde harmonisatiewetgeving van de Unie of andere Unieregels, die mogelijk relevant kunnen zijn voor de in bijlage III vermelde AI-systemen met een hoog risico.
11.
Markttoezichtautoriteiten en de Commissie kunnen gezamenlijke activiteiten, waaronder gezamenlijke onderzoeken, voorstellen die door markttoezichtautoriteiten alleen of gezamenlijk met de Commissie moeten worden uitgevoerd, met als doel de naleving te bevorderen, niet-naleving vast te stellen, bewustmaking of richtsnoeren met betrekking tot deze verordening te verstrekken over specifieke categorieën AI-systemen met een hoog risico die in twee of meer lidstaten een ernstig risico blijken te vormen, overeenkomstig artikel 9 van Verordening (EU) 2019/1020. Het AI-bureau draagt zorg voor coördinerende ondersteuning van gezamenlijke onderzoeken.
12.
Onverminderd de bevoegdheden krachtens Verordening (EU) 2019/1020, en voor zover relevant en beperkt tot wat nodig is om hun taken uit te voeren, verlenen aanbieders de markttoezichtautoriteiten volledige toegang tot de documentatie en tot de datasets voor het trainen, valideren en testen die worden gebruikt voor de ontwikkeling van AI-systemen met een hoog risico, onder meer, in voorkomend geval en met inachtneming van beveiligingswaarborgen, via applicatieprogramma-interfaces („API’s”) of andere relevante technische middelen en instrumenten die toegang op afstand mogelijk maken.
13.
Markttoezichtautoriteiten wordt toegang tot de broncode van het AI-systeem met een hoog risico verleend op een met redenen omkleed verzoek en uitsluitend als aan beide onderstaande voorwaarden wordt voldaan:
a)
toegang tot de broncode is noodzakelijk om te beoordelen of een AI-systeem met een hoog risico overeenstemt met de voorschriften van afdeling 2 van hoofdstuk III, en
b)
de test- of auditprocedures en verificaties op basis van de door de aanbieder verstrekte gegevens en documentatie zijn uitgeput of ontoereikend gebleken.
14.
De door de markttoezichtautoriteiten verkregen informatie of documentatie worden verwerkt overeenkomstig de in artikel 78 vastgelegde vertrouwelijkheidsverplichtingen.
```

### eu-ai-act-regulation-2024-1689 p-47bee2b7107ca9cea49bfb56 (context by lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116)

```text
Artikel 75
▼M1
Markttoezicht en controle van AI-systemen en wederzijdse bijstand
1.
Het AI-bureau is exclusief bevoegd voor het toezicht op en de handhaving van de verplichtingen uit hoofde van deze verordening met betrekking tot de volgende AI-systemen:
a)
AI-systemen die gebaseerd zijn op AI-modellen voor algemene doeleinden wanneer het model en het systeem door dezelfde aanbieder zijn ontwikkeld, of door aanbieders die deel uitmaken van dezelfde onderneming als die aanbieder, met uitzondering van:
i)
AI-systemen die verband houden met producten die onder de in bijlage I vermelde harmonisatiewetgeving van de Unie vallen;
ii)
AI-systemen zoals bedoeld in bijlage III, punt 2;
iii)
AI-systemen die worden aangeboden door rechtshandhavingsinstanties, grensbeheerautoriteiten en financiële instellingen, voor zover die AI-systemen onder artikel 74, lid 6, vallen; en
iv)
AI-systemen zoals bedoeld in bijlage III, punt 8, wat betreft de rechtsbedeling;
b)
AI-systemen die een overeenkomstig Verordening (EU) 2022/2065 aangewezen zeer groot onlineplatform of zeer grote onlinezoekmachine vormen of daarin zijn geïntegreerd.
De exclusieve bevoegdheid zoals bedoeld in de eerste alinea is van toepassing op de aanbieders van die systemen. Zij is alleen op de gebruiksverantwoordelijken van die systemen van toepassing wanneer zij ook de aanbieder zijn of deel uitmaken van dezelfde onderneming als de aanbieder.
▼M1
1 bis.
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116, lk-0e4aff7a-9f73-4a2a-8434-f68303260fe0, lk-114e576b-95e3-44c8-9d69-bb2584b846f1)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116, lk-0e4aff7a-9f73-4a2a-8434-f68303260fe0, lk-114e576b-95e3-44c8-9d69-bb2584b846f1)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-01cd1c7d-f18b-4ee3-8327-3f3d71fd5116, lk-0e4aff7a-9f73-4a2a-8434-f68303260fe0, lk-114e576b-95e3-44c8-9d69-bb2584b846f1)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### eu-ai-act-regulation-2024-1689 p-cca9b2cd66b1202351ab0de7 (context by lk-0e4aff7a-9f73-4a2a-8434-f68303260fe0)

```text
65)
„systeemrisico”: een risico dat specifiek is voor de capaciteiten met een grote impact van AI-modellen voor algemene doeleinden, die aanzienlijke gevolgen hebben voor de markt van de Unie vanwege hun bereik, of vanwege feitelijke of redelijkerwijs te voorziene negatieve gevolgen voor de gezondheid, de veiligheid, de openbare veiligheid, de grondrechten of de samenleving als geheel, en dat op grote schaal in de hele waardeketen kan worden verspreid;
66)
„AI-systeem voor algemene doeleinden”: een AI-systeem dat is gebaseerd op een AI-model voor algemene doeleinden en dat verschillende doeleinden kan dienen, zowel voor direct gebruik als voor integratie in andere AI-systemen;
67)
zwevendekommabewerking of „floating-point operation (FLOP)”: elke wiskundige bewerking of toewijzing met zwevendekommagetallen, die een subset vormen van de reële getallen die gewoonlijk op computers worden gerepresenteerd door een geheel getal met een vaste precisie, geschaald door een gehele exponent van een vaste basis;
68)
„aanbieder verder in de AI-waardeketen”: een aanbieder van een AI-systeem, met inbegrip van een AI-systeem voor algemene doeleinden, waarin een AI-model is geïntegreerd, ongeacht of het AI-model door hemzelf wordt verstrekt en verticaal geïntegreerd is of door een andere entiteit wordt aangeboden op basis van contractuele betrekkingen.
▼M1
```

### eu-ai-act-regulation-2024-1689 p-9f7362368c322e877dbee96a (cited by lk-0e4aff7a-9f73-4a2a-8434-f68303260fe0)

```text
Artikel 4
AI-geletterdheid
1.
Aanbieders en gebruiksverantwoordelijken van AI-systemen nemen maatregelen om de ontwikkeling van AI-geletterdheid van hun personeel en andere personen die namens hen AI-systemen exploiteren en gebruiken, te ondersteunen, en houden daarbij rekening met hun technische kennis, ervaring, onderwijs en opleiding en de context waarin de AI-systemen zullen worden gebruikt, evenals met de personen of groepen personen ten aanzien van wie de AI-systemen zullen worden gebruikt. Deze verplichting houdt niet in dat aanbieders of gebruiksverantwoordelijken een bepaald niveau van AI-geletterdheid moeten waarborgen voor personen.
2.
De Commissie en de lidstaten ondersteunen en faciliteren de inspanningen van aanbieders en gebruiksverantwoordelijken van AI-systemen, met name kmo’s, bij het nakomen van hun verplichting uit hoofde van lid 1 van dit artikel. Daartoe publiceert de Commissie op het in artikel 62, lid 3, punt b), bedoelde centraal informatieplatform praktische voorbeelden van hoe die verplichting na te leven.
3.
De AI-board stelt, rekening houdend met Europese competentiekaders, aanbevelingen vast om de Commissie en de lidstaten te ondersteunen bij de bevordering van de krachtens lid 1 vereiste AI-geletterdheid, onder meer door gemeenschappelijke doelstellingen vast te stellen.
▼M1
```

### eu-ai-act-regulation-2024-1689 p-fa71ee8deadcc40e585c2f5a (context by lk-0e4aff7a-9f73-4a2a-8434-f68303260fe0)

```text
Artikel 4 bis
Verwerking van bijzondere categorieën persoonsgegevens met het oog op de opsporing en correctie van vooringenomenheid
1.
Voor zover dit strikt noodzakelijk is om te zorgen voor opsporing en correctie van vooringenomenheid in verband met de AI-systemen met een hoog risico overeenkomstig artikel 10, lid 2, punten f) en g) van deze verordening, mogen de aanbieders van dergelijke systemen bij wijze van uitzondering bijzondere categorieën persoonsgegevens verwerken, mits passende waarborgen worden geboden voor de grondrechten en fundamentele vrijheden van natuurlijke personen. Naast de in de Verordeningen (EU) 2016/679 en (EU) 2018/1725 en Richtlijn (EU) 2016/680 vastgestelde bepalingen, moeten, al naargelang het geval, voor een dergelijke verwerking alle volgende voorwaarden zijn vervuld:
a)
de opsporing en correctie van vooringenomenheid kunnen niet doeltreffend worden vervuld door het verwerken van andere data, waaronder synthetische of geanonimiseerde data;
b)
de bijzondere categorieën persoonsgegevens zijn onderworpen aan technische beperkingen voor het hergebruik van persoonsgegevens, en geavanceerde beveiligings- en privacybeschermingsmaatregelen, waaronder pseudonimisering;
c)
de bijzondere categorieën persoonsgegevens zijn onderworpen aan maatregelen om ervoor te zorgen dat de verwerkte persoonsgegevens worden beveiligd en beschermd met passende waarborgen, waaronder strikte controles en documentatie van de toegang ertoe, om misbruik te voorkomen en ervoor te zorgen dat alleen personen die gemachtigd zijn toegang tot die persoonsgegevens hebben met passende vertrouwelijkheidsverplichtingen;
d)
de bijzondere categorieën persoonsgegevens worden niet verzonden, doorgegeven of anderszins geraadpleegd door andere partijen;
e)
de bijzondere categorieën persoonsgegevens worden verwijderd zodra de vooringenomenheid is gecorrigeerd of de periode van bewaring van de persoonsgegevens ten einde is gekomen, indien dit eerder is; en
f)
het register op grond van Verordeningen (EU) 2016/679 en (EU) 2018/1725 en Richtlijn (EU) 2016/680 van verwerkingsactiviteiten bevat de redenen waarom de verwerking van bijzondere categorieën persoonsgegevens strikt noodzakelijk was om vooringenomenheid op te sporen en waarom die doelstelling niet kon worden bereikt door de verwerking van andere data.
2.
Aanbieders en gebruiksverantwoordelijken van andere AI-systemen en -modellen en gebruiksverantwoordelijken van AI-systemen met een hoog risico mogen bij wijze van uitzondering bijzondere categorieën persoonsgegevens verwerken, voor zover:
a)
deze verwerking strikt noodzakelijk is om te zorgen voor opsporing en correctie van vooringenomenheid met het oog op mogelijke vooringenomenheid die waarschijnlijk gevolgen heeft voor de gezondheid en veiligheid van personen, nadelige effecten heeft op de grondrechten of leidt tot discriminatie die op grond van het Unierecht verboden is, vooral wanneer data-outputs invloed hebben op inputs voor toekomstige operaties; en
```

### eu-ai-act-regulation-2024-1689 p-4cc2465851bc3481408dccbf (cited by lk-0e4aff7a-9f73-4a2a-8434-f68303260fe0)

```text
02024R1689 — NL — 27.07.2026 — 001.001
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2024/1689 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 13 juni 2024
tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144, en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie)
(Voor de EER relevante tekst)
(PB L 1689 van 12.7.2024, blz. 1)
Gewijzigd bij:
Publicatieblad
nr.
blz.
datum
►M1
VERORDENING (EU) 2026/1744 VAN HET EUROPEES PARLEMENT EN DE RAAD van 8 juli 2026
L 1744
1
24.7.2026
Gerectificeerd bij:
C1
```

### eu-ai-act-regulation-2024-1689 p-8b57b06bbb8864f1a33f2266 (context by lk-0e4aff7a-9f73-4a2a-8434-f68303260fe0)

```text
Rectificatie, PB L 91038, 19.12.2025, blz. 1 (2024/1689)
►C2
Rectificatie, PB L 90343, 4.5.2026, blz. 1 (2024/1689)
▼B
VERORDENING (EU) 2024/1689 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 13 juni 2024
tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144, en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie)
(Voor de EER relevante tekst)
HOOFDSTUK I
ALGEMENE BEPALINGEN
```

### eu-ai-act-regulation-2024-1689 p-3bc4777ca9ec8fd289f150cf (context by lk-114e576b-95e3-44c8-9d69-bb2584b846f1)

```text
Artikel 13
Transparantie en informatieverstrekking aan gebruiksverantwoordelijken
1.
AI-systemen met een hoog risico worden op zodanige wijze ontworpen en ontwikkeld dat de werking ervan voldoende transparant is om gebruiksverantwoordelijken in staat te stellen de output van een systeem te interpreteren en op passende wijze te gebruiken. Een passende soort en mate van transparantie wordt gewaarborgd met het oog op de naleving van de relevante verplichtingen van de aanbieder en de gebruiksverantwoordelijke zoals uiteengezet in afdeling 3.
2.
AI-systemen met een hoog risico gaan vergezeld van gebruiksinstructies in een passend digitaal of ander formaat dat beknopte, volledige, juiste en duidelijke informatie bevat die relevant, toegankelijk en begrijpelijk is voor gebruiksverantwoordelijken.
3.
De gebruiksinstructies bevatten ten minste de volgende gegevens:
a)
de identiteit en de contactgegevens van de aanbieder en, in voorkomend geval, van zijn gemachtigde;
b)
de kenmerken, capaciteiten en beperkingen van de prestaties van het AI-systeem met een hoog risico, waaronder:
i)
het beoogde doel;
ii)
de mate van nauwkeurigheid, waaronder de beoordelingsmaatstaven, robuustheid en cyberbeveiliging als bedoeld in artikel 15 waarop het AI-systeem met een hoog risico is getest en gevalideerd en die kan worden verwacht, en eventuele bekende en te voorziene omstandigheden die een effect kunnen hebben op die verwachte mate van nauwkeurigheid, robuustheid en cyberbeveiliging;
iii)
eventuele bekende of te voorziene omstandigheden in verband met het gebruik van het AI-systeem met een hoog risico in overeenstemming met het beoogde doel ervan of in een situatie van redelijkerwijs te voorzien misbruik, die kunnen leiden tot risico’s voor de gezondheid en veiligheid of de grondrechten als bedoeld in artikel 9, lid 2;
iv)
in voorkomend geval, de technische capaciteiten en kenmerken van het AI-systeem met een hoog risico om informatie te verstrekken die relevant is om de output ervan toe te lichten;
```

### eu-ai-act-regulation-2024-1689 p-3bc31c3def1d257afeaf7bcd (cited by lk-114e576b-95e3-44c8-9d69-bb2584b846f1)

```text
v)
in voorkomend geval, zijn prestaties met betrekking tot specifieke personen of groepen personen voor wie het systeem moet worden gebruikt;
vi)
in voorkomend geval, specificaties voor de inputdata of eventuele andere relevante informatie met betrekking tot de gebruikte datasets voor training, validatie en tests, rekening houdend met het beoogde doel van het AI-systeem met een hoog risico;
vii)
in voorkomend geval, informatie om de gebruiksverantwoordelijken in staat te stellen de output van het AI-systeem met een hoog risico te interpreteren en op passende wijze te gebruiken;
c)
de wijzigingen van het AI-systeem met een hoog risico en de prestaties ervan die vooraf door de aanbieder zijn bepaald op het moment van de eerste conformiteitsbeoordeling, indien van toepassing;
d)
de in artikel 14 bedoelde maatregelen voor menselijk toezicht, met inbegrip van de technische maatregelen die zijn getroffen om de interpretatie van de output van de AI-systemen met een hoog risico door gebruiksverantwoordelijken te vergemakkelijken;
e)
de benodigde rekenkracht en hardware, de verwachte levensduur van het AI-systeem met een hoog risico en eventuele noodzakelijke maatregelen — en de frequentie daarvan — voor onderhoud en verzorging ter waarborging van de goede werking van dat AI-systeem, ook in verband met software-updates;
f)
in voorkomend geval, een beschrijving van de mechanismen in het AI-systeem met een hoog risico die gebruiksverantwoordelijken in staat stellen de logs naar behoren te verzamelen, op te slaan en te interpreteren overeenkomstig artikel 12.
```

### eu-ai-act-regulation-2024-1689 p-b7ba3d47d672815bd23ab72c (context by lk-114e576b-95e3-44c8-9d69-bb2584b846f1)

```text
Artikel 14
Menselijk toezicht
1.
AI-systemen met een hoog risico worden zodanig ontworpen en ontwikkeld, met inbegrip van passende mens-machine-interface-instrumenten, dat hierop tijdens de periode dat zij worden gebruikt, op doeltreffende wijze toezicht kan worden uitgeoefend door natuurlijke personen.
2.
Het menselijk toezicht is gericht op het voorkomen of beperken van de risico’s voor de gezondheid, veiligheid of grondrechten die zich kunnen voordoen wanneer een AI-systeem met een hoog risico wordt gebruikt in overeenstemming met het beoogde doel ervan of in een situatie van redelijkerwijs te voorzien misbruik, met name wanneer dergelijke risico’s blijven bestaan ondanks de toepassing van andere eisen van deze afdeling.
3.
De toezichtmaatregelen staan in verhouding met de risico’s, de mate van autonomie en de gebruikscontext van het AI-systeem met een hoog risico en worden gewaarborgd door middel van een of alle van de volgende soorten maatregelen:
a)
door de aanbieder bepaalde maatregelen die waar technisch haalbaar in het AI-systeem met een hoog risico worden ingebouwd voordat dit systeem in de handel wordt gebracht of in gebruik wordt gesteld;
b)
door de aanbieder bepaalde maatregelen voordat het AI-systeem met een hoog risico in de handel wordt gebracht of in gebruik wordt gesteld en die passend zijn om door de gebruiksverantwoordelijke te worden uitgevoerd.
4.
Met het oog op de uitvoering van de leden 1, 2 en 3 wordt het AI-systeem met een hoog risico zodanig aan de gebruiksverantwoordelijke verstrekt dat natuurlijke personen die verantwoordelijk zijn voor het menselijk toezicht, in staat worden gesteld om waar passend en evenredig:
a)
de relevante capaciteiten en beperkingen van het AI-systeem met een hoog risico goed te begrijpen en de werking ervan naar behoren te kunnen monitoren, onder meer met het oog op het opsporen en aanpakken van onregelmatigheden, storingen en onverwachte prestaties;
b)
zich bewust te blijven van de mogelijke neiging om automatisch of te veel te vertrouwen op de output van een AI-systeem met een hoog risico (de zogenaamde „automation bias”), met name voor AI-systemen met een hoog risico die worden gebruikt om informatie of aanbevelingen te verstrekken voor beslissingen die door natuurlijke personen moeten worden genomen;
c)
de output van het AI-systeem met een hoog risico juist te interpreteren, bijvoorbeeld de beschikbare instrumenten en methoden voor interpretatie;
```

