# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 8.1,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at 0a18e46e886925aaea29efdfad387af7dbdee122"
 }
]
```

## lk-20462924-fad4-43c3-b28b-78b69c1de3de

- inputSha256: `b1de56f5270a23cca1aa3aba74076d81a9c4e5d1faf1ee4f5bb01d8d0be4cfb8`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-20462924-fad4-43c3-b28b-78b69c1de3de",
 "kind": "financial",
 "title": "Late or absent EPB declaration sanctions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-10d34c303408476458c499da",
   "versionId": "1540875",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 5. Als een EPB-aangifte laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-10d34c303408476458c499da",
   "versionId": "1540875",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 1000 euro voor elke EPB-aangifte die niet of te laat is ingediend, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd. De maximale boete bedraagt 10.000 euro per EPB-aangifte die niet of te laat is ingediend."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-10d34c303408476458c499da",
   "versionId": "1540875",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de in het tweede lid vermelde termijn wordt overschreden."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-10d34c303408476458c499da",
   "versionId": "1540875",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft en uit een controle blijkt dat de EPB-eisen niet werden gerespecteerd, legt het VEKA, naast de administratieve geldboete, vermeld in het tweede lid, de aangifteplichtige een administratieve geldboete op die het dubbele bedraagt van de administratieve geldboete die berekend is volgens de bepalingen van artikel 13.4.6. Voor de bepaling van die administratieve geldboete worden daarbij de waarden die vastgesteld zijn in de EPB-aangifte, vervangen door de waarden vastgesteld bij controle."
  }
 ],
 "actor": {
  "text": "EPB declarant subject to article 13.4.5(5).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "After VEKA notice and continued default, the fine is EUR 1,000 per missing or late declaration plus EUR 1 per cubic metre of newly created protected volume, capped at EUR 10,000 per declaration. Continued default beyond the new deadline triggers EUR 10/day. If inspection also establishes unmet EPB requirements at the stated stage, an additional fine equals double the article 13.4.6 calculation using inspection values.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "The additional noncompliance fine is distinct from the declaration fine. Verify notice, responsible declarant, volume and article 13.4.6 calculation.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-59bba2c9e71928c630db4b7f (context)

```text
§ 4. Als een EPB-aangifte niet voldoet aan de voorwaarden inzake vorm en inhoud die door de Vlaamse Regering werden vastgelegd met toepassing van artikel 11.1.13, maant het VEKA de verslaggever aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op. Die administratieve geldboete bedraagt 250 euro, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 25 euro per dag dat de in het tweede lid vermelde termijn wordt overschreven.
```

### flemish-energy-decree-2009 p-10d34c303408476458c499da (cited)

```text
§ 5. Als een EPB-aangifte laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 1000 euro voor elke EPB-aangifte die niet of te laat is ingediend, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd. De maximale boete bedraagt 10.000 euro per EPB-aangifte die niet of te laat is ingediend.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de in het tweede lid vermelde termijn wordt overschreden.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft en uit een controle blijkt dat de EPB-eisen niet werden gerespecteerd, legt het VEKA, naast de administratieve geldboete, vermeld in het tweede lid, de aangifteplichtige een administratieve geldboete op die het dubbele bedraagt van de administratieve geldboete die berekend is volgens de bepalingen van artikel 13.4.6. Voor de bepaling van die administratieve geldboete worden daarbij de waarden die vastgesteld zijn in de EPB-aangifte, vervangen door de waarden vastgesteld bij controle.
```

### flemish-energy-decree-2009 p-2a3769da145e3e7ec711719e (context)

```text
§ 6. Als het VEKA vaststelt dat een natuurlijke persoon of rechtspersoon in strijd met de voorwaarden, vermeld in artikel 1.1.3, 127°, toch optreedt als verslaggever, maant het VEKA die persoon aan om binnen een gestelde termijn die activiteiten te staken en om de dossiers waarin hij actief is over te dragen aan een verslaggever, als vermeld in artikel 1.1.3, 127°. Het VEKA ontzegt die persoon tevens alle toegang tot de energieprestatiedatabank.
Als deze persoon bij het verstrijken van de termijn, vermeld in het eerste lid in gebreke blijft, legt het VEKA hem een boete op van 500 euro per ingediende EPB-aangifte.
```

## lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a

- inputSha256: `a1a448e6b35fd1a249f2b924957f466becdcaa2fe7af7cd08d3057d270e13904`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-2ae9b0e8-b667-4ad6-9094-b620e6bdf29a",
 "kind": "financial",
 "title": "EPC energy expert sanctions and corrective certificates",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-33f28e5774e123ef79c2683d",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-33f28e5774e123ef79c2683d",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-33f28e5774e123ef79c2683d",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "In afwijking van het tweede lid kan het VEKA bepalen dat de energiedeskun-dige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-33f28e5774e123ef79c2683d",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-33f28e5774e123ef79c2683d",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid kan het VEKA bepalen dat de energiedeskundige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-33f28e5774e123ef79c2683d",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-33f28e5774e123ef79c2683d",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-33f28e5774e123ef79c2683d",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 1/1. Als het VEKA vaststelt dat een geschorste energiedeskundige in strijd met de schorsingsvoorwaarden toch actief optreedt als energiedeskundige, legt het VEKA hem een boete op van 500 euro per ingediend energieprestatiecertificaat."
  }
 ],
 "actor": {
  "text": "Energy expert who issued the EPC.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.10(1) allows EUR 500–5,000 after the stated inspection/regulatory findings and hearing or proper summons. Paragraphs 1 and 1/0 allow VEKA to require a corrected EPC within 30 days at expert's expense, provided to owner/user or through VEKA; owner supplies tenant copy if rented. Paragraph 1/0/1 sets EUR 500 after notice and failure to correct, then EUR 10/day after new deadline. Paragraph 1/1 sets EUR 500 per submitted EPC by a suspended expert acting contrary to suspension.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Distinguish discretionary sanctions from mandatory post-default penalties, hearing requirement and separate suspension breach. Verify exact subsection.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-5af36b96e82dadebd35605eb (context)

```text
Als het VEKA vaststelt dat niet aan de verplichtingen met betrekking tot gebouwautomatisering en controlesystemen, vastgesteld door of krachtens artikel 11.1/1.2, is voldaan, kan het VEKA aan de natuurlijke persoon of de rechtspersoon die verantwoordelijk is voor het nakomen van die verplichting een administratieve geldboete opleggen van 500 euro tot en met 200.000 euro.
De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-33f28e5774e123ef79c2683d (cited)

```text
§ 1. Als bij de controle blijkt dat het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt of dat er inbreuken werden gepleegd tegen de regelgeving die door of krachtens dit decreet op de energiedeskundige van toepassing is en de betrokkene werd gehoord of naar behoren werd opgeroepen, kan het VEKA de energiedeskundige die het energieprestatiecertificaat heeft afgeleverd een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan de energiedeskundige verplichten om binnen de dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Indien het gebouw wordt verhuurd, dan bezorgt de eigenaar tevens een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat vallen volledig ten laste van de energiedeskundige.
In afwijking van het tweede lid kan het VEKA bepalen dat de energiedeskun-dige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0. Als het VEKA vaststelt dat het energieprestatiecertificaat niet in overeenstemming is met het inspectieprotocol of met de gemaakte controlevaststellingen, kan het VEKA de energiedeskundige verplichten om binnen dertig dagen een nieuw energieprestatiecertificaat op te maken dat in overeenstemming is met de controlevaststellingen, en om dat nieuwe energieprestatiecertificaat te overhandigen aan de eigenaar of gebruiker van het gebouw. Als het voormelde gebouw wordt verhuurd, bezorgt de eigenaar ook een kopie van het nieuwe energieprestatiecertificaat aan de huurder. De kosten voor de opmaak van het energieprestatiecertificaat zijn volledig ten laste van de energiedeskundige.
In afwijking van het eerste lid kan het VEKA bepalen dat de energiedeskundige het nieuwe energieprestatiecertificaat bezorgt aan het VEKA. In dat geval bezorgt het VEKA dat energieprestatiecertificaat aan de eigenaar of gebruiker van het gebouw.
§1/0/1. Als een overtreding van de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, wordt vastgesteld, maant het VEKA de energiedeskundige aan om binnen een vastgestelde termijn de verplichtingen na te leven. Als de energiedeskundige in gebreke blijft als de voormelde termijn is verstreken, legt het VEKA een administratieve geldboete van 500 euro op. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in paragraaf 1, tweede lid, of paragraaf 1/0, moet worden nageleefd.
Als de energiedeskundige in gebreke blijft als de termijn, vermeld in het eerste lid, in fine, is verstreken, legt het VEKA de energiedeskundige een administratieve geldboete op in de vorm van een dwangsom. De voormelde dwangsom bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, in fine, wordt overschreden.
§ 1/1. Als het VEKA vaststelt dat een geschorste energiedeskundige in strijd met de schorsingsvoorwaarden toch actief optreedt als energiedeskundige, legt het VEKA hem een boete op van 500 euro per ingediend energieprestatiecertificaat.
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (context)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

## lk-2f21d536-90a0-455e-88ba-f52ea538c648

- inputSha256: `4739d3264fbc223a1d1e37484fa69603d4f1756935598b7a09298561d42274f8`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-2f21d536-90a0-455e-88ba-f52ea538c648",
 "kind": "obligation",
 "title": "EPB corrective declaration deadline, notice and costs",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3913554242a269a73ef18089",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3. De verslaggever dient binnen zestig dagen na de vestiging van de administratieve geldboete bij het VEKA een EPB-aangifte in die in overeenstemming is met de controlevaststellingen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-3913554242a269a73ef18089",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor de herindiening van de EPB-aangifte vallen volledig ten laste van de verslaggever."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7d068f2266a4f7e42d388716",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 4. Als het VEKA vaststelt dat de EPB-aangifte niet in overeenstemming is met de as-builtsituatie op de datum van de indiening van de EPB-aangifte of met de gemaakte controlevaststellingen, verplicht het VEKA de verslaggever om binnen de 60 dagen een nieuwe EPB-aangifte in te dienen die in overeenstemming is met zijn controlevaststellingen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7d068f2266a4f7e42d388716",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als het VEKA vaststelt dat de indeling van het bouwproject in EPB-eenheden in de EPB-aangifte niet correct is gebeurd, verplicht het VEKA de verslaggever om binnen 60 dagen een nieuwe EPB-aangifte in te dienen volgens de correcte indeling in EPB-eenheden."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-7d068f2266a4f7e42d388716",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor het herindienen van de EPB-aangifte zijn volledig ten laste van de verslaggever."
  }
 ],
 "actor": {
  "text": "EPB reporter under article 13.4.7(3) or (4).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "A corrected declaration must be submitted within 60 days after assessment of the administrative fine under paragraph 3, or within 60 days pursuant to VEKA's corrective requirement under paragraph 4 where as-built/control findings or unit division are incorrect. Reporter immediately informs declarant, supplies the resubmitted declaration and bears its full costs.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "The two 60-day triggers are not identical; check the actual decision and corrected scope.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-f50126bd0cf867a5c1ac8b6c (context)

```text
§ 2. Voor EPB-aangiften met betrekking tot gebouwen waarvan de startverklaring in 2006 werd ingediend, bedraagt de administratieve geldboete slechts de helft van het bedrag dat op basis van § 1, eerste lid, is verschuldigd, met een minimum van 250 euro.
```

### flemish-energy-decree-2009 p-3913554242a269a73ef18089 (cited)

```text
§ 3. De verslaggever dient binnen zestig dagen na de vestiging van de administratieve geldboete bij het VEKA een EPB-aangifte in die in overeenstemming is met de controlevaststellingen.
De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor de herindiening van de EPB-aangifte vallen volledig ten laste van de verslaggever.
```

### flemish-energy-decree-2009 p-7d068f2266a4f7e42d388716 (context)

```text
§ 4. Als het VEKA vaststelt dat de EPB-aangifte niet in overeenstemming is met de as-builtsituatie op de datum van de indiening van de EPB-aangifte of met de gemaakte controlevaststellingen, verplicht het VEKA de verslaggever om binnen de 60 dagen een nieuwe EPB-aangifte in te dienen die in overeenstemming is met zijn controlevaststellingen.
Als het VEKA vaststelt dat de indeling van het bouwproject in EPB-eenheden in de EPB-aangifte niet correct is gebeurd, verplicht het VEKA de verslaggever om binnen 60 dagen een nieuwe EPB-aangifte in te dienen volgens de correcte indeling in EPB-eenheden.
De verslaggever brengt de aangifteplichtige daarvan onmiddellijk op de hoogte en bezorgt hem de nieuw ingediende EPB-aangifte. De kosten voor het herindienen van de EPB-aangifte zijn volledig ten laste van de verslaggever.
```

### flemish-energy-decree-2009 p-794cdb4818d644fb950addef (context)

```text
§ 5. Als een overtreding van de verplichting, vermeld in paragraaf 3, eerste lid, of in paragraaf 4, eerste en tweede lid, wordt vastgesteld, maant het VEKA de verslaggever aan om binnen een vastgestelde termijn de verplichting na te leven. Als de verslaggever bij het verstrijken van die termijn in gebreke blijft, legt het VEKA een administratieve geldboete van 500 euro op voor elke nieuwe EPB-aangifte die niet of te laat is ingediend. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in fine, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de termijn, vermeld in het eerste lid, wordt overschreden.
```

## lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8

- inputSha256: `4982a2bb9e8dc5001728319cbb38e68edd70fa9fdd9cdb60fb03bef73798d1ed`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-37c6c3a9-a922-4718-b153-5e1c4d9d92a8",
 "kind": "reference",
 "title": "Flemish renovation obligations after property transactions and succession",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-1efe61c28f2d8c5a7b11cbe0",
   "versionId": "1540861",
   "versionStart": "2026-09-01",
   "versionEnd": "",
   "quote": "Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid."
  }
 ],
 "actor": {
  "text": "Owners, building-right holders and emphyteutic lessees under applicable renovation obligations.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 11.2/2.1(1), version effective 1 September 2026, enables minimum energy-performance and renovation requirements after specified transactions. An existing duty follows inheritance or qualifying transfer within the remaining original period; a tightened target may create an additional duty with its own term. Merger, split or takeover creates no new duty by itself, but existing obligations survive. Specified co-owner, relationship and expropriation exceptions apply.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "The decree enables requirements; check implementing measures for actual labels, building categories, transaction dates, deadlines, group compliance and exact exception conditions. No universal renovation deadline inferred.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-d1c469c6587af2b12a81e5a4 (context)

```text
§4. De Vlaamse Regering kan, in het kader van de handhaving van de kwaliteit van het energieprestatiecertificaat voor niet-residentiële gebouwen, aan de volgende rechtspersonen een meldingsplicht opleggen voor het jaarlijkse energieverbruik met betrekking tot de EAN-codes van de gebouwen van ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen:
1° de distributienetbeheerders voor de jaarlijkse elektriciteit- en gasafname;
2° de beheerder van het plaatselijk vervoersnet van elektriciteit en de transmissienetbeheerder voor de jaarlijkse elektriciteitsafname;
3° de beheerders van een gesloten distributienet voor de jaarlijkse elektriciteits- en gasafname;
4° de beheerders van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet voor de jaarlijkse elektriciteitsafname;
5° de warmte- of koudenetbeheerders voor de jaarlijkse afname van thermische energie;
6° de beheerders van de netten, vermeld in artikel 1, 10° en 56°, van de federale Gaswet voor de jaarlijkse gasafname;
7° de beheerder van het vervoersnet voor de jaarlijkse gasafname;
8° de beheerder van een waterstofleiding of -net voor de distributie of het vervoer van waterstof;
9° de beheerder van een kleinschalige waterstofopslaginstallatie, voor de jaarlijkse afname van waterstof.
Die meldingsplicht omvat de identificatie van de bijbehorende afnemers, met het oog op de handhaving van de krachtens artikel 10.1.2 opgelegde verplichtingen voor de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
De gegevens, vermeld in het eerste lid, worden opgenomen in de databank, vermeld in artikel 12.5.1.
```

### flemish-energy-decree-2009 p-1efe61c28f2d8c5a7b11cbe0 (cited)

```text
§ 1. De Vlaamse Regering kan bepalen dat residentiële gebouwen en niet-residentiële gebouwen of gebouweenheden bij een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom, of bij het vestigen of overdragen van een opstalrecht of erfpacht op een residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid, binnen een gestelde termijn na het verlijden van de authentieke akte aan een minimaal energieprestatieniveau voldoen. De Vlaamse Regering kan hier ook een reeks van aparte eisen, maatregelen en type-renovatiewerken bepalen die daarbij als een minimum binnen die termijn moeten worden uitgevoerd. Als er een minimaal energieprestatieniveau opgelegd wordt aan een gebouw of gebouweenheid, kan de Vlaamse Regering bepalen dat dat energiepresta-tieniveau behaald kan worden op een groep van gebouwen of gebouweenhe-den, ook als die gebouwen of gebouweenheden niet betrokken waren in een notariële overdracht in volle eigendom of het vestigen of overdragen van een opstalrecht of erfpachtrecht.
De uitvoering van de verplichting, vermeld in het eerste lid, wordt opgelegd aan respectievelijk de eigenaar, de opstalhouder, of de erfpachter. In geval na de verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van, of de vestiging of overdracht van een opstalrecht of erfpacht op het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid gedurende de looptijd van deze verplichting die op het gebouw of de gebouweenheid rust:
1° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt geërfd, dan gaat de verplichting over op de erfgenaam of legataris. De erfgenaam of de legataris moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de erflater diende te halen;
2° het residentieel gebouw of niet-residentieel gebouw of de niet-residentiële gebouweenheid wordt verkocht, geruild, geschonken of ingebracht in een rechtspersoon in volle eigendom, of een opstalrecht of erfpacht wordt erop gevestigd, dan gaat de verplichting over op de nieuwe eigenaar of de erfpachter of opstalhouder. De nieuwe eigenaar, de erfpachter of de opstalhouder moet dan binnen de resterende termijn voldoen aan het minimaal energieprestatieniveau dat de oorspronkelijke eigenaar, erfpachtgever of opstalgever zelf diende te halen. Indien het te behalen minimaal energieprestatieniveau sindsdien werd verstrengd rust bijkomend op de nieuwe eigenaar, erfpachter of de opstalhouder de verplichting om binnen een gestelde termijn na het verlijden van de authentieke akte aan dat verstrengde minimaal energieprestatieniveau te voldoen.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, vermeld in het eerste lid. Indien er voorafgaand aan de splitsing, de fusie of de overneming op een gebouw van een van die rechtspersonen echter reeds een verplichting, vermeld in het eerste lid, van toepassing was, dan voldoet de rechtsopvolger binnen de resterende termijn aan het minimaal energieprestatieniveau dat de rechtspersoon die fusioneerde, splitste of werd overgenomen en tot wie het gebouw in kwestie behoorde zelf diende te halen.
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
Als een verkoop, ruil, schenking of inbreng in een rechtspersoon in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan is er geen verplichting, vermeld in het eerste lid.
In geval van een verkoop, ruil of schenking tussen gehuwden of wettelijk samenwonenden van een deel van het residentieel gebouw waarin ze beiden hun hoofdverblijfplaats hebben en behouden, is er geen verplichting als ver-meld in het eerste lid.
Bij een onteigening, afgehandeld door het federaal comité tot aankoop van onroerende goederen of door de dienst, bevoegd voor vastgoedtransacties binnen de Vlaamse Belastingdienst, is er geen verplichting als vermeld in het eerste lid.
```

### flemish-energy-decree-2009 p-f28ad64ee1298d5f55e8ca7d (context)

```text
§ 2. Iedereen die een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid in volle eigendom verkoopt, ruilt, schenkt of inbrengt in een rechtspersoon of hierop een opstalrecht of erfpachtrecht vestigt of overdraagt, moet in de hieraan verbonden publiciteit vermelden dat er verplichtingen gelden als vermeld in paragraaf 1.
Iedereen die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een onderhandse overeenkomst voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden dat voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid verplichtingen gelden als vermeld in paragraaf 1.
De instrumenterende ambtenaar die voor een residentieel gebouw of een niet-residentieel gebouw of niet-residentiële gebouweenheid een authentieke akte voor één van de rechtshandelingen, vermeld in paragraaf 2, eerste lid, opmaakt, moet vermelden welke verplichtingen, als vermeld in paragraaf 1, gelden voor het residentieel gebouw of het niet-residentieel gebouw of de niet-residentiële gebouweenheid.
De Vlaamse Regering kan aan de instrumenterende ambtenaar, de personen, vermeld in het eerste lid, en aan derden verplichtingen opleggen in het kader van de uitvoering van de verplichtingen, vermeld in het eerste tot en met derde lid.
```

## lk-3d7e5b10-34c7-4af0-9d8b-479ece923758

- inputSha256: `4f4c16429b88b842ec6a99a7781045691e804f90efa910c8cf5fb4b852b143ce`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-3d7e5b10-34c7-4af0-9d8b-479ece923758",
 "kind": "reference",
 "title": "Flemish energy database access and third-party authorisation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-915fff20ce85f1ea509c6954",
   "versionId": "1540864",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 2. De gegevens in de databank voor energiegebruik en energieproductie zijn alleen toegankelijk voor de diensten van de Vlaamse overheid, de betrokken gemeente, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-915fff20ce85f1ea509c6954",
   "versionId": "1540864",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid, zijn de gegevens die in de databank worden verwerkt voor de doelstelling, vermeld in paragraaf 1, tweede lid, 8°/1, alleen toegankelijk voor het VEKA, de Vlaamse Belastingdienst, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-915fff20ce85f1ea509c6954",
   "versionId": "1540864",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering kan nadere voorwaarden bepalen voor de gegevens die worden vrijgegeven en met betrekking tot welke gegevens de personen of instellingen, vermeld in het eerste en tweede lid, toegang hebben. De Vlaamse Regering bepaalt de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-915fff20ce85f1ea509c6954",
   "versionId": "1540864",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De Vlaamse Regering bepaalt de categorieën van persoonsgegevens die in de databank voor energiegebruik en energieproductie worden verwerkt."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-915fff20ce85f1ea509c6954",
   "versionId": "1540864",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-eb020533096177daaadc3140",
   "versionId": "1540864",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3. In afwijking van paragraaf 2 kan het VEKA in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor energiegebruik en energieproductie ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt de voorwaarden voor het gebruik van die gegevens."
  }
 ],
 "actor": {
  "text": "VEKA as controller; statutory public bodies, building owners and holders of real rights.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 12.5.1(2) restricts database access to listed actors, with a narrower group for the specified paragraph 1(8/1) purpose. A real-right holder may authorise a third party to consult and supplement data. Government sets data access, use and technical/organisational safeguards. Paragraph 3 permits VEKA to provide anonymised data for statistical or scientific purposes under its conditions.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.",
  "No direct database integration right for Flie; verify authorisation, access conditions and purpose. Anonymised research data are not unrestricted personal data.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-7cf65eddd6ef23384d538859 (context)

```text
§ 1. Het VEKA houdt een databank voor energiegebruik en energieproductie bij. De databank bevat gegevens met betrekking tot de gebouwen in het Vlaamse Gewest, hun ligging, hun verwarmingsinstallaties, de bijhorende energieopwekkingsinstallaties, en de energieproductie en het energieverbruik bij die gebouwen. De Vlaamse Regering bepaalt welke gegevens in die databank worden bijgehouden, doorgestuurd en opgenomen. Voor de unieke identificatie van de betrokken gebouweigenaars, huurders en houders van een zakelijk recht en van de personen op wie in het kader van deze databank verplichtingen rusten, kunnen de identificatiegegevens waaronder het ondernemingsnummer, het rijksregisternummer of het BIS-nummer, de naam en het adres opgevraagd en verwerkt worden.
De databank heeft de volgende doelstellingen:
1° de voorbereiding van het Vlaamse energie- en klimaatbeleid ondersteunen, en dat beleid monitoren en evalueren;
2° aan de rapporteringsvereisten inzake energie- en klimaat voldoen die in de federale, gewestelijke en Europese regelgeving zijn opgenomen;
3° de Vlaamse en Europese doelstellingen inzake energieen klimaatbeleid volgen;
4° data voor beleidsmatig wetenschappelijk onderzoek rond energie en klimaat aanleveren;
5° data voor communicatie en sensibilisering ter beschikking stellen;
6° informatievragen van derden over energie en klimaat beantwoorden;
7° de evolutie van de verduurzaming van de verwarming van het gebouwenpark volgen;
8° het volgen en handhaven van verplichtingen die aan installateurs, gebouweigenaars, huurders en houders van een zakelijk recht worden opgelegd voor de verwarmingsinstallaties in het gebouw;
8°/1 het volgen en handhaven van verplichtingen die aan afnemers, gebouweigenaars, erfpachters of opstalhouders worden opgelegd door of krachtens artikel 7.7.3;
8°/2 de verplichtingen volgen en handhaven die aan ondernemingen, niet-commerciële instellingen en publiekrechtelijke rechtspersonen wor-den opgelegd krachtens artikel 7.7.2;
9° energiefraude opsporen en detecteren;
10° de evolutie van hernieuwbaar en niet-hernieuwbaar energiegebruik van het residentiële en niet-residentiële gebouwenpark volgen;
11° de evolutie van hernieuwbare energieproductie van het residentiële en niet-residentiële gebouwenpark volgen;
12° gegevens ter beschikking stellen voor het opmaken van een energieprestatiecertificaat voor residentiële en niet-residentiële gebouwen;
13° de renovatieverplichting die aan gebouweigenaars, erfpachters of opstalhouders van residentiële en niet-residentiële gebouwen wordt opgelegd, volgen en handhaven;
14° de minimale eis voor het energieprestatielabel die aan gebouweigenaars, erfpachters of opstalhouders van residentiële en niet-residentiële gebouwen wordt opgelegd, bijsturen;
15° de verplichtingen volgen en handhaven voor energiedeskundigen, die gel-den bij de opmaak van een energieprestatiecertificaat voor niet-residenti-ele gebouwen.
```

### flemish-energy-decree-2009 p-915fff20ce85f1ea509c6954 (cited)

```text
§ 2. De gegevens in de databank voor energiegebruik en energieproductie zijn alleen toegankelijk voor de diensten van de Vlaamse overheid, de betrokken gemeente, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen.
In afwijking van het eerste lid, zijn de gegevens die in de databank worden verwerkt voor de doelstelling, vermeld in paragraaf 1, tweede lid, 8°/1, alleen toegankelijk voor het VEKA, de Vlaamse Belastingdienst, de gebouweigenaar en de betrokken houder van een zakelijk recht. Elke houder van een zakelijk recht kan een derde machtigen om de gegevens in de databank te raadplegen en aan te vullen.
De Vlaamse Regering kan nadere voorwaarden bepalen voor de gegevens die worden vrijgegeven en met betrekking tot welke gegevens de personen of instellingen, vermeld in het eerste en tweede lid, toegang hebben. De Vlaamse Regering bepaalt de voorwaarden voor de toegang, de verkrijging en het gebruik van de verwerkte gegevens. Ze bepaalt ook de algemene organisatorische en technische maatregelen die genomen worden om de kwaliteit, de vertrouwelijkheid en de veiligheid van de gegevens te garanderen.
De Vlaamse Regering bepaalt de categorieën van persoonsgegevens die in de databank voor energiegebruik en energieproductie worden verwerkt.
Het VEKA is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
```

### flemish-energy-decree-2009 p-eb020533096177daaadc3140 (context)

```text
§ 3. In afwijking van paragraaf 2 kan het VEKA in het kader van statistische en wetenschappelijke doeleinden geanonimiseerde gegevens uit de databank voor energiegebruik en energieproductie ter beschikking stellen van belanghebbende instanties. Het VEKA bepaalt de voorwaarden voor het gebruik van die gegevens.
```

### flemish-energy-decree-2009 p-7aa588bc5ffbf8b49bffbcea (context)

```text
§ 4. Met het oog op de wetenschappelijke en statistische verwerking ervan worden de gegevens gedurende een periode van vijftig jaar bewaard. Na die periode worden de persoonsgegevens geanonimiseerd.
In afwijking van het eerste lid wordt het rijksregisternummer of het BIS-nummer, vermeld in paragraaf 1, eerste lid, niet langer bewaard dan noodzakelijk voor de uitvoering en afwerking van de taken waarvoor het werd verzameld en verwerkt.
```

## lk-4840d547-abd7-4423-a4f6-516a830ed56d

- inputSha256: `22dafa8ac03a11fd4e80bd340b1cd5af79d7afdb6ba1a0cc5ec7377dfbf4c751`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-4840d547-abd7-4423-a4f6-516a830ed56d",
 "kind": "financial",
 "title": "Public administration building-energy reporting enforcement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-c62be3865430a1f96ce48a88",
   "versionId": "1540886",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§1. Als het VEKA vaststelt dat in strijd met artikel 12.3.1 de door de Vlaamse Regering vastgestelde verplichting om jaarlijks te rapporteren over de energieverbruiks- en productiegegevens en fysische kenmerken van de gebouwen in gebruik, eigendom, erfpacht of opstal van openbare besturen niet tijdig of niet waarheidsgetrouw werd gerespecteerd, kan het VEKA aan het openbaar bestuur op wie de verplichting rust een administratieve geldboete opleggen van 500 euro tot en met 50.000 euro."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-c62be3865430a1f96ce48a88",
   "versionId": "1540886",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA kan ook een nieuwe termijn vastleggen waarin de verplichtingen, vermeld in het eerste lid, moeten worden nageleefd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-c62be3865430a1f96ce48a88",
   "versionId": "1540886",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als het openbaar bestuur in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA het openbaar bestuur een administratieve geldboete opleggen in de vorm van een dwangsom. De voormelde dwangsom bedraagt 50 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden."
  }
 ],
 "actor": {
  "text": "Public administration subject to article 12.3.1 annual reporting duty.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.16(1) permits EUR 500–50,000 fine for late or inaccurate annual building energy and physical-characteristics reporting, may set a new deadline and may impose EUR 50/day coercive payment after continued default.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Public administration-specific; verify implementing duty and reporting scope, not a general contractor fine.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-6fc34a970760033eaa13d604 (context)

```text
§ 2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

### flemish-energy-decree-2009 p-c62be3865430a1f96ce48a88 (cited)

```text
§1. Als het VEKA vaststelt dat in strijd met artikel 12.3.1 de door de Vlaamse Regering vastgestelde verplichting om jaarlijks te rapporteren over de energieverbruiks- en productiegegevens en fysische kenmerken van de gebouwen in gebruik, eigendom, erfpacht of opstal van openbare besturen niet tijdig of niet waarheidsgetrouw werd gerespecteerd, kan het VEKA aan het openbaar bestuur op wie de verplichting rust een administratieve geldboete opleggen van 500 euro tot en met 50.000 euro.
Het VEKA kan ook een nieuwe termijn vastleggen waarin de verplichtingen, vermeld in het eerste lid, moeten worden nageleefd.
Als het openbaar bestuur in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA het openbaar bestuur een administratieve geldboete opleggen in de vorm van een dwangsom. De voormelde dwangsom bedraagt 50 euro per dag dat de termijn, vermeld in het tweede lid, wordt overschreden.
```

### flemish-energy-decree-2009 p-f8e4841e26f61d692e7076e2 (context)

```text
§2. De procedure, vermeld in artikel 13.4.8, is van overeenkomstige toepassing.
```

## lk-49c28c76-fae4-4862-aa8d-89324d7898d5

- inputSha256: `a77356e4b59cfd1df869d4b57d7d61b0bedb36e2512b461b8e109197f420adb3`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-49c28c76-fae4-4862-aa8d-89324d7898d5",
 "kind": "financial",
 "title": "Minimum EPC label enforcement and non-cumulation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1."
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro."
  }
 ],
 "actor": {
  "text": "Owner, real-right holder or user of a building subject to a minimum energy performance label.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.10(3/1/1) specifies EUR 500–200,000 for absence of a valid EPC with required label, with the stated hearing/summons condition and new compliance deadline. Further fines may follow continued default, with new deadlines until compliance. The fine cannot be cumulated with paragraph 2 or article 13.4.9/1 sanctions.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e11"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "The implementing minimum-label requirement and its applicability must be verified; not every building or EPC has that obligation.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (context)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-98d31684e3ee09b60910b22c (cited)

```text
§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2.
§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro.
In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro.
Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3.
§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een
minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen.
Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken.
Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan.
Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1.
§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro.
```

### flemish-energy-decree-2009 p-11dcd52568b9b8585b8b35a9 (context)

```text
§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing.
```

## lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6

- inputSha256: `92efd2af1b7e0e89a0be8d59904fe9021d9f6dea5abd57639e5ed85fe8d6c6ce`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-58d38ec8-dd4f-4f4d-9888-b791b7134ad6",
 "kind": "reference",
 "title": "EPB inaccurate reporting fine components and non-cumulation",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "20° 50 euro per afwijking van 1 m op de lengte van de circulatieleiding, met een maximum van 500 euro, bepaald op de wijze, vermeld in punt 2.9 van de bijlage bij dit decreet;"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "21° 10 euro per afwijking van 1 m2 voor elke eis voor technische installaties die niet gerapporteerd is, met een maximum van 1000 euro per eis voor technische installaties, bepaald op de wijze, vermeld in punt 2.10 van de bijlage bij dit decreet;"
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "22° 50 euro per afwijking van 1 m voor een circulatieleiding of combilus die niet gerapporteerd is, met een maximum van 1000 euro, bepaald op de wijze, vermeld in punt 2.11 van de bijlage bij dit decreet;"
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "23° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 2.12 van de bijlage bij dit decreet;"
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "24° 150 euro per niet-gerapporteerde ruimte waarvoor ventilatie-eisen gelden;"
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "25° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 2.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte."
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een in de EPB-aangifte vergeten schildeel kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3°, 5° en 21°."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de thermische isolatie van de constructie-elementen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, op grond van afwijkingen op het vlak van het K-peil, of krachtens het eerste lid, 2°, 3°, 5° en 21°."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de ventilatievoorzieningen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3° en 5°."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het K-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2°, 3° en 5°."
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een in de EPB-aangifte foutief opgegeven brutovloeroppervlakte kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 5°."
  },
  {
   "id": "e12",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de netto-energiebehoefte voor verwarming kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°."
  },
  {
   "id": "e13",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het E-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 3°."
  },
  {
   "id": "e14",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het S-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°."
  },
  {
   "id": "e15",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "De maximale boete bedraagt 10 euro per m® beschermd volume dat nieuw gebouwd wordt, gerenoveerd wordt of een functiewijziging ondergaat en bedraagt niet meer dan 20.000 euro."
  },
  {
   "id": "e16",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-4b635ddde11d70c6673968c4",
   "versionId": "1540876",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt."
  }
 ],
 "actor": {
  "text": "EPB reporter within article 13.4.7.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Assigned excerpt lists specific error-related components for circulation pipe length, omitted technical installations, unreported circulation pipe or combilus, S-level deviation, missing ventilation rooms and central heating generator installation efficiency. It also specifies non-cumulation rules for certain repeated effects of the same error, EUR 20,000 overall cap and minimum EUR 250 total before assessment.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e11",
   "e12",
   "e13",
   "e14",
   "e15",
   "e16"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "The excerpt starts at item 20 and is not the whole fine formula. The source renders the volume-cap unit as m®; do not silently correct it or use the EUR 10 per unit cap until the authentic annex and unit are checked. Annex calculation and preceding items remain necessary.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-1a262cc0187d1d6909e27ed9 (context)

```text
§ 1. Als bij controle blijkt dat de EPB-aangifte niet met de werkelijkheid overeenstemt, legt het VEKA tot vijf jaar na het indienen van de EPB-aangifte de verslaggever een administratieve geldboete op van :
1° 60 euro per afwijking van 1 W/K op het vlak van de thermische isolatie van de constructie-elementen en het K-peil, zoals bepaald in punt 2.1.1 en 2.1.2 van de bijlage die bij dit decreet is gevoegd;
2° 24 eurocent per afwijking van 1 MJ/jaar op het vlak van de globale energetische prestatie, zoals bepaald in punt 2.2 van de bijlage die bij dit decreet is gevoegd;
3° 48 eurocent per 1000 Kh en per m3 afwijking op het vlak van het risico op oververhitting, zoals bepaald in punt 2.3 van de bijlage die bij dit decreet is gevoegd;
4° 4 euro per afwijking van 1 m3/h op het vlak van de ventilatievoorzieningen, zoals bepaald in 2.4 van de bijlage bij dit decreet;
5° 86 eurocent per afwijking van 1 kWh/jaar op het vlak van de netto-energiebehoefte voor verwarming, zoals bepaald in punt 2.6 van de bijlage die bij dit decreet is gevoegd;
6° 10 euro per m2 niet-gerapporteerd schildeel, met een maximum van 500 euro per niet gerapporteerd schildeel;
7° 10 euro per m2 verschil tussen de in de EPB-aangifte opgegeven brutovloeroppervlakte en de bij de controle vastgestelde brutovloeroppervlakte, met een maximum van 500 euro, zoals bepaald in punt 2.5 van de bijlage die bij dit decreet is gevoegd;
8° 100 euro per afwijking van 1 m2 op het systeemrendement van ketels op gasvormige en vloeibare brandstof, bepaald op de wijze, vermeld in punt 2.7.1 van de bijlage bij dit decreet;
9° 15 euro per afwijking van 1 m2 op het systeemrendement elektrische bodem/ water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen en elektrische lucht/lucht warmtepompen, bepaald op de wijze, vermeld in punt 2.7.2 van de bijlage bij dit decreet;
10° 1,75 euro per afwijking van 1 W op het maximaal toegestaan vermogen voor directe elektrische verwarming, bepaald op de wijze, vermeld in punt 2.7.3 van de bijlage bij dit decreet;
11° 75 eurocent per afwijking van 1 W op het maximaal toegestaan vermogen voor elektrische warmwaterproductietoestellen, bepaald op de wijze, vermeld in punt 2.7.4 van de bijlage bij dit decreet;
12° 30 euro per afwijking van 1 m2.K/W op de isolatie van circulatieleidingen en combilussen, bepaald op de wijze, vermeld in punt 2.7.5 van de bijlage bij dit decreet;
13° 14 euro per afwijking van 1 m2 op het systeemrendement van ijswaterinstallaties, bepaald op de wijze, vermeld in punt 2.7.6 van de bijlage bij dit decreet;
14° 30 eurocent per afwijking van 1 %.m2 op het warmteterugwinrendement van centrale ventilatiesystemen, bepaald op de wijze, vermeld in punt 2.7.7, 1°, van de bijlage bij dit decreet;
15° 22 euro per afwijking van 1 m2 op de systeemfactor van centrale mechanische ventilatiesystemen, bepaald op de wijze, vermeld in punt 2.7.7, 2°, van de bijlage bij dit decreet;
16° 1,75 euro per afwijking van 1 W op het maximaal equivalente specifiek geïnstalleerd vermogen van verlichtingssystemen, bepaald op de wijze, vermeld in punt 2.7.8 van de bijlage bij dit decreet;
17° 2,5 euro per afwijking van 1 m2 op de eis betreffende de energieverbruiksmeters, bepaald op de wijze, vermeld in punt 2.7.9 van de bijlage bij dit decreet;
18° 100 euro per afwijking van 1 m2 op de systeemfactor van systemen van externe warmtelevering en alle andere opwekkers (andere dan ketels op gasvormige en vloeibare brandstof, elektrische bodem/water warmtepompen, elektrische water/water warmtepompen, elektrische lucht/water warmtepompen, elektrische lucht/lucht warmtepompen en systemen van externe warmtelevering), bepaald op de wijze, vermeld in punt 2.7.10 van de bijlage bij dit decreet;
19° 10 euro per m2 verschil tussen de oppervlakte van de ruimten waarin de eisen voor technische installaties gelden, die in de EPB-aangifte opgegeven is, en de waarde van de oppervlakte die bij controle vastgesteld is, met een maximum van 500 euro per eis voor technische installaties waarvoor de oppervlakte niet waarheidsgetrouw gerapporteerd is, bepaald op de wijze, vermeld in punt 2.8 van de bijlage bij dit decreet;
```

### flemish-energy-decree-2009 p-4b635ddde11d70c6673968c4 (cited)

```text
20° 50 euro per afwijking van 1 m op de lengte van de circulatieleiding, met een maximum van 500 euro, bepaald op de wijze, vermeld in punt 2.9 van de bijlage bij dit decreet;
21° 10 euro per afwijking van 1 m2 voor elke eis voor technische installaties die niet gerapporteerd is, met een maximum van 1000 euro per eis voor technische installaties, bepaald op de wijze, vermeld in punt 2.10 van de bijlage bij dit decreet;
22° 50 euro per afwijking van 1 m voor een circulatieleiding of combilus die niet gerapporteerd is, met een maximum van 1000 euro, bepaald op de wijze, vermeld in punt 2.11 van de bijlage bij dit decreet;
23° 1,5 euro per afwijking van 1 kWh op vlak van het S-peil, bepaald conform punt 2.12 van de bijlage bij dit decreet;
24° 150 euro per niet-gerapporteerde ruimte waarvoor ventilatie-eisen gelden;
25° 100 euro per afwijking van 1 m2 op het installatierendement van opwekkers voor centrale verwarming, bepaald op de wijze, vermeld in punt 2.7.11 van de bijlage bij dit decreet, en afgetopt op 25 euro per m2 brutovloeroppervlakte.
Een in de EPB-aangifte vergeten schildeel kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3°, 5° en 21°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de thermische isolatie van de constructie-elementen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, op grond van afwijkingen op het vlak van het K-peil, of krachtens het eerste lid, 2°, 3°, 5° en 21°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de ventilatievoorzieningen kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 1°, 2°, 3° en 5°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het K-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2°, 3° en 5°.
Een in de EPB-aangifte foutief opgegeven brutovloeroppervlakte kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 5°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot de netto-energiebehoefte voor verwarming kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het E-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 3°.
Een in de EPB-aangifte foutief opgegeven waarde met betrekking tot het S-peil kan geen aanleiding geven tot verdere beboeting krachtens het eerste lid, 2° en 3°.
De maximale boete bedraagt 10 euro per m® beschermd volume dat nieuw gebouwd wordt, gerenoveerd wordt of een functiewijziging ondergaat en bedraagt niet meer dan 20.000 euro.
Het VEKA vestigt de administratieve geldboete pas als de totale administratieve geldboete die opgelegd wordt op basis van dit artikel, ten minste 250 euro bedraagt.
```

### flemish-energy-decree-2009 p-f50126bd0cf867a5c1ac8b6c (context)

```text
§ 2. Voor EPB-aangiften met betrekking tot gebouwen waarvan de startverklaring in 2006 werd ingediend, bedraagt de administratieve geldboete slechts de helft van het bedrag dat op basis van § 1, eerste lid, is verschuldigd, met een minimum van 250 euro.
```

## lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a

- inputSha256: `5452d3d512f980e5c2b73d3a926f8b72abec570e724b7633a2a3ace370a70393`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-59d74758-68d9-4ad3-b7bd-ac93a79e3d3a",
 "kind": "financial",
 "title": "EPC transfer, availability and advertising sanctions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro."
  },
  {
   "id": "e4",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro."
  },
  {
   "id": "e5",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3."
  },
  {
   "id": "e6",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een"
  },
  {
   "id": "e7",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen."
  },
  {
   "id": "e8",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken."
  },
  {
   "id": "e9",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan."
  },
  {
   "id": "e10",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1."
  },
  {
   "id": "e11",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-98d31684e3ee09b60910b22c",
   "versionId": "1540880",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro."
  }
 ],
 "actor": {
  "text": "Owner/user, specified representative, instrumenting official or third party, as applicable.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 13.4.10(3), (3/1) and (3/2) distinguish failure to transfer or make a valid EPC available (EUR 500–5,000), advertising deficiencies (owner/user EUR 500–5,000; specified representative EUR 750–5,000), and specified instrumenting official or third-party obligations (EUR 250–5,000). Non-cumulation and hearing requirements apply as specified.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6",
   "e7",
   "e8",
   "e9",
   "e10",
   "e11"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Different actors and sanction predicates; verify article 11.2.2, actual representation and non-cumulation with paragraphs 2 and 3. Minimum-label sanction separately documented.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-60fe4db55083fa2bcfd7bdaf (context)

```text
§ 2. Als zou blijken dat de eigenaar of gebruiker van een gebouw die krachtens artikel 11.2.1, § 1, eerste lid, over een energieprestatiecertificaat moet beschikken, niet over een geldig energieprestatiecertificaat beschikt, legt het VEKA hem, op voorwaarde dat de eigenaar of gebruiker werd gehoord of naar behoren werd opgeroepen, een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Het VEKA kan een nieuwe termijn vastleggen waarbinnen de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting alsnog moet worden nageleefd.
Als de eigenaar of gebruiker van het gebouw bij het verstrijken van de termijn, vermeld in het tweede lid, nog steeds in gebreke blijft, legt het VEKA hem een nieuwe administratieve geldboete op als bedoeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting alsnog moet worden nageleefd. Deze procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, eerste lid, vastgestelde verplichting is voldaan.
```

### flemish-energy-decree-2009 p-98d31684e3ee09b60910b22c (cited)

```text
§ 3. Als bij toepassing van artikel 11.2.2 blijkt dat de eigenaar geen geldig energieprestatiecertificaat aan de koper heeft overgedragen of aan de huurder of de houder van een zakelijk recht ter beschikking gesteld heeft, en de betrokkene werd gehoord of naar behoren werd opgeroepen, legt het VEKA hem een administratieve geldboete op die niet lager is dan 500 euro, en niet hoger dan 5.000 euro.
Die administratieve geldboete kan niet worden gecumuleerd met de sanctie vermeld in § 2.
§ 3/1. Als bij de controle blijkt dat voor een te koop of te huur gesteld gebouw, of voor een gebouw waarop een zakelijk recht wordt gevestigd, waarvoor een energieprestatiecertificaat beschikbaar dient te zijn, de gegevens, vermeld in artikel 11.2.1, §3, eerste lid, niet worden vermeld in de publiciteit die wordt gemaakt, of indien het vermelde label of energiescore, het vermelde aandeel hernieuwbare energie of het label dat op basis daarvan bepaald is, het vermelde adres van het gebouw of de vermelde unieke code van het energieprestatiecertificaat niet met het inspectieprotocol overeenstemt, kan het VEKA de eigenaar of gebruiker een administratieve geldboete opleggen, die niet lager mag zijn dan 500 euro, noch hoger dan 5.000 euro.
In afwijking van het eerste lid legt het VEKA een administratieve geldboete op aan de opdrachthouder, lasthebber of gevolmachtigde als de eigenaar of gebruiker die opdrachthouder, lasthebber of gevolmachtigde gebruikte in het kader van het te koop of te huur stellen van het gebouw. De voormelde administratieve geldboete is niet lager dan 750 euro en niet hoger dan 5000 euro.
Die administratieve geldboete kan voor de eigenaar of gebruiker niet worden gecumuleerd met de sanctie, vermeld in paragraaf 2 of 3.
§3/1/1. Als zou blijken dat de eigenaar, de houder van een zakelijk recht of de gebruiker van een gebouw dat krachtens artikel 11.2.1, §1, vierde lid, een
minimaal energieprestatielabel moet behalen, niet over een geldig energieprestatiecertificaat met het vereiste energielabel beschikt, legt het VEKA een administratieve geldboete op die niet lager dan 500 euro, en niet hoger dan 200.000 euro is, op voorwaarde dat de eigenaar of gebruiker is gehoord of naar behoren is opgeroepen.
Het VEKA legt ook een nieuwe termijn vast waarin de voormelde eigenaar of gebruiker alsnog over een geldig energieprestatiecertificaat met het vereiste energielabel moet beschikken.
Als de natuurlijke persoon of de rechtspersoon nog altijd in gebreke blijft als de termijn, vermeld in het tweede lid, is verstreken, kan het VEKA hem of haar een nieuwe administratieve geldboete opleggen als vermeld in het eerste lid. Het VEKA legt ook een nieuwe termijn vast waarin de verplichting, vermeld in het eerste lid, alsnog moet worden nageleefd. De voormelde procedure wordt herhaald tot aan de op grond van artikel 11.2.1, §1, vierde lid, vastgestelde verplichting is voldaan.
Die administratieve geldboete kan niet worden gecumuleerd met de sancties, vermeld in paragraaf 2 of artikel 13.4.9/1.
§ 3/2. Indien blijkt dat de instrumenterende ambtenaar of een derde de hem op grond van artikel 11.2.2, § 3, opgelegde verplichtingen niet heeft nageleefd, en de betrokkene werd gehoord of naar behoren opgeroepen, dan kan het VEKA hem een administratieve geldboete opleggen die niet lager is dan 250 euro en niet hoger dan 5000 euro.
```

### flemish-energy-decree-2009 p-11dcd52568b9b8585b8b35a9 (context)

```text
§ 4. De procedure in artikel 13.4.8 is van overeenkomstige toepassing.
```

## lk-63d471b7-bd01-45e8-9159-969158ca08da

- inputSha256: `078a2966ae58b65570923865aca78d38553390acd408c5aec3dee3d02e9f637c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-63d471b7-bd01-45e8-9159-969158ca08da",
 "kind": "financial",
 "title": "EPB declaration form and content sanctions",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4819b631-7f3c-4896-8dbc-69b6f477665c"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-59bba2c9e71928c630db4b7f",
   "versionId": "1540875",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "§ 4. Als een EPB-aangifte niet voldoet aan de voorwaarden inzake vorm en inhoud die door de Vlaamse Regering werden vastgelegd met toepassing van artikel 11.1.13, maant het VEKA de verslaggever aan om binnen een gestelde termijn de betreffende verplichtingen na te leven."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-59bba2c9e71928c630db4b7f",
   "versionId": "1540875",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op. Die administratieve geldboete bedraagt 250 euro, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting moet worden nageleefd."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-decree-2009",
   "sourceSha256": "b3fe90b808925546237c7ea1400cac659e55c9f35eb7c4a3aae7b082676a7a2c",
   "passageId": "p-59bba2c9e71928c630db4b7f",
   "versionId": "1540875",
   "versionStart": "2026-03-21",
   "versionEnd": "",
   "quote": "Als de verslaggever bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 25 euro per dag dat de in het tweede lid vermelde termijn wordt overschreven."
  }
 ],
 "actor": {
  "text": "EPB reporter subject to article 13.4.5(4).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "After a VEKA notice and failure to comply by the set deadline, a nonconforming form/content declaration leads to a fine of EUR 250 plus EUR 1 per cubic metre of newly created protected volume as specified. VEKA sets a new deadline; continued default triggers EUR 25 per day beyond that deadline.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.",
  "Confirm article 11.1.13 requirements, newly created protected volume and exact renewal/renovation context. Do not equate reporter and declarant.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### flemish-energy-decree-2009 p-88239a82f772b5d5f2d196e5 (context)

```text
§ 3. Als een startverklaring of een voorafberekening laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 250 euro.
```

### flemish-energy-decree-2009 p-59bba2c9e71928c630db4b7f (cited)

```text
§ 4. Als een EPB-aangifte niet voldoet aan de voorwaarden inzake vorm en inhoud die door de Vlaamse Regering werden vastgelegd met toepassing van artikel 11.1.13, maant het VEKA de verslaggever aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op. Die administratieve geldboete bedraagt 250 euro, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarbinnen de betreffende verplichting moet worden nageleefd.
Als de verslaggever bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de verslaggever een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 25 euro per dag dat de in het tweede lid vermelde termijn wordt overschreven.
```

### flemish-energy-decree-2009 p-10d34c303408476458c499da (context)

```text
§ 5. Als een EPB-aangifte laattijdig of helemaal niet wordt ingediend, maant het VEKA de aangifteplichtige aan om binnen een gestelde termijn de betreffende verplichtingen na te leven.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op. Die administratieve geldboete bedraagt 1000 euro voor elke EPB-aangifte die niet of te laat is ingediend, vermeerderd met 1 euro per kubieke meter nieuw gecreëerd beschermd volume of bij renovatie of functiewijziging nieuw gecreëerd beschermd volume. Het VEKA legt ook een nieuwe termijn vast waarin de betreffende verplichting moet worden nageleefd. De maximale boete bedraagt 10.000 euro per EPB-aangifte die niet of te laat is ingediend.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het tweede lid, in gebreke blijft, legt het VEKA de aangifteplichtige een administratieve geldboete op in de vorm van een dwangsom. Die bedraagt 10 euro per dag dat de in het tweede lid vermelde termijn wordt overschreden.
Als de aangifteplichtige bij het verstrijken van de termijn, vermeld in het eerste lid, in gebreke blijft en uit een controle blijkt dat de EPB-eisen niet werden gerespecteerd, legt het VEKA, naast de administratieve geldboete, vermeld in het tweede lid, de aangifteplichtige een administratieve geldboete op die het dubbele bedraagt van de administratieve geldboete die berekend is volgens de bepalingen van artikel 13.4.6. Voor de bepaling van die administratieve geldboete worden daarbij de waarden die vastgesteld zijn in de EPB-aangifte, vervangen door de waarden vastgesteld bij controle.
```

