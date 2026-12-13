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
  "seconds": 15.9,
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

## lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d

- inputSha256: `fd0c0ab2cf27c2ee29db9dcfd14d68cdc5991d7bbc76425802b963e06731f47b`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c25a0abb-bd45-4468-bd17-3a4f936ce93d",
 "kind": "deadline",
 "title": "Royal decree 27 December 2007 art. 6 §3: sole trader converted to a one-partner company informs the commission",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-f551df350a6a89b7f3ed3d9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 3. Wanneer een geregistreerde aannemer zijn eenmanszaak omvormt"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-f551df350a6a89b7f3ed3d9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "vennootschap binnen vijftien dagen nadat de oprichtingsakte van de"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-f551df350a6a89b7f3ed3d9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Die kennisgeving geldt als een nieuwe aanvraag tot registratie over-"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-f551df350a6a89b7f3ed3d9a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "ten name van de vennootschap."
  }
 ],
 "actor": {
  "text": "Company into which a registered contractor converted his sole proprietorship and of which he is the only partner.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Inform the competent registration commission; the notice counts as a new registration application and the original registration is deemed valid in the company's name pending the decision.",
  "evidenceIds": [
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Within fifteen days after the company's deed of incorporation.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.",
  "Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Art. 6 is repealed from 1 September 2012 (royal decree of 3 August 2012, art. 1). Claims unchanged; they describe the first publication only.",
  "Follow-up 2026-12-09: the registration articles 4 to 18 (including this one) are shown as repealed by royal decree 2012-08-03/08, art. 1, in force 1 September 2012 (consolidated text royal-decree-2007-12-27, passage p-f9936ac6c2a6ecebe4cc5d1d); there is no current registration rule in this decree, so no proposition states one."
 ]
}
```

### royal-decree-2007-12-27-gazette p-dcae1563bd84283be0609ac2 (context)

```text
§ 2. Lorsqu’un entrepreneur enregistré cesse ses activités et que ces § 2. Wanneer een geregistreerde aannemer zijn werkzaamheden
activités sont continuées par le conjoint ou par un ou plusieurs héritiers stopzet en die werkzaamheden worden voortgezet door de echtgenoot
ou successibles en ligne directe de cet entrepreneur, celui qui continue of door één of meer erfgenamen of erfgerechtigden in de rechte lijn van
les activités doit en informer dans les quinze jours la commission die aannemer, moet degene die de werkzaamheden voortzet daarvan
d’enregistrement compétente. Cette information est considérée comme binnen vijftien dagen kennis geven aan de bevoegde registratie-
une demande d’enregistrement conformément à l’article 3. En atten- commissie. Die kennisgeving geldt als een aanvraag tot registratie
dant la décision de la commission, l’enregistrement initial est censé overeenkomstig artikel 3. In afwachting van een beslissing van de
valoir dans le chef de la personne qui continue les activités. commissie wordt de oorspronkelijke registratie geacht geldig te blijven
ten name van degene die de werkzaamheden voortzet.
```

### royal-decree-2007-12-27-gazette p-f551df350a6a89b7f3ed3d9a (cited)

```text
§ 3. Lorsqu’un entrepreneur enregistré transforme son entreprise § 3. Wanneer een geregistreerde aannemer zijn eenmanszaak omvormt
individuelle en une société dans laquelle il est l’unique associé, tot een vennootschap waarin hij de enige vennoot is, moet die
cette société doit en informer la commission d’enregistrement compé- vennootschap binnen vijftien dagen nadat de oprichtingsakte van de
tente dans les quinze jours de l’acte de constitution de la société. vennootschap is verleden, de bevoegde registratiecommissie inlichten.
Cette information est considérée comme une demande d’enregistre- Die kennisgeving geldt als een nieuwe aanvraag tot registratie over-
ment conformément à l’article 3. En attendant la décision de la eenkomstig artikel 3. In afwachting van een beslissing van de
commission, l’enregistrement initial est censé valoir dans le chef de la commissie wordt de oorspronkelijke registratie geacht geldig te blijven
société. ten name van de vennootschap.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66281
Section 4. — Radiation de l’enregistrement Afdeling 4. — Schrapping van de registratie
```

### royal-decree-2007-12-27-gazette p-43d28745763067fdeb617e2b (context)

```text
Art. 7. La commission d’enregistrement visée à la section 5 ci-après Art. 7. De in afdeling 5 hierna bedoelde registratiecommissie kan in
peut décider la radiation de l’enregistrement dans les cas suivants : de navolgende gevallen beslissen dat de registratie wordt geschrapt :
1° lorsqu’il se produit un fait, autre que ceux visés à l’article 8, 1° wanneer zich een ander feit dan de in artikel 8 bedoelde feiten,
qui aurait constitué un empêchement à l’octroi de l’enregistrement en voordoet dat een beletsel zou zijn geweest voor het verlenen van de
application de l’article 2 s’il s’était produit auparavant; registratie bij toepassing van artikel 2, mocht het zich tevoren hebben
voorgedaan;
2° lorsque l’intéressé néglige de fournir aux organismes compétents, 2° wanneer de betrokkene nalaat gegevens nodig voor de berekening
dans les délais prescrits et conformément aux prescriptions du pays van de bijdragen voor sociale zekerheid, binnen de voorgeschreven
concerné, les données nécessaires au calcul des cotisations à la sécurité termijnen aan de bevoegde instellingen te bezorgen volgens de
sociale; voorschriften van het betrokken land;
3° lorsque l’intéressé accuse un retard de plus de trois mois dans le 3° wanneer de betrokkene meer dan drie maanden ten achteren is
dépôt de ses déclarations en matière de précompte professionnel ou de met het indienen van zijn aangiften inzake bedrijfsvoorheffing of
taxe sur la valeur ajoutée; belasting over de toegevoegde waarde;
4° lorsqu’un ensemble de circonstances fait apparaître que l’on peut 4° wanneer uit een geheel van omstandigheden blijkt dat er een
sérieusement craindre que l’intéressé ne remplira pas ses obligations ernstig gevaar bestaat dat de betrokkene zijn fiscale of sociale
fiscales ou sociales; verplichtingen niet zal nakomen;
5° lorsque l’intéressé s’est abstenu de donner suite à l’invitation qui 5° wanneer de betrokkene heeft nagelaten gevolg te geven aan de
lui a été adressée en vertu de l’article 10, § 2; verzoeken die krachtens artikel 10, § 2, aan hem worden gericht;
6° lorsque les prescriptions de l’article 6 du présent arrête ne sont pas 6° wanneer het bepaalde in artikel 6 van dit besluit niet wordt
observées; nageleefd;
```

## lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68

- inputSha256: `8490802e81dcba553c7d3fbae7c3361875f68c8f37d23b3b4a908a870a065df1`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-d2c9c337-58e2-459b-ae8b-0a12ba663a68",
 "kind": "exception",
 "title": "Royal decree 27 December 2007 arts. 32–33: transitional direct filing of registration applications",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-630755c4783a8d3868fec2d9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-630755c4783a8d3868fec2d9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "en met de laatste dag van het trimester binnen hetwelk het in die"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-7c945e4f62eed0315ba621c9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "de laatste dag van het trimester binnen hetwelk het in die bepaling"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-7c945e4f62eed0315ba621c9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "aldaar vermelde termijn van twee maanden te lopen vanaf de datum"
  }
 ],
 "actor": {
  "text": "Contractors applying for registration.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "File registration applications directly with the competent or central registration commission instead of through an enterprise counter; the two-month decision period runs from receipt of such an application.",
  "evidenceIds": [
   "e1",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Until the last day of the quarter in which the central IT platform became operational.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.",
  "Concerns the contractor registration regime executing arts. 400–401 of the Income Tax Code 1992 and art. 30bis of the Act of 27 June 1969; the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026) shows arts. 4 to 18 repealed by the royal decree of 3 August 2012 (art. 1), in force 1 September 2012. Historical context only; do not build a registration check on it.",
  "Transitional and historical. Research proposition rejected by Opus; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.",
  "Second-reader check 2026-12-08: the limitation said the end of the registration regime was not verified in this archive; the consolidated text is archived and is now cited. Arts. 32 and 33 themselves still stand unchanged in the consolidated text, but they are spent: arts. 3 (as first published) and 12, from which they derogate, no longer exist. Claims unchanged.",
  "Follow-up 2026-12-09: arts. 32 and 33 are unchanged in the consolidated text royal-decree-2007-12-27 (passages p-51f7cd8e1176127c7ea6cd78, p-67125bb44052a12942a457f1) but are spent: the articles they derogate from (art. 3 old text and art. 12) no longer exist in that form, and registration was abolished from 1 September 2012. No current-rule proposition was written."
 ]
}
```

### royal-decree-2007-12-27-gazette p-36eec66f7039f2e84b3645d6 (context)

```text
Art. 31. L’article 30bis, § 7, précité, n’est pas applicable aux entre- Art. 31. Voormeld artikel 30bis, § 7, is niet van toepassing op de
preneurs qui ne font pas appel à un sous-traitant, pour les travaux pour aannemers die geen beroep doen op een onderaannemer, voor de
lesquels le montant total, non compris la taxe sur la valeur ajoutée, qui werken waarvoor het totaal bedrag, exclusief de belasting over de
leurs sont concédés est inférieur à 25.000,00 EUR. toegevoegde waarde, die aan hen zijn toevertrouwd, lager is dan
25.000,00 EUR.
CHAPITRE VI. — Mesures transitoires HOOFDSTUK VI. — Overgangsbepalingen
```

### royal-decree-2007-12-27-gazette p-630755c4783a8d3868fec2d9 (cited)

```text
Art. 32. Par dérogation à l’article 3, § 1er, et § 2, deuxième alinéa, Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de
les entrepreneurs doivent remettre les demandes d’enregistrement aannemers de aanvragen tot registratie rechtstreeks bij de bevoegde
directement à la commission d’enregistrement compétente ou à la registratiecommissie of bij de centrale registratiecommissie indienen tot
commission centrale d’enregistrement jusqu’au dernier jour du trimes- en met de laatste dag van het trimester binnen hetwelk het in die
tre durant lequel la plate-forme centrale automatisée mentionnée dans bepaling vermelde centraal informaticaplatform operationeel is gewor-
cette disposition sera devenue opérationnelle. den.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66289
```

### royal-decree-2007-12-27-gazette p-7c945e4f62eed0315ba621c9 (context)

```text
Art. 33. Par dérogation à l’article 12, § 1, premier alinéa, le délai de Art. 33. In afwijking van artikel 12, § 1, eerste lid, begint, tot en met
deux mois qui y est mentionné commence à courir à partir de la date de de laatste dag van het trimester binnen hetwelk het in die bepaling
réception de la demande déposée en application de l’article 32, et ce vermelde centraal informaticaplatform operationeel is geworden, de
jusqu’au dernier jour du trimestre dans lequel la plate-forme centrale aldaar vermelde termijn van twee maanden te lopen vanaf de datum
automatisée sera devenue opérationnelle. van ontvangst van de bij toepassing van artikel 32 ingediende
aanvragen.
```

### royal-decree-2007-12-27-gazette p-1dfac0b7c655a82663d07e8d (context)

```text
Art. 34. Par dérogation à l’article 18, § 2, les avis du groupe Art. 34. In afwijking van artikel 18, § 2, worden de in artikel 17, § 2,
d’impulsion visés à l’article 17, § 2 sont publiés au Moniteur belge bedoelde adviezen van de stuurgroep bekend gemaakt in het Belgisch
comme les décisions coulés en force de chose jugée visées à l’article 401, Staatsblad zoals de in kracht van gewijsde gegane uitspraken als
```

## lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7

- inputSha256: `1846cef4c0cf7e831cd54b3b85b994b0d0300e202d516721a15eba973c60ab48`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7",
 "kind": "obligation",
 "title": "Royal decree of 27 December 2007 (as first published), article 2 § 1: conditions an entrepreneur had to meet to be registered as contractor",
 "actor": {
  "text": "Registration commission deciding on registration as contractor; applicant entrepreneur.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Registration as contractor is granted only to entrepreneurs meeting the article 2 § 1 conditions at the time of the commission's decision.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Enrolment in the Crossroads Bank for Enterprises as commercial or craft enterprise (or equivalent EEA register); enterprise number activated for VAT (or EEA VAT number for foreign applicants); identified as employer where applicable.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5"
   ]
  },
  {
   "text": "Not bankrupt (save excusability or rehabilitation), not banned, no liability for debts of a bankrupt company in the previous five years, no serious or repeated infringements.",
   "evidenceIds": [
    "e6",
    "e7"
   ]
  },
  {
   "text": "No arrears of wages, taxes, prepayments, social security or subsistence-fund contributions; sufficient financial, administrative and technical means.",
   "evidenceIds": [
    "e8",
    "e10"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Sums covered by a duly respected repayment plan are not arrears.",
   "evidenceIds": [
    "e9"
   ]
  }
 ],
 "timing": [
  {
   "text": "Conditions assessed at the time of the registration commission's decision; several look back five years.",
   "evidenceIds": [
    "e2",
    "e7"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.",
  "Contractor registration (enregistrement / registratie) was later abolished; verify current law before any use. This proposition describes the text as first published only.",
  "Cross-check 2026-12-08: in the consolidated copy royal-decree-2007-12-27 art. 2 now designates meat-sector activities (text inserted by the royal decree of 22.10.2013, in force 1 November 2013, p-01d0268de2b5560e05ca3ee9, p-c3c0428bd2f35442e56d5fdb), so the original registration text of art. 2 survives only in the gazette copy. Article 2 §§ 2-4 extend registration to temporary/internal/civil partnerships, approved social-economy enterprises and approved temporary-work agencies (neighbouring passages, not cited). Conditions 1°, 6°, 7°, 9°, 10° and 13° are summarised but only partly quoted.",
  "Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1d90a79dc6ea6073883c4dc6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1d90a79dc6ea6073883c4dc6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "qu’aux entrepreneurs qui, au moment de la décision de la commission"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1d90a79dc6ea6073883c4dc6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° pour une activité visée à l’article 1er, être inscrit, soit dans la"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8e3ad3ac1300f77695d06d6e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° a. soit disposer d’un numéro d’entreprise attribué par la Banque-"
  },
  {
   "id": "e5",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8e3ad3ac1300f77695d06d6e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° le cas échéant, être identifié comme employeur conformément aux"
  },
  {
   "id": "e6",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-e3850be47fa7c1f7de2bd9a2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de"
  },
  {
   "id": "e7",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-e3850be47fa7c1f7de2bd9a2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "8° durant la période de cinq ans précédant la décision de la"
  },
  {
   "id": "e8",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-d5ce6fb1c3431e5e1f2d78b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "11° ne pas être redevable d’arriérés de salaires, d’impôts, de"
  },
  {
   "id": "e9",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-d5ce6fb1c3431e5e1f2d78b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "sommes pour lesquelles il existe un plan d’apurement dûment respecté;"
  },
  {
   "id": "e10",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-25aae485c36a402d9a2cc375",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "12° avoir les moyens financiers, administratifs et techniques suffi-"
  }
 ]
}
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (context)

```text
Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-
sur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969
révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de
des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden
royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het
le paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde
waarde.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66277
CHAPITRE II. — Enregistrement comme entrepreneur HOOFDSTUK II. — Registratie als aannemer
re
Section 1 . — Conditions à remplir pour pouvoir être enregistré Afdeling 1. — Voorwaarden waaraan moet worden voldaan
comme entrepreneur om als aannemer te kunnen worden geregistreerd
```

### royal-decree-2007-12-27-gazette p-1d90a79dc6ea6073883c4dc6 (cited)

```text
Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé Art. 2. § 1. De registratie als aannemer wordt slechts verleend aan
qu’aux entrepreneurs qui, au moment de la décision de la commission aannemers die op het ogenblik van de beslissing van de in afdeling 5
d’enregistrement visée à la section 5, remplissent les conditions hierna bedoelde registratiecommissie voldoen aan de navolgende
suivantes : voorwaarden :
1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,
un autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een
Etat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord
tional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de
belges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-
conformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van
de l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die
doivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal
Belgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de
social, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-
d’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die
Europese Economische Ruimte of in die staat hebben;
2° pour une activité visée à l’article 1er, être inscrit, soit dans la 2° voor een in artikel 1 bedoelde werkzaamheid, ofwel ingeschreven
Banque-carrefour des Entreprises en qualité d’entreprise commerciale zijn in de Kruispuntbank van Ondernemingen in de hoedanigheid van
ou artisanale, soit au registre du commerce ou au registre professionnel een handels- of ambachtonderneming, ofwel in het handelsregister of
conformément aux exigences de la législation de l’Etat membre de in het beroepsregister volgens de eisen van de wetgeving van de
```

### royal-decree-2007-12-27-gazette p-8e3ad3ac1300f77695d06d6e (context)

```text
l’Espace économique européen où ils sont établis ou de l’Etat dont les lidstaat van de Europese Economische Ruimte of van de staat waarvan
entreprises doivent, conformément à un accord international, être de ondernemingen ingevolge een internationaal akkoord in België op
traitées en Belgique de la même façon que les entreprises belges; dezelfde manier moeten worden behandeld als de Belgische onderne-
mingen, waar zij zijn gevestigd;
3° a. soit disposer d’un numéro d’entreprise attribué par la Banque- 3° a. ofwel, beschikken over een ondernemingsnummer toegekend
carrefour des Entreprises qui est activé comme numéro d’identification door de Kruispuntbank van Ondernemingen dat als inschrijvingsnum-
à la taxe sur la valeur ajoutée; mer inzake de belasting over de toegevoegde waarde is geactiveerd;
b. soit, pour un demandeur visé au § 5, qui ne dispose pas d’un b. ofwel, voor een in § 5 vermelde aanvrager, die niet beschikt over
numéro d’identification attribué par la Banque-carrefour des Entrepri- een identificatienummer toegekend door de Kruispuntbank van Onder-
ses qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée, disposer, pour autant qu’il existe, d’un numéro d’identification toegevoegde waarde is geactiveerd, beschikken, voorzover het bestaat,
à la taxe sur la valeur ajoutée dans l’Etat membre de l’Espace over een inschrijvingsnummer inzake de belasting over de toegevoegde
économique européen dans lequel il est établi ou dans l’Etat dont les waarde in de lidstaat van de Europese Economische Ruimte of in de
entreprises doivent, conformément à un accord international, être staat waarvan de ondernemingen ingevolge een internationaal akkoord
traitées en Belgique de la même façon que les entreprises belges; in België op dezelfde manier moeten worden behandeld als de
Belgische ondernemingen, waar hij is gevestigd;
4° le cas échéant, être identifié comme employeur conformément aux 4° in voorkomend geval, geïdentificeerd zijn als werkgever volgens
exigences de la législation de l’Etat membre de l’Espace économique de eisen van de wetgeving van de lidstaat van de Europese Economi-
européen où ils sont établis ou de l’Etat dont les entreprises doivent, sche Ruimte of van de staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
```

### royal-decree-2007-12-27-gazette p-e3850be47fa7c1f7de2bd9a2 (context)

```text
même façon que les entreprises belges; behandeld als de Belgische ondernemingen, waar zij zijn gevestigd;
5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de 5° niet in staat van faillissement verkeren, tenzij in geval van
réhabilitation, ni faire l’objet d’une procédure de déclaration de faillite verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een
ou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;
6° ne pas être l’objet d’une interdiction d’exercer, personnellement ou 6° niet het voorwerp zijn van een verbod om persoonlijk of door een
par interposition de personne, toute activité commerciale, en vertu de tussenpersoon enig koopmansbedrijf uit te oefenen, krachtens het
l’arrêté royal n° 22 du 24 octobre 1934, relatif à l’interdiction judiciaire koninklijk besluit nr. 22 van 24 oktober 1934, betreffende het rechterlijk
faite à certains condamnés et faillis d’exercer certaines fonctions, verbod aan bepaalde veroordeelden en gefailleerden om bepaalde
professions ou activités; ambten, beroepen of werkzaamheden uit te oefenen;
7° s’il s’agit d’une société, les administrateurs, les gérants ou les 7° indien het gaat om een vennootschap, mogen de bestuurders,
personnes ayant le pouvoir d’engager la société, ne peuvent pas être : zaakvoerders of personen die bevoegd zijn om de onderneming te
verbinden :
- des personnes à qui l’exercice de telles fonctions est défendu en - geen personen zijn aan wie het uitoefenen van dergelijke functies
vertu de l’arrêté royal n° 22 du 24 octobre 1934 cité au 6°; verboden is krachtens het in 6° genoemd koninklijk besluit nr. 22 van
24 oktober 1934;
- des personnes qui se trouvent en état de faillite, sauf en cas - niet in staat van faillissement verkeren, tenzij in geval van
d’excusabilité ou de réhabilitation, ou qui font l’objet d’une procédure verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een
de déclaration de faillite ou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;
8° durant la période de cinq ans précédant la décision de la 8° tijdens de periode van vijf jaar voorafgaand aan de beslissing van
commission d’enregistrement, ne pas avoir été déclaré obligé des de registratiecommissie niet aansprakelijk gesteld zijn voor de verbin-
```

### royal-decree-2007-12-27-gazette p-d5ce6fb1c3431e5e1f2d78b9 (context)

```text
engagements ou dettes d’une société faillie, en application des arti- tenissen of schulden van een gefailleerde vennootschap, bij toepassing
cles 229, 5°, 265, 456, 4°, ou 530 du Code des sociétés; van de artikelen 229, 5°, 265, 456, 4°, of 530 van het Wetboek van
vennootschappen;
9° ne pas être en état d’infraction grave dans le domaine des 9° niet op ernstige wijze in overtreding zijn met de wettelijke en
dispositions légales et réglementaires relatives à l’exercice d’activités reglementaire bepalingen in verband met de uitoefening van in artikel 1
visées à l’article 1er; bedoelde werkzaamheden;
10° durant la période de cinq ans précédant la décision de la 10° tijdens de periode van vijf jaar voorafgaand aan de beslissing van
commission d’enregistrement, ne pas avoir commis des infractions de registratiecommissie, niet herhaaldelijk of op ernstige wijze in
répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en
fiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van
du 15 décembre 1980 sur l’accès au territoire ou dans le domaine des 15 december 1980 betreffende de toegang tot het grondgebied of met
dispositions légales et réglementaires relatives à l’exercice d’activités betrekking tot de wettelijke en reglementaire bepalingen in verband
visées à l’article 1er; met de uitoefening van in artikel 1 bedoelde werkzaamheden;
66278 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
11° ne pas être redevable d’arriérés de salaires, d’impôts, de 11° geen achterstallige bedragen verschuldigd zijn als lonen, belas-
précomptes, de cotisations à percevoir par un organisme de sécurité tingen, voorheffingen, bijdragen te innen door een instelling van sociale
sociale ou de cotisations à percevoir par ou pour un fonds de sécurité zekerheid, of als bijdragen te innen door of voor een fonds voor
d’existence en vertu de la loi du 7 janvier 1958 concernant les fonds de bestaanszekerheid krachtens de wet van 7 januari 1958 betreffende de
sécurité d’existence; ne sont pas considérées comme arriérés les fondsen voor bestaanszekerheid; de bedragen waarvoor een afbetalings-
sommes pour lesquelles il existe un plan d’apurement dûment respecté; plan bestaat en wordt nageleefd, worden niet als achterstallige
```

### royal-decree-2007-12-27-gazette p-25aae485c36a402d9a2cc375 (context)

```text
bedragen aangemerkt;
12° avoir les moyens financiers, administratifs et techniques suffi- 12° voldoende financiële, administratieve en technische middelen
santspour garantir l’observation des obligations fiscales, sociales et hebben om het naleven van fiscale, sociale en loonverplichtingen te
salariales. Les critères pour déterminer s’il y a suffisamment de moyens waarborgen. De criteria om te bepalen of er voldoende financiële
financiers sont fixés par arrêté ministériel cosigné par les trois Ministres middelen zijn, worden vastgelegd bij ministerieel besluit, medeonder-
qui ont les Finances, l’Emploi et les Affaires sociales dans leurs tekend door de drie Ministers die bevoegd zijn voor Financiën, Werk en
attributions; Sociale Zaken;
13° ne pas compter parmi les administrateurs, les gérants ou les 13° onder de bestuurders, zaakvoerders of personen die bevoegd zijn
personnes ayant le pouvoir d’engager la société, des personnes om de vennootschap te verbinden, geen natuurlijke of rechtspersonen
physiques ou morales qui, durant la période de cinq ans précédant la tellen die tijdens de periode van vijf jaar voorafgaand aan de beslissing
décision de la commission d’enregistrement, ont commis des infrac- van de registratiecommissie, herhaaldelijk of op ernstige wijze in
tions répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en
fiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van
du 15 décembre 1980 ou dans le domaine des dispositions légales et 15 december 1980 betreffende de toegang tot het grondgebied of met
réglementaires relatives à l’exercice d’activités visées à l’article 1er. betrekking tot de wettelijke en reglementaire bepalingen in verband
Le fait d’avoir commis ces infractions lors de l’exercice d’une activité à met de uitoefening van in artikel 1 bedoelde werkzaamheden.
titre personnel ou lors de l’exercice de responsabilités dans une société Het speelt daarbij geen rol of deze overtredingen gepleegd zijn ten
quelconque ne joue aucun rôle; persoonlijken titel of bij de uitoefening van verantwoordelijkheden in
één of andere vennootschap;
```

### royal-decree-2007-12-27-gazette p-d42e2a95c16ac8cc4e8234f4 (context)

```text
§ 2. L’enregistrement comme entrepreneur est également accordé aux § 2. De registratie als aannemer wordt eveneens verleend aan
sociétés momentanées, aux sociétés internes et aux sociétés de droit tijdelijke handelsvennootschappen, aan stille handelsvennootschappen
commun dont les associés qui exercent une activité visée à l’article 1er of aan maatschappen waarvan de deelgenoten, die een in artikel 1
remplissent les conditions fixées au § 1er. vermelde werkzaamheid verrichten, voldoen aan de in § 1 gestelde
voorwaarden.
```

