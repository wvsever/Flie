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
  "seconds": 12.9,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 593c1a2157b5bd278aa2e423653ee62005c3ff3d"
 }
]
```

## lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa

- inputSha256: `b3a175d0fb1904799df209e62c82efd59be34ac4b46dfc21e4391cad756ba5dc`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-11d6848d4380a24be99c45ca (context), eu-reach-regulation-1907-2006/p-dfc4fce08dfd655b32bbd7ee (cited), eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa","kind":"obligation","title":"REACH Annex XVII Appendix 7: asbestos label placement","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"op elk van de geleverde eenheden, ongeacht de afmetingen;"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-dfc4fce08dfd655b32bbd7ee","quote":"bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen."}],"actor":{"text":"Suppliers of asbestos-containing articles within the permitted labelling scope.","evidenceIds":["e1","e2"]},"action":{"text":"Place the prescribed label on each supplied unit regardless of dimensions.","evidenceIds":["e1"]},"exceptions":[{"text":"Where an article has asbestos-based parts, labelling those parts suffices; point 2(b) permits omission where small dimensions or unsuitable packaging make placement impossible.","evidenceIds":["e2"]}],"limitations":["Appendix 7 point 2; read with entry 6 point 3 and Appendix 7 packaging provisions. Labelling is not permission to market or reuse asbestos.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-2b49305b-14a3-4b88-ac5b-1e5522c30475

- inputSha256: `ca5766b3296e6fc440a1c430f8a8e396b3fe85db01b075b204d5b4a40c20396b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f27dd164c2fa87bfd0bcd634 (context), eu-reach-regulation-1907-2006/p-b4224420f6ce9f66bd090de3 (cited), eu-reach-regulation-1907-2006/p-e8f7c5027fe3de318d2941c2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-2b49305b-14a3-4b88-ac5b-1e5522c30475","kind":"exception","title":"REACH Annex XVII entry 70: silicone polymer residues in sealants and adhesives","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b4224420f6ce9f66bd090de3","quote":"Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-b4224420f6ce9f66bd090de3","quote":"D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;"}],"actor":{"text":"Suppliers assessing point 1(c) for mixtures containing D4, D5 or D6 as silicone-polymer residues.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the specific point 6(a) marketing derogation only when its residue, use and concentration conditions are met.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Use for adhesion, sealing, gluing or casting; substances present as residues of silicone polymers.","evidenceIds":["e1","e2"]}],"quantities":[{"text":"At most 1% by weight of each relevant substance in the mixture.","evidenceIds":["e2"]}],"limitations":["Entry 70 point 6(a). Read main restriction, dates and remaining exceptions. Protective coatings and adhesion promoters have distinct limits. This is not a blanket exemption for silicone products.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-5d35064e-2b47-4a05-acf5-fdb41a622858

- inputSha256: `c6c4d7af7e82432b5dfcc96df585e8d51b437ea8cf9dc516fe77566bfcd1ab92`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-7cf62e260b673fc8fcd2b1e5 (context), eu-reach-regulation-1907-2006/p-123c1935d833eee4dae1289c (cited), eu-reach-regulation-1907-2006/p-e33c728e8a70ef1a66119cc8 (cited), eu-reach-regulation-1907-2006/p-27ef2485901c509918e177bb (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5d35064e-2b47-4a05-acf5-fdb41a622858","kind":"exception","title":"REACH Annex XVII entry 78: permanent solid matrix microplastic derogation","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-123c1935d833eee4dae1289c","quote":"Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels:"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-e33c728e8a70ef1a66119cc8","quote":"synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen."}],"actor":{"text":"Suppliers assessing point 1 for synthetic polymer microparticles.","evidenceIds":["e1","e2"]},"action":{"text":"Apply the point 5(c) derogation only for microparticles permanently incorporated in a solid matrix during intended end use.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Permanent incorporation during intended end use.","evidenceIds":["e2"]}],"limitations":["Entry 78 point 5(c). Read point 8 instructions and applicable supplier reporting in point 12; this does not remove all information obligations. Do not infer permanent incorporation from construction-product category alone.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-8d942c69-f078-437f-90b2-a2e4adebe345

- inputSha256: `7c7363e9dd2217f8373a0e188ff177371a52d2423678f84d9d2b8f4f01867b37`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (context), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (cited), eu-reach-regulation-1907-2006/p-ef6554e9eb4b976cda3379ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8d942c69-f078-437f-90b2-a2e4adebe345","kind":"obligation","title":"REACH Annex XVII entry 55: DEGBE non-spray paint warning","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-69f8d5c827be5c21503d2891","quote":"op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-69f8d5c827be5c21503d2891","quote":"„Niet gebruiken in verfspuitapparatuur”."}],"actor":{"text":"Supplier of covered non-spray paints for public supply.","evidenceIds":["e1"]},"action":{"text":"Ensure the required warning against use in spray painting equipment appears on the package, visible, legible and indelible.","evidenceIds":["e1","e2"]},"quantities":[{"text":"At least 3% DEGBE by weight.","evidenceIds":["e1"]}],"limitations":["Entry 55 point 3. Read the complete pre-market labelling requirement and historical deadline; other classification, packaging and labelling obligations remain.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-aa7b0e32-5622-4c61-a901-a426bfdec103

- inputSha256: `737d08556f8222b968b9790c20665d54c57597d38c00cb50e6f921003aebf785`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-dfc4fce08dfd655b32bbd7ee (context), eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (cited), eu-reach-regulation-1907-2006/p-539a17e2a2a472051f5a97a5 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-aa7b0e32-5622-4c61-a901-a426bfdec103","kind":"obligation","title":"REACH Annex XVII Appendix 7: labelling unpackaged asbestos-containing articles","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een stevig op het asbest bevattende voorwerp aangebracht etiket,"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een stevig aan het voorwerp bevestigde label, of"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-6d2ed8c1b0b2e833933b0abf","quote":"een rechtstreekse opdruk op het voorwerp,"}],"actor":{"text":"Actor supplying asbestos-containing articles where that supply is otherwise legally permitted.","evidenceIds":["e1"]},"action":{"text":"Use the prescribed label, securely attached tag or direct marking for unpackaged articles.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["Appendix 7 point 4. A notice may be used where listed methods cannot reasonably be applied; verify the full exception and point 3.1. Labelling does not authorize supply or use prohibited by entry 6 or other legislation.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-affb8795-a4cb-4552-b8ef-e8dc24d22ccd

- inputSha256: `8c9c7819eb91c460adcf46daaabc56471071bb510cf1eedab3e2c04f88bba902`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-aef2bd0f275847af20e4ac0a (context), eu-reach-regulation-1907-2006/p-420b4f367535e713705a79a9 (cited), eu-reach-regulation-1907-2006/p-c91441e0c578e5526eb9b56f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-affb8795-a4cb-4552-b8ef-e8dc24d22ccd","kind":"reference","title":"REACH Annex XVII appendix 14: alternative formaldehyde test evidence","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-420b4f367535e713705a79a9","quote":"Indien gegevens van een testmethode onder de hierboven uiteengezette referentieomstandigheden ontbreken of ongeschikt zijn voor het meten van het formaldehyde die uit een bepaald voorwerp vrijkomt, mogen er gegevens worden gebruikt die zijn verkregen met een testmethode onder niet-referentieomstandigheden, mits er een wetenschappelijk verantwoorde correlatie bestaat tussen de resultaten van de gebruikte testmethode en de referentieomstandigheden."}],"actor":{"text":"Actor assessing formaldehyde emissions from articles under entry 77.","evidenceIds":["e1"]},"action":{"text":"Accept non-reference-condition test data only within the stated qualification and with scientifically justified correlation to the reference conditions.","evidenceIds":["e1"]},"conditions":[{"text":"Reference-condition data unavailable or unsuitable for the particular article.","evidenceIds":["e1"]}],"limitations":["Appendix 14 point 1. Not unconditional acceptance of a manufacturer's alternative test report. Check the original reference conditions and correlation evidence.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-b97afcc0-c648-45ab-805f-ec4470ff4887

- inputSha256: `23f6f5db34415c31cd424841e66f496649bf3226d5a8fca8332ad4c0ba5cfe1e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (context), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (cited), eu-reach-regulation-1907-2006/p-ef6554e9eb4b976cda3379ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-b97afcc0-c648-45ab-805f-ec4470ff4887","kind":"prohibition","title":"REACH Annex XVII entry 54: DEGME in consumer coatings and cleaning products","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-69f8d5c827be5c21503d2891","quote":"Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek."}],"actor":{"text":"Supplier placing DEGME-containing products on the market for general-public supply.","evidenceIds":["e1"]},"action":{"text":"Restrict DEGME in the specified paints, paint strippers, cleaning products, self-shining emulsions and floor sealants.","evidenceIds":["e1"]},"timing":[{"text":"After 27 June 2010.","evidenceIds":["e1"]}],"quantities":[{"text":"At least 0.1% by weight.","evidenceIds":["e1"]}],"limitations":["Entry 54, CAS 111-77-3. Not a blanket professional-use restriction; assess separate product requirements.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130

- inputSha256: `5a5fc096386f06c0a13b863c410658302f1046039fb1ccb6574a0037f31bb24b`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-3283a1a37ed602e833085afa (context), eu-reach-regulation-1907-2006/p-69f8d5c827be5c21503d2891 (cited), eu-reach-regulation-1907-2006/p-ef6554e9eb4b976cda3379ce (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130","kind":"prohibition","title":"REACH Annex XVII entry 55: DEGBE consumer aerosol paints and cleaners","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-69f8d5c827be5c21503d2891","quote":"Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek."},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-69f8d5c827be5c21503d2891","quote":"Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek."}],"actor":{"text":"Supplier of DEGBE-containing aerosol spray paints or cleaners for general-public supply.","evidenceIds":["e1"]},"action":{"text":"Apply the initial and subsequent placing-on-market restrictions.","evidenceIds":["e1","e2"]},"timing":[{"text":"First placing on the market after 27 June 2010.","evidenceIds":["e1"]},{"text":"Subsequent placing on the market after 27 December 2010.","evidenceIds":["e2"]}],"quantities":[{"text":"At least 3% by weight.","evidenceIds":["e1"]}],"limitations":["Entry 55 points 1–2. Distinguish the label requirement for other paints in point 3 and professional-use scope.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-cd74d802-8331-475d-98a7-a2843d4391a7

- inputSha256: `a8809a252b49c5cfc13e00068323bb09d092391b87e5929cda8257b3b1f75caa`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-6d2ed8c1b0b2e833933b0abf (context), eu-reach-regulation-1907-2006/p-539a17e2a2a472051f5a97a5 (cited), eu-reach-regulation-1907-2006/p-ad8ba1eba00e2390191ca54a (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cd74d802-8331-475d-98a7-a2843d4391a7","kind":"obligation","title":"REACH Annex XVII appendix 7: asbestos article label language","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-539a17e2a2a472051f5a97a5","quote":"De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht."}],"actor":{"text":"Actor responsible for labelling asbestos-containing articles lawfully placed on the market.","evidenceIds":["e1"]},"action":{"text":"Use the official language or languages of the Member State or States of marketing.","evidenceIds":["e1"]},"limitations":["Appendix 7 point 7. Labelling does not authorize placing asbestos articles on the market where otherwise prohibited. Verify Belgian language and asbestos-specific rules separately.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9

- inputSha256: `b7c07069f34810dd94b82786dedd3aea7a966710e0214f6e7c4a3bfd0efe16b4`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-f4cac420ae39a5a34e8d4111 (context), eu-reach-regulation-1907-2006/p-62c9fc3cd4f824bc6a22ad43 (cited), eu-reach-regulation-1907-2006/p-8b1124ad98d59d291e7a6e33 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9","kind":"prohibition","title":"REACH Annex XVII entry 20: dibutyltin in public-supply mixtures and articles","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-62c9fc3cd4f824bc6a22ad43","quote":"Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin."}],"actor":{"text":"User of DBT compounds in mixtures or articles intended for public supply.","evidenceIds":["e1"]},"action":{"text":"Apply the specified restriction on use of DBT compounds for public-supply mixtures and articles.","evidenceIds":["e1"]},"conditions":[{"text":"Intended for supply to the general public.","evidenceIds":["e1"]}],"timing":[{"text":"After 1 January 2012.","evidenceIds":["e1"]}],"quantities":[{"text":"Greater than the equivalent of 0.1% tin by weight.","evidenceIds":["e1"]}],"limitations":["Entry 20 point 5(a). Read points 5(b)–(d), including legacy exceptions and expired transitions; not an unrestricted prohibition on all professional-use sealants.","Archived Dutch consolidated wording only; verify authentic instruments, amendment history, effective period, scope and applicable Belgian provisions. Empty claim arrays do not establish absence of conditions or exceptions. No executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-11d6848d4380a24be99c45ca (context by lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa)

```text
het aan het hieronder staande model gelijkvormige etiket moet ten minste 5 cm hoog (H) en 2,5 cm breed zijn;
b)
het bestaat uit twee delen
—
het bovendeel (h1 = 40 % H) bevat een witte letter „a” tegen een zwarte achtergrond,
—
het benedendeel (h2 = 60 % H) bevat de zwarte en/of witte standaardtekst tegen een rode achtergrond en moet goed leesbaar zijn;
c)
indien het voorwerp crocidoliet bevat, moet de uitdrukking „bevat asbest” van de standaardtekst worden vervangen door de volgende uitdrukking: bevat „crocidoliet/blauwe asbest”.
De lidstaten kunnen van het bepaalde in de eerste alinea de voorwerpen uitsluiten die bestemd zijn om op hun grondgebied in de handel te worden gebracht. Het etiket moet niettemin de vermelding „bevat asbest” behelzen;
d)
indien voor de etikettering gebruik wordt gemaakt van een rechtstreekse opdruk op het voorwerp, is één met de achtergrond contrasterende kleur voldoende.
Tekst van het beeld
h1 = 40 % H
a
Witte letter „a” tegen een zwarte achtergrond
H
VOORZICHTIG BEVAT ASBEST
h2 = 60 % H
Het inademen van asbeststof is schadelijk voor de gezondheid
```

### eu-reach-regulation-1907-2006 p-dfc4fce08dfd655b32bbd7ee (cited by lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa, lk-aa7b0e32-5622-4c61-a901-a426bfdec103)

```text
Witte en/of zwarte standaardtekst tegen een rode achtergrond
Houdt u aan de veiligheids-voorschriften
2.
Het etiket moet overeenkomstig de hieronder staande voorschriften worden aangebracht:
a)
op elk van de geleverde eenheden, ongeacht de afmetingen;
b)
bevat een voorwerp delen op asbestbasis, dan volstaat een etiket op die delen. De etikettering is niet vereist indien het door de geringe afmetingen of door de ongeschikte verpakking niet mogelijk is een etiket op het deel aan te brengen.
3.
Etikettering van asbest bevattende voorwerpen die in verpakking worden aangeboden
3.1. De verpakking van asbest bevattende voorwerpen die in verpakking worden aangeboden, moet voorzien zijn van een goed leesbare en onuitwisbare etikettering waarop het volgende is vermeld:
a)
het symbool en de aanduiding van de aan het product verbonden gevaren, zulks overeenkomstig deze bijlage;
b)
veiligheidsvoorschriften die conform de aanwijzingen van deze bijlage moeten worden gekozen, voor zover zij van toepassing zijn op het betrokken voorwerp.
Eventuele nadere informatie inzake veiligheid die op de verpakking wordt aangebracht, mag de onder de punten a) en b) bedoelde aanwijzingen niet verzwakken of tegenspreken.
3.2. Bij de in punt 3.1 omschreven etikettering:
—
moet gebruik worden gemaakt van een stevig op de verpakking aangebracht etiket, of
—
```

### eu-reach-regulation-1907-2006 p-6d2ed8c1b0b2e833933b0abf (cited by lk-0ff766ea-7c61-42d2-b5bf-3fd78f00bcaa, lk-aa7b0e32-5622-4c61-a901-a426bfdec103, lk-cd74d802-8331-475d-98a7-a2843d4391a7)

```text
van een stevig aan de verpakking bevestigde label, of
—
dient de etikettering rechtstreeks op de verpakking te worden gedrukt.
3.3. Asbest bevattende voorwerpen die uitsluitend in plastic of op soortgelijke wijze zijn verpakt, worden beschouwd als in verpakking aangeboden voorwerpen en dienen overeenkomstig punt 3.2 te worden geëtiketteerd. Wanneer uit zulke verpakking voorwerpen worden genomen welke afzonderlijk onverpakt in de handel worden gebracht, moet bij elk van de geleverde eenheden, ongeacht de afmetingen, een mededeling worden gevoegd waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
4.
Etikettering van asbest bevattende voorwerpen die onverpakt worden aangeboden
Bij asbest bevattende voorwerpen die onverpakt worden aangeboden, moet voor de etikettering overeenkomstig punt 3.1 gebruik worden gemaakt van
—
een stevig op het asbest bevattende voorwerp aangebracht etiket,
—
een stevig aan het voorwerp bevestigde label, of
—
een rechtstreekse opdruk op het voorwerp,
of, wanneer bovengenoemde procedés redelijkerwijs niet kunnen worden toegepast, bijvoorbeeld wegens de beperkte afmetingen van het voorwerp, de ongeschikte aard ervan of bepaalde technische moeilijkheden, door middel van een mededeling waarin de gegevens overeenkomstig punt 3.1 zijn vermeld.
5.
Onverminderd de communautaire voorschriften inzake veiligheid en hygiëne op de arbeidsplaats dienen aan het etiket op het voorwerp dat bij het gebruik kan worden verwerkt of bewerkt, alle veiligheidsvoorschriften te worden toegevoegd die voor het betrokken voorwerp van toepassing kunnen zijn, met name de volgende veiligheidsvoorschriften:
—
werk zo mogelijk in de open lucht of in een goed geventileerde ruimte;
—
bij voorkeur handwerktuigen of werktuigen met lage snelheden gebruiken, die zo nodig zijn voorzien van een geschikte stofvanger. Wanneer werktuigen met hoge snelheden worden gebruikt, moeten deze altijd van een stofvanger zijn voorzien;
```

### eu-reach-regulation-1907-2006 p-f27dd164c2fa87bfd0bcd634 (context by lk-2b49305b-14a3-4b88-ac5b-1e5522c30475)

```text
a) als stof als zodanig,
b) als bestanddeel van andere stoffen, of
c) in mengsels,
in een concentratie gelijk aan of groter dan 0,1 gewichtsprocent van de desbetreffende stof na 6 juni 2026.
2. Mag niet worden gebruikt als oplosmiddel voor het chemisch reinigen van textiel, leder en bont na 6 juni 2026.
3. In afwijking daarvan:
a) is punt 1, c), voor D4 en D5 in afwasbare cosmetische producten van toepassing na 31 januari 2020.
Voor de toepassing van dit punt worden onder “afwasbare cosmetische producten” cosmetische producten verstaan zoals gedefinieerd in artikel 2, lid 1, punt a), van Verordening (EG) nr. 1223/2009 van het Europees Parlement en de Raad (*30) die onder normale gebruiksomstandigheden na het aanbrengen met water worden verwijderd;
b) is punt 1 voor alle andere dan de in punt 3, a), genoemde cosmetische producten van toepassing na 6 juni 2027;
c) is punt 1 voor hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (*28) en in artikel 1, lid 2, van Verordening (EU) 2017/746 van het Europees Parlement en de Raad (*27) van toepassing na 6 juni 2031;
d) is punt 1 voor geneesmiddelen zoals gedefinieerd in artikel 1, punt 2, van Richtlijn 2001/83/EC en voor diergeneesmiddelen, zoals gedefinieerd in artikel 4, punt 1, van Verordening (EU) 2019/6 (*24) van toepassing na 6 juni 2031;
e) zijn de punten 1 en 2 voor D5 als oplosmiddel voor het chemisch reinigen van textiel, leder en bont van toepassing na 6 juni 2034.
4. Bij wijze van afwijking is punt 1 niet van toepassing op:
a) het in de handel brengen van D4, D5 en D6 voor de volgende industriële toepassingen:
— als monomeer bij de productie van siliconenpolymeer;
— als tussenproduct bij de productie van andere siliciumproducten;
— als monomeer bij polymerisatie;
— bij de formulering of (her)verpakking van mengsels;
— bij de vervaardiging van voorwerpen;
— bij de behandeling van niet-metalen oppervlakken;
```

### eu-reach-regulation-1907-2006 p-b4224420f6ce9f66bd090de3 (cited by lk-2b49305b-14a3-4b88-ac5b-1e5522c30475)

```text
b) het in de handel brengen van D5 en D6 voor gebruik als hulpmiddelen, zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor de behandeling en verzorging van littekens en wonden, het voorkomen van wonden en de verzorging van stoma’s;
c) het in de handel brengen van D5 voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten;
d) het in de handel brengen van D4, D5 en D6 voor gebruik als laboratoriumreagens bij onderzoeks- en ontwikkelingsactiviteiten die onder gecontroleerde omstandigheden worden uitgevoerd.
5. Bij wijze van afwijking is punt 1, b), niet van toepassing op het in de handel brengen van D4, D5 en D6:
— als bestanddeel van een siliconenpolymeer als stof als zodanig;
— als bestanddeel van een siliconenpolymeer in een mengsel waarvoor een vrijstelling krachtens punt 6 geldt.
6. Bij wijze van afwijking is punt 1, c), niet van toepassing op het in de handel brengen van mengsels die D4, D5 of D6 als residuen van siliconenpolymeren bevatten, onder de volgende voorwaarden:
a) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij hechting, afdichting, lijmen en gieten;
b) D4 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent, of D5 of D6 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als beschermende coatings (met inbegrip van mariene coatings);
c) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745 en in artikel 1, lid 2, van Verordening (EU) 2017/746, anders dan de in punt 6, d), genoemde hulpmiddelen;
d) D5 in een concentratie gelijk aan of kleiner dan 0,3 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel, voor gebruik als hulpmiddelen zoals gedefinieerd in artikel 1, lid 4, van Verordening (EU) 2017/745, voor het maken van tandafdrukken;
e) D4 in een concentratie gelijk aan of kleiner dan 0,2 gewichtsprocent in het mengsel, of D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik als silicone inlegzolen voor paarden, of als hoefijzers;
f) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 0,5 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik als hechtingsbevorderende middelen;
g) D4, D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van de desbetreffende stof in het mengsel, voor gebruik bij 3D-printen;
h) D5 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent in het mengsel of D6 in een concentratie gelijk aan of kleiner dan 3 gewichtsprocent in het mengsel, voor snelle prototyping en het maken van gietvormen, of hoogwaardige toepassingen met stabilisering met behulp van kwartsvulstof;
i) D5 of D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van een van beide stoffen in het mengsel, voor gebruik bij tampondruk of de vervaardiging van druktampons;
j) D6 in een concentratie gelijk aan of kleiner dan 1 gewichtsprocent van het mengsel, voor professioneel gebruik bij het reinigen of herstellen van kunstvoorwerpen en antiquiteiten.
7. Bij wijze van afwijking zijn de punten 1 en 2 niet van toepassing op het in de handel brengen voor gebruik, of op het gebruik, van D5 als oplosmiddel voor de chemische reiniging van textiel, leder en bont in strikt gecontroleerde gesloten systemen met recycling of verbranding van het reinigingsoplosmiddel.
▼M47
71. 1-methyl-2-pyrrolidon
```

### eu-reach-regulation-1907-2006 p-e8f7c5027fe3de318d2941c2 (context by lk-2b49305b-14a3-4b88-ac5b-1e5522c30475)

```text
(NMP)
CAS-nr. 872-50-4
EG-nr. 212-828-1
1. Mag niet in de handel worden gebracht als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten, importeurs en downstreamgebruikers afgeleide doses zonder effect (DNEL's) voor blootstelling van werknemers van 14,4 mg/m3 voor blootstelling via inademing en 4,8 mg/kg/dag bij dermale blootstelling hebben opgenomen in de desbetreffende chemische veiligheidsrapporten en veiligheidsinformatiebladen.
2. Mag niet worden vervaardigd of worden gebruikt als stof als zodanig of in mengsels in een concentratie gelijk aan of groter dan 0,3 % na 9 mei 2020, tenzij de fabrikanten en downstreamgebruikers passende risicobeheersmaatregelen nemen en zorgen voor operationele omstandigheden die garanderen dat de blootstelling van werknemers lager is dan de DNEL's overeenkomstig punt 1.
3. In afwijking van de punten 1 en 2 zijn de daarin vervatte verplichtingen met ingang van 9 mei 2024 van toepassing op het in de handel brengen voor gebruik als of het gebruik als oplosmiddel of reactieve stof bij het coaten van kabels.
▼M50
72. De in kolom 1 van de tabel in aanhangsel 12 vermelde stoffen:
1. Mogen na 1 november 2020 niet in de handel worden gebracht in:
a) kledingstukken of -accessoires;
b) andere textielwaren dan kledingstukken, die onder normale of redelijkerwijs te verwachten gebruiksomstandigheden in vergelijkbare mate als kledingstukken in aanraking komen met de menselijke huid, en
c) schoeisel;
indien de kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel bestemd zijn voor gebruik door consumenten en de stof aanwezig is in een concentratie, gemeten in homogeen materiaal, die gelijk is aan of groter is dan de voor die stof in aanhangsel 12 gespecificeerde concentratie.
2. Bij wijze van afwijking en in verband met het in de handel brengen van formaldehyde [CAS-nr. 50-00-0] in jassen, mantels of bekleding van meubels, bedraagt de voor de toepassing van punt 1 relevante concentratie gedurende de periode tussen 1 november 2020 en 1 november 2023 300 mg/kg. Daarna is de in aanhangsel 12 vermelde concentratie van toepassing.
3. Punt 1 is niet van toepassing op:
a) kledingstukken en -accessoires of schoeisel, of delen daarvan, die volledig zijn vervaardigd uit natuurlijk leder, vachten of huiden;
b) decoratieve bevestigingsmiddelen en verbindingsmiddelen van andere materialen dan textiel;
c) tweedehands kledingstukken en -accessoires en andere textielwaren dan kledingstukken of schoeisel;
d) kamerbrede tapijten en vloerbedekkingen van textiel voor gebruik binnenshuis, vloerkleden en lopers.
4. Punt 1 is niet van toepassing op kledingstukken en -accessoires, andere textielwaren dan kledingstukken, of schoeisel die binnen het toepassingsgebied van Verordening (EU) 2016/425 van het Europees Parlement en de Raad (*) of dat van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (**) vallen.
```

### eu-reach-regulation-1907-2006 p-7cf62e260b673fc8fcd2b1e5 (context by lk-5d35064e-2b47-4a05-acf5-fdb41a622858)

```text
2. Mogen na 6 augustus 2027 niet in de handel worden gebracht in wegvoertuigen, indien, onder de in aanhangsel 14 uiteengezette testvoorwaarden, de concentratie van de formaldehyde in het interieur van die voertuigen hoger is dan 0,062 mg/m3.
De eerste alinea is niet van toepassing op:
a) wegvoertuigen die uitsluitend bestemd zijn voor industrieel of beroepsmatig gebruik, tenzij de formaldehydeconcentratie in het interieur van die voertuigen leidt tot blootstelling van het grote publiek;
b) tweedehandsvoertuigen.
▼M75
78. Synthetische polymeermicrodeeltjes:
vaste polymeren die aan beide volgende voorwaarden voldoen:
a) zij maken deel uit van deeltjes en vertegenwoordigen ten minste 1 % van het gewicht van die deeltjes; of zij vormen een continue oppervlaktecoating op deeltjes;
b) ten minste 1 % (naar gewicht) van de in punt a) bedoelde deeltjes voldoet aan een van de volgende voorwaarden:
i) alle afmetingen van de deeltjes zijn gelijk aan of kleiner dan 5 mm;
ii) de lengte van de deeltjes is gelijk aan of kleiner dan 15 mm en de verhouding lengte/diameter ervan is groter dan 3.
De volgende polymeren zijn van deze omschrijving uitgesloten:
a) polymeren die het resultaat zijn van een polymerisatieproces dat in de natuur heeft plaatsgevonden, ongeacht het proces waarmee zij zijn geëxtraheerd, en die geen chemisch gemodificeerde stoffen zijn;
b) polymeren die afbreekbaar zijn, zoals aangetoond overeenkomstig aanhangsel 15;
c) polymeren met een oplosbaarheid van meer dan 2 g/l, zoals aangetoond overeenkomstig aanhangsel 16;
d) polymeren zonder koolstofatomen in hun chemische structuur.
1. ►C14 Mogen niet in de handel worden gebracht als zodanig of, indien de synthetische polymeermicrodeeltjes aanwezig zijn om een gewenste eigenschap te verkrijgen, in mengsels in een concentratie van 0,01 gewichtsprocent of meer. ◄
2. Voor de toepassing van deze vermelding wordt verstaan onder:
a) “deeltje”: een miniem stukje materiaal, met uitzondering van afzonderlijke moleculen, met afgebakende fysieke grenzen;
b) “vaste stof”: een stof of mengsel anders dan een vloeistof of een gas;
```

### eu-reach-regulation-1907-2006 p-123c1935d833eee4dae1289c (cited by lk-5d35064e-2b47-4a05-acf5-fdb41a622858)

```text
c) “gas”: een stof die of een mengsel dat bij 50 °C een (absolute) dampspanning van meer dan 300 kPa heeft, of volledig gasvormig is bij 20 °C en een standaarddruk van 101,3 kPa;
d) “vloeistof”: een stof die of een mengsel dat aan een van de volgende voorwaarden voldoet:
i) de stof of het mengsel heeft bij 50 °C een dampspanning van ten hoogste 300 kPa, is niet volledig gasvormig bij 20 °C en een standaarddruk van 101,3 kPa en heeft een smeltpunt of beginsmeltpunt van 20 °C of minder bij een standaarddruk van 101,3 kPa;
ii) de stof of het mengsel voldoet aan de criteria van norm D4359-90 (standaardtestmethode om te bepalen of een materiaal een vloeistof of een vaste stof is) van de ASTM (American Society for Testing and Materials);
iii) de stof of het mengsel voldoet aan de vloeibaarheidstest (penetrometertest) zoals beschreven in deel 2, hoofdstuk 2.3.4, van bijlage A bij de op 30 september 1957 te Genève gesloten Europese Overeenkomst betreffende het internationale vervoer van gevaarlijke goederen over de weg (ADR);
e) “make-upproduct”: elke stof die of elk mengsel dat bestemd is om in contact te worden gebracht met specifieke uiterlijke delen van het menselijke lichaam, namelijk de opperhuid, de wenkbrauwen en de wimpers, met als enige of voornaamste doel om het voorkomen daarvan te wijzigen.
3. Indien de concentratie van de synthetische polymeermicrodeeltjes waarop deze vermelding betrekking heeft, niet met behulp van de beschikbare analysemethoden of de begeleidende documentatie kan worden vastgesteld om na te gaan of aan de in punt 1 bedoelde concentratiegrens wordt voldaan, worden alleen deeltjes van ten minste de volgende grootte in aanmerking genomen:
a) 0,1 μm voor elke afmeting, voor deeltjes waarvan alle afmetingen gelijk zijn aan of kleiner zijn dan 5 mm;
b) 0,3 μm in de lengte, voor deeltjes met een lengte gelijk aan of kleiner dan 15 mm en een lengte-diameterverhouding van meer dan 3.
4. Punt 1 is niet van toepassing op het in de handel brengen van:
a) ►C14 synthetische polymeermicrodeeltjes, als zodanig of in mengsels, bestemd om te worden gebruikt op industrielocaties; ◄ ►M85
b) “geneesmiddelen” zoals gedefinieerd in Richtlijn 2001/83/EG+ of “diergeneesmiddelen” zoals gedefinieerd in Verordening (EU) 2019/6; (*25) ◄
c) EU-bemestingsproducten die binnen het toepassingsgebied van Verordening (EU) 2019/1009 van het Europees Parlement en de Raad (*25) vallen;
d) levensmiddelenadditieven die binnen het toepassingsgebied van Verordening (EG) nr. 1333/2008 van het Europees Parlement en de Raad (*26) vallen;
e) hulpmiddelen voor in-vitrodiagnostiek, met inbegrip van hulpmiddelen die binnen het toepassingsgebied van Verordening (EU) 2017/746 van het Europees Parlement en de Raad (*27) vallen;
f) levensmiddelen in de zin van artikel 2 van Verordening (EG) nr. 178/2002 die niet onder punt d) van dit punt vallen, en diervoeders zoals gedefinieerd in artikel 3, punt 4, van die verordening; ►M85
g) synthetische polymeermicrodeeltjes, als zodanig of in mengsels, voor gebruik in onderzoek en ontwikkeling gericht op producten en procedés, in hoeveelheden van 1 ton per jaar of minder; ◄
5. ►C14 Punt 1 is niet van toepassing op het in de handel brengen van de volgende synthetische polymeermicrodeeltjes, als zodanig of in mengsels: ◄
a) synthetische polymeermicrodeeltjes die met technische middelen zijn ingesloten, zodat het vrijkomen ervan in het milieu bij gebruik overeenkomstig de gebruiksaanwijzing tijdens het beoogde eindgebruik worden voorkomen;
b) synthetische polymeermicrodeeltjes waarvan de fysische eigenschappen tijdens het beoogde eindgebruik permanent zodanig zijn gewijzigd dat het polymeer niet langer onder het toepassingsgebied van deze vermelding valt;
```

### eu-reach-regulation-1907-2006 p-e33c728e8a70ef1a66119cc8 (cited by lk-5d35064e-2b47-4a05-acf5-fdb41a622858)

```text
c) synthetische polymeermicrodeeltjes die tijdens het beoogde eindgebruik permanent in een vaste matrix zijn opgenomen.
6. Punt 1 is als volgt van toepassing op de volgende vormen van gebruik:
a) met ingang van 17 oktober 2029 voor synthetische polymeermicrodeeltjes voor gebruik bij de inkapseling van geurstoffen;
b) met ingang van 17 oktober 2027 voor “producten die worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), a), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder punt a) hierboven vallen of synthetische polymeermicrodeeltjes bevatten voor gebruik als schuurmiddel, d.w.z. om mee te exfoliëren, te polijsten of schoon te maken (“microkorrels”);
c) met ingang van 17 oktober 2035 voor lipproducten zoals gedefinieerd in punt 1), e), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, nagelproducten zoals gedefinieerd in punt 1), g), van de inleiding bij de bijlagen II tot en met VI bij die verordening, en make-upproducten die binnen het toepassingsgebied van die verordening vallen, tenzij die producten onder de punten a) of b) hierboven vallen of microkorrels bevatten;
d) met ingang van 17 oktober 2029 voor “producten die niet worden af-, uit- of weggespoeld” zoals gedefinieerd in punt 1), b), van de inleiding bij de bijlagen II tot en met VI bij Verordening (EG) nr. 1223/2009, tenzij dergelijke producten onder de punten a) of c) hierboven vallen;
e) met ingang van 17 oktober 2028 voor detergentia, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EG) nr. 648/2004, boenwas, poetsmiddelen en luchtverzorgingsproducten, tenzij die producten onder punt a) hierboven vallen of microkorrels bevatten;
f) met ingang van 17 oktober 2029 voor “hulpmiddelen” binnen het toepassingsgebied van Verordening (EU) 2017/745 van het Europees Parlement en de Raad (*28), tenzij die hulpmiddelen microkorrels bevatten;
g) met ingang van 17 oktober 2028 voor “bemestingsproducten”, zoals gedefinieerd in artikel 2, punt 1, van Verordening (EU) 2019/1009, die niet binnen het toepassingsgebied van die verordening vallen;
h) met ingang van 17 oktober 2031 voor gewasbeschermingsmiddelen in de zin van artikel 2, lid 1, van Verordening (EG) nr. 1107/2009 van het Europees Parlement en de Raad (*29) en zaden die met dergelijke middelen zijn behandeld, en voor biociden zoals gedefinieerd in artikel 3, lid 1, punt a), van Verordening (EU) nr. 528/2012 van het Europees Parlement en de Raad (*23);
i) met ingang van 17 oktober 2028 voor producten voor landbouw- en tuinbouwtoepassingen die niet onder de punten g) of h) vallen;
j) met ingang van 17 oktober 2031 voor granulaat voor gebruik op synthetische sportvelden en -vloeren.
7. Met ingang van 17 oktober 2025 verstrekken leveranciers van synthetische polymeermicrodeeltjes als bedoeld in punt 4, a), de volgende informatie:
a) aanwijzingen voor het gebruik en de verwijdering waarin aan industriële downstreamgebruikers wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen;
b) de volgende verklaring: “De geleverde synthetische polymeermicrodeeltjes zijn onderworpen aan de voorwaarden zoals vastgesteld in vermelding 78 van bijlage XVII bij Verordening (EG) nr. 1907/2006 van het Europees Parlement en de Raad.”;
c) de informatie over de hoeveelheid of, in voorkomend geval, de concentratie van synthetische polymeermicrodeeltjes in de stof of het mengsel;
d) algemene informatie over de identiteit van de polymeren in de stof of het mengsel die fabrikanten, industriële downstreamgebruikers en andere leveranciers in staat stelt te voldoen aan hun verplichtingen uit hoofde van de punten 11 en 12.
8. Met ingang van 17 oktober 2026 voor leveranciers van de in punt 4, e), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, en met ingang van 17 oktober 2025 voor leveranciers van de in punt 4, d), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten, verstrekken de genoemde leveranciers aanwijzingen voor het gebruik en de verwijdering waarin aan professionele gebruikers en het grote publiek wordt uitgelegd hoe het vrijkomen van synthetische polymeermicrodeeltjes in het milieu kan worden voorkomen.
9. Van 17 oktober 2031 tot 16 oktober 2035 verstrekken leveranciers van de in punt 6, c), bedoelde producten die synthetische polymeermicrodeeltjes bevatten, de volgende verklaring: “Dit product bevat microplastics.”. Op producten die vóór 17 oktober 2031 in de handel zijn gebracht, hoeft die verklaring echter niet te worden weergegeven tot 17 december 2031.
10. De tekst of de pictogrammen worden aangebracht op het etiket, de verpakking of de bijsluiter van de producten die synthetische polymeermicrodeeltjes bevatten of, wat de informatie in lid 7 betreft, op het veiligheidsinformatieblad. Naast de tekst of pictogrammen kunnen leveranciers een digitaal instrument aanbieden dat toegang geeft tot een elektronische versie van die informatie.
```

### eu-reach-regulation-1907-2006 p-27ef2485901c509918e177bb (context by lk-5d35064e-2b47-4a05-acf5-fdb41a622858)

```text
Indien overeenkomstig de punten 7, 8 en 9 aanwijzingen voor het gebruik en de verwijdering worden verstrekt in de vorm van een tekst, moeten deze worden opgesteld in de officiële talen van de lidstaten waar de stof of het mengsel in de handel wordt gebracht, tenzij de betrokken lidstaten anders bepalen.
11. Met ingang van 2026, voor fabrikanten en industriële downstreamgebruikers van synthetische polymeermicrodeeltjes in de vorm van pellets, vlokken en poeders die als grondstof voor de productie van kunststoffen op industrielocaties worden gebruikt, en, met ingang van 2027, voor andere fabrikanten van synthetische polymeermicrodeeltjes en andere industriële downstreamgebruikers die synthetische polymeermicrodeeltjes op industrielocaties gebruiken, dienen de genoemde fabrikanten uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van het gebruik van synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar;
b) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, algemene informatie over de identiteit van de gebruikte polymeren;
c) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, a), vastgestelde afwijking.
12. Met ingang van 2027 dienen leveranciers van de in punt 4, b), d) en e), en punt 5 bedoelde producten die synthetische polymeermicrodeeltjes bevatten en die voor het eerst in de handel worden gebracht voor professionele gebruikers en het grote publiek, uiterlijk op 31 mei van elk jaar de volgende informatie bij het Agentschap in:
a) een beschrijving van de vormen van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in het voorafgaande kalenderjaar in de handel zijn gebracht;
b) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, algemene informatie over de identiteit van de polymeren die in het voorafgaande kalenderjaar in de handel zijn gebracht;
c) voor elke vorm van eindgebruik waarvoor de synthetische polymeermicrodeeltjes in de handel zijn gebracht, een schatting van de hoeveelheid synthetische polymeermicrodeeltjes die in het voorafgaande kalenderjaar in het milieu is vrijgekomen, met inbegrip van de hoeveelheid synthetische polymeermicrodeeltjes die tijdens het vervoer in het milieu is vrijgekomen;
d) voor elke vorm van gebruik van synthetische polymeermicrodeeltjes, een verwijzing naar de in punt 4, b), d) of e), of punt 5, a), b) of c), vastgestelde afwijking of afwijkingen.
13. Het Agentschap stelt de krachtens de punten 11 en 12 ingediende informatie ter beschikking van de lidstaten.
14. Fabrikanten en industriële downstreamgebruikers van producten die synthetische polymeermicrodeeltjes bevatten, verstrekken aan de bevoegde autoriteiten op hun verzoek specifieke informatie over de identiteit van de polymeren die onder deze vermelding vallen en over de functie van die polymeren in de producten. De specifieke informatie over de identiteit van de polymeren moet toereikend zijn om polymeren ondubbelzinnig te identificeren en omvat ten minste de in de punten 2.1 tot en met 2.2.3 en de punten 2.3.5, 2.3.6 en 2.3.7 van bijlage VI bedoelde informatie bevatten, indien van toepassing.
Indien de informatie niet beschikbaar is voor industriële downstreamgebruikers, vragen zij deze binnen zeven dagen na ontvangst van het verzoek van de bevoegde autoriteiten op bij hun leverancier en stellen zij de autoriteiten onverwijld in kennis van het feit dat zij de informatie hebben opgevraagd.
Na ontvangst van het in de tweede alinea bedoelde verzoek verstrekken de leveranciers de gevraagde informatie binnen 30 dagen aan de industriële downstreamgebruiker of rechtstreeks aan de bevoegde autoriteit die erom had verzocht.
Wanneer de leverancier de informatie aan de industriële downstreamgebruiker verstrekt, zendt de industriële downstreamgebruiker die informatie onverwijld door naar de bevoegde autoriteiten.
Wanneer de leverancier de informatie rechtstreeks aan de autoriteiten verstrekt, stelt hij de betrokken industriële downstreamgebruiker daarvan onverwijld in kennis.
15. Fabrikanten, importeurs en industriële downstreamgebruikers van producten die polymeren bevatten waarvan wordt beweerd dat zij wegens de afbreekbaarheid of oplosbaarheid ervan zijn uitgesloten van de indeling als synthetische polymeermicrodeeltjes, verstrekken de bevoegde autoriteiten op hun verzoek onverwijld informatie waaruit blijkt dat die polymeren afbreekbaar zijn overeenkomstig aanhangsel 15 of oplosbaar zijn overeenkomstig aanhangsel 16, naargelang het geval.
16. Punt 1 is niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes, als zodanig of in mengsels, die vóór 17 oktober 2023 in de handel zijn gebracht.
De eerste alinea is echter niet van toepassing op het in de handel brengen van synthetische polymeermicrodeeltjes voor de in punt 6 vermelde toepassingen.
```

### eu-reach-regulation-1907-2006 p-3283a1a37ed602e833085afa (context by lk-8d942c69-f078-437f-90b2-a2e4adebe345, lk-b97afcc0-c648-45ab-805f-ec4470ff4887, lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130)

```text
een van de volgende homogene materialen:
— polyvinylchloride (pvc), polyvinylideenfluoride (PVDC), polyvinylacetaat (PVA), polyurethanen;
— alle andere polymeren (met inbegrip van onder meer polymeerschuim en rubber materialen) met uitzondering van siliconenrubber en natuurlijke latexcoatings;
— oppervlaktecoatings, antislipcoatings, afwerkingen, decalcomanieën, bedrukkingen;
— kleefstoffen, afdichtingsmiddelen, verf en inkt;
b)„langdurig contact met de menselijke huid”: een voortdurend contact gedurende meer dan 10 minuten of intermitterend contact gedurende een periode van 30 minuten, per dag;
c)„kinderverzorgingsartikel”: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
6. Voor de toepassing van punt 4, onder b), wordt onder „luchtvaartuig” verstaan:
a) een burgerluchtvaartuig dat is geproduceerd overeenkomstig een typecertificaat afgegeven krachtens Verordening (EG) nr. 216/2008, of overeenkomstig de goedkeuring van een ontwerp die is afgegeven krachtens de nationale regelgeving van een verdragsluitende staat van de Internationale Burgerluchtvaartorganisatie (ICAO), of waarvoor een bewijs van luchtwaardigheid is afgegeven door een verdragsluitende staat van de ICAO krachtens bijlage 8 bij het op 7 december 1944 in Chicago ondertekende Verdrag inzake de internationale burgerluchtvaart, of
b) een militair luchtvaartuig.
▼M5
52. De volgende ftalaten (of andere CAS- en EG-nummers die betrekking hebben op de stof):
a) di-„isononyl”-ftalaat (DINP)
CAS-nr. 28553-12-0 en 68515-48-0
EG-nr. 249-079-5 en 271-090-9
b) di-„isodecyl”-ftalaat (DIDP)
CAS-nr. 26761-40-0 en 68515-49-1
EG-nr. 247-977-1 en 271-091-4
c) di-n-octylftalaat (DNOP)
CAS-nr. 117-84-0
```

### eu-reach-regulation-1907-2006 p-69f8d5c827be5c21503d2891 (cited by lk-8d942c69-f078-437f-90b2-a2e4adebe345, lk-b97afcc0-c648-45ab-805f-ec4470ff4887, lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130)

```text
EG-nr. 204-214-7
1. Mogen niet worden gebruikt als stof of in mengsels in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal in speelgoed- en kinderverzorgingsartikelen die door kinderen in de mond kunnen worden gestopt. ►C6
2. Dergelijk speelgoed en dergelijke kinderverzorgingsartikelen die deze ftalaten bevatten in een concentratie van meer dan 0,1 gewichtsprocent van het weekgemaakte materiaal, mogen niet in de handel gebracht worden. ◄ ►M30 ◄
4. Voor de toepassing van deze vermelding wordt onder „kinderverzorgingsartikel” verstaan: artikelen voor het in slaap brengen van kinderen, ontspanning, hygiëne, het voeden van kinderen of het zuigen door kinderen.
▼M9 —————
▼M5
54. 2-(2-Methoxyethoxy)ethanol (DEGME)
CAS-nr. 111-77-3
EG-nr. 203-906-6
Mag na 27 juni 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van verven, verfafbijtmiddelen, reinigingsmiddelen, zelfglanzende emulsies en vloerkitten die bestemd zijn voor levering aan het grote publiek.
55. 2-(2-Butoxyethoxy)ethanol (DEGBE)
CAS-nr. 112-34-5
EG-nr. 203-961-6
1. Mag na 27 juni 2010 niet voor het eerst in de handel worden gebracht als bestanddeel, in een concentratie van 3 gewichtsprocent of meer, van spuitverven of spuitreinigingsmiddelen in aerosolen die bestemd zijn voor het grote publiek.
2. Spuitverven en spuitreinigingsmiddelen in aerosolen die DEGBE bevatten en niet aan punt 1 voldoen, mogen na 27 december 2010 niet in de handel worden gebracht voor levering aan het grote publiek.
3. Onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels zorgen de leveranciers er vóór het in de handel brengen voor dat op andere verven dan spuitverven, die DEGBE bevatten in een concentratie van 3 gewichtsprocent of meer en in de handel worden gebracht voor levering aan het grote publiek, uiterlijk op 27 december 2010 zichtbaar, leesbaar en onuitwisbaar het volgende wordt vermeld:
„Niet gebruiken in verfspuitapparatuur”.
►M21
56. Methyleendifenyldiisocyanaat (MDI)
CAS-nr. 26447-40-5
```

### eu-reach-regulation-1907-2006 p-ef6554e9eb4b976cda3379ce (context by lk-8d942c69-f078-437f-90b2-a2e4adebe345, lk-b97afcc0-c648-45ab-805f-ec4470ff4887, lk-ca658c83-c5d3-4fdb-b7a1-771ba976d130)

```text
EG-nr. 247-714-0
inclusief de volgende afzonderlijke isomeren:
a) 4,4’-methyleendifenyldiisocyanaat:
CAS-nr. 101-68-8
EG-nr. 202-966-0
b) 2,4’-methyleendifenyldiisocyanaat:
CAS-nr. 5873-54-1
EG-nr. 227-534-9
c) 2,2’-methyleendifenyldiisocyanaat:
CAS-nr. 2536-05-2
EG-nr. 219-799-4 ◄
1. Mag na 27 december 2010 niet in de handel worden gebracht als bestanddeel, in een concentratie van 0,1 gewichtsprocent of meer, van mengsels die bestemd zijn voor levering aan het grote publiek, tenzij de leveranciers er vóór het in de handel brengen voor zorgen dat de verpakking:
a) beschermende handschoenen bevat die aan de vereisten van Richtlijn 89/686/EEG van de Raad (*9) voldoen;
b) onverminderd andere communautaire wetgeving betreffende de indeling, verpakking en etikettering van stoffen en mengsels voorzien is van de volgende, zichtbare, leesbare en onuitwisbare vermelding:
„— Bij personen die al voor diisocyanaten gesensibiliseerd zijn, kunnen bij gebruik van dit product allergische reacties optreden.
— Personen die lijden aan astma, eczeem of huidproblemen, moeten contact met dit product, inclusief huidcontact, vermijden.
— Dit product niet bij slechte ventilatie gebruiken, tenzij een beschermend masker met een geschikte gasfilter (type A1 overeenkomstig norm EN 14387) wordt gedragen.”
2. Punt 1, onder a), geldt niet voor smeltlijmen.
57. Cyclohexaan
CAS-nr. 110-82-7
```

### eu-reach-regulation-1907-2006 p-539a17e2a2a472051f5a97a5 (cited by lk-aa7b0e32-5622-4c61-a901-a426bfdec103, lk-cd74d802-8331-475d-98a7-a2843d4391a7)

```text
—
zo mogelijk vóór het zagen of boren bevochtigen;
—
afval bevochtigen, in een vat doen dat goed wordt gesloten en veilig verwijderen.
6.
De etikettering van een voor huishoudelijk gebruik bestemd voorwerp voor zover dat niet onder punt 5 valt, en bij het gebruik waarvan asbestvezels vrij kunnen komen, moet zo nodig het volgende veiligheidsvoorschrift vermelden: „in geval van slijtage vervangen”.
7.
De etikettering van asbest bevattende voorwerpen moet zijn opgesteld in de officiële taal (talen) van de lidstaat of lidstaten waar het voorwerp in de handel wordt gebracht.
Aanhangsel 8
▼M5
Vermelding 43 — Azokleurstoffen — Lijst van aromatische amines
▼C1
Lijst van aromatische amines
CAS-nummer
Catalogusnummer
EG-nummer
Stoffen
1
92-67-1
612-072-00-6
```

### eu-reach-regulation-1907-2006 p-aef2bd0f275847af20e4ac0a (context by lk-affb8795-a4cb-4552-b8ef-e8dc24d22ccd)

```text
Aanhangsel 14
1. Meting van in de binnenlucht vrijkomende formaldehyde uit voorwerpen als bedoeld in punt 1, eerste alinea, van vermelding 77
De formaldehyde die vrijkomt uit de in punt 1, eerste alinea, van vermelding 77 bedoelde voorwerpen, wordt gemeten in de lucht van een testruimte onder de volgende cumulatieve referentieomstandigheden:
a)
de temperatuur in de testruimte is (23 ± 0,5) 0C;
b)
de relatieve luchtvochtigheid in de testruimte is (45 ± 3) %;
c)
de belastingsfactor, uitgedrukt als de verhouding tussen het totale oppervlak van het geteste voorwerp en het volume van de testruimte, is (1 ± 0,02) m2/m3. Deze belastingsfactor geldt voor het testen van panelen op houtbasis; voor ander materiaal of andere producten mogen, indien een dergelijke belastingsfactor onder voorzienbare gebruiksomstandigheden duidelijk niet realistisch is, belastingsfactoren overeenkomstig punt 4.2.2 van norm EN 16516 ( *1 ) worden gebruikt;
d)
de luchtverversingsnelheid in de testruimte is (1 ± 0,05) h-1;
e)
er wordt een passende analysemethode voor het meten van de formaldehydeconcentratie in de testruimte gebruikt;
f)
er wordt een passende bemonsteringsmethode voor de gesteste voorwerpen gebruikt;
g)
de formaldehydeconcentratie in de lucht van de testruimte wordt gedurende de test ten minste tweemaal per dag gemeten, met ten minste een interval van drie uur tussen twee opeenvolgende bemonsteringen; de meting wordt herhaald totdat voldoende gegevens beschikbaar zijn om de evenwichtsconcentratie te bepalen;
h)
de test duurt lang genoeg om de evenwichtsconcentratie te kunnen bepalen, en niet langer dan 28 dagen;
i)
```

### eu-reach-regulation-1907-2006 p-420b4f367535e713705a79a9 (cited by lk-affb8795-a4cb-4552-b8ef-e8dc24d22ccd)

```text
de gemeten evenwichtsconcentratie formaldehyde in de testruimte wordt gebruikt om te beoordelen of er is voldaan aan de grenswaarde voor formaldehyde die vrijkomt uit voorwerpen als bedoeld in punt 1, eerste alinea, van vermelding 77.
Indien gegevens van een testmethode onder de hierboven uiteengezette referentieomstandigheden ontbreken of ongeschikt zijn voor het meten van het formaldehyde die uit een bepaald voorwerp vrijkomt, mogen er gegevens worden gebruikt die zijn verkregen met een testmethode onder niet-referentieomstandigheden, mits er een wetenschappelijk verantwoorde correlatie bestaat tussen de resultaten van de gebruikte testmethode en de referentieomstandigheden.
2. Meting van de formaldehydeconcentratie in het interieur van voertuigen als bedoeld in punt 2, eerste alinea, van vermelding 77
Voor wegvoertuigen, met inbegrip van vrachtwagens en bussen, wordt de formaldehydeconcentratie in omgevingsmodus gemeten onder de in ISO 12219-1 ( *2 ) of ISO 12219-10 ( *3 ) uiteengezette omstandigheden, en wordt de gemeten concentratie gebruikt om te beoordelen of er is voldaan aan de in punt 2, eerste alinea, van vermelding 77 bedoelde grenswaarde.
▼M75
Aanhangsel 15
Vermelding 78 — Regels voor het aantonen van de afbreekbaarheid
In dit aanhangsel zijn de regels opgenomen voor het aantonen van de afbreekbaarheid van polymeren voor de toepassing van vermelding 78, specifiek wat betreft de toegestane testmethoden en de slagingscriteria voor tests volgens die methoden. De testmethoden zijn ontworpen om de biotische afbraak te meten, hoewel niet kan worden uitgesloten dat tijdens de test ook enige abiotische afbraak plaatsvindt die de testresultaten beïnvloedt.
De tests worden uitgevoerd door laboratoria die voldoen aan de beginselen van goede laboratoriumpraktijken van Richtlijn 2004/10/EG of aan andere internationale normen die door de Commissie of het Agentschap als gelijkwaardig zijn erkend, of die volgens ISO 17025 zijn geaccrediteerd.
1. Testmethoden
De toegestane testmethoden zijn ingedeeld in vijf groepen, op basis van de opzet ervan en de principes die eraan ten grondslag liggen. Indien aan de slagingscriteria wordt voldaan bij een test volgens een van de toegestane testmethoden in de groepen 1 tot en met 3, is daarmee afdoende aangetoond dat het polymeer of de polymeren in het geteste materiaal dat/die aan de test is/zijn onderworpen, afbreekbaar is/zijn en daarmee uitgesloten van het toepassingsgebied van vermelding 78. Wanneer tests van groep 4 of groep 5 worden gebruikt om de afbreekbaarheid van polymeren voor andere vormen van gebruik dan in de land- en tuinbouw aan te tonen, moet in drie als volgt te kiezen milieucompartimenten aan de slagingscriteria worden voldaan:
compartiment 1: zoet, estuarien of zeewater;
compartiment 2:
a)
zoetwatersediment, sediment van estuaria of marien sediment, of
b)
grensvlakken tussen zoet, estuarien of zeewater en bijbehorend sediment;
compartiment 3: bodem.
1.1. Groep 1. Methoden voor screeningstests en slagingscriteria voor het aantonen van gemakkelijke biologische afbreekbaarheid
1.1.1. Toegestane testmethoden in groep 1:
```

### eu-reach-regulation-1907-2006 p-c91441e0c578e5526eb9b56f (context by lk-affb8795-a4cb-4552-b8ef-e8dc24d22ccd)

```text
T1.
“Gemakkelijke biologische afbreekbaarheid” (OESO-testrichtsnoer 301, methoden B, C, D, en F)
T2.
“Gemakkelijke biologische afbreekbaarheid — CO2 in gesloten vaten (gasruimtetest)” (OESO-testrichtsnoer 310).
1.1.2. Slagingscriteria: 60 % mineralisatie, over een periode van 28 dagen gemeten als CO2-ontwikkeling of O2-verbruik. Aan het tiendagenvenstervereiste, zoals vermeld in de T1- en T2-testrichtsnoeren, hoeft niet te worden voldaan.
1.2. Groep 2. Gewijzigde en verbeterde methoden voor screeningstests en slagingscriteria voor het aantonen van gemakkelijke biologische afbreekbaarheid
1.2.1. Toegestane testmethoden in groep 2:
T1.
“Gemakkelijke biologische afbreekbaarheid” (OESO-testrichtsnoer 301, methoden B, C, D, en F);
T2.
“Gemakkelijke biologische afbreekbaarheid — CO2 in gesloten vaten (gasruimtetest)” (OESO-testrichtsnoer 310);
T3.
“Biologische afbreekbaarheid in zeewater” (OESO-testrichtsnoer 306).
1.2.2. 2-verbruik (alleen toegestaan voor T1- en T2-tests) of CO2-ontwikkeling. Aan het tiendagenvenstervereiste als bedoeld in de T1- en T2-testrichtsnoeren hoeft niet te worden voldaan.
1.3. Groep 3. Methode voor screeningstests en slagingscriteria voor het aantonen van inherente afbreekbaarheid
1.3.1. Toegestane testmethode in groep 3:
T4.
“Inherente biologische afbreekbaarheid: gewijzigde MITI-test (II)” (OESO 302C).
1.3.2. De voorafgaande aanpassing van het entmateriaal als bedoeld in het T4-testrichtsnoer is niet toegestaan.
1.3.3. Slagingscriteria: ≥ 70 % mineralisatie, gemeten als O2-verbruik of CO2-ontwikkeling binnen 14 dagen.
```

### eu-reach-regulation-1907-2006 p-ad8ba1eba00e2390191ca54a (context by lk-cd74d802-8331-475d-98a7-a2843d4391a7)

```text
202-177-1
bifenyl-4-ylamine
4-aminobifenyl xenylamine
2
92-87-5
612-042-00-2
202-199-1
benzidine
3
95-69-2
202-441-6
4-chloor-o-toluïdine
4
91-59-8
612-022-00-3
202-080-4
2-naftylamine
5
97-56-3
611-006-00-3
```

### eu-reach-regulation-1907-2006 p-f4cac420ae39a5a34e8d4111 (context by lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9)

```text
— voor steunmuren;
— voor telefoon- en elektriciteitspalen;
— als ondergrondse dwarsliggers;
c) de leveranciers zorgen er vóór het in de handel brengen voor dat al het in de handel gebrachte behandelde hout, onverminderd de toepassing van andere communautaire bepalingen inzake de indeling, verpakking en etikettering van stoffen en mengsels, wordt gekenmerkt met de tekst „Uitsluitend voor professionele en industriële toepassingen. Bevat arseen.” Bovendien moet het in de handel gebrachte hout zijn voorzien van een label met de tekst „Draag handschoenen bij het omgaan met dit hout. Draag een stofmasker en oogbescherming bij het zagen of anderszins bewerken van dit hout. Afval van dit hout moet door een daartoe gemachtigde onderneming als gevaarlijk afval worden behandeld.”;
d) het in punt a) bedoelde behandelde hout mag niet worden gebruikt:
— voor de woningbouw, ongeacht het doel;
— voor toepassingen waarbij gevaar van herhaald huidcontact bestaat;
— in zee;
— voor landbouwdoeleinden, met uitzondering van gebruik als afrasteringspalen voor de veeteelt of voor utiliteitsgebouwen zoals bedoeld in punt b);
— voor toepassingen waarbij het behandelde hout in contact kan komen met tussenproducten of eindproducten die bestemd zijn voor menselijke of dierlijke consumptie.
5. Met arseenverbindingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of dat overeenkomstig punt 4 in de handel is gebracht, mag op zijn plaats blijven en verder worden gebruikt tot het einde van zijn levensduur.
6. Met CCA van type C behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was of overeenkomstig punt 4 in de handel is gebracht:
— mag worden gebruikt of hergebruikt onder de in punt 4, onder b), c) en d), vermelde voorwaarden;
— mag in de handel worden gebracht onder de in punt 4, onder b), c) en d), vermelde voorwaarden.
7. De lidstaten mogen toestaan dat met andere typen CCA-oplossingen behandeld hout dat vóór 30 september 2007 in de Gemeenschap in gebruik was:
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden wordt gebruikt of hergebruikt;
— onder de in punt 4, onder b), c) en d), vermelde voorwaarden in de handel wordt gebracht.
20. Organische tinverbindingen
1. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide in los gebonden aangroeiwerende verf.
2. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel fungeert als biocide ter voorkoming van de aangroeiing van micro-organismen, planten of dieren op:
```

### eu-reach-regulation-1907-2006 p-62c9fc3cd4f824bc6a22ad43 (cited by lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9)

```text
a) alle vaartuigen, ongeacht hun lengte, bedoeld voor gebruik op volle zee, in kustgebieden, in estuaria, op binnenwateren of op meren;
b) fuiken, drijvers, netten, alsmede alle overige apparatuur of uitrusting die bij de teelt van vissen en schaal- en schelpdieren wordt gebruikt;
c) alle apparatuur of uitrusting die zich geheel of gedeeltelijk onder water bevindt.
3. Mogen niet in de handel worden gebracht of worden gebruikt als stof of in mengsels, indien de stof of het mengsel bestemd is voor de behandeling van industrieel water. ►M6
4. Trigesubstitueerde organische tinverbindingen:
a) Trigesubstitueerde organische tinverbindingen zoals tributyltin (TBT)-verbindingen en trifenyltin (TPT)-verbindingen mogen na 1 juli 2010 niet meer worden gebruikt in voorwerpen wanneer de concentratie in dit voorwerp of een deel daarvan groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 juli 2010 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
5. Dibutyltin (DBT)-verbindingen:
a) Dibutyltin (DBT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in mengsels en voorwerpen bestemd voor levering aan het grote publiek, wanneer de concentratie in het mengsel of het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin.
b) Voorwerpen en mengsels die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren.
c) Bij wijze van afwijking zijn de punten a) en b) tot 1 januari 2015 niet van toepassing op de volgende voorwerpen en mengsels bestemd voor levering aan het grote publiek:
— eencomponent- en tweecomponentenkamertemperatuurvulcanisatiekit (RTV-1- en RTV-2-kit) en kleefstoffen,
— verf en coatings die DBT-verbindingen als katalysator bevatten, wanneer toegepast op voorwerpen,
— profielen van zachte polyvinylchloride (pvc), op zich alleen of gecoëxtrudeerd met harde pvc,
— weefsels gecoat met pvc bevattende DBT-verbindingen als stabilisator, wanneer bedoeld voor toepassingen buitenshuis,
— regenwaterbuizen, afvoergoten en hulpstukken voor gebruik buiten, alsook dakbedekkings- en gevelbekledingsmateriaal.
d) Bij wijze van afwijking zijn de punten a) en b) niet van toepassing op materialen en voorwerpen die onder Verordening (EG) nr. 1935/2004 vallen.
6. Dioctyltin (DOT)-verbindingen:
a) Dioctyltin (DOT)-verbindingen mogen na 1 januari 2012 niet meer worden gebruikt in de volgende voorwerpen, bestemd voor levering aan of gebruik door het grote publiek, wanneer de concentratie in het voorwerp, of een deel daarvan, groter is dan het equivalent van 0,1 gewichtsprocent tin:
— textielartikelen bestemd om in aanraking te komen met de huid,
```

### eu-reach-regulation-1907-2006 p-8b1124ad98d59d291e7a6e33 (context by lk-edbc0e91-3f53-4d19-ad8a-40b65890a5d9)

```text
— handschoenen,
— schoenen of delen van schoenen bestemd om in aanraking te komen met de huid,
— muurbekledingen en vloerbedekkingen,
— kinderverzorgingsartikelen,
— hygiëneproducten voor vrouwen,
— luiers,
— tweecomponenten-kamertemperatuurvulcanisatieafvormkits (RTV-2-afvormkits).
b) Voorwerpen die niet voldoen aan punt a) mogen na 1 januari 2012 niet meer in de handel worden gebracht, met uitzondering van voorwerpen die vóór die datum reeds in de Gemeenschap in gebruik waren. ◄
21. Di-μ-oxo-di-n-butylstannio-hydroxyboraan/dibutyltinhydrogeenboraat C8H19BO3Sn (DBB)
CAS-nr. 75113-37-0
EG-nr. 401-040-5
Mag niet in de handel worden gebracht of worden gebruikt als stof of in mengsels in een concentratie van 0,1 gewichtsprocent of meer.
De eerste alinea is echter niet van toepassing op deze stof (DBB) en mengsels die deze stof bevatten, indien deze uitsluitend worden verwerkt tot voorwerpen waarin de stof niet meer voorkomt in een concentratie van 0,1 % of meer.
▼M61 —————
▼M5
23. Cadmium
CAS-nr. 7440-43-9
EG-nr. 231-152-8 en cadmiumverbindingen
De tussen vierkante haken vermelde codes en hoofdstukken zijn de codes en hoofdstukken van de tarief- en statistieknomenclatuur van het gemeenschappelijk douanetarief zoals vastgesteld bij Verordening (EEG) nr. 2658/87 (*1). ►M13
1. Mag niet worden gebruikt in mengsels en voorwerpen die uit de volgende synthetische organische polymeren (hierna „kunststof” te noemen) zijn vervaardigd:
```

