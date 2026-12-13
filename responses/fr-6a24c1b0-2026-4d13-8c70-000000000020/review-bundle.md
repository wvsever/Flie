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
  "seconds": 15.7,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.1,
  "detail": "run by the remote factory executor at 8e1a041fa8af0e06835e144277859054a5772ab8"
 }
]
```

## lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583

- inputSha256: `7742dc857ff92dbdf3bbad209d6e577d73174f59582f64e86aee3525b3110789`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583",
 "kind": "exception",
 "title": "Royal decree no. 7 on imports, art. 27, §§ 1-3 (unofficial FisconetPlus coordination): goods imported by approved public or charitable bodies for free distribution to disaster victims in the EU can be imported free of VAT after a European Commission decision, but materials and equipment for rebuilding the disaster areas are excluded",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-d4d2c8992ed4877d3f4f1a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "soit d'être distribués gratuitement à des victimes de catastrophes affectant le territoire d'un ou\nde plusieurs Etats membres"
  },
  {
   "id": "e2",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-d4d2c8992ed4877d3f4f1a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "les biens importés par des institutions publiques ou par d'autres organismes à caractère charitable ou\nphilanthropique agréés par le Ministre des Finances ou son délégué"
  },
  {
   "id": "e3",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-2cee66137e5ca52693218e00",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Sont exclus de l'exonération les matériaux et les matériels destinés à la reconstruction des zones\nsinistrées."
  },
  {
   "id": "e4",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-05ba3d8551e74c232a8fca81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "L'octroi de l'exonération est subordonné à une décision de la Commission européenne."
  }
 ],
 "actor": {
  "text": "Public institutions and approved charitable or philanthropic bodies importing goods from outside the EU.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "May import goods free of VAT to distribute them free of charge to, or put them at the disposal of, victims of disasters affecting one or more Member States.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The exemption depends on a decision of the European Commission (pending it, import under suspension against an undertaking to pay).",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Materials and equipment intended for the reconstruction of the disaster areas are excluded from the exemption.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-9b27722299051a9dbdec22193917e774 (batch P1-069). Assigned passages p-d4d2c8992ed4877d3f4f1a9e, p-2cee66137e5ca52693218e00, p-05ba3d8551e74c232a8fca81; §§ 4-7 (control, loan or transfer, loss of conditions) were read without a separate proposition.",
  "Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 7 of 29 December 1992 on imports. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.",
  "For Flie: a construction company rebuilding after a disaster cannot rely on this import exemption for its materials. No product change.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8cce1d4eb68be70179bd92b9 (context)

```text
Article 27
(Le texte de l’AR n° 7, article 27, est remplacé à partir du 24.07.2015 (Art. 2, AR 29.06.2015, M.B. 14.07.2015, p. 45887))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d4d2c8992ed4877d3f4f1a9e (cited)

```text
§ 1er. Sont admis définitivement en exonération de la taxe :
1° les biens importés par des institutions publiques ou par d'autres organismes à caractère charitable ou
philanthropique agréés par le Ministre des Finances ou son délégué, en vue:
a) soit d'être distribués gratuitement à des victimes de catastrophes affectant le territoire d'un ou
de plusieurs Etats membres;
b) soit d'être mis gratuitement à la disposition des victimes de telles catastrophes tout en restant
la propriété des organismes considérés;
2° les biens importés dans les mêmes conditions que sous 1° par les unités de secours pour couvrir leurs
besoins pendant la durée de leur intervention.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2cee66137e5ca52693218e00 (context)

```text
§ 2. Sont exclus de l'exonération les matériaux et les matériels destinés à la reconstruction des zones
sinistrées.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-05ba3d8551e74c232a8fca81 (context)

```text
§ 3. L'octroi de l'exonération est subordonné à une décision de la Commission européenne.
Dans l'attente de la notification de la décision de la Commission, l'importation des biens peut être autorisée
aux fins prévues au paragraphe 1er en suspension de la taxe y afférente, moyennant l'engagement de
l'organisme importateur de l'acquitter si l'exonération n'est pas accordée.
- AR n° 7 / 17 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 7 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-97e3a0868546138bf82bb59a (context)

```text
§ 4. L'exonération n'est accordée qu'aux organismes dont les écritures permettent à l'administration de
contrôler leurs opérations et qui offrent toutes les garanties estimées nécessaires.
```

## lk-a625e791-c6c6-407b-9579-a9d77fd49399

- inputSha256: `f54bd15e3c7537d7e6af105f3f264aedd7d1043e5f8827f74d227d958386d20b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-a625e791-c6c6-407b-9579-a9d77fd49399",
 "kind": "financial",
 "title": "Royal decree no. 3 art. 21ter (historical, only for tax that became chargeable before 1 January 2019): a taxable person letting a building with VAT under VAT Code art. 44, § 3, 2°, d) could regularise the deduction for unused goods and services and capital goods, reduced by one fifth or one fifteenth per year, through box 71 of the periodic return, with full mention in the last 2019 return",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-de2d5b6548d8408aeefc9434",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019"
  },
  {
   "id": "e2",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-bfc8a05ec8e3e1c104e6bf5f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:"
  },
  {
   "id": "e3",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-bfc8a05ec8e3e1c104e6bf5f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9"
  },
  {
   "id": "e4",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-45f75a697a916dd686ccc6e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte"
  },
  {
   "id": "e5",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-45f75a697a916dd686ccc6e6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019."
  },
  {
   "id": "e6",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-c47642cb974816a28d4d756e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019."
  },
  {
   "id": "e7",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-fb248562aa689b69141f5ab2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht."
  },
  {
   "id": "e8",
   "sourceId": "vat-royal-decree-3",
   "sourceSha256": "e85d2574e6bee428d0c2bde19741e67635ef79b6f95c1895c791b4260f60edeb",
   "passageId": "p-de2d5b6548d8408aeefc9434",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "werd ingevoegd met ingang van 27.05.2019"
  }
 ],
 "actor": {
  "text": "Taxable person letting a building or part of a building with VAT under VAT Code art. 44, § 3, 2°, d).",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "Could regularise the deduction of input VAT that did not give a full right to deduct when it became chargeable.",
  "evidenceIds": [
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Only for tax that became chargeable before 1 January 2019.",
   "evidenceIds": [
    "e1",
    "e6"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Article inserted from 27 May 2019; regularisation set against box 71; amounts not used in the first eleven monthly or three quarterly 2019 returns go in full into the twelfth monthly or fourth quarterly 2019 return.",
   "evidenceIds": [
    "e8",
    "e4",
    "e5"
   ]
  },
  {
   "text": "The Minister of Finance sets the detailed rules.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Capital goods: non-deducted tax reduced by one fifth or one fifteenth per year.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-2edab4b09f113d4dfeacf972c03d683c.",
  "Source: royal decree no. 3 of 10 December 1969 as published on FisconetPlus in Dutch (vat-royal-decree-3). The registry records no effective dates and the passages have no version ID; force on the research date (9 December 2026) was not verified against the Belgian Official Gazette.",
  "Historical transitional rule for optional VAT on building lettings; of no current effect for new operations. § 2 (inventory) is outside this package.",
  "For Flie: the company's own VAT deduction accounting; Flie does not compute deductions or revisions. Background for invoicing and purchase records only.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### vat-royal-decree-3 p-392b49c77b42e956c50feb21 (context)

```text
§ 4. Door of vanwege de Minister van Financiën worden de toepassingsmodaliteiten van de herziening en de wijze bepaald waarop deze wordt verricht.
[Top]
```

### vat-royal-decree-3 p-de2d5b6548d8408aeefc9434 (cited)

```text
Artikel 21ter
(De tekst van KB nr. 3, artikel 21ter, werd ingevoegd met ingang van 27.05.2019 (Art. 6, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443). Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4) (*))
[historiek]
```

### vat-royal-decree-3 p-bfc8a05ec8e3e1c104e6bf5f (context)

```text
§ 1. Wanneer een belastingplichtige een gebouw of een gedeelte van een gebouw verhuurt overeenkomstig artikel 44, § 3, 2°, d), van het Wetboek, kan hij zijn recht op aftrek uitoefenen bij wijze van regularisatie voor:
1° de belasting geheven van de andere goederen en diensten dan bedrijfsmiddelen, die nog niet werden gebruikt of verbruikt en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, wanneer die goederen en diensten vervolgens gebruikt worden om handelingen te verrichten bedoeld in dit lid;
2° de belasting geheven van de bedrijfsmiddelen die het voorwerp uitmaken van de handelingen bedoeld in dit lid en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken;
3° de belasting geheven van de bedrijfsmiddelen waarmee de belastingplichtige handelingen verricht bedoeld in dit lid, en die geen volledig recht op aftrek verleenden op het tijdstip waarop de belasting opeisbaar is geworden, voor zover het tijdvak bepaald bij artikel 48, § 2, van het Wetboek niet is verstreken.
Voor de belasting geheven van bedrijfsmiddelen is het bedrag van de regularisatie gelijk aan de belasting die niet in aftrek kon worden gebracht, verminderd met een vijfde of een vijftiende volgens het onderscheid gemaakt in artikel 9, naargelang de aard of het gebruik van het goed, per jaar, vanaf 1 januari van het jaar dat overeenkomstig de artikelen 2 en 9 in aanmerking moet worden genomen voor de berekening van de aftrek tot 31 december van het jaar dat voorafgaat aan het jaar waarin de verhuur bedoeld in het eerste lid een aanvang neemt.
Deze regularisatie gebeurt bij toepassing van de artikelen 45 tot 49 van het Wetboek en overeenkomstig de regels van artikel 3.
```

### vat-royal-decree-3 p-efd438a3e1d9b1405cd8b5fd (context)

```text
§ 2. De regularisatie is afhankelijk van de indiening bij de bevoegde dienst van de administratie belast met de belasting over de toegevoegde waarde waaronder de belastingplichtige ressorteert van een inventaris van de goederen en diensten bedoeld in paragraaf 1, eerste lid.
Die inventaris wordt opgemaakt in twee exemplaren waarvan er één bestemd is voor de in het eerste lid bedoelde dienst. Hij vermeldt op gedetailleerde wijze de goederen en diensten die in aanmerking worden genomen voor de regularisatie, de datum en het nummer van de factuur van de aankoop of het invoerdocument, de maatstaf van heffing waarover ze met de belasting over de toegevoegde waarde werden belast en het te regulariseren bedrag.
```

### vat-royal-decree-3 p-45f75a697a916dd686ccc6e6 (cited)

```text
§ 3. De regularisatie wordt tot beloop van het passende bedrag verricht door toerekening op het aan de Staat verschuldigde bedrag van de belasting in vak 71 van kader VI van de periodieke aangifte bedoeld in artikel 53, § 1, eerste lid, 2°, van het Wetboek. Wanneer het eindresultaat van deze toerekening een door de Staat verschuldigd bedrag is, wordt dat bedrag naar de volgende aangiftetijdvakken overgebracht tot passend beloop van het bedrag van de belasting in vak 71 van die aangiften. Het bedrag van de aftrekbare belasting bedoeld in paragraaf 1 dat niet kon worden toegerekend in de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019, wordt integraal vermeld in de twaalfde maandaangifte of de vierde kwartaalaangifte van het jaar 2019.
In afwijking van artikel 81, § 3, derde lid, van het koninklijk besluit nr. 4 van 29 december 1969 met betrekking tot de teruggaven inzake belasting over de toegevoegde waarde, geschiedt geen ordonnancering of verrichting gelijkgesteld met een betaling voor de tijdvakken waarop de eerste elf maandaangiften of de eerste drie kwartaalaangiften van het jaar 2019 betrekking hebben.
```

### vat-royal-decree-3 p-c47642cb974816a28d4d756e (context)

```text
§ 4. Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019.
```

### vat-royal-decree-3 p-fb248562aa689b69141f5ab2 (context)

```text
§ 5. De Minister van Financiën bepaalt de toepassingsmodaliteiten van de regularisatie en de wijze waarop die wordt verricht.
(*) Dit artikel is enkel van toepassing op de belasting die opeisbaar is geworden vóór 1 januari 2019 (§ 4)
[Top]
```

### vat-royal-decree-3 p-3580d28231d604597bce8926 (context)

```text
Artikel 21quater
(De tekst van artikel 21quater, werd ingevoegd met ingang van 27.05.2019 (Art. 7, KB 12.05.2019, B.S. 27.05.2019, Ed. 1, pg. 50443)
[historiek]
Wanneer een belastingplichtige die een gebouw of een gedeelte van een gebouw verhuurt met toepassing van artikel 44, § 3, 2°, d), van het Wetboek, dat goed overdraagt met vrijstelling van de belasting of een zakelijk recht vestigt of overdraagt op dat goed met vrijstelling van de belasting ten behoeve van een belastingplichtige, en de bestaande huurovereenkomst verder blijft lopen:
1° wordt er naar aanleiding van de overdracht van dat goed geen herziening toegepast in hoofde van de overdrager ervan;
2° worden eventuele herzieningen met betrekking tot de oorspronkelijk in aftrek gebrachte belasting met betrekking tot dat goed die voortvloeien uit gebruikswijzigingen na de overdracht van het goed of na de overdracht of wederoverdracht van een zakelijk recht op dat goed, uitsluitend verricht in hoofde van de overnemer van dat goed.
[Top]
```

## lk-ad6c7175-a808-43e7-b654-1a6c4ad37849

- inputSha256: `746756303dfc46bcfad67a5424941acb6ea55e48346021abb55f0f5ae6378261`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-ad6c7175-a808-43e7-b654-1a6c4ad37849",
 "kind": "amendment",
 "title": "Historical (text in force from 1 January 1990 until 31 December 1992 per FisconetPlus): VAT Code art. 53, § 1 made the customer jointly liable with the supplier for the VAT when the invoice was not issued or had wrong names, addresses, nature or quantity, price or VAT, unless the customer proved the supplier's identity and payment of price and VAT; § 2 put supplementary VAT after an expert valuation on the person against whom it is brought; § 3 put VAT on certain services by foreign suppliers on the recipient",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De medecontractant van de leverancier of van de dienstverrichter is met deze tegenover de Staat hoofdelijk gehouden tot voldoening van de belasting wanneer de factuur of het als zodanig geldend stuk"
  },
  {
   "id": "e2",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "niet werd uitgereikt, onjuiste vermeldingen bevat ten aanzien van de naam en het adres van de bij de handeling betrokken partijen, de aard of de hoeveelheid van de geleverde goederen of verstrekte diensten, de prijs of het toebehoren ervan, of het bedrag van de op de handeling verschuldigde belasting niet of onjuist vermeldt."
  },
  {
   "id": "e3",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De medecontractant die de identiteit van zijn leverancier of dienstverrichter aantoont en bewijst hem de prijs en de bijbehorende belasting of een deel daarvan te hebben betaald, is evenwel in die mate van de hoofdelijke aansprakelijkheid ontslagen."
  },
  {
   "id": "e4",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-f472cdf9aad9d7dcca40b304",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "is de aanvullende belasting verschuldigd door de persoon tegen wie de schattingsprocedure dient te worden ingesteld."
  },
  {
   "id": "e5",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-c2ca8ad68f1afd1350e766b5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De belasting is verschuldigd door de ontvanger van de dienst indien de plaats van de dienst op basis van artikel 21, § 3, 7, geacht wordt zich in België te bevinden en indien de dienstverrichter een in het buitenland gevestigde belastingplichtige is."
  },
  {
   "id": "e6",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-4b6bc511c2674667e1628ab6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))"
  },
  {
   "id": "e7",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-2fb2125737c8db6ba3b6075f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De bepalingen van deze paragraaf zijn niet van toepassing wanneer de medecontractant, op grond van artikel 52, laatste lid, persoonlijk gehouden is tot voldoening van de belasting."
  },
  {
   "id": "e8",
   "sourceId": "vat-code-art-53",
   "sourceSha256": "d3bb99169e27bb267cb8dd60fedd6afd375596fe1d2c0adf54b6ab2ce44952ca",
   "passageId": "p-b37a8ae52a92b6d48ac3a7f7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))"
  }
 ],
 "actor": {
  "text": "The customer of a supplier of goods or services (1990-1992 text).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Was jointly liable with the supplier for the VAT when the required invoice was missing or contained the listed errors.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Supplementary VAT after an expert valuation was owed by the person against whom the valuation procedure was brought; VAT on certain services located in Belgium by foreign suppliers was owed by the recipient, the supplier being jointly liable.",
   "evidenceIds": [
    "e4",
    "e5"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Released to the extent the customer proved the supplier's identity and payment of the price and VAT.",
   "evidenceIds": [
    "e3"
   ]
  },
  {
   "text": "The joint liability of § 1 did not apply where the customer was personally liable for the VAT under art. 52, last paragraph.",
   "evidenceIds": [
    "e7"
   ]
  }
 ],
 "timing": [
  {
   "text": "Text shown as in force from 1 January 1990; replaced from 1 January 1993.",
   "evidenceIds": [
    "e6",
    "e8"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research package rq-b000b4ecfedca7f234daa26bf08ddf45. Passages cited: p-2fb2125737c8db6ba3b6075f (§ 1), p-f472cdf9aad9d7dcca40b304 (§ 2), context p-c2ca8ad68f1afd1350e766b5 (§ 3) and p-4b6bc511c2674667e1628ab6 (version heading).",
  "Source: VAT Code art. 53 as published on FisconetPlus (vat-code-art-53): the current Dutch text 'met ingang van 20.02.2026' followed by earlier versions and a history list. It is an administrative consolidation, not the Official Gazette text; the passages have no version ID, and force on 8 December 2026 and later amendments were not verified.",
  "Historical text only; it no longer applies. Whether a similar joint liability of the customer exists today (for example in VAT Code art. 51bis) was not checked and must not be inferred from this text.",
  "For Flie: no product rule.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### vat-code-art-53 p-4b6bc511c2674667e1628ab6 (context)

```text
Artikel 53
(De tekst van art. 53, werd gewijzigd met ingang van 01.01.1990 (Art. 62, W 08.08.1980 en Art. 117, W 22.12.1989))
```

### vat-code-art-53 p-2fb2125737c8db6ba3b6075f (cited)

```text
§ 1. De medecontractant van de leverancier of van de dienstverrichter is met deze tegenover de Staat hoofdelijk gehouden tot voldoening van de belasting wanneer de factuur of het als zodanig geldend stuk, waarvan het uitreiken is voorgeschreven door de artikelen 50 en 52 of door de ter uitvoering ervan gegeven regelen, niet werd uitgereikt, onjuiste vermeldingen bevat ten aanzien van de naam en het adres van de bij de handeling betrokken partijen, de aard of de hoeveelheid van de geleverde goederen of verstrekte diensten, de prijs of het toebehoren ervan, of het bedrag van de op de handeling verschuldigde belasting niet of onjuist vermeldt.
De medecontractant die de identiteit van zijn leverancier of dienstverrichter aantoont en bewijst hem de prijs en de bijbehorende belasting of een deel daarvan te hebben betaald, is evenwel in die mate van de hoofdelijke aansprakelijkheid ontslagen.
De bepalingen van deze paragraaf zijn niet van toepassing wanneer de medecontractant, op grond van artikel 52, laatste lid, persoonlijk gehouden is tot voldoening van de belasting.
```

### vat-code-art-53 p-f472cdf9aad9d7dcca40b304 (context)

```text
§ 2. Wanneer ten aanzien van goederen en diensten waarvoor de in artikel 59, § 2, bedoelde deskundige schatting kan worden gevorderd bevonden wordt dat de belasting werd voldaan over een onvoldoende maatstaf, is de aanvullende belasting verschuldigd door de persoon tegen wie de schattingsprocedure dient te worden ingesteld.
```

### vat-code-art-53 p-c2ca8ad68f1afd1350e766b5 (context)

```text
§ 3. De belasting is verschuldigd door de ontvanger van de dienst indien de plaats van de dienst op basis van artikel 21, § 3, 7, geacht wordt zich in België te bevinden en indien de dienstverrichter een in het buitenland gevestigde belastingplichtige is. Deze belastingplichtige is hoofdelijk gehouden tot de betaling van de belasting.
De Koning bepaalt de toepassingsmodaliteiten voor de betaling van deze belasting.
[Top]
```

### vat-code-art-53 p-b37a8ae52a92b6d48ac3a7f7 (context)

```text
Artikel 53
(De tekst van art. 53, werd vervangen met ingang van 01.01.1993 (Art. 58, W 28.12.1992))
Belastingplichtigen, met uitzondering van degenen die geen enkel recht op aftrek hebben, zijn gehouden :
1° een aangifte in te dienen bij de aanvang, de wijziging of de stopzetting van hun werkzaamheid;
2° een factuur of een als zodanig geldend stuk uit te reiken voor de door hen verrichte leveringen van goederen en voor de door hen verstrekte diensten;
3° iedere maand aangifte te doen van het bedrag der in dit Wetboek bedoelde handelingen die zij hebben verricht of die aan hen werden verstrekt, gedurende de vorige maand in het kader van hun economische activiteit, van het bedrag van de opeisbare belasting, van de te verrichten aftrek en van de te verrichten herzieningen, en van de gegevens die de Koning noodzakelijk acht om te voldoen aan de door de Europese Gemeenschappen uitgevaardigde reglementering inzake statistieken en om de controle op de toepassing van de belasting te verzekeren;
4° de verschuldigd geworden belasting te voldoen binnen de termijn van indiening van de bij 3° voorgeschreven aangifte.
In afwijking van het eerste lid zijn de in artikel 56, § 2, bedoelde belastingplichtigen gehouden tot de in 1° en 2° van dit lid bepaalde verplichtingen.
[Top]
```

### vat-code-art-53 p-bb38ce2692132d9bb30299fa (context)

```text
§ 2. De belastingplichtige die andere leveringen van goederen of diensten verricht dan die welke krachtens artikel 44 zijn vrijgesteld en die hem geen enkel recht op aftrek verlenen, is ertoe gehouden een factuur uit te reiken aan zijn medecontractant of ervoor te zorgen dat in zijn naam en voor zijn rekening, door zijn medecontractant of een derde een factuur wordt uitgereikt :
1° wanneer hij een levering van goederen of een dienst heeft verricht voor een belastingplichtige of een niet-belastingplichtige rechtspersoon;
2° wanneer hij een in artikel 15, §§ 4 en 5, bedoelde levering van goederen heeft verricht voor elke niet-belastingplichtige persoon;
3° wanneer hij een in artikel 39bis, eerste lid, 2°, bedoelde levering van goederen heeft verricht voor elke niet-belastingplichtige persoon;
4° wanneer, vóór de levering van een goed of vóór de voltooiing van een dienst bedoeld in 1° en 2°, de belasting opeisbaar wordt over de gehele of een deel van de prijs van de handeling, bij toepassing van de artikelen 17, § 1, en 22, § 2;
5° wanneer, vóór een in artikel 39bis, eerste lid, 1° tot 3°, bedoelde levering, de prijs geheel of gedeeltelijk wordt ontvangen.
De uitreiking van facturen door de medecontractant wordt toegestaan op voorwaarde dat er een voorafgaandelijk akkoord is tussen beide partijen en dat iedere factuur het voorwerp uitmaakt van een procedure van aanvaarding door de belastingplichtige die de goederen levert of de diensten verstrekt.
Ieder document dat wijzigingen aanbrengt in en specifiek en ondubbelzinnig verwijst naar de oorspronkelijke factuur geldt als factuur en dient te worden uitgereikt door dezelfde persoon als degene die de oorspronkelijke factuur heeft uitgereikt.
De Koning kan aan de belastingplichtigen de verplichting opleggen een factuur uit te reiken voor de in België verrichte leveringen van goederen of dienstverrichtingen, andere dan deze bedoeld in het eerste lid.
[Top]
```

