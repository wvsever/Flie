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
  "seconds": 13.2,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.3,
  "detail": "run by the remote factory executor at 3b7e8085dc1fc615ad708b37df197672408a19b6"
 }
]
```

## lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018

- inputSha256: `4d6eaa38e551dfc219c111f625f474cc74de52a1b89a950d00a91999dcfb24a4`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-106f9f5a605d16125a55633d (context), eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (cited), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018","kind":"obligation","title":"CLP Annex II 2.4: isocyanate supplementary warning","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Tenzij dit al op het etiket van de verpakking van mengsels die isocyanaten (monomeer, oligomeer, prepolymeer enz., als zodanig of in een mengsel) bevatten, is aangegeven, wordt de volgende vermelding aangebracht:"},{"id":"e2","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ffc0f3590158c7e51d0f438d","quote":"Bevat isocyanaten. Kan een allergische reactie veroorzaken."}],"actor":{"text":"Supplier of mixtures containing isocyanates.","evidenceIds":["e1","e2"]},"action":{"text":"Include EUH204 unless the information is already indicated on the label.","evidenceIds":["e1","e2"]},"limitations":["Separate from REACH diisocyanate training restrictions; verify those independently.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019

- inputSha256: `372c15148872c01f0650fa893205fdb7e93c2952150a626978a385f04a73fc85`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-ffc0f3590158c7e51d0f438d (context), eu-clp-regulation-1272-2008/p-899ba0dd3f34f17e0d10ad56 (cited), eu-clp-regulation-1272-2008/p-b859f2b7816a2246894d8802 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019","kind":"reference","title":"CLP Annex II 2.8: sensitising substances supplementary labelling","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-899ba0dd3f34f17e0d10ad56","quote":"Wanneer een mengsel is geëtiketteerd overeenkomstig punt 2.4 of punt 2.5 kan de aanduiding EUH208 worden weggelaten van het etiket voor de desbetreffende stof."}],"actor":{"text":"Supplier responsible for mixture labels.","evidenceIds":["e1"]},"action":{"text":"Consult the substance-specific EUH208 omission when labelling under point 2.4 or 2.5.","evidenceIds":["e1"]},"limitations":["Not a general omission of sensitiser warnings; read full provisions.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e

- inputSha256: `fd31c220696406277c75dfad4a23bafcd33095be7b4c7ba4c4936a64c3d7eccf`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-b469c6ed6ddff88836564fd9 (context), eu-clp-regulation-1272-2008/p-fff14ff085951ee329b2d473 (cited), eu-clp-regulation-1272-2008/p-6175e4918db0aae39a98f2b5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e","kind":"reference","title":"CLP Annex III: Dutch lead warning wording","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-fff14ff085951ee329b2d473","quote":"Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen. Let op! Bevat lood."}],"actor":{"text":"Supplier or safety professional recording official supplementary label wording.","evidenceIds":["e1"]},"action":{"text":"Locate Dutch lead warning formulations; retain correct statement variant for the supplier's label.","evidenceIds":["e1"]},"limitations":["Annex III translation table; apply Annex II 2.1 conditions separately.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f

- inputSha256: `7847d5c46cdb68fec7276657e9d2f0b8be748f11599c9c5a0a2f5bc1a7d76025`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-fff14ff085951ee329b2d473 (context), eu-clp-regulation-1272-2008/p-6175e4918db0aae39a98f2b5 (cited), eu-clp-regulation-1272-2008/p-38794e193aacf59316b6e429 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f","kind":"reference","title":"CLP Annex III: French cyanoacrylate warning wording","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-6175e4918db0aae39a98f2b5","quote":"Cyanoacrylate. Danger. Colle à la peau et aux yeux en quelques secondes. À conserver hors de portée des enfants."}],"actor":{"text":"Supplier or safety professional recording official supplementary label wording.","evidenceIds":["e1"]},"action":{"text":"Locate the official French cyanoacrylate warning wording.","evidenceIds":["e1"]},"limitations":["Use language rules and Annex II 2.2; do not independently generate a substitute label.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020

- inputSha256: `1d31ff04fbf5dffc09a1cf3407e5aa47d5f1a5d30a8c3c5547ea6b37784fdb91`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-0d8087c1851dfc3386961632 (context), eu-clp-regulation-1272-2008/p-3c19dad646279121077cda98 (cited), eu-clp-regulation-1272-2008/p-017c1742d269b2140b8e8841 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020","kind":"reference","title":"CLP Annex IV: P251 aerosol precaution","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-3c19dad646279121077cda98","quote":"Ook na gebruik niet doorboren of verbranden."}],"actor":{"text":"Safety professional recording supplier precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Preserve applicable P251 warning for aerosols.","evidenceIds":["e1"]},"limitations":["Reference to official wording; not independent assignment of statements.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021

- inputSha256: `7c8d84273a7deaa6996f36b29f0f8ac8963f03a588b9623edd62f1ad844e95f5`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-1b918ac944b9370e7e20fa24 (context), eu-clp-regulation-1272-2008/p-7c946bf293af6800b68d8551 (cited), eu-clp-regulation-1272-2008/p-ca1832bf6e0daeaaa5becd1f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021","kind":"reference","title":"CLP Annex IV: P211 aerosol precaution","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7c946bf293af6800b68d8551","quote":"Niet in open vuur of op andere ontstekingsbronnen spuiten."}],"actor":{"text":"Safety professional recording supplier precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Preserve applicable P211 warning.","evidenceIds":["e1"]},"limitations":["Check assigned category and supplier label.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022

- inputSha256: `56fe542ef74e7af43182596db0b9aa30daadc1ccb778edb9251b71a8f6b01334`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-7c946bf293af6800b68d8551 (context), eu-clp-regulation-1272-2008/p-ca1832bf6e0daeaaa5becd1f (cited), eu-clp-regulation-1272-2008/p-0d8087c1851dfc3386961632 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022","kind":"reference","title":"CLP Annex IV: P223 water-contact precaution","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-ca1832bf6e0daeaaa5becd1f","quote":"Contact met water vermijden."}],"actor":{"text":"Safety professional recording supplier precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Preserve applicable P223 warning where assigned.","evidenceIds":["e1"]},"limitations":["Read selection conditions and SDS; no chemical test or handling procedure inferred.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023

- inputSha256: `c50d25a38ec60b08750feb36bf5a64bacfd079d8a282f81ffae8cc4a59fa3d34`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-3c19dad646279121077cda98 (context), eu-clp-regulation-1272-2008/p-017c1742d269b2140b8e8841 (cited), eu-clp-regulation-1272-2008/p-d0f6b1d98a007ff485762545 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023","kind":"reference","title":"CLP Annex IV: P270 hygiene precaution","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-017c1742d269b2140b8e8841","quote":"Niet eten, drinken of roken tijdens het gebruik van dit product."}],"actor":{"text":"Safety professional recording supplier precautionary statements.","evidenceIds":["e1"]},"action":{"text":"Preserve applicable P270 hygiene warning.","evidenceIds":["e1"]},"limitations":["Do not replace site risk assessment with label wording alone.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024

- inputSha256: `6edd9c3de9d4f7698edf251ab44b5155ecfd2397701b9aec4571a30e3c22d90e`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-d0f6b1d98a007ff485762545 (context), eu-clp-regulation-1272-2008/p-4e0cb3aaa7e42c5d94519f43 (cited), eu-clp-regulation-1272-2008/p-8059c4014a72371ac2c05d87 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024","kind":"reference","title":"CLP Annex IV: supplier specification of protective equipment","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-4e0cb3aaa7e42c5d94519f43","quote":"beschermende handschoenen/kleding en oog-/gelaatsbescherming specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren."}],"actor":{"text":"Supplier selecting applicable protective-equipment precaution for skin corrosion.","evidenceIds":["e1"]},"action":{"text":"Specify the applicable protective equipment in the label context.","evidenceIds":["e1"]},"limitations":["Consult complete table and SDS; PPE selection at work requires competent risk assessment.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026

- inputSha256: `edfcc851f8590a58c46c40212e168516b14f0ab32b9cba92281a045665d669e3`
- dependencyDigests: `{}`
- passages: eu-clp-regulation-1272-2008/p-67f46975c306a76f96a25d43 (context), eu-clp-regulation-1272-2008/p-7087a1f822f460abb6f42631 (cited), eu-clp-regulation-1272-2008/p-a0b3355eee7dfeec6b5a7846 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026","kind":"reference","title":"CLP Annex IV: P310 emergency advice source","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-clp-regulation-1272-2008","passageId":"p-7087a1f822f460abb6f42631","quote":"De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren."}],"actor":{"text":"Supplier selecting the applicable P310 emergency advice statement.","evidenceIds":["e1"]},"action":{"text":"Specify suitable emergency medical advice source for the selected statement.","evidenceIds":["e1"]},"limitations":["Consult full applicable table, SDS and local emergency arrangements.","Archived consolidated wording only; effective period and applicability not independently reviewed. Empty arrays are not proof of absence. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-clp-regulation-1272-2008 p-106f9f5a605d16125a55633d (context by lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018)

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

### eu-clp-regulation-1272-2008 p-ffc0f3590158c7e51d0f438d (cited by lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018, lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019)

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

### eu-clp-regulation-1272-2008 p-899ba0dd3f34f17e0d10ad56 (cited by lk-e69b5b19-7c94-4d96-b9e5-4fd963ef5018, lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019)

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

### eu-clp-regulation-1272-2008 p-b859f2b7816a2246894d8802 (context by lk-e69b5b1a-7c94-4d96-b9e5-4fd963ef5019)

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

### eu-clp-regulation-1272-2008 p-b469c6ed6ddff88836564fd9 (context by lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e)

```text
| PL | Działa żrąco na drogi oddechowe.
| PT | Corrosivo para as vias respiratórias.
| RO | Corosiv pentru căile respiratorii.
| SK | Žieravá pre dýchacie cesty.
| SL | Jedko za dihalne poti.
| FI | Hengityselimiä syövyttävää.
| SV | Frätande på luftvägarna.
▼M2 —————
▼B
3. Deel 3: aanvullende etiketteringselementen/informatie over bepaalde ►M2 ————— ◄ mengsels
EUH 201/ 201A | Taal
►M2 — ◄ ►M2 — ◄ | BG | Съдържа олово. Да не се използва върху повърхност, която евентуално може да се дъвче или смуче от деца. Внимание! Съдържа олово.
►M2 — ◄ ►M2 — ◄ | ES | Contiene plomo. No utilizar en superficies que los niños puedan masticar o chupar. ¡Atención! Contiene plomo.
►M2 — ◄ ►M2 — ◄ | CS | Obsahuje olovo. Nemá se používat na povrchy, které mohou okusovat nebo olizovat děti. Pozor! Obsahuje olovo.
►M2 — ◄ ►M2 — ◄ | DA | Indeholder bly. Må ikke anvendes på genstande, som børn kan tygge eller sutte på. Advarsel! Indeholder bly.
►M2 — ◄ ►M2 — ◄ | DE | Enthält Blei. Nicht auf Gegenständen verwenden, die von Kindern gekaut oder gelutscht werden könnten. Warnung! Enthält Blei.
►M2 — ◄ ►M2 — ◄ | ET | ►C5 Sisaldab pliid. Mitte kasutada pindadel, mida lapsed võivad närida või imeda. Hoiatus! Sisaldab pliid. ◄
►M2 — ◄ ►M2 — ◄ | EL | Περιέχει μόλυβδο. Να μη χρησιμοποιείται σε επιφάνειες τις οποίες είναι πιθανόν να μασήσουν ή να πιπιλίσουν τα παιδιά. Προσοχή! Περιέχει μόλυβδο.
►M2 — ◄ ►M2 — ◄ | EN | Contains lead. Should not be used on surfaces liable to be chewed or sucked by children. Warning! Contains lead.
►M2 — ◄ ►M2 — ◄ | FR | Contient du plomb. Ne pas utiliser sur les objets susceptibles d’être mâchés ou sucés par des enfants. Attention! Contient du plomb.
```

### eu-clp-regulation-1272-2008 p-fff14ff085951ee329b2d473 (cited by lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e, lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f)

```text
►M2 — ◄ ►M2 — ◄ | GA | Luaidhe ann. Níor chóir a úsáid ar dhromchlaí a d'fhéadfadh a bheith á gcogaint nó á sú ag leanaí. Rabhadh! Luaidhe ann.
▼M5
| HR | Sadrži olovo. Ne smije se koristiti na površinama koje mogu žvakati ili sisati djeca. Upozorenje! Sadrži olovo.
▼B
►M2 — ◄ ►M2 — ◄ | IT | Contiene piombo. Non utilizzare su oggetti che possono essere masticati o succhiati dai bambini. Attenzione! Contiene piombo.
►M2 — ◄ ►M2 — ◄ | LV | Satur svinu. Nedrīkst lietot uz virsmām, kuras var nonākt bērnam mutē. Brīdinājums! Satur svinu.
►M2 — ◄ ►M2 — ◄ | LT | Sudėtyje yra švino. Neturėtų būti naudojama paviršiams, kuriuos galėtų kramtyti arba čiulpti vaikai. Dėmesio! Sudėtyje yra švino.
►M2 — ◄ ►M2 — ◄ | HU | Ólmot tartalmaz. Tilos olyan tárgyakon használni, amelyeket gyermekek megrághatnak, megnyalhatnak, szájukba vehetnek. Figyelem! Ólmot tartalmaz.
►M2 — ◄ ►M2 — ◄ | MT | Fih iċ-ċomb. M'għandux jintuża' fuq uċuh li x'aktarx jomogħduhom jew jerdgħuhom it-tfal. Twissija! Fih iċ-ċomb.
►M2 — ◄ ►M2 — ◄ | NL | Bevat lood. Mag niet worden gebruikt voor voorwerpen waarin kinderen kunnen bijten of waaraan kinderen kunnen zuigen. Let op! Bevat lood.
►M2 — ◄ ►M2 — ◄ | PL | Zawiera ołów. Nie należy stosować na powierzchniach, które mogą być gryzione lub ssane przez dzieci. Uwaga! Zawiera ołów.
►M2 — ◄ ►M2 — ◄ | PT | Contém chumbo. Não utilizar em superfícies que possam ser mordidas ou chupadas por crianças. Atenção! Contém chumbo.
►M2 — ◄ ►M2 — ◄ | RO | Conține plumb. A nu se utiliza pe obiecte care pot fi mestecate sau supte de copii. Atenție! Conține plumb.
►M2 — ◄ ►M2 — ◄ | SK | Obsahuje olovo. Nemala by sa nanášať na povrchy, ktoré by mohli žuť alebo oblizovať deti. Pozor! Obsahuje olovo.
►M2 — ◄ ►M2 — ◄ | SL | Vsebuje svinec. Ne sme se nanašati na površine, ki bi jih lahko žvečili ali sesali otroci. Pozor! Vsebuje svinec.
►M2 — ◄ ►M2 — ◄ | FI | Sisältää lyijyä. Ei saa käyttää pintoihin, joita lapset voivat pureskella tai imeä. Varoitus! Sisältää lyijyä.
►M2 — ◄ ►M2 — ◄ | SV | Innehåller bly. Bör inte användas på ytor där barn kan komma åt att tugga eller suga. Varning! Innehåller bly.
EUH 202 | Taal
| BG | Цианокрилат. Опасно. Залепва кожата и очите за секунди. Дръжте далеч от обсега на деца.
| ES | Cianoacrilato. Peligro. Se adhiere a la piel y a los ojos en pocos segundos. Manténgase fuera del alcance de los niños.
```

### eu-clp-regulation-1272-2008 p-6175e4918db0aae39a98f2b5 (cited by lk-e69b5b1f-7c94-4d96-b9e5-4fd963ef501e, lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f)

```text
| CS | Kyanakrylát. Nebezpečí. Okamžitě lepí kůži a oči. Uchovávejte mimo dosah dětí.
| DA | Cyanocrylat. Farligt. Klæber til huden og øjnene på få sekunder. Opbevares utilgængeligt for børn.
| DE | Cyanacrylat. Gefahr. Klebt innerhalb von Sekunden Haut und Augenlider zusammen. Darf nicht in die Hände von Kindern gelangen.
| ET | Tsüanoakrülaat. Ohtlik. Liimib naha ja silmad hetkega. Hoida lastele kättesaamatus kohas.
| EL | Κυανοακρυλική ένωση. Κίνδυνος. Κολλάει στην επιδερμίδα και στα μάτια μέσα σε δευτερόλεπτα. Να φυλάσσεται μακριά από παιδιά.
| EN | Cyanoacrylate. Danger. Bonds skin and eyes in seconds. Keep out of the reach of children.
| FR | Cyanoacrylate. Danger. Colle à la peau et aux yeux en quelques secondes. À conserver hors de portée des enfants.
| GA | Cianaicrioláit. Dainséar. Nascann craiceann agus súile laistigh de shoicindí. Coimeád as aimsiú leanaí.
▼M5
| HR | Cianoakrilat. Opasnost. Trenutno lijepi kožu i oči. Čuvati izvan dohvata djece.
▼B
| IT | Cianoacrilato. Pericolo. Si incolla alla pelle e agli occhi in pochi secondi. Tenere fuori dalla portata dei bambini.
| LV | Ciānakrilāts. Bīstami. Iedarbība uz acīm un ādu tūlītēja. Sargāt no bērniem.
| LT | Cianakrilatas. Pavojus. Suklijuoja odą ir akis per kelias sekundes. Laikyti vaikams nepasiekiamoje vietoje.
| HU | Cianoakrilát. Veszély! Néhány másodperc alatt a bőrre és a szembe ragad. Gyermekektől elzárva tartandó.
| MT | Cyanoacrylate. Periklu. Iwaħħal il-ġilda u l-għajnejn f’sekondi. Żommu ‘l bogħod minn fejn jistgħu jilħquh it-tfal.
| NL | Cyanoacrylaat. Gevaarlijk. Kleeft binnen enkele seconden aan huid en oogleden. Buiten het bereik van kinderen houden.
| PL | Cyjanoakrylan. Niebezpieczeństwo. Spaja skórę i oczy w przeciągu sekund. Chronić przed dziećmi.
| PT | Cianoacrilato. Perigo. Cola à pele e aos olhos em poucos segundos. Manter fora do alcance das crianças.
| RO | Cianoacrilat. Pericol. Se lipește de piele și ochi în câteva secunde. A nu se lăsa la îndemâna copiilor.
```

### eu-clp-regulation-1272-2008 p-38794e193aacf59316b6e429 (context by lk-e69b5b20-7c94-4d96-b9e5-4fd963ef501f)

```text
| SK | Kyanoakrylát. Nebezpečenstvo. V priebehu niekoľkých sekúnd zlepí pokožku a oči. Uchovávajte mimo dosahu detí.
| SL | Cianoakrilat. Nevarno. Kožo in oči zlepi v nekaj sekundah. Hraniti zunaj dosega otrok.
| FI | Syanoakrylaattia. Vaara. Liimaa ihon ja silmät hetkessä. Säilytettävä lasten ulottumattomissa.
| SV | Cyanoakrylat. Fara. Fäster snabbt. Farligt för hud och ögon. Förvaras oåtkomligt för barn.
EUH 203 | Taal
| BG | Съдържа хром (VI). Може да причини алергична реакция.
| ES | Contiene cromo (VI). Puede provocar una reacción alérgica.
| CS | Obsahuje chrom (VI). Může vyvolat alergickou reakci.
| DA | Indeholder krom (VI). Kan udløse allergisk reaktion.
| DE | Enthält Chrom (VI). Kann allergische Reaktionen hervorrufen.
| ET | Sisaldab kroomi (VI). Võib esile kutsuda allergilise reaktsiooni.
| EL | Περιέχει χρώμιο (VI). Μπορεί να προκαλέσει αλλεργική αντίδραση.
| EN | Contains chromium (VI). May produce an allergic reaction.
| FR | Contient du chrome (VI). Peut déclencher une réaction allergique.
| GA | Cróimiam ann (VI). D’fhéadfadh a bheith ina chúis fhrithghnímh ailléirgigh.
▼M5
| HR | Sadrži krom (VI). Može izazvati alergijsku reakciju.
▼B
| IT | Contiene cromo (VI). Può provocare una reazione allergica.
| LV | Satur hromu (VI). Var izraisīt alerģisku reakciju.
```

### eu-clp-regulation-1272-2008 p-0d8087c1851dfc3386961632 (context by lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020, lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022)

```text
Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3 | — indien de chemische stof vluchtig is en er daardoor een gevaarlijke omgeving kan ontstaan
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼M12
P234 | Uitsluitend in de oorspronkelijke verpakking bewaren. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Bijtend voor metalen (afdeling 2.16) | 1
P235 | Koel bewaren. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — voor ontvlambare vloeistoffen uit categorie 1 en andere ontvlambare vloeistoffen waarbij door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F | — mag weggelaten worden als P411 op het etiket staat
Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2 | — mag weggelaten worden als P413 op het etiket staat
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F | — mag weggelaten worden als P411 op het etiket staat
P240 | Opslag- en opvangreservoir aarden. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | — indien de ontplofbare stof gevoelig is voor elektrostatische lading
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2 | — indien de vaste stof gevoelig is voor elektrostatische lading
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A,B,C, D, E, F | — indien gevoelig voor elektrostatische lading en in staat een explosieve omgeving te veroorzaken
Organische peroxiden (afdeling 2.15)
P241 | Explosieveilige [elektrische/ventilatie-/verlichtings-/…]apparatuur gebruiken. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan. — de tekst tussen vierkante haakjes kan worden gebruikt om specifieke elektrische, ventilatie-, verlichtings-, of andere apparatuur te specificeren, indien nodig en indien van toepassing.
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2 | — indien zich stofwolken kunnen vormen. — de tekst tussen vierkante haakjes kan worden gebruikt om specifieke elektrische, ventilatie-, verlichtings-, of andere apparatuur te specificeren, indien nodig en indien van toepassing.
P242 | Vonkvrij gereedschap gebruiken. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan en de minimale ontstekingsenergie zeer laag is (dit is van toepassing op stoffen en mengsels waarvoor de ontstekingsenergie < 0,1 mJ is, bv. koolstofdisulfide (zwavelkoolstof)).
```

### eu-clp-regulation-1272-2008 p-3c19dad646279121077cda98 (cited by lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020, lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023)

```text
P243 | Maatregelen treffen om ontladingen van statische elektriciteit te voorkomen. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — indien door de vluchtigheid van de vloeistof een explosieve omgeving kan ontstaan.
▼M4
P244 | Houd afsluiters en fittingen vrij van olie en vet. | Oxiderende gassen (sectie 2.4) | 1
▼M12
P250 | Malen/schokken/wrijving/… vermijden. | Ontplofbare stoffen (afdeling 2.1) | Ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | — indien de ontplofbare stof mechanisch gevoelig is …Toepasselijke ruwe behandeling door fabrikant/leverancier te specificeren.
▼M4
P251 | Ook na gebruik niet doorboren of verbranden. | Aerosolen (sectie 2.3) | 1, 2, 3
▼B
P260 | Stof/rook/gas/nevel/damp/spuitnevel niet inademen. | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2 | Toepasselijke voorwaarden door fabrikant/leverancier te specificeren.
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C | — vermelden: stof of nevel niet inademen. — indien bij het gebruik stofdeeltjes of nevels kunnen worden ingeademd.
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼M12
P261 | Inademing van stof/rook/gas/nevel/dampen/spuitnevel vermijden. | Acute toxiciteit bij inademing (afdeling 3.1) | 3, 4 | — mag weggelaten worden als P260 op het etiket staat De fabrikant/leverancier moet toepasselijke voorwaarden aangeven.
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼B
```

### eu-clp-regulation-1272-2008 p-017c1742d269b2140b8e8841 (cited by lk-e69b5b21-7c94-4d96-b9e5-4fd963ef5020, lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023)

```text
P262 | Mag niet in de ogen, op de huid of op de kleding komen. | Acute dermale toxiciteit (afdeling 3.1) | 1, 2
▼M12
P263 | Bij zwangerschap of borstvoeding aanraking vermijden. | Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼B
P264 | Na het werken met dit product … grondig wassen. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4 | Na behandeling te wassen lichaamsdelen door fabrikant/leverancier te specificeren.
Acute dermale toxiciteit (afdeling 3.1) | 1, 2
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Huidirritatie (afdeling 3.2) | 2
Oogirritatie (afdeling 3.3) | 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1
P270 | Niet eten, drinken of roken tijdens het gebruik van dit product. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Acute dermale toxiciteit (afdeling 3.1) | 1, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1, 2
Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1
P271 | Alleen buiten of in een goed geventileerde ruimte gebruiken. | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3, 4
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
```

### eu-clp-regulation-1272-2008 p-1b918ac944b9370e7e20fa24 (context by lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021)

```text
P102 | Buiten bereik van kinderen houden. | naar gelang van het geval | | Consumentenproducten
▼M19
P103 | Lees aandachtig en volg alle instructies op | naargelang van het geval | | Consumentenproducten — weglaten waar P202 wordt gebruikt
▼B
Tabel 6.2
Voorzorgsmaatregelen i.v.m. preventie
Code | Voorzorgsmaatregelen i.v.m. preventie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P201 | Vóór gebruik speciale aanwijzingen raadplegen. | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2 | Consumentenproducten — weglaten waar P202 wordt gebruikt
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P202 | Pas gebruiken nadat u alle veiligheidsvoorschriften gelezen en begrepen heeft. | Ontvlambare gassen (afdeling 2.2) | A, B (chemisch instabiele gassen)
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
P210 | Verwijderd houden van warmte, hete oppervlakken, vonken, open vuur en andere ontstekingsbronnen. Niet roken. | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3, 1.4, 1.5
```

### eu-clp-regulation-1272-2008 p-7c946bf293af6800b68d8551 (cited by lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021, lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022)

```text
Ontvlambare gassen (afdeling 2.2) | 1A, 1B, 2
Aerosolen (afdeling 2.3) | 1, 2, 3
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼M4
P211 | Niet in open vuur of op andere ontstekingsbronnen spuiten. | Aerosolen (sectie 2.3) | 1, 2
▼M19
P212 | Vermijd verwarming onder opsluiting of vermindering van de ongevoeligheidsagens. | Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
▼M12
P220 | Verwijderd houden van kleding en andere brandbare materialen. | Oxiderende gassen (afdeling 2.4) | 1
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
▼M12 —————
```

### eu-clp-regulation-1272-2008 p-ca1832bf6e0daeaaa5becd1f (cited by lk-e69b5b22-7c94-4d96-b9e5-4fd963ef5021, lk-e69b5b23-7c94-4d96-b9e5-4fd963ef5022)

```text
▼M19
P222 | Blootstelling aan lucht vermijden. | Ontvlambare gassen (afdeling 2.2) | Pyrofore gassen | — als het benadrukken van de gevarenaanduiding nodig wordt geacht.
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
▼M12
P223 | Contact met water vermijden. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2 | — als het benadrukken van de gevarenaanduiding nodig wordt geacht
▼M19
P230 | Vochtig houden met ... | Ontplofbare stoffen (afdeling 2.1) | Subklassen 1.1, 1.2, 1.3 en 1.5 | De fabrikant/leverancier moet geschikt materiaal specificeren — voor stoffen en mengsels die zijn bevochtigd, verdund, opgelost of gesuspendeerd met een flegmatisator om hun explosieve eigenschappen te onderdrukken
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4 | De fabrikant/leverancier moet geschikt materiaal specificeren
▼M12
P231 | Inhoud onder inert gas/… gebruiken en bewaren. | Pyrofore vloeistoffen (afdeling 2.9) | 1 | …Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3 | — indien de stof of het mengsel gemakkelijk reageert met het vocht in de lucht. …Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
▼B
P232 | Tegen vocht beschermen. | Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
▼M19
P233 | In goed gesloten verpakking bewaren. | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3 | — als de vloeistof vluchtig is en er daardoor een ontplofbare omgeving kan ontstaan
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
```

### eu-clp-regulation-1272-2008 p-d0f6b1d98a007ff485762545 (context by lk-e69b5b24-7c94-4d96-b9e5-4fd963ef5023, lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024)

```text
▼M2
P272 | Verontreinigde werkkleding mag de werkruimte niet verlaten. | Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼B
P273 | Voorkom lozing in het milieu. | Gevaar voor het aquatisch milieu, acute aquatische toxiciteit (afdeling 4.1) | 1 | — indien dit niet het beoogde gebruik is.
Gevaar voor het aquatisch milieu, ►M2 aquatisch gevaar op lange termijn (afdeling 4.1) ◄ | 1, 2, 3, 4
▼M12 —————
▼M19
P280 | Draag beschermende handschoenen/beschermende kleding/oogbescherming/gelaatsbescherming/gehoorbescherming ... | Ontplofbare stoffen (afdeling 2.1) | Instabiele ontplofbare stoffen en subklassen 1.1, 1.2, 1.3, 1.4, 1.5 | Juiste soort persoonlijke beschermingsmiddel door fabrikant/leverancier te specificeren.
Ontvlambare gassen (afdeling 2.2) | Pyrofore gassen
Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Ontvlambare vaste stoffen (afdeling 2.7) | 1, 2
Zelfontledende stoffen en mengsels (afdeling 2.8) | Typen A, B, C, D, E, F
Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Voor zelfverhitting vatbare stoffen en mengsels (afdeling 2.11) | 1, 2
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3
Oxiderende vloeistoffen (afdeling 2.13) | 1, 2, 3
Oxiderende vaste stoffen (afdeling 2.14) | 1, 2, 3
Organische peroxiden (afdeling 2.15) | Typen A, B, C, D, E, F
Ongevoelig gemaakte ontplofbare stoffen (afdeling 2.17) | 1, 2, 3, 4
```

### eu-clp-regulation-1272-2008 p-4e0cb3aaa7e42c5d94519f43 (cited by lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024)

```text
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4 | — beschermende handschoenen/kleding specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C | — beschermende handschoenen/kleding en oog-/gelaatsbescherming specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Huidirritatie (afdeling 3.2) | 2 | — beschermende handschoenen specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Ernstig oogletsel (afdeling 3.3) | 1 | — oog-/gelaatsbescherming specificeren. De fabrikant/leverancier kan in voorkomend geval het soort bescherming nader specificeren.
Oogirritatie (afdeling 3.3) | 2
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2 | Juiste soort bescherming door fabrikant/leverancier te specificeren.
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
▼M4 —————
▼M12
P282 | Koude-isolerende handschoenen en hetzij gelaatsbescherming hetzij oogbescherming dragen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
P283 | Vuurbestendige of vlamvertragende kleding dragen. | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
P284 | [Bij ontoereikende ventilatie] adembescherming dragen. | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2 | — de tekst tussen vierkante haakjes mag worden gebruikt als er op het punt van gebruik aanvullende informatie met de stof wordt verstrekt die aangeeft welke soort ventilatie toereikend zou zijn voor veilig gebruik. Bescherming door fabrikant/leverancier te specificeren.
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
▼M4 —————
▼M12
P231 + P232 | Inhoud onder inert gas/… gebruiken en bewaren. Tegen vocht beschermen. | Pyrofore vloeistoffen (afdeling 2.9) | 1 | …Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
Pyrofore vaste stoffen (afdeling 2.10) | 1
```

### eu-clp-regulation-1272-2008 p-8059c4014a72371ac2c05d87 (context by lk-e69b5b25-7c94-4d96-b9e5-4fd963ef5024)

```text
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2, 3 | — indien de stof of het mengsel gemakkelijk reageert met het vocht in de lucht. … Geschikt(e) vloeistof of gas door fabrikant/leverancier te specificeren, indien „inert gas” niet van toepassing is.
▼M12 —————
▼B
Tabel 6.3
Voorzorgsmaatregelen i.v.m. reactie
Code | Voorzorgsmaatregelen i.v.m. reactie | Gevarenklasse | Gevarencategorie | Voorwaarden voor gebruik
(1) | (2) | (3) | (4) | (5)
▼M19
P301 | NA INSLIKKEN: | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C
Aspiratiegevaar (afdeling 3.10) | 1
P302 | BIJ CONTACT MET DE HUID: | Pyrofore vloeistoffen (afdeling 2.9) | 1
Pyrofore vaste stoffen (afdeling 2.10) | 1
Stoffen en mengsels die in contact met water ontvlambare gassen ontwikkelen (afdeling 2.12) | 1, 2
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidirritatie (afdeling 3.2) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
▼B
P303 | BIJ CONTACT MET DE HUID (of het haar): | Ontvlambare vloeistoffen (afdeling 2.6) | 1, 2, 3
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
```

### eu-clp-regulation-1272-2008 p-67f46975c306a76f96a25d43 (context by lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026)

```text
▼M2
P304 | NA INADEMING: | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Sensibilisatie van de luchtwegen (afdeling 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼B
P305 | BIJ CONTACT MET DE OGEN: | Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (afdeling 3.3) | 1
Oogirritatie (afdeling 3.3) | 2
P306 | NA MORSEN OP KLEDING: | Oxiderende vloeistoffen (afdeling 2.13) | 1
Oxiderende vaste stoffen (afdeling 2.14) | 1
▼M4 —————
▼M4
P308 | NA (mogelijke) blootstelling: | Mutageniteit in geslachtscellen (sectie 3.5) | 1A, 1B, 2
Kankerverwekkendheid (sectie 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (sectie 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (sectie 3.7) | Aanvullende categorie
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2
▼M4 —————
```

### eu-clp-regulation-1272-2008 p-7087a1f822f460abb6f42631 (cited by lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026)

```text
▼M4
P310 | Onmiddellijk een ANTIGIFCENTRUM/arts/… raadplegen | Acute orale toxiciteit (sectie 3.1) | 1, 2, 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Acute dermale toxiciteit (sectie 3.1) | 1, 2
Acute toxiciteit bij inademing (sectie 3.1) | 1, 2
Huidcorrosie (sectie 3.2) | 1A, 1B, 1C
Ernstig oogletsel/oogirritatie (punt 3.3) | 1
Aspiratiegevaar (sectie 3.10) | 1
P311 | Een ANTIGIFCENTRUM/arts/… raadplegen | Acute toxiciteit bij inademing (sectie 3.1) | 3 | … De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Sensibilisatie van de luchtwegen (sectie 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (sectie 3.8) | 1, 2
▼M12
P312 | Bij onwel voelen een ANTIGIFCENTRUM/arts/… raadplegen. | Acute toxiciteit bij orale blootstelling (afdeling 3.1) | 4 | …De fabrikant/leverancier moet een geschikte bron van spoedeisend medisch advies specificeren.
Acute dermale toxiciteit (afdeling 3.1) | 3, 4
Acute toxiciteit bij inademing (afdeling 3.1) | 4
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; irritatie van de luchtwegen (afdeling 3.8) | 3
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling; narcotische werking (afdeling 3.8) | 3
▼M2
P313 | Een arts raadplegen. | Huidirritatie (afdeling 3.2) | 2, 3
Oogirritatie (afdeling 3.3) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
```

### eu-clp-regulation-1272-2008 p-a0b3355eee7dfeec6b5a7846 (context by lk-e69b5b27-7c94-4d96-b9e5-4fd963ef5026)

```text
Mutageniteit in geslachtscellen (afdeling 3.5) | 1A, 1B, 2
Kankerverwekkendheid (afdeling 3.6) | 1A, 1B, 2
Voortplantingstoxiciteit (afdeling 3.7) | 1A, 1B, 2
Voortplantingstoxiciteit — effecten op of via lactatie (afdeling 3.7) | Aanvullende categorie
▼B
P314 | Bij onwel voelen een arts raadplegen. | Specifieke doelorgaantoxiciteit bij herhaalde blootstelling (afdeling 3.9) | 1, 2
P315 | Onmiddellijk een arts raadplegen. | Gassen onder druk (afdeling 2.5) | Sterk gekoeld vloeibaar gas
▼M12
P320 | Specifieke behandeling dringend vereist (zie … op dit etiket). | Acute toxiciteit bij inademing (afdeling 3.1) | 1, 2 | — indien onmiddellijk een antidotum moet worden toegediend. … Verwijzen naar aanvullende eerstehulpmaatregel.
P321 | Specifieke behandeling vereist (zie … op dit etiket). | Acute toxiciteit bij orale blootstelling (afdeling 3.1) | 1, 2, 3 | — indien onmiddellijk een antidotum moet worden toegediend. … Verwijzen naar aanvullende eerstehulpmaatregel.
Acute dermale toxiciteit (afdeling 3.1) | 1, 2, 3, 4 | — indien aangeraden wordt onmiddellijk maatregelen te nemen, bijvoorbeeld een specifiek reinigingsmiddel te gebruiken. … Verwijzen naar aanvullende eerstehulpmaatregel.
Acute toxiciteit bij inademing (afdeling 3.1) | 3 | — indien onmiddellijk specifieke maatregelen moeten worden genomen. … Verwijzen naar aanvullende eerstehulpmaatregel.
Huidcorrosie (afdeling 3.2) | 1, 1A, 1B, 1C | … Verwijzen naar aanvullende eerstehulpmaatregel. De fabrikant/leverancier kan in voorkomend geval een reinigingsmiddel specificeren.
Huidirritatie (afdeling 3.2) | 2
Huidsensibilisatie (afdeling 3.4) | 1, 1A, 1B
Specifieke doelorgaantoxiciteit bij eenmalige blootstelling (afdeling 3.8) | 1 | — indien onmiddellijk maatregelen moeten worden genomen. … Verwijzen naar aanvullende eerstehulpmaatregel.
▼M4 —————
▼B
P330 | De mond spoelen. | Acute orale toxiciteit (afdeling 3.1) | 1, 2, 3, 4
Huidcorrosie (afdeling 3.2) | 1A, 1B, 1C
```

