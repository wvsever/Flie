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
  "seconds": 8.8,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.6,
  "detail": "run by the remote factory executor at 92f6a0a54d18627ed884295cdf017bb5c30d7047"
 }
]
```

## lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015

- inputSha256: `e18c0d4459bca31e85eefe58272a2cfaebaae85cd07b3fcf8f252c7b39fa3fe5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e69b5b16-7c94-4d96-b9e5-4fd963ef5015",
 "kind": "reference",
 "title": "CLP Annex II 1.2.4: EUH066 skin warning",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-106f9f5a605d16125a55633d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken"
  }
 ],
 "actor": {
  "text": "Safety professional recording supplier label warnings.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Preserve EUH066 supplementary skin warning where assigned by supplier.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Consult full applicability criteria and SDS.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-bb86ebb53a2fbf949d5983c7 (context)

```text
SPECIALE VOORSCHRIFTEN VOOR DE ETIKETTERING EN VERPAKKING VAN BEPAALDE STOFFEN EN MENGSELS
De bijlage bestaat uit vijf delen.
— deel 1 bevat speciale voorschriften voor de etikettering van bepaalde ingedeelde stoffen en mengsels;
— deel 2 bevat de voorschriften voor nadere gevarenaanduidingen die op het etiket van bepaalde mengsels moeten worden aangebracht
— deel 3 bevat speciale voorschriften voor de verpakking;
— deel 4 bevat een speciaal voorschrift voor de etikettering van gewasbeschermingsmiddelen.
— deel 5 bevat een lijst van gevaarlijke stoffen en mengsels waarop artikel 29, lid 3, van toepassing is.
1. DEEL 1: AANVULLENDE GEVARENINFORMATIE
De aanduidingen in de punten 1.1 en 1.2 worden overeenkomstig artikel 25, lid 1, toegekend aan stoffen en mengsels die vanwege materiële, gezondheids- of milieugevaren worden ingedeeld.
1.1. Materiële eigenschappen
▼M19 —————
▼M4 —————
▼B
►M19 1.1.1. ◄ EUH014 — „Reageert heftig met water”
Stoffen en mengsels die heftig met water reageren, bijvoorbeeld acetylchloride, alkalimetalen, titaantetrachloride.
►M19 1.1.2. ◄ EUH018 — „Kan bij gebruik een ontvlambaar/ontplofbaar damp-luchtmengsel vormen”
Stoffen en mengsels die zelf niet als ontvlambaar zijn ingedeeld maar die ontvlambare/ontplofbare damp-luchtmengsels kunnen vormen. Voor stoffen kan dit het geval zijn bij gehalogeneerde koolwaterstoffen en voor mengsels kan dit het geval zijn als gevolg van een vluchtig ontvlambaar bestanddeel of als gevolg van het ontsnappen van een vluchtig niet-ontvlambaar bestanddeel.
►M19 1.1.3. ◄ EUH019 — „Kan ontplofbare peroxiden vormen”
Stoffen en mengsels die tijdens opslag peroxiden kunnen vormen, bijvoorbeeld diethylether, 1,4-dioxaan.
►M19 1.1.4. ◄ EUH044 — „Ontploffingsgevaar bij verwarming in afgesloten toestand”
```

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (cited)

```text
Stoffen en mengsels, als zodanig volgens punt 2.1 van bijlage I niet als ontplofbaar ingedeeld, die echter in de praktijk bij verhitting in voldoende afgesloten toestand explosief gedrag kunnen vertonen. Zo zullen met name bepaalde stoffen die bij verhitting in een stalen vat explosief ontleden, dit in een minder stevige verpakking niet doen.
1.2. Gezondheidseigenschappen
1.2.1. EUH029 — „Vormt giftig gas in contact met water”
Stoffen en mengsels die in contact met water of vochtige lucht een mogelijkerwijs gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1, 2 of 3 ontwikkelen, bijvoorbeeld aluminiumfosfide, fosforpentasulfide.
1.2.2. EUH031 — „Vormt giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 3 ontwikkelen, bijvoorbeeld natriumhypochloriet, bariumpolysulfide.
1.2.3. EUH032 — „Vormt zeer giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1 of 2 ontwikkelen, bijvoorbeeld cyaniden, natriumazide.
1.2.4. EUH066 — „Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken”
Stoffen en preparaten die reden kunnen geven tot bezorgdheid als gevolg van droge huid, schilferen of kloven maar niet voldoen aan de criteria voor huidirritatie in bijlage I, punt 3.2, op basis van:
— waarnemingen, of
— relevante aanwijzingen betreffende hun voorspelde effecten op de huid.
1.2.5. EUH070 — „Giftig bij oogcontact”
Stoffen of mengsels waarbij een oogirritatietest duidelijk wijst op systemische toxiciteit of leidt tot sterfte bij de proefdieren en dit waarschijnlijk wordt veroorzaakt door opname van de stof of het mengsel via de slijmvliezen van de ogen. De vermelding wordt ook gebruikt als er aanwijzingen zijn voor het optreden van systemische toxiciteit na oogcontact bij mensen.
De vermelding wordt ook gebruikt als een stof of mengsel een andere stof bevat die hiervoor is geëtiketteerd, als de concentratie van deze stof gelijk is aan of groter dan 0,1 %, tenzij anders aangegeven in deel 3 van bijlage VI.
1.2.6. EUH071 — „Bijtend voor de luchtwegen”
Stoffen en mengsels waarvoor gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit, naast de indeling voor toxiciteit bij inademing, berust op een bijtende werking, overeenkomstig bijlage I, punt 3.1.2.3.3 en noot 1 van tabel 3.1.3.
Stoffen en mengsels waarvoor, naast de indeling voor huidcorrosie, geen testgegevens over acute toxiciteit bij inademing beschikbaar zijn en die kunnen worden ingeademd.
2. DEEL 2: SPECIALE VOORSCHRIFTEN VOOR AANVULLENDE ETIKETTERINGSELEMENTEN VOOR BEPAALDE MENGSELS
▼M22
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (context)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

## lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016

- inputSha256: `edad89aa56b76d2d5e134a8941a541d177e59d6a1c5069af741e0ae8793666fe`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e69b5b17-7c94-4d96-b9e5-4fd963ef5016",
 "kind": "obligation",
 "title": "CLP Annex II 2.3: cement chromium-reduction packaging information",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-ffc0f3590158c7e51d0f438d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden."
  }
 ],
 "actor": {
  "text": "Supplier of cement or cement mixtures using reducing agents.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Include packaging date and appropriate storage conditions and duration on packaging when reducing agents are used.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Do not calculate a shelf life from the threshold; use supplier information and verify REACH Annex XVII entry 47 separately.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (context)

```text
Stoffen en mengsels, als zodanig volgens punt 2.1 van bijlage I niet als ontplofbaar ingedeeld, die echter in de praktijk bij verhitting in voldoende afgesloten toestand explosief gedrag kunnen vertonen. Zo zullen met name bepaalde stoffen die bij verhitting in een stalen vat explosief ontleden, dit in een minder stevige verpakking niet doen.
1.2. Gezondheidseigenschappen
1.2.1. EUH029 — „Vormt giftig gas in contact met water”
Stoffen en mengsels die in contact met water of vochtige lucht een mogelijkerwijs gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1, 2 of 3 ontwikkelen, bijvoorbeeld aluminiumfosfide, fosforpentasulfide.
1.2.2. EUH031 — „Vormt giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 3 ontwikkelen, bijvoorbeeld natriumhypochloriet, bariumpolysulfide.
1.2.3. EUH032 — „Vormt zeer giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1 of 2 ontwikkelen, bijvoorbeeld cyaniden, natriumazide.
1.2.4. EUH066 — „Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken”
Stoffen en preparaten die reden kunnen geven tot bezorgdheid als gevolg van droge huid, schilferen of kloven maar niet voldoen aan de criteria voor huidirritatie in bijlage I, punt 3.2, op basis van:
— waarnemingen, of
— relevante aanwijzingen betreffende hun voorspelde effecten op de huid.
1.2.5. EUH070 — „Giftig bij oogcontact”
Stoffen of mengsels waarbij een oogirritatietest duidelijk wijst op systemische toxiciteit of leidt tot sterfte bij de proefdieren en dit waarschijnlijk wordt veroorzaakt door opname van de stof of het mengsel via de slijmvliezen van de ogen. De vermelding wordt ook gebruikt als er aanwijzingen zijn voor het optreden van systemische toxiciteit na oogcontact bij mensen.
De vermelding wordt ook gebruikt als een stof of mengsel een andere stof bevat die hiervoor is geëtiketteerd, als de concentratie van deze stof gelijk is aan of groter dan 0,1 %, tenzij anders aangegeven in deel 3 van bijlage VI.
1.2.6. EUH071 — „Bijtend voor de luchtwegen”
Stoffen en mengsels waarvoor gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit, naast de indeling voor toxiciteit bij inademing, berust op een bijtende werking, overeenkomstig bijlage I, punt 3.1.2.3.3 en noot 1 van tabel 3.1.3.
Stoffen en mengsels waarvoor, naast de indeling voor huidcorrosie, geen testgegevens over acute toxiciteit bij inademing beschikbaar zijn en die kunnen worden ingeademd.
2. DEEL 2: SPECIALE VOORSCHRIFTEN VOOR AANVULLENDE ETIKETTERINGSELEMENTEN VOOR BEPAALDE MENGSELS
▼M22
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (cited)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (context)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

## lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017

- inputSha256: `6e7d6f1a2e89b9855b15f112cda920d443fea158c2197bc95565aaf95496f0f5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e69b5b18-7c94-4d96-b9e5-4fd963ef5017",
 "kind": "obligation",
 "title": "CLP Annex II 2.3: supplementary cement allergy warning",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-ffc0f3590158c7e51d0f438d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:"
  },
  {
   "id": "e2",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-ffc0f3590158c7e51d0f438d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken."
  }
 ],
 "actor": {
  "text": "Supplier of cement or cement mixtures.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Include EUH203 where the stated soluble chromium threshold is exceeded unless already classified and labelled H317 as specified.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Label provision is not permission to market or use cement above REACH restriction limits.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (context)

```text
Stoffen en mengsels, als zodanig volgens punt 2.1 van bijlage I niet als ontplofbaar ingedeeld, die echter in de praktijk bij verhitting in voldoende afgesloten toestand explosief gedrag kunnen vertonen. Zo zullen met name bepaalde stoffen die bij verhitting in een stalen vat explosief ontleden, dit in een minder stevige verpakking niet doen.
1.2. Gezondheidseigenschappen
1.2.1. EUH029 — „Vormt giftig gas in contact met water”
Stoffen en mengsels die in contact met water of vochtige lucht een mogelijkerwijs gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1, 2 of 3 ontwikkelen, bijvoorbeeld aluminiumfosfide, fosforpentasulfide.
1.2.2. EUH031 — „Vormt giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 3 ontwikkelen, bijvoorbeeld natriumhypochloriet, bariumpolysulfide.
1.2.3. EUH032 — „Vormt zeer giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1 of 2 ontwikkelen, bijvoorbeeld cyaniden, natriumazide.
1.2.4. EUH066 — „Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken”
Stoffen en preparaten die reden kunnen geven tot bezorgdheid als gevolg van droge huid, schilferen of kloven maar niet voldoen aan de criteria voor huidirritatie in bijlage I, punt 3.2, op basis van:
— waarnemingen, of
— relevante aanwijzingen betreffende hun voorspelde effecten op de huid.
1.2.5. EUH070 — „Giftig bij oogcontact”
Stoffen of mengsels waarbij een oogirritatietest duidelijk wijst op systemische toxiciteit of leidt tot sterfte bij de proefdieren en dit waarschijnlijk wordt veroorzaakt door opname van de stof of het mengsel via de slijmvliezen van de ogen. De vermelding wordt ook gebruikt als er aanwijzingen zijn voor het optreden van systemische toxiciteit na oogcontact bij mensen.
De vermelding wordt ook gebruikt als een stof of mengsel een andere stof bevat die hiervoor is geëtiketteerd, als de concentratie van deze stof gelijk is aan of groter dan 0,1 %, tenzij anders aangegeven in deel 3 van bijlage VI.
1.2.6. EUH071 — „Bijtend voor de luchtwegen”
Stoffen en mengsels waarvoor gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit, naast de indeling voor toxiciteit bij inademing, berust op een bijtende werking, overeenkomstig bijlage I, punt 3.1.2.3.3 en noot 1 van tabel 3.1.3.
Stoffen en mengsels waarvoor, naast de indeling voor huidcorrosie, geen testgegevens over acute toxiciteit bij inademing beschikbaar zijn en die kunnen worden ingeademd.
2. DEEL 2: SPECIALE VOORSCHRIFTEN VOOR AANVULLENDE ETIKETTERINGSELEMENTEN VOOR BEPAALDE MENGSELS
▼M22
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (cited)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (context)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

## lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018

- inputSha256: `4d6eaa38e551dfc219c111f625f474cc74de52a1b89a950d00a91999dcfb24a4`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018",
 "kind": "obligation",
 "title": "CLP Annex II 2.4: isocyanate supplementary warning",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-ffc0f3590158c7e51d0f438d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:"
  },
  {
   "id": "e2",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-ffc0f3590158c7e51d0f438d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bevat isocyanaten. Kan een allergische reactie veroorzaken."
  }
 ],
 "actor": {
  "text": "Supplier of mixtures containing isocyanates.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Include EUH204 unless the information is already indicated on the label.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Separate from REACH diisocyanate training restrictions; verify those independently.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (context)

```text
Stoffen en mengsels, als zodanig volgens punt 2.1 van bijlage I niet als ontplofbaar ingedeeld, die echter in de praktijk bij verhitting in voldoende afgesloten toestand explosief gedrag kunnen vertonen. Zo zullen met name bepaalde stoffen die bij verhitting in een stalen vat explosief ontleden, dit in een minder stevige verpakking niet doen.
1.2. Gezondheidseigenschappen
1.2.1. EUH029 — „Vormt giftig gas in contact met water”
Stoffen en mengsels die in contact met water of vochtige lucht een mogelijkerwijs gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1, 2 of 3 ontwikkelen, bijvoorbeeld aluminiumfosfide, fosforpentasulfide.
1.2.2. EUH031 — „Vormt giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 3 ontwikkelen, bijvoorbeeld natriumhypochloriet, bariumpolysulfide.
1.2.3. EUH032 — „Vormt zeer giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1 of 2 ontwikkelen, bijvoorbeeld cyaniden, natriumazide.
1.2.4. EUH066 — „Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken”
Stoffen en preparaten die reden kunnen geven tot bezorgdheid als gevolg van droge huid, schilferen of kloven maar niet voldoen aan de criteria voor huidirritatie in bijlage I, punt 3.2, op basis van:
— waarnemingen, of
— relevante aanwijzingen betreffende hun voorspelde effecten op de huid.
1.2.5. EUH070 — „Giftig bij oogcontact”
Stoffen of mengsels waarbij een oogirritatietest duidelijk wijst op systemische toxiciteit of leidt tot sterfte bij de proefdieren en dit waarschijnlijk wordt veroorzaakt door opname van de stof of het mengsel via de slijmvliezen van de ogen. De vermelding wordt ook gebruikt als er aanwijzingen zijn voor het optreden van systemische toxiciteit na oogcontact bij mensen.
De vermelding wordt ook gebruikt als een stof of mengsel een andere stof bevat die hiervoor is geëtiketteerd, als de concentratie van deze stof gelijk is aan of groter dan 0,1 %, tenzij anders aangegeven in deel 3 van bijlage VI.
1.2.6. EUH071 — „Bijtend voor de luchtwegen”
Stoffen en mengsels waarvoor gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit, naast de indeling voor toxiciteit bij inademing, berust op een bijtende werking, overeenkomstig bijlage I, punt 3.1.2.3.3 en noot 1 van tabel 3.1.3.
Stoffen en mengsels waarvoor, naast de indeling voor huidcorrosie, geen testgegevens over acute toxiciteit bij inademing beschikbaar zijn en die kunnen worden ingeademd.
2. DEEL 2: SPECIALE VOORSCHRIFTEN VOOR AANVULLENDE ETIKETTERINGSELEMENTEN VOOR BEPAALDE MENGSELS
▼M22
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (cited)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (context)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

## lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019

- inputSha256: `372c15148872c01f0650fa893205fdb7e93c2952150a626978a385f04a73fc85`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019",
 "kind": "reference",
 "title": "CLP Annex II 2.8: sensitising substances supplementary labelling",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-899ba0dd3f34f17e0d10ad56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof."
  }
 ],
 "actor": {
  "text": "Supplier responsible for mixture labels.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Consult the substance-specific EUH208 omission when labelling under point 2.4 or 2.5.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Not a general omission of sensitiser warnings; read full provisions.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (context)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (cited)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

### eu-clp-regulation-1272-2008 p-b859f2b7816a2246894d8802 (context)

```text
Op het etiket van mengsels die niet als gevaarlijk zijn ingedeeld maar die de volgende stoffen bevatten:
▼M2
— ≥ 0,1 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1 of 1B, inhalatieallergeen van categorie 1 of 1B of kankerverwekkende stof van categorie 2, of
— ≥ 0,01 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1A of inhalatieallergeen van categorie 1A, of
▼M19
— ≥ een tiende van de specifieke concentratiegrens voor een stof die is ingedeeld als huidallergeen of inhalatieallergeen met een specifieke concentratiegrens, of
▼B
— 0,1 % of meer van een stof die is ingedeeld als giftig voor de voortplanting van categorie 1A, 1B of 2, of voor effecten op of via lactatie; of
— een of meer stoffen in een afzonderlijke concentratie van ≥ 1 gewichtsprocent voor niet-gasvormige mengsels en van ≥ 0,2 volumeprocent voor gasvormige mengsels die
— zijn ingedeeld wegens andere gevaren voor de gezondheid of het milieu; of
— waarvoor in de Gemeenschap grenswaarden voor beroepsmatige blootstelling zijn vastgesteld.
▼M32
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2; of
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor het milieu van categorie 2.
▼B
wordt de volgende vermelding aangebracht:
EUH210 — „Veiligheidsinformatieblad op verzoek verkrijgbaar”.
2.11. Aerosolen
Opgemerkt zij dat aerosolen ook onderworpen zijn aan de bepalingen voor het kenmerken overeenkomstig punt 2.2 en punt 2.3 van de bijlage bij Richtlijn 75/324/EEG.
▼M22
```

## lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d

- inputSha256: `efc75be226137b899e15da6aa57d4a80266e9e787798690a793be3320c5fff03`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e69b5b1e-7c94-4d96-b9e5-4fd963ef501d",
 "kind": "obligation",
 "title": "CLP Annex II Part 5: ready-mixed cement and wet concrete label copy",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-405745b0e3832d4c8d0ce39b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Stortklaar cement en beton in natte toestand gaan vergezeld van een afschrift van de etiketteringselementen overeenkomstig artikel 17."
  }
 ],
 "actor": {
  "text": "Supplier of ready-mixed cement and wet concrete within Article 29(3).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Accompany qualifying delivered material with a copy of Article 17 labelling elements.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Verify application dates and scope; a delivery ticket or digital record is not automatically sufficient unless all applicable requirements are met.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-fe3675b2482262ca67eefc32 (context)

```text
e) op het moment van navullen is de leverancier ter plaatse beschikbaar voor onderhoud en onmiddellijke bijstand, inclusief noodhulp;
f) de navulpunten kunnen alleen buitenshuis en buiten de kantooruren worden uitgebaat als er onmiddellijke hulp kan worden geboden;
g) de via een navulpunt verstrekte stoffen of mengsels reageren niet met elkaar op een wijze die de klanten of het personeel in gevaar kan brengen;
h) het personeel van de leverancier krijgt een passende opleiding om de veiligheidsrisico’s voor consumenten, professionele gebruikers en zichzelf tot een minimum te beperken;
i) voor elke navulverpakking wordt er voldaan aan de in titel III van deze verordening vastgestelde voorschriften inzake de voorlichting over gevaren in de vorm van etikettering;
j) voor elke navulverpakking wordt er voldaan aan de in titel IV van deze verordening vastgestelde voorschriften inzake verpakking;
k) gevaarlijke stoffen of mengsels worden niet verstrekt via een navulpunt indien is voldaan aan de criteria voor indeling in een van de volgende gevarenklassen of onderverdelingen:
i) acute toxiciteit, alle categorieën;
ii) specifieke doelorgaantoxiciteit bij eenmalige blootstelling, alle categorieën;
iii) specifieke doelorgaantoxiciteit bij herhaalde blootstelling, alle categorieën;
iv) huidcorrosie, categorie 1, alle subcategorieën;
v) ernstig oogletsel, categorie 1;
vi) sensibilisatie van de luchtwegen, alle categorieën;
vii) sensibilisatie van de huid, alle categorieën;
viii) aspiratiegevaar;
ix) mutageniteit in geslachtscellen, alle categorieën;
x) kankerverwekkendheid, alle categorieën;
xi) voortplantingstoxiciteit, alle categorieën;
xii) ontvlambare gassen, alle categorieën;
xiii) ontvlambare vloeistoffen, categorieën 1 en 2;
```

### eu-clp-regulation-1272-2008 p-405745b0e3832d4c8d0ce39b (cited)

```text
xiv) ontvlambare vaste stoffen, alle categorieën;
xv) hormoonontregelende werking met gevolgen voor de menselijke gezondheid, alle categorieën;
xvi) hormoonontregelende werking met gevolgen voor het milieu, alle categorieën;
xvii) persistent, bioaccumulerend en toxisch;
xviii) zeer persistent en zeer bioaccumulerend;
xix) persistent, mobiel en toxisch;
xx) zeer persistent en zeer mobiel.
In afwijking van punt a) mag één enkel etiket op het navulpunt worden gebruikt voor verschillende stoffen of mengsels waarvoor de in artikel 17, lid 1, bedoelde etiketteringselementen identiek zijn, mits het etiket duidelijk de naam vermeldt van elke stof of elk mengsel waarop het van toepassing is.
▼B
4. DEEL 4: SPECIAAL VOORSCHRIFT VOOR DE ETIKETTERING VAN GEWASBESCHERMINGSMIDDELEN
Onverminderd de overeenkomstig artikel 16 van Richtlijn 91/414/EEG en bijlage V bij die richtlijn te verstrekken informatie moet in de etikettering van onder die richtlijn vallende gewasbeschermingsmiddelen de volgende zin worden opgenomen:
EUH401 — „Volg de gebruiksaanwijzing om gevaar voor de menselijke gezondheid en het milieu te voorkomen”.
▼M37
DEEL 5: GEVAARLIJKE STOFFEN EN MENGSELS WAAROP ARTIKEL 29, LID 3, VAN TOEPASSING IS
Stortklaar cement en beton in natte toestand gaan vergezeld van een afschrift van de etiketteringselementen overeenkomstig artikel 17.
Voor een stof die of mengsel dat in een tankstation wordt geleverd en rechtstreeks in een houder wordt gepompt die integrerend deel uitmaakt van een voertuig en waaruit de stof of het mengsel normaliter niet wordt verwijderd, worden de in artikel 17 bedoelde etiketteringselementen op een zichtbare plaats op de desbetreffende pomp aangebracht. Wanneer voertuigbrandstoffen in een tankstation in draagbare houders worden gepompt die bestemd zijn om brandstof te bevatten, zijn de in artikel 17 bedoelde etiketteringselementen niet alleen zichtbaar op de pomp aangebracht maar wordt een fysieke kopie ervan ook op de houders aangebracht.
▼B
BIJLAGE III
LIJST VAN GEVARENAANDUIDINGEN, AANVULLENDE GEVARENAANDUIDINGEN EN AANVULLENDE ETIKETTERINGSELEMENTEN
1. Deel 1: gevarenaanduidingen
```

### eu-clp-regulation-1272-2008 p-d8b472b8b264f6a18d27c7a8 (context)

```text
▼M2
De gevarenaanduidingen worden gebruikt overeenkomstig de delen 2, 3, 4 en 5 van bijlage I.
Bij de keuze van de gevarenaanduidingen overeenkomstig de artikelen 21 en 27 mogen de leveranciers de in deze bijlage opgenomen gecombineerde gevarenaanduidingen gebruiken.
Overeenkomstig artikel 27 kunnen de volgende voorrangsbeginselen voor de gevarenaanduidingen op het etiket worden gehanteerd:
a) als de gevarenaanduiding H410 „Zeer giftig voor in het water levende organismen, met langdurige gevolgen” wordt toegekend, mag de gevarenaanduiding H400 „Zeer giftig voor in het water levende organismen” worden weggelaten;
▼M12
b) als de gevarenaanduiding H314 „Veroorzaakt ernstige brandwonden en oogletsel” wordt toegekend, mag de gevarenaanduiding H318 „Veroorzaakt ernstig oogletsel” worden weggelaten;
▼M32
c) als de gevarenaanduiding EUH441 „Sterke accumulatie in het milieu en levende organismen, met inbegrip van mensen” wordt toegekend, mag de gevarenaanduiding EUH440 „Accumulatie in het milieu en levende organismen, met inbegrip van mensen” worden weggelaten;
d) als de gevarenaanduiding EUH451 „Kan zeer langdurige en diffuse verontreiniging van watervoorraden veroorzaken” wordt toegekend, mag de gevarenaanduiding EUH450 „Kan langdurige en diffuse verontreiniging van watervoorraden veroorzaken” worden weggelaten.
▼M2
De gecombineerde gevarenaanduidingen van tabel 1.2 mogen worden gebruikt om de toedienings- of blootstellingsroute aan te geven.
▼B
Tabel 1.1
Gevarenaanduidingen voor materiële gevaren
▼M2 —————
▼B
H200 ►M2 ◄ | Taal | 2.1 — Ontplofbare stoffen, instabiel
| BG | Нестабилен експлозив.
| ES | Explosivo inestable.
```

## lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107

- inputSha256: `34ed157f67c80d258c507dedef2019fbf4fe2976fc002a42be65272747c3a802`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f7ac6c08-8d95-4ea7-aaf6-3ae074f06107",
 "kind": "obligation",
 "title": "CLP Annex II 2.2: cyanoacrylate adhesive supplementary label",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-ffc0f3590158c7e51d0f438d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:"
  },
  {
   "id": "e2",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-ffc0f3590158c7e51d0f438d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden."
  },
  {
   "id": "e3",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-ffc0f3590158c7e51d0f438d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd."
  }
 ],
 "actor": {
  "text": "Supplier of cyanoacrylate adhesive.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Include EUH202 on the immediate packaging label and provide appropriate precautionary statements with the packaging.",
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
  "Use current official language wording; verify applicable conditions.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (context)

```text
Stoffen en mengsels, als zodanig volgens punt 2.1 van bijlage I niet als ontplofbaar ingedeeld, die echter in de praktijk bij verhitting in voldoende afgesloten toestand explosief gedrag kunnen vertonen. Zo zullen met name bepaalde stoffen die bij verhitting in een stalen vat explosief ontleden, dit in een minder stevige verpakking niet doen.
1.2. Gezondheidseigenschappen
1.2.1. EUH029 — „Vormt giftig gas in contact met water”
Stoffen en mengsels die in contact met water of vochtige lucht een mogelijkerwijs gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1, 2 of 3 ontwikkelen, bijvoorbeeld aluminiumfosfide, fosforpentasulfide.
1.2.2. EUH031 — „Vormt giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 3 ontwikkelen, bijvoorbeeld natriumhypochloriet, bariumpolysulfide.
1.2.3. EUH032 — „Vormt zeer giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1 of 2 ontwikkelen, bijvoorbeeld cyaniden, natriumazide.
1.2.4. EUH066 — „Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken”
Stoffen en preparaten die reden kunnen geven tot bezorgdheid als gevolg van droge huid, schilferen of kloven maar niet voldoen aan de criteria voor huidirritatie in bijlage I, punt 3.2, op basis van:
— waarnemingen, of
— relevante aanwijzingen betreffende hun voorspelde effecten op de huid.
1.2.5. EUH070 — „Giftig bij oogcontact”
Stoffen of mengsels waarbij een oogirritatietest duidelijk wijst op systemische toxiciteit of leidt tot sterfte bij de proefdieren en dit waarschijnlijk wordt veroorzaakt door opname van de stof of het mengsel via de slijmvliezen van de ogen. De vermelding wordt ook gebruikt als er aanwijzingen zijn voor het optreden van systemische toxiciteit na oogcontact bij mensen.
De vermelding wordt ook gebruikt als een stof of mengsel een andere stof bevat die hiervoor is geëtiketteerd, als de concentratie van deze stof gelijk is aan of groter dan 0,1 %, tenzij anders aangegeven in deel 3 van bijlage VI.
1.2.6. EUH071 — „Bijtend voor de luchtwegen”
Stoffen en mengsels waarvoor gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit, naast de indeling voor toxiciteit bij inademing, berust op een bijtende werking, overeenkomstig bijlage I, punt 3.1.2.3.3 en noot 1 van tabel 3.1.3.
Stoffen en mengsels waarvoor, naast de indeling voor huidcorrosie, geen testgegevens over acute toxiciteit bij inademing beschikbaar zijn en die kunnen worden ingeademd.
2. DEEL 2: SPECIALE VOORSCHRIFTEN VOOR AANVULLENDE ETIKETTERINGSELEMENTEN VOOR BEPAALDE MENGSELS
▼M22
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (cited)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (context)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

## lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108

- inputSha256: `560ccd92ff626f60b72d969e7af79630b7831a6fccf0e54b6aed435b1bda9aab`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f7ac6c09-8d95-4ea7-aaf6-3ae074f06108",
 "kind": "obligation",
 "title": "CLP Annex II 2.5: epoxy supplementary warning",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-ffc0f3590158c7e51d0f438d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:"
  }
 ],
 "actor": {
  "text": "Supplier of mixtures containing qualifying epoxy compounds.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Apply the supplementary statement required by Annex II 2.5 unless the information already appears on the label.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "The statement itself follows in the adjacent passage; see separate wording reference. Not an exemption from SDS or workplace risk assessment.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (context)

```text
Stoffen en mengsels, als zodanig volgens punt 2.1 van bijlage I niet als ontplofbaar ingedeeld, die echter in de praktijk bij verhitting in voldoende afgesloten toestand explosief gedrag kunnen vertonen. Zo zullen met name bepaalde stoffen die bij verhitting in een stalen vat explosief ontleden, dit in een minder stevige verpakking niet doen.
1.2. Gezondheidseigenschappen
1.2.1. EUH029 — „Vormt giftig gas in contact met water”
Stoffen en mengsels die in contact met water of vochtige lucht een mogelijkerwijs gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1, 2 of 3 ontwikkelen, bijvoorbeeld aluminiumfosfide, fosforpentasulfide.
1.2.2. EUH031 — „Vormt giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 3 ontwikkelen, bijvoorbeeld natriumhypochloriet, bariumpolysulfide.
1.2.3. EUH032 — „Vormt zeer giftig gas in contact met zuren”
Stoffen en mengsels die met zuren reageren en daarbij een gevaarlijke hoeveelheid gas dat voor acute toxiciteit is ingedeeld in categorie 1 of 2 ontwikkelen, bijvoorbeeld cyaniden, natriumazide.
1.2.4. EUH066 — „Herhaalde blootstelling kan een droge of een gebarsten huid veroorzaken”
Stoffen en preparaten die reden kunnen geven tot bezorgdheid als gevolg van droge huid, schilferen of kloven maar niet voldoen aan de criteria voor huidirritatie in bijlage I, punt 3.2, op basis van:
— waarnemingen, of
— relevante aanwijzingen betreffende hun voorspelde effecten op de huid.
1.2.5. EUH070 — „Giftig bij oogcontact”
Stoffen of mengsels waarbij een oogirritatietest duidelijk wijst op systemische toxiciteit of leidt tot sterfte bij de proefdieren en dit waarschijnlijk wordt veroorzaakt door opname van de stof of het mengsel via de slijmvliezen van de ogen. De vermelding wordt ook gebruikt als er aanwijzingen zijn voor het optreden van systemische toxiciteit na oogcontact bij mensen.
De vermelding wordt ook gebruikt als een stof of mengsel een andere stof bevat die hiervoor is geëtiketteerd, als de concentratie van deze stof gelijk is aan of groter dan 0,1 %, tenzij anders aangegeven in deel 3 van bijlage VI.
1.2.6. EUH071 — „Bijtend voor de luchtwegen”
Stoffen en mengsels waarvoor gegevens beschikbaar zijn waaruit blijkt dat de toxiciteit, naast de indeling voor toxiciteit bij inademing, berust op een bijtende werking, overeenkomstig bijlage I, punt 3.1.2.3.3 en noot 1 van tabel 3.1.3.
Stoffen en mengsels waarvoor, naast de indeling voor huidcorrosie, geen testgegevens over acute toxiciteit bij inademing beschikbaar zijn en die kunnen worden ingeademd.
2. DEEL 2: SPECIALE VOORSCHRIFTEN VOOR AANVULLENDE ETIKETTERINGSELEMENTEN VOOR BEPAALDE MENGSELS
▼M22
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (cited)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (context)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

## lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a

- inputSha256: `c2a51d945c6ec2e72c491258706e36d9b72f771b749b95814f9abc438d0992e6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f7ac6c0b-8d95-4ea7-aaf6-3ae074f0610a",
 "kind": "obligation",
 "title": "CLP Annex II 2.8: sensitiser warning on otherwise non-sensitising mixture",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-899ba0dd3f34f17e0d10ad56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:"
  },
  {
   "id": "e2",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-899ba0dd3f34f17e0d10ad56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken."
  }
 ],
 "actor": {
  "text": "Supplier of qualifying non-sensitising classified mixtures.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Include EUH208 naming the sensitising substance where the stated Annex I table 3.4.6 conditions apply.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Read point 2.8 omission and other labelling conditions; not independent classification.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (context)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (cited)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

### eu-clp-regulation-1272-2008 p-b859f2b7816a2246894d8802 (context)

```text
Op het etiket van mengsels die niet als gevaarlijk zijn ingedeeld maar die de volgende stoffen bevatten:
▼M2
— ≥ 0,1 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1 of 1B, inhalatieallergeen van categorie 1 of 1B of kankerverwekkende stof van categorie 2, of
— ≥ 0,01 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1A of inhalatieallergeen van categorie 1A, of
▼M19
— ≥ een tiende van de specifieke concentratiegrens voor een stof die is ingedeeld als huidallergeen of inhalatieallergeen met een specifieke concentratiegrens, of
▼B
— 0,1 % of meer van een stof die is ingedeeld als giftig voor de voortplanting van categorie 1A, 1B of 2, of voor effecten op of via lactatie; of
— een of meer stoffen in een afzonderlijke concentratie van ≥ 1 gewichtsprocent voor niet-gasvormige mengsels en van ≥ 0,2 volumeprocent voor gasvormige mengsels die
— zijn ingedeeld wegens andere gevaren voor de gezondheid of het milieu; of
— waarvoor in de Gemeenschap grenswaarden voor beroepsmatige blootstelling zijn vastgesteld.
▼M32
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2; of
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor het milieu van categorie 2.
▼B
wordt de volgende vermelding aangebracht:
EUH210 — „Veiligheidsinformatieblad op verzoek verkrijgbaar”.
2.11. Aerosolen
Opgemerkt zij dat aerosolen ook onderworpen zijn aan de bepalingen voor het kenmerken overeenkomstig punt 2.2 en punt 2.3 van de bijlage bij Richtlijn 75/324/EEG.
▼M22
```

## lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b

- inputSha256: `6d4ff9ca765703d890f56fe3b11be7534c0668050aa238c9cb140554245469e6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f7ac6c0c-8d95-4ea7-aaf6-3ae074f0610b",
 "kind": "obligation",
 "title": "CLP Annex II 2.8: additional sensitiser names",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-clp-regulation-1272-2008",
   "sourceSha256": "7cfd944454ce40753febb7f30a870d0fb631b134a28f390ae042d099d996800d",
   "passageId": "p-899ba0dd3f34f17e0d10ad56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld."
  }
 ],
 "actor": {
  "text": "Supplier of qualifying sensitising mixtures.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Include the names of additional sensitising substances meeting the specified concentration criteria.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Read complete point 2.8 and other applicable requirements; preserve supplier identity information.",
  "Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."
 ]
}
```

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (context)

```text
De vermeldingen in de punten 2.1 tot en met 2.10 en 2.12 worden toegekend aan mengsels overeenkomstig artikel 25, lid 6.
▼B
2.1. Loodhoudende mengsels
Op het etiket van de verpakking van verven en vernissen met een volgens ISO-norm 6503/1984 vastgesteld totaal loodgehalte van meer dan 0,15 % (uitgedrukt in gewicht van het metaal) van het totale gewicht van het mengsel, wordt de volgende vermelding aangebracht:
EUH201 — „Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen.”
Bij verpakkingen met een inhoud van minder dan 125 ml luidt de vermelding als volgt:
EUH201A — „Let op! Bevat lood.”.
2.2. Mengsels die cyanoacrylaat bevatten
Op het etiket van de verpakking die lijm op basis van cyanoacrylaat direct omsluit, wordt de volgende vermelding aangebracht:
EUH202 — „Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden huid en oogleden aan elkaar. Buiten het bereik van kinderen houden.”.
Bij de verpakking dienen passende veiligheidsaanbevelingen te worden gevoegd.
2.3. Cement en cementmengsels
Tenzij cement of cementmengsels al zijn ingedeeld en geëtiketteerd als sensibiliserende stof met de gevarenaanduiding H317, „Kan een allergische huidreactie veroorzaken”, wordt op het etiket van de verpakking van cement en cementmengsels met een hoeveelheid oplosbaar zeswaardig chroom van meer dan 0,0002 % van het totale drooggewicht van het cement de volgende vermelding aangebracht:
EUH203 — „Bevat zeswaardig chroom. Kan een allergische reactie veroorzaken.”
Indien reductiemiddelen worden gebruikt, wordt op de verpakking van het cement of de cementmengsels de verpakkingsdatum vermeld en informatie gegeven over de juiste opslagomstandigheden en opslagduur om de activiteit van het reductiemiddel in stand te houden en het gehalte aan oplosbaar zeswaardig chroom onder de 0,0002 % te houden.
2.4. Mengsels die isocyanaten bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
EUH204 — „Bevat isocyanaten. Kan een allergische reactie veroorzaken.”
2.5. Mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van ten hoogste 700 bevatten
Tenzij dit al op het etiket van de verpakking van mengsels die epoxyverbindingen met een gemiddeld molecuulgewicht van 700 of lager bevatten, is aangegeven, wordt de volgende vermelding aangebracht:
```

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (cited)

```text
EUH205 — „Bevat epoxyverbindingen. Kan een allergische reactie veroorzaken.”
2.6. Aan het grote publiek verkochte mengsels die actief chloor bevatten
Op het etiket van de verpakking van preparaten die meer dan 1 % actief chloor bevatten, wordt de volgende vermelding aangebracht:
EUH206 — „Let op! Niet in combinatie met andere producten gebruiken; er kunnen gevaarlijke gassen (chloor) vrijkomen.”
2.7. Mengsels die cadmium(legeringen) bevatten en die bestemd zijn om te worden gebruikt voor het lassen en solderen
Op het etiket van de verpakking van dergelijke mengsels wordt de volgende vermelding aangebracht:
EUH207 — „Let op! Bevat cadmium. Bij het gebruik ontwikkelen zich gevaarlijke dampen. Zie de aanwijzingen van de fabrikant. Neem de veiligheidsvoorschriften in acht.”
▼M2
2.8 Mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten
Op het etiket van de verpakking van niet als sensibiliserend ingedeelde mengsels die ten minste één als sensibiliserend ingedeelde stof bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de volgende vermelding aangebracht:
EUH208 — „Bevat (naam van de sensibiliserende stof). Kan een allergische reactie veroorzaken.”
Op het etiket van als sensibiliserend ingedeelde mengsels die naast de stof op grond waarvan het mengsel is ingedeeld, een of meer andere als sensibiliserend ingedeelde stoffen bevatten in een concentratie gelijk aan of groter dan de in tabel 3.4.6 van bijlage I aangegeven concentratie, wordt de naam van die stof(fen) vermeld.
▼M12
Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof.
▼B
2.9. Vloeibare mengsels die gehalogeneerde koolwaterstoffen bevatten
Op het etiket van de verpakking van vloeibare mengsels die geen vlampunt of een vlampunt tussen 60 en 93 oC hebben en die een gehalogeneerde koolwaterstof en meer dan 5 % licht ontvlambare of ontvlambare stoffen bevatten, wordt een van de volgende vermeldingen aangebracht, al naar gelang het om licht ontvlambare of ontvlambare stoffen gaat:
EUH209 — „Kan bij gebruik licht ontvlambaar worden” of
EUH209A — „Kan bij gebruik ontvlambaar worden”
2.10. Niet voor het grote publiek bestemde mengsels
```

### eu-clp-regulation-1272-2008 p-b859f2b7816a2246894d8802 (context)

```text
Op het etiket van mengsels die niet als gevaarlijk zijn ingedeeld maar die de volgende stoffen bevatten:
▼M2
— ≥ 0,1 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1 of 1B, inhalatieallergeen van categorie 1 of 1B of kankerverwekkende stof van categorie 2, of
— ≥ 0,01 % of meer van een stof die is ingedeeld als huidallergeen van categorie 1A of inhalatieallergeen van categorie 1A, of
▼M19
— ≥ een tiende van de specifieke concentratiegrens voor een stof die is ingedeeld als huidallergeen of inhalatieallergeen met een specifieke concentratiegrens, of
▼B
— 0,1 % of meer van een stof die is ingedeeld als giftig voor de voortplanting van categorie 1A, 1B of 2, of voor effecten op of via lactatie; of
— een of meer stoffen in een afzonderlijke concentratie van ≥ 1 gewichtsprocent voor niet-gasvormige mengsels en van ≥ 0,2 volumeprocent voor gasvormige mengsels die
— zijn ingedeeld wegens andere gevaren voor de gezondheid of het milieu; of
— waarvoor in de Gemeenschap grenswaarden voor beroepsmatige blootstelling zijn vastgesteld.
▼M32
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor de menselijke gezondheid van categorie 2; of
— ≥ 0,1 % of meer van een stof die is ingedeeld als hormoonontregelaar met gevolgen voor het milieu van categorie 2.
▼B
wordt de volgende vermelding aangebracht:
EUH210 — „Veiligheidsinformatieblad op verzoek verkrijgbaar”.
2.11. Aerosolen
Opgemerkt zij dat aerosolen ook onderworpen zijn aan de bepalingen voor het kenmerken overeenkomstig punt 2.2 en punt 2.3 van de bijlage bij Richtlijn 75/324/EEG.
▼M22
```

