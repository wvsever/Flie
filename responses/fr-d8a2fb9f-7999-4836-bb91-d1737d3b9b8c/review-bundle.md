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
  "seconds": 11.0,
  "detail": "run by the remote factory executor at a1800dddcbf9a14aff8daf8a6bb99e93182d5b37"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at a1800dddcbf9a14aff8daf8a6bb99e93182d5b37"
 }
]
```

## lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930

- inputSha256: `85c2bc1e1b6a9041d2ffc1978587be6c7d608595dab11bafe3e000e242cf177f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-e3ea6334-05be-4c8f-aad9-3c11a99cb930",
 "kind": "obligation",
 "title": "REACH Article 31(5) — language of the safety data sheet",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-a3c7d6537782822f2fabb8b0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-a3c7d6537782822f2fabb8b0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald."
  }
 ],
 "actor": {
  "text": "Supplier required to provide a safety data sheet.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Provide the safety data sheet in an official language of the Member State or States in which the substance or mixture is placed on the market.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Safety data sheet is required and the substance or mixture is placed on the market in the relevant Member State.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The Member State concerned may provide otherwise.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 31(5) alone does not determine Belgian linguistic-region requirements or the employer's duties to inform workers. Belgian Royal Decree of 7 September 2012 (NUMAC 2012024402), Article 3, is the identified national legal basis for market-region language(s); Article 2 concerns labels, not SDS. FPS Public Health guidance corroborates Article 3. Official consolidated Belgian text was inaccessible during this review; treat the national rule as a linked research lead pending archive/primary-source verification, not a separately evidenced claim in this proposition. Market location, not the recipient's personal language preference, is the relevant trigger; an English-only SDS is not automatically sufficient. Amendment markers interrupt the quoted sentence.",
  "Draft from archived Dutch REACH consolidation of 22 June 2026. Current applicability and authentic publication not independently checked. No executable rule."
 ],
 "priority": {
  "level": "P1",
  "rationale": "Site chemical documentation must be intelligible and appropriate to the market; procurement checks can distinguish the supplier duty from the employer's own worker-information duties."
 },
 "authorityType": "LEGISLATION",
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "EU",
  "actors": [
   "supplier"
  ],
  "evidenceIds": [
   "e1",
   "e2"
  ],
  "limits": "Article 31(5) alone does not determine Belgian linguistic-region requirements or the employer's duties to inform workers. Belgian Royal Decree of 7 September 2012 (NUMAC 2012024402), Article 3, is the identified national legal basis for market-region language(s); Article 2 concerns labels, not SDS. FPS Public Health guidance corroborates Article 3. Official consolidated Belgian text was inaccessible during this review; treat the national rule as a linked research lead pending archive/primary-source verification, not a separately evidenced claim in this proposition. Market location, not the recipient's personal language preference, is the relevant trigger; an English-only SDS is not automatically sufficient. Amendment markers interrupt the quoted sentence."
 }
}
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (context)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

## lk-1379d6f1-b7a5-4889-89c4-7e758404d2af

- inputSha256: `f6a8d764dad79bbf04bde49a6c83f890d39b4d675394bc32a2ea0b43e514b4ab`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-1379d6f1-b7a5-4889-89c4-7e758404d2af",
 "kind": "obligation",
 "title": "REACH Article 37(6) — risk assessment despite low-volume chemical safety report exemption",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e5eba2ac8f73340b35fe4a69",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3ab8c8c096a20fac97f8fd66",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer een downstreamgebruiker geen chemischeveiligheidsrapport overeenkomstig lid 4, onder c), opstelt beoordeelt hij het gebruik van de stof, en treft hij passende risicobeheersmaatregelen om ervoor te zorgen dat de risico's voor de gezondheid van de mens en voor het milieu afdoende worden beheerst."
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3ab8c8c096a20fac97f8fd66",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze informatie wordt opgenomen in de door hem opgestelde veiligheidsinformatiebladen."
  }
 ],
 "actor": {
  "text": "Downstream user relying on the Article 37(4)(c) exemption from preparing a chemical safety report.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Assess the substance use and identify and apply appropriate risk-management measures to adequately control human-health and environmental risks. The precise SDS-content qualifier is disputed across language versions and is bounded in limitations.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "The downstream user does not prepare a chemical safety report pursuant to Article 37(4)(c), which refers to total use of less than one tonne of the substance per year, on its own or in one or more mixtures.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 37(4)(c) is a chemical safety report exemption, not an exemption from workplace risk management. It is relevant when a report would otherwise be required under Article 37(4), such as use outside a communicated exposure scenario or use advised against by the supplier. Use within the communicated scenario does not by itself trigger reliance on this exemption. Read Article 38(1)(b) and 38(5): the per-use reporting exemption does not apply when relying on Article 37(4)(c). Article 39 sets separate deadlines. Do not infer a duty to issue an SDS solely from Article 37(6). The annual period in Article 37(4)(c) requires full passage context beyond the truncated quotation.",
  "Multilingual finding: the archived Dutch Article 37(6) quotation e3 does not express a necessity qualifier, while the English consolidation of 22 June 2026 expressly qualifies SDS inclusion with necessity and the French consolidation of 1 January 2020 uses an equivalent qualifier. The core assessment/risk-control duty is shared; whether SDS inclusion is unconditional remains unresolved. Do not automate this disputed secondary claim. Verify authentic Official Journal wording and corrigenda before acceptance. Sources: https://eur-lex.europa.eu/eli/reg/2006/1907/2026-06-22/eng and https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX%3A02006R1907-20200101 (Article 37(6)).",
  "Draft from archived Dutch REACH consolidation of 22 June 2026. Current applicability and authentic publication not independently checked. No executable rule."
 ],
 "priority": {
  "level": "P1",
  "rationale": "Small construction companies may handle low quantities of chemicals; the exemption does not remove this express risk-management obligation."
 },
 "authorityType": "LEGISLATION",
 "applicability": {
  "status": "PARTIAL",
  "jurisdiction": "EU",
  "actors": [
   "downstream user"
  ],
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ],
  "limits": "Article 37(4)(c) is a chemical safety report exemption, not an exemption from workplace risk management. It is relevant when a report would otherwise be required under Article 37(4), such as use outside a communicated exposure scenario or use advised against by the supplier. Use within the communicated scenario does not by itself trigger reliance on this exemption. Read Article 38(1)(b) and 38(5): the per-use reporting exemption does not apply when relying on Article 37(4)(c). Article 39 sets separate deadlines. Do not infer a duty to issue an SDS solely from Article 37(6). The annual period in Article 37(4)(c) requires full passage context beyond the truncated quotation."
 }
}
```

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (context)

```text
Artikel 36
Verplichting om informatie te bewaren
1.
Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het ►M3 mengsel ◄ voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
2.
Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het ►M3 mengsel ◄ in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
TITEL V
DOWNSTREAMGEBRUIKERS
```

### eu-reach-regulation-1907-2006 p-e5eba2ac8f73340b35fe4a69 (cited)

```text
Artikel 37
Beoordeling van de chemische veiligheid door downstreamgebruikers en verplichting om risicobeperkende maatregelen vast te stellen, toe te passen en aan te bevelen
1.
Downstreamgebruikers of distributeurs mogen informatie verstrekken om te helpen bij de opstelling van een registratie.
2.
Elke downstreamgebruiker heeft het recht een bepaald gebruik, minimaal in de vorm van de beknopte algemene beschrijving van het gebruik, schriftelijk (op papier of elektronisch) aan de fabrikant, importeur, downstreamgebruiker of distributeur die hem een stof als zodanig of in een ►M3 mengsel ◄ levert, mee te delen teneinde er een geïdentificeerd gebruik van te maken. Bij het meedelen van een gebruik verstrekt hij voldoende informatie om de fabrikant, importeur of downstreamgebruiker die de stof heeft geleverd, in staat te stellen een blootstellingsscenario of in voorkomend geval een gebruiks- en blootstellingscategorie, voor dit gebruik op te stellen in het kader van de chemischeveiligheidsbeoordeling door de fabrikant, importeur of downstreamgebruiker.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen. Downstreamgebruikers die deze informatie ontvangen, kunnen een blootstellingsscenario voor de geïdentificeerde vorm(en) van gebruik opstellen, of de informatie doorgeven aan de vorige actor in de toeleveringsketen.
3.
Voor geregistreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan de verplichtingen van artikel 14 voordat hij de stof als zodanig of in een ►M3 mengsel ◄ levert aan de downstreamgebruiker die het in lid 2 van dit artikel bedoelde verzoek doet, mits het verzoek ten minste een maand voor de levering is gedaan, of binnen een maand na het verzoek indien dat later is.
Voor geleidelijk geïntegreerde stoffen voldoet de fabrikant, importeur of downstreamgebruiker aan dit verzoek en aan de verplichtingen van artikel 14 voor het verstrijken van de toepasselijke in artikel 23 gestelde termijn, mits de downstreamgebruiker zijn verzoek ten minste twaalf maanden voor die uiterste termijn doet.
Indien de fabrikant, importeur of downstreamgebruiker na beoordeling van het gebruik overeenkomstig artikel 14 niet in staat is het om redenen van bescherming van de gezondheid van de mens of van het milieu als een geïdentificeerd gebruik op te nemen, deelt hij onverwijld schriftelijk aan het Agentschap en de downstreamgebruiker de reden(en) voor dat besluit mee en verstrekt hij downstreamgebruikers de stof niet zonder de redenen op te nemen in de in artikel 31 of 32 bedoelde informatie. De fabrikant of importeur vermeldt dit gebruik in bijlage VI, punt 3.7, in zijn bijwerking van de registratie overeenkomstig artikel 22, lid 1, onder d).
4.
De downstreamgebruiker van een stof, als zodanig of in een ►M3 mengsel ◄ , stelt een chemischeveiligheidsrapport overeenkomstig bijlage XII op voor elk gebruik dat niet overeenkomt met de voorwaarden die beschreven zijn in een blootstellingsscenario dat, of in voorkomend geval in een gebruiks- en blootstellingscategorie die, hem in een veiligheidsinformatieblad is verstrekt of voor elk gebruik dat hem door zijn leverancier is afgeraden.
De downstreamgebruiker hoeft geen chemischeveiligheidsrapport op te stellen in de volgende gevallen:
a)
het is niet verplicht, overeenkomstig artikel 31, bij de stof of het ►M3 mengsel ◄ een veiligheidsinformatieblad te verstrekken;
b)
zijn leverancier is niet verplicht, overeenkomstig artikel 14, een chemischeveiligheidsrapport op te stellen;
c)
de downstreamgebruiker gebruikt in totaal minder dan 1 ton van de stof als zodanig of in een of meer ►M3 mengsels ◄ per jaar;
```

### eu-reach-regulation-1907-2006 p-3ab8c8c096a20fac97f8fd66 (context)

```text
d)
door de downstreamgebruiker wordt een blootstellingsscenario toegepast of aanbevolen dat ten minste de voorwaarden omvat die beschreven zijn in het aan hem in het veiligheidsinformatieblad verstrekte blootstellingsscenario;
e)
de stof komt in een ►M3 mengsel ◄ voor in een lagere concentratie dan de concentraties die zijn vermeld in artikel 14, lid 2;
f)
de downstreamgebruiker gebruikt de stof voor onderzoek en ontwikkeling gericht op producten en procedés, en de risico's voor de gezondheid van de mens en voor het milieu worden afdoende beheerst, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu.
5.
Door elke downstreamgebruiker worden passende maatregelen vastgesteld, toegepast en, indien passend, aanbevolen om de risico's afdoende te beheersen die zijn vastgesteld in:
a)
de aan hem verstrekte veiligheidsinformatiebladen; of
b)
zijn eigen chemischeveiligheidsbeoordeling;
c)
enige informatie over risicobeheersmaatregelen die hem overeenkomstig artikel 32 is verstrekt.
6.
Wanneer een downstreamgebruiker geen chemischeveiligheidsrapport overeenkomstig lid 4, onder c), opstelt beoordeelt hij het gebruik van de stof, en treft hij passende risicobeheersmaatregelen om ervoor te zorgen dat de risico's voor de gezondheid van de mens en voor het milieu afdoende worden beheerst. Deze informatie wordt opgenomen in de door hem opgestelde veiligheidsinformatiebladen.
7.
Downstreamgebruikers zorgen ervoor dat hun chemischeveiligheidsrapporten steeds worden bijgewerkt en beschikbaar zijn.
8.
Het overeenkomstig lid 4 van dit artikel opgestelde chemischeveiligheidsrapport hoeft geen betrekking te hebben op de risico's voor de gezondheid van de mens die voortvloeien uit de in artikel 14, lid 5, vermelde vormen van eindgebruik.
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (context)

```text
Artikel 38
Verplichting voor downstreamgebruikers om informatie te melden
1.
Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:
a)
overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of
b)
een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f).
2.
De downstreamgebruiker vermeldt de volgende informatie:
a)
zijn identiteit en contactgegevens overeenkomstig punt 1.1 van bijlage VI;
b)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI;
d)
de identiteit van de fabrikant(en), de importeur(s), of andere leverancier(s) overeenkomstig punt 1.1 van bijlage VI;
e)
een beknopte algemene beschrijving van de vormen van gebruik overeenkomstig punt 3.5 van bijlage VI, alsmede van de voorwaarden voor de vormen van gebruik;
```

## lk-a6b0f73e-d5a8-4efb-9480-5b271b139872

- inputSha256: `cdb3abe04b930e31d183be7d60abea2990b0bb6325deeba13c1fb458280a369f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a6b0f73e-d5a8-4efb-9480-5b271b139872",
 "kind": "obligation",
 "title": "REACH Article 31(1)(a) — safety data sheet for hazardous substances and mixtures",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-2c07e7517fbd8b506c025bb2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-2c07e7517fbd8b506c025bb2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-a3c7d6537782822f2fabb8b0",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."
  }
 ],
 "actor": {
  "text": "Supplier of a substance or mixture classified as hazardous under CLP.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Provide the recipient with a safety data sheet prepared in accordance with Annex II.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Substance or mixture meets CLP hazardous classification criteria.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 31(4): no SDS need be supplied for hazardous substances or mixtures offered or sold to the general public when sufficient accompanying information enables necessary protection of health, safety and the environment, unless a downstream user or distributor requests the SDS.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Do not infer that a construction company must receive an SDS automatically when a qualifying public-sale exception applies; a request by a downstream user or distributor defeats that exception. Check CLP classification and other Article 31 triggers separately.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-24609967f83c1cfcca4b56ac (context)

```text
Artikel 30
Gezamenlijk gebruik van gegevens
1.
Voordat proeven worden uitgevoerd om aan de informatie-eisen voor registratie te voldoen, informeert een SIEF-deelnemer bij zijn SIEF of een relevant onderzoek reeds beschikbaar is. Indien binnen het SIEF een relevant onderzoek op basis van proeven op gewervelde dieren beschikbaar is, verzoekt een SIEF-deelnemer om het verslag van dat onderzoek. Indien binnen het SIEF een relevant onderzoek beschikbaar is waarbij geen proeven op gewervelde dieren zijn verricht, kan een SIEF-deelnemer om het verslag van dat onderzoek verzoeken.
Binnen één maand na het verzoek verstrekt de eigenaar van het onderzoek de deelnemers die een verzoek hebben ingediend een bewijs van de gemaakte kosten. De deelnemer(s) en de eigenaar stellen alles in het werk om ervoor te zorgen dat de kosten van het gezamenlijke gebruik van de informatie op een billijke, transparante en niet-discriminerende wijze worden vastgesteld. Hiervoor kunnen richtsnoeren voor kostendeling op grond van bovengenoemde beginselen worden gevolgd die worden vastgesteld overeenkomstig artikel 77, lid 2, onder g). Indien zij daarover geen overeenstemming bereiken, worden de kosten gelijkelijk gedeeld. De eigenaar geeft binnen twee weken na ontvangst van de betaling toestemming om voor de registratie naar het volledige onderzoeksverslag te verwijzen. Registranten dienen enkel te delen in de kosten van de informatie die zij moeten indienen om aan hun registratie-eisen te voldoen.
2.
Indien een relevant op proeven gebaseerd onderzoek niet in het SIEF beschikbaar is, wordt er in elk SIEF slechts één onderzoek per informatie-eis uitgevoerd door een van zijn deelnemers, die namens de anderen optreedt. Zij nemen alle redelijke stappen om binnen de door het Agentschap gestelde termijn overeen te komen wie namens de andere deelnemers de proef moet uitvoeren en bij het Agentschap een onderzoekssamenvatting of uitgebreide onderzoekssamenvatting moet indienen. Indien er geen overeenstemming wordt bereikt bepaalt het Agentschap welke registrant of downstreamgebruiker de proef moet uitvoeren. Alle deelnemers aan het SIEF die een onderzoek behoeven, dragen bij aan de kosten van het onderzoek naar rato van het aantal deelnemende potentiële registranten. Deelnemers die het onderzoek niet zelf uitvoeren, hebben er recht op het volledige onderzoeksverslag te ontvangen binnen twee weken na betaling aan de deelnemer die het onderzoek heeft uitgevoerd.
3.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, op basis van proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, kan hij zijn registratie niet verder afwikkelen totdat hij de informatie aan de andere deelnemer(s) verstrekt. De andere deelnemer(s) wikkelen de registratie verder af zonder aan de betrokken informatie-eis te voldoen, met vermelding van de reden hiervoor in het registratiedossier. Het onderzoek wordt niet herhaald, tenzij de eigenaar van die informatie dit niet aan hen heeft verstrekt binnen twaalf maanden na de datum van registratie van de andere deelnemer(s), en het Agentschap besluit dat de proef door hen moet worden herhaald. Indien een registratie met deze informatie echter al door een andere registrant is ingediend, geeft het Agentschap de andere deelnemer(s) de toestemming naar de informatie in diens registratiedossier(s) te verwijzen. De andere registrant kan een gelijk deel van de kosten eisen van de andere deelnemer(s), mits hij hen het volledige onderzoeksverslag ter beschikking stelt; het betrokken bedrag kan voor de nationale rechter worden gevorderd.
4.
Indien de eigenaar van een onderzoek, als bedoeld in lid 1, dat niet is gebaseerd op proeven op gewervelde dieren, weigert een bewijs van de kosten van het onderzoek dan wel het onderzoeksverslag zelf te verstrekken aan een of meer andere deelnemers, wikkelen de andere deelnemers van het SIEF de registratie verder af alsof er geen desbetreffend onderzoek in het SIEF beschikbaar is.
5.
Tegen de besluiten van het Agentschap overeenkomstig de leden 2 en 3 van dit artikel kan overeenkomstig de artikelen 91, 92 en 93 beroep worden ingesteld.
6.
Aan de eigenaar van het onderzoek die heeft geweigerd de kosten op te geven of het onderzoeksverslag te verstrekken, als bedoeld in lid 3 of lid 4, wordt een sanctie opgelegd overeenkomstig artikel 126.
TITEL IV
INFORMATIE IN DE TOELEVERINGSKETEN
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (cited)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (context)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

## lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e

- inputSha256: `a55866205ee08d6b1f93e25a88a0476cc0a260430541b4c5ba077a4050236249`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f3ed4130-874d-4c12-8d90-37a0caef1c3e",
 "kind": "obligation",
 "title": "REACH Article 31(9) — safety data sheet updates",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c104dc3a25c3c7fa91c1b676",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De leveranciers passen het onverwijld aan in de volgende gevallen:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c104dc3a25c3c7fa91c1b676",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c104dc3a25c3c7fa91c1b676",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zodra een autorisatie is verleend of geweigerd;"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-c104dc3a25c3c7fa91c1b676",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zodra een beperking is opgelegd."
  },
  {
   "id": "e5",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-3322fd2f0a6771672b0a6645",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Elke aanpassing na de registratie bevat het registratienummer."
  }
 ],
 "actor": {
  "text": "Supplier of a safety data sheet.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "action": {
  "text": "Update the safety data sheet; each update after registration includes the registration number.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "New information that may affect risk-management measures or new information about hazards becomes available; an authorisation is granted or refused; or a restriction is imposed.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Without delay.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3",
    "e4"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Separate, linked distribution obligation in Article 31(9), second subparagraph: provide the new dated revision, marked with the revision date, free on paper or electronically to all previous recipients supplied the substance or mixture in the preceding twelve months (archived passage p-3322fd2f0a6771672b0a6645). The twelve-month period identifies recipients, not the time allowed to update the sheet. This record covers the revision obligation; a separate atomic distribution rule remains a coverage gap.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

### eu-reach-regulation-1907-2006 p-c104dc3a25c3c7fa91c1b676 (cited)

```text
15.
wettelijk verplichte informatie;
16.
overige informatie.
7.
Alle actoren in de toeleveringsketen die overeenkomstig artikel 14 of 37 een chemischveiligheidsrapport moeten opstellen, nemen de relevante blootstellingsscenario's (met inbegrip van de gebruiks- en de blootstellingscategorieën, naargelang het geval) op in een bijlage bij het veiligheidsinformatieblad met de geïdentificeerde vormen van gebruik, waarin de specifieke omstandigheden zijn opgenomen die uit de toepassing van bijlage XI, punt 3, voortvloeien.
Elke downstreamgebruiker neemt de relevante blootstellingsscenario's op en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor geïdentificeerde vormen van gebruik.
Elke distributeur verstrekt relevante blootstellingsscenario's en gebruikt andere relevante informatie uit het hem verstrekte veiligheidsinformatieblad bij het opstellen van zijn eigen veiligheidsinformatieblad voor vormen van gebruik waarvoor hij overeenkomstig artikel 37, lid 2, informatie heeft verstrekt.
▼M3
8.
Een veiligheidsinformatieblad wordt gratis op papier of elektronisch verstrekt uiterlijk op de datum waarop de stof of het mengsel voor het eerst is geleverd.;
▼C1
9.
De leveranciers passen het onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
c)
zodra een beperking is opgelegd.
```

### eu-reach-regulation-1907-2006 p-3322fd2f0a6771672b0a6645 (context)

```text
De nieuwe gedagtekende versie van de informatie, voorzien van de vermelding „Herziening van ... (datum)”, wordt gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
▼M3
10.
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.
▼C1
```

### eu-reach-regulation-1907-2006 p-87a45f3b3b6510e099eb0a9e (context)

```text
Artikel 32
Verplichting om aan de verdere toeleveringsketen informatie door te geven over stoffen als zodanig of in ►M3 mengsels ◄ waarvoor geen veiligheidsinformatieblad vereist is
1.
Elke leverancier van een stof als zodanig of in een ►M3 mengsel ◄ die geen veiligheidsinformatieblad overeenkomstig artikel 31 hoeft in te dienen, verstrekt de afnemer de volgende informatie:
a)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar, voor elke stof waarvoor krachtens onderdeel b), c) of d) van dit lid informatie wordt verstrekt;
b)
een vermelding of de stof autorisatieplichtig is en de bijzonderheden van eventuele in deze toeleveringsketen krachtens titel VII verleende of geweigerde autorisaties;
c)
de bijzonderheden van eventuele krachtens titel VIII opgelegde beperkingen;
d)
andere beschikbare toepasselijke informatie over de stof die nodig is voor de vaststelling en toepassing van passende risicobeheersmaatregelen, inclusief de specifieke omstandigheden die uit de toepassing van bijlage XI, punt 3, voortvloeien.
2.
De in lid 1 bedoelde informatie wordt gratis op papier of elektronisch verstrekt uiterlijk bij de eerste levering van een stof als zodanig of in een ►M3 mengsel ◄ na 1 juni 2007.
3.
De leveranciers passen deze informatie onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
```

## lk-ea7b0dc8-230e-45c1-bc60-2372517faf32

- inputSha256: `729e2395b6bf50c0d3896b22ad68cb65e531945f9daf9d041e41a407c81b3507`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ea7b0dc8-230e-45c1-bc60-2372517faf32",
 "kind": "obligation",
 "title": "REACH Article 32(1)(c)–(d) — information when no safety data sheet is required",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-87a45f3b3b6510e099eb0a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "die geen veiligheidsinformatieblad overeenkomstig artikel 31 hoeft in te dienen, verstrekt de afnemer de volgende informatie:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-87a45f3b3b6510e099eb0a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de bijzonderheden van eventuele krachtens titel VIII opgelegde beperkingen;"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-87a45f3b3b6510e099eb0a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "andere beschikbare toepasselijke informatie over de stof die nodig is voor de vaststelling en toepassing van passende risicobeheersmaatregelen"
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-87a45f3b3b6510e099eb0a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "inclusief de specifieke omstandigheden die uit de toepassing van bijlage XI, punt 3, voortvloeien."
  },
  {
   "id": "e5",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-87a45f3b3b6510e099eb0a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De in lid 1 bedoelde informatie wordt gratis op papier of elektronisch verstrekt uiterlijk bij de eerste levering"
  },
  {
   "id": "e6",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-87a45f3b3b6510e099eb0a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "na 1 juni 2007."
  }
 ],
 "actor": {
  "text": "Supplier of a substance on its own or in a mixture not required to provide a safety data sheet under Article 31.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Communicate applicable Title VIII restriction details and other available relevant information necessary to identify and apply appropriate risk-management measures, including specific conditions resulting from Annex XI section 3, free on paper or electronically.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [
  {
   "text": "No safety data sheet required under Article 31.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "No later than the first delivery of the substance on its own or in a mixture after 1 June 2007.",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Article 32(1)(a) and (b) specify additional information. Article 32(3) separately requires updating and providing revised information to prior recipients supplied within the preceding twelve months; that distinct obligation is not represented by this first-delivery record.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-3322fd2f0a6771672b0a6645 (context)

```text
De nieuwe gedagtekende versie van de informatie, voorzien van de vermelding „Herziening van ... (datum)”, wordt gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
▼M3
10.
Indien stoffen in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 december 2010 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 67/548/EEG in het veiligheidsinformatieblad worden opgenomen.
Van 1 december 2010 tot 1 juni 2015 wordt in de veiligheidsinformatiebladen voor stoffen zowel de indeling overeenkomstig Richtlijn 67/548/EEG als die overeenkomstig Verordening (EG) nr. 1272/2008 vermeld.
Indien mengsels in de periode tussen de inwerkingtreding van Verordening (EG) nr. 1272/2008 en 1 juni 2015 overeenkomstig die verordening worden ingedeeld, kan die indeling samen met de indeling overeenkomstig Richtlijn 1999/45/EG in het veiligheidsinformatieblad worden opgenomen. Tot 1 juni 2015 wordt de indeling van stoffen of mengsels die zowel ingedeeld als geëtiketteerd zijn overeenkomstig Verordening (EG) nr. 1272/2008 evenwel samen met de indeling van de stof, het mengsel of de bestanddelen daarvan overeenkomstig Richtlijn 67/548/EEG, respectievelijk Richtlijn 1999/45/EG in het veiligheidsinformatieblad opgenomen.
▼C1
```

### eu-reach-regulation-1907-2006 p-87a45f3b3b6510e099eb0a9e (cited)

```text
Artikel 32
Verplichting om aan de verdere toeleveringsketen informatie door te geven over stoffen als zodanig of in ►M3 mengsels ◄ waarvoor geen veiligheidsinformatieblad vereist is
1.
Elke leverancier van een stof als zodanig of in een ►M3 mengsel ◄ die geen veiligheidsinformatieblad overeenkomstig artikel 31 hoeft in te dienen, verstrekt de afnemer de volgende informatie:
a)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar, voor elke stof waarvoor krachtens onderdeel b), c) of d) van dit lid informatie wordt verstrekt;
b)
een vermelding of de stof autorisatieplichtig is en de bijzonderheden van eventuele in deze toeleveringsketen krachtens titel VII verleende of geweigerde autorisaties;
c)
de bijzonderheden van eventuele krachtens titel VIII opgelegde beperkingen;
d)
andere beschikbare toepasselijke informatie over de stof die nodig is voor de vaststelling en toepassing van passende risicobeheersmaatregelen, inclusief de specifieke omstandigheden die uit de toepassing van bijlage XI, punt 3, voortvloeien.
2.
De in lid 1 bedoelde informatie wordt gratis op papier of elektronisch verstrekt uiterlijk bij de eerste levering van een stof als zodanig of in een ►M3 mengsel ◄ na 1 juni 2007.
3.
De leveranciers passen deze informatie onverwijld aan in de volgende gevallen:
a)
zodra er nieuwe informatie die van invloed kan zijn op de risicobeheersmaatregelen of nieuwe informatie over de gevaren beschikbaar komt;
b)
zodra een autorisatie is verleend of geweigerd;
```

### eu-reach-regulation-1907-2006 p-cb2becad2c0a1f877a0eb532 (context)

```text
c)
zodra een beperking is opgelegd.
Voorts wordt de bijgewerkte informatie gratis op papier of elektronisch verstrekt aan alle eerdere afnemers aan wie zij de stof of het ►M3 mengsel ◄ in de voorafgaande twaalf maanden hebben geleverd. Elke aanpassing na de registratie bevat het registratienummer.
```

## lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d

- inputSha256: `586e72cea0f5e9f6dca576da89ed153f7f92d0063fbe326e8f836c1faec281b5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-287b5fd2-d55a-43a8-9d8e-1f308a5d375d",
 "kind": "obligation",
 "title": "REACH Article 38(1) — downstream-user reporting triggers",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e571e655b5e613a0a76d0342",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e571e655b5e613a0a76d0342",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-e571e655b5e613a0a76d0342",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f)."
  },
  {
   "id": "e4",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-687c240e00982f442c81be8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een"
  },
  {
   "id": "e5",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-687c240e00982f442c81be8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c)."
  }
 ],
 "actor": {
  "text": "Downstream user of a substance registered upstream under Article 6 or 18.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "action": {
  "text": "Report the information specified in Article 38(2) to ECHA where one of the specified reporting triggers applies.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [
  {
   "text": "Chemical safety report required under Article 37(4), or reliance on Article 37(4)(c) or (f) exemption.",
   "evidenceIds": [
    "e1",
    "e2",
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 38(5): reporting under paragraphs 1–4 is not required for a substance, on its own or in a mixture, used in quantities strictly below one tonne per year for the particular use, unless the downstream user relies on Article 37(4)(c). This exception does not itself create a reporting trigger.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Less than one tonne of the substance per year for the particular use; exactly one tonne is outside this exemption. Distinguish from the total annual use test in Article 37(4)(c).",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "limitations": [
  "Article 38(1) initial reporting is subject to Article 38(5) and Article 39(2). The introductory wording is not a standalone deadline; verify when Article 39(2) applies.",
  "Draft reading of archived Dutch consolidation of 22 June 2026; verify authentic text, amendments, scope, effective period and exceptions independently. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-3ab8c8c096a20fac97f8fd66 (context)

```text
d)
door de downstreamgebruiker wordt een blootstellingsscenario toegepast of aanbevolen dat ten minste de voorwaarden omvat die beschreven zijn in het aan hem in het veiligheidsinformatieblad verstrekte blootstellingsscenario;
e)
de stof komt in een ►M3 mengsel ◄ voor in een lagere concentratie dan de concentraties die zijn vermeld in artikel 14, lid 2;
f)
de downstreamgebruiker gebruikt de stof voor onderzoek en ontwikkeling gericht op producten en procedés, en de risico's voor de gezondheid van de mens en voor het milieu worden afdoende beheerst, overeenkomstig de wettelijke voorschriften inzake de bescherming van werknemers en het milieu.
5.
Door elke downstreamgebruiker worden passende maatregelen vastgesteld, toegepast en, indien passend, aanbevolen om de risico's afdoende te beheersen die zijn vastgesteld in:
a)
de aan hem verstrekte veiligheidsinformatiebladen; of
b)
zijn eigen chemischeveiligheidsbeoordeling;
c)
enige informatie over risicobeheersmaatregelen die hem overeenkomstig artikel 32 is verstrekt.
6.
Wanneer een downstreamgebruiker geen chemischeveiligheidsrapport overeenkomstig lid 4, onder c), opstelt beoordeelt hij het gebruik van de stof, en treft hij passende risicobeheersmaatregelen om ervoor te zorgen dat de risico's voor de gezondheid van de mens en voor het milieu afdoende worden beheerst. Deze informatie wordt opgenomen in de door hem opgestelde veiligheidsinformatiebladen.
7.
Downstreamgebruikers zorgen ervoor dat hun chemischeveiligheidsrapporten steeds worden bijgewerkt en beschikbaar zijn.
8.
Het overeenkomstig lid 4 van dit artikel opgestelde chemischeveiligheidsrapport hoeft geen betrekking te hebben op de risico's voor de gezondheid van de mens die voortvloeien uit de in artikel 14, lid 5, vermelde vormen van eindgebruik.
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (cited)

```text
Artikel 38
Verplichting voor downstreamgebruikers om informatie te melden
1.
Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:
a)
overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of
b)
een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f).
2.
De downstreamgebruiker vermeldt de volgende informatie:
a)
zijn identiteit en contactgegevens overeenkomstig punt 1.1 van bijlage VI;
b)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI;
d)
de identiteit van de fabrikant(en), de importeur(s), of andere leverancier(s) overeenkomstig punt 1.1 van bijlage VI;
e)
een beknopte algemene beschrijving van de vormen van gebruik overeenkomstig punt 3.5 van bijlage VI, alsmede van de voorwaarden voor de vormen van gebruik;
```

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (context)

```text
f)
tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c), een voorstel voor aanvullende proeven op gewervelde dieren, indien hij die nodig acht om zijn chemischeveiligheidsbeoordeling aan te vullen.
3.
Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan.
4.
Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap.
5.
De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een ►M3 mengsel ◄ in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c).
```

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (context)

```text
Artikel 39
Toepassing van de verplichtingen voor downstreamgebruikers
1.
Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen.
2.
Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen.
TITEL VI
BEOORDELING
HOOFDSTUK 1
Dossierbeoordeling
```

## lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40

- inputSha256: `d8a8e3f1dd3f129d572118a98afb7ebdf3e0680812e64ff2732183abba92771a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-8c9680c7-e9ca-45f4-996e-83c9990b5b40",
 "kind": "obligation",
 "title": "REACH Article 38(3) — update notified information",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-687c240e00982f442c81be8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-687c240e00982f442c81be8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-687c240e00982f442c81be8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c)."
  }
 ],
 "actor": {
  "text": "Downstream user who has notified information under Article 38(1).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Update the notified information when it changes.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Change in information previously notified under Article 38(1).",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 38(5): reporting under paragraphs 1–4 is not required for a substance, on its own or in a mixture, used in quantities strictly below one tonne per year for the particular use, unless the downstream user relies on Article 37(4)(c). This exception does not itself create a reporting trigger.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "Without delay.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Less than one tonne of the substance per year for the particular use; exactly one tonne is outside this exemption. Distinguish from the total annual use test in Article 37(4)(c).",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "The update duty is without delay when information reported under Article 38(1) changes; the six-month Article 39(2) period is not a new grace period for each change. Article 38(5) applies.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (context)

```text
Artikel 38
Verplichting voor downstreamgebruikers om informatie te melden
1.
Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:
a)
overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of
b)
een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f).
2.
De downstreamgebruiker vermeldt de volgende informatie:
a)
zijn identiteit en contactgegevens overeenkomstig punt 1.1 van bijlage VI;
b)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI;
d)
de identiteit van de fabrikant(en), de importeur(s), of andere leverancier(s) overeenkomstig punt 1.1 van bijlage VI;
e)
een beknopte algemene beschrijving van de vormen van gebruik overeenkomstig punt 3.5 van bijlage VI, alsmede van de voorwaarden voor de vormen van gebruik;
```

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (cited)

```text
f)
tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c), een voorstel voor aanvullende proeven op gewervelde dieren, indien hij die nodig acht om zijn chemischeveiligheidsbeoordeling aan te vullen.
3.
Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan.
4.
Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap.
5.
De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een ►M3 mengsel ◄ in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c).
```

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (context)

```text
Artikel 39
Toepassing van de verplichtingen voor downstreamgebruikers
1.
Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen.
2.
Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen.
TITEL VI
BEOORDELING
HOOFDSTUK 1
Dossierbeoordeling
```

## lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604

- inputSha256: `3d2291e99136833c3ed9d50852ea4d0dd6b213422d6a7a0191c896f736abba25`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-de6d37ee-1aa1-4e5e-8ced-ab50ed21b604",
 "kind": "obligation",
 "title": "REACH Article 38(4) — different substance classification",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-687c240e00982f442c81be8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-687c240e00982f442c81be8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-687c240e00982f442c81be8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c)."
  }
 ],
 "actor": {
  "text": "Downstream user whose substance classification differs from its supplier's.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Notify ECHA of the difference.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Classification differs from the supplier's classification.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 38(5): reporting under paragraphs 1–4 is not required for a substance, on its own or in a mixture, used in quantities strictly below one tonne per year for the particular use, unless the downstream user relies on Article 37(4)(c). This exception does not itself create a reporting trigger.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "Less than one tonne of the substance per year for the particular use; exactly one tonne is outside this exemption. Distinguish from the total annual use test in Article 37(4)(c).",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "The reporting obligation concerns formal classification, not workplace observations. ECHA guidance addresses differences from all suppliers; do not treat guidance as an amendment to the binding text. Article 38(5) and Article 39(2) apply where relevant.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (context)

```text
Artikel 38
Verplichting voor downstreamgebruikers om informatie te melden
1.
Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:
a)
overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of
b)
een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f).
2.
De downstreamgebruiker vermeldt de volgende informatie:
a)
zijn identiteit en contactgegevens overeenkomstig punt 1.1 van bijlage VI;
b)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI;
d)
de identiteit van de fabrikant(en), de importeur(s), of andere leverancier(s) overeenkomstig punt 1.1 van bijlage VI;
e)
een beknopte algemene beschrijving van de vormen van gebruik overeenkomstig punt 3.5 van bijlage VI, alsmede van de voorwaarden voor de vormen van gebruik;
```

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (cited)

```text
f)
tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c), een voorstel voor aanvullende proeven op gewervelde dieren, indien hij die nodig acht om zijn chemischeveiligheidsbeoordeling aan te vullen.
3.
Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan.
4.
Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap.
5.
De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een ►M3 mengsel ◄ in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c).
```

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (context)

```text
Artikel 39
Toepassing van de verplichtingen voor downstreamgebruikers
1.
Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen.
2.
Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen.
TITEL VI
BEOORDELING
HOOFDSTUK 1
Dossierbeoordeling
```

## lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234

- inputSha256: `da7ce5079815c3bfd35acb65c4fa47f9cf45cc990cea1d9581cdf98053753aa2`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-08079669-03da-4a1f-9aa8-5a1bfbeb5234",
 "kind": "deadline",
 "title": "REACH Article 39(2) — downstream-user Article 38 deadline",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-f4a2eef3daa1605daeeef493",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen."
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-687c240e00982f442c81be8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een"
  },
  {
   "id": "e3",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-687c240e00982f442c81be8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c)."
  }
 ],
 "actor": {
  "text": "Downstream user receiving a registration number via a supplier safety data sheet.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Comply with Article 38 reporting requirements where applicable.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Receipt of registration number communicated in the supplier safety data sheet.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Article 38(5): reporting under paragraphs 1–4 is not required for a substance, on its own or in a mixture, used in quantities strictly below one tonne per year for the particular use, unless the downstream user relies on Article 37(4)(c). This exception does not itself create a reporting trigger.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "timing": [
  {
   "text": "Within six months of receipt.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Less than one tonne of the substance per year for the particular use; exactly one tonne is outside this exemption. Distinguish from the total annual use test in Article 37(4)(c).",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "The six-month period after receipt of the registration number applies only to obligations triggered under Article 38; it does not restart for later changes to previously reported information (Article 38(3)).",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-687c240e00982f442c81be8f (context)

```text
f)
tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c), een voorstel voor aanvullende proeven op gewervelde dieren, indien hij die nodig acht om zijn chemischeveiligheidsbeoordeling aan te vullen.
3.
Indien een wijziging optreedt in de overeenkomstig lid 1 gemelde informatie, past de downstreamgebruiker die informatie onverwijld aan.
4.
Indien zijn indeling van een stof afwijkt van die van zijn leverancier, meldt de downstreamgebruiker dat aan het Agentschap.
5.
De meldingsplicht van de leden 1 tot en met 4 van dit artikel geldt niet voor stoffen die de downstreamgebruiker als zodanig of in een ►M3 mengsel ◄ in hoeveelheden van minder dan 1 ton per jaar voor dat specifieke gebruik gebruikt, tenzij de downstreamgebruiker gebruikmaakt van de uitzondering van artikel 37, lid 4, onder c).
```

### eu-reach-regulation-1907-2006 p-f4a2eef3daa1605daeeef493 (cited)

```text
Artikel 39
Toepassing van de verplichtingen voor downstreamgebruikers
1.
Binnen twaalf maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 37 voldoen.
2.
Binnen zes maanden na ontvangst van een registratienummer dat hun door hun leveranciers in een veiligheidsinformatieblad wordt meegedeeld, moeten de downstreamgebruikers aan de voorschriften van artikel 38 voldoen.
TITEL VI
BEOORDELING
HOOFDSTUK 1
Dossierbeoordeling
```

### eu-reach-regulation-1907-2006 p-190658e8f7d7a0c97aad37f7 (context)

```text
Artikel 40
Onderzoek van testvoorstellen
▼M3
1.
Het Agentschap onderzoekt elk testvoorstel uiteengezet in een registratie of een rapport van een downstreamgebruiker ten behoeve van de verstrekking van de in de bijlagen IX en X vermelde informatie voor een stof. Prioriteit wordt gegeven aan de registratie van stoffen die PBT-, zPzB-, sensibiliserende en/of kankerverwekkende, mutagene en voor de voortplanting giftige (CMR) eigenschappen hebben of kunnen hebben, en van stoffen in hoeveelheden van meer dan 100 ton per jaar met gebruik dat resulteert in wijdverspreide en diffuse blootstelling, mits zij voldoen aan de criteria voor indeling in een of meer van de volgende gevarenklassen of categorieën van bijlage I bij Verordening (EG) nr. 1272/2008:
a)
de gevarenklassen 2.1 tot en met 2.4, 2.6 en 2.7, 2.8 typen A en B, 2.9, 2.10, 2.12, 2.13 categorieën 1 en 2, 2.14 categorieën 1 en 2, en 2.15 typen A tot en met F;
b)
de gevarenklassen 3.1 tot en met 3.6, 3.7 schadelijke effecten op de seksuele functie en de vruchtbaarheid of de ontwikkeling, 3.8 andere effecten dan een narcotische werking, 3.9 en 3.10;
c)
gevarenklasse 4.1;
d)
gevarenklasse 5.1.
▼C1
2.
Informatie in verband met testvoorstellen waarin testen met gewervelde dieren voorkomen, worden gepubliceerd op de website van het Agentschap. Het Agentschap publiceert op zijn website de naam van de stof, het gevaarseindpunt waarvoor de test met gewervelde dieren wordt voorgesteld, en de uiterste datum waarop eventuele informatie van derde partijen is vereist. Het Agentschap verzoekt derde partijen om, in de door het Agentschap voorgeschreven vorm, wetenschappelijk valide informatie en studies met betrekking tot de toepasselijke stof en het eindpunt naar graad van gevaarlijkheid waarop het testvoorstel betrekking heeft binnen 45 dagen na de publicatiedatum in te dienen. Bij de vaststelling van zijn besluit overeenkomstig lid 3 houdt het Agentschap rekening met alle ontvangen wetenschappelijk valide informatie en studies.
3.
Het Agentschap stelt op basis van het in lid 1 bedoelde onderzoek een ontwerp op van een van de volgende besluiten, dat volgens de procedure van de artikelen 50 en 51 wordt vastgesteld:
a)
een besluit waarbij de betrokken registranten of downstreamgebruikers worden verplicht de voorgestelde test uit te voeren en waarbij een uiterste termijn wordt gesteld voor de indiening van de samenvatting van de testresultaten, of de uitgebreide onderzoekssamenvatting, indien vereist overeenkomstig bijlage I;
```

### eu-reach-regulation-1907-2006 p-e571e655b5e613a0a76d0342 (context)

```text
Artikel 38
Verplichting voor downstreamgebruikers om informatie te melden
1.
Alvorens een downstreamgebruiker begint of doorgaat met een bepaald gebruik van een door een actor eerder in de toeleveringsketen overeenkomstig artikel 6 of 18 geregistreerde stof, deelt hij de in lid 2 van dit artikel genoemde informatie aan het Agentschap mee indien hij:
a)
overeenkomstig artikel 37, lid 4, een chemischeveiligheidsrapport moet opstellen; of
b)
een beroep doet op de vrijstelling in artikel 37, lid 4, onder c) of onder f).
2.
De downstreamgebruiker vermeldt de volgende informatie:
a)
zijn identiteit en contactgegevens overeenkomstig punt 1.1 van bijlage VI;
b)
de in artikel 20, lid 3, bedoelde registratienummers, indien beschikbaar;
c)
de identiteit van de stoffen overeenkomstig de punten 2.1 tot en met 2.3.4 van bijlage VI;
d)
de identiteit van de fabrikant(en), de importeur(s), of andere leverancier(s) overeenkomstig punt 1.1 van bijlage VI;
e)
een beknopte algemene beschrijving van de vormen van gebruik overeenkomstig punt 3.5 van bijlage VI, alsmede van de voorwaarden voor de vormen van gebruik;
```

## lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f

- inputSha256: `abdac1cfb522cf12785f3d40e3a01783379c2667b5f592e6c01050a6a3ca39d0`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-9b17fb12-1d3f-4fa8-ac9e-c365177fa83f",
 "kind": "obligation",
 "title": "REACH Article 35 — employee access to chemical safety information",
 "jurisdiction": "EU",
 "regulatoryIds": [
  "REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-a902922af71ad1e23f99c848",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Werknemers en hun vertegenwoordigers krijgen van hun werkgever toegang tot de overeenkomstig de artikelen 31 en 32 verstrekte informatie over de stoffen of"
  },
  {
   "id": "e2",
   "sourceId": "eu-reach-regulation-1907-2006",
   "sourceSha256": "182c33ea9dde31f807023b41b65e428e70ed9aa8b7c911bda8152e7b71c5f093",
   "passageId": "p-a902922af71ad1e23f99c848",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "die zij bij hun werk gebruiken of waaraan zij bij hun werk kunnen worden blootgesteld."
  }
 ],
 "actor": {
  "text": "Employer.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Give workers and their representatives access to information supplied under Articles 31 and 32.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Substances or mixtures used by workers or to which they may be exposed at work.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Article 35 does not prescribe a particular software portal or communication format. Check Belgian workplace information and training duties independently.",
  "Draft reading of the archived Dutch consolidation of 22 June 2026. Verify authentic publication, amendments, effective period, scope and exceptions independently. Empty arrays do not establish absence of conditions or exceptions. No executable rule."
 ]
}
```

### eu-reach-regulation-1907-2006 p-db1344ddf3a428cd05580779 (context)

```text
Artikel 34
Verplichting om hogerop in de toeleveringsketen informatie door te geven over stoffen en ►M3 mengsels ◄
Alle actoren in de toeleveringsketen van een stof of ►M3 mengsel ◄ geven aan de vorige actor of distributeur in de toeleveringsketen de volgende informatie door:
a)
nieuwe informatie over gevaarlijke eigenschappen, ongeacht het betrokken gebruik;
b)
alle overige informatie die twijfel kan doen ontstaan over de geschiktheid van de risicobeheersmaatregelen die in een aan hen verstrekt veiligheidsinformatieblad zijn vermeld, zulks uitsluitend voor geïdentificeerd gebruik.
De distributeurs geven die informatie door aan de vorige actor of distributeur in de toeleveringsketen.
```

### eu-reach-regulation-1907-2006 p-a902922af71ad1e23f99c848 (cited)

```text
Artikel 35
Toegang van werknemers tot informatie
Werknemers en hun vertegenwoordigers krijgen van hun werkgever toegang tot de overeenkomstig de artikelen 31 en 32 verstrekte informatie over de stoffen of ►M3 mengsels ◄ die zij bij hun werk gebruiken of waaraan zij bij hun werk kunnen worden blootgesteld.
```

### eu-reach-regulation-1907-2006 p-773fac9bd20bf4bbeb911b74 (context)

```text
Artikel 36
Verplichting om informatie te bewaren
1.
Elke fabrikant, importeur, downstreamgebruiker of distributeur verzamelt alle informatie die hij nodig heeft om zijn verplichtingen krachtens deze verordening te vervullen en houdt die informatie beschikbaar gedurende ten minste tien jaar nadat hij de stof of het ►M3 mengsel ◄ voor het laatst heeft vervaardigd, ingevoerd, geleverd of gebruikt. Deze informatie wordt, onverminderd de titels II en VI, door de bedoelde fabrikant, importeur, downstreamgebruiker of distributeur op verzoek onverwijld verstrekt of beschikbaar gesteld aan een bevoegde instantie van de lidstaat waar hij is gevestigd of aan het Agentschap.
2.
Indien een registrant, downstreamgebruiker of distributeur zijn activiteiten beëindigt, of zijn activiteiten geheel of gedeeltelijk overdraagt aan een derde, is degene die verantwoordelijk is voor de liquidatie van de onderneming van de registrant, downstreamgebruiker of distributeur of die de verantwoordelijkheid op zich neemt om de stof of het ►M3 mengsel ◄ in kwestie in de handel te brengen, gehouden aan de verplichting van lid 1 in plaats van de registrant, downstreamgebruiker of distributeur.
TITEL V
DOWNSTREAMGEBRUIKERS
```

