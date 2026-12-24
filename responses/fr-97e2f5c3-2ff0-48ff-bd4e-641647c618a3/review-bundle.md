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
  "seconds": 13.4,
  "detail": "run by the remote factory executor at a9410f52410b5a388896aa906f9e4de955411146"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.8,
  "detail": "run by the remote factory executor at a9410f52410b5a388896aa906f9e4de955411146"
 }
]
```

## lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8

- inputSha256: `dca2d82df72c74275ea0d4fa688be4fe23d1fc7be7ae950afe06bfcd54f5f12a`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011-codex-2026-12-24/p-e3c11ea7212b8b8961bf9a76 (context), flemish-materials-decree-2011-codex-2026-12-24/p-dc9968e1f6c4cfd544b475b3 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-d2d1d5fdab6c3f678c631456 (context), flemish-materials-decree-2011-codex-2026-12-24/p-a1a71df55357a89925d1e520 (context), flemish-materials-decree-2011-codex-2026-12-24/p-e8e9d8cd4901610bc8cb7e80 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-fa87a2e3a8a254c5de7f7920 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-66293ad051be322e8d717cbd (context), flemish-materials-decree-2011/p-d8e8a95dbbba338147d70b70 (context), flemish-materials-decree-2011/p-03d61f300d5f95510b8f16e5 (cited), flemish-materials-decree-2011/p-d8bfaa42af3d6895e8bd790d (context), flemish-materials-decree-amendment-2026-11-13/p-97fd0e65a3da69b933708dee (context), flemish-materials-decree-amendment-2026-11-13/p-0f83104748e77a4ed4e04758 (cited), flemish-materials-decree-amendment-2026-11-13/p-1eb2f0f50b5a16dd797118bd (context), flemish-materials-decree-amendment-2026-11-13/p-07b4c9de2ad11bddeacdbc07 (context), flemish-materials-decree-amendment-2026-11-13/p-2b8dbfcdf144d20b70c6bd34 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8","kind":"obligation","title":"Materials Decree art. 33/10 § 3, second paragraph (wording from 24 December 2026): when an asbestos inventory or adapted asbestos inventory is drawn up, an owner who knows or should know of asbestos-containing materials, enclosed or covered or not, reports them to the asbestos inventory expert, gives the expert a declaration on honour that it does not know and should not know of enclosed or covered asbestos-containing materials that were not reported, and hands over the available information and documents the expert asks for","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-dc9968e1f6c4cfd544b475b3","quote":"Als de eigenaar op de hoogte is of behoort te zijn over de aanwezigheid van asbesthoudende materialen, meldt de eigenaar dat aan de asbestdeskundige inventarisatie bij de opmaak van de asbestinventaris of aangepaste asbestinventaris."},{"id":"e2","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-dc9968e1f6c4cfd544b475b3","quote":"De eigenaar bezorgt de asbestdeskundige inventarisatie een verklaring op eer niet op de hoogte te zijn of behoort te zijn van ingesloten of bedekte asbesthoudende materialen die niet gemeld werden."},{"id":"e3","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-dc9968e1f6c4cfd544b475b3","quote":"De eigenaar bezorgt aan de asbestdeskundige inventarisatie de beschikbare informatie en documenten die de asbestdeskundige opvraagt voor het uitvoeren van een asbestinventaris of een aangepaste asbestinventaris."},{"id":"e4","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-dc9968e1f6c4cfd544b475b3","quote":"§ 3. Een asbestinventaris of aangepaste asbestinventaris wordt opgemaakt door een asbestdeskundige inventarisatie als vermeld in artikel 33/16, conform een inspectieprotocol asbestinventarisatie."},{"id":"e5","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-e8e9d8cd4901610bc8cb7e80","quote":"1°/6 aangepast asbestinventarisattest: attest afgeleverd door OVAM na de opmaak van een aangepaste asbestinventaris als vermeld in artikel 33/10 voor een openbare, technisch toegankelijke constructie met risicobouwjaar of voor een toegankelijke constructie met risicobouwjaar met gevoelig karakter;"},{"id":"e6","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-fa87a2e3a8a254c5de7f7920","quote":"9°/1 toegankelijke constructie met risicobouwjaar met gevoelig karakter: een toegankelijke constructie met risicobouwjaar die gebruikt wordt voor militaire, penitentiaire of nucleaire doeleinden;"},{"id":"e7","sourceId":"flemish-materials-decree-2011","passageId":"p-03d61f300d5f95510b8f16e5","versionId":"1510790","versionStart":"2024-07-20","quote":"Als de eigenaar op de hoogte is of behoort te zijn over de aanwezigheid van ingesloten of bedekte asbesthoudende materialen, meldt de eigenaar dat aan de asbestdeskundige inventarisatie bij de opmaak van de asbestinventaris."},{"id":"e8","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-0f83104748e77a4ed4e04758","quote":"Artikel 18. ( 24/12/2026 - ... )"},{"id":"e9","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-0f83104748e77a4ed4e04758","quote":"a) in de eerste zin worden de woorden “ingesloten of bedekte” opgeheven;"},{"id":"e10","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-2b8dbfcdf144d20b70c6bd34","quote":"Artikel 15 en artikel 16 treden in werking op een door de Vlaamse Regering te bepalen datum."}],"actor":{"text":"The owner of the construction for which an asbestos inventory or adapted asbestos inventory is drawn up.","evidenceIds":["e1"]},"action":{"text":"Reports to the asbestos inventory expert the asbestos-containing materials it knows or should know of; gives the expert a declaration on honour that it does not know and should not know of enclosed or covered asbestos-containing materials that were not reported; and gives the expert the available information and documents the expert asks for to carry out the inventory.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The duty arises when the asbestos inventory or adapted asbestos inventory is drawn up by the asbestos inventory expert.","evidenceIds":["e1","e4"]},{"text":"The duty to report covers all asbestos-containing materials; the declaration on honour concerns only enclosed or covered materials that were not reported.","evidenceIds":["e1","e2"]},{"text":"An adapted asbestos inventory (aangepaste asbestinventaris) is the one drawn up for a public, technical accessible construction with a risk building year, or for an accessible construction with a risk building year of a sensitive character, meaning one used for military, penitentiary or nuclear purposes (art. 3 § 2, 1°/6 and 9°/1).","evidenceIds":["e5","e6"]}],"timing":[{"text":"At the drawing-up of the asbestos inventory or adapted asbestos inventory.","evidenceIds":["e1"]},{"text":"Up to and including 23 December 2026 (version from 20 July 2024) the owner had to report only enclosed or covered asbestos-containing materials, and the paragraph named only the asbestos inventory. The duty to hand over the documents the expert asks for, and the adapted inventory, were added on 24 December 2026.","evidenceIds":["e7","e8","e9","e1","e3"]}],"limitations":["Split in LR5 from the compound record lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc, which bundled duties of two actors (the inventory expert and the owner) with different triggers; this record states the owner's duty to inform the expert. The original keeps its text and history.","Sources: the Materials Decree of 23 December 2011 in the archived Codex Vlaanderen version valid on 24 December 2026 (flemish-materials-decree-2011-codex-2026-12-24, SHA-256 7a434fcc…), compared with the earlier archived consolidation (flemish-materials-decree-2011, SHA-256 5775fd24…) and with the amending decree of 13 November 2026 (flemish-materials-decree-amendment-2026-11-13).","The amending decree has no transitional clause, and its commencement article (art. 28) covers only arts. 15 and 16, whose date the Flemish Government still has to set. The date 24 December 2026 is the one Codex Vlaanderen gives for the other articles; it fits the ordinary rule of the tenth day after publication (Belgian Official Gazette of 14 December 2026), which was not itself checked in the archive. How the change affects an inventory begun before 24 December 2026 and finished later is therefore not settled by the text.","The inspection protocol may set how the owner supplies documents and information to the expert (art. 33/10 § 3, third paragraph, 2°); the protocol was not read. \"Asbestos-containing\" includes suspected materials unless valid sampling and analysis show with certainty that they hold no asbestos (art. 3 § 1, 5°/1), not stated here. A construction company is concerned as owner of its own buildings; as contractor it may know of enclosures it made for a client, but the duty rests on the owner.","LR7 improvement 2026-12-24: the record stated the wording that ended on 23 December 2026 and left the new one unverified because the texts were not archived. It now states the wording from 24 December 2026 with evidence: all asbestos-containing materials, also for the adapted inventory, and the new duty to hand over documents. The earlier wording stands in the timing.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc","evidenceIds":["e1"],"note":"Atomic successor: owner's report of enclosed or covered asbestos materials and declaration on honour (art. 33/10 § 3, second paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-24","evidenceIds":["e8","e9","e10","e1"],"note":"Start of the wording stated here, as Codex Vlaanderen dates the amended article and the amending article. Art. 28 of the amending decree defers only its arts. 15 and 16. The narrower duty to report enclosed or covered materials applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4

- inputSha256: `a374f575d78548dbd84a03b829c01965b60bef66cf8af1acada61de5949de7fd`
- dependencyDigests: `{}`
- passages: judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-f0e12d2f86d0b78adbeaa24c (cited), judicial-code-part-5-seizure-1967/p-5bdce872b04d149bcd8d86ba (context), judicial-code-part-5-seizure-1967/p-fc12d8b5553c0fedae2f55b9 (cited), judicial-code-part-5-seizure-1967/p-75a003f886069aa348ad198f (context), judicial-code-part-5-seizure-1967/p-e2edd4ec1cadc34ff80fff5b (context), judicial-code-part-5-seizure-1967/p-5c2fb5b5be282664ca75eeae (cited), judicial-code-part-5-seizure-1967/p-a91bc3fc6b273bd6d843e301 (context), judicial-code-part-5-seizure-1967/p-ea95c8ff476fccebdfd841c2 (context), judicial-code-part-5-seizure-1967/p-6f2e0a27b7c1424efe1e5e1f (cited), judicial-code-part-5-seizure-1967/p-af160afe01ed83fa1bec00df (context), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), judicial-code-part-5-seizure-1967/p-c2d1848bb1cfd535734573e9 (cited), judicial-code-part-5-seizure-1967/p-4edc04c3564b786595d07ebd (context), attachable-wage-amounts-royal-decree-2025-12-03/p-dd747a73894ef8ca9094cbd9 (context), attachable-wage-amounts-royal-decree-2025-12-03/p-3feac6f7500d37d111cf7ff5 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-c2ed3987868894e8634e2c68 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-3645b60a4be4e93aa2f1beac (context), attachable-wage-amounts-royal-decree-2025-12-03/p-cf088cdd027ef4c683a74bc9 (cited), attachable-wage-amounts-royal-decree-2025-12-03/p-428e50feede8e1189a5a54d2 (context), wage-seizure-amounts-royal-decree-2026-12-09/p-0dff0abc44776f6f7b75c740 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-71d6d8441780414e81ba8cf5 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-9bb49e9a79604ba3229b7452 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-475aca67bda4801a7cec0ac1 (cited), wage-seizure-amounts-royal-decree-2026-12-09/p-745798df6049aa96cd7e1ff1 (context), wage-seizure-amounts-royal-decree-2026-12-09/p-cf77055152ef42e822494be7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4","kind":"threshold","title":"Wages can be assigned or seized only in slices: the net monthly amount up to a protected floor not at all, the next slices up to one fifth, 30% and 40%, above the top ceiling without limit; reduced per dependent child, all employment income aggregated, base amounts indexed yearly; maintenance debts are excepted (Judicial Code arts. 1409-1412)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement"},{"id":"e2","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie"},{"id":"e3","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e4","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal"},{"id":"e5","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal"},{"id":"e6","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal."},{"id":"e7","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e8","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"verminderd met [2 81 euro]2 per kind ten laste."},{"id":"e9","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis"},{"id":"e10","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar."},{"id":"e11","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"is het aanvangsindexcijfer dat van de maand [2 november 2022]2."},{"id":"e12","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing."},{"id":"e13","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-f0e12d2f86d0b78adbeaa24c","quote":"<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>"},{"id":"e14","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen"},{"id":"e15","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte"},{"id":"e16","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid"},{"id":"e17","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;"},{"id":"e18","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410,"},{"id":"e19","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203"},{"id":"e20","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal"},{"id":"e21","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-6f2e0a27b7c1424efe1e5e1f","quote":"vindt bovendien toepassing op:"},{"id":"e22","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"rekening houdend met de afgevlakte gezondheidsindex van de maand november 2025:"},{"id":"e23","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"81 x 133,07/123,47 = 87,297886 EUR"},{"id":"e24","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.316 x 133,07/123,47 = 1.418, 321212 EUR"},{"id":"e25","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.414 x 133,07/123,47 = 1.523, 940876 EUR"},{"id":"e26","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.560 x 133,07/123,47 = 1.681, 292622 EUR"},{"id":"e27","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-3feac6f7500d37d111cf7ff5","quote":"1.706 x 133,07/123,47 = 1.838, 644367 EUR"},{"id":"e28","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-c2ed3987868894e8634e2c68","quote":"De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:"},{"id":"e29","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-c2ed3987868894e8634e2c68","quote":"88 EUR, 1.419 EUR, 1.524 EUR, 1.682 EUR, 1.839 EUR."},{"id":"e30","sourceId":"attachable-wage-amounts-royal-decree-2025-12-03","passageId":"p-cf088cdd027ef4c683a74bc9","quote":"van het Gerechtelijk Wetboek worden de nieuwe bedragen van kracht vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2026."},{"id":"e31","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing."},{"id":"e32","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier"},{"id":"e33","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte."},{"id":"e34","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-fc12d8b5553c0fedae2f55b9","quote":"van de bewijsmiddelen bedoeld in artikel 1409quater"},{"id":"e35","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-5c2fb5b5be282664ca75eeae","quote":"krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid."},{"id":"e36","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-71d6d8441780414e81ba8cf5","quote":"De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2026:"},{"id":"e37","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-9bb49e9a79604ba3229b7452","quote":"De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:\n91 EUR, 1.478 EUR, 1.588 EUR, 1.752 EUR, 1.916 EUR."},{"id":"e38","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-0dff0abc44776f6f7b75c740","quote":"Overwegende dat overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek de nieuwe bedragen van kracht worden vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2027;"},{"id":"e39","sourceId":"wage-seizure-amounts-royal-decree-2026-12-09","passageId":"p-475aca67bda4801a7cec0ac1","quote":"Deze bedragen worden afgerond op de hogere euro als volgt: 4.167 EUR, 6.019 EUR en 7.632 EUR.\nDit bericht heeft uitwerking met ingang van 1 december 2026. De nieuwe bedragen worden van kracht vanaf 1 januari 2027."},{"id":"e40","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand."},{"id":"e41","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221,"},{"id":"e42","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.)"}],"actor":{"text":"An employer (or other payer) that pays wages and receives a notice of assignment or seizure of those wages as third-party debtor (derde-beslagene).","evidenceIds":["e1","e14"]},"action":{"text":"Applies the statutory limits: of a worker’s monthly income from work, the part up to the protected floor is neither assignable nor attachable; the next slices are assignable or attachable only up to one fifth, 30% and 40% in total; the part above the top ceiling without limit.","evidenceIds":["e1","e3","e6","e4","e5","e7"]},"conditions":[{"text":"The protected income of art. 1409 § 1 includes amounts paid under an employment contract, apprenticeship, statute or subscription, work under another’s authority outside an employment contract, and holiday pay. Income from other activities, and the benefits listed in art. 1410 § 1, such as unemployment benefits and payments by funds for subsistence security, follow the scale of art. 1409 § 1bis instead: the same floor and top ceiling, at most one fifth of the first slice and at most two fifths of everything between the second threshold and the top ceiling.","evidenceIds":["e1","e2","e17","e20","e21","e40"]},{"text":"Amounts are counted after deduction of tax and social security withholdings and of deductions under private and collective agreements on supplementary social security benefits, and income from several such sources received by the same person is aggregated to determine the attachable part.","evidenceIds":["e16","e35","e15"]},{"text":"The attachable amount is reduced per dependent child; the reduction applies from the month after the third-party debtor receives the worker’s declaration, if it has ten working days before the usual payment date, the child’s status is established by the form and one of the proofs of art. 1409quater, and the worker declares on honour that the child has no income above the amount set by the King or that its income was part of a joint tax return.","evidenceIds":["e8","e14","e32","e33","e34"]},{"text":"Meal vouchers that meet the conditions of art. 19bis of the royal decree of 28 November 1969 are not attachable or assignable at all.","evidenceIds":["e9"]}],"exceptions":[{"text":"The limits do not apply when the assignment or seizure is made for maintenance obligations under the listed Civil Code articles.","evidenceIds":["e18","e19"]},{"text":"The limits also do not apply when the pay must be paid out to the spouse or another beneficiary under the Civil Code articles listed in art. 1412, 2°, or when the court has applied art. 387ter, second paragraph, of the Civil Code (art. 1412, 3°).","evidenceIds":["e18","e41","e42"]}],"timing":[{"text":"The base amounts are indexed each year on the smoothed health index of November (base index November 2022); new amounts take effect on 1 January of the following year. The King also adjusts them during the year when the index has moved by more than 5% since the last adjustment. The amounts of the royal decree of 3 December 2025 (index of November 2025) apply from 1 January 2026 to 31 December 2026. The amounts of the royal decree of 9 December 2026 (index of November 2026) replace them from 1 January 2027.","evidenceIds":["e10","e11","e12","e13","e31","e22","e30","e36","e38"]}],"quantities":[{"text":"Base amounts in the archived text (index November 2022), per calendar month: not attachable up to EUR 1,316; one fifth of the slice EUR 1,316-1,414; 30% of the slice EUR 1,414-1,560; 40% of the slice EUR 1,560-1,706; no limit above EUR 1,706; reduction EUR 81 per dependent child.","evidenceIds":["e7","e6","e4","e5","e3","e8"]},{"text":"Amounts from 1 January 2026 to 31 December 2026 (royal decree of 3 December 2025, arts. 1 and 2), per calendar month, for the income of art. 1409 § 1: not attachable up to EUR 1,419; one fifth of the slice EUR 1,419-1,524; 30% of the slice EUR 1,524-1,682; 40% of the slice EUR 1,682-1,839; no limit above EUR 1,839; reduction EUR 88 per dependent child. For the income of § 1bis: at most one fifth of the slice EUR 1,419-1,524 and two fifths of the slice EUR 1,524-1,839; the other amounts are the same.","evidenceIds":["e23","e24","e25","e26","e27","e28","e29","e20","e6","e38"]},{"text":"Amounts from 1 January 2027 (royal decree of 9 December 2026, arts. 1 and 2), per calendar month, for the income of art. 1409 § 1: not attachable up to EUR 1,478; one fifth of the slice EUR 1,478-1,588; 30% of the slice EUR 1,588-1,752; 40% of the slice EUR 1,752-1,916; no limit above EUR 1,916; reduction EUR 91 per dependent child. For the income of § 1bis: at most one fifth of the slice EUR 1,478-1,588 and two fifths of the slice EUR 1,588-1,916; the other amounts are the same.","evidenceIds":["e36","e37","e38","e7","e6","e4","e5","e3","e8","e20","e40"]},{"text":"Income ceilings for a dependent child from 1 January 2027 (notice published with the royal decree of 9 December 2026): EUR 4,167, EUR 6,019 and EUR 7,632. Which ceiling applies to which child is set in art. 1, fourth paragraph, of the royal decree of 27 December 2004, which was not read.","evidenceIds":["e39","e33"]}],"limitations":["Follow-up of batches P1-051 to P1-055 on 8 December 2026: the source was archived after those batches, so there is no research package; see docs/legal-knowledge/research-results/p1-051-055-followup.md.","Source: Judicial Code Part V (judicial-code-part-5-seizure-1967), Justel consolidated Dutch text; the latest amendment seen in the passages read takes effect on 1 September 2026. The passages have no version ID; force on the research date (8 December 2026) and later amendments were not verified against the Belgian Official Gazette.","Some quotes were cut and stop mid-phrase. Read the original before relying on the wording.","The euro amounts in the Judicial Code text are base amounts tied to the November 2022 index; do not apply them directly. The 2026 amounts come from the royal decree of 3 December 2025 (attachable-wage-amounts-royal-decree-2025-12-03, Justel text); their start date of 1 January 2026 comes from the note published with it and from art. 1409 § 2. The 2027 amounts come from the royal decree of 9 December 2026 (Gazette of 17 December 2026, wage-seizure-amounts-royal-decree-2026-12-09). Its articles have no start clause; the date of 1 January 2027 stands in its preamble and follows from art. 1409 § 2. Art. 2 of each decree lists the amounts in the order of art. 1: the reduction per child, then the four thresholds from low to high. The index factors printed in art. 1 of the 2026 decree contain misprints and are not quoted; the rounded amounts of art. 2 were recalculated from the base amounts and agree.","The procedure for the third-party debtor (declarations, payment to the creditor, the central register of notices) and the Wage Protection Act rules on assignment were not read; see also the proposition on the simplified tax garnishment circular (lk-1bfd87fe-7b67-436b-8c60-d93733da988d). Art. 1410 lists further benefits under the same limits and benefits that are never attachable; only those most relevant to construction workers are summarised.","For Flie: Flie does not compute pay or deductions; the company’s payroll provider applies any assignment or seizure. Flie must not compute attachable amounts or present them as correct. This is an interpretation.","Art. 1410 § 1 opens with “Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op:”; the quote starts after the list of paragraphs.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Follow-up 2026-12-09: the Wage Protection Act of 12 April 1965 is archived as wage-protection-act-1965 (Justel consolidated text updated to 14 April 2026) and its chapter on assignment of wages (arts. 27 to 35) was read. It does not contradict the claims, which rest on the Judicial Code, and adds the procedure for an assignment: a deed separate from the main obligation, on pain of nullity (art. 27, p-83f398a454ce6fc766591b23); the assignment takes effect only after the assignee has notified the worker of the intention to execute it, sent the employer confirmation of that notice and, after the opposition period, sent the employer its decision to execute (art. 28, p-6599dbc135a0302c7ae14e29), the notice to the worker enclosing the dependent-child declaration form (art. 28bis); the worker may oppose within ten days by informing the employer, who must inform the assignee within five days and may then withhold nothing until the justice of the peace validates the assignment (arts. 29 and 31); notices by registered post or bailiff's writ. For the notices to the employer, art. 30 also allows an electronic procedure, but only after prior agreement between sender and recipient and, where the employer is a private undertaking, only once a royal decree setting the detailed rules is in force (art. 30 § 2, p-888f8acfb006f03cc2aff938); no such royal decree was looked for or found in the archive, so do not assume that electronic notice is valid; the chapter does not apply to an assignment in an authentic deed (art. 34, p-b09b01a7dbd107609bf7238d). The yearly amounts are archived separately (see above). Current force not certified.","Whether an adjustment during 2026 under § 2bis changed the 2026 amounts was not checked in the Belgian Official Gazette; the list of adjustments under art. 1409 in the archived Justel text names none after the royal decree of 3 December 2025. The texts read do not say whether pay for December 2026 that is paid in January 2027 follows the 2026 or the 2027 amounts.","LR7 improvement 2026-12-24: added the amounts that apply from 1 January 2027 from the archived royal decree of 9 December 2026, gave the 2026 amounts their end date, stated the separate scale of § 1bis with its amounts, and replaced the remark that the 2027 amounts were only reported by secondary sources; added the two further cases of art. 1412 and the condition for electronic notices to a private employer."]}
```

## lk-ada25ef4-a08f-494c-80dc-be2e32dcc419

- inputSha256: `d6dc60a4b9567a3f0edcaaf6fa73916f13ea8cebea0645fb76f252f70069ef86`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011-codex-2026-12-24/p-3e9070303fc51dc23066bb62 (context), flemish-materials-decree-2011-codex-2026-12-24/p-d7afe44f5186c33167ec0904 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-9c588bbeb733f5ed14c2ab82 (context), flemish-materials-decree-2011-codex-2026-12-24/p-c74de1186a4a3f7f44868a3f (context), flemish-materials-decree-2011-codex-2026-12-24/p-cbee5d0b470d7ad0c6786e94 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-4fa87de79017ab7112f3c488 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-a1a71df55357a89925d1e520 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (context), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context), flemish-materials-decree-amendment-2026-11-13/p-cbbc3370aaec23fbbf68872b (context), flemish-materials-decree-amendment-2026-11-13/p-f19688f55ac9ae3be07f92a3 (cited), flemish-materials-decree-amendment-2026-11-13/p-8b7b156478274fe29681b208 (context), flemish-materials-decree-amendment-2026-11-13/p-07b4c9de2ad11bddeacdbc07 (context), flemish-materials-decree-amendment-2026-11-13/p-2b8dbfcdf144d20b70c6bd34 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-ada25ef4-a08f-494c-80dc-be2e32dcc419","kind":"obligation","title":"Materials Decree art. 12 § 4 (version from 18 July 2022) with art. 3 § 1, 5°/1 and 5°/2 (version from 24 December 2026): whoever manages asbestos-containing materials must take all reasonably possible measures to prevent or limit as far as possible danger to human health or the environment, in particular to water, air and soil; asbestos-containing materials include materials that contain asbestos on prior knowledge and visual assessment or on valid sampling and analysis, and materials suspected of asbestos on prior knowledge and an auditory and/or visual examination unless valid sampling and analysis show with certainty that there is none","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-d7afe44f5186c33167ec0904","quote":"§ 4. De natuurlijke persoon of rechtspersoon die asbesthoudende materialen beheert, is verplicht alle maatregelen te nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken."},{"id":"e2","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-cbee5d0b470d7ad0c6786e94","quote":"a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;"},{"id":"e3","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-cbee5d0b470d7ad0c6786e94","quote":"b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;"},{"id":"e4","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-4fa87de79017ab7112f3c488","quote":"5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een auditief en/of visueel onderzoek mogelijk asbest bevatten;"},{"id":"e5","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-d7afe44f5186c33167ec0904","quote":"De Vlaamse Regering kan de maatregelen, vermeld in het eerste lid, nader omschrijven."},{"id":"e6","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;"},{"id":"e7","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-f19688f55ac9ae3be07f92a3","quote":"1° in paragraaf 1, eerste lid, 5°/2, worden de woorden “beoordeling met het blote oog” vervangen door de zinsnede “auditief en/of visueel onderzoek”;"},{"id":"e8","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-f19688f55ac9ae3be07f92a3","quote":"Artikel 4. ( 24/12/2026 - ... )"},{"id":"e9","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-2b8dbfcdf144d20b70c6bd34","quote":"Artikel 15 en artikel 16 treden in werking op een door de Vlaamse Regering te bepalen datum."}],"actor":{"text":"Any natural or legal person who manages asbestos-containing materials.","evidenceIds":["e1"]},"action":{"text":"Takes all measures that can reasonably be taken to prevent, or limit as far as possible, the danger to human health or the environment, in particular the risk for water, air and soil.","evidenceIds":["e1"]},"conditions":[{"text":"Materials count as asbestos-containing when prior knowledge with an assessment by the naked eye, or valid sampling and analysis, shows asbestos.","evidenceIds":["e2"]},{"text":"Materials that may contain asbestos on prior knowledge and an auditory and/or visual examination (suspected materials) also count, unless valid sampling and analysis show its absence with certainty.","evidenceIds":["e3","e4"]},{"text":"The Flemish Government may specify the measures.","evidenceIds":["e5"]}],"timing":[{"text":"Up to and including 23 December 2026 a material was suspected on prior knowledge and an assessment with the naked eye; from 24 December 2026 the examination may be auditory and/or visual. The duty of care itself did not change.","evidenceIds":["e6","e7","e8","e1"]}],"limitations":["Sources: the Materials Decree of 23 December 2011 in the archived Codex Vlaanderen version valid on 24 December 2026 (flemish-materials-decree-2011-codex-2026-12-24, SHA-256 7a434fcc…), compared with the earlier archived consolidation (flemish-materials-decree-2011, SHA-256 5775fd24…) and with the amending decree of 13 November 2026 (flemish-materials-decree-amendment-2026-11-13).","The amending decree has no transitional clause, and its commencement article (art. 28) covers only arts. 15 and 16, whose date the Flemish Government still has to set. The date 24 December 2026 is the one Codex Vlaanderen gives for the other articles; it fits the ordinary rule of the tenth day after publication (Belgian Official Gazette of 14 December 2026), which was not itself checked in the archive.","Worker protection during asbestos work falls under the federal Codex on well-being at work (book VI, title 3), not this decree; see the existing propositions on that Codex. The implementing measures in VLAREMA were not read.","LR7 improvement 2026-12-24: the definition of suspected materials ended on 23 December 2026; the record now states the wording from 24 December 2026 with evidence, and the earlier one in the timing. The title now reads prior knowledge together with visual assessment, as the text does, instead of as separate grounds.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-24","evidenceIds":["e7","e8","e9","e4"],"note":"Start of the wording stated here, as Codex Vlaanderen dates the amended article and the amending article. Art. 28 of the amending decree defers only its arts. 15 and 16. The date concerns the definition of suspected materials; the duty in art. 12 § 4 stands in a version from 18 July 2022."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date."},"verifiedOn":"2026-12-24"}}
```

## lk-c0691675-1842-43b6-b654-88eb065a6d69

- inputSha256: `0c663984ec28fa413f1ffaf68a1c85568f503db48773491dd0dcb780c421ff9e`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011-codex-2026-12-24/p-e3c11ea7212b8b8961bf9a76 (context), flemish-materials-decree-2011-codex-2026-12-24/p-dc9968e1f6c4cfd544b475b3 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-d2d1d5fdab6c3f678c631456 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-bc5c88aaf9c2db1af3ad496d (context), flemish-vlarema-2012/p-a1b6f514bf2fce0615750911 (context), flemish-vlarema-2012/p-b6afa4bd3bca577e25da6973 (cited), flemish-vlarema-2012/p-ab23f3720ed7fbccbb7b3ed6 (context), flemish-materials-decree-2011-codex-2026-12-24/p-0a3ccc8ad0e6ba86615ab573 (context), flemish-materials-decree-2011-codex-2026-12-24/p-a0e3db796a68e2c8976f5bc4 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-3d94b236b59826fe11203a9c (context), flemish-materials-decree-2011-codex-2026-12-24/p-a1a71df55357a89925d1e520 (context), flemish-materials-decree-2011-codex-2026-12-24/p-e8e9d8cd4901610bc8cb7e80 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-fa87a2e3a8a254c5de7f7920 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-66293ad051be322e8d717cbd (context), flemish-materials-decree-2011/p-d8e8a95dbbba338147d70b70 (context), flemish-materials-decree-2011/p-03d61f300d5f95510b8f16e5 (cited), flemish-materials-decree-2011/p-d8bfaa42af3d6895e8bd790d (context), flemish-materials-decree-amendment-2026-11-13/p-97fd0e65a3da69b933708dee (context), flemish-materials-decree-amendment-2026-11-13/p-0f83104748e77a4ed4e04758 (cited), flemish-materials-decree-amendment-2026-11-13/p-1eb2f0f50b5a16dd797118bd (context), flemish-materials-decree-amendment-2026-11-13/p-07b4c9de2ad11bddeacdbc07 (context), flemish-materials-decree-amendment-2026-11-13/p-2b8dbfcdf144d20b70c6bd34 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-c0691675-1842-43b6-b654-88eb065a6d69","kind":"obligation","title":"Materials Decree art. 33/10 § 3, first and last paragraphs (wording from 24 December 2026) with VLAREMA art. 5.4.11: an asbestos inventory or adapted asbestos inventory is drawn up by an asbestos inventory expert (art. 33/16) under the inspection protocol for asbestos inventories; an employer's internal prevention adviser or internal environmental coordinator may draw up an asbestos inventory for the part of an accessible construction with a risk building year owned or operated by the employer where it employs workers, only if that person holds a personal certificate as asbestos inventory expert and acts as employee of the owner or operator and the employer is registered with a recognised asbestos certification body","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-dc9968e1f6c4cfd544b475b3","quote":"§ 3. Een asbestinventaris of aangepaste asbestinventaris wordt opgemaakt door een asbestdeskundige inventarisatie als vermeld in artikel 33/16, conform een inspectieprotocol asbestinventarisatie."},{"id":"e2","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-d2d1d5fdab6c3f678c631456","quote":"De Vlaamse Regering kan bepalen onder welke voorwaarden een interne preventieadviseur of interne milieucoördinator die de werkgever heeft aangesteld, de taken van de asbestdeskundige inventarisatie, vermeld in artikel 33/16, kan vervullen om een asbestinventaris of aangepaste asbestinventaris op te maken voor de toegankelijke constructie met risicobouwjaar waar de werkgever werknemers tewerkstelt."},{"id":"e3","sourceId":"flemish-vlarema-2012","passageId":"p-b6afa4bd3bca577e25da6973","versionId":"1499455","versionStart":"2024-04-08","quote":"Overeenkomstig artikel 33/10, § 3, laatste lid Materialendecreet kunnen interne preventieadviseurs of interne milieucoördinators voor een toegankelijke constructie met risico-bouwjaar in eigendom of exploitatie van de werkgever een asbestinventaris opmaken voor het deel van de toegankelijke constructie met risicobouwjaar waar de werkgever werknemers tewerkstelt, als voldaan is aan al de volgende voorwaarden:"},{"id":"e4","sourceId":"flemish-vlarema-2012","passageId":"p-b6afa4bd3bca577e25da6973","versionId":"1499455","versionStart":"2024-04-08","quote":"1° ze bezitten een persoonscertificaat asbestdeskundige inventarisatie;"},{"id":"e5","sourceId":"flemish-vlarema-2012","passageId":"p-b6afa4bd3bca577e25da6973","versionId":"1499455","versionStart":"2024-04-08","quote":"2° ze treden op als werknemer van de eigenaar of exploitant;"},{"id":"e6","sourceId":"flemish-vlarema-2012","passageId":"p-b6afa4bd3bca577e25da6973","versionId":"1499455","versionStart":"2024-04-08","quote":"3° de werkgever is geregistreerd bij een erkende certificatie-instelling asbest."},{"id":"e7","sourceId":"flemish-vlarema-2012","passageId":"p-b6afa4bd3bca577e25da6973","versionId":"1499455","versionStart":"2024-04-08","quote":"De erkende certificatie-instelling asbest houdt toezicht op de geregistreerde interne preventieadviseur of intern milieucoördinator."},{"id":"e8","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-dc9968e1f6c4cfd544b475b3","quote":"De Vlaamse Regering bepaalt hoe het inspectieprotocol asbestinventarisatie wordt vastgesteld. De Vlaamse Regering kan de verdere inhoud van het inspectieprotocol asbestinventarisatie bepalen."},{"id":"e9","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-a0e3db796a68e2c8976f5bc4","quote":"De asbestdeskundige inventarisatie, vermeld in artikel 33/10, is een onafhankelijke deskundige die gecertificeerd is door een certificatie-instelling asbest."},{"id":"e10","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-a0e3db796a68e2c8976f5bc4","quote":"De OVAM is van rechtswege gecertificeerd als asbestdeskundige inventarisatie."},{"id":"e11","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-e8e9d8cd4901610bc8cb7e80","quote":"1°/6 aangepast asbestinventarisattest: attest afgeleverd door OVAM na de opmaak van een aangepaste asbestinventaris als vermeld in artikel 33/10 voor een openbare, technisch toegankelijke constructie met risicobouwjaar of voor een toegankelijke constructie met risicobouwjaar met gevoelig karakter;"},{"id":"e12","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-fa87a2e3a8a254c5de7f7920","quote":"9°/1 toegankelijke constructie met risicobouwjaar met gevoelig karakter: een toegankelijke constructie met risicobouwjaar die gebruikt wordt voor militaire, penitentiaire of nucleaire doeleinden;"},{"id":"e13","sourceId":"flemish-materials-decree-2011","passageId":"p-03d61f300d5f95510b8f16e5","versionId":"1510790","versionStart":"2024-07-20","quote":"§ 3. Een asbestinventaris wordt opgemaakt door een asbestdeskundige inventarisatie als vermeld in artikel 33/16, conform een inspectieprotocol asbestinventarisatie."},{"id":"e14","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-0f83104748e77a4ed4e04758","quote":"3° in paragraaf 3, eerste lid, worden tussen het woord “asbestinventaris” en het woord “wordt” de woorden “of aangepaste asbestinventaris” ingevoegd;"},{"id":"e15","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-0f83104748e77a4ed4e04758","quote":"Artikel 18. ( 24/12/2026 - ... )"},{"id":"e16","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-2b8dbfcdf144d20b70c6bd34","quote":"Artikel 15 en artikel 16 treden in werking op een door de Vlaamse Regering te bepalen datum."}],"actor":{"text":"The asbestos inventory expert (asbestdeskundige inventarisatie, art. 33/16) who draws up an asbestos inventory or adapted asbestos inventory.","evidenceIds":["e1"]},"action":{"text":"Draws up the asbestos inventory or adapted asbestos inventory in accordance with the inspection protocol for asbestos inventories.","evidenceIds":["e1"]},"conditions":[{"text":"The Flemish government determines how the inspection protocol is set and may set its further content.","evidenceIds":["e8"]},{"text":"The expert is an independent expert certified by an asbestos certification body; OVAM is certified by operation of law (art. 33/16).","evidenceIds":["e9","e10"]},{"text":"An adapted asbestos inventory (aangepaste asbestinventaris) is the one drawn up for a public, technical accessible construction with a risk building year, or for an accessible construction with a risk building year of a sensitive character, meaning one used for military, penitentiary or nuclear purposes (art. 3 § 2, 1°/6 and 9°/1).","evidenceIds":["e11","e12"]}],"exceptions":[{"text":"Under the power of art. 33/10 § 3, last paragraph, VLAREMA art. 5.4.11 (version from 8 April 2024) lets an internal prevention adviser or internal environmental coordinator appointed by the employer draw up an asbestos inventory for the part of an accessible construction with a risk building year, owned or operated by the employer, where the employer employs workers, if all of the following are met: the person holds a personal certificate as asbestos inventory expert; the person acts as employee of the owner or operator; the employer is registered with a recognised asbestos certification body. That body supervises the registered adviser or coordinator. Since 24 December 2026 the decree also lets the Flemish Government open this route for the adapted asbestos inventory, but the archived VLAREMA article names only the asbestos inventory.","evidenceIds":["e2","e3","e4","e5","e6","e7"]}],"timing":[{"text":"Up to and including 23 December 2026 (version from 20 July 2024) the rule named only the asbestos inventory; from 24 December 2026 it also covers the adapted asbestos inventory.","evidenceIds":["e13","e14","e15"]}],"limitations":["Split in LR5 from the compound record lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc, which bundled duties of two actors (the inventory expert and the owner) with different triggers; this record states the expert and inspection-protocol rule with the internal-adviser route and its VLAREMA art. 5.4.11 conditions. The original keeps its text and history.","Sources: the Materials Decree of 23 December 2011 in the archived Codex Vlaanderen version valid on 24 December 2026 (flemish-materials-decree-2011-codex-2026-12-24, SHA-256 7a434fcc…), compared with the earlier archived consolidation (flemish-materials-decree-2011, SHA-256 5775fd24…) and with the amending decree of 13 November 2026 (flemish-materials-decree-amendment-2026-11-13).","The amending decree has no transitional clause, and its commencement article (art. 28) covers only arts. 15 and 16, whose date the Flemish Government still has to set. The date 24 December 2026 is the one Codex Vlaanderen gives for the other articles; it fits the ordinary rule of the tenth day after publication (Belgian Official Gazette of 14 December 2026), which was not itself checked in the archive.","VLAREMA (flemish-vlarema-2012) art. 5.4.11 is shown in its version from 8 April 2024 with no end date; the minister may elaborate its conditions in a certification regulation, not read. Whether the internal-adviser route is open for an adapted asbestos inventory is not settled by the archived texts.","Related rule, not stated here: since 24 December 2026 the owner commissions the expert in an assignment agreement (opdrachtovereenkomst), and may also order additional examination in it (art. 33/10 § 1, third and fourth paragraphs). The inspection protocol itself was not read. A construction company that is not a certified inventory expert, and whose adviser does not meet the VLAREMA art. 5.4.11 conditions, cannot draw up the inventory.","LR7 improvement 2026-12-24: the decree evidence now stands on the version from 24 December 2026, which extends the rule to the adapted asbestos inventory; the record says that VLAREMA art. 5.4.11 names only the ordinary inventory; and the certification requirement of art. 33/16, noted before as not read, is added.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc","evidenceIds":["e1","e2"],"note":"Atomic successor: who draws up the asbestos inventory and under which protocol, with the internal-adviser route (art. 33/10 § 3, first and last paragraphs)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-24","evidenceIds":["e14","e15","e16","e1","e2"],"note":"Start of the wording stated here, as Codex Vlaanderen dates the amended article and the amending article. Art. 28 of the amending decree defers only its arts. 15 and 16. For the ordinary asbestos inventory the same rule applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived texts show no end date for art. 33/10 § 3 or VLAREMA art. 5.4.11."},"verifiedOn":"2026-12-24"}}
```

## lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b

- inputSha256: `8120c4ddcf894ceeb3fda0529612527bd35a7d49b0f1aa5ffb8e13e3113836a2`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011-codex-2026-12-24/p-dc9968e1f6c4cfd544b475b3 (context), flemish-materials-decree-2011-codex-2026-12-24/p-d2d1d5fdab6c3f678c631456 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-bc5c88aaf9c2db1af3ad496d (context), flemish-materials-decree-2011-codex-2026-12-24/p-a1a71df55357a89925d1e520 (context), flemish-materials-decree-2011-codex-2026-12-24/p-e8e9d8cd4901610bc8cb7e80 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-fa87a2e3a8a254c5de7f7920 (cited), flemish-materials-decree-2011-codex-2026-12-24/p-66293ad051be322e8d717cbd (context), flemish-materials-decree-2011/p-d8e8a95dbbba338147d70b70 (context), flemish-materials-decree-2011/p-03d61f300d5f95510b8f16e5 (cited), flemish-materials-decree-2011/p-d8bfaa42af3d6895e8bd790d (context), flemish-materials-decree-2011/p-3a06740228cef90a730b76c8 (context), flemish-materials-decree-2011/p-20488a47ae988cacdc628ca9 (cited), flemish-materials-decree-2011/p-6f5bf045fae89160643411c2 (context), flemish-materials-decree-amendment-2026-11-13/p-cbbc3370aaec23fbbf68872b (context), flemish-materials-decree-amendment-2026-11-13/p-f19688f55ac9ae3be07f92a3 (cited), flemish-materials-decree-amendment-2026-11-13/p-8b7b156478274fe29681b208 (context), flemish-materials-decree-amendment-2026-11-13/p-0f83104748e77a4ed4e04758 (cited), flemish-materials-decree-amendment-2026-11-13/p-1eb2f0f50b5a16dd797118bd (cited), flemish-materials-decree-amendment-2026-11-13/p-b7c119fcfe0eeeffaebb09bd (context), flemish-materials-decree-amendment-2026-11-13/p-97fd0e65a3da69b933708dee (context), flemish-materials-decree-amendment-2026-11-13/p-07b4c9de2ad11bddeacdbc07 (context), flemish-materials-decree-amendment-2026-11-13/p-2b8dbfcdf144d20b70c6bd34 (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b","kind":"obligation","title":"Materials Decree art. 33/10 § 3, fourth paragraph (wording from 24 December 2026): the owner of an accessible construction with a risk building year opens its property and makes it accessible so that the asbestos inventory expert can safely draw up a complete asbestos inventory or adapted asbestos inventory; this right of access must be exercised reasonably and proportionately, and the Flemish government may set further rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-c4e859dd-c13b-4b7a-86ef-1b5f9bdae740"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-d2d1d5fdab6c3f678c631456","quote":"De eigenaar van een toegankelijke constructie met risicobouwjaar stelt zijn eigendom open en toegankelijk opdat de asbestdeskundige inventarisatie veilig een volledige asbestinventaris of aangepaste asbestinventaris kan opmaken."},{"id":"e2","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-d2d1d5fdab6c3f678c631456","quote":"Dit recht van toegang moet uitgeoefend worden op een redelijke en proportionele wijze. De Vlaamse Regering kan hiervoor nadere regels bepalen."},{"id":"e3","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-e8e9d8cd4901610bc8cb7e80","quote":"2° constructie met risicobouwjaar: de constructie met inbegrip van al wat onroerend is geworden door bestemming of incorporatie, met bouwjaar 2000 of ouder"},{"id":"e4","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-fa87a2e3a8a254c5de7f7920","quote":"9° toegankelijke constructie met risicobouwjaar: elke constructie met risicobouwjaar die mensen kunnen binnentreden. Een constructie kan worden binnengetreden als deze minstens:\na) bestaat uit een dak en/of dakgebinte en/of plafond, waarbij het volstaat om minstens een enkel steunelement te hebben om dit dak en/of dakgebinte en/of plafond te kunnen dragen;\nb) 1,75 meter hoog is;"},{"id":"e5","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-e8e9d8cd4901610bc8cb7e80","quote":"1°/6 aangepast asbestinventarisattest: attest afgeleverd door OVAM na de opmaak van een aangepaste asbestinventaris als vermeld in artikel 33/10 voor een openbare, technisch toegankelijke constructie met risicobouwjaar of voor een toegankelijke constructie met risicobouwjaar met gevoelig karakter;"},{"id":"e6","sourceId":"flemish-materials-decree-2011-codex-2026-12-24","passageId":"p-fa87a2e3a8a254c5de7f7920","quote":"9°/1 toegankelijke constructie met risicobouwjaar met gevoelig karakter: een toegankelijke constructie met risicobouwjaar die gebruikt wordt voor militaire, penitentiaire of nucleaire doeleinden;"},{"id":"e7","sourceId":"flemish-materials-decree-2011","passageId":"p-03d61f300d5f95510b8f16e5","versionId":"1510790","versionStart":"2024-07-20","quote":"De eigenaar van een toegankelijke constructie met risicobouwjaar stelt zijn eigendom open en toegankelijk opdat de asbestdeskundige inventarisatie veilig een volledige asbestinventaris kan opmaken."},{"id":"e8","sourceId":"flemish-materials-decree-2011","passageId":"p-20488a47ae988cacdc628ca9","versionId":"1548713","versionStart":"2026-08-20","quote":"Een constructie kan binnen betreden worden als ze minstens bestaat uit een dak dat gedragen wordt door constructie-elementen, en als een mens er normaal in kan staan of lopen;"},{"id":"e9","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-f19688f55ac9ae3be07f92a3","quote":"9° in paragraaf 2 wordt punt 9° vervangen door wat volgt:"},{"id":"e10","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-1eb2f0f50b5a16dd797118bd","quote":"6° in paragraaf 3, vierde lid, worden tussen het woord “asbestinventaris” en de woorden “kan opmaken” de woorden “of aangepaste asbestinventaris” ingevoegd;"},{"id":"e11","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-f19688f55ac9ae3be07f92a3","quote":"Artikel 4. ( 24/12/2026 - ... )"},{"id":"e12","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-0f83104748e77a4ed4e04758","quote":"Artikel 18. ( 24/12/2026 - ... )"},{"id":"e13","sourceId":"flemish-materials-decree-amendment-2026-11-13","passageId":"p-2b8dbfcdf144d20b70c6bd34","quote":"Artikel 15 en artikel 16 treden in werking op een door de Vlaamse Regering te bepalen datum."}],"actor":{"text":"The owner of an accessible construction with a risk building year.","evidenceIds":["e1"]},"action":{"text":"Opens the property and makes it accessible so that the asbestos inventory expert can safely draw up a complete asbestos inventory or adapted asbestos inventory.","evidenceIds":["e1"]},"conditions":[{"text":"The right of access must be exercised in a reasonable and proportionate manner; the Flemish government may set further rules.","evidenceIds":["e2"]},{"text":"A construction with a risk building year is one built in 2000 or earlier (art. 3 § 2, 2°). It is accessible if people can enter it, which is the case when it has at least a roof, roof frame and/or ceiling, for which a single supporting element is enough, and is at least 1.75 m high (art. 3 § 2, 9°).","evidenceIds":["e3","e4"]},{"text":"An adapted asbestos inventory (aangepaste asbestinventaris) is the one drawn up for a public, technical accessible construction with a risk building year, or for an accessible construction with a risk building year of a sensitive character, meaning one used for military, penitentiary or nuclear purposes (art. 3 § 2, 1°/6 and 9°/1).","evidenceIds":["e5","e6"]}],"timing":[{"text":"Up to and including 23 December 2026 a construction was accessible if it had at least a roof carried by construction elements and a person could normally stand or walk in it, and the access duty named only the asbestos inventory. The new definition and the adapted inventory apply from 24 December 2026.","evidenceIds":["e7","e8","e9","e10","e11","e12"]}],"quantities":[{"text":"Minimum height of an accessible construction: 1.75 m (from 24 December 2026).","evidenceIds":["e4"]}],"limitations":["Split in LR5 from the compound record lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc, which bundled duties of two actors (the inventory expert and the owner) with different triggers; this record states the owner's access duty with the reasonable-and-proportionate limit. The original keeps its text and history.","Sources: the Materials Decree of 23 December 2011 in the archived Codex Vlaanderen version valid on 24 December 2026 (flemish-materials-decree-2011-codex-2026-12-24, SHA-256 7a434fcc…), compared with the earlier archived consolidation (flemish-materials-decree-2011, SHA-256 5775fd24…) and with the amending decree of 13 November 2026 (flemish-materials-decree-amendment-2026-11-13).","The amending decree has no transitional clause, and its commencement article (art. 28) covers only arts. 15 and 16, whose date the Flemish Government still has to set. The date 24 December 2026 is the one Codex Vlaanderen gives for the other articles; it fits the ordinary rule of the tenth day after publication (Belgian Official Gazette of 14 December 2026), which was not itself checked in the archive.","Whether the government has set further rules on access was not verified. A construction company is concerned as owner of its own buildings.","LR7 improvement 2026-12-24: the record stated the definition of an accessible construction that ended on 23 December 2026 and left the new one unverified because the texts were not archived. It now states the definition from 24 December 2026 (roof, roof frame and/or ceiling on at least one support, 1.75 m high) and the adapted asbestos inventory, with evidence. The earlier wording stands in the timing.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a2a114e3-a0bc-4a78-bc64-ae9740ef35fc","evidenceIds":["e1"],"note":"Atomic successor: owner's duty to give safe access for a complete inventory (art. 33/10 § 3, fourth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-12-24","evidenceIds":["e9","e10","e11","e12","e13"],"note":"Start of the wording stated here, as Codex Vlaanderen dates the amended article and the amending article. Art. 28 of the amending decree defers only its arts. 15 and 16. The access duty with the earlier definition applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-materials-decree-2011-codex-2026-12-24 p-e3c11ea7212b8b8961bf9a76 (context by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69)

```text
§ 2. De asbestinventaris bevat minstens:
1° de identificatie van de toegankelijke constructie met risicobouwjaar;
2° een opsomming van de aangetroffen asbesthoudende en asbestverdachte materialen;
3° een aanduiding van de geïnventariseerde asbesthoudende materialen waarvoor conform artikel 33/5 of 33/6 een verwijderingsplicht geldt;
4° een risico-evaluatie van de asbesthoudende materialen;
5° een advies over het veilig verwijderen en het veilig beheer van de asbesthoudende materialen, met in het bijzonder over de urgente maatregelen ter remediëring van de vastgestelde acute blootstellingsrisico's, als dat nodig is.
De aangepaste asbestinventaris bevat minstens:
1° de identificatie van de toegankelijke constructie met risicobouwjaar;
2° een opsomming van de aangetroffen asbesthoudende en asbestverdachte materialen;
3° een aanduiding van de geïnventariseerde asbesthoudende materialen waarvoor conform artikel 33/5 of 33/6 een verwijderingsplicht geldt;
4° een risico-evaluatie van de asbesthoudende materialen.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-dc9968e1f6c4cfd544b475b3 (cited by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 3. Een asbestinventaris of aangepaste asbestinventaris wordt opgemaakt door een asbestdeskundige inventarisatie als vermeld in artikel 33/16, conform een inspectieprotocol asbestinventarisatie.
Als de eigenaar op de hoogte is of behoort te zijn over de aanwezigheid van asbesthoudende materialen, meldt de eigenaar dat aan de asbestdeskundige inventarisatie bij de opmaak van de asbestinventaris of aangepaste asbestinventaris. De eigenaar bezorgt de asbestdeskundige inventarisatie een verklaring op eer niet op de hoogte te zijn of behoort te zijn van ingesloten of bedekte asbesthoudende materialen die niet gemeld werden. De eigenaar bezorgt aan de asbestdeskundige inventarisatie de beschikbare informatie en documenten die de asbestdeskundige opvraagt voor het uitvoeren van een asbestinventaris of een aangepaste asbestinventaris.
De Vlaamse Regering bepaalt hoe het inspectieprotocol asbestinventarisatie wordt vastgesteld. De Vlaamse Regering kan de verdere inhoud van het inspectieprotocol asbestinventarisatie bepalen. Het inspectieprotocol asbestinventarisatie kan de modaliteiten voor volgende elementen bepalen:
1° de opdrachtovereenkomst;
2° het verstrekken van documenten en informatie aan de asbestdeskundige inventarisatie door de eigenaar;
3° de afbakening van het te inventariseren inspectiegebied;
4° de constructies en materialen die bijkomend deel moeten uitmaken van de asbestinventaris en aangepaste asbestinventaris;
5° de constructies of materialen die uitgesloten zijn van de asbestinventaris en aangepaste asbestinventaris;
6° het opmaken en wijzigen van een asbestinventaris en aangepaste asbestinventaris voor een gebouw, gebouweenheid, wooneenheid, gemene delen en gemeenschappelijk gebruikte delen;
7° de eventuele onderzoeksbeperkingen;
8° het uitvoeren van het aanvullend onderzoek;
9° de beoordeling van bewijsdocumenten;
10° het uitvoeren van de monstername;
11° de analyse van de monsters door een laboratorium en het rapport van de analyse;
12° het opladen van documenten en het invoeren van gegevens in de databank asbestinventarisatie;
13° de regels omtrent de risico-evaluatie;
14° het formuleren van adviezen over het veilige beheer en over de verwijderingsmethode van asbesthoudende materialen;
15° het inkorten van de geldigheidsduur van het asbestinventarisattest, het aangepast asbestinventarisattest, het asbestinventarisattest gemene delen en het asbestinventarisattest gemeenschappelijk gebruikte delen;
16° de verdere inhoud van het asbestinventarisattest, het aangepast asbestinventarisattest, het asbestinventarisattest gemene delen en het asbestinventarisattest gemeenschappelijk gebruikte delen;
17° de aflevering en raadpleging van het asbestinventarisattest, het aangepast asbestinventarisattest, het asbestinventarisattest gemene delen en het asbestinventarisattest gemeenschappelijk gebruikte delen via de databank asbestinventarisatie.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-d2d1d5fdab6c3f678c631456 (cited by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
De eigenaar van een toegankelijke constructie met risicobouwjaar stelt zijn eigendom open en toegankelijk opdat de asbestdeskundige inventarisatie veilig een volledige asbestinventaris of aangepaste asbestinventaris kan opmaken. Dit recht van toegang moet uitgeoefend worden op een redelijke en proportionele wijze. De Vlaamse Regering kan hiervoor nadere regels bepalen.
De Vlaamse Regering kan bepalen onder welke voorwaarden een interne preventieadviseur of interne milieucoördinator die de werkgever heeft aangesteld, de taken van de asbestdeskundige inventarisatie, vermeld in artikel 33/16, kan vervullen om een asbestinventaris of aangepaste asbestinventaris op te maken voor de toegankelijke constructie met risicobouwjaar waar de werkgever werknemers tewerkstelt.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-a1a71df55357a89925d1e520 (context by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-ada25ef4-a08f-494c-80dc-be2e32dcc419, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
22° /1 niet-gevaarlijke afvalstof: een afvalstof die geen gevaarlijke afvalstof is;
23° nuttige toepassing : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
24° preventie : maatregelen die worden genomen voordat een stof of voorwerp afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van voorwerpen of de verlenging van de levensduur van voorwerpen;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid;
c) het gehalte aan schadelijke stoffen in materialen;
25° recyclage : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dat omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
25° /1 regeling voor uitgebreide producentenverantwoordelijkheid: een reeks maatregelen die de Vlaamse Regering conform artikel 21 vaststelt om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase in de levenscyclus van een product;
25° /2 stedelijk afval: gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakkingen, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, grofvuil, met inbegrip van matrassen en meubels, en gemengd afval en gescheiden ingezameld afval uit andere bronnen dan de voormelde bronnen als de aard en samenstelling van dat afval vergelijkbaar zijn met de aard en samenstelling van afval van huishoudens. Stedelijk afval omvat geen afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval;
25°/3 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;
26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
27° voorbereiding voor hergebruik : elke nuttige toepassing die bestaat uit het controleren, schoonmaken of repareren, waarbij voorwerpen of componenten van voorwerpen die afvalstoffen zijn geworden, worden klaargemaakt zodat ze kunnen worden hergebruikt zonder dat verdere voorbehandeling nodig is.
De definitie, vermeld in het eerste lid, 25° /2, doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer aan publieke of private actoren.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-e8e9d8cd4901610bc8cb7e80 (cited by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 2. Voor de toepassing van afdeling 6 van hoofdstuk 3 wordt verstaan onder:
1° asbest: de vezelachtige silicaten actinoliet, amosiet, anthofylliet, chrysotiel, crocidoliet en tremoliet;
1° /1 asbestveilig: een toestand waarin bij normaal gebruik van de constructie geen blootstellingsrisico's kunnen ontstaan voor mens en milieu doordat:
a) men zich heeft ontdaan van:
1) alle eenvoudig bereikbare hechtgebonden asbesthoudende materialen met niet-laag risico;
2) alle eenvoudig bereikbare niet-hechtgebonden asbesthoudende materialen, met uitzondering van asbesthoudend pleisterwerk met een laag risico;
3) alle dak- en gevelbekledingen, dakgoten, schouwhoeden, ventilatiekappen, rookgas- en hemelwaterafvoerkanalen bestaande uit asbestcement als ze zich aan de buitenzijde bevinden;
4) alle eenvoudig bereikbare asbesthoudende materialen die een afvalstof zijn, met uitzondering van uitgegraven of onuitgegraven steenslag, bodemen puinlagen;
5) alle eenvoudig bereikbare asbesthoudende materialen, met uitzondering van asbesthoudend pleisterwerk, die werden ingesloten of bedekt als risicobeheersmaatregel als vermeld in artikel 33/1, § 2;
b) de resterende asbesthoudende materialen veilig worden beheerd;
1°/3 asbestinventarisattest: attest afgeleverd door de OVAM voor een toegankelijke constructie met risicobouwjaar na het uitvoeren van de asbestinventaris, vermeld in artikel 33/10;
1°/4 asbestinventarisattest gemene delen: afzonderlijk asbestinventarisattest voor de gemene delen bij mede-eigendom van een toegankelijke constructie met risicobouwjaar;
1°/5 asbestinventarisattest gemeenschappelijk gebruikte delen: afzonderlijk asbestinventarisattest bij splitsing van het attest van een toegankelijke constructie met risicobouwjaar die toebehoort aan één eigenaar voor de delen, die gemeenschappelijk gebruikt worden door verschillende gebruikers in de constructie;
1°/6 aangepast asbestinventarisattest: attest afgeleverd door OVAM na de opmaak van een aangepaste asbestinventaris als vermeld in artikel 33/10 voor een openbare, technisch toegankelijke constructie met risicobouwjaar of voor een toegankelijke constructie met risicobouwjaar met gevoelig karakter;
2° constructie met risicobouwjaar: de constructie met inbegrip van al wat onroerend is geworden door bestemming of incorporatie, met bouwjaar 2000 of ouder, met uitsluiting van de openbare ondergrondse infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie. Een constructie is een gebouw, een bouwwerk, een vaste inrichting, een verharding met uitzondering van steenslag, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
3° eenvoudig bereikbare asbesthoudende materialen: de asbesthoudende materialen die waar te nemen en weg te nemen zijn zonder de bouwkundige integriteit van een constructie aan te tasten en bij een industriële installatie binnen de normale beheers- en onderhoudscycli of een vergelijkbare stilstand. Asbesthoudende materialen die bedekt zijn door een ander materiaal, met uitzondering van een laag verf, coating, behang, kunststof of textiel, zijn niet eenvoudig bereikbaar, tenzij het bedekkend materiaal kan worden weggenomen zonder het bedekkend materiaal te beschadigen;
4° eigenaar: de volle of blote eigenaar. Wanneer het eigendomsrecht in onverdeeldheid is, wordt elk van de onverdeelde houders van dat recht hoofdelijk en ondeelbaar beschouwd als eigenaar;
4° /1 gebouweenheid: een in functioneel opzicht zelfstandige eenheid binnen een gebouw;
4°/2 geldig asbestinventarisattest: het laatste door OVAM afgeleverde asbestinventarisattest, waarvan de geldigheidsduur niet verstreken is;
5° hechtgebonden asbesthoudende materialen: asbesthoudende materialen waarin de asbestvezels in oorsprong sterk gebonden zijn door een bindmiddel dat hoofdzakelijk bestaat uit cement, bitumen, mastiek, kunststof of lijm;
```

### flemish-materials-decree-2011-codex-2026-12-24 p-fa87a2e3a8a254c5de7f7920 (cited by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
5° /1 laag risico: als op basis van de aard, de staat en het voorkomen van de asbesthoudende materialen het weinig waarschijnlijk is dat asbestvezels kunnen vrijkomen;
6° niet-hechtgebonden asbesthoudende materialen: alle asbesthoudende materialen die niet hechtgebonden zijn;
7° openbare, technische toegankelijke constructie met risicobouwjaar: een toegankelijke constructie met risicobouwjaar die van openbaar nut is met hoofdzakelijk technische functie vervat onder kunstwerken en lijninfrastructuur en hun aanhorigheden;
8° overdracht: het onder levenden overdragen van een eigendomsrecht, het onder levenden vestigen of overdragen van een recht van vruchtgebruik, een erfpacht, een opstalrecht of een zakelijk recht van gebruik. Een onteigening en een erfenis worden niet beschouwd als een overdracht;
8° /1 risicobeheersmaatregel: een tijdelijke maatregel die erop gericht is om voor een asbesthoudend materiaal een laag risico te verkrijgen in afwachting van het wegnemen van het asbesthoudende materiaal;
9° toegankelijke constructie met risicobouwjaar: elke constructie met risicobouwjaar die mensen kunnen binnentreden. Een constructie kan worden binnengetreden als deze minstens:
a) bestaat uit een dak en/of dakgebinte en/of plafond, waarbij het volstaat om minstens een enkel steunelement te hebben om dit dak en/of dakgebinte en/of plafond te kunnen dragen;
b) 1,75 meter hoog is;
9°/1 toegankelijke constructie met risicobouwjaar met gevoelig karakter: een toegankelijke constructie met risicobouwjaar die gebruikt wordt voor militaire, penitentiaire of nucleaire doeleinden;
10° publieke constructie met risicobouwjaar: elke constructie met risicobouwjaar die een publieke organisatie huisvest die aan een groot aantal personen overheidsdiensten verstrekken. Een publieke organisatie is een overheid, een parastatale, of een organisatie die publieke diensten aanbiedt die door een overheid worden verzorgd, uitbesteed of gesubsidieerd;
10° /1 veilig beheer: voor laag risico asbesthoudende materialen maatregelen nemen zodat ze deze status behouden en voor niet eenvoudig bereikbare materialen en voor asbesthoudende materialen met niet-laag risico alle maatregelen nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken;
11° wooneenheid: een gebouweenheid die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-66293ad051be322e8d717cbd (context by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
Artikel 4. ( 11/04/2021 - ... )
```

### flemish-materials-decree-2011 p-d8e8a95dbbba338147d70b70 (context by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 2. De asbestinventaris bevat minstens:
1° de identificatie van de toegankelijke constructie met risicobouwjaar;
2° een opsomming van de aangetroffen asbesthoudende en asbestverdachte materialen;
3° een aanduiding van de geïnventariseerde asbesthoudende materialen waarvoor conform artikel 33/5 of 33/6 een verwijderingsplicht geldt;
4° een risico-evaluatie van de asbesthoudende materialen;
5° een advies over urgente maatregelen ter remediëring van de vastgestelde acute blootstellingsrisico's, als dat nodig is.
```

### flemish-materials-decree-2011 p-03d61f300d5f95510b8f16e5 (cited by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 3. Een asbestinventaris wordt opgemaakt door een asbestdeskundige inventarisatie als vermeld in artikel 33/16, conform een inspectieprotocol asbestinventarisatie.
Als de eigenaar op de hoogte is of behoort te zijn over de aanwezigheid van ingesloten of bedekte asbesthoudende materialen, meldt de eigenaar dat aan de asbestdeskundige inventarisatie bij de opmaak van de asbestinventaris. De eigenaar bezorgt de asbestdeskundige inventarisatie een verklaring op eer niet op de hoogte te zijn of behoort te zijn van ingesloten of bedekte asbesthoudende materialen die niet gemeld werden.
De Vlaamse Regering bepaalt hoe het inspectieprotocol asbestinventarisatie wordt vastgesteld. De Vlaamse Regering kan de verdere inhoud van het inspectieprotocol asbestinventarisatie bepalen. Het inspectieprotocol asbestinventarisatie kan bepalen welke constructies met risicobouwjaar bijkomend deel moeten uitmaken van de asbestinventaris, kan bepaalde constructies met risicobouwjaar of bepaalde materialen uitsluiten van de asbestinventaris en kan de modaliteiten bepalen voor het opmaken van een asbestinventaris per gebouw, gebouweenheid, wooneenheid, gemene delen en gemeenschappelijk gebruikte delen, kan regels vaststellen over de risico-evaluatie en het veilig beheer van asbesthoudende materialen en de modaliteiten voor het bezorgen van informatie over ingesloten of bedekte asbesthoudende materialen aan de asbestdeskundige inventarisatie.
De eigenaar van een toegankelijke constructie met risicobouwjaar stelt zijn eigendom open en toegankelijk opdat de asbestdeskundige inventarisatie veilig een volledige asbestinventaris kan opmaken. Dit recht van toegang moet uitgeoefend worden op een redelijke en proportionele wijze. De Vlaamse Regering kan hiervoor nadere regels bepalen.
De Vlaamse Regering kan bepalen onder welke voorwaarden een interne preventieadviseur of interne milieucoördinator die de werkgever heeft aangesteld, de taken van de asbestdeskundige inventarisatie, vermeld in artikel 33/16, kan vervullen om een asbestinventaris op te maken voor de toegankelijke constructie met risicobouwjaar waar de werkgever werknemers tewerkstelt.
```

### flemish-materials-decree-2011 p-d8bfaa42af3d6895e8bd790d (context by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 4. De asbestdeskundige inventarisatie, vermeld in artikel 33/16, geeft de asbestinventaris in een databank asbestinventarisatie in. De asbestdeskundige inventarisatie kan conform de bepalingen van de regelgeving over de bescherming en verwerking van persoonsgegevens hierbij de volgende categorieën van persoonsgegevens verwerken: persoonlijke contactgegevens, woningkenmerken en rijksregisternummer/identificatienummer van de sociale zekerheid. De asbestdeskundige inventarisatie bewaart de persoonlijke contactgegevens en het rijksregisternummer/identificatienummer van de sociale zekerheid uiterlijk tot een geldig asbestinventarisatieattest is afgeleverd conform artikel 33/11.
De databank, vermeld in het eerste lid, wordt beheerd door de OVAM. De OVAM kan in de databank, naast de gegevens, vermeld in paragraaf 2 en in artikel 33/14, § 3, tweede lid, ook conform de bepalingen van de regelgeving over de bescherming en verwerking van persoonsgegevens de volgende categorieën van persoonsgegevens verwerken: persoonlijke contactgegevens, woningkenmerken en rijksregisternummer/identificatienummer van de sociale zekerheid.
Alle persoonsgegevens die de OVAM verkrijgt en verwerkt in het kader van de toepassing van deze afdeling, mogen uitsluitend worden aangewend voor de verwezenlijking van de bepalingen van deze onderafdeling en artikel 12 en de organisatie van het toezicht op en de handhaving van het asbestafbouwbeleid, vermeld in deze onderafdeling en artikel 12.
De persoonlijke contactgegevens en het rijksregisternummer/identificatienummer van de sociale zekerheid die in de databank zijn opgenomen, worden maximaal bewaard tot een overdracht plaatsvindt, overeenkomstig artikel 33/14, § 3.
De OVAM geldt als verwerkingsverantwoordelijke, zoals vermeld in artikel 4, 7°, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.
De Vlaamse Regering bepaalt welke persoonsgegevens onder de categorieën, vermeld in het eerste en het tweede lid, worden opgenomen in de databank. De Vlaamse Regering bepaalt welke actoren toegang krijgen tot de databank alsook de omvang en de modaliteiten van hun toegangsrechten. De categorie van de betrokken personen zijn de eigenaars van de constructies met risicobouwjaar.
De Vlaamse Regering kan nadere regels vaststellen omtrent het beheer en de verwerking van de gegevens en de persoonsgegevens die in de databank worden opgenomen.
```

### flemish-materials-decree-amendment-2026-11-13 p-97fd0e65a3da69b933708dee (context by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
2° binnen een termijn van één maand na de datum van afgifte, vermeld op het asbestinventarisattest, het aangepast asbestinventarisattest, het asbestinventarisattest gemene delen of het asbestinventarisattest gemeenschappelijk gebruikte delen als dat attest uitgereikt werd tijdens een lopende huurperiode.
Met behoud van de toepassing van artikel 33/14 overhandigt de eigenaar van een toegankelijke constructie met risicobouwjaar vanaf 1 januari 2030 aan de huurder een asbestinventarisattest en, als dat van toepassing is, een asbestinventarisattest gemeenschappelijk gebruikte delen voor het afsluiten van een huurovereenkomst voor een woning bestemd als hoofdverblijfplaats voor de huurder.
Met behoud van de toepassing van artikel 33/14 overhandigt elke eigenaar van een toegankelijke constructie met risicobouwjaar het beschikbare asbest-inventarisattest, het aangepast asbestinventarisattest en, als dat van toepassing is, het asbestinventarisattest gemene delen of het asbestinventarisattest gemeenschappelijk gebruikte delen aan een houder van een gebruiksrecht van de toegankelijke constructie met risicobouwjaar binnen een termijn van één maand na afgifte, vermeld op het asbestinventarisattest, het aangepast asbestinventarisattest, het asbestinventarisattest gemene delen of het asbestinventarisattest gemeenschappelijk gebruikte delen.
De Vlaamse Regering kan de verplichting tot het overhandigen van het asbestinventarisattest, het aangepast asbestinventarisattest en, als dat van toepassing is, een asbestinventarisattest gemene delen of een asbestinventa-risattest gemeenschappelijk gebruikte delen, vermeld in het eerste tot en met het derde lid, verder uitwerken.”.
```

### flemish-materials-decree-amendment-2026-11-13 p-0f83104748e77a4ed4e04758 (cited by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
Artikel 18. ( 24/12/2026 - ... )
In artikel 33/10 van hetzelfde decreet, ingevoegd door het decreet van 29 maart 2019 en gewijzigd bij de decreten van 26 februari 2021, 20 mei 2022 en 17 mei 2024, worden de volgende wijzigingen aangebracht:
1° aan paragraaf 1 worden drie leden toegevoegd, die luiden als volgt:
“Een aangepast asbestinventarisattest wordt verkregen nadat een aangepaste asbestinventaris is opgemaakt.
De eigenaar van de constructie met risicobouwjaar geeft in een opdrachtovereenkomst opdracht aan een asbestdeskundige inventarisatie om een asbestinventaris of aangepaste asbestinventaris op te stellen. De Vlaamse Regering kan de verdere inhoud van die opdrachtovereenkomst bepalen.
De eigenaar kan aanvullend onderzoek laten uitvoeren door de asbestdeskundige inventarisatie bij de opmaak van een asbestinventaris of een aangepaste asbestinventaris. De eigenaar geeft daarvoor de opdracht via de opdrachtovereenkomst.”;
2° in paragraaf 2 worden de volgende wijzigingen aangebracht:
a) in punt 5° wordt tussen het woord “over” en het woord “urgente” de zinsnede “het veilig verwijderen en het veilig beheer van de asbesthoudende materialen, met in het bijzonder over de” ingevoegd;
b) er wordt een tweede lid toegevoegd, dat luidt als volgt:
“De aangepaste asbestinventaris bevat minstens:
1° de identificatie van de toegankelijke constructie met risicobouwjaar;
2° een opsomming van de aangetroffen asbesthoudende en asbestverdachte materialen;
3° een aanduiding van de geïnventariseerde asbesthoudende materialen waarvoor conform artikel 33/5 of 33/6 een verwijderingsplicht geldt;
4° een risico-evaluatie van de asbesthoudende materialen.”;
3° in paragraaf 3, eerste lid, worden tussen het woord “asbestinventaris” en het woord “wordt” de woorden “of aangepaste asbestinventaris” ingevoegd;
4° in paragraaf 3, tweede lid, worden de volgende wijzigingen aangebracht:
a) in de eerste zin worden de woorden “ingesloten of bedekte” opgeheven;
b) in de eerste zin worden na het woord “asbestinventaris” de woorden “of aangepaste asbestinventaris” toegevoegd;
c) er wordt een zin toegevoegd, die luidt als volgt:
“De eigenaar bezorgt aan de asbestdeskundige inventarisatie de beschikbare informatie en documenten die de asbestdeskundige opvraagt voor het uitvoeren van een asbestinventaris of een aangepaste asbestinventaris.”;
```

### flemish-materials-decree-amendment-2026-11-13 p-1eb2f0f50b5a16dd797118bd (cited by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
5° paragraaf 3, derde lid, wordt vervangen door wat volgt:
“De Vlaamse Regering bepaalt hoe het inspectieprotocol asbestinventarisatie wordt vastgesteld. De Vlaamse Regering kan de verdere inhoud van het inspectieprotocol asbestinventarisatie bepalen. Het inspectieprotocol asbestinventarisatie kan de modaliteiten voor volgende elementen bepalen:
1° de opdrachtovereenkomst;
2° het verstrekken van documenten en informatie aan de asbestdeskundige inventarisatie door de eigenaar;
3° de afbakening van het te inventariseren inspectiegebied;
4° de constructies en materialen die bijkomend deel moeten uitmaken van de asbestinventaris en aangepaste asbestinventaris;
5° de constructies of materialen die uitgesloten zijn van de asbestinventaris en aangepaste asbestinventaris;
6° het opmaken en wijzigen van een asbestinventaris en aangepaste asbestinventaris voor een gebouw, gebouweenheid, wooneenheid, gemene delen en gemeenschappelijk gebruikte delen;
7° de eventuele onderzoeksbeperkingen;
8° het uitvoeren van het aanvullend onderzoek;
9° de beoordeling van bewijsdocumenten;
10° het uitvoeren van de monstername;
11° de analyse van de monsters door een laboratorium en het rapport van de analyse;
12° het opladen van documenten en het invoeren van gegevens in de databank asbestinventarisatie;
13° de regels omtrent de risico-evaluatie;
14° het formuleren van adviezen over het veilige beheer en over de verwijderingsmethode van asbesthoudende materialen;
15° het inkorten van de geldigheidsduur van het asbestinventarisattest, het aangepast asbestinventarisattest, het asbestinventarisattest gemene delen en het asbestinventarisattest gemeenschappelijk gebruikte delen;
16° de verdere inhoud van het asbestinventarisattest, het aangepast asbestinventarisattest, het asbestinventarisattest gemene delen en het asbestinventarisattest gemeenschappelijk gebruikte delen;
17° de aflevering en raadpleging van het asbestinventarisattest, het aan-gepast asbestinventarisattest, het asbestinventarisattest gemene delen en het asbestinventarisattest gemeenschappelijk gebruikte delen via de databank asbestinventarisatie.”;
6° in paragraaf 3, vierde lid, worden tussen het woord “asbestinventaris” en de woorden “kan opmaken” de woorden “of aangepaste asbestinventaris” ingevoegd;
```

### flemish-materials-decree-amendment-2026-11-13 p-07b4c9de2ad11bddeacdbc07 (context by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-ada25ef4-a08f-494c-80dc-be2e32dcc419, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
Artikel 28. ( 24/12/2026 - ... )
```

### flemish-materials-decree-amendment-2026-11-13 p-2b8dbfcdf144d20b70c6bd34 (cited by lk-507c593a-bcc8-4ceb-a9f0-cf53aa254fe8, lk-ada25ef4-a08f-494c-80dc-be2e32dcc419, lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
Artikel 15 en artikel 16 treden in werking op een door de Vlaamse Regering te bepalen datum.
Vlaamse Codex, officiële website van de Vlaamse Overheid - https://codex.vlaanderen.be
Geconsolideerde versie die geldt op 24/12/2026
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1408.<W 1993-01-14/34, art. 6, 011; Inwerkingtreding : 1993-03-02>
§ 1. Behalve op zaken, niet vatbaar voor beslag verklaard door bijzondere wetten, mag ook geen beslag worden gelegd :
1° op het nodige bed en beddegoed van de beslagene en van zijn gezin, de kleren en het linnengoed volstrekt noodzakelijk voor hun persoonlijk gebruik alsmede de meubelen nodig om deze op te bergen, [1 een wasmachine, een strijkijzer en een strijkplank]1 voor het onderhoud van het linnen, de toestellen die noodzakelijk zijn voor de verwarming van de gezinswoning, de tafel en de stoelen die voor de familie een gemeenschappelijke maaltijd mogelijk maken, alsook het vaatwerk en het huishoudgerei dat volstrekt noodzakelijk is voor het gezin, een meubel om het vaatwerk en het huishoudgerei op te bergen, een toestel om warme maaltijden te bereiden, een toestel om voedingsmiddelen te bewaren, één verlichtingstoestel per bewoonde kamer, de voorwerpen die noodzakelijk zijn voor de mindervalide gezinsleden, de voorwerpen die bestemd zijn om te worden gebruikt door de kinderen ten laste die onder hetzelfde dak wonen, de gezelschapsdieren, de voorwerpen en produkten die noodzakelijk zijn voor de lichaamsverzorging en voor het onderhoud van de vertrekken, het gereedschap dat nodig is voor het onderhoud van de tuin, een en ander met uitsluiting van de luxemeubelen en luxeartikelen;
2° [1 op de boeken en overige voorwerpen nodig voor de voortzetting van studies of voor de beroepsopleiding van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen; in zoverre het om toestellen en benodigdheden voor toegang tot het internet gaat, geldt de onbeslagbaarheid niet voor de betaling van de prijs van die goederen;]1
3° [1 op de goederen die de beslagene, zijn echtgenoot of wettelijk samenwonende volstrekt nodig heeft voor zijn beroep, daarin begrepen de toestellen en de benodigdheden voor toegang tot het internet, tot een totale waarde van 2500 euro, geraamd op het tijdstip van het beslag en naar keuze van de beslagene, behalve voor de betaling van de prijs van die goederen;]1
4° op de voorwerpen die dienen voor de uitoefening van de eredienst;
5° op de levensmiddelen en brandstof die de beslagene en zijn gezin voor een maand nodig hebben;
6° [1 een computer met internetverbinding en een printer in zoverre er geen enkele computer en/of printer geviseerd wordt door de bepalingen onder 2° of 3°, behalve voor de betaling van de prijs van die goederen;]1
[1 7° op de mobiele telefoon van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen, tot een waarde van 500 euro per telefoon, geraamd op het tijdstip van het beslag, behalve voor de betaling van de prijs van die goederen, en, indien voormeld bedrag wordt overschreden, wordt er in ieder geval ten minste één mobiele telefoon van inbeslagname vrijgesteld.]1
§ 2. De in § 1 bedoelde voorwerpen blijven voor beslag vatbaar indien zij zich op een andere plaats bevinden dan daar waar de beslagene gewoonlijk woont of werkt.
§ 3. De moeilijkheden inzake de toepassing van dit artikel worden beslecht door de beslagrechter op grond van het proces-verbaal van beslaglegging, waarin de opmerkingen van de beslagene, op straffe van verval aan de gerechtsdeurwaarder mee te delen, hetzij op het tijdstip van het beslag, hetzij binnen [1 vijftien]1 dagen na de betekening van de eerste akte van beslag, worden aangetekend.
Bij de neerlegging ter griffie van een afschrift van het proces-verbaal van beslaglegging door de gerechtsdeurwaarder of door de meest gerede partij, binnen [1 vijfentwintig]1 dagen na de overhandiging van het afschrift van dat proces-verbaal of, indien daartoe grond bestaat, van de betekening van het beslag aan de schuldenaar, bepaalt de beslagrechter dag en uur van het onderzoek en de regeling van de moeilijkheden, de schuldeiser en de schuldenaar vooraf gehoord of opgeroepen. De griffier roept de partijen op en verwittigt de instrumenterende gerechtsdeurwaarder.
De procedure kan niet worden voortgezet indien de in het vorige lid bedoelde neerlegging van het afschrift van het proces-verbaal niet heeft plaatsgehad.
De vordering schorst de [1 verdere procedure over de betwiste goederen]1, doch de goederen blijven onder beslag totdat uitspraak is gedaan.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen; zijn beschikking is niet vatbaar voor verzet of hoger beroep; de rechtspleging kan onmiddellijk worden hervat.
----------
(1)<W 2023-04-07/45, art. 3, 132; Inwerkingtreding : 25-06-2023>
```

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt overgedragen of in beslag genomen worden, voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand.
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan twee vijfde in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van die bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een in Ministerraad overlegd koninklijk besluit] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 2°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004 wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Voor 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die voor 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
[1 § 1ter . De maaltijdcheques bedoeld in artikel 19bis van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders zijn niet vatbaar voor beslag of overdracht indien zij beantwoorden aan de voorwaarden van artikel 19bis , § § 2 en 3, van hetzelfde koninklijk besluit.
Deze maaltijdcheques vallen niet onder de samenvoeging waarin artikel 1411 voorziet, noch behoren zij tot de uitzonderingen bepaald in artikel 1412.]1
§ 2. Elk jaar [2 en onverminderd de toepassing van paragraaf 3]2 past de Koning de in § 1 en § 1bis bepaalde bedragen aan, rekening houdend met [2 de afgevlakte gezondheidsindex]2 van de maand november van elk jaar.
Voor de bedragen vermeld in de eerste drie leden van § 1 en § 1bis is het aanvangsindexcijfer dat van de maand [2 november 2022]2. Voor het bedrag vermeld in het vierde lid van § 1 en § 1bis is het aanvangsindexcijfer [2 dat van de maand november 2022]2.
Elke verhoging of verlaging van het indexcijfer brengt een verhoging of verlaging van de bedragen met zich mee, overeenkomstig de volgende formule : het nieuwe bedrag is gelijk aan het basisbedrag, vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer. Het resultaat wordt afgerond tot [3 op de hogere euro]3.
Het aldus aangepaste laatste bedrag mag evenwel nooit lager zijn dan het bedrag bepaald bij [2 artikel 14, § 1, eerste lid, van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, dat van kracht zal zijn op 1 januari van het jaar volgend op de aanpassing, afgerond tot [3 op de hogere euro]3]2.
[2 Voor 31]2 december van elk jaar, worden de nieuwe bedragen bekendgemaakt in het Belgisch Staatsblad. Zij worden van kracht vanaf 1 januari van het jaar volgend op hun aanpassing.
[2 § 2bis. De Koning verricht de in paragraaf 2 bedoelde aanpassing eveneens indien de stijging of daling van het indexcijfer in de loop van het jaar meer dan 5 % bedraagt ten opzichte van de laatste aanpassing.
De nieuwe bedragen worden bekendgemaakt binnen de maand die volgt op de verhoging of verlaging. Ze treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad.]2
§ 3. De Koning kan bovendien de in § 1 en § 1bis bepaalde bedragen [2 bij een besluit vastgesteld na overleg in de Ministerraad]2 aanpassen, rekening houdend met de economische toestand.
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
[2 De nieuwe bedragen treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad. Ze treden uit werking op de door de Koning bepaalde datum of, bij gebreke daarvan, op 31 december van het jaar van hun inwerkingtreding en uiterlijk één jaar na hun inwerkingtreding.
Tijdens de laatste maand waarin zij van kracht zijn, verricht de Koning de in paragraaf 2 of in deze paragraaf bedoelde aanpassing. Indien de aanpassing geschiedt op basis van paragraaf 2, houdt hij rekening met het indexcijfer van de maand die aan de aanpassing voorafgaat. De nieuwe bedragen treden in werking op de eerste dag van de maand die volgt op hun aanpassing.]2
(NOTA 1 : Aanpassing der bedragen.
Voor de aanpassingen van de bedragen 27 000 F, 29 000 F en 35 000 F vóór 01-01-2001, zie gearchiveerde versie 035. Het bedrag 32.000 F werd niet vóór 01-01-2001 aangepast ; zie B.S. 20-10-2000, p. 35374.
De bedragen 27.000 F, 29.000 F, 32.000 F, 35.000 F en 2.000 F worden respetievelijk
vanaf 01-01-2001 : 33.400 F = 827,96 EUR, 35.800 F = 887,46 EUR, 39.500 F = 979,18 EUR, 43.200 F = 1070,90 EUR en 2.100 F = 52,06 EUR; KB 2000-12-06/32, art. 1-3; Inwerkingtreding : 01-01-2001; VARIA 2000-12-16/31, art. M.
Andere aanpassingen van bedragen vermeld in artikel 1409 :
<2001-12-07/31, art. 1 tot 3; Inwerkingtreding : 01-01-2002>
<2002-12-10/33, art. 1 tot 3; Inwerkingtreding : 01-01-2003>
<2003-12-04/30, art. 1 tot 3; Inwerkingtreding : 01-01-2004>
<2004-12-09/30, art. 1 tot 3; Inwerkingtreding : 01-01-2005>
<2005-12-07/32, art. 1 tot 3; Inwerkingtreding : 01-01-2006>
<2006-12-05/31, art. 1 tot 3; Inwerkingtreding : 01-01-2007>
<KB 2007-12-11/30, art. 1 tot 3; Inwerkingtreding : 01-01-2008>
<KB 2008-12-08/30, art. 1 tot 3, Inwerkingtreding : 01-01-2009>
<KB 2009-12-03/14, art. 1 tot 3, 067; Inwerkingtreding : 01-01-2010>
<KB 2010-12-08/02, art. 1 et 2; Inwerkingtreding : 01-01-2011>
<KB 2011-12-12/07, art. 1, 2 en 3, 073; Inwerkingtreding : 01-01-2012>
<KB 2012-12-13/01, art. 1, 2 en 3, 075; Inwerkingtreding : 01-01-2013>
<KB 2013-12-15/28, art. 1 en 2, 078; Inwerkingtreding : 01-01-2014> )
```

### judicial-code-part-5-seizure-1967 p-f0e12d2f86d0b78adbeaa24c (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
<KB 2015-12-14/03, art. 1 en 2, 092; Inwerkingtreding : 01-01-2016>
<KB 2016-12-11/02, art. 1, 2 en 3, 098; Inwerkingtreding : 01-01-2017>
<KB 2017-12-17/14, art. 1-3, 101; Inwerkingtreding : 01-01-2018>
<KB 2018-12-16/06, art. 1-3, 111; Inwerkingtreding : 01-01-2019>
<KB 2019-12-09/04, art. 1-3, 121; Inwerkingtreding : 01-01-2020>
<W 2020-12-20/02, art. 6, 124; Inwerkingtreding : 24-12-2020; Opheffing : 31-03-2021>
<KB 2021-12-17/06, art. 1-3, 127; Inwerkingtreding : 03-01-2022>
<KB 2023-12-12/05, art. 1, 136; Inwerkingtreding : 28-12-2023>
<KB 2024-12-05/09, art. 1, 140; Inwerkingtreding : 23-12-2024>
<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>
----------
(1)<W 2009-05-06/03, art. 12, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2023-12-19/05, art. 57, 134; Inwerkingtreding : 06-01-2024>
(3)<W 2026-02-08/04, art. 55, 147; Inwerkingtreding : 26-02-2026>
```

### judicial-code-part-5-seizure-1967 p-5bdce872b04d149bcd8d86ba (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409bis. <ingevoegd bij W 1993-01-14/34, art. 8, Inwerkingtreding : 1993-03-02> De schuldenaar die niet beschikt over inkomsten als bedoeld in artikel 1409, kan voor hem en zijn gezin de noodzakelijke inkomsten behouden welke berekend worden overeenkomstig de artikelen 1409 (, § 1,) en 1411. <W 2000-03-24/50, art. 3, 034; Inwerkingtreding : 14-05-2000>
Iedere aanspraak van de schuldenaar, steunend op het eerste lid, wordt aan de beslagrechter voorgelegd overeenkomstig artikel 1408, § 3. Deze kan de duur beperken tijdens welke deze inkomsten van de schuldenaar niet voor beslag vatbaar zijn.
```

### judicial-code-part-5-seizure-1967 p-fc12d8b5553c0fedae2f55b9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409ter.<W 2006-07-20/39, art. 16, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29> § 1. De beslagen schuldenaar die aanspraak kan maken op een verhoging van zijn inkomsten die niet vatbaar zijn voor beslag met toepassing van artikel 1409, § 1, vierde lid, of 1409, § 1bis, vierde lid, doet hiervan aangifte, afgegeven tegen ontvangstbewijs respectievelijk aan de derde-beslagene en, in afschrift, aan de beslaglegger of verzonden aan dezen bij aangetekende brief, door middel van een formulier waarvan het model bepaald is door de minister van Justitie.
Per procedure is evenwel één enkele verklaring van kind ten laste vereist, ongeacht het aantal erbij betrokken schuldeisers in elk stadium ervan.
§ 2. De verklaring zal rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door de derde-beslagene voor zover deze beschikt over een termijn van tien werkdagen vóór de gewone datum van de betaling, de hoedanigheid van kind ten laste wordt vastgesteld overeenkomstig het formulier en één van de bewijsmiddelen bedoeld in artikel 1409quater en de beslagen schuldenaar op erewoord verklaart dat het kind niet beschikt over inkomsten waarvan het bedrag hoger is dan door de Koning bepaald of dat zijn inkomsten het voorwerp zijn geweest van een gemeenschappelijke belastingsaangifte.
§ 3. Iedere betwisting wordt door de beslaglegger of de beslagen schuldenaar aan de beslagrechter voorgelegd door een eenvoudige schriftelijke verklaring neergelegd ter griffie of aan de griffie verzonden. De beslaglegger en de beslagen schuldenaar worden bij gerechtsbrief opgeroepen voor de voor de rechter vastgestelde zitting.
De derde-beslagene wordt, bij gerechtsbrief, in kennis gesteld van het tussengeschil en is verplicht om, vanaf de volgende vervaldag van de betaling, het bedrag van de toegepaste vermeerdering die aanleiding geeft tot betwisting in zijn handen onbeschikbaar te maken.
Onverminderd een overeenkomst tussen de beslagen schuldenaar en de beslaglegger loopt het gevolg van de onbeschikbaarheid verder tot de kennisgeving van de beschikking over de betwisting.
De rechter doet uitspraak bij voorrang boven alle andere zaken. De beschikking is niet vatbaar voor verzet of hoger beroep. Zij wordt onmiddellijk bij gerechtsbrief ter kennis gebracht van de beslaglegger, van de beslagen schuldenaar en van de derde-beslagene.
Indien de vermeerdering niet werd toegepast door de derde-beslagene, zal de beschikking die de hoedanigheid van kind ten laste erkent rechtskracht hebben vanaf de maand volgend op de ontvangst ervan door deze voor zover hij beschikt over een termijn van tien werkdagen vóor de gewone datum van de betaling.
Indien de vermeerdering werd toegepast door de derde-beslagene en in overeenstemming met het tweede lid in zijn handen onbeschikbaar werd gemaakt, wordt het bedrag van de onbeschikbaar geworden vermeerdering al naargelang het geval gestort aan de beslagen schuldenaar of aan de beslaglegger.
In geval van een invorderingsprocedure waarbij vanaf de aanvang of in de loop van de procedure meerdere schuldeisers betrokken zijn, wordt de beschikking geacht ten aanzien van alle schuldeisers op tegenspraak te zijn gewezen.
§ 4. In geval van veranderende omstandigheden wordt de vermeerdering voor kind ten laste aangepast overeenkomstig de paragrafen 2 en 3.
Indien de beslagen schuldenaar onrechtmatig en ten onrechte de vermeerdering geniet, worden de bedragen die daarmee overeenstemmen, op grond van een beschikking gewezen overeenkomstig paragraaf 3, zonder enige beperking gereïntegreerd in het voor beslag vatbare bedrag, onverminderd de toepassing van enige andere invorderingsmaatregel.
```

### judicial-code-part-5-seizure-1967 p-75a003f886069aa348ad198f (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409quater.<Ingevoegd bij KB 2004-12-27/41, art. 2; Inwerkingtreding : 30-01-2007> Onverminderd andere mogelijks in te roepen bewijsmiddelen wordt de hoedanigheid van kind ten laste aangetoond ten genoege van recht op een of meer van de volgende wijzen :
een verklaring afgeleverd door een verzekeringsinstelling in het kader van de ziektekostenverzekering, waarin bepaald wordt dat het kind ten laste is van de titularis van de beslagen of overgedragen inkomsten, in de zin van de wetgeving inzake de ziektekostenverzekering;
het attest van gezinssamenstelling die de verblijfplaats van het kind vaststelt op de woonplaats van de genieter van de beslagen of overgedragen inkomsten;
de gerechtelijke beslissing of de overeenkomst die de gedeelde materiële bewaring vastelt, alsook een verklaring op erewoord dat de gerechtelijke beslissing of de overeenkomst wordt nagekomen;
de rekeninguittreksels die een geregelde storting aantonen van een bijdrage in het onderhoud voor een bedrag hoger dan de gevraagde verhoging van het niet voor beslag vatbare bedrag.
```

### judicial-code-part-5-seizure-1967 p-e2edd4ec1cadc34ff80fff5b (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
----------
(1)<W 2013-06-28/04, art. 36, 077; Inwerkingtreding : 01-08-2013>
(2)<W 2014-05-05/01, art. 18, 082; Inwerkingtreding : 01-01-2015>
(3)<W 2014-04-25/77, art. 78, 084; Inwerkingtreding : 16-06-2014>
(4)<W 2016-03-18/03, art. 90, 094; Inwerkingtreding : 01-04-2016>
(5)<KB 2018-05-15/05, art. 3,2°, 105; Inwerkingtreding : 01-01-2018>
(6)<KB 2018-09-06/13, art. 2, 109; Inwerkingtreding : 01-01-2017>
(7)<ORD 2018-12-21/35, art. 31, 112; Inwerkingtreding : 01-01-2019>
(8)<KB 22 2020-06-04/12, art. 28, 122; Inwerkingtreding : 11-03-2020>
(9)<W 2019-05-07/07, art. 9, 118; Inwerkingtreding : 01-04-2019>
(10)<W 2018-12-21/09, art. 135, 113; Inwerkingtreding : 01-01-2017>
(11)<W 2019-03-01/39, art. 11, 115; Inwerkingtreding : 21-04-2019>
(12)<W 2022-12-26/01, art. 208, 129; Inwerkingtreding : 01-01-2023>
(13)<W 2022-12-26/05, art. 13, 131; Inwerkingtreding : 09-01-2023>
(14)<ORD 2024-04-04/24, art. 200, 141; Inwerkingtreding : 01-01-2025>
(15)<ORD 2024-05-16/69, art. 192, 144; Inwerkingtreding : 01-01-2026>
```

### judicial-code-part-5-seizure-1967 p-5c2fb5b5be282664ca75eeae (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411. Komen iemand tegelijk de bedragen toe bedoeld ((in de artikel 1409 en 1409bis)) en pensioenen, gelden, uitkeringen, vergoedingen, (renten of rentebijslagen) als bedoeld in artikel 1410, § 1, dan worden die bedragen samengevoegd tot bepaling van het voor overdracht of beslag vatbare gedeelte (zoals bedoeld in artikel 1409, § 1). <W 12-05-1971, art. 10> <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02> <W 2000-03-24/50, art. 5, 034; Inwerkingtreding : 14-05-2000>
Voor de bepaling van dat gedeelte komen genoemde bedragen eerst in aanmerking na aftrek van de afhoudingen krachtens de wettelijke bepalingen inzake belastingen en maatschappelijke zekerheid, en krachtens particuliere en collectieve overeenkomsten betreffende aanvullende voordelen van maatschappelijke zekerheid.
```

### judicial-code-part-5-seizure-1967 p-a91bc3fc6b273bd6d843e301 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411bis.<Ingevoegd bij W 2005-12-27/31, art. 4; Inwerkingtreding : 01-01-2007> § 1. De beperkingen en uitsluitingen waarin de artikelen 1409, 1409bis en 1410 voorzien, zijn eveneens van toepassing op de in die artikelen bedoelde bedragen indien ze worden gecrediteerd op een zichtrekening, geopend bij een kredietinstelling als bedoeld in artikel 1 van de wet van 22 maart 1993 op het statuut van en het toezicht op de kredietinstellingen.
§ 2. De schuldenaar mag met alle wettelijke middelen bewijzen dat overeenkomstig de artikelen 1409, 1409bis en 1410 niet voor beslag of overdracht vatbare bedragen gecrediteerd werden op een zichtrekening die het voorwerp uitmaakt van beslag of overdracht.
Bedragen die de werkgever van de schuldenaar stort op een zichtrekening van de schuldenaar worden vermoed, tot anders bewezen is, gedeeltelijk onvatbaar te zijn voor beslag of overdracht overeenkomstig artikel 1409, § 1. Dit vermoeden geldt alleen bij de verhoudingen tussen de schuldenaar en zijn schuldeisers.
§ 3. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, de nadere regels die het mogelijk maken een bijzondere code bij de in de artikelen 1409, 1409bis en 1410 bedoelde bedragen te vermelden op het ogenblik waarop deze bedragen ingeschreven worden op de creditzijde van de zichtrekening. Deze bijzondere code wordt vermeld op het uittreksel van de zichtrekening.
Deze laatste verplichting geldt niet voor inschrijvingen op de creditzijde van de zichtrekening ten gevolge van een storting in contanten, behalve in de door de Koning bepaalde gevallen en volgens de door Hem vastgelegde nadere regels.
§ 4. De opdrachtgever van de betaling op een zichtrekening van een bedrag als bedoeld in de artikelen 1409 en 1410, §§ 1, 2° tot 8°, en 2, deelt de in § 3 bedoelde code mee aan zijn financiële instelling, die hem op haar beurt meedeelt aan de kredietinstelling waarbij die zichtrekening aangehouden wordt.
§ 5. De opdrachtgever van een betaling bedoeld in § 4, die verzuimt een bijzondere code toe te kennen of die verzuimt deze mee te delen aan zijn financiële instelling waarvan sprake in § 4, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
Het vorige lid is niet van toepassing op de opdrachtgevers van de bedragen als bedoeld bij de artikelen 1409bis en 1410, § 1, 1°.
De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, wordt gestraft met [1 een straf van niveau 1, waarbij in afwijking van de artikelen 36 en 38 van het Strafwetboek de geldboete ten hoogste 40.000 euro bedraagt]1.
[1 ...]1
§ 6. De opdrachtgever van een betaling die frauduleus een bijzondere code toekent aan andere bedragen dan die bedoeld in de artikelen 1409, 1409bis of 1410, en die daartoe voor de beslagrechter wordt opgeroepen, kan geheel of ten dele schuldenaar worden verklaard van de oorzaken en de kosten van het beslag of de overdracht, onverminderd schadevergoeding ten aanzien van de partij, indien daartoe grond bestaat.
----------
(1)<W 2026-03-30/01, art. 80, 148; Inwerkingtreding : 01-09-2026>
```

### judicial-code-part-5-seizure-1967 p-ea95c8ff476fccebdfd841c2 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1409quinquies.(Opgeheven) <W 2006-07-20/39, art. 17, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
```

### judicial-code-part-5-seizure-1967 p-6f2e0a27b7c1424efe1e5e1f (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1410.§ 1. Artikel 1409 (, § 1bis, § 2 en § 3,) vindt bovendien toepassing op: <W 2000-03-24/50, art. 4, 034; Inwerkingtreding : 14-05-2000>
1° (de al dan niet provisionele uitkeringen tot onderhoud, door de rechter toegewezen, alsmede de uitkeringen die na echtscheiding aan de niet schuldige echtgenoot worden toegekend; <W 09-07-1975, art. 3>
2° de (pensioenen, aanpassingsuitkeringen, [2 overgangsuitkeringen,]2 renten, rentebijslagen) of als pensioen geldende voordelen betaald krachtens een wet, een statuut of een overeenkomst; <W 12-05-1971, art. 9,1°>
(2°bis. het vakantiegeld en de aanvullende toeslag bij het vakantiegeld betaald krachtens de wetgeving betreffende het rust- en overlevingspensioen voor werknemers;) <W 2004-07-09/30, art. 300, 046; Inwerkingtreding : 25-07-2004>
3° de werkloosheidsuitkeringen en de uitkeringen betaald door fondsen voor bestaanszekerheid;
4° de uitkeringen wegens arbeidsongeschiktheid en de invaliditeitsuitkeringen betaald krachtens de wetgeving op de ziekte- en invaliditeitsverzekering of de wet van 16 juni 1960 die onder meer de maatschappelijke prestaties waarborgt ten gunste van de gewezen werknemers van Belgisch-Congo en Ruanda-Urundi en de wetgeving betreffende de overzeese sociale zekerheid;
5° de (uitkeringen, renten en toelagen) betaald krachtens de wetgeving op de vergoeding van schade uit arbeidsongevallen of beroepsziekten, of de genoemde wet van 16 juni 1960 of verzekeringsovereenkomsten aangegaan bij toepassing van de wetgeving op de overzeese sociale zekerheid, met uitzondering van het gedeelte van de uitkering bedoeld in § 2, 4°, van dit artikel; <W 12-05-1971, art.9,2°>
6° (...) <W 2005-12-27/31, art. 3, 054; Inwerkingtreding : 09-01-2006>
7° de militievergoedingen bedoeld bij de wet van 9 juli 1951;
(8° de uitkering toegekend bij onderbreking van de beroepsloopbaan.) <W 1993-01-14/34, art. 9, 1°, 011; Inwerkingtreding : 1993-03-02>
§ 2. (De volgende schuldvorderingen zijn niet vatbaar voor overdracht of beslag ten laste van de rechthebbende :) <W 1999-03-18/36, art. 3, 030; Inwerkingtreding : 08-06-1999>
1° (de gezinsbijslagen, met inbegrip van deze betaald krachtens de wetgeving betreffende de soldijtrekkende militairen;) <W 12-05-1971, art.9,3°>
2° de wezenpensioenen of -renten betaald krachtens een wet, een statuut of een overeenkomst;
3° (de tegemoetkomingen aan minder-validen;) <W 27-06-1969, art. 31, §1>
4° het gedeelte van de vergoedingen uitgekeerd krachtens de wetgeving op de vergoeding van schade uit arbeidsongevallen die 100 pct. overschrijdt en toegekend wordt aan zwaar verminkten wier toestand de hulp van een andere persoon volstrekt en (normaal vergt, evenals de bedragen toegekend voor de behoefte aan andermans hulp krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen, gecoördineerd op 14 juli 1994); <W 1999-12-24/36, art. 95, 033; Inwerkingtreding : 10-01-2000>
5° (de bedragen uit te keren :
1. aan de rechthebbende van geneeskundige verstrekkingen als tegemoetkoming ten laste van de verzekering voor geneeskundige verzorging en uitkeringen of krachtens de wet van 16 juni 1960 of de wetgeving betreffende de overzeese sociale zekerheid;
2. als kosten voor geneeskundige, heelkundige, farmaceutische en verplegingszorgen of als kosten voor prothesen en orthopedische toestellen aan een door een arbeidsongeval of een beroepsziekte getroffen persoon krachtens de wetgeving betreffende de arbeidsongevallen of de beroepsziekten.) <W 1999-03-18/36, art. 3, 030; Inwerkingtreding : 08-06-1999>
(6° de bedragen uitgekeerd als gewaarborgd inkomen voor bejaarden of als inkomensgarantie voor ouderen.) <W 2001-03-22/31, art. 3, 038; Inwerkingtreding : 01-06-2001>
7° (de bedragen uitgekeerd als bestaansminimum;) <W 07-08-1974, art. 21, §2>
```

### judicial-code-part-5-seizure-1967 p-af160afe01ed83fa1bec00df (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4; excerpt; retrieve the complete passage with source.passages)

```text
(8° de bedragen uitgekeerd als maatschappelijke dienstverlening door de openbare centra voor maatschappelijk welzijn.) <W 1993-01-14/34, art. 10, 011; Inwerkingtreding : 1993-03-02>
9° [11 de financiële uitkering voorzien in hoofdstuk 3 van titel 9 van de programmawet van 26 december 2022]11;
(10° de al dan niet provisionele vergoedingen voor prothesen, medische hulpmiddelen en implantaten.) <W 2003-04-22/42, art. 2, 042; Inwerkingtreding : 29-05-2003>
(11° de bedragen bepaald in artikel 120 van de programmawet (I) van 27 december 2006 uitgekeerd als tussenkomst van het Schadeloosstellingsfonds voor asbestslachtoffers;) <W 2006-12-27/30, art. 130, 060; Inwerkingtreding : 01-04-2007>
[8 12° de kostenvergoedingen bedoeld in artikel 10 van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers;]8
[10 13° de bedragen bepaald in de artikelen 15 en 16 van het koninklijk besluit nr. 22 van 4 juni 2020 tot oprichting van een Schadeloosstellingfonds voor de vrijwilligers COVID-19-slachtoffers uitgekeerd als tussenkomst van het Schadeloosstellingfonds voor de vrijwilligers COVID-19-slachtoffers;]10
[12 14° de terugbetalingen van medische zorg en de herstelpensioenen bedoeld in de wet van 18 juli 2017 betreffende de oprichting van het statuut van nationale solidariteit, de toekenning van een herstelpensioen en de terugbetaling van medische zorg ingevolge daden van terrorisme.]12
[8 De begunstigde van de in de bepaling onder 12° bedoelde kostenvergoedingen kan afstand doen van de onvatbaarheid voor beslag en van de onoverdraagbaarheid van de kostenvergoedingen.]8
§ 3. In afwijking van § 1, kan twee derde van het pensioen en van de sociale uitkeringen der personen in een ziekenhuis opgenomen op kosten van de commissies van openbare onderstand en van het speciaal onderstandsfonds, aan die instellingen worden overgedragen.
(De Koning kan de in het eerste lid bepaalde verhouding wijzigen.) <W 12-05-1971, art. 9, 5°>
§ 4. (In afwijking van de bepalingen van de §§ 1 en 2, kunnen de prestaties die ten onrechte uitgekeerd zijn uit de middelen van [9 de Rijksdienst voor Sociale Zekerheid, het Federaal agentschap voor beroepsrisico's, of van openbare of particuliere instellingen belast met de toepassing van de wetgeving betreffende het sociaal statuut van de zelfstandigen, hetzij uit de middelen die ingeschreven zijn in de begroting van de Federale Overheidsdienst Sociale Zekerheid of uit die ingeschreven in de begroting van de pensioenen met het oog op de toekenning van het gewaarborgd inkomen voor bejaarden, hetzij uit middelen dienstig voor de toekenning van het bestaansminimum of een gelijkaardige uitkering ingeschreven in de begroting van de Programmatorische federale Overheidsdienst Maatschappelijke Integratie, Armoedebestrijding en Sociale Economie ]9 of uit die ingeschreven in de begroting van de pensioenen met het oog op de toekenning van het gewaarborgd inkomen voor bejaarden, hetzij uit middelen dienstig voor de toekenning van het bestaansminimum of een gelijkaardige uitkering ingeschreven in de begroting van het ministerie van Sociale Zaken en uit die ingeschreven in de begrotingen van de openbare centra voor maatschappelijk welzijn, [3 hetzij uit de financiële middelen die aan de gemeenschappen en de gemeenschappelijke gemeenschapscommissie ter beschikking staan voor de betaling van de gezinsbijslag vanaf 1 januari 2015]3 ambtshalve teruggevorderd worden ten belope van 10 % van iedere latere prestatie die aan de debiteur van het onverschuldigde bedrag of aan zijn rechthebbenden wordt uitgekeerd. [1 Hetzelfde geldt voor de intresten op die prestaties ingeval de onterechte betaling frauduleus werd uitgekeerd.]1
Voor het bepalen van deze 10 % wordt het bedrag van die prestatie desgevallend verhoogd met de overeenkomstige prestatie die krachtens één of meerdere buitenlandse regelingen wordt genoten.
Wanneer de in het eerste, derde en vierde lid, bedoelde terugvordering, niet meer kan worden uitgevoerd door de instelling of door de uitbetalingsdienst bij gebrek aan nog te betalen prestaties, kan die terugvordering op haar verzoek ambtshalve worden uitgevoerd door een instelling of dienst die één der prestaties bedoeld in § 1, 2°, 3°, 4°, 5° en 8° verschuldigd is, ten belope van 10 % van dat bedrag.
Werd de betaling ten onrechte bedrieglijk verkregen, dan kan de ambtshalve terugvordering [1 van de onverschuldigd betaalde prestaties en intresten op die bedragen]1 slaan op het geheel van de latere prestaties van éénzelfde aard of die door dezelfde instelling of dienst worden uitgekeerd.
Werden de gezinsbijslagen ten onrechte verkregen ingevolge een nalatigheid of een verzuim van de rechthebbende of van de bijslagtrekkende, dan kan de terugvordering slaan op het geheel van de gezinsbijslag die later verschuldigd is aan dezelfde bijslagtrekkende.
Indien de debiteur of zijn rechthebbenden het bewijs leveren dat het inkomen, zoals berekend volgens de principes vastgelegd in de wet van 7 augustus 1974 tot instelling van het recht op een bestaansminimum, lager ligt of komt te liggen ingevolge de ambtshalve terugvordering dan het bedrag van het bestaansminimum naargelang de onderscheiden categorieën vastgelegd in dezelfde wet, wordt de terugvordering naargelang het geval geschorst of beperkt.
Ter verificatie van de voorgelegde stukken beschikken de instellingen over de bevoegdheid om een onderzoek naar de bestaansmiddelen te voeren.
Alle federale overheidsdiensten, alle instellingen die belast zijn met de toepassing van een wetgeving betreffende de sociale zekerheid, de arbeidsongevallen en de beroepsziekten, de openbare centra voor maatschappelijk welzijn, alsook de gerechtigden, hun lasthebbers, hun erfgenamen of rechtverkrijgenden zijn verplicht aan de instellingen en uitbetalingsdiensten, op eenvoudig verzoek, alle dienstige stukken voor te leggen.
De instelling of dienst die een voordeel uitbetaalt, voorzien in §§ 1 en 2, en met terugwerkende kracht verkregen, kan van de vervallen en nog niet uitb
[... 719 more characters]
```

### judicial-code-part-5-seizure-1967 p-cc78ab7e40943ef9b729fcf5 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1411quater. <Ingevoegd bij W 2005-12-27/31, art. 6; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag op een zichtrekening, deelt de kredietinstelling in de in artikel 1452 bedoelde verklaring een lijst mee van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die aan de datum van het beslag voorafgaat.
In geval van overdracht van een bedrag dat op een zichtrekening gecrediteerd is, deelt de kredietinstelling bij ter post aangetekende brief aan de gerechtsdeurwaarder, de overnemer of de schuldeiser, binnen vijftien dagen vanaf de ontvangst van de kennisgeving de overdracht, het saldo op de zichtrekening mee evenals een lijst van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die de datum van de overdracht voorafgaat alsook de datum waarop die bedragen voorzien van een code gecrediteerd werden.
§ 2.
1. Indien het beslag of de overdracht werd betekend door een gerechtsdeurwaarder maakt deze de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt de gerechtsdeurwaarder deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
2. Indien het beslag of de overdracht niet werd betekend door een gerechtsdeurwaarder, maakt de overnemer of de schuldeiser de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
3. Op straffe van nietigheid van het beslag of van de overdracht wordt bij de ter post aangetekende brief met bericht van ontvangst aan de schuldenaar, een antwoordformulier gevoegd waarvan de Koning het model bepaalt.
4. Op straffe van verval deelt de schuldenaar, binnen acht dagen vanaf de aanbieding aan zijn woonplaats van de ter post aangetekende brief met bericht van ontvangst, zijn opmerkingen op het antwoordformulier mee aan de afzender bij ter post aangetekende brief met bericht van ontvangst.
5. Op straffe van verval legt de gerechtsdeurwaarder, de schuldeiser of de overnemer, binnen vijf dagen vanaf de aanbieding aan het op het antwoordformulier vermelde adres van de ter post aangetekende brief met bericht van ontvangst die de opmerkingen van de schuldenaar bevat, ter griffie van de beslagrechter een afschrift van de berekening en van het gestandaardiseerd antwoordformulier met de opmerkingen van de schuldenaar neer.
De beslagrechter bepaalt dag en uur van het onderzoek en de regeling van de moeilijkheden, na de schuldeiser of de overnemer en de schuldenaar te hebben gehoord of opgeroepen.
De griffier roept de partijen op en verwittigt, in voorkomend geval, de instrumenterende gerechtsdeurwaarder.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen.
Zijn beschikking is niet vatbaar voor verzet of hoger beroep.
```

### judicial-code-part-5-seizure-1967 p-c2d1848bb1cfd535734573e9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1412. <W 1987-03-31/52, art. 87, 004; Inwerkingtreding : 06-06-1987> (De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410, § 1, § 2, 1° tot 7°, §3 en § 4 voorzien, zijn niet van toepassing:) <W 1993-01-14/34, art. 11, 1°, 011; Inwerkingtreding : 1993-03-02>
1° wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203, 203bis, 205, 206, 207, 213, 223, 301, 303, (...) 336 of 364 van het Burgerlijk Wetboek, in artikel 1280, eerste lid, van dit Wetboek of in een overeenkomst, gesloten krachtens artikel 1288 (...) van dit Wetboek; <W 2007-04-27/00, art. 39, 1°, 062; Inwerkingtreding : 01-09-2007>
2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221, (301, § 11) van het Burgerlijk Wetboek of van artikel 1280, vijfde lid, van dit Wetboek; <W 2007-04-27/00, art. 39, 2°, 062; Inwerkingtreding : 01-09-2007>
(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.) <W 2006-07-18/38, art. 5, 057; Inwerkingtreding : 14-09-2006>
Wanneer de bedragen die aan de (onderhoudsplichtige)verschuldigd zijn hem geheel of gedeeltelijk niet mogen worden uitgekeerd om een van de redenen in het eerste lid bedoeld, zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald, krachtens de wetsbepalingen die in het eerste lid worden genoemd. <W 1993-01-14/34, art. 11, 2°, 011; Inwerkingtreding : 1993-03-02>
```

### judicial-code-part-5-seizure-1967 p-4edc04c3564b786595d07ebd (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 1412bis. <ingevoegd bij W 1994-06-30/32, art. 1, Inwerkingtreding : 21-01-1995> § 1. De goederen die toebehoren aan de Staat, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de instellingen van openbaar nut en, in het algemeen, aan alle publiekrechtelijke rechtspersonen, zijn niet vatbaar voor beslag.
§ 2. Onverminderd het bepaalde in artikel 8, tweede lid, van de wet van 21 maart 1991 betreffende de hervorming van sommige ecomomische overheidsbedrijven, zijn echter wel vatbaar voor beslag :
1° de goederen ten aanzien waarvan de in § 1 bedoelde publiekrechtelijke rechtspersonen verklaard hebben dat ze in beslag genomen kunnen worden. Deze verklaring moet uitgaan van de bevoegde organen. Ze moet worden neergelegd op de plaatsen die door artikel 42 zijn bepaald voor de betekening van de gerechtelijke akten.
De Koning bepaalt de wijze waarop deze neerlegging geschiedt;
2° bij gebreke van een dergelijke verklaring of wanneer de tegeldemaking van de erin opgenomen goederen niet volstaat tot voldoening van de schuldeiser, de goederen die voor deze rechtspersonen kennelijk niet nuttig zijn voor de uitoefening van hun taak of voor de continuïteit van de openbare dienst.
§ 3. De in § 1 bedoelde publiekrechtlijke rechtspersonen wier goederen overeenkomstig § 2, 2°, in beslag genomen worden, kunnen verzet doen. Ze kunnen aan de beslagleggende schuldeiser andere goederen ter beslagneming aanbieden. Het aanbod is bindend voor de beslagleggende schuldeiser indien het goed op het Belgisch grondgebied gelegen is en de tegeldemaking volstaat tot voldoening van de schuldeiser.
Indien de beslagleggende schuldeiser aanvoert dat niet is voldaan aan de in het vorige lid bedoelde voorwaarden inzake de vervanging van het in beslag genomen goed, wendt de meest gerede partij zich tot de rechter onder de in artikel 1395 gestelde voorwaarden.
§ 4. Verzet kan alleen worden gedaan bij exploot te betekenen aan de beslaglegger, samen met een dagvaarding om te verschijnen voor de beslagrechter. De eis schorst de tenuitvoerlegging en moet, op straffe van verval, worden ingesteld binnen een maand te rekenen van het beslagexploot betekend aan de schuldenaar.
Het vonnis kan niet bij voorraad ten uitvoer worden gelegd. Het is niet vatbaar voor verzet.
De termijn om hoger beroep in te stellen is een maand te rekenen van de betekening van het vonnis. De rechter in hoger beroep doet uitspraak met voorrang boven alle andere zaken. Tegen een bij verstek gewezen arrest kan geen verzet worden gedaan.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-dd747a73894ef8ca9094cbd9 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Tekst
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-3feac6f7500d37d111cf7ff5 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Artikel 1. De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2025:
1.81 x 133,07/123,47 = 87,297886 EUR
2.1.316 x 133,07/123,47 = 1.418, 321212 EUR
3.1.414 x 133,07/123,47 = 1.523, 940876 EUR
4.1.560 x 133,07/123,47 = 1.681, 292622 EUR
5.1.706 x 133,07/123,47 = 1.838, 644367 EUR
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-c2ed3987868894e8634e2c68 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 2. De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:
88 EUR, 1.419 EUR, 1.524 EUR, 1.682 EUR, 1.839 EUR.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-3645b60a4be4e93aa2f1beac (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 3. De minister bevoegd voor Justitie is belast met de uitvoering van dit besluit.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-cf088cdd027ef4c683a74bc9 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Parlementaire werkzaamheden
Nota{BR}(1) Overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek worden de nieuwe bedragen van kracht vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2026.
```

### attachable-wage-amounts-royal-decree-2025-12-03 p-428e50feede8e1189a5a54d2 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Handtekening
Gegeven te Brussel, 3 december 2025.
FILIP
Van Koningswege :
De Minister van Justitie
A. VERLINDEN
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-0dff0abc44776f6f7b75c740 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Federale Overheidsdienst Justitie
9 DECEMBER 2026. - Koninklijk besluit tot uitvoering van artikel 1409, § 2, van het Gerechtelijk Wetboek
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op artikel 1409, § 2, van het Gerechtelijk Wetboek, ingevoegd bij de wet van 14 januari 1993 en gewijzigd bij de wet van 19 december 2023 en van 8 februari 2026;
Gelet op de wetten op de Raad van State, gecoördineerd op 12 januari 1973, inzonderheid op artikel 3, § 1, vervangen bij de wet van 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Gelet op de dringende noodzakelijkheid;
Overwegende dat artikel 1409, § 2, van het Gerechtelijk Wetboek, ingevoegd bij de wet van 14 januari 1993 en gewijzigd bij de wet van 19 december 2023 en van 8 februari 2026, een formule voorschrijft voor de jaarlijkse aanpassing van de bedragen die niet voor beslag vatbaar zijn aan de afgevlakte gezondheidsindex;
Overwegende dat de formule de afgevlakte gezondheidsindex vermeldt van de maand november van het jaar waarin de aanpassing wordt verricht;
Overwegende dat de formule als aanvangsindex de afgevlakte gezondheidsindex van de maand november 2022 (basisjaar 2013=100) hanteert;
Overwegende de conversiecoëfficiënten gepubliceerd op 27 november 2026 door de Federale overheidsdienst Economie;
Overwegende dat artikel 1409, § 2, van het Gerechtelijk Wetboek voorschrijft dat de aangepaste bedragen die niet in beslag mogen worden genomen voor 31 december van elk jaar in het Belgisch Staatsblad worden bekendgemaakt;
Overwegende derhalve dat dit besluit zo spoedig mogelijk moet worden genomen en bekendgemaakt;
Overwegende de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie, inzonderheid op artikel 14, § 1;
Overwegende dat overeenkomstig artikel 1409, § 2, van het Gerechtelijk Wetboek de nieuwe bedragen van kracht worden vanaf 1 januari volgend op hun aanpassing, zijnde 1 januari 2027;
Op de voordracht van de Minister van Justitie,
Hebben Wij besloten en besluiten Wij :
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-71d6d8441780414e81ba8cf5 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Artikel 1. De bedragen die worden vermeld in artikel 1409, § 1, eerste tot vierde lid, en § 1bis, eerste tot vierde lid, van het Gerechtelijk Wetboek worden met de volgende formule aangepast, rekening houdend met de afgevlakte gezondheidsindex van de maand november 2026:
1. 81 x 138,62/123;47 = 90,938852 EUR
2. 1.316 x 138,62/123,47 = 1.477,475662 EUR
3. 1.414 x 138,62/123,47 = 1.587,500445 EUR
4. 1.560 x 138,62/123,47 = 1.751,414919 EUR
5. 1.706 x 136,62/123,47 = 1.915,329392 EUR
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-9bb49e9a79604ba3229b7452 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 2. De bedragen vermeld in artikel 1 worden afgerond op de hogere euro als volgt:
91 EUR, 1.478 EUR, 1.588 EUR, 1.752 EUR, 1.916 EUR.
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-475aca67bda4801a7cec0ac1 (cited by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Art. 3. De minister bevoegd voor Justitie is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 9 december 2026.
FILIP
Van Koningswege :
De Minister van Justitie,
A.VERLINDEN
Bericht over de indexering van de bedragen vermeld in artikel 1, vierde lid, van het koninklijk besluit van 27 december 2004 ter uitvoering van artikel 1409, § 1, vierde lid, en 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek inzake de beperking van de inbeslagneming wanneer er kinderen ten laste zijn
Overeenkomstig artikel 1, vijfde tot achtste lid, van het koninklijk besluit van 27 december 2004 ter uitvoering van artikel 1409, § 1, vierde lid, en 1409, § 1bis, vierde lid, van het Gerechtelijk Wetboek inzake de beperking van de inbeslagneming wanneer er kinderen ten laste zijn, vervangen bij het koninklijk besluit van 23 november 2006, worden de bedragen vermeld in artikel 1, vierde lid, van voormeld koninklijk besluit aangepast met de volgende formule, rekening houdend met de prijsindex die daartoe berekend en benoemd wordt van de maand oktober 2026;
Overwegende dat de formule als aanvangsindex de afgevlakte gezondheidsindex van de maand oktober 2006 (basisjaar 2004=100) hanteert;
Overwegende de conversiecoëfficiënten gepubliceerd door de Federale overheidsdienst Economie;
a) 2,610 x 166,55/104,32 = 4.166,943060 EUR
b) 3.770 x 166,55/104,32 = 6.018,917753 EUR
c) 4.780 x 166,55/104,32 = 7.631,412960 EUR
Deze bedragen worden afgerond op de hogere euro als volgt: 4.167 EUR, 6.019 EUR en 7.632 EUR.
Dit bericht heeft uitwerking met ingang van 1 december 2026. De nieuwe bedragen worden van kracht vanaf 1 januari 2027.
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-745798df6049aa96cd7e1ff1 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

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
Belgisch Staatsblad
Inhoudstafel van 17 december 2026
Numac : 2026009383
2026009383
```

### wage-seizure-amounts-royal-decree-2026-12-09 p-cf77055152ef42e822494be7 (context by lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2026/12/09/2026009383/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 17 december 2026
JUSTEL - Geconsolideerde wetgeving
```

### flemish-materials-decree-2011-codex-2026-12-24 p-3e9070303fc51dc23066bb62 (context by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
§ 3. De natuurlijke persoon of rechtspersoon die afvalstoffen beheert, is verplicht alle maatregelen te nemen die redelijkerwijs kunnen worden genomen om gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald risico voor water, lucht, bodem, fauna en flora, geluids- of geurhinder, schade aan natuur- en landschapsschoon te voorkomen of zoveel mogelijk te beperken.
De Vlaamse Regering kan die maatregelen nader omschrijven.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-d7afe44f5186c33167ec0904 (cited by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
§ 4. De natuurlijke persoon of rechtspersoon die asbesthoudende materialen beheert, is verplicht alle maatregelen te nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken.
De Vlaamse Regering kan de maatregelen, vermeld in het eerste lid, nader omschrijven.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-9c588bbeb733f5ed14c2ab82 (context by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
Artikel 13. ( 24/12/2026 - ... )
```

### flemish-materials-decree-2011-codex-2026-12-24 p-c74de1186a4a3f7f44868a3f (context by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
Artikel 3. ( 24/12/2026 - ... )
```

### flemish-materials-decree-2011-codex-2026-12-24 p-cbee5d0b470d7ad0c6786e94 (cited by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
§ 1. In dit decreet wordt verstaan onder :
1° afvalstof : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen. Worden niet als afvalstoffen beschouwd :
a) gasvormige effluenten die in de atmosfeer worden uitgestoten, en koolstofdioxide dat wordt afgevangen en getransporteerd met het oog op geologische opslag, en dat geologisch is opgeslagen overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond, dan wel op grond van artikel 37, tweede lid, van het decreet van 8 mei 2009 betreffende de diepe ondergrond buiten het toepassingsgebied van dit laatstgenoemde decreet valt;
b) dierlijke mest als vermeld in het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen;
c) afvalwater dat voldoet aan de geldende lozingsvoorwaarden zoals opgenomen in, hetzij de omgevingsvergunning van de producent van het afvalwater, hetzij in de van toepassing zijnde algemene of sectorale voorwaarden inzake lozing van dat afvalwater in oppervlaktewater, zoals vermeld in het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, en dat nuttig wordt gebruikt in een productieproces;
d) huishoudelijk en bedrijfsafvalwater dat overeenkomstig de bepalingen van het decreet van 24 januari 1984 inzake het grondwaterbeheer en van het decreet van 25 april 2014 betreffende de omgevingsvergunning indirect wordt geloosd in het grondwater;
e) onuitgegraven bodem, met inbegrip van duurzaam met de bodem verbonden gebouwen;
f) radioactieve afvalstoffen, voor zover ze niet als vrijgegeven afvalstoffen worden beschouwd als vermeld in het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
g) stoffen die bestemd zijn voor gebruik als voedermiddelen als vermeld in artikel 3, lid 2, g), van verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad van 13 juli 2009 betreffende het in de handel brengen en het gebruik van diervoeders, tot wijziging van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad en tot intrekking van Richtlijn 79/373/EEG van de Raad, Richtlijn 80/511/EEG van de Commissie, Richtlijnen 82/471/EEG, 83/228/EEG, 93/74/EEG, 93/113/EG en 96/25/EG van de Raad en Beschikking 2004/217/EG van de Commissie, en die geen dierlijke bijproducten bevatten of daaruit bestaan;
h) het gebruik van teruggewonnen water waarvoor een toelating voor gebruik werd afgeleverd of waarvoor een melding met aktename gebeurde overeenkomstig het besluit van de Vlaamse regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water;
i) ongezuiverd afvalwater, uitgezonderd afvalwater van afvalverwerkende activiteiten, dat met het oog op de zuivering en lozing ervan, vervoerd wordt tussen twee bedrijven die behoren tot dezelfde vennootschapsgroep;
j) het al dan niet verontreinigde water dat wordt geloosd in een oppervlaktewater of in de openbare waterzuiveringsstructuur. In deze context wordt de in-situbehandeling, met inbegrip van de ontwatering van het ter plaatse geproduceerde slib, die bedoeld is om dat water in overeenstemming te brengen met de milieuvoorwaarden die gelden voor de lozing, niet als een afvalstoffenverwerking aanzien;
k) bemalingswater zoals gedefinieerd in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne dat terug in de ondergrond gebracht of nuttig gebruikt wordt overeenkomstig de bepalingen van titel II van VLAREM;
2° afvalstoffenhandelaar : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
3° afvalstoffenmakelaar : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
5° afvalstoffenverwerking : nuttige toepassing of verwijdering, met inbegrip van voorbereidende handelingen die aan nuttige toepassing of verwijdering voorafgaan;
5° /1 asbesthoudende materialen:
a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;
b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;
```

### flemish-materials-decree-2011-codex-2026-12-24 p-4fa87de79017ab7112f3c488 (cited by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een auditief en/of visueel onderzoek mogelijk asbest bevatten;
6° bedrijfsafvalstoffen: afvalstoffen die geen huishoudelijke afvalstoffen zijn of de afvalstoffen die met bedrijfsafvalstoffen gelijkgesteld worden bij een besluit van de Vlaamse Regering;
7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen, met inbegrip van het houden van toezicht op die handelingen en het uitvoeren van de nazorg voor de stortplaatsen na sluiting, en met inbegrip van activiteiten van afvalstoffenhandelaars of -makelaars;
8° beste beschikbare technieken: beste beschikbare technieken als vermeld bij of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning;
9° bijzondere afvalstoffen : huishoudelijke, gevaarlijke, bedrijfsafvalstoffen of andere afvalstoffen die wegens hun aard, samenstelling, herkomst of verwerking een bijzondere regeling behoeven. De Vlaamse Regering kan bepalen welke afvalstoffen als bijzondere afvalstoffen worden beschouwd;
9° /1 bioafval: biologisch afbreekbaar tuin-en plantsoenafval, levensmiddelen-en keukenafval van huishoudens, kantoren, restaurants en andere voedingsdiensten, groothandels, kantines, cateringfaciliteiten en winkels, en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
10° de OVAM : de Openbare Vlaamse Afvalstoffenmaatschappij, vermeld in artikel 10.3.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11° gemengd stedelijk afval : huishoudelijk afval, alsmede bedrijfs-, industrieel en institutioneel afval dat qua aard en samenstelling te vergelijken is met huishoudelijk afval, behoudens de in bijlage van beschikking 2000/532/EG onder 20 01 genoemde fracties die afzonderlijk aan de bron worden ingezameld, en de onder 20 02 van die bijlage genoemde andere afvalstoffen;
12° gescheiden inzameling : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;
14° grondstofverklaring : een verklaring afgeleverd door de Vlaamse overheid waarin wordt gesteld dat een bepaald materiaal niet of niet meer als een afvalstof moet worden beschouwd, eventueel gekoppeld aan een aantal randvoorwaarden;
15° hergebruik : elke handeling waarbij voorwerpen of componenten van voorwerpen die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;
17° huishoudelijke afvalstoffen : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding en afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
18° inzameling : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om deze daarna te vervoeren naar een afvalverwerkingsinstallatie;
19° levenscyclusdenken : een benadering waarbij wordt gekeken naar de effecten die optreden tijdens de hele levenscyclus van een materiaal;
19° /1 levensmiddelenafval: alle levensmiddelen als vermeld in artikel 2 van verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden, die afvalstoffen zijn geworden;
20° lokale besturen : provincies, provinciebedrijven, gemeenten, gemeentebedrijven en intergemeentelijke samenwerkingsverbanden;
21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;
22° materiaalkringloop : het geheel van opeenvolgende handelingen in een levenscyclus of stofstroom, gaande van de ontginning of winning en teelt, over de verwerking, de productie, de distributie, de opslag of overslag, het transport, het gebruik en hergebruik, de afdanking, de verwijdering en het eventueel opnieuw inzetten waarbij een of meer materialen, bedoeld of onbedoeld, worden doorgegeven van de ene fase in de levenscyclus naar een andere;
```

### flemish-materials-decree-2011 p-ad1f9981b8ee2565b67030a9 (context by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
§ 1. In dit decreet wordt verstaan onder :
1° afvalstof : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen. Worden niet als afvalstoffen beschouwd :
a) gasvormige effluenten die in de atmosfeer worden uitgestoten, en koolstofdioxide dat wordt afgevangen en getransporteerd met het oog op geologische opslag, en dat geologisch is opgeslagen overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond, dan wel op grond van artikel 37, tweede lid, van het decreet van 8 mei 2009 betreffende de diepe ondergrond buiten het toepassingsgebied van dit laatstgenoemde decreet valt;
b) dierlijke mest als vermeld in het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen;
c) afvalwater dat voldoet aan de geldende lozingsvoorwaarden zoals opgenomen in, hetzij de omgevingsvergunning van de producent van het afvalwater, hetzij in de van toepassing zijnde algemene of sectorale voorwaarden inzake lozing van dat afvalwater in oppervlaktewater, zoals vermeld in het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, en dat nuttig wordt gebruikt in een productieproces;
d) huishoudelijk en bedrijfsafvalwater dat overeenkomstig de bepalingen van het decreet van 24 januari 1984 inzake het grondwaterbeheer en van het decreet van 25 april 2014 betreffende de omgevingsvergunning indirect wordt geloosd in het grondwater;
e) onuitgegraven bodem, met inbegrip van duurzaam met de bodem verbonden gebouwen;
f) radioactieve afvalstoffen, voor zover ze niet als vrijgegeven afvalstoffen worden beschouwd als vermeld in het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
g) stoffen die bestemd zijn voor gebruik als voedermiddelen als vermeld in artikel 3, lid 2, g), van verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad van 13 juli 2009 betreffende het in de handel brengen en het gebruik van diervoeders, tot wijziging van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad en tot intrekking van Richtlijn 79/373/EEG van de Raad, Richtlijn 80/511/EEG van de Commissie, Richtlijnen 82/471/EEG, 83/228/EEG, 93/74/EEG, 93/113/EG en 96/25/EG van de Raad en Beschikking 2004/217/EG van de Commissie, en die geen dierlijke bijproducten bevatten of daaruit bestaan;
h) het gebruik van teruggewonnen water waarvoor een toelating voor gebruik werd afgeleverd of waarvoor een melding met aktename gebeurde overeenkomstig het besluit van de Vlaamse regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water;
i) ongezuiverd afvalwater, uitgezonderd afvalwater van afvalverwerkende activiteiten, dat met het oog op de zuivering en lozing ervan, vervoerd wordt tussen twee bedrijven die behoren tot dezelfde vennootschapsgroep;
j) het al dan niet verontreinigde water dat wordt geloosd in een oppervlaktewater of in de openbare waterzuiveringsstructuur. In deze context wordt de in-situbehandeling, met inbegrip van de ontwatering van het ter plaatse geproduceerde slib, die bedoeld is om dat water in overeenstemming te brengen met de milieuvoorwaarden die gelden voor de lozing, niet als een afvalstoffenverwerking aanzien;
k) bemalingswater zoals gedefinieerd in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne dat terug in de ondergrond gebracht of nuttig gebruikt wordt overeenkomstig de bepalingen van titel II van VLAREM;
2° afvalstoffenhandelaar : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
3° afvalstoffenmakelaar : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
5° afvalstoffenverwerking : nuttige toepassing of verwijdering, met inbegrip van voorbereidende handelingen die aan nuttige toepassing of verwijdering voorafgaan;
5° /1 asbesthoudende materialen:
a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;
b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;
```

### flemish-materials-decree-2011 p-38fbca2c18b9de426f196c14 (cited by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;
6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen, met inbegrip van het houden van toezicht op die handelingen en het uitvoeren van de nazorg voor de stortplaatsen na sluiting, en met inbegrip van activiteiten van afvalstoffenhandelaars of -makelaars;
8° beste beschikbare technieken: beste beschikbare technieken als vermeld bij of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning;
9° bijzondere afvalstoffen : huishoudelijke, gevaarlijke, bedrijfsafvalstoffen of andere afvalstoffen die wegens hun aard, samenstelling, herkomst of verwerking een bijzondere regeling behoeven. De Vlaamse Regering kan bepalen welke afvalstoffen als bijzondere afvalstoffen worden beschouwd;
9° /1 bioafval: biologisch afbreekbaar tuin-en plantsoenafval, levensmiddelen-en keukenafval van huishoudens, kantoren, restaurants en andere voedingsdiensten, groothandels, kantines, cateringfaciliteiten en winkels, en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
10° de OVAM : de Openbare Vlaamse Afvalstoffenmaatschappij, vermeld in artikel 10.3.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11° gemengd stedelijk afval : huishoudelijk afval, alsmede bedrijfs-, industrieel en institutioneel afval dat qua aard en samenstelling te vergelijken is met huishoudelijk afval, behoudens de in bijlage van beschikking 2000/532/EG onder 20 01 genoemde fracties die afzonderlijk aan de bron worden ingezameld, en de onder 20 02 van die bijlage genoemde andere afvalstoffen;
12° gescheiden inzameling : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;
14° grondstofverklaring : een verklaring afgeleverd door de Vlaamse overheid waarin wordt gesteld dat een bepaald materiaal niet of niet meer als een afvalstof moet worden beschouwd, eventueel gekoppeld aan een aantal randvoorwaarden;
15° hergebruik : elke handeling waarbij voorwerpen of componenten van voorwerpen die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;
17° huishoudelijke afvalstoffen : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding en afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
18° inzameling : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om deze daarna te vervoeren naar een afvalverwerkingsinstallatie;
19° levenscyclusdenken : een benadering waarbij wordt gekeken naar de effecten die optreden tijdens de hele levenscyclus van een materiaal;
19° /1 levensmiddelenafval: alle levensmiddelen als vermeld in artikel 2 van verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden, die afvalstoffen zijn geworden;
20° lokale besturen : provincies, provinciebedrijven, gemeenten, gemeentebedrijven en intergemeentelijke samenwerkingsverbanden;
21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;
22° materiaalkringloop : het geheel van opeenvolgende handelingen in een levenscyclus of stofstroom, gaande van de ontginning of winning en teelt, over de verwerking, de productie, de distributie, de opslag of overslag, het transport, het gebruik en hergebruik, de afdanking, de verwijdering en het eventueel opnieuw inzetten waarbij een of meer materialen, bedoeld of onbedoeld, worden doorgegeven van de ene fase in de levenscyclus naar een andere;
```

### flemish-materials-decree-2011 p-32df2c1b2328b7b230b4999b (context by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419)

```text
22° /1 niet-gevaarlijke afvalstof: een afvalstof die geen gevaarlijke afvalstof is;
23° nuttige toepassing : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
24° preventie : maatregelen die worden genomen voordat een stof of voorwerp afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van voorwerpen of de verlenging van de levensduur van voorwerpen;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid;
c) het gehalte aan schadelijke stoffen in materialen;
25° recyclage : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dat omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
25° /1 regeling voor uitgebreide producentenverantwoordelijkheid: een reeks maatregelen die de Vlaamse Regering conform artikel 21 vaststelt om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase in de levenscyclus van een product;
25° /2 stedelijk afval: gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakkingen, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, grofvuil, met inbegrip van matrassen en meubels, en gemengd afval en gescheiden ingezameld afval uit andere bronnen dan de voormelde bronnen als de aard en samenstelling van dat afval vergelijkbaar zijn met de aard en samenstelling van afval van huishoudens. Stedelijk afval omvat geen afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval;
26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
27° voorbereiding voor hergebruik : elke nuttige toepassing die bestaat uit het controleren, schoonmaken of repareren, waarbij voorwerpen of componenten van voorwerpen die afvalstoffen zijn geworden, worden klaargemaakt zodat ze kunnen worden hergebruikt zonder dat verdere voorbehandeling nodig is.
De definitie, vermeld in het eerste lid, 25° /2, doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer aan publieke of private actoren.
```

### flemish-materials-decree-amendment-2026-11-13 p-cbbc3370aaec23fbbf68872b (context by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
Hoofdstuk 3. Wijzigingen van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen (24/12/2026 - ...)
```

### flemish-materials-decree-amendment-2026-11-13 p-f19688f55ac9ae3be07f92a3 (cited by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
Artikel 4. ( 24/12/2026 - ... )
In artikel 3 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, het laatst gewijzigd bij het decreet van 26 juni 2026, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1, eerste lid, 5°/2, worden de woorden “beoordeling met het blote oog” vervangen door de zinsnede “auditief en/of visueel onderzoek”;
2° in paragraaf 1, eerste lid, wordt punt 6° vervangen door wat volgt:
“6° bedrijfsafvalstoffen: afvalstoffen die geen huishoudelijke afvalstoffen zijn of de afvalstoffen die met bedrijfsafvalstoffen gelijkgesteld worden bij een besluit van de Vlaamse Regering;”;
3° in paragraaf 1, eerste lid, wordt een punt 25°/3 ingevoegd, dat luidt als volgt:
“25°/3 verordening (EU) 2024/1157: verordening (EU) 2024/1157 van het Europees Parlement en de Raad van 11 april 2024 betreffende de overbrenging van afvalstoffen, tot wijziging van de Verordeningen (EU) nr. 1257/2013 en (EU) 2020/1056 en tot intrekking van Verordening (EG) nr. 1013/2006;”;
4° in paragraaf 2, 1°/1, worden de volgende wijzigingen aangebracht:
a) de woorden “asbesthoudende wandpleister” worden telkens vervangen door de woorden “asbesthoudend pleisterwerk”;
b) in punt 3) wordt de zinsnede “dakgoten, rookgaskanalen en hemelwaterafvoerkanalen” vervangen door de zinsnede “dakgoten, schouwhoeden, ventilatiekappen, rookgas- en hemelwaterafvoerkanalen”;
5° in paragraaf 2 wordt een punt 1°/6 ingevoegd, dat luidt als volgt:
“1°/6 aangepast asbestinventarisattest: attest afgeleverd door OVAM na de opmaak van een aangepaste asbestinventaris als vermeld in artikel 33/10 voor een openbare, technisch toegankelijke constructie met risicobouwjaar of voor een toegankelijke constructie met risicobouwjaar met gevoelig karakter;”;
6° in paragraaf 2 wordt punt 3° vervangen door wat volgt:
“3° eenvoudig bereikbare asbesthoudende materialen: de asbesthoudende materialen die waar te nemen en weg te nemen zijn zonder de bouwkundige integriteit van een constructie aan te tasten en bij een industriële installatie binnen de normale beheers- en onderhoudscycli of een vergelijkbare stilstand. Asbesthoudende materialen die bedekt zijn door een ander materiaal, met uitzondering van een laag verf, coating, behang, kunststof of textiel, zijn niet eenvoudig bereikbaar, tenzij het bedekkend materiaal kan worden weggenomen zonder het bedekkend materiaal te beschadigen;”;
7° in paragraaf 2 wordt een punt 4°/2 ingevoegd, dat luidt als volgt:
“4°/2 geldig asbestinventarisattest: het laatste door OVAM afgeleverde asbestinventarisattest, waarvan de geldigheidsduur niet verstreken is;”;
8° in paragraaf 2, 7°, worden de woorden “voor mensen” opgeheven;
9° in paragraaf 2 wordt punt 9° vervangen door wat volgt:
“9° toegankelijke constructie met risicobouwjaar: elke constructie met risicobouwjaar die mensen kunnen binnentreden. Een constructie kan worden binnengetreden als deze minstens:
a) bestaat uit een dak en/of dakgebinte en/of plafond, waarbij het volstaat om minstens een enkel steunelement te hebben om dit dak en/of dakgebinte en/of plafond te kunnen dragen;
```

### flemish-materials-decree-amendment-2026-11-13 p-8b7b156478274fe29681b208 (context by lk-ada25ef4-a08f-494c-80dc-be2e32dcc419, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
b) 1,75 meter hoog is;”;
10° in paragraaf 2 wordt een punt 9°/1 ingevoegd, dat luidt als volgt:
“9°/1 toegankelijke constructie met risicobouwjaar met gevoelig karakter: een toegankelijke constructie met risicobouwjaar die gebruikt wordt voor militaire, penitentiaire of nucleaire doeleinden;”;
11° in paragraaf 2, 10°/1, worden de woorden “die een afvalstof zijn” vervangen door de woorden “en voor asbesthoudende materialen met niet-laag risico”.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-bc5c88aaf9c2db1af3ad496d (context by lk-c0691675-1842-43b6-b654-88eb065a6d69, lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 4. De asbestdeskundige inventarisatie, vermeld in artikel 33/16, geeft de asbestinventaris of aangepaste asbestinventaris in een databank asbestinventarisatie in. De asbestdeskundige inventarisatie kan conform de bepalingen van de regelgeving over de bescherming en verwerking van persoonsgegevens hierbij de volgende categorieën van persoonsgegevens verwerken: persoonlijke contactgegevens, woningkenmerken en rijksregisternummer/identificatienummer van de sociale zekerheid. De asbestdeskundige inventarisatie bewaart de persoonlijke contactgegevens en het rijksregisternummer/identificatienummer van de sociale zekerheid uiterlijk tot een geldig asbestinventarisatieattest is afgeleverd conform artikel 33/11.
De databank, vermeld in het eerste lid, wordt beheerd door de OVAM. De OVAM kan in de databank, naast de gegevens, vermeld in paragraaf 2 en in artikel 33/14, § 3, tweede lid, ook conform de bepalingen van de regelgeving over de bescherming en verwerking van persoonsgegevens de volgende categorieën van persoonsgegevens verwerken: persoonlijke contactgegevens, woningkenmerken en rijksregisternummer/identificatienummer van de sociale zekerheid.
Alle persoonsgegevens die de OVAM verkrijgt en verwerkt in het kader van de toepassing van deze afdeling, mogen uitsluitend worden aangewend voor de verwezenlijking van de bepalingen van deze onderafdeling en artikel 12 en de organisatie van het toezicht op en de handhaving van het asbestafbouwbeleid, vermeld in deze onderafdeling en artikel 12.
De persoonlijke contactgegevens en het rijksregisternummer/identificatienummer van de sociale zekerheid die in de databank zijn opgenomen, worden maximaal bewaard tot een overdracht plaatsvindt, overeenkomstig artikel 33/14, § 3.
De OVAM geldt als verwerkingsverantwoordelijke, zoals vermeld in artikel 4, 7°, van de Verordening (EU) 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van richtlijn 95/46/EG.
De Vlaamse Regering bepaalt welke persoonsgegevens onder de categorieën, vermeld in het eerste en het tweede lid, worden opgenomen in de databank. De Vlaamse Regering bepaalt welke actoren toegang krijgen tot de databank alsook de omvang en de modaliteiten van hun toegangsrechten. De categorie van de betrokken personen zijn de eigenaars van de constructies met risicobouwjaar.
De Vlaamse Regering kan nadere regels vaststellen omtrent het beheer en de verwerking van de gegevens en de persoonsgegevens die in de databank worden opgenomen.
```

### flemish-vlarema-2012 p-a1b6f514bf2fce0615750911 (context by lk-c0691675-1842-43b6-b654-88eb065a6d69)

```text
Een natuurlijk persoon kan een persoonscertificaat asbestdeskundige inventarisatie verkrijgen van een certificatie-instelling asbest als die aan al de volgende voorwaarden voldoet:
1° beschikken over een diploma secundair onderwijs type ASO of TSO of een gelijkwaardig diploma of beschikken over minimaal twee jaar relevante beroepservaring, opgedaan in de afgelopen zes jaar. De relevante beroepservaring wordt aangetoond door een verklaring op erewoord;
2° doorlopen van de verplichte opleiding met praktijkgedeelte inzake het inspectieprotocol asbestinventarisatie via een erkende certificatie-instelling asbest;
3° slagen voor het eindexamen dat de eindcompetenties toetst;
4° op erewoord verklaren onafhankelijk en onpartijdig te werken en geen gebruik te maken van hun certificaat als de onafhankelijke en onpartijdige uitvoering van de dienstverlening niet kan worden gewaarborgd ten aanzien van de opdrachtgever of de uitvoerder van asbestverwijderings- of inkapselingswerken van de toegankelijke constructie met risicobouwjaar waarvoor de persoonsgecertificeerde asbestdeskundige inventarisatie de asbestinventaris opstelt.
Het eindexamen, vermeld in de artikelen 5.4.3, 5.4.8 en 5.4.10, eerste lid, 3°, wordt opgesteld, afgenomen en beoordeeld door de OVAM of een door haar daartoe aangestelde organisatie.
Persoonsgecertificeerde asbestdeskundigen inventarisatie kunnen het beroep van asbestdeskundige inventarisatie alleen actief uitoefenen als ze in dienst zijn bij of bestuurder-zaakvoerder zijn van een procesgecertificeerde asbestdeskundige inventarisatie, vermeld in artikel 5.4.12. Een persoonsgecertificeerde asbestdeskundige inventarisatie kan zich maar bij één certificatie-instelling asbest aansluiten. De aansluiting gebeurt bij de certificatie-instelling asbest waarbij het jaarlijkse tarief, vermeld in artikel 5.4.8, tweede lid, betaald wordt.
Persoonsgecertificeerde asbestdeskundigen inventarisatie moeten jaarlijks een verplichte bijscholing volgen bij een erkende certificatie-instelling asbest.
De minister werkt de voorwaarden, vermeld in het eerste lid, verder uit in een certificatiereglement.
Opleidingen over asbestinventarisatie die gevolgd zijn gedurende drie maanden voor de afgifte van de eerste erkenning als certificatie-instelling asbest, vermeld in artikel 5.4.3, kunnen door een erkende certificatie-instelling asbest aanvaard worden als een opleiding, vermeld in het eerste lid, 2°. Het certificatiereglement bepaalt minstens de werkwijze voor de beoordeling of de onafhankelijke en onpartijdige uitvoering van een dienstverlening, vermeld in het eerste lid, punt 4°, kan worden gewaarborgd. De voormelde werkwijze bevat een niet-limitatieve opsomming van de gevallen waarin, tot het bewijs van het tegendeel, wordt vermoed dat de persoonsgecertificeerde asbestdeskundige inventarisatie zich in een situatie van onverenigbaarheid bevindt.
De OVAM stelt een register van de verleende, geschorste en opgeheven persoonscertificaten asbestdeskundige inventarisatie, ter beschikking via haar website.
```

### flemish-vlarema-2012 p-b6afa4bd3bca577e25da6973 (cited by lk-c0691675-1842-43b6-b654-88eb065a6d69)

```text
Overeenkomstig artikel 33/10, § 3, laatste lid Materialendecreet kunnen interne preventieadviseurs of interne milieucoördinators voor een toegankelijke constructie met risico-bouwjaar in eigendom of exploitatie van de werkgever een asbestinventaris opmaken voor het deel van de toegankelijke constructie met risicobouwjaar waar de werkgever werknemers tewerkstelt, als voldaan is aan al de volgende voorwaarden:
1° ze bezitten een persoonscertificaat asbestdeskundige inventarisatie;
2° ze treden op als werknemer van de eigenaar of exploitant;
3° de werkgever is geregistreerd bij een erkende certificatie-instelling asbest.
De erkende certificatie-instelling asbest houdt toezicht op de geregistreerde interne preventieadviseur of intern milieucoördinator.
De minister kan de voorwaarden, vermeld in het eerste lid, verder uitwerken in een certificatiereglement.
```

### flemish-vlarema-2012 p-ab23f3720ed7fbccbb7b3ed6 (context by lk-c0691675-1842-43b6-b654-88eb065a6d69)

```text
Een bedrijf kan een procescertificaat asbestdeskundige inventarisatie verkrijgen van een certificatie-instelling asbest als het aan al de volgende voorwaarden voldoet:
1° beschikken over een verzekeringspolis beroepsaansprakelijkheid voor kosten die voortvloeien uit haar werking als procesgecertificeerd asbestdeskundige inventarisatie;
2° op erewoord verklaren om onafhankelijk en onpartijdig te werken, de persoonsgecertificeerde asbestdeskundigen inventarisatie de tijd en middelen te bieden om kwaliteitsvol asbestinventarissen te kunnen opmaken, alleen een beroep te doen op persoonsgecertificeerde asbestdeskundigen asbestinventarisatie voor de uitvoering en opmaak van asbestinventarissen. Procesgecertificeerde asbestdeskundigen inventarisatie mogen geen gebruik maken van hun certificaat als de onafhankelijke en onpartijdige uitvoering van de dienstverlening niet kan worden gewaarborgd ten aanzien van de opdrachtgever of de uitvoerder van asbestverwijderings- of inkapselingswerken van de toegankelijke constructie met risicobouwjaar waarvoor de procesgecertificeerde asbestdeskundige inventarisatie de asbestinventaris opstelt;
3° beschikken over een zaakvoerder of werknemer die beschikt over een persoonscertificaat asbestdeskundige inventarisatie;
4° werken volgens een intern kwaliteitsbeheerssysteem.
Een bedrijf kan maar over één procescertificaat asbestdeskundige inventarisatie beschikken en is aangesloten bij de certificatie-instelling asbest dat het procescertificaat heeft uitgereikt.
De minister werkt de voorwaarden, vermeld in het eerste lid, verder uit in een certificatiereglement. Het certificatiereglement bepaalt de minimumvereisten voor het kwaliteitsbeheersysteem dat ze moeten volgen en de werkwijze voor de beoordeling of de onafhankelijke en onpartijdige uitvoering van een dienstverlening, vermeld in het eerste lid, punt 2°, kan worden gewaarborgd. De voormelde werkwijze bevat een niet-limitatieve opsomming van de gevallen waarin, tot het bewijs van het tegendeel, wordt vermoed dat de persoonsgecertificeerde asbestdeskundige inventarisatie zich in een situatie van onverenigbaarheid bevindt.
De OVAM stelt een register van de verleende, geschorste en opgeheven procescertificaten asbestdeskundigen inventarisatie ter beschikking via haar website.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-0a3ccc8ad0e6ba86615ab573 (context by lk-c0691675-1842-43b6-b654-88eb065a6d69)

```text
[Onderafdeling 6.5 Asbestdeskundigen (ing. decr. 29 maart 2019, art. 26, I: 17 augustus 2021)] (... - ...)
```

### flemish-materials-decree-2011-codex-2026-12-24 p-a0e3db796a68e2c8976f5bc4 (cited by lk-c0691675-1842-43b6-b654-88eb065a6d69)

```text
Artikel 33/16. ( 24/12/2026 - ... )
De asbestdeskundige inventarisatie, vermeld in artikel 33/10, is een onafhankelijke deskundige die gecertificeerd is door een certificatie-instelling asbest.
De Vlaamse Regering bepaalt de voorwaarden voor de opleiding, het examen en de certificering van een asbestdeskundige inventarisatie, de nadere regels voor de kwaliteitsborging en de sanctionering, de voorwaarden voor het gebruik van het certificaat en de voorwaarden en de procedure tot sanctionering, schorsing, opheffing van de schorsing en opheffing van het certificaat.
Certificatie-instellingen asbest voor de opleiding en de certificering van asbestdeskundigen inventarisatie en de kwaliteitsborging en de sanctionering ervan beschikken over een erkenning. De Vlaamse Regering bepaalt de voorwaarden en de procedure voor de erkenning, de voorwaarden en de procedure voor de sanctionering, schorsing, opheffing van de schorsing en opheffing van de erkenning, en de voorwaarden voor het gebruik van de erkenning. De Vlaamse Regering legt ook de taken en kwaliteitseisen vast van de certificatie-instelling asbest, bepaalt de regels over het toezicht op de werking van de certificatie-instelling asbest en kan een instantie aanwijzen die ermee belast is de erkenning van de certificatie-instellingen asbest te controleren en te sanctioneren.
De OVAM is van rechtswege gecertificeerd als asbestdeskundige inventarisatie.
De certificatie-instelling asbest geeft de gegevens voor de opleiding en de certificering van asbestdeskundigen inventarisatie en de kwaliteitsborging en de sanctionering in een certificatieplatform in. De asbestdeskundigen inventarisatie worden daartoe uniek geïdentificeerd in het certificatieplatform, beheerd door OVAM.
Voor de certificering van een asbestdeskundige inventarisatie als vermeld in het eerste en het tweede lid, en de erkenning van een certificatie-instelling asbest als vermeld in het derde lid, kan een certificatiereglement opgesteld worden. De Vlaamse Regering kan bepalen hoe dit certificatiereglement wordt vastgesteld en kan de inhoud ervan bepalen. De Vlaamse Regering kan verdere regels opstellen voor het gebruik van het certificatieplatform.
Voor de opleiding, het examen en de certificering, de kwaliteitsborging en de sanctionering van een asbestdeskundige inventarisatie als vermeld in dit artikel, de erkenning van een certificatie-instelling asbest als vermeld in het derde lid en het gebruik van het certificatieplatform, vermeld in het vijfde lid, kan een certificatiereglement opgesteld worden. De Vlaamse Regering kan bepalen hoe dit certificatiereglement wordt vastgesteld en kan de inhoud ervan bepalen.
```

### flemish-materials-decree-2011-codex-2026-12-24 p-3d94b236b59826fe11203a9c (context by lk-c0691675-1842-43b6-b654-88eb065a6d69)

```text
Artikel 33/17. ( 24/12/2026 - ... )
Een sectorraad asbest wordt samengesteld als sectoraal adviesorgaan, op initiatief van de OVAM. Een natuurlijk persoon, aangewezen door de OVAM, treedt op als voorzitter.
De sectorraad asbest kan niet-bindend advies geven over:
1° beroepsprocedures bij de beroepscommissie van een certificatie-instelling asbest;
2° vragen van certificatie-instellingen asbest inzake klachten van of over certificaathouders, of over schorsings- of opheffingsdossiers van certificaathouders;
3° de marktwerking inzake asbestinventarisatie.
De Vlaamse Regering kan de modaliteiten van de werking en de samenstelling van de sectorraad asbest verder uitwerken.
```

### flemish-materials-decree-2011 p-3a06740228cef90a730b76c8 (context by lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§ 2. Voor de toepassing van afdeling 6 van hoofdstuk 3 wordt verstaan onder:
1° asbest: de vezelachtige silicaten actinoliet, amosiet, anthofylliet, chrysotiel, crocidoliet en tremoliet;
1° /1 asbestveilig: een toestand waarin bij normaal gebruik van de constructie geen blootstellingsrisico's kunnen ontstaan voor mens en milieu doordat:
a) men zich heeft ontdaan van:
1) alle eenvoudig bereikbare hechtgebonden asbesthoudende materialen met niet-laag risico;
2) alle eenvoudig bereikbare niet-hechtgebonden asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister met een laag risico;
3) alle dak- en gevelbekledingen, dakgoten, rookgaskanalen en hemelwaterafvoerkanalen bestaande uit asbestcement als ze zich aan de buitenzijde bevinden;
4) alle eenvoudig bereikbare asbesthoudende materialen die een afvalstof zijn, met uitzondering van uitgegraven of onuitgegraven steenslag, bodemen puinlagen;
5) alle eenvoudig bereikbare asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister, die werden ingesloten of bedekt als risicobeheersmaatregel als vermeld in artikel 33/1, § 2;
b) de resterende asbesthoudende materialen veilig worden beheerd;
1°/3 asbestinventarisattest: attest afgeleverd door de OVAM voor een toegankelijke constructie met risicobouwjaar na het uitvoeren van de asbestinventaris, vermeld in artikel 33/10;
1°/4 asbestinventarisattest gemene delen: afzonderlijk asbestinventarisattest voor de gemene delen bij mede-eigendom van een toegankelijke constructie met risicobouwjaar;
1°/5 asbestinventarisattest gemeenschappelijk gebruikte delen: afzonderlijk asbestinventarisattest bij splitsing van het attest van een toegankelijke constructie met risicobouwjaar die toebehoort aan één eigenaar voor de delen, die gemeenschappelijk gebruikt worden door verschillende gebruikers in de constructie;
2° constructie met risicobouwjaar: de constructie met inbegrip van al wat onroerend is geworden door bestemming of incorporatie, met bouwjaar 2000 of ouder, met uitsluiting van de openbare ondergrondse infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie. Een constructie is een gebouw, een bouwwerk, een vaste inrichting, een verharding met uitzondering van steenslag, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
3° eenvoudig bereikbare asbesthoudende materialen: de asbesthoudende materialen die waar te nemen en weg te nemen zijn zonder de bouwkundige integriteit van een constructie of erfgoedkenmerken van een beschermd onroerend erfgoed aan te tasten binnen de normale beheers- en onderhoudscycli of een vergelijkbare stilstand bij industriële installaties. Asbesthoudende materialen die bedekt zijn door een ander materiaal, met uitzondering van een laag verf, coating, behang, kunststof of textiel, zijn niet eenvoudig bereikbaar, tenzij het bedekkend materiaal kan worden weggenomen zonder het bedekkende materiaal te beschadigen;
4° eigenaar: de volle of blote eigenaar. Wanneer het eigendomsrecht in onverdeeldheid is, wordt elk van de onverdeelde houders van dat recht hoofdelijk en ondeelbaar beschouwd als eigenaar;
4° /1 gebouweenheid: een in functioneel opzicht zelfstandige eenheid binnen een gebouw;
5° hechtgebonden asbesthoudende materialen: asbesthoudende materialen waarin de asbestvezels in oorsprong sterk gebonden zijn door een bindmiddel dat hoofdzakelijk bestaat uit cement, bitumen, mastiek, kunststof of lijm;
5° /1 laag risico: als op basis van de aard, de staat en het voorkomen van de asbesthoudende materialen het weinig waarschijnlijk is dat asbestvezels kunnen vrijkomen;
6° niet-hechtgebonden asbesthoudende materialen: alle asbesthoudende materialen die niet hechtgebonden zijn;
```

### flemish-materials-decree-2011 p-20488a47ae988cacdc628ca9 (cited by lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
7° openbare, technische toegankelijke constructie met risicobouwjaar: een voor mensen toegankelijke constructie met risicobouwjaar die van openbaar nut is met hoofdzakelijk technische functie vervat onder kunstwerken en lijninfrastructuur en hun aanhorigheden;
8° overdracht: het onder levenden overdragen van een eigendomsrecht, het onder levenden vestigen of overdragen van een recht van vruchtgebruik, een erfpacht, een opstalrecht of een zakelijk recht van gebruik. Een onteigening en een erfenis worden niet beschouwd als een overdracht;
8° /1 risicobeheersmaatregel: een tijdelijke maatregel die erop gericht is om voor een asbesthoudend materiaal een laag risico te verkrijgen in afwachting van het wegnemen van het asbesthoudende materiaal;
9° toegankelijke constructie met risicobouwjaar: elke constructie met risicobouwjaar die mensen binnen kunnen betreden. Een constructie kan binnen betreden worden als ze minstens bestaat uit een dak dat gedragen wordt door constructie-elementen, en als een mens er normaal in kan staan of lopen;
10° publieke constructie met risicobouwjaar: elke constructie met risicobouwjaar die een publieke organisatie huisvest die aan een groot aantal personen overheidsdiensten verstrekken. Een publieke organisatie is een overheid, een parastatale, of een organisatie die publieke diensten aanbiedt die door een overheid worden verzorgd, uitbesteed of gesubsidieerd;
10° /1 veilig beheer: voor laag risico asbesthoudende materialen maatregelen nemen zodat ze deze status behouden en voor niet eenvoudig bereikbare materialen die een afvalstof zijn alle maatregelen nemen die redelijkerwijs kunnen worden genomen om het gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald het risico voor water, lucht en bodem te voorkomen of zoveel mogelijk te beperken;
11° wooneenheid: een gebouweenheid die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren.
```

### flemish-materials-decree-2011 p-6f5bf045fae89160643411c2 (context by lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
§1. De Vlaamse Regering kan eisen dat een grondstofverklaring wordt afgeleverd die aantoont dat aan de voorwaarden en criteria, vermeld in artikel 36, 37 en 39, is voldaan.
De OVAM beslist over de aanvragen voor het afleveren van een grondstofverklaring.
De Vlaamse Regering kan nadere regels vaststellen voor de procedure voor het afleveren van een grondstofverklaring en de voorwaarden van een grondstofverklaring.
```

### flemish-materials-decree-amendment-2026-11-13 p-b7c119fcfe0eeeffaebb09bd (context by lk-f76b75c3-dcfc-4ee7-bd74-7ae78347966b)

```text
7° in paragraaf 3, vijfde lid, worden tussen het woord “asbestinventaris” en de woorden “op te maken” de woorden “of aangepaste asbestinventaris” ingevoegd;
8° in paragraaf 4, eerste lid, worden tussen het woord “asbestinventaris” en het woord “in” de woorden “of aangepaste asbestinventaris” ingevoegd.
```

