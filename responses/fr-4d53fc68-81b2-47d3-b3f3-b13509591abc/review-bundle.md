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
  "seconds": 14.2,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.4,
  "detail": "run by the remote factory executor at 7296a53ad6c21026990126b5a96b15aec78d6e05"
 }
]
```

## lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f

- inputSha256: `ca4c551ed3e9047ed7fe13b9c03989bfd256b6f32a15de6c49decccb8ecd6934`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (cited), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (context), social-security-act-1969-fr/p-d494e57133babfae7c465f8c (context), social-security-act-1969-fr/p-22bc64a23a8a803ded8ca268 (cited), social-security-act-1969-fr/p-4e3441964cd608d79c95acdb (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f","kind":"financial","title":"Surcharge equal to the amount not withheld and paid; reduction 'tot 20 procent' or exemption possible (art. 30bis, § 5)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"opdrachtgever die de in "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"aannemer die de in "},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen."},{"id":"e9","sourceId":"social-security-act-1969-fr","passageId":"p-22bc64a23a8a803ded8ca268","quote":"20 pourcent du montant originel de la majoration"},{"id":"e10","sourceId":"social-security-act-1969-fr","passageId":"p-22bc64a23a8a803ded8ca268","quote":"outre le montant"},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>"}],"actor":{"text":"A principal or contractor that did not make the § 4 payment to RSZ.","evidenceIds":["e1","e3"]},"action":{"text":"Owes RSZ, in addition to the amount to be paid, a surcharge equal to that amount.","evidenceIds":["e2"]},"conditions":[{"text":"It may submit its defence within thirty days of notification of the decision; RSZ may, depending on the file, grant 'een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag' (French: 'une réduction jusqu'à 20 pourcent du montant originel de la majoration appliquée'), wording that can be read as a reduction down to 20% of the original surcharge or as a reduction of at most 20% of it; no saved text (law, decree or RSZ instruction) says which, and register Q-e694eb3e conflict 38 records both readings (documentation only; Flie computes no surcharge).","evidenceIds":["e4","e5","e9"]}],"exceptions":[{"text":"Full exemption is possible in case of force majeure or where the parties have no social debts when the surcharge is applied.","evidenceIds":["e6"]}],"timing":[{"text":"An appeal against RSZ's decision must be lodged within three months of notification, on pain of forfeiture.","evidenceIds":["e7"]}],"quantities":[{"text":"Surcharge of 100% of the unpaid amount, with a possible reduction 'tot 20 procent' of the original amount (two readings, see the condition). The future-law version repeats the reduction wording. The French text agrees on the surcharge ('outre le montant à verser, d'une majoration égale au montant à payer') and words the reduction 'jusqu'à 20 pourcent du montant originel'.","evidenceIds":["e2","e5","e8","e10"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","Follow-up 2026-12-10: the French text of art. 30bis, § 5 (`social-security-act-1969-fr`, Justel, current version, LEGISLATION) was read now. It provides a surcharge equal to the amount to be paid, defences within thirty days, 'une réduction jusqu'à 20 pourcent du montant originel de la majoration appliquée', full exemption for force majeure or absence of social debts, and an appeal within three months. Both language versions word the reduction as 'tot' / 'jusqu'à' 20 percent of the original surcharge; neither has RSZ's 50% exemption. [LR5 improvement 2026-12-11: this follow-up read the wording as 'down to 20%, not by 20%' and said it settled the law side of register conflict 38; each language version admits a reduction down to 20% or of at most 20%, and conflict 38 records both readings, unsettled (documentation only; see lk-0f8a2b7a).] The saved French page replaces accented characters, so quotes stop before them. Claims unchanged apart from the added French evidence.","LR5 improvement 2026-12-11: the title, condition and quantity stated the reduction as 'to 20%' / 'reducible to 20%'; they now quote 'vermindering tot 20 procent' / 'jusqu'à 20 pourcent' and give both readings, and the follow-up limitation no longer claims to settle register Q-e694eb3e conflict 38. Formal review cleared because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-12","evidenceIds":["e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51

- inputSha256: `3cd3198f1a18b98128dffd909d2af226d1388e8b4f0fcf71c160d148e11027c5`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-e04a28d4744696db1918b25f (context), social-security-act-1969/p-36d2ffb1818387d6e6aa7cac (cited), social-security-act-1969/p-68efc980ccdd8f47e947b07b (cited), social-security-act-1969/p-839872c9a78640c0106eee38 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited), social-security-act-1969-fr/p-7677ad5d50d6f6ce928fb75b (context), social-security-act-1969-fr/p-ed06699d7ae481a01cdfcdba (cited), social-security-act-1969-fr/p-bfb1029941142701b8ffea48 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), rsz-withholding-overview/p-df7f2d54dac646ea892253a8 (context), rsz-withholding-overview/p-d1e19cd9b3e9dc0a6018bc3e (cited), rsz-withholding-overview/p-82748d2754e0597e53edb95b (context), rsz-ciao-employer-page/p-939b2b9a6f9b9447edfb94ff (context), rsz-ciao-employer-page/p-adde38ff67dfbc2ddda3fed0 (cited), rsz-ciao-employer-page/p-c43acfdf6305fef06f305ec1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51","kind":"obligation","title":"Art. 30quinquies (future): register removal activities before start in RSZ's system, with principal, workplace and subcontractor data","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"Alvorens de activiteiten, bedoeld in "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-co"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"met een maximale bewaartermijn die "},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"n jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren"},{"id":"e9","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e10","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e11","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e12","sourceId":"social-security-act-1969-fr","passageId":"p-ed06699d7ae481a01cdfcdba","quote":"<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>"},{"id":"e13","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"wanneer het gaat om een particulier, natuurlijk persoon,"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"of, bij gebrek daaraan, naam, voornaam en adres"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-co"},{"id":"e18","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen."},{"id":"e19","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan."},{"id":"e20","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen"},{"id":"e21","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e22","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"worden tijdelijk opgeschort."},{"id":"e23","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten"},{"id":"e24","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"worden tijdelijk opgeschort."},{"id":"e25","sourceId":"rsz-withholding-overview","passageId":"p-d1e19cd9b3e9dc0a6018bc3e","quote":"De ketenaangifte;"},{"id":"e26","sourceId":"rsz-ciao-employer-page","passageId":"p-adde38ff67dfbc2ddda3fed0","quote":"De ketenaangifte;"},{"id":"e27","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>"}],"actor":{"text":"The contractor engaged by the principal for removal activities (and, for the written prior notice to the contractor, a subcontractor that itself engages another subcontractor).","evidenceIds":["e1","e20"]},"action":{"text":"Before starting, provides RSZ through the registration system on the social security portal with the information needed to assess the works and identify the principal and subcontractors, and reports start and end dates. It also notifies RSZ beforehand when further subcontractors intervene during the works and informs RSZ when the intervention of a notified subcontractor is cancelled; a subcontractor that itself engages another subcontractor first informs the contractor in writing (art. 30quinquies, § 8, first and second paragraphs).","evidenceIds":["e1","e2","e3","e18","e19","e20"]},"conditions":[{"text":"Data on the principal and on each subcontractor: for an entity registered in the Crossroads Bank for Enterprises, its KBO number; for a foreign undertaking established in a Member State of the European Union, the identification number of its country of origin or, failing that, its name, legal form and address; for a private natural person, one of the Crossroads Bank for Social Security identification numbers or, failing that, name, first name and address. Undertakings established outside the European Union are not addressed by this indent. Data on the workplace: the address of the place from which the removal activities are carried out or its GPS coordinates, and the address of the destination or storage place or, failing that, its GPS coordinates.","evidenceIds":["e4","e5","e14","e15","e16","e17"]},{"text":"Context, not a condition on the contractor: the registration aims to improve safety, combat undeclared work and social fraud, and support joint liability, invoice withholding and attendance registration.","evidenceIds":["e6"]}],"exceptions":[{"text":"Art. 30quinquies, § 10: the article does not apply to a principal who is a natural person having the works carried out exclusively for private purposes. Whether the contractor's § 8 registration is still due where the principal is such a person is not stated by the text (§ 8 itself lists data for a private natural person as principal); that it remains due is an inference only. See lk-66525bae-6be6-4af1-891c-6fd250d5a6a2 for § 10.","evidenceIds":["e21"]}],"timing":[{"text":"Before the activities start. Separate rule with another actor (RSZ as controller, not a duty of the contractor): RSZ keeps the personal data no longer than necessary, at most one year after all claims within the controllers' competence are time-barred (and any related amounts fully paid).","evidenceIds":["e1","e7","e8"]},{"text":"Entry into force: chapter 12 of the Act of 15 May 2024, which inserts art. 30quinquies (art. 201), enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). The Justel list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12, and the French Justel consolidation of the Act of 27 June 1969 gives 'En vigueur : 01-01-2027' for art. 30quinquies. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027. This is the default value under D-047877e9; RSZ guidance gives a different reading (next item).","evidenceIds":["e9","e10","e11","e12","e13"]},{"text":"Conflicting official guidance, not law and not the default: news items dated 23 October 2026 on two RSZ pages say that the execution of certain obligations for removal activities set by the Act of 15 May 2024 is temporarily suspended ('worden tijdelijk opgeschort'), naming the chain declaration (ketenaangifte), the attendance registration, the invoice withholding for social debts and the joint liability for social debts. The notice does not name art. 30quinquies, § 8; that its 'ketenaangifte' is the § 8 registration of this record is an inference. The notice cites no legal instrument, gives no end date and does not name art. 30quinquies; no act or royal decree postponing chapter 12 or amending art. 204 is archived. Under D-047877e9 the default stays the legal instrument's value (art. 30quinquies from 1 January 2027 at the latest); the RSZ reading is shown beside it, and the company decides with its own advisor which value it applies.","evidenceIds":["e22","e23","e24","e25","e26"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30quinquies is shown only as future law ('toekomstig recht'), inserted by art. 201 of the Act of 15 May 2024; Justel records entry into force on 1 January 2027, and art. 204 of that Act (now cited) puts chapter 12 into force on a date the King sets, at the latest 1 January 2027. No start decree is listed (see the follow-up of 10 December 2026); a listing cannot exclude a decree published after it was saved.","Separate from the official attendance registration for removal sites (arts. 180-199 of the Act of 15 May 2024), which was not read here.","Location data here are addresses or coordinates of sites, not worker tracking; Flie must not infer any tracking duty from it.","Overlap (initial review, Opus): lk-97ef1089-7ae4-4f10-90ef-001d107603b8 states the same § 8 duty, for the same actor, from the Act of 15 May 2024. This record was not merged into it: it carries details that record lacks (the EU-established limit of the foreign identifier, the private natural person identification, the GPS fallbacks, the § 10 exception and the purpose clause) and lk-97ef1089 lies outside this review package. The two should be reconciled in one later change; until then they are not independent confirmation of each other. Fable's atomicity finding (retention is a separate RSZ rule; the purpose clause conditions nothing) is bounded by labelling those items as such, not by moving them.","Follow-up 2026-12-10: the Justel list of implementing decrees of the Act of 15 May 2024 (social-penal-code-act-2024-05-15-implementing-decrees-list, secondary listing, not law) and the French Justel text of the Act of 27 June 1969 (social-security-act-1969-fr, legislation) were read. The list names only the royal decree of 7 January 2025 (chapter 11, sections 2 to 4, and art. 178) and the royal decree of 27 November 2024 (SIOD scientific committee); no decree sets the date of chapter 12, so the statutory latest date of 1 January 2027 applies, which the French consolidation's footnote ('En vigueur : 01-01-2027') matches. 'Start decree not read' is corrected to 'no start decree listed'; the timing claim now cites these texts. Still open: whether any royal decree implementing art. 30quinquies itself exists. Such decrees would be made under the Act of 27 June 1969, not under the Act of 15 May 2024, so this list does not show them; Justel counts 287 implementing decrees for the 1969 Act, and they are not archived. Other claims unchanged.","LR5 improvement 2026-12-12: authority conflict on legal force added (finding of the initial review). The RSZ notice of 23 October 2026 (rsz-withholding-overview, passage p-d1e19cd9b3e9dc0a6018bc3e; rsz-ciao-employer-page, passage p-adde38ff67dfbc2ddda3fed0; guidance, not law) announces a temporary suspension of the removal-activity chain declaration, attendance registration, invoice withholding for social debts and joint liability for social debts. The notice does not name art. 30quinquies, § 8; that its 'ketenaangifte' is the § 8 registration of this record is an inference. Following D-047877e9, guidance never changes the default: the statutory latest date of 1 January 2027 (art. 204) stays the default, and the suspension is shown as a second reading only, never as law or as a postponement. The conflict is recorded as row 69 of open question Q-e694eb3e-46b8-4934-af39-ec38bd4aeb8d. Re-check the Belgian Official Gazette for an instrument postponing chapter 12 before relying on either reading."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e27"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-8fe7085e-fc02-442e-a434-30c69ddb54ab

- inputSha256: `ae63868bcf54edb0737a18de89c0363224f081210ac5950a93152639c9acb8cc`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-be8ae4754fdba27d0e122e9f (context), social-security-act-1969/p-a941928d88c9945597e0278a (cited), social-security-act-1969/p-e04a28d4744696db1918b25f (cited), social-security-act-1969/p-36d2ffb1818387d6e6aa7cac (context), social-security-act-1969/p-68efc980ccdd8f47e947b07b (cited), social-security-act-1969/p-839872c9a78640c0106eee38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-8fe7085e-fc02-442e-a434-30c69ddb54ab","kind":"obligation","title":"Art. 30quinquies (future): joint liability and debtor thresholds for removal (verhuis) activities","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"activiteiten: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"onderaannemer: eenieder, met inbegrip van de particulier"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"zullen de opdrachtgever, de aannemer bedoeld in "},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-a941928d88c9945597e0278a","quote":"De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer."},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in "},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"vermelde werken uitsluitend voor priv"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027"},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e17","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e18","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e19","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e20","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>"}],"actor":{"text":"Principals and contractors engaging (sub)contractors for removal activities as defined by art. 4/2 of the royal decree of 22 January 2010 (including lifting and goods handling in that context).","evidenceIds":["e1"]},"action":{"text":"Are jointly liable for the social debts of a co-contractor that had social debts when the contract was concluded, with cascade liability up the chain; under § 2 the liability also covers the co-contractor's social debts that arise during the performance of the contract and the social debts of the partners of a temporary partnership, silent partnership or partnership acting as contractor or subcontractor.","evidenceIds":["e3","e5","e6","e8","e9"]},"conditions":[{"text":"A subcontractor may include a private individual.","evidenceIds":["e2"]},{"text":"An employer that sent all declarations up to the penultimate quarter and owes no more than EUR 2,500 is not considered a debtor.","evidenceIds":["e7"]}],"exceptions":[{"text":"§ 5, fourth paragraph: where the § 5 withholding and payment were made correctly at each payment of part or all of the price to a contractor or subcontractor that had social debts at the moment of payment, the § 2 joint liability is not applied. § 5, fifth paragraph: where they were not made correctly at each payment, amounts paid over are deducted from the amount for which the principal or contractor is held liable.","evidenceIds":["e10","e11","e12"]},{"text":"§ 10: the article does not apply to a principal who is a natural person having the works referred to in § 1 carried out exclusively for private purposes.","evidenceIds":["e13","e14"]}],"timing":[{"text":"Entry into force: art. 30quinquies is inserted by art. 201 of the Act of 15 May 2024, in chapter 12, which enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). Justel's Dutch consolidation annotates the article 'Inwerkingtreding : 01-01-2027' (an annotation, not law), and Justel's list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027; a listing cannot exclude a later decree, so re-check the Official Gazette before relying on it.","evidenceIds":["e15","e16","e17","e18","e19"]}],"quantities":[{"text":"Capped at the total price of the activities excluding VAT.","evidenceIds":["e4"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30quinquies is shown only as future law ('toekomstig recht'), inserted by art. 201 of the Act of 15 May 2024; Justel records entry into force on 1 January 2027, and project notes record that chapter 12 of that Act enters into force on a date the King sets, at the latest 1 January 2027. No start decree is listed in Justel's list of the Act's implementing decrees (see the timing claim; corrected by the LR5 improvement of 2026-12-11).","Relevant only to companies doing removal activities; most construction companies are covered by art. 30bis instead.","LR5 improvement 2026-12-11: added from the archived art. 30quinquies the § 5, fourth and fifth paragraph exclusion and deduction (correct withholding means no § 2 joint liability; otherwise amounts paid are deducted) and the § 10 exclusion of the private natural-person principal as exceptions, extended the action to the § 2 social debts arising during performance of the contract and the debts of partners of partnerships, and added a timing claim on entry into force (art. 204 of the Act of 15 May 2024, Justel annotation, list of implementing decrees); the stale note 'No such decree was verified' was corrected. Formal review cleared because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e20"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9631fe56-5fad-4ded-a28e-4db3142ba139

- inputSha256: `4920ae56fdfa7c35129e9e7a0ec16545de88663be0bfcd0f50b402014f205bd6`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9631fe56-5fad-4ded-a28e-4db3142ba139","kind":"exception","title":"Debts under a respected payment plan are disregarded when assessing social debts for the withholding databases (art. 12, § 3)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>"}],"actor":{"text":"RSZ when determining whether an employer has social debts for the purposes of art. 12, § 2.","evidenceIds":["e1"]},"action":{"text":"Social debts are all sums owed by an employer to RSZ, as listed by the King; debts covered by a qualifying payment plan are not taken into account.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Debts for which the debtor obtained a payment plan from RSZ or a subsistence-security fund without court procedure or enforcement order, or by final court decision, and proves strict compliance with the instalments, are disregarded.","evidenceIds":["e2"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-01-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-9f3491da-311e-4b14-8f67-4bf316ce87b3

- inputSha256: `2510ec1cd7d432854be0cfe350b17e68f110acc67c2a96920483264c131b424f`
- dependencyDigests: `{"lk-267340fe-3146-4f8f-91cf-41c97bdad85f": "eb01a73268501f3ec80a761f8242b7451da475346ab75a9a6d980611780a91c8"}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-607c26f11d8a3271ab153e8c (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (cited), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (context), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9f3491da-311e-4b14-8f67-4bf316ce87b3","kind":"obligation","title":"Declaration of works: the contractor informs RSZ before the works start and notifies it beforehand when other subcontractors intervene (art. 30bis, § 7, first paragraph)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen."},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-932230bae82cddc3a1f7442d","quote":"Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"lager is dan 30.000,00 EUR"},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde"},{"id":"e7","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in"},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>"},{"id":"e11","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"The contractor engaged by the principal for art. 30bis works; persons treated as the contractor for § 7 are covered by lk-267340fe-3146-4f8f-91cf-41c97bdad85f.","evidenceIds":["e1"]},"action":{"text":"Before starting the works, provides RSZ, in the manner the King determines, with all correct information needed to assess the nature and size of the works and to identify the principal and any subcontractors at any stage; if other subcontractors intervene during the works, notifies RSZ beforehand.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Art. 30bis § 7 does not apply to contractors that use no subcontractor for works whose total amount entrusted to them, excluding VAT, is below EUR 30,000.00 (royal decree of 27 December 2007 art. 31, as amended with effect from 1 January 2014 according to its footnote); nor to contractors that use one single subcontractor for works whose total amount, excluding VAT, is below EUR 5,000.00.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Those limits do not apply to the works of § 1, 1°, b) that must be the subject of a prior notice for the protection of the safety and health of workers under the Welfare Act of 4 August 1996 (§ 9, third paragraph).","evidenceIds":["e8","e9"]}],"timing":[{"text":"Before the works start; subcontractor changes beforehand. The future-law version keeps this timing.","evidenceIds":["e1","e2","e3"]}],"quantities":[{"text":"Exemption limits (royal decree art. 31): below EUR 30,000.00 excluding VAT with no subcontractor; below EUR 5,000.00 excluding VAT with one single subcontractor ('lager dan', so the amount itself is not exempt).","evidenceIds":["e5","e7"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (RSZ processing and retention of declaration data for at most three years). The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","Thresholds and declaration modalities are in the royal decree of 27 December 2007 (archived as royal-decree-2007-12-27); RSZ announces the Catena service replacing the current online service from 1 April 2027 (administrative, not in this text). The royal decree art. 31 names only 'aannemers'; whether the exemption limits also reach the subcontractor's duty (lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04) is not stated there.","Flie records declarations of works and registers them only through a mock; no live submission is implied.","Royal decree of 27 December 2007 art. 30, § 1 (read in the consolidated text): the contractor communicates the art. 30bis, § 7, information electronically in the form RSZ imposes and receives an identification number; § 2 defines the end date of the works and the start and end dates of a subcontractor's works. The exemption limits above are art. 31 of the same decree. The sum owed for breach of the first paragraph is in lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1; relief from that sum is in lk-d82a33bc-7b72-448f-a085-2f9567c19907.","Split from lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9 after independent review: this record keeps the contractor's declaration and prior notice (§ 7, first paragraph) with the exemption limits that take works out of § 7. The other obligations of § 7 are in lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04 (subcontractor's prior written notice), lk-ad4c56da-5959-454d-9734-5628d781e87a (start and end dates and cancellations) and lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12 (RSZ makes copies available)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9","evidenceIds":["e1","e2","e3"],"note":"Atomic successor holding § 7, first paragraph (the contractor's declaration before the works and its prior notice of other subcontractors)."},{"type":"DEPENDS_ON","target":"lk-267340fe-3146-4f8f-91cf-41c97bdad85f","evidenceIds":["e1"],"note":"The persons treated as the contractor for the § 7 declaration are defined in lk-267340fe-3146-4f8f-91cf-41c97bdad85f."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e10","e11"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis, Art. 31. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-ad4c56da-5959-454d-9734-5628d781e87a

- inputSha256: `685050aa9e52e51a4a2e64436fcbcd15e87e4497c5eba574b218cc6be822c949`
- dependencyDigests: `{"lk-9f3491da-311e-4b14-8f67-4bf316ce87b3": "2510ec1cd7d432854be0cfe350b17e68f110acc67c2a96920483264c131b424f"}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), royal-decree-2007-12-27/p-247e9e1eca6f3df6fc129252 (context), royal-decree-2007-12-27/p-2846003fe10ab52a8ea7e457 (cited), royal-decree-2007-12-27/p-51f7cd8e1176127c7ea6cd78 (context), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ad4c56da-5959-454d-9734-5628d781e87a","kind":"obligation","title":"Declaration of works: the contractor informs RSZ of the start and end dates of the works and of a cancelled subcontractor intervention (art. 30bis, § 7, third and fourth paragraphs)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in"},{"id":"e3","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een"},{"id":"e4","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"lager is dan 30.000,00 EUR"},{"id":"e5","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde"},{"id":"e6","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>"},{"id":"e8","sourceId":"royal-decree-2007-12-27","passageId":"p-2846003fe10ab52a8ea7e457","quote":"<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"The contractor engaged by the principal for art. 30bis works.","evidenceIds":["e1"]},"action":{"text":"Informs RSZ of the start date and the end date of the works and, in the same way, informs RSZ when an intervention of a subcontractor that was notified to RSZ is cancelled.","evidenceIds":["e1","e2"]},"exceptions":[{"text":"Art. 30bis § 7 does not apply to contractors that use no subcontractor for works whose total amount entrusted to them, excluding VAT, is below EUR 30,000.00, nor to contractors that use one single subcontractor for works whose total amount, excluding VAT, is below EUR 5,000.00 (royal decree of 27 December 2007 art. 31, as amended with effect from 1 January 2014 according to its footnote). The limits do not apply to works of § 1, 1°, b) that require a prior safety notice (§ 9, third paragraph; see lk-9f3491da-311e-4b14-8f67-4bf316ce87b3).","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (RSZ processing and retention of declaration data for at most three years). The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","The text read sets no time at which the start date, the end date or a cancellation must be given (the original record's title implied 'before the works start' for all of them); the words that followed the cancellation sentence are shown as removed ('[1 ...]1'). What counts as start and end date is left to the King (royal decree of 27 December 2007 art. 30, § 2, read in the consolidated text).","Split from lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9 after independent review: this record keeps the contractor's notices of start and end dates and of cancellations (§ 7, third and fourth paragraphs). The other obligations of § 7 are in lk-9f3491da-311e-4b14-8f67-4bf316ce87b3 (contractor's declaration and exemption limits), lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04 (subcontractor's prior written notice) and lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12 (RSZ makes copies available)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9","evidenceIds":["e1","e2"],"note":"Atomic successor holding § 7, third and fourth paragraphs (start and end dates, cancellations)."},{"type":"DEPENDS_ON","target":"lk-9f3491da-311e-4b14-8f67-4bf316ce87b3","evidenceIds":["e1"],"note":"Notices of dates and cancellations build on the contractor's declaration of the works and subcontractors under § 7, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-04-01","evidenceIds":["e7","e8"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis, Art. 31. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-c222a952-5f98-4c11-8c0d-0926ac62074e

- inputSha256: `030815ba6f26f668f7e14ef15bf29de5d91fbc1d5555579bccb746f0276ba8cc`
- dependencyDigests: `{}`
- passages: rsz-withholding-overview/p-d8c3fa188694fac07a8deabd (context), rsz-withholding-overview/p-4510cd41d374c3d56a5f88c7 (cited), rsz-withholding-overview/p-69258e4b53712e762acc1313 (context), rsz-withholding-faq-invoice/p-7e97c5d518e9031e741e504a (context), rsz-withholding-faq-invoice/p-39724ffff6e0abd8e3c59e11 (cited), rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (cited), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c222a952-5f98-4c11-8c0d-0926ac62074e","kind":"financial","title":"Social joint liability of principal and contractor for co-contractor's social debts, with caps","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"De opdrachtgever die voor de bedoelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e2","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"De aannemer die voor de bedoelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst"},{"id":"e3","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"is echter beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief btw."},{"id":"e4","sourceId":"rsz-withholding-overview","passageId":"p-4510cd41d374c3d56a5f88c7","quote":"Deze is bovendien beperkt tot 65 % van de totale prijs van de werken exclusief btw wanneer de hoofdelijke aansprakelijkheid bedoeld in artikel 402, § 4 van het Wetboek van de inkomstenbelastingen 1992 toegepast is in hoofde van dezelfde opdrachtgever of aannemer."},{"id":"e5","sourceId":"rsz-withholding-faq-invoice","passageId":"p-39724ffff6e0abd8e3c59e11","quote":"hoofdelijk aansprakelijk te worden gesteld voor het betalen van de fiscale en sociale schulden van hun medecontractant."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-2e81f493b150b2b7a3791242","quote":"van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft"},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"bedoelde hoofdelijke aansprakelijkheid niet toegepast."},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>"}],"actor":{"text":"Principal using a contractor, or contractor using a subcontractor, for the covered works.","evidenceIds":["e1","e2"]},"action":{"text":"Is jointly and severally liable for the co-contractor's social debts (art. 30bis § 3 of the Act of 27 June 1969; the RSZ guidance says the same).","evidenceIds":["e1","e2","e5","e6"]},"conditions":[{"text":"The co-contractor has social debts at the moment the contract is concluded; the liability also covers the co-contractor's social debts that arise during the performance of the contract.","evidenceIds":["e1","e2","e6","e7"]}],"exceptions":[{"text":"The joint liability is not applied where the withholding and payment under art. 30bis § 4 were correctly made at each payment of part or all of the price to a co-contractor that had social debts at the moment of that payment.","evidenceIds":["e11","e12"]},{"text":"Art. 30bis does not apply to a principal who is a natural person having the works carried out exclusively for private purposes (art. 30bis § 10).","evidenceIds":["e14"]}],"quantities":[{"text":"Capped at the total price of the works entrusted to the contractor or subcontractor, excl. VAT; 65% where the tax joint liability of art. 54, § 4 of the Recovery Code (formerly art. 402, § 4 ITC 1992, the guidance's cross-reference) is applied to the same principal or contractor.","evidenceIds":["e3","e4","e8","e9","e10"]},{"text":"Where the withholding was not correctly made at each payment, any amounts paid over are deducted from the amount for which the principal or contractor is held liable.","evidenceIds":["e13"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","The register notes arts. 402-408 ITC 1992 were replaced by arts. 53-59 of the Recovery Code from 1 January 2020, so the cross-reference in this page may be outdated; and art. 30bis § 3/2 adds a cascade up the chain.","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: added the law (art. 30bis §§ 3, 4 and 10 of the Act of 27 June 1969, current version): no joint liability where the withholding was correctly made at each payment, deduction of amounts paid over otherwise, liability also for social debts arising during performance, and the exclusion of a natural-person principal acting for private purposes. The 65% cap now cites art. 54, § 4 of the Recovery Code, as the law in force does (amended by the Act of 13 April 2019, in force 1 January 2020); the guidance's reference to art. 402, § 4 ITC 1992 is outdated, confirming the earlier note. Not modelled here: the § 3/2 cascade up the chain and the liability for partners of temporary and internal partnerships (§ 3)."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-01-01","evidenceIds":["e15"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9

- inputSha256: `9de377c9347fdfc17044d1aebde19f3668b165c0cd77f0f799a9a71783534e4a`
- dependencyDigests: `{}`
- passages: rsz-withholding-faq-invoice/p-3facccfc250e8073957717a1 (context), rsz-withholding-faq-invoice/p-15bee4ef2a912785b70b9baa (cited), rsz-withholding-faq-invoice/p-950a1d0cbbf0d17303d83c3b (cited), rsz-withholding-faq-invoice/p-07125259ff11e2a43ec71a65 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (context), royal-decree-38-1967/p-d1fd1bc5f33efbce48d7361d (cited), royal-decree-38-1967/p-216aaa164670f6e799492f67 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9","kind":"threshold","title":"Social-part limitation certificate from an invoice of EUR 7,143.00 (law: equal to or higher, VAT basis not stated; RSZ FAQ: above, excl. VAT); none for RSVZ part","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"rsz-withholding-faq-invoice","passageId":"p-15bee4ef2a912785b70b9baa","quote":"Het is mogelijk om een attest aan te vragen voor de beperking van de inhouding op factuur wanneer het factuurbedrag hoger is dan 7143 euro (excl. btw)."},{"id":"e2","sourceId":"rsz-withholding-faq-invoice","passageId":"p-15bee4ef2a912785b70b9baa","quote":"Het attest moet worden aangevraagd door de onderneming waarvoor een inhouding zou moeten worden toegepast."},{"id":"e3","sourceId":"rsz-withholding-faq-invoice","passageId":"p-950a1d0cbbf0d17303d83c3b","quote":"De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;"},{"id":"e4","sourceId":"rsz-withholding-faq-invoice","passageId":"p-950a1d0cbbf0d17303d83c3b","quote":"Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap."},{"id":"e5","sourceId":"rsz-withholding-faq-invoice","passageId":"p-950a1d0cbbf0d17303d83c3b","quote":"De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen."},{"id":"e11","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning\nbepaalde regels."},{"id":"e12","sourceId":"royal-decree-38-1967","passageId":"p-d1fd1bc5f33efbce48d7361d","quote":"<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"The principal or contractor that must withhold (law: invites its co-contractor to present the certificate; pays) and the undertaking subject to withholding (requests and presents the certificate).","evidenceIds":["e2","e4","e6","e7"]},"action":{"text":"Law (art. 30bis § 4): where the payer establishes from RSZ's public database that it must withhold on its co-contractor's invoices and the invoice amount reaches the threshold, it invites the co-contractor to present a certificate stating the amount of the debt; if the co-contractor confirms that the debts exceed the withholdings to be made, or does not present the certificate within the month after the request, the payer withholds 35% of the invoice amount and pays it to RSZ. RSZ guidance: the withheld undertaking may request the certificate online and give it to the principal, who at payment pays the amount stated on the certificate with the structured communication.","evidenceIds":["e2","e3","e4","e6","e7","e8","e10"]},"conditions":[{"text":"Law in force (default): invoice amount 'hoger dan of gelijk aan 7 143,00 euro', i.e. EUR 7,143.00 or more; the law states no VAT basis. RSZ FAQ reading: invoice amount above EUR 7,143 excluding VAT. Both readings are recorded in register Q-e694eb3e conflict 25 (company value if built; the law's value is the default, the guidance does not set it).","evidenceIds":["e1","e7"]}],"exceptions":[{"text":"No limitation certificate exists for the withholding for self-employed social debts (RSVZ part): art. 15/1 § 6 of royal decree no. 38 requires the payer to withhold 15% of the amount owed excl. VAT at each payment to a payee listed as having social debts, and the archived art. 15/1 (§§ 1 to 8) has no certificate limiting it, unlike art. 30bis § 4 (law); the RSZ FAQ says the same (guidance).","evidenceIds":["e11","e5"]}],"timing":[{"text":"If the co-contractor does not present the certificate within the month after the request, 35% of the invoice amount is withheld (law).","evidenceIds":["e8"]}],"quantities":[{"text":"Law: EUR 7,143.00 or more, VAT basis not stated; the King may adjust the amount. RSZ FAQ: more than EUR 7,143 excl. VAT (conflict 25).","evidenceIds":["e1","e7","e9"]},{"text":"35% of the invoice amount where the co-contractor confirms higher debts or presents no certificate within the month (law).","evidenceIds":["e8"]}],"limitations":["Source is an archived RSZ guidance web page (INSTRUCTION), not legislation; verify against the authentic, currently consolidated text of art. 30bis/30ter of the Act of 27 June 1969, arts. 53-59 of the Recovery Code of 13 April 2019 and art. 15/1 of royal decree no. 38 of 27 July 1967, and their effective dates.","The law says 'hoger dan of gelijk aan 7 143,00 euro' without stating VAT treatment, while this FAQ says strictly above and excl. VAT; register Q-e694eb3e conflict 25 records both readings, with the law as the default and the company's value if built (see the LR5 note below).","Research proposition only; not legal advice and no executable rule. Empty arrays do not establish absence of conditions, exceptions or timing.","LR5 improvement 2026-12-11: the condition and quantity no longer state the RSZ FAQ boundary ('hoger dan 7143 euro (excl. btw)') as the rule. The law in force, art. 30bis § 4 of the Act of 27 June 1969 (e7), reads 'hoger dan of gelijk aan 7 143,00 euro' and states no VAT basis; it is the default under D-047877e9 and both readings are shown (Q-e694eb3e conflict 25). Added the law's flow: the payer, having established from RSZ's database that it must withhold, invites the co-contractor to present the certificate, and withholds 35% of the invoice if higher debts are confirmed or no certificate comes within the month (e6, e8, e10). The earlier note asking to resolve the difference is answered by conflict 25: the company sets the value if built.","LR5 improvement 2026-12-11 (review of package lp-c8c004d0689797e7702721b1): the stale 'resolve before any rule' note now points to Q-e694eb3e conflict 25, which answers it. The RSVZ exception now cites the law, art. 15/1 § 6 of royal decree no. 38 (e11), instead of the RSZ FAQ alone; the archived art. 15/1 (§§ 1 to 8) contains no limitation certificate. Register row 25 cites only Recovery Code art. 55 for the law side; adding art. 30bis § 4 there is for the register owner."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e12","e13"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 15/1, Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-cbb0edbb-19cd-4d64-be28-8eca53a05867

- inputSha256: `ee17b6b0e87bd43a6c2193db547409d4689c16883a1d05c54eb9e5ebe6f33ba9`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-e6cfced2d1f894c91208feea (context), social-security-act-1969/p-fe024510a0909936d99ca467 (cited), social-security-act-1969/p-a7e18fd24956c6c51363b5c3 (cited), social-security-act-1969/p-feac0d03323e0caa0d8c9ae8 (cited), social-security-act-1969/p-a1cb29c9029b47b6918367b5 (context), social-security-act-1969/p-e83c0dd31932819cba7558be (cited), social-security-act-1969/p-0aebb1c26b50c28193ee1e49 (context), rsz-royal-decree-1969/p-a11574d2149afa86f0c4430f (context), rsz-royal-decree-1969/p-e7ec5903e267bdeccab0c18c (cited), rsz-royal-decree-1969/p-698cba040adab6341618b842 (context), rsz-royal-decree-1969/p-1bb61bc59121d1554434762b (context), rsz-royal-decree-1969/p-5a267ed9c0bc49212df1983b (cited), rsz-royal-decree-1969/p-ec942b7da81af09616be6777 (context), rsz-royal-decree-1969/p-f6f8a621b9d2a6b068702a36 (context), rsz-royal-decree-1969/p-dee9fd1eab471f384e1abc6b (cited), rsz-royal-decree-1969/p-2a6f55279e40b70f33866d67 (cited), rsz-royal-decree-1969/p-eead89272e228e6c6b0d3644 (cited), rsz-royal-decree-1969/p-27ffd6e583844bf4c8371f00 (context), social-security-act-1969/p-46dd4b219708563ffe8f0b0e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cbb0edbb-19cd-4d64-be28-8eca53a05867","kind":"definition","title":"Act of 27 June 1969 applies to employees and employers bound by an employment contract (art. 1, § 1)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-fe024510a0909936d99ca467","quote":"Deze wet vindt toepassing op de werknemers en de werkgevers die door een arbeidsovereenkomst zijn verbonden."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-fe024510a0909936d99ca467","quote":"a) de [1 leerlingen]1;"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-a7e18fd24956c6c51363b5c3","quote":"Deze wet is evenmin van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-fe024510a0909936d99ca467","quote":"b) de personen tot wie de Koning deze toepassing in uitvoering van artikel 2,"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"de toepassing van deze wet uitbreiden tot de personen die, zonder door een arbeidsovereenkomst te zijn verbonden, tegen loon arbeidsprestaties onder het gezag van een ander persoon verrichten"},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"de toepassing van deze wet tot een of meer van de bij artikel 5 opgesomde regelingen beperken"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"de bijzondere toepassingsmodaliteiten vastleggen, waarbij van zekere bepalingen van deze wet wordt afgeweken"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"onder de voorwaarden die Hij bepaalt, aan de toepassing van deze wet onttrekken de categorie"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"Aan de toepassing van de wet worden onttrokken, de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor tewerkstelling van studenten"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"gedurende [7 650]7 aangegeven uren studentenarbeid per kalenderjaar gedurende de periodes van niet verplichte aanwezigheid in de onderwijsinstellingen"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken."},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-dee9fd1eab471f384e1abc6b","quote":"Aan de toepassing van de wet worden onttrokken, de werknemers die occasionele arbeid verrichten"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-2a6f55279e40b70f33866d67","quote":"Aan de toepassing van de wet worden onttrokken de werknemers die arbeidsprestaties verrichten in het kader van een PWA-arbeidsovereenkomst"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"Aan de toepassing van de wet worden onttrokken voor zover de bedoelde betrekking in de loop van een kalenderjaar 25 arbeidsdagen niet overschrijdt"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-e7ec5903e267bdeccab0c18c","quote":"<W 2025-04-10/12, art. 2, 254; Inwerkingtreding : 01-01-2025>"},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-feac0d03323e0caa0d8c9ae8","quote":"<W 2020-12-24/08, art. 45, 078; Inwerkingtreding : 01-01-2021>"},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-e83c0dd31932819cba7558be","quote":"<W 2013-11-11/01, art. 2, 048; Inwerkingtreding : 01-10-2013>"},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>"},{"id":"e19","sourceId":"rsz-royal-decree-1969","passageId":"p-dee9fd1eab471f384e1abc6b","quote":"<KB 1987-08-24/30, art. 1, 018; Inwerkingtreding : 01-10-1987>"},{"id":"e20","sourceId":"rsz-royal-decree-1969","passageId":"p-2a6f55279e40b70f33866d67","quote":"<Ingevoegd bij KB 1999-06-13/53, art. 1; Inwerkingtreding : 01-01-2000>"},{"id":"e21","sourceId":"rsz-royal-decree-1969","passageId":"p-eead89272e228e6c6b0d3644","quote":"<KB 1987-11-19/31, art. 1, 020; Inwerkingtreding : 01-10-1987>"}],"actor":{"text":"Employees and employers bound by an employment contract.","evidenceIds":["e1"]},"action":{"text":"The Act of 27 June 1969 (social security of employees) applies to them.","evidenceIds":["e1"]},"conditions":[{"text":"Apprentices are treated as employees and the persons employing apprentices as employers; the King defines apprentices.","evidenceIds":["e2"]},{"text":"Also treated as employees are the persons to whom the King extends the Act under article 2, § 1, 1° (persons who, without an employment contract, work for pay under another person's authority or in similar conditions), and as employers the persons the King designates under that provision.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"The Act does not apply to persons under the Act of 24 December 2020 on association work, where the conditions of its article 42 are met; further exclusions in art. 1, §§ 2 and 3 (merchant seamen, certain physicians) were not analysed.","evidenceIds":["e3"]},{"text":"Under article 2, § 1, 2° to 4°, the King may, for categories of workers He determines, limit the Act to one or more of the schemes listed in article 5, set special rules derogating from the Act, or withdraw from the Act workers in ancillary or essentially short-term employment and their employers. The royal decree of 28 November 1969 (rsz-royal-decree-1969) uses these powers, among others: art. 17bis withdraws students under a student employment contract (title VII of the Act of 3 July 1978) for up to 650 declared hours of student work per calendar year during periods of non-compulsory attendance at educational institutions, provided the employer declared them in Dimona (art. 7 of the royal decree of 5 November 2002); art. 4 limits the Act for apprentices to the annual-holiday scheme until 31 December of the year they turn 18; arts. 16, 16bis and 17 withdraw occasional household work, PWA (local employment agency) work and certain employment not exceeding 25 working days per calendar year. This list is not complete: other articles of that decree and other instruments were not analysed (see also lk-e29db205-87ed-497b-b1dc-45c80714fc41 and lk-6d677893-398b-49d7-bfc4-69ba690ffaf4).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Scope only. Whether a given worker is an employee (authority test, assimilations under art. 2 and royal decrees) was not assessed.","LR5 improvement 2026-12-12: added the assimilations of article 1, § 1, 1° b) and 2° b), and an exception for the King's powers under article 2, § 1, 2° to 4°, with the uses made of them in the royal decree of 28 November 1969 (students up to 650 declared hours under art. 17bis, apprentices limited to annual holidays under art. 4, arts. 16, 16bis and 17); the decree's conditions for each withdrawal were not analysed in full, the excluded categories listed are not exhaustive, and contributions owed under other instruments for withdrawn workers (for example a solidarity contribution on student work) were not assessed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-01","evidenceIds":["e15","e16","e17","e18","e19","e20","e21"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 17bis, Art. 1, Art. 2, Art. 4, Art. 16, Art. 16bis, Art. 17. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d044b157-f963-4566-9f66-8510587dee8e

- inputSha256: `73f369253b28a56f0c70e40629b2448e5181c3c2096ef60dfdb2611b8321944d`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-a941928d88c9945597e0278a (context), social-security-act-1969/p-e04a28d4744696db1918b25f (cited), social-security-act-1969/p-36d2ffb1818387d6e6aa7cac (cited), social-security-act-1969/p-68efc980ccdd8f47e947b07b (cited), social-security-act-1969/p-839872c9a78640c0106eee38 (context), subcontracting-act-2024-05-15/p-2c5f937d295b9ef02b8dfd34 (context), subcontracting-act-2024-05-15/p-2d116f1cb6561a70e0193a9f (cited), subcontracting-act-2024-05-15/p-10b21b47cc5244507bb995d3 (context), social-penal-code-act-2024-05-15-implementing-decrees-list/p-4fb78a9c7236cf39b788a9b8 (cited), social-penal-code-act-2024-05-15-implementing-decrees-list/p-cd4095fd792ea9057a7199fe (cited)

```json
{"schemaVersion":"1.2.0","id":"lk-d044b157-f963-4566-9f66-8510587dee8e","kind":"obligation","title":"Art. 30quinquies (future): 35% withholding, EUR 7,143 certificate and surcharge for removal activities","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"hoger is dan of gelijk aan 7.143 euro"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"De opdrachtgever en de aannemer die de in "},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e9","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"Wanneer de aannemer een niet in Belgi"},{"id":"e10","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling."},{"id":"e11","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e12","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"vermelde werken uitsluitend voor priv"},{"id":"e13","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen."},{"id":"e14","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant"},{"id":"e15","sourceId":"social-security-act-1969","passageId":"p-e04a28d4744696db1918b25f","quote":"kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing."},{"id":"e16","sourceId":"social-security-act-1969","passageId":"p-36d2ffb1818387d6e6aa7cac","quote":"dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing."},{"id":"e17","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027"},{"id":"e18","sourceId":"subcontracting-act-2024-05-15","passageId":"p-2d116f1cb6561a70e0193a9f","quote":"Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027."},{"id":"e19","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"2 uitvoeringbesluiten"},{"id":"e20","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-4fb78a9c7236cf39b788a9b8","quote":"7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024"},{"id":"e21","sourceId":"social-penal-code-act-2024-05-15-implementing-decrees-list","passageId":"p-cd4095fd792ea9057a7199fe","quote":"27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comit"},{"id":"e22","sourceId":"social-security-act-1969","passageId":"p-68efc980ccdd8f47e947b07b","quote":"<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>"}],"actor":{"text":"A principal or contractor paying for removal activities a party with social debts at payment time.","evidenceIds":["e1"]},"action":{"text":"Withholds 35% of the amount owed excluding VAT at each payment and pays it to RSZ, limited where applicable to the co-contractor's debts at the moment of payment (§ 5, third paragraph); checks via the database referred to (art. 184) and, where the invoice is EUR 7,143 or more, invites its co-contractor to provide a debt certificate; if the co-contractor confirms debts higher than the withholdings to be made, or does not provide the certificate within a month of the request, it withholds 35% of the invoice amount and pays it to RSZ.","evidenceIds":["e1","e2","e3","e7","e8"]},"conditions":[{"text":"Failure to pay over the withholding incurs a surcharge equal to the amount; where joint liability is applied, the sums claimed and the surcharges may not exceed the co-contractor's debt (§ 6, second paragraph); RSZ may, on the elements of the file, grant 'een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag', wording that can be read as a reduction down to 20% of the original surcharge or as a reduction of at most 20% of it; no saved text (law, decree or RSZ instruction) says which, and register Q-e694eb3e conflict 38 records both readings (documentation only; Flie computes no surcharge); RSZ may grant full exemption for force majeure or absence of debts.","evidenceIds":["e4","e5","e6","e14","e13"]}],"exceptions":[{"text":"§ 5, eighth paragraph: no withholding on the payment owed to a contractor that is an employer not established in Belgium, without social debts in Belgium, whose workers all hold a valid posting certificate.","evidenceIds":["e9","e10"]},{"text":"§ 10: the article does not apply to a principal who is a natural person having the works referred to in § 1 carried out exclusively for private purposes.","evidenceIds":["e11","e12"]}],"timing":[{"text":"Defences against a surcharge decision within thirty days of notification; appeal against RSZ's decision within three months of notification, on pain of forfeiture.","evidenceIds":["e15","e16"]},{"text":"Entry into force: art. 30quinquies is inserted by art. 201 of the Act of 15 May 2024, in chapter 12, which enters into force on a date set by a royal decree deliberated in the Council of Ministers and at the latest on 1 January 2027 (art. 204). Justel's Dutch consolidation annotates the article 'Inwerkingtreding : 01-01-2027' (an annotation, not law), and Justel's list of the Act's implementing decrees (a secondary listing, not law, archived in December 2026) names two decrees only, neither of which concerns chapter 12. Unless a start decree is published before that day, art. 30quinquies applies from 1 January 2027; a listing cannot exclude a later decree, so re-check the Official Gazette before relying on it.","evidenceIds":["e17","e18","e19","e20","e21"]}],"quantities":[{"text":"35%, limited to the co-contractor's debts at the moment of payment; EUR 7,143 invoice threshold; surcharge equal to the amount, with a possible reduction 'tot 20 procent' of the original amount (two readings, see the condition).","evidenceIds":["e1","e3","e5","e7","e13"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","Art. 30quinquies is shown only as future law ('toekomstig recht'), inserted by art. 201 of the Act of 15 May 2024; Justel records entry into force on 1 January 2027, and project notes record that chapter 12 of that Act enters into force on a date the King sets, at the latest 1 January 2027. No start decree is listed in Justel's list of the Act's implementing decrees (see the timing claim; corrected by the LR5 improvement of 2026-12-11).","The text refers to 'artikel 184 van deze wet' for the database, which may be a cross-reference to the Act of 15 May 2024 rather than to the Act of 1969; not resolved here.","Second-reader check 2026-12-08: the action said the payer 'may request' a debt certificate; art. 30quinquies, § 5, sixth paragraph says it invites ('nodigt ... uit') the co-contractor to provide one, so the wording was corrected.","LR5 improvement 2026-12-11: added from the archived art. 30quinquies the posting exception (§ 5, eighth paragraph) and the § 10 exclusion of the private natural-person principal as exceptions; the action now states the cap of the withholding at the co-contractor's debts (§ 5, third paragraph) and the 35% withholding on the invoice when the certificate shows higher debts or is not provided within a month; the surcharge condition now states the § 6 cap and the reduction 'tot 20 procent' with both readings (register Q-e694eb3e conflict 38, unsettled); timing claims added for the thirty-day defence, the three-month appeal and entry into force (art. 204 of the Act of 15 May 2024, Justel annotation, list of implementing decrees); the stale note 'No such decree was verified' was corrected. Formal review cleared because the digest changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e22"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30quinquies. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94

- inputSha256: `2caef5fbe962f0889f1c8919985a915cbac0ea132d615df29e42c612249efc2a`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-8899f3390ee9a107ba7d658a (context), social-security-act-1969/p-607c26f11d8a3271ab153e8c (cited), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94","kind":"threshold","title":"Debt certificate for invoices of EUR 7,143 or more; 35% of the invoice if not supplied within a month (art. 30bis, § 4)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest."},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-607c26f11d8a3271ab153e8c","quote":"hoger is dan of gelijk aan 7 143,00 euro"},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>"}],"actor":{"text":"A principal or contractor that finds, using RSZ's public database (which has evidential force), that it must withhold on invoices of its co-contractor.","evidenceIds":["e1"]},"action":{"text":"Invites the co-contractor to provide a certificate stating its debt (contributions, surcharges, civil sanction, interest and legal costs).","evidenceIds":["e2"]},"conditions":[{"text":"If the co-contractor confirms debts above the withholding, or does not provide the certificate, the principal or contractor withholds 35% of the invoice amount and pays it to RSZ.","evidenceIds":["e4"]}],"timing":[{"text":"The certificate reflects the debt on the day it is drawn up; the King sets its validity. It must be provided within the month after the request.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Applies where the invoice amount is greater than or equal to EUR 7,143.00; the King may adjust that amount. The future-law version keeps EUR 7,143.00.","evidenceIds":["e2","e5","e6"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","The text does not say whether the EUR 7,143 is including or excluding VAT; RSZ guidance (not law) says excluding VAT.","The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.","Flie's withholding feature only records counterparty checks by hand (ADR 0041); this proposition does not authorise any automatic withholding, payment or block."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-04-01","evidenceIds":["e7"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-d759add6-e4a3-47ae-84c4-dc734262c09b

- inputSha256: `cec98cdda46cf5204bedd8f26559a0e1dc7c8838b87df1d36351be93dbc16f27`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-d256381376ae461ceb970f84 (context), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context), social-security-act-1969/p-932230bae82cddc3a1f7442d (context), social-security-act-1969/p-af1069c8c6ad47cdba6ebd46 (cited), social-security-act-1969/p-2cb6eaeb3ed75a7ea7fd01ac (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d759add6-e4a3-47ae-84c4-dc734262c09b","kind":"exception","title":"Art. 30bis does not apply to a natural-person principal having works done exclusively for private purposes, and survives insolvency (art. 30bis, §§ 10-11)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in "},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"vermelde werken uitsluitend voor priv"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-af1069c8c6ad47cdba6ebd46","quote":"Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon"},{"id":"e5","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>"}],"actor":{"text":"A principal who is a natural person having art. 30bis works carried out exclusively for private purposes.","evidenceIds":["e1","e2"]},"action":{"text":"Art. 30bis does not apply to that principal. The future-law version repeats this.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Otherwise the article continues to apply in bankruptcy or any other concurrence of creditors, assignment, garnishment, pledge, payment in kind or the direct claim of art. 1798 of the Civil Code.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (the amending footnotes for those changes are outside the cited passages). Check which version applies on the date concerned.","Mixed private/professional use and its evidence were not analysed.","LR5 improvement 2026-12-10 (package lp-df5d103939e5346bda5d9887): § 10 excludes only the private natural-person principal from art. 30bis. The text does not say that the contractor's own duties under the article (such as the declaration of works under § 7 or withholding towards its subcontractors under § 4) fall away for works for such a principal; RSZ guidance quoted in lk-03df5a3f-6303-4628-8b26-47e441be332f says works for a private natural person must also be declared, which is guidance, not law, and was not verified here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-01-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-d87ed2f0-2e5b-4efd-bb66-1956748e7a98

- inputSha256: `84d74e621447e65170f79f68b1adcb8a2671272cea862778f689bb6cb5e5c9be`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-f4131786eca0c3495969a230 (context), social-security-act-1969/p-62f5b1b07e136da829f175aa (cited), social-security-act-1969/p-c17d9b1881032ca4403351b9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d87ed2f0-2e5b-4efd-bb66-1956748e7a98","kind":"obligation","title":"RSZ communicates the amount of its claim against a named employer to a requester with a legitimate interest (art. 12, § 1)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever."},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-62f5b1b07e136da829f175aa","quote":"<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>"}],"actor":{"text":"The National Social Security Office (RSZ).","evidenceIds":["e1"]},"action":{"text":"Communicates the amount of its claim against a named employer to anyone who requests it by letter and shows a legitimate interest.","evidenceIds":["e1"]},"conditions":[{"text":"The request is made by letter and a legitimate interest is shown.","evidenceIds":["e1"]}],"timing":[{"text":"Within the month.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The royal decree defining 'social debts' per legal basis or interest was not read here."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2012-07-01","evidenceIds":["e2"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-de47108d-97c3-4a51-9fb2-8ba31937c103

- inputSha256: `49f5b1a0bcbf20cf982658a29b2f92e044650b611eb6dfd24048849e5b6eb417`
- dependencyDigests: `{}`
- passages: rsz-royal-decree-1969/p-c4eb89013d129337cb6b404b (context), rsz-royal-decree-1969/p-ba18720a9350ae81bfd22f77 (cited), rsz-royal-decree-1969/p-fa5f6c1d291586724676f374 (context), rsz-royal-decree-1969/p-1bb61bc59121d1554434762b (context), rsz-royal-decree-1969/p-5a267ed9c0bc49212df1983b (cited), rsz-royal-decree-1969/p-ec942b7da81af09616be6777 (context), rsz-royal-decree-1969/p-6d841aa0e232cf1ca917ff7e (context), rsz-royal-decree-1969/p-140429cdeb48216b26b267fa (cited), rsz-royal-decree-1969/p-45c406120bd821f8a5a285e7 (context), rsz-royal-decree-1969/p-d55a6c89da9a5d2e403de7b4 (context), rsz-royal-decree-1969/p-6185e1d8e3c6196925cadc90 (cited), rsz-royal-decree-1969/p-c424468e1643dea8a25f1f9d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-de47108d-97c3-4a51-9fb2-8ba31937c103","kind":"financial","title":"RSZ royal decree 1969 art. 28: for apprentices ('leerlingen' in alternating training meeting all art. 1bis conditions, employment contracts excluded) within art. 4, to whom the Act applies only for the annual-holiday scheme until 31 December of the year they turn 18, the daily wage used for contributions may not be lower than the flat-rate benefits in kind of art. 20 (plus 20% for a five-day week); contributions are due for lesson days and art. 24 working days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"rsz-royal-decree-1969","passageId":"p-ba18720a9350ae81bfd22f77","quote":"mag het dagloon, dat in aanmerking dient genomen voor de berekening van de bijdragen, niet lager zijn dan het totaal bedrag van de voordelen in natura die forfaitair worden vastgesteld bij artikel 20."},{"id":"e2","sourceId":"rsz-royal-decree-1969","passageId":"p-ba18720a9350ae81bfd22f77","quote":"wordt het minimum dagloon bedoeld bij het vorig lid verhoogd met 20 pct."},{"id":"e3","sourceId":"rsz-royal-decree-1969","passageId":"p-ba18720a9350ae81bfd22f77","quote":"De bijdragen zijn verschuldigd voor de dagen waarop de leerling ertoe gehouden is lessen te volgen krachtens zijn overeenkomst en voor de arbeidsdagen bedoeld"},{"id":"e4","sourceId":"rsz-royal-decree-1969","passageId":"p-ba18720a9350ae81bfd22f77","quote":"Wat betreft de leerlingen bedoeld bij artikel 4,"},{"id":"e5","sourceId":"rsz-royal-decree-1969","passageId":"p-ba18720a9350ae81bfd22f77","quote":"<KB 2001-06-10/60, art. 9, 098; Inwerkingtreding : 01-01-2003>"},{"id":"e6","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken."},{"id":"e7","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"(1)<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>"},{"id":"e8","sourceId":"rsz-royal-decree-1969","passageId":"p-140429cdeb48216b26b267fa","quote":"Eerste maaltijd (ontbijt) : 0,55 euro;"},{"id":"e9","sourceId":"rsz-royal-decree-1969","passageId":"p-140429cdeb48216b26b267fa","quote":"Tweede maaltijd (hoofdmaaltijd) : 1,09 euro;"},{"id":"e10","sourceId":"rsz-royal-decree-1969","passageId":"p-140429cdeb48216b26b267fa","quote":"Derde maaltijd (avondmaal) : 0,84 euro;"},{"id":"e11","sourceId":"rsz-royal-decree-1969","passageId":"p-140429cdeb48216b26b267fa","quote":"Inwoning (per dag) : 0,74 euro."},{"id":"e12","sourceId":"rsz-royal-decree-1969","passageId":"p-140429cdeb48216b26b267fa","quote":"het voordeel van het persoonlijk gebruik van een kosteloos ter beschikking gestelde vaste of mobiele PC, tablet, vaste of mobiele internetaansluiting, mobiele telefoon of vast of mobiel telefoonabonnement wordt forfaitair vastgesteld op :"},{"id":"e13","sourceId":"rsz-royal-decree-1969","passageId":"p-140429cdeb48216b26b267fa","quote":"(1)<KB 2018-02-07/07, art. 1, 198; Inwerkingtreding : 01-01-2018>"},{"id":"e14","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"Voor de toepassing van de wet en van dit besluit wordt verstaan onder leerling, elke persoon die in het kader van een alternerende opleiding door een overeenkomst verbonden is met een werkgever, met uitzondering van de leerovereenkomst, bedoeld in artikel 3, 6"},{"id":"e15","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"en van de arbeidsovereenkomst."},{"id":"e16","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"Voor de toepassing van het eerste lid wordt verstaan onder alternerende opleiding, elke situatie die beantwoordt aan alle volgende voorwaarden samen :"},{"id":"e17","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"deze twee onderdelen beogen samen de uitvoering van "},{"id":"e18","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"de opleiding leidt tot een beroepskwalificatie;"},{"id":"e19","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"het deel dat uitgevoerd wordt op de werkvloer voorziet op jaarbasis een gemiddelde arbeidsduur van minstens 20 uren per week, zonder rekening te houden met de feest- en vakantiedagen;"},{"id":"e20","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"minstens 240 lesuren voor de jongeren die onderworpen zijn aan de deeltijdse leerplicht"},{"id":"e21","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"minstens 150 lesuren voor de jongeren die niet onderworpen zijn aan de leerplicht"},{"id":"e22","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"de beide delen van de opleiding worden uitgevoerd in het kader van en worden gedekt door "},{"id":"e23","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"die ten laste is van de werkgever en die beschouwd moet worden als een loon voor de toepassing van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."},{"id":"e24","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"(1)<Ingevoegd bij KB 2014-06-29/21, art. 1, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>"},{"id":"e25","sourceId":"rsz-royal-decree-1969","passageId":"p-140429cdeb48216b26b267fa","quote":"<KB 2018-02-07/07, art. 1, 198; Inwerkingtreding : 01-01-2018>"},{"id":"e26","sourceId":"rsz-royal-decree-1969","passageId":"p-ba18720a9350ae81bfd22f77","quote":"<KB 2001-06-10/60, art. 9, 098; Inwerkingtreding : 01-01-2003>"},{"id":"e27","sourceId":"rsz-royal-decree-1969","passageId":"p-5a267ed9c0bc49212df1983b","quote":"<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>"},{"id":"e28","sourceId":"rsz-royal-decree-1969","passageId":"p-6185e1d8e3c6196925cadc90","quote":"<Ingevoegd bij KB 2014-06-29/21, art. 1, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>"}],"actor":{"text":"Employer of an apprentice ('leerling' as defined in art. 1bis) within art. 4, for whom the Act applies only to the annual-holiday scheme until 31 December of the year the apprentice turns 18.","evidenceIds":["e4","e6","e14","e15"]},"action":{"text":"For the contributions due under that limited application, calculates contributions on a daily wage at least equal to the art. 20 flat-rate benefits in kind, increased by 20% for a five-day week, for lesson days and working days.","evidenceIds":["e1","e2","e3","e6"]},"conditions":[{"text":"The person is a 'leerling' under art. 1bis (inserted from 1 July 2015): bound to an employer by an agreement within an alternating training, excluding the apprenticeship agreement referred to in art. 3, 6deg and the employment contract. Alternating training means a situation that meets all of the following conditions together: (1) a work-floor part and a part at or under the responsibility of an education or training institution, together carrying out one training plan, attuned and regularly alternating; (2) it leads to a professional qualification; (3) the work-floor part averages at least 20 hours a week on a yearly basis, holidays not counted; (4) the institution part has at least 240 lesson hours a year for young people subject to part-time compulsory education, or at least 150 for those not subject to compulsory education (pro rata to the training's duration allowed); (5) both parts are covered by one agreement between employer and apprentice (or successive agreements under the conditions of 5deg); (6) that agreement provides a financial remuneration borne by the employer that is wage under the Wage Protection Act of 12 April 1965. A person who does not meet this definition, including one under an employment contract, is not an apprentice within art. 4 and art. 28 does not apply to them.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20","e21","e22","e23","e24"]},{"text":"Art. 4 (as replaced from 1 July 2015): for apprentices the application of the Act is limited to the annual-holiday scheme for workers, and only until 31 December of the year they reach 18. Whether art. 28 still applies to an apprentice after that date, when the limitation of art. 4 no longer applies, is not stated in the texts read (unknown).","evidenceIds":["e4","e6","e7"]},{"text":"The 20% increase applies when the apprentice's contractual average weekly working time is permanently spread over five days.","evidenceIds":["e2"]}],"timing":[{"text":"Paragraphs 2 and 3 in their current wording since 1 January 2003.","evidenceIds":["e5"]},{"text":"Art. 4 in its current wording and art. 1bis since 1 July 2015 (royal decree of 29 June 2014, footnotes 'Zie ook art. 3'); the transitional art. 3 of that decree is not archived (unknown).","evidenceIds":["e7","e24"]}],"quantities":[{"text":"Minimum daily wage = total art. 20 flat-rate benefits in kind; +20% for a five-day week. The daily flat amounts of art. 20, § 2, 1° are EUR 0.55 (breakfast), 1.09 (main meal), 0.84 (evening meal) and 0.74 (lodging per day), EUR 3.22 a day in total; the ICT amounts of § 2, 2° (from 1 January 2018) are yearly, not daily, and whether art. 28 counts them is not stated (unknown).","evidenceIds":["e1","e2","e8","e9","e10","e11","e12","e13"]}],"limitations":["Research package rq-b1d9200b9f5cc1461b1c30b99479f34b. Passage p-ba18720a9350ae81bfd22f77 is art. 28.","Royal decree of 28 November 1969 implementing the Act of 27 June 1969 on social security for employees (Belgian Official Gazette 5 December 1969, in force 1 January 1970), archived Justel consolidated Dutch text with updates to 17 July 2026 (title passage p-31eb33aa4714c070f7f2c9a4). It is legislation (royal decree) and binding; amounts cited are those in the consolidated text and may since have been indexed or changed by later royal decrees not checked here.","The archived HTML renders the degree and paragraph signs and some accented letters as U+FFFD, and keeps Justel amendment markers such as [9 ... ]9 inline; quotes avoid those characters or keep them exactly as extracted.","For Flie: payroll context; Flie does not compute contributions.","LR5 improvement 2026-12-11: art. 4 (p-5a267ed9c0bc49212df1983b) read: the proposition now limits art. 28 to apprentices within art. 4, for whom the Act applies only to the annual-holiday scheme until 31 December of the year they turn 18 (since 1 July 2015); the transitional art. 3 of the royal decree of 29 June 2014 is not archived. The art. 20, § 2, 1° daily amounts are added and the yearly ICT amounts of § 2, 2° are marked as not daily.","LR5 improvement 2026-12-11: art. 1bis (p-6185e1d8e3c6196925cadc90) read and cited: the record now applies only to a 'leerling' as defined there (alternating training meeting all six conditions; the apprenticeship agreement of art. 3, 6deg and the employment contract excluded). The same definition is held on its own in lk-6d677893-398b-49d7-bfc4-69ba690ffaf4.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-01-01","evidenceIds":["e25","e26","e27","e28"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 20, Art. 28, Art. 4, Art. 1bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12

- inputSha256: `c0f3ff7eca6295b915a4d5672a49fee20fd15ed930bc409e4bf05013b2233356`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (cited), social-security-act-1969/p-1cb965b4c927929995ec5798 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12","kind":"obligation","title":"Declaration of works: RSZ makes an electronic copy of the notifications available to FPS Finance and makes them available to inspection services that ask (art. 30bis, § 7)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financi"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"Deze meldingen worden ter beschikking gesteld van de inspectiediensten"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"die er om vragen"},{"id":"e4","sourceId":"social-security-act-1969","passageId":"p-424476065e5497d5fae724d0","quote":"<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>"}],"actor":{"text":"The Rijksdienst voor Sociale Zekerheid (RSZ).","evidenceIds":["e1"]},"action":{"text":"Makes an electronic copy of the notifications it receives available to the competent services of the Federal Public Service Finance, and makes the notifications available to the inspection services (referred to in art. 16, 1°, of the Social Penal Code) that ask for them.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"For the inspection services: they ask for the notifications.","evidenceIds":["e3"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (RSZ processing and retention of declaration data for at most three years). The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","A duty of a public body, not of a company; kept as a separate record so that the company's own duties of § 7 can be read without it.","Split from lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9 after independent review: this record keeps the duty of RSZ to make copies available (§ 7, last paragraphs). The other obligations of § 7 are in lk-9f3491da-311e-4b14-8f67-4bf316ce87b3 (contractor's declaration), lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04 (subcontractor's prior written notice) and lk-ad4c56da-5959-454d-9734-5628d781e87a (start and end dates and cancellations)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9","evidenceIds":["e1","e2"],"note":"Atomic successor holding the RSZ duty to make copies and notifications available (actor RSZ)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2011-07-01","evidenceIds":["e4"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04

- inputSha256: `da11067c9cc5d4edb9b0e8f22d9bbec3f7d7a380877b93c32d684aa5735ff5a2`
- dependencyDigests: `{}`
- passages: social-security-act-1969/p-07a31f6a647d23be01194a45 (context), social-security-act-1969/p-d256381376ae461ceb970f84 (cited), social-security-act-1969/p-424476065e5497d5fae724d0 (context), social-security-act-1969/p-c50b6145b1048f05bb01948d (context), social-security-act-1969/p-e912ae67d2080c9e4ec2ce1c (cited), social-security-act-1969/p-a964831a4a1f524fc32f8353 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04","kind":"obligation","title":"Declaration of works: a subcontractor that engages another subcontractor informs the contractor in writing beforehand and supplies the information (art. 30bis, § 7, second paragraph)","jurisdiction":"BE","regulatoryIds":["REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen"},{"id":"e2","sourceId":"social-security-act-1969","passageId":"p-d256381376ae461ceb970f84","quote":"en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten"},{"id":"e3","sourceId":"social-security-act-1969","passageId":"p-e912ae67d2080c9e4ec2ce1c","quote":"<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008>"}],"actor":{"text":"Each subcontractor that in turn engages another subcontractor.","evidenceIds":["e1"]},"action":{"text":"Informs the contractor in writing beforehand, and gives it all correct information, as determined by the King, that is needed to inform RSZ.","evidenceIds":["e1","e2"]},"timing":[{"text":"Beforehand ('voorafgaandelijk').","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.","Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.","The archive holds both the current text and a future-law ('toekomstig recht') version of art. 30bis; the future version also changes § 9 and inserts § 7/1 (RSZ processing and retention of declaration data for at most three years). The amending footnotes for the future-law text, including footnote 16 (Act of 15 May 2024 art. 203, in force 1 January 2027 according to the annotation), are in passage p-2cb6eaeb3ed75a7ea7fd01ac. Check which version applies on the date concerned.","A subcontractor that does not comply with § 7, second paragraph, owes RSZ the sum of § 8, second paragraph (recorded in lk-b449c4a0-a018-4cc3-b7f0-d8dd674f34f1), so this duty is sanctioned separately from the contractor's declaration. Royal decree of 27 December 2007 art. 31 names only 'aannemers'; whether its exemption limits reach this duty is not stated there.","Split from lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9 after independent review: this record keeps the subcontractor's prior written notice to the contractor (§ 7, second paragraph). The other obligations of § 7 are in lk-9f3491da-311e-4b14-8f67-4bf316ce87b3 (contractor's declaration), lk-ad4c56da-5959-454d-9734-5628d781e87a (start and end dates and cancellations) and lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12 (RSZ makes copies available)."],"relationships":[{"type":"SPLIT_FROM","target":"lk-8db5036b-ff9c-451d-a5b7-d5f02da12ed9","evidenceIds":["e1","e2"],"note":"Atomic successor holding § 7, second paragraph (the subcontractor's duty towards the contractor)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e3"],"note":"Start of the wording quoted in this record: the latest start date that the cited texts show for the quoted parts of Art. 30bis. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text. The archived consolidation also prints a version that applies from 1 January 2027; the parts quoted here keep the same wording in it."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (cited by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f, lk-c222a952-5f98-4c11-8c0d-0926ac62074e, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9, lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a, lk-c222a952-5f98-4c11-8c0d-0926ac62074e, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9, lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94, lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12, lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04; excerpt; retrieve the complete passage with source.passages)

```text
[... 1473 characters before]
men die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (cited by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a, lk-c222a952-5f98-4c11-8c0d-0926ac62074e, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9, lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94, lk-d759add6-e4a3-47ae-84c4-dc734262c09b, lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12, lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### social-security-act-1969 p-424476065e5497d5fae724d0 (cited by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a, lk-c222a952-5f98-4c11-8c0d-0926ac62074e, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9, lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94, lk-d759add6-e4a3-47ae-84c4-dc734262c09b, lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12, lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04)

```text
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer.
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
```

### social-security-act-1969 p-607c26f11d8a3271ab153e8c (cited by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94; excerpt; retrieve the complete passage with source.passages)

```text
[... 3008 characters before]
e bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen v
[... 508 characters after]
```

### social-security-act-1969 p-932230bae82cddc3a1f7442d (cited by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94, lk-d759add6-e4a3-47ae-84c4-dc734262c09b)

```text
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [15 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]15 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [15 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde]15;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
[16 § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.]16
```

### social-security-act-1969 p-af1069c8c6ad47cdba6ebd46 (cited by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-d759add6-e4a3-47ae-84c4-dc734262c09b)

```text
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De Koning kan eveneens de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor er beroep is gedaan op één enkele onderaannemer. [14 De mogelijke beperking van toepassing van § 7, geldt niet voor onderhouds- en/of reinigingsactiviteiten.]14
De beperkingen bedoeld in het eerste en tweede lid zijn niet van toepassing op de werken bedoeld in § 1, 1°, b), die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.
De Koning kan bepalen onder welke voorwaarden de som die verschuldigd is ingevolge § 8 kan worden verminderd of vrijstelling van betaling kan worden verleend.]7 [9 Het beroep tegen de beslissing inzake vermindering of vrijstelling dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]9
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privé-doeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 1798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering [3 ...]3.
----------
(1)<W 2009-12-23/04, art. 67, 039; Inwerkingtreding : 01-04-2014, zie KB 2014-02-11/05, art. 18, L1>
(2)<W 2010-06-06/06, art. 51, 041; Inwerkingtreding : 01-07-2011>
(3)<W 2013-05-27/15, art. 47, 047; Inwerkingtreding : 01-08-2013>
(4)<W 2011-11-07/02, art. 19, 043; Inwerkingtreding : 01-09-2012>
(5)<W 2012-03-29/08, art. 61, 044; Inwerkingtreding : 16-04-2012>
(6)<W 2012-12-27/06, art. 38, 046; Inwerkingtreding : 10-01-2013>
(7)<W 2013-12-08/07, art. 2, 049; Inwerkingtreding : 01-01-2014>
(8)<W 2015-08-10/03, art. 18, 057; Inwerkingtreding : 28-08-2015>
(9)<W 2015-07-20/13, art. 7, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(10)<W 2016-12-01/22, art. 3, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969-fr p-d494e57133babfae7c465f8c (context by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f; excerpt; retrieve the complete passage with source.passages)

```text
Est considéré, pour l'application de cette même disposition, comme n'étant pas débiteur auprès d'un Fonds de sécurité d'existence, l'employeur :
- qui ressortit à la commission paritaire de la construction (CP 124);
- pour lequel toutes les données relatives aux rémunérations brutes des travailleurs jusque et y compris l'avant dernier trimestre écoulé sont à disposition de l'Office patronal d'organisation et de contrôle des régimes de sécurité d'existence (OPOC) soit du fait même que ces données sont à disposition via la Banque-carrefour de la sécurité sociale après qu'elles aient été transmises par l'employeur à l'O.N.S.S. via sa déclaration multifonctionnelle et validées par celui-ci, soit du fait que l'employeur, non soumis à la déclaration multifonctionnelle, ait transmis à l'OPOC les déclarations exigées;
- qui n'est pas redevable de plus de 70,00 EUR de cotisations dues dans le régime des timbres fidélité et intempéries.]11
[5 [11 § 3/2.]11 Lorsque le paiement des sommes réclamées auprès d'un sous-traitant en application de la responsabilité solidaire visée au § 3, alinéa 1er et 2, n'a pas ou pas totalement été effectué, [8 le donneur d'ordre,]8 l'entrepreneur visé au § 7, alinéa 1er, ainsi que chaque sous-traitant intervenant sont solidairement responsables de celui-ci.
La responsabilité solidaire s'exerce d'abord dans le chef de l'entrepreneur qui a fait appel au sous-traitant qui n'a pas ou pas totalement payé les sommes exigées de lui en application du § 3, alinéas 1er et 2.
Elle s'exerce ensuite successivement, à l'égard des entrepreneurs intervenant à un stade précédent [8 et en dernier lieu à l'égard du donneur d'ordre]8, lorsque l'entrepreneur visé à l'alinéa précédent s'est abstenu d'acquitter les sommes qui lui sont réclamées, dans les trente jours [6 de l'envoi d'une mise en demeure recommandée]6.]5
§ 4. Le [9 donneur d'ordre]9 qui effectue le paiement de tout ou partie du prix des travaux visés au § 1er, à un entrepreneur qui, au moment du paiement, a des dettes sociales, est tenu, lors du paiement, de retenir et de verser 35 p.c. du montant dont il est redevable, non compris la taxe sur la valeur ajoutée, à l'Office national précité, selon les modalités déterminées par le Roi.
L'entrepreneur qui effectue le paiement de tout ou partie du prix des travaux visés au § 1er, à un sous-traitant qui, au moment du paiement, a des dettes sociales, est tenu, lors du paiement, de retenir et de verser 35 p.c. du montant dont il est redevable, non compris la taxe sur la valeur ajoutée, à l'Office national précité, selon les modalités déterminées par le Roi.
Le cas échéant, les retenues et versements visés au présent paragraphe sont limités au montant des dettes de l'entrepreneur ou sous-traitant au moment du paiement.
Lorsque la retenue et le versement visés au présent paragraphe ont été effectués correctement lors de chaque paiement de tout ou partie du prix des travaux à un entrepreneur ou un sous-traitant qui, au moment du paiement, a des dettes sociales, la responsabilité solidaire visée au § 3 n'est pas appliquée.
Lorsque la retenue et le versement visés au présent paragraphe n'ont pas été effectués correctement lors de chaque paiement de tout ou partie du prix des travaux à un entrepreneur ou un sous-traitant qui, au moment du paiement, a des dettes sociales, les montants éventuellement versés sont déduits, lors de l'application de la responsabilité solidaire visée au § 3, du montant pour lequel le [9 donneur d'ordre]9 ou l'entrepreneur est rendu responsable.
Lorsque le [9 donneur d'ordre]9 ou l'entrepreneur constate, à l'aide de la banque de données accessible au public, qui est créée par l'Office national de sécurité sociale et qui a force probante pour l'application des §§ 3 et 4, qu'il est dans l'obligation de faire des retenues sur les factures présentées par son cocontractant, et que le montant de la facture qui lui est présentée est supérieur ou égal à 7 143,00 euros, il invite son cocontractant à lui produire une attestation établissant le montant de sa dette en cotisations, majorations de cotisations, sanctions civiles, intérêts de retard et frais judiciaires. L'attestation en question tient compte de la dette à la date du jour à laquelle elle est établie. Le Roi détermine la durée de validité de ladite attestation. Si son cocontractant affirme que les dettes sont supérieures aux retenues à effectuer ou ne lui produit pas l'attestation en question dans le mois de la demande, le [9 donneur d'ordre]9 ou l'entrepreneur retient et verse à l'Office national précité 35 p.c. du montant de la facture.
Le Roi peut adapter le montant de 7 143 euros visé à l'alinéa précédent.
Lorsque l'entrepreneur est un employeur non établi en Belgique, qui n'a pas de dettes sociales en Belgique et dont tous les travailleurs sont en possession d'un certificat de détachement valable, les retenues, visées au présent paragraphe, ne s'appliquent pas au paiement qui lui est dû.
Le Roi détermine le contenu et les conditions et modalités d'envoi des renseignements que doivent fournir les personnes visées au présent paragraphe à l'Office national précité.
Le Roi fixe les modalités selon lesquelles l'Office national précité répartit les montants versés en application des alinéas 1er et 2, afin de payer à l'Office national ou à un Fonds de sécurité d'existence au sens de la loi du 7 janvier 1958 concernant les Fonds de sécurité d'existence, les cotisations, les majorations de cotisations, les sanctions civiles, les intérêts de retard et les frais judiciaires dus par le cocontractant à quelque stade que ce soit.
Le Roi détermine le délai dans lequel ce montant peut être imputé, ainsi que les modalités de remboursement ou d'affectation du solde éventuel.
Le Roi détermine le délai dans lequel le cocontractant récupère le montant versé dans la mesure où les versements dépasseraient le montant des dettes.
§ 5. [9 Le]9 [9 donneur d'ordre]9 qui n'a pas effectué le versement visé au § 4, alinéa 1er, est redevab
[... 101 more characters]
```

### social-security-act-1969-fr p-22bc64a23a8a803ded8ca268 (cited by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f)

```text
[9 L']9 entrepreneur qui n'a pas effectué le versement visé au § 4, alinéa 2, est redevable à l'Office national précité, outre le montant à verser, d'une majoration égale au montant à payer.
[13 Le donneur d'ordre visé au premier alinéa ou l'entrepreneur visé au deuxième alinéa peut faire part de ses moyens de défense dans les trente jours de la notification de la décision.
L'Office national de sécurité sociale peut, sur la base des éléments du dossier, accorder une réduction jusqu'à 20 pourcent du montant originel de la majoration appliquée.
L'Office national de sécurité sociale peut accorder une exonération totale de la majoration en cas de force majeure ou lorsque le donneur d'ordre et l'entrepreneur ou l'entrepreneur et le sous-traitant n'a pas de dettes sociales au moment de l'application de la majoration.
Le recours contre la décision de l'Office national de sécurité sociale doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.]13
§ 6. Les associés d'une société momentanée, d'une société interne ou d'une société de droit commun sont solidairement responsables entre eux pour le paiement des sommes dont la société momentanée, la société interne ou la société de droit commun est redevable en exécution de cet article.
§ 7. Avant de commencer les travaux, l'entrepreneur, à qui le [9 donneur d'ordre]9 a fait appel, doit communiquer, selon les modalités à fixer par le Roi, à l'Office national précité toutes les informations exactes nécessaires destinées à en évaluer la nature et l'importance ainsi qu'à en identifier le [9 donneur d'ordre]9 et, le cas échéant, les sous-traitants, à quelque stade que ce soit. Si au cours de l'exécution des travaux d'autres sous-traitants interviennent, cet entrepreneur doit, au préalable, en avertir l'Office national précité.
A cette fin, chaque sous-traitant, qui fait à son tour appel à un autre sous-traitant, doit préalablement en avertir, par écrit, l'entrepreneur et lui fournir les informations exactes necessaires destinées à l'Office national précité telles que définies par le Roi.
[1 L'entrepreneur informe l'Office national précité de la date de début et de fin des travaux. Le Roi définit ce que l'on entend par date de début et de fin des travaux.]1
De même, lorsque l'intervention d'un sous-traitant, qui avait été déclarée à l'Office national précité, est annulée, l'entrepreneur en informe l'Office national précité [1 ...]1.
[7 Pour l'application du présent paragraphe, est assimilé à l'entrepreneur :
a) tout entrepreneur qui est son propre [9 donneur d'ordre]9, c'est-à-dire qui effectue ou fait effectuer pour son propre compte des travaux visés au § 1er, 1°, a), afin d'aliéner ensuite en tout ou en partie ce bien immobilier;
b) tout entrepreneur [14 à l'exception de l'Etat, des établissements d'utilité public fédéraux, des Régions, des Communautés, des provinces, des communes, et des institutions publiques de sécurité sociale et d'autres personnes morales de droit public qui n'exercent aucune activité économique,]14 qui effectue pour son propre compte des travaux visés au § 1er, 1°, a) [14 , à l'exception des activités de nettoyage et/ou d'entretien au sens de l'article 1er, § 1er, alinéa 6, de l'arrêté royal du 9 février 1971 instituant certaines commissions paritaires et fixant leur dénomination et leur compétence, qui constituent aussi un travail immobilier au sens de l'article 19, § 2, 2°, troisième alinéa, du Code de la taxe sur la valeur ajoutée]14;
c) pour les travaux visés au § 1er, 1°, b), la personne qui doit faire une déclaration préalable en vue de protéger la sécurité et la santé des travailleurs en vertu de la loi précitée du 4 août 1996.]7
L'Office national précité met une copie électronique des déclarations reçues à la disposition du service compétent du Service public fédéral des Finances.
Ces déclarations sont mises à la disposition des services d'inspection visés à l'[2 article 16, 1°, du Code pénal social]2, qui le demandent.
§ 8. L'entrepreneur ou celui qui y est assimilé qui ne se conforme pas aux obligations du § 7, alinéa 1er, est redevable à l'Office national précité d'une somme équivalente à 5 p.c. du montant total des travaux, non compris la taxe sur la valeur ajoutée, qui n'ont pas été déclarés à l'Office national. La somme qui est réclamée à l'entrepreneur est diminuée à concurrence du montant qui a été payé effectivement à l'Office national par le sous-traitant en application de la disposition de l'alinéa suivant.
Le sous-traitant qui ne se conforme pas aux dispositions du § 7, alinéa 2, est redevable à l'Office national d'une somme égale à 5 p.c. du montant total des travaux, non compris la taxe sur la valeur ajoutée, qu'il a confiés à son ou à ses sous-traitants.
[1 ...]1
§ 9. [7 Le Roi peut limiter l'application des §§ 7 et 8 aux travaux dont le montant total dépasse une limite qu'Il détermine et pour lesquels il n'a pas été fait appel à un sous-traitant.
```

### social-security-act-1969-fr p-4e3441964cd608d79c95acdb (context by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f)

```text
De même le Roi peut limiter l'application des §§ 7 et 8 aux travaux dont le montant total dépasse une limite qu'Il détermine et pour lesquels il a été fait appel à un seul sous-traitant.
Les limitations visées aux alinéas 1er et 2 ne sont pas d'application pour les travaux visés au § 1er, 1°, b), qui doivent faire l'objet d'une déclaration préalable en vue de protéger la sécurité et la santé des travailleurs en vertu de la loi précitée du 4 août 1996.
Le Roi peut déterminer sous quelles conditions la somme due en vertu du § 8 peut être réduite ou l'exonération du paiement de la somme peut être accordée.]7 [9 Le recours contre la décision concernant la réduction ou l'exonération doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.]9
§ 10. Le présent article n'est pas applicable au [9 donneur d'ordre]9-personne physique qui fait exécuter des travaux visés au § 1er, à des fins strictement privées.
§ 11. Le présent article reste applicable en cas de faillite ou de tout autre concours de créanciers de même qu'en cas de cession, saisie-arrêt, nantissement, dation en paiement ou d'action directe visée à l'article 1798 du Code Civil [3 ...]3.
----------
(1)<L 2009-12-23/04, art. 67, 039; En vigueur : 01-04-2014, voir AR 2014-02-11/05, art. 18, L1>
(2)<L 2010-06-06/06, art. 51, 041; En vigueur : 01-07-2011>
(3)<L 2013-05-27/15, art. 47, 047; En vigueur : 01-08-2013>
(4)<L 2011-11-07/02, art. 19, 043; En vigueur : 01-09-2012>
(5)<L 2012-03-29/08, art. 61, 044; En vigueur : 16-04-2012>
(6)<L 2012-12-27/06, art. 38, 046; En vigueur : 10-01-2013>
(7)<L 2013-12-08/07, art. 2, 049; En vigueur : 01-01-2014>
(8)<L 2015-08-10/03, art. 18, 057; En vigueur : 28-08-2015>
(9)<L 2015-07-20/13, art. 7, 058; En vigueur : 01-09-2015; voir aussi L 2015-07-20/13, art. 9>
(10)<L 2016-12-01/22, art. 3, 065; En vigueur : 01-01-2017>
(11)<L 2018-12-21/49, art. 45, 072; En vigueur : 01-04-2019>
(12)<L 2019-04-13/09, art. 125, 075; En vigueur : 01-01-2020>
(13)<L 2022-02-28/04, art. 20, 081; En vigueur : 12-11-2020>
(14)<L 2024-05-15/19, art. 205, 092; En vigueur : 01-04-2022>
```

### social-security-act-1969 p-1cb965b4c927929995ec5798 (context by lk-849308a8-bcb7-4cf5-9b42-b6c20678e89f, lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a, lk-c222a952-5f98-4c11-8c0d-0926ac62074e, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9, lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94, lk-d759add6-e4a3-47ae-84c4-dc734262c09b, lk-e95ab155-b5e1-4728-994b-9bc65f1a8c12)

```text
Art. 30bis TOEKOMSTIG RECHT.
<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
```

### social-security-act-1969 p-e04a28d4744696db1918b25f (cited by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen na de verzending van een aangetekende ingebrekestelling te vereffenen.
§ 4. Voor de toepassing van paragraaf 2, zevende lid, wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die:
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2.500 euro verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten.
§ 5. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1, 1°, vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 procent van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 2 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 2 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer, met behulp van de bij artikel 184 van deze wet bedoelde gegevensbank, vaststelt dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7.143 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 procent van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7.143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en nadere regels inzake de toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan de voornoemde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de nadere regels van de terugbetaling of de aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 6. De opdrachtgever en de aannemer die de in § 5, eerste of tweede lid, bedoelde storting niet verricht hebben, zijn, benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
In geval van toepassing van de hoofdelijke aansprakelijkheid bedoeld in paragraaf 2, mogen de gevorderde bedragen in het kader van deze hoofdelijke aansprakelijkheid en de bijslagen niet hoger zijn dan het bedrag van de schuld van de medecontractant voor dewelke de hoofdelijke aansprakelijkheid werd ingeroepen.
De opdrachtgever of de aannemer, bedoeld in het eerste lid, kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
```

### social-security-act-1969 p-36d2ffb1818387d6e6aa7cac (cited by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.
§ 7. De vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke maatschap, de stille maatschap of de maatschap verschuldigd zijn.
§ 8. Alvorens de activiteiten, bedoeld in § 1, 1°, aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, door middel van een registratiesysteem dat beschikbaar is op de portaalsite van de sociale zekerheid, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen. Deze gegevens worden opgenomen in een databank.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
De aannemer stelt voornoemde Rijksdienst in kennis van de datum van begin en einde van de werken. De Koning bepaalt wat wordt verstaan onder datum van begin en einde van de werken.
Evenzo, wanneer de tussenkomst van een onderaannemer, die werd aangemeld bij voornoemde Rijksdienst, wordt geannuleerd, informeert de aannemer de Rijksdienst hiervan.
De Rijksdienst voor Sociale Zekerheid is de verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening 2016/679 van het Europees Parlement en de Raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) met betrekking tot de verwerking van de in lid 6 en 7 van dit artikel genoemde gegevens voor de in lid 8 van dit artikel genoemde doeleinden.
De gegevens met betrekking tot de opdrachtgever zijn
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres;
De gegevens met betrekking tot de arbeidsplaats zijn:
- het adres van de plaats van waaruit de verhuisactiviteiten worden uitgevoerd of diens GPS-coördinaten;
- het adres van de plaats waarnaar wordt verhuisd of de opslagplaats, bij gebrek daarvan diens GPS-coördinaten;
De gegevens met betrekking tot de onderaannemer zijn:
- wanneer het gaat om een in de Kruispuntbank van ondernemingen geregistreerde entiteit, zijn KBO-nummer;
- wanneer het gaat om een buitenlandse onderneming die is gevestigd in een lidstaat van de Europese Unie, het identificatienummer van het land van origine of, bij gebrek daaraan, de naam van de onderneming, zijn rechtsvorm en zijn adres;
- wanneer het gaat om een particulier, natuurlijk persoon, één van de identificatienummers bedoeld in artikel 8, § 1, van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid of, bij gebrek daaraan, naam, voornaam en adres.
De registratie van gegevens bedoeld in deze paragraaf heeft tot doel de veiligheid van de natuurlijke personen te verbeteren, zwartwerk en sociale fraude te bestrijden en de correcte toepassing van de hoofdelijke aansprakelijkheid en de inhouding op facturen bedoeld in de paragrafen 2 tot 6 van dit artikel, evenals de aanwezigheidsregistratie.
```

### social-security-act-1969 p-68efc980ccdd8f47e947b07b (cited by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Voor de doeleinden bedoeld in het achtste lid, worden de in deze paragraaf bedoelde persoonsgegevens niet langer bewaard dan noodzakelijk, met een maximale bewaartermijn die één jaar na de verjaring van alle vorderingen die tot de bevoegdheid van de verwerkingsverantwoordelijken behoren en, in voorkomend geval, de integrale betaling van alle hiermee verbonden bedragen niet mag overschrijden.
Onverminderd de toepassing van artikel 14 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, mogen de sociale inspecteurs en de instellingen van sociale zekerheid, op voorwaarde van een voorafgaande beraadslaging vanwege de kamer sociale zekerheid en gezondheid van het informatieveiligheidscomité, bedoeld in artikel 41 van voormelde wet, de gegevens die opgenomen zijn in het registratiesysteem raadplegen, onderling uitwisselen en gebruiken in het kader van de uitoefening van de hun krachtens de wet toegewezen opdrachten.
De sociale inspecteurs mogen, op eigen initiatief of op verzoek, de in het vorige lid bedoelde gegevens meedelen aan buitenlandse inspectiediensten.
De Koning bepaalt, na advies van de Gegevensbeschermingsautoriteit en bij een besluit vastgesteld na overleg in de Ministerraad, de voorwaarden en de nadere regels waaronder de eigen gegevens in de gegevensbank kunnen geraadpleegd en rechtgezet worden door elke natuurlijke persoon;
De Koning kan, na het advies van de Gegevensbeschermingsautoriteit, bepalen op welke wijze en onder welke voorwaarden de Rijksdienst voor Sociale Zekerheid verplicht is om zijn informatieplicht overeenkomstig Hoofdstuk 2 van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens na te leven zodat elke persoon wordt ingelicht wanneer gegevens die op hem betrekking hebben, worden opgeslagen of wanneer het voornemen bestaat deze gegevens aan derden door te geven. In de verstrekte mededeling moet de identiteit van de voor de verwerking van de gegevens verantwoordelijke instantie worden gepreciseerd, alsook het type verwerkte gegevens en de redenen voor zulke verrichtingen.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in artikel 16, 1°, van het Sociaal Strafwetboek, die erom vragen.
§ 9. De aannemer die zich niet schikt naar de verplichtingen van § 8, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het tweede lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 8, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 procent van het totaalbedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
§ 10. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken uitsluitend voor privédoeleinden laat uitvoeren.
§ 11. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of de in artikel 1.798 van het Burgerlijk Wetboek bedoelde rechtstreekse vordering.]1
----------
(1)<W 2024-05-15/19, art. 201, 092; Inwerkingtreding : 01-01-2027>
Afdeling 3. - Toezicht.
```

### social-security-act-1969 p-839872c9a78640c0106eee38 (context by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Art. 31.[1 De inbreuken op de bepalingen van deze wet en van de uitvoeringsbesluiten ervan worden opgespoord, vastgesteld en bestraft overeenkomstig het Sociaal Strafwetboek.
De sociaal inspecteurs beschikken over de in de artikelen 23 tot 39 van het Sociaal Strafwetboek bedoelde bevoegdheden wanneer zij, ambtshalve of op verzoek, optreden in het kader van hun opdracht tot informatie, bemiddeling en toezicht inzake de naleving van de bepalingen van deze wet en de uitvoeringsbesluiten ervan.]1
----------
(1)<W 2010-06-06/06, art. 52, 041; Inwerkingtreding : 01-07-2011>
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-4fb78a9c7236cf39b788a9b8 (cited by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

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
Numac : 2024202958
2 uitvoeringbesluiten
7 januari 2025. - Koninklijk besluit tot bepaling van de datum van inwerkingtreding van de afdelingen 2, 3 en 4, van hoofdstuk 11 en artikel 178 van de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Gepubliceerd op : 13 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg - Sociale Zekerheid - Economie, KMO, Middenstand en Energie
13 januari 2025
2024206073
```

### social-penal-code-act-2024-05-15-implementing-decrees-list p-cd4095fd792ea9057a7199fe (cited by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
27 november 2024. - Koninklijk besluit tot bepaling van de samenstelling en de werking van het wetenschappelijk Comité van de Sociale Inlichtingen- en Opsporingsdienst
Gepubliceerd op : 31 januari 2025
Bron : Werkgelegenheid, Arbeid en Sociaal Overleg
31 januari 2025
2024205691
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### social-security-act-1969-fr p-7677ad5d50d6f6ce928fb75b (context by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51)

```text
L'Office national de sécurité sociale peut accorder une exonération totale des majorations en cas de force majeure ou lorsque le donneur d'ordre et l'entrepreneur ou l'entrepreneur et le sous-traitant n'a pas de dettes sociales au moment de l'application de la majoration.
Le recours contre la décision de l'Office national de sécurité sociale doit, à peine de déchéance, être introduit dans les trois mois de la notification de la décision.
§ 7. Les associés d'une société simple momentanée, d'une société interne ou d'une société simple sont solidairement responsables entre eux pour le paiement des sommes dont la société momentanée, la société interne ou la société simple est redevable en exécution de cet article.
§ 8. Pour les activités visées au § 1er, 1°, l'entrepreneur à qui le donneur d'ordre a fait appel doit, avant de commencer les activités, communiquer, à l'Office national précité, à l'aide de l'application disponible sur le site portail de la sécurité sociale toutes les informations exactes nécessaires destinées à en évaluer la nature et l'importance ainsi qu'à en identifier le donneur d'ordre et, le cas échéant, les sous-traitants, à quelque stade que ce soit. Si, au cours de l'exécution des activités, d'autres sous-traitants interviennent, cet entrepreneur doit en avertir l'Office national précité au préalable. Les données en question sont enregistrées dans une base de données.
A cette fin, chaque sous-traitant, qui fait à son tour appel à un autre sous-traitant, doit préalablement en avertir, par écrit, l'entrepreneur et lui fournir les informations exactes nécessaires destinées à l'Office national précité, telles que définies par le Roi.
L'entrepreneur informe l'Office national précité de la date de début et de fin des travaux. Le Roi définit ce que l'on entend par date de début et de fin des travaux.
De même, lorsque l'intervention d'un sous-traitant, qui avait été déclarée à l'Office national précité, est annulée, l'entrepreneur en informe l'Office national précité.
L'Office national de sécurité sociale est le responsable du traitement visé à l'article 4, 7), du règlement 2016/679 du Parlement européen et du Conseil du 27 avril 2016 relatif à la protection des personnes physiques à l'égard du traitement des données à caractère personnel et à la libre circulation de ces données et abrogeant la directive 95/46/CE (règlement général sur la protection des données) s'agissant du traitement des données identifiées aux alinéas 6 et 7 du présent article pour les finalités identifiées à l'alinéa 8 du présent article.
Les données relatives au donneur d'ordre sont:
- lorsqu'il s'agit d'une entité enregistrée auprès de la Banque-Carrefour des Entreprises, son numéro BCE;
- lorsqu'il s'agit d'une entreprise étrangère établie dans un pays-membre de l'Union européenne le numéro d'identification du pays d'origine ou, à défaut, le nom de l'entreprise, sa forme juridique et son adresse;
- lorsqu'il s'agit d'un particulier, personne physique, un des numéros d'identification visés à l'article 8, § 1er, de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-carrefour de la sécurité sociale ou, à défaut, les nom, prénoms et adresse;
Les données relatives au lieu de travail sont:
- l'adresse du lieu de déménagement ou ses coordonnées GPS;
- l'adresse d'emménagement ou d'entreposage, à défaut ses coordonnées GPS.
Les données relatives aux sous-traitants sont:
- lorsqu'il s'agit d'une entité enregistrée auprès de la Banque-Carrefour des Entreprises, son numéro BCE;
- lorsqu'il s'agit d'une entreprise étrangère établie dans un pays-membre de l'Union européenne le numéro d'identification du pays d'origine ou, à défaut, le nom de l'entreprise, sa forme juridique et son adresse;
- lorsqu'il s'agit d'un particulier, personne physique, un des numéros d'identification visés à l'article 8, § 1er, de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-carrefour de la sécurité sociale ou, à défaut, les nom, prénoms et adresse de celui-ci.
L'enregistrement des données visées au présent paragraphe, a pour finalité d'améliorer la sécurité des personnes physiques, de lutter contre le recours au travail non déclaré et la fraude sociale et de permettre l'application correcte de la responsabilité solidaire et des retenues sur factures visées aux paragraphes 2 à 6 du présent article ainsi que de l'enregistrement des présences.
```

### social-security-act-1969-fr p-ed06699d7ae481a01cdfcdba (cited by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51)

```text
Au regard des finalités visées à l'alinéa 8, les données à caractère personnel, visées au présent paragraphe, ne sont pas conservées plus longtemps que nécessaire, avec une durée maximale de conservation ne pouvant excéder un an après la prescription de toutes les actions qui relèvent de la compétence du responsable du traitement et, le cas échéant, le paiement intégral de tous les montants y liés.
Sans préjudice de l'application de l'article 14 de la loi du 15 janvier 1990 relative à l'institution et à l'organisation d'une Banque-Carrefour de la Sécurité sociale, les inspecteurs sociaux et les institutions de sécurité sociale peuvent, moyennant une délibération préalable de la chambre sécurité sociale et santé du comité de sécurité de l'information, visée à l'article 41 de la loi précitée, consulter les données reprises dans le système d'enregistrement, les échanger entre eux et les utiliser dans le cadre de l'exercice de leurs missions attribuées en vertu de la loi.
Les inspecteurs sociaux peuvent, de leur propre initiative ou sur demande, communiquer les données visées à l'alinéa précédent à des services d'inspection étrangers.
Le Roi détermine, après avis de l'Autorité de protection des données et par arrêté délibéré en Conseil des ministres, les conditions et les modalités selon lesquelles les données propres de chaque personne physique peuvent être consultées et rectifiées dans la base de données par lui-même/celui-ci.
Le Roi peut, après l'avis de l'Autorité de protection des données, déterminer de quelle manière et à quelles conditions l'Office national de la sécurité sociale doit respecter ses obligations d'information conformément au Chapitre 2 de la loi du 30 juillet 2018 relative à la protection des personnes physiques à l'égard des traitements de données à caractère personnel afin que toutes les personnes soient informées lorsque des données les concernant, sont enregistrées ou qu'il est envisagé de les transmettre à des tiers. Les informations fournies précisent l'identité de l'autorité responsable du traitement des données, le type de données traitées et les motifs d'une telle action.
Ces déclarations sont mises à la disposition des services d'inspection visés à l'article 16, 1°, du Code pénal social, qui le demandent.
§ 9. L'entrepreneur qui ne se conforme pas aux obligations du § 8, alinéa 1er, est redevable à l'Office national précité d'une somme équivalente à 5 pourcent du montant total des activités, non compris la taxe sur la valeur ajoutée, qui n'ont pas été déclarées à l'Office national. La somme qui est réclamée à l'entrepreneur est diminuée à concurrence du montant qui a été payé effectivement à l'Office national par le sous-traitant en application de la disposition de l'alinéa 2.
Le sous-traitant qui ne se conforme pas aux dispositions du § 8, alinéa 2, est redevable à l'Office national d'une somme égale à 5 pourcent du montant total des activités, non compris la taxe sur la valeur ajoutée, qu'il a confiés à son ou à ses sous-traitant(s).
§ 10. Le présent article n'est pas applicable au donneur d'ordre-personne physique qui fait exécuter des travaux visés au § 1er, à des fins strictement privées.
§ 11. Le présent article reste applicable en cas de faillite ou de tout autre concours de créanciers de même qu'en cas de cession, saisie-arrêt, nantissement, dation en paiement ou d'action directe visée à l'article 1.798 du Code Civil.]1
----------
(1)<L 2024-05-15/19, art. 201, 092; En vigueur : 01-01-2027>
Section 3. - Surveillance.
```

### social-security-act-1969-fr p-bfb1029941142701b8ffea48 (context by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51)

```text
Art. 31.[1 Les infractions aux dispositions de la présente loi et de ses arrêtés d'exécution sont recherchées, constatées et sanctionnées conformément au Code pénal social.
Les inspecteurs sociaux disposent des pouvoirs visés aux articles 23 à 39 du Code pénal social lorsqu'ils agissent d'initiative ou sur demande dans le cadre de leur mission d'information, de conseil et de surveillance relative au respect des dispositions de la présente loi et de ses arrêtés d'exécution.]1
----------
(1)<L 2010-06-06/06, art. 52, 041; En vigueur : 01-07-2011>
```

### subcontracting-act-2024-05-15 p-2c5f937d295b9ef02b8dfd34 (context by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Art. 203. In artikel 30bis van voornoemde wet van 27 juni 1969 wordt een paragraaf 7/1 ingevoegd, luidende:
" § 7/1. De verwerking van gegevens, bedoeld in § 7, waarvoor de Rijksdienst voor sociale zekerheid de verantwoordelijke is, heeft als voorwerp de identificatiegegevens van de opdrachtgevers, aannemers en onderaannemers, de aard van de uitgevoerde werken evenals de gegevens van de plaats waar deze werken worden uitgevoerd.
De gegevens moeten worden verzameld en verwerkt voor de verschillende doeleinden die in dit artikel worden beschreven.
Zij worden gedurende ten hoogste drie jaar bewaard, hetzij na voltooiing van de werkzaamheden, hetzij na beëindiging van de gerechtelijke procedure die is ingeleid wegens niet-nakoming van de diverse verplichtingen van dit artikel, hetzij na invordering van de verschuldigde bedragen uit hoofde van paragraaf 8.".
```

### subcontracting-act-2024-05-15 p-2d116f1cb6561a70e0193a9f (cited by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Art. 204. Hoofdstuk 12 treedt in werking op een datum bepaald door de koning door middel van een besluit overlegd in ministerraad en ten laatste op 1 januari 2027.
HOOFDSTUK 13. - Wijziging van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders
```

### subcontracting-act-2024-05-15 p-10b21b47cc5244507bb995d3 (context by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51, lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Art. 205. In artikel 30bis, § 7, vijfde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, vervangen bij de wet van 27 april 2007 en gewijzigd bij de wetten van 23 december 2009, 8 december 2013 en 20 juli 2015, worden de volgende wijzigingen aangebracht:
1° in de bepaling onder b) worden de woorden ", met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen," ingevoegd tussen de woorden "iedere aannemer" en de woorden "die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert";
2° de bepaling onder b) wordt aangevuld met de woorden ", met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.".
```

### rsz-withholding-overview p-df7f2d54dac646ea892253a8 (context by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-withholding-overview p-d1e19cd9b3e9dc0a6018bc3e (cited by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51)

```text
Verplichting tot inhouding op factuur voor sociale en fiscale schulden
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden.
Bijwerking van de databank 30bis/ter
De bijwerking en de publicatie van het statuut van de verplichting tot inhouding op facturen voor sociale en fiscale schulden voor de maand december 2026 zullen plaatsvinden op 1 januari 2027.
Wij raden u aan om goed op de vervaldata van de aan de Rijksdienst voor Sociale Zekerheid verschuldigde bedragen te letten, gezien de sluitingsperiodes van overheidsinstanties en bankinstellingen.
```

### rsz-withholding-overview p-82748d2754e0597e53edb95b (context by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51)

```text
Het principe van de verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de hieronder beschreven activiteiten (laten) uitvoeren, moeten nagaan of hun (onder)aannemers fiscale schulden (bij de FOD Financiën) of sociale schulden (bij de RSZ, het PDOK/FBZB, en/of het RSVZ) hebben.
Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening van de FOD Financiën in het geval van fiscale schulden, of op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ in het geval van sociale schulden.
De verplichting tot inhouding op factuur is niet van toepassing op natuurlijke personen die uitsluitend voor privédoeleinden werken laten uitvoeren.
Wij beschouwen als opdrachtgever eenieder die opdracht geeft om tegen een prijs werkzaamheden uit te voeren of te laten uitvoeren.
Wij beschouwen als aannemer eenieder die zich ertoe verbindt om tegen een prijs werken uit te voeren of te laten uitvoeren voor een opdrachtgever, en elke onderaannemer ten opzichte van de daaropvolgende onderaannemer.
```

### rsz-ciao-employer-page p-939b2b9a6f9b9447edfb94ff (context by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51)

```text
Ondersteuning
Eerste keer hier Zich registreren Mandaten TechLib FAQ’s Kalender Administratieve instructies Technische hulp
Contact
Zoeken
Over de Sociale zekerheid
Onderneming
Burger Ambtenaren en andere professionals International Nieuw venster
Nederlands
Français Deutsch
```

### rsz-ciao-employer-page p-adde38ff67dfbc2ddda3fed0 (cited by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51)

```text
Check in and out at work
Info
23/10/2026 Tijdelijke opschorting van bepaalde verplichtingen voor verhuisactiviteiten
De uitvoering van bepaalde wettelijke verplichtingen die van toepassing zijn op verhuisactiviteiten, zoals zijn vastgelegd in de wet van 15 mei 2024 houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen, worden tijdelijk opgeschort.
Deze opschorting heeft betrekking op de verplichtingen inzake:
De ketenaangifte;
De aanwezigheidsregistratie;
De inhoudingsplicht op facturen voor sociale schulden, alsook de hoofdelijke aansprakelijkheid voor sociale schulden .
30/07/2026 Check in and out at work voor werken in onroerende staat vanaf 1 april 2027
De verplichte aanwezigheidsregistratie IN en OUT wordt uitgebreid naar werken in onroerende staat (met uitzondering van schoonmaakactiviteiten) en de levering van stortklaar beton. Dit geldt voor plaatsen waar werken worden uitgevoerd waarvan het totale bedrag exclusief btw gelijk is aan of hoger is dan 500.000 euro (Programmawet van 30 mei 2026, titel 6, hoofdstuk 1, art. 124 tot 131).
Om een volledig functionele toepassing te garanderen en u de tijd te geven om u voldoende voor te bereiden, zal de registratieverplichting pas in werking treden op 1 april 2027.
Check in and out at work is de onlinedienst voor het registreren van aanwezigheden op het werk in geselecteerde sectoren.
```

### rsz-ciao-employer-page p-c43acfdf6305fef06f305ec1 (context by lk-8955aeb9-c1b4-40d3-befc-95f443ff1f51)

```text
inhoud
Wat houdt de registratie in Check in and out at work precies in?
Aanwezigheidsregistratie voor werken in onroerende staat, met uitzondering van schoonmaakactiviteiten
Aanwezigheidsregistratie voor schoonmaakactiviteiten
```

### social-security-act-1969 p-be8ae4754fdba27d0e122e9f (context by lk-8fe7085e-fc02-442e-a434-30c69ddb54ab)

```text
Art. 30quater. <W 1990-12-29/30, art. 14, 006; Inwerkingtreding : onbepaald > § 1. Onverminderd de verplichtingen die door deze wet worden opgelegd aan elke werkgever, is de persoon die, met het oog op het ontsnappen aan de sociale zekerheidswetgeving voor werknemers, in de hoedanigheid van werkend vennoot van een coöperatieve vennootschap ten onrechte is toegetreden tot het sociaal statuut der zelfstandigen ingericht door het koninklijk besluit nr. 38 van 27 juli 1967, hoofdelijk aansprakelijk voor de betaling van het werknemersaandeel in de sociale-zekerheidsbijdragen, verhoogd met de bijdrageopslagen en de intresten die betrekking hebben op de door hem uitgeoefende activiteiten vanaf de toetreding tot het voormeld sociaal statuut voor zelfstandigen.
§ 2. De Koning kan bepaalde categorieën van personen uitsluiten uit het toepassingsgebied van § 1.
§ 3. De Koning bepaalt de datum van inwerkingtreding van deze bepaling.
```

### social-security-act-1969 p-a941928d88c9945597e0278a (cited by lk-8fe7085e-fc02-442e-a434-30c69ddb54ab, lk-d044b157-f963-4566-9f66-8510587dee8e)

```text
Art. 30quinquies TOEKOMSTIG RECHT.
[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder:
1° activiteiten: de activiteiten bepaald in artikel 4/2, eerste, tweede en derde lid, van het koninklijk besluit van 22 januari 2010 tot oprichting van de paritaire subcomités voor het vervoer en de logistiek en tot vaststelling van hun benaming en bevoegdheid evenals de activiteiten die in het kader van voornoemde activiteiten worden uitgevoerd met hef- of hijsmiddelen of goederenbehandeling van allerlei aard.
2° opdrachtgever: eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer:
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever verhuisactiviteiten uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer: eenieder, met inbegrip van de particulier, die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen.
§ 2. De opdrachtgever die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1, 1°, vermelde activiteiten een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 5.160 tot en met 5.165 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de activiteiten toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § § 2 en 3, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in artikel 184 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van § 2, eerste en tweede lid, en § 3, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in artikel 12 van deze wet, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, de sommen die verschuldigd kunnen zijn aan de Rijksdienst voor sociale zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor sociale zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor sociale zekerheid. De Koning stelt hiervan een lijst op. Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor sociale zekerheid.
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke maatschap, een stille maatschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
§ 3. Wanneer de betaling van de sommen die van een onderaannemer worden gevorderd bij toepassing van de hoofdelijke aansprakelijkheid bedoeld in § 2, eerste en tweede lid, niet of niet volledig werd verricht, zullen de opdrachtgever, de aannemer bedoeld in § 8, alsook iedere tussenkomende onderaannemer hiervoor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 2, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
```

### social-security-act-1969 p-f4131786eca0c3495969a230 (context by lk-9631fe56-5fad-4ded-a28e-4db3142ba139, lk-d87ed2f0-2e5b-4efd-bb66-1956748e7a98)

```text
Art. 11. De Rijksdienst voor maatschappelijke zekerheid kan dadingen en compromissen sluiten.
```

### social-security-act-1969 p-62f5b1b07e136da829f175aa (cited by lk-9631fe56-5fad-4ded-a28e-4db3142ba139, lk-d87ed2f0-2e5b-4efd-bb66-1956748e7a98)

```text
Art. 12.[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-c17d9b1881032ca4403351b9 (context by lk-9631fe56-5fad-4ded-a28e-4db3142ba139, lk-d87ed2f0-2e5b-4efd-bb66-1956748e7a98)

```text
Art. 12 TOEKOMSTIG RECHT.
[1 § 1. Aan al wie het bij brief vraagt en een wettig belang doet gelden, deelt de Rijksdienst voor Sociale Zekerheid binnen de maand het bedrag mede van zijn schuldvordering ten laste van een met name aangeduide werkgever. De Koning bepaalt wat wordt begrepen onder sociale schulden in functie van de wettelijke basis die wordt ingeroepen om dergelijke mededeling te bekomen of in functie van het rechtmatig belang.
§ 2. Voor de gevallen waarin een opdrachtgever of een aannemer in aanmerking komt om hoofdelijk aansprakelijk te worden gesteld op basis van een bepaling van deze wet of haar uitvoeringsbesluiten, stelt de voornoemde Rijksdienst gegevensbanken [3 , waarvan hij de verwerkingsverantwoordelijke is,]3 ter beschikking van de opdrachtgever of de aannemer, die hem toelaat om na te gaan of hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen. Voor elk type van hoofdelijke aansprakelijkheid kan de Koning een bedrag bepalen vanaf hetwelk de factuur die hem wordt overgelegd, moet vergezeld zijn van een attest dat het bedrag vaststelt van zijn schuld zoals door de Koning bepaald teneinde de toepasselijke inhouding te beperken tot dit bedrag. Het attest houdt rekening met de schuld op de dag waarop het is aangemaakt. De Koning bepaalt de geldigheidsduur van het attest.
§ 3. Voor de toepassing van paragraaf 2 verstaat men onder sociale schulden, het geheel van de sommen die verschuldigd zijn door een werkgever aan de Rijksdienst voor Sociale Zekerheid. De Koning stelt hiervan de lijst op. Deze lijst kan verschillen naargelang de specifieke kenmerken die op elk type hoofdelijke aansprakelijkheid van toepassing zijn of in functie van het type van de mededeling.
Naast de gevallen bepaald door de Koning, rekening houdend met de specifieke wettelijke basissen of het specifieke rechtmatig belang, worden de schulden waarvoor de schuldenaar bij de Rijksdienst voor Sociale Zekerheid of bij een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid een afbetalingsplan heeft verkregen zonder gerechtelijke procedure [2 noch dwangbevel,]2 of bij gerechtelijke beslissing die in kracht van gewijsde is getreden, en het bewijs levert dat de opgelegde termijnen strikt worden nageleefd, niet in aanmerking genomen om te bepalen of er al dan niet schulden bestaan.
De gegevensbanken hebben bewijskracht voor de toepassing van die wetten waarvan de Koning een lijst opstelt. In specifieke gevallen kunnen ze doorverwijzen naar de voornoemde Rijksdienst die een papieren attest aflevert.]1
[3 § 4. De gegevensbanken bedoeld in paragraaf 2 kunnen enkel geraadpleegd worden door de rechtspersonen of natuurlijke personen die hoofdelijk aansprakelijk kunnen worden gesteld in de zin van de bepalingen van deze wet. Deze raadpleging heeft tot doel de voormelde natuurlijke of rechtspersonen op de hoogte te brengen, enerzijds, van het feit dat de onderneming vermeld in de gegevensbank, waarmee zij een aannemingsovereenkomst hebben afgesloten of overwegen af te sluiten met het oog op het uitvoeren van werkzaamheden, niet voldoet aan de in België toepasselijke voorwaarden inzake betaling van sociale zekerheidsbijdragen, en anderzijds van het risico voor diezelfde rechtspersonen of natuurlijke personen om als gevolg van die vermelding hoofdelijk aansprakelijk te worden gesteld in de zin van de bepalingen van deze wet.
De Koning kan specifieke voorwaarden voorzien voor het raadplegen van deze gegevensbanken.
Elke onderneming die de gegevensbanken raadpleegt, is verantwoordelijk voor de verwerking die zij uitvoert telkens wanneer zij de gegevensbanken raadpleegt. Zij moet deze raadpleging, die een andere onderneming betreft, kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming en voor de in eerste lid genoemde doeleinden.
Het gebruik van deze gegevensbanken is onderworpen aan de naleving van het beleid inzake het gebruik van de gegevensbanken.
Voor bewijsdoeleinden krijgt de onderneming die de gegevensbanken raadpleegt een login toegewezen. Haar verbindingsgegevens worden opgeslagen in de gegevensbanken en daar bewaard voor een periode van vijf jaar vanaf de datum van invoer.
In afwijking van het eerste lid, kunnen de databanken niet geraadpleegd worden door de natuurlijke persoon die werkzaamheden uitsluitend voor privédoeleinden doet uitvoeren of overweegt te doen uitvoeren.]3
----------
(1)<W 2012-03-29/08, art. 59, 044; Inwerkingtreding : 01-07-2012>
(2)<W 2016-12-01/22, art. 2, 065; Inwerkingtreding : 01-01-2017>
(3)<W 2024-05-15/19, art. 202, 092; Inwerkingtreding : 01-01-2027>
```

### royal-decree-2007-12-27 p-247e9e1eca6f3df6fc129252 (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a)

```text
§ 2. Onder einddatum van de werken wordt verstaan : de datum waarop de aanwezigheid van de aannemer en
de eventuele onderaannemers op de werf niet langer gerechtvaardigd is, omdat de bestelde werken zijn
beëindigd, het materiaal en de werknemers van de betrokken aannemer(s) zich niet langer gerechtvaardigd op
de werf bevinden en de werf is opgekuist.
Onder begindatum van de werken van een onderaannemer wordt verstaan : de datum waarop de
onderaannemer voor het eerst fysiek aanwezig is op de werf om met de uitvoering van het contract met de
aannemer een aanvang te nemen.
Onder einddatum van de werken van een onderaannemer wordt verstaan : de datum waarop de aanwezigheid
van de bedoelde onderaannemer op de werf niet langer gerechtvaardigd is omdat de bestelde werken zijn
beëindigd omdat de bestelde werken zijn beëindigd, het materiaal en de werknemers van de betrokken
aannemer(s) zich niet langer gerechtvaardigd op de werf bevinden en de werf is opgekuist.
----------
(1)<KB 2013-10-22/01, art. 3, 006; Inwerkingtreding : 01-11-2013>
(2)<KB 2013-12-21/07, art. 2, 007; Inwerkingtreding : 01-01-2014>
```

### royal-decree-2007-12-27 p-2846003fe10ab52a8ea7e457 (cited by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a)

```text
Art. 31.Voormeld artikel 30bis, § 7, is niet van toepassing op de aannemers die geen beroep doen op een
onderaannemer, voor de werken waarvoor het totaal bedrag, exclusief de belasting over de toegevoegde
waarde, die aan hen zijn toevertrouwd, [1 lager is dan 30.000,00 EUR]1. [1 Artikel 30bis, § 7 is ook niet van
toepassing op aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde
werkzaamheden waarvan het totale bedrag zonder belasting op de toegevoegde waarde lager is dan 5.000,00
EUR.]1
----------
(1)<KB 2013-12-21/07, art. 3, 007; Inwerkingtreding : 01-01-2014>
Pagina 7 van 9 Copyright Belgisch S taatsblad 18-02-2026
HOOFDSTUK VI. - Overgangsbepalingen.
```

### royal-decree-2007-12-27 p-51f7cd8e1176127c7ea6cd78 (context by lk-9f3491da-311e-4b14-8f67-4bf316ce87b3, lk-ad4c56da-5959-454d-9734-5628d781e87a)

```text
Art. 32. In afwijking van artikel 3, § 1, en § 2, tweede lid, moeten de aannemers de aanvragen tot registratie
rechtstreeks bij de bevoegde registratiecommissie of bij de centrale registratiecommissie indienen tot en met de
laatste dag van het trimester binnen hetwelk het in die bepaling vermelde centraal informaticaplatform
operationeel is geworden.
```

### rsz-withholding-overview p-d8c3fa188694fac07a8deabd (context by lk-c222a952-5f98-4c11-8c0d-0926ac62074e)

```text
Sancties
```

### rsz-withholding-overview p-4510cd41d374c3d56a5f88c7 (cited by lk-c222a952-5f98-4c11-8c0d-0926ac62074e)

```text
Sociaal luik
Administratieve boete
Onverminderd de toepassing van de sancties voorzien in artikel 35 alinea 1 , 3°, is de opdrachtgever of de aannemer die de storting van de inhouding niet verricht heeft, aan de RSZ, naast het bedrag van de te storten inhouding, een opslag verschuldigd die gelijk is aan de te betalen som.
De RSZ kan een volledige vrijstelling toestaan van de opslag die bij de inhouding gevoegd wordt wanneer de betrokken medecontractant geen socialezekerheidsbijdragen verschuldigd is.
Een vrijstelling van 50% van deze bijslag kan toegestaan worden indien het niet betalen van de inhouding te wijten is aan uitzonderlijke omstandigheden.
In het kader van het sociaal statuut der zelfstandigen kan, bij het niet naleven van de inhoudingsplicht, een administratieve boete worden opgelegd aan de opdrachtgever of de (onder)aannemer die de inhouding op factuur niet heeft toegepast. Deze boete kan ervoor zorgen dat men op de website www.checkinhoudingsplicht.be Nieuw venster wordt weergegeven als zijnde onderworpen aan de inhoudingsplicht.
Hoofdelijke aansprakelijkheid
De opdrachtgever die voor de bedoelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de bedoelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of van de aannemer is echter beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief btw. Deze is bovendien beperkt tot 65 % van de totale prijs van de werken exclusief btw wanneer de hoofdelijke aansprakelijkheid bedoeld in artikel 402, § 4 van het Wetboek van de inkomstenbelastingen 1992 toegepast is in hoofde van dezelfde opdrachtgever of aannemer.
```

### rsz-withholding-overview p-69258e4b53712e762acc1313 (context by lk-c222a952-5f98-4c11-8c0d-0926ac62074e)

```text
Fiscaal luik
administratieve boete gelijk aan het dubbele van het bedrag dat had moeten worden ingehouden en doorgestort;
hoofdelijke aansprakelijkheid voor de betaling van de fiscale en niet-fiscale schulden van hun medecontractant.
Voor meer informatie: MyMinfin Nieuw venster (pagina 'Interactieve diensten').
```

### rsz-withholding-faq-invoice p-7e97c5d518e9031e741e504a (context by lk-c222a952-5f98-4c11-8c0d-0926ac62074e)

```text
FAQ – Consultatie, voorbereiding en betaling van de inhouding op factuur
De basisbegrippen
Statuut: weergave van de beslissingen inzake de inhouding op factuur voor sociale en fiscale schulden van een onderneming die onder het toepassingsgebied valt.
Er zijn drie mogelijkheden: in orde (groen) / niet in orde (rood) / niet in het toepassingsgebied (grijs).
Maandelijkse publicatie: de statuten van ondernemingen worden maandelijks bijgewerkt. Dit gebeurt op elke vrijdag na de laatste donderdag van de maand.
Fiscale schuld: schuldentoestand van een onderneming bij de FOD Financiën.
Sociale schuld: schuldentoestand van een onderneming bij RSZ, PDOK/FBZB, of RSVZ. Het RSVZ verzamelt de verschillende schulden die bij de Sociale Verzekeringsfondsen voor zelfstandigen worden geregistreerd.
Neutralisatie: de inhouding op factuur van 15% omwille van het RSVZ-luik wordt niet weergegeven wanneer een algemene bovengrens van 50% inhouding op factuur voor zowel het fiscale als het sociale luik is bereikt.
Onderneming waarvoor er geen inhoudingsplicht geldt: een onderneming waarbij zowel het fiscale als het sociale luik in orde zijn voor alle instanties die betrokken zijn bij het stelsel van de inhouding op factuur (met name FOD Financiën, RSZ, PDOK/FBZB, en RSVZ).
Acroniemen:
FOD Financiën: Federale Overheidsdienst Financiën
RSZ: Rijksdienst voor Sociale Zekerheid
RSVZ: Rijksinstituut voor de Sociale Verzekeringen der Zelfstandigen
PDOK: Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidstelsels
FBZB: Fonds voor Bestaanszekerheid van de Bewaking
Wat houdt de inhoudingsplicht op factuur voor sociale en fiscale schulden in en voor wie geldt deze?
Opdrachtgevers, aannemers en onderaannemers die bepaalde geviseerde activiteiten uitvoeren (of laten uitvoeren), moeten nagaan of hun aannemers of onderaannemers sociale schulden (bij de RSZ, het PDOK/FBZB of het RSVZ) of fiscale schulden (bij de FOD Financiën) hebben. Als dat het geval is, moeten zij een bepaald percentage van hun facturen inhouden en storten op de daarvoor bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
Opmerking: opdrachtgevers die als natuurlijke persoon uitsluitend voor privédoeleinden werken laat uitvoeren, vallen niet onder deze verplichting.
Welke sectoren vallen onder de verplichting tot inhouding op factuur?
De verplichting tot inhouding op factuur geldt voor ondernemingen die onder het begrip ‘sociale schuld’ of ‘fiscale schuld’ vallen. Dit zijn ondernemingen die werkzaamheden verrichten in de sectoren bouw, bewaking, of verwerking van vlees.
```

### rsz-withholding-faq-invoice p-39724ffff6e0abd8e3c59e11 (cited by lk-c222a952-5f98-4c11-8c0d-0926ac62074e)

```text
Wat het begrip ‘sociale schuld’ in het sociale statuut der zelfstandigen betreft, geldt de verplichting alleen voor werken in onroerende staat (Wet van 22/12/2023, wijziging Koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen).
Wat zijn de risico’s bij het niet toepassen van de inhouding op factuur voor sociale/fiscale schulden?
Opdrachtgevers, aannemers en onderaannemers riskeren:
een administratieve boete;
hoofdelijk aansprakelijk te worden gesteld voor het betalen van de fiscale en sociale schulden van hun medecontractant.
Hoe en wanneer moet het sociale en fiscale statuut van ondernemingen worden geconsulteerd?
De consultatie kan individueel worden uitgevoerd op checkinhoudingsplicht.be Nieuw venster, of via de webservice BillRetainment voor een groot aantal ondernemingen of op een geautomatiseerde manier, aan de hand van het identificatienummer van de onderneming (KBO-nummer, intracommunautair btw-nummer, of andere buitenlandse identificatiegegevens).
De consultatie moet zowel bij het aangaan van een contract als vóór elke betaling van een factuur worden uitgevoerd.
Wat betekenen de verschillende antwoorden die ik krijg wanneer ik de webapplicatie checkinhoudingsplicht.be of de webservice Billretainment consulteer?
Groen scherm/noObligation: de onderneming is in orde, dus er moet geen inhouding op de factuur worden toegepast.
Rood scherm/Obligation: de situatie van de onderneming is niet in orde, dus de inhouding op de factuur moet worden toegepast volgens het weergegeven percentage.
Grijs scherm/NotInDomain: de informatie wordt gevraagd voor een onderneming die niet onder het toepassingsgebied valt; er moet dus geen inhouding op de factuur worden toegepast.
Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens. Probeer het later opnieuw.
Welk percentage moet worden toegepast voor inhoudingen op facturen?
Het mechanisme van inhouding op factuur bestaat uit twee afzonderlijke luiken:
Het fiscale luik vermeldt het statuut inzake inhouding voor fiscale schulden. Hier wordt een inhouding van 15% toegepast.
Het sociale luik vermeldt het statuut inzake inhouding voor sociale schulden. Hier zijn meerdere toe te passen percentages mogelijk:
35%: statuut RSZ (en/of PDOK/FZBZ)
15%: statuut RSVZ
50%: som van bovengenoemde statuten
```

### rsz-withholding-faq-invoice p-3facccfc250e8073957717a1 (context by lk-c222a952-5f98-4c11-8c0d-0926ac62074e, lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Een inhouding mag de drempelwaarde van 50% niet overschrijden. Het systeem houdt hier, aan de hand van een algoritme, rekening mee bij het weergeven van het statuut door de situatie bij het RSVZ (15%) te neutraliseren wanneer het drempelbedrag wordt overschreden.
De geneutraliseerde schuld blijft verschuldigd, maar wordt tijdelijk niet weergegeven.
Deze geneutraliseerde inhouding (15%) zal echter opnieuw zichtbaar zijn van zodra de gepubliceerde situatie dit toelaat, zonder de drempel van 50% te overschrijden.
Ik wil consultaties uitvoeren voor een groot aantal ondernemingen of ik wil het automatiseren. Hoe ga ik te werk?
Wilt u graag de statuten van een groot aantal ondernemingen nagaan of wilt u deze informatie in uw facturatiesysteem integreren, dan kunt u een aanvraag indienen om toegang te krijgen tot de webservice BillRetainment door een e-mail te sturen naar billretainment30bis@rsz.fgov.be.
Raadpleeg alle informatie over deze toegang op onze website: https://www.socialsecurity.be/site_nl/employer/applics/30bis/introduction/webservice.htm.
Opgelet: de consultatie van deze gegevens is beperkt tot de wettelijke bepalingen en elk gebruik voor financiële doeleinden, prospectie, of exploitatie is uitgesloten.
Wanneer wordt de databank van checkinhoudingsplicht.be bijgewerkt en tot wanneer is deze geldig?
De databank wordt maandelijks bijgewerkt op elke vrijdag die volgt op de laatste donderdag van de maand.
Geldigheidsdatum van de maandelijkse bijwerking:
Een groen statuut (in orde) blijft geldig tot de volgende bijwerking.
Een rood statuut (inhoudingsplicht) kan op elk moment veranderen (naar groen).
Een grijs statuut (niet binnen het toepassingsgebied) blijft geldig tot de volgende bijwerking.
Moet ik een kopie / screenshot bewaren van mijn consultatie?
Neen.
Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken.
Voor het fiscale luik: U moet een attest aanvragen bij de FOD Financiën. Gelieve de stappen te volgen die bij het fiscale luik worden vermeld.
Hoe bereid ik de betaling van de inhouding op factuur voor?
Voor het sociale luik:
U kunt de betaling van de inhouding voorbereiden via de webapplicatie checkinhoudingsplicht.be Nieuw venster of via de webservice ‘BillRetainment’.
```

### social-security-act-1969 p-a964831a4a1f524fc32f8353 (context by lk-c222a952-5f98-4c11-8c0d-0926ac62074e, lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04)

```text
18) boomkwekerijen, met uitzondering van bosboomkwekerijen;
19) overige plantenvermeerdering;
20) ondersteunende activiteiten in verband met de teelt van gewassen;
21) voorbereiden van landbouwvelden;
22) opzetten van een teelt;
23) besproeien van gewassen ook vanuit de lucht;
24) snoeien van fruitbomen en van wijnstokken;
25) overplanten van rijst en uitdunnen van bieten;
26) verhuur van landbouwmachines en -werktuigen met bedieningspersoneel;
27) ongediertebestrijding (ook konijnen) met betrekking tot de landbouw;
28) exploitatie van irrigatiesystemen voor de landbouw;
29) bosbouw en andere bosbouwactiviteiten;
30) exploitatie van bossen;
31) verzamelen van in het wild groeiende producten met uitzondering van hout;
32) ondersteunende diensten in verband met de bosbouw;
33) landschapsverzorging;]11
b) bovendien, voor de toepassing van de §§ 7 tot 9, de andere werken die het voorwerp moeten zijn van een voorafgaande aangifte met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk;]7
2° opdrachtgever : eenieder die de opdracht geeft om tegen een prijs werken uit te voeren of te laten uitvoeren;
3° aannemer :
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
```

### rsz-withholding-faq-invoice p-15bee4ef2a912785b70b9baa (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Aan het einde van de voorbereiding krijgt u een gestructureerde mededeling. Deze stelt ons in staat om de situatie van de onderneming waarvoor de inhouding werd toegepast en de reden ervan te achterhalen. Vermeld de gestructureerde mededeling bij de betaling van de inhouding.
Opmerking: gebruik een gestructureerde mededeling niet voor meerdere voorbereidingen, want elke mededeling is uniek (doordat ze specifieke informatie op basis van de voorbereiding bevat).
Voor het fiscale luik:
U moet een attest aanvragen bij de FOD Financiën en de inhouding betalen met de gestructureerde mededeling die in dit attest wordt vermeld.
Op welke rekening moet de inhouding op factuur worden gestort en wanneer?
De inhouding op factuur voor het sociale luik moet worden gestort op de rekening ‘Retenue Sociale Inhoudingen’:
BE76 6790 0001 9295; BIC: GEBABEBB.
De inhouding op factuur voor het fiscale luik moet worden gestort op de rekening van de FOD Financiën:
BE63 6792 0036 4008; BIC: GEBABEBB
In beide gevallen moet de betaling onmiddellijk, op hetzelfde moment als de betaling van de factuur, worden uitgevoerd.
Waarom is het aangewezen om gebruik te maken van de gestructureerde mededeling die door ‘checkinhoudingsplicht’ wordt gegenereerd?
Het gebruiken van de gestructureerde mededeling is voordelig voor beide partijen. De betaling wordt namelijk sneller verwerkt.
De gestructureerde mededeling bevat alle informatie die nodig is om zowel de onderneming die de betaling heeft uitgevoerd als de onderneming waarvoor deze inhouding werd toegepast, te identificeren.
De onderneming waarop de inhouding van toepassing is, ontvangt via e-Box Enterprise of per post een melding van de betaling.
Hoe wordt een inhouding op factuur verwerkt?
De inhouding op factuur wordt gebruikt om de vervallen schulden van de onderneming die aan de inhoudingsplicht onderworpen is te dekken.
Beperking van de inhouding op factuur
Het is mogelijk om een attest aan te vragen voor de beperking van de inhouding op factuur wanneer het factuurbedrag hoger is dan 7143 euro (excl. btw). Met dit attest kunt u voorkomen dat de toegepaste inhouding niet in verhouding staat tot het werkelijke bedrag dat uw (onder)aannemer verschuldigd is.
Het attest moet worden aangevraagd door de onderneming waarvoor een inhouding zou moeten worden toegepast.
Voor het sociale luik:
```

### rsz-withholding-faq-invoice p-950a1d0cbbf0d17303d83c3b (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Stappen:
De onderneming waarvoor een inhouding verplicht is, dient online een aanvraag in voor een attest voor het beperken van de inhouding via de website https://www.socialsecurity.be/site_nl/employer/infos/attests/invoices-limitation.html;
De onderneming waarvoor een inhouding verplicht is, bezorgt dit attest aan de opdrachtgever;
De opdrachtgever van de factuur bereidt de inhouding op factuur voor op de gebruikelijke wijze en ontvangt een gestructureerde mededeling;
Op het moment van de betaling stort de opdrachtgever het bedrag dat op het attest vermeld wordt, vergezeld van de gestructureerde mededeling die werd verkregen in de vorige stap.
De wetgeving inzake de verplichting tot inhouding op factuur voor sociale schulden van zelfstandigen voorziet geen beperking.
Gebruik de gestructureerde mededeling bij het uitvoeren van de betaling.
Voor het fiscale luik:
De aanvraag moet online worden ingediend door uw (onder)aannemer via de website van de FOD Financiën: Fiscaal Attest Nieuw venster.
Dit attest is 20 dagen geldig. Als u binnen deze 20 dagen betaalt, zijn er 2 mogelijkheden:
het verschuldigd bedrag op het attest is minder dan 15% van het te betalen bedrag (excl. btw): u moet de inhouding beperking tot het bedrag dat op het attest vermeld wordt.
Het verschuldigd bedrag op het attest is meer dan 15% van het te betalen bedrag (excl. btw) u moet 15% van het totaalbedrag van de factuur (excl. btw) inhouden.
Contactgegevens voor vragen inzake de inhoudingsplicht
Fiscaal luik:
FOD Financiën:
cpic.finwithholdingobligation@minfin.fed.be,
tel: 02 572 57 57
Sociale luik:
RSZ:
inhoudingen@rsz.fgov.be
```

### rsz-withholding-faq-invoice p-07125259ff11e2a43ec71a65 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
RSVZ:
mailbox-ecl-ori@rsvz-inasti.fgov.be (zie ook volgende vraag)
Tel: 0800 12 018. Voor Nederlands, druk op 1 en toets daarna 4545 in.
PDOK:
info@opoc-pdok.be,
tel: 02/545.57.75
FBZB:
info@fseg-fbzb.be,
tel: 02/528.89.90
Contactgegevens van de Sociale Verzekeringsfondsen
Group S
tel. +32 2 555 15 20
e-mail: zelfstandige@groups.be
website: http://www.groups.be Nieuw venster
Xerius
tel. +32 78 15 05 52
e-mail: info@xerius.be
website: http://www.xerius.be Nieuw venster
Liantis sociaal verzekeringsfonds vzw
tel. +32 2 212 22 30
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d (cited by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
§ 8. Dit artikel blijft van toepassing in geval van faillissement of elke andere samenloop van schuldeisers alsook
bij cessie, beslag onder derden, inpandgeving, inbetalinggeving of in artikel 5.110 van het Burgerlijk Wetboek
bedoelde rechtstreekse vordering.]1
----------
(1)<Ingevoegd bij W 2023-12-22/06, art. 65, 098; Inwerkingtreding : 01-07-2024>
(2)<W 2026-05-30/01, art. 142, 100; Inwerkingtreding : 11-06-2026>
```

### royal-decree-38-1967 p-216aaa164670f6e799492f67 (context by lk-c77637b9-2eb2-4d8a-8f4d-cc1496233ad9)

```text
Art. 16.<KB 1984-12-03/30, art. 2, 007> § 1. De inningsorganismen zijn belast met de invordering van de
bijdragen [2 en van de administratieve geldboeten, bedoeld in artikel 17bis]2, zo nodig langs gerechtelijke weg.
```

### social-security-act-1969 p-e6cfced2d1f894c91208feea (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Tekst
HOOFDSTUK I. - [1 Definities en toepassingsgebied]1
----------
(1)<W 2016-07-10/03, art. 2, 062; Inwerkingtreding : 01-01-2017>
```

### social-security-act-1969 p-fe024510a0909936d99ca467 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Artikel 1.§ 1. Deze wet vindt toepassing op de werknemers en de werkgevers die door een arbeidsovereenkomst zijn verbonden.
Voor de toepassing van deze wet worden gelijkgesteld:
1° met werknemers:
a) de [1 leerlingen]1;
b) de personen tot wie de Koning deze toepassing in uitvoering van artikel 2, § 1, 1°, uitbreidt;
2° met werkgevers:
a) de personen die [1 leerlingen]1 tewerkstellen;
b) de personen die door de Koning zijn aangewezen bij toepassing van artikel 2, § 1, 1°.
[1 De Koning bepaalt wat onder leerlingen moet worden verstaan.]1
[2 Voor de toepassing van deze wet wordt onder "provinciale en plaatselijke besturen" verstaan :
- de provincies;
- de openbare instellingen die van de provincies afhangen;
- de gemeenten;
- de openbare instellingen die afhangen van de gemeenten;
- de verenigingen van gemeenten;
- de OCMW's;
- de verenigingen van OCMW's;
- de openbare instellingen die afhangen van de OCMW's;
- de agglomeraties en federaties van gemeenten;
- de openbare instellingen die afhangen van de agglomeraties en van de federaties van gemeenten;
```

### social-security-act-1969 p-a7e18fd24956c6c51363b5c3 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
- de lokale politiezones, opgericht op basis van de wet van 7 december 1998 tot organisatie van een geïntegreerde politiedienst, gestructureerd op twee niveaus;
- de hulpverleningszones opgericht op basis van de wet van 15 mei 2007 betreffende de civiele veiligheid;
- de Franse Gemeenschapscommissie en de Vlaamse Gemeenschapscommissie [5 , met uitzondering van hun vergaderingen bedoeld in artikel 60 van de bijzondere wet van 12 januari 1989 met betrekking tot de Brusselse Instellingen]5;
- de gewestelijke economische instellingen bedoeld in de hoofdstukken II en III van de kaderwet van 15 juli 1970 houdende organisatie van de planning en economische decentralisatie, gewijzigd bij het decreet van 25 mei 1983 van de Waalse Gewestraad, de ordonnantie van 20 mei 1999 van het Brussels Hoofdstedelijk Gewest en het decreet van de Vlaamse Raad van 27 juni 1985;
- "Net Brussel, Gewestelijk Agentschap voor Netheid";
- de "Brusselse Hoofdstedelijke Dienst voor Brandbestrijding en Dringende Medische Hulp";
- de verenigingen van meerdere hierboven vermelde instellingen;
- de vzw "Vlaamse Operastichting" voor de personeelsleden die vast benoemd waren bij de Intercommunale "Opera voor Vlaanderen" en met behoud van hun statuut zijn overgenomen.
Voor de toepassing van deze wet wordt verstaan onder :
- het "Beheerscomité" : het Beheerscomité bedoeld in artikel 4ter, § 1, van de wet van 25 april 1963 betreffende het beheer van de instellingen van openbaar nut voor sociale zekerheid en sociale voorzorg, zoals gewijzigd bij artikel 38;
- het "Beheerscomité van de Sociale Zekerheid" : het Beheerscomité bedoeld in artikel 4ter, § 2 van voormelde wet van 25 april 1963.]2
§ 2. Deze wet vindt geen toepassing op personen die vallen onder de regelingen betreffende de sociale zekerheid van:
1° (opgeheven) <W 2002-12-24/31, art. 149, 020; Inwerkingtreding : 01-01-2003>
2° zeelieden ter koopvaardij.
§ 3. (Deze wet vindt evenmin toepassing op de door privé personen ingerichte of tot de openbare sector behorende verplegingsinstellingen, diensten voor school- en beroepsoriëntering, psycho-medisch-sociale centra en diensten voor medisch schooltoezicht, alsmede de geneesheren die zij tewerkstellen, indien deze geneesheren eveneens onder de toepassing van het sociaal statuut der zelfstandigen vallen (en indien volledige bijdragen aan dit stelsel verschuldigd zijn krachtens artikel 12, § 1, van het koninklijke besluit nr 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen) wegens de uitoefening van de geneeskunde buiten die instellingen, diensten of centra, tenzij zij in die instellingen, diensten of centra, uitsluitend met een vast loon worden betaald.) <W 05-01-1976, art. 106> <W 1989-12-22/31, art. 4, 005; Inwerkingtreding : 09-01-1990>
[4 § 4. Deze wet is evenmin van toepassing op de personen die onder de toepassing vallen van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet.]4
----------
(1)<W 2014-05-15/02, art. 24, 056; Inwerkingtreding : 01-07-2015>
(2)<W 2016-07-10/03, art. 3, 062; Inwerkingtreding : 01-01-2017>
(3)<W 2018-07-18/03, art. 29, 070; Inwerkingtreding : 20-02-2018>
```

### social-security-act-1969 p-feac0d03323e0caa0d8c9ae8 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
(4)<W 2020-12-24/08, art. 45, 078; Inwerkingtreding : 01-01-2021>
(5)<W 2021-12-09/08, art. 1, 079; Inwerkingtreding : 27-12-2021>
```

### social-security-act-1969 p-a1cb29c9029b47b6918367b5 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 1quater. [1 § 1. De houders van een vergunning van "eliterenner met contract", door de Koninklijke Belgische Wielrijdersbond afgeleverd, worden geacht verbonden te zijn door een arbeidsovereenkomst voor bedienden voor de toepassing van deze wet.
§ 2. De Koninklijke Belgische Wielrijdersbond wordt, voor de toepassing van deze wet, geacht de werkgever te zijn van de in dit artikel vermelde personen.
De Koninklijke Belgische Wielrijdersbond maakt het afleveren van een vergunning afhankelijk van het afleveren van een waarborg door derden ten belope van de bijdrage die door de Koninklijke Belgische Wielrijdersbond als werkgever betaald moet worden, verhoogd met de beheerskosten.
De last die uit de toepassing van deze wet volgt voor de werkgever, mag rechtstreeks noch onrechtstreeks afgewenteld worden op de werknemers, inzonderheid door het verhogen van de prijs der vergunning.
§ 3. Voor de berekening van de bijdragen aan de Rijksdienst voor Sociale Zekerheid, worden alle dagen die begrepen zijn in de periode van geldigheid van de vergunning als arbeidsdagen beschouwd, behoudens de dagen die begrepen zijn in de periodes gedekt door vergoedingen uitgekeerd bij toepassing van de verplichte ziekte- en invaliditeitsverzekering of door vergoedingen wegens tijdelijke arbeidsongeschiktheid toegekend ingevolge de wetgeving op de arbeidsongevallen.]1
----------
(1)<Ingevoegd bij W 2021-12-27/01, art. 131, 080; Inwerkingtreding : 01-01-2022>
```

### social-security-act-1969 p-e83c0dd31932819cba7558be (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 2.§ 1. De Koning kan, bij in Ministerraad overlegd besluit, en na het advies van de Nationale Arbeidsraad te hebben ingewonnen:
1° onder de voorwaarden die Hij bepaalt, de toepassing van deze wet uitbreiden tot de personen die, zonder door een arbeidsovereenkomst te zijn verbonden, tegen loon arbeidsprestaties onder het gezag van een ander persoon verrichten of die een arbeid verrichten in gelijkaardige voorwaarden, als die van een arbeidsovereenkomst; alsdan wijst de Koning de persoon aan die als werkgever wordt beschouwd;
2° voor zekere categorieën werknemers die Hij bepaalt, de toepassing van deze wet tot een of meer van de bij artikel 5 opgesomde regelingen beperken;
3° voor zekere categorieën werknemers die Hij bepaalt, de bijzondere toepassingsmodaliteiten vastleggen, waarbij van zekere bepalingen van deze wet wordt afgeweken [1 , in dit geval kan Hij voor de werkgevers en de gebruikers van voormelde werknemers ook in bijzondere toepassingsmodaliteiten voorzien, waarbij van zekere bepalingen van deze wet wordt afgeweken]1 ;
4° onder de voorwaarden die Hij bepaalt, aan de toepassing van deze wet onttrekken de categorieën van werknemers, tewerkgesteld aan een arbeid die voor hen een bijkomstige betrekking is of die wezenlijk van korte duur is, evenals de werkgevers uit hoofde van de tewerkstelling van die werknemers.
§ 2. Wanneer de Koning gebruik maakt van de bevoegdheden welke Hem bij § 1, 1° en 2° worden opgedragen, breidt Hij bij hetzelfde besluit het toepassingsgebied uit van die regelingen bij artikel 5 opgesomd, waarvan Hij het genot tot de nieuwe verzekeringsplichtigen wil uitbreiden.
----------
(1)<W 2013-11-11/01, art. 2, 048; Inwerkingtreding : 01-10-2013>
```

### social-security-act-1969 p-0aebb1c26b50c28193ee1e49 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 2/1.
<Opgeheven bij W 2023-11-08/01, art. 2, 089; Inwerkingtreding : 01-07-2023>
```

### rsz-royal-decree-1969 p-a11574d2149afa86f0c4430f (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
(2)<KB 2010-09-03/08, art. 2, 149; Inwerkingtreding : 08-10-2010>
(3)<KB 2017-03-06/05, art. 1, 188; Inwerkingtreding : 31-03-2017>
(4)<KB 2021-05-20/08, art. 1, 219; Inwerkingtreding : 01-01-2021>
(5)<KB 2021-12-23/09, art. 1, 224; Inwerkingtreding : 01-01-2022>
(6)<KB 2022-02-14/05, art. 1, 228; Inwerkingtreding : 01-01-2022>
(7)<KB 2022-08-31/03, art. 1, 233; Inwerkingtreding : 01-10-2022>
(8)<KB 2023-03-13/03, art. 29, 243; Inwerkingtreding : 01-01-2024>
```

### rsz-royal-decree-1969 p-e7ec5903e267bdeccab0c18c (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 17bis.[1 § 1. [4 Aan de toepassing van de wet worden onttrokken, de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor tewerkstelling van studenten, bedoeld bij titel VII van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gedurende [7 650]7 aangegeven uren studentenarbeid per kalenderjaar gedurende de periodes van niet verplichte aanwezigheid in de onderwijsinstellingen en op voorwaarde dat hun werkgevers hen hebben aangegeven overeenkomstig artikel 7 van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.]4
§ 2. [5 Worden eveneens aan de toepassing van de wet onttrokken, de studenten die de voorwaarden vervullen bedoeld in § 1 en aan de toepassing van de wet onttrokken werden met toepassing van artikel 17 op voorwaarde dat ze, tijdens hetzelfde kalenderjaar, maximum 190 uren werken in een tewerkstelling bedoeld in artikel 17 en maximum [7 650]7 uren in een tewerkstelling bedoeld in § 1. De driemaandelijkse maxima van artikel 17, § 1, derde lid, zijn van toepassing.]5
§ 3. [4 Bij een overschrijding van het maximum aantal arbeidsuren, zoals gespecifieerd in § 1, zijn de student en de werkgever bij wie hij tewerkgesteld is op het moment van de overschrijding, onderworpen aan de wet vanaf het [7 651e]7 uur van tewerkstelling voor zover de werkgever de student correct heeft aangegeven overeenkomstig artikel 7 van het voornoemde besluit van 5 november 2002.]4]1
[6 § 4. [7 ...]7]6
----------
(1)<KB 2011-09-12/19, art. 1, 151; Inwerkingtreding : 01-01-2012>
(4)<KB 2016-12-13/02, art. 1, 185; Inwerkingtreding : 01-01-2017>
(5)<KB 2021-12-23/09, art. 2, 224; Inwerkingtreding : 01-01-2022>
(6)<KB 2022-12-19/07, art. 1, 237; Inwerkingtreding : 01-01-2023>
(7)<W 2025-04-10/12, art. 2, 254; Inwerkingtreding : 01-01-2025>
```

### rsz-royal-decree-1969 p-698cba040adab6341618b842 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 17ter. <KB 1994-04-11/44, art. 1, 055; Inwerkingtreding : 01-01-1994> (§ 1. Aan de toepassing van de wet worden onttrokken de werknemers die tewerkgesteld zijn bij :
1° het aanleggen van hopplanten en het plukken van hop,
2° het plukken van tabak,
3° het kuisen en sorteren van teenwilgen,
en die manuele en occasionele arbeid verrichten voor zover deze tewerkstelling in de loop van een kalenderjaar vijfentwintig arbeidsdagen niet overschrijdt en deze werknemers niet aan de wet onderworpen zijn of geweest zijn om reden van een activiteit in dezelfde sectoren in de loop van datzelfde kalenderjaar, evenals de werkgevers uit hoofde van de tewerkstelling van die werknemers.
De periodes waarin de tewerkstelling zonder onderwerping aan de wet zoals bedoeld in vorig lid kan gebeuren, worden voor ieder van de betrokken sectoren als volgt vastgesteld :
- aanleggen en plukken van hop : respectievelijk vanaf 1 april tot 1 juni en vanaf 25 augustus tot 10 oktober, voor zover deze tewerkstelling in de loop van de eerstgenoemde periode acht arbeidsdagen niet overschrijdt;
- plukken van tabak : vanaf 10 juli tot 10 september;
- kuisen en sorteren van teenwilgen : vanaf 1 januari tot 28 februari en vanaf 5 november tot 31 december.) <KB 1999-02-15/37, art. 1, 080; Inwerkingtreding : 01-04-1999>
§ 2. Van 1 januari 1994 tot 30 juni 1994 worden eveneens onttrokken aan de toepassing van de wet, de werknemers die tewerkgesteld worden bij een werkgever die ressorteert onder het Paritair Comité voor het tuinbouwbedrijf en dit in het kader van een seizoen- of gelegenheidsgebonden piekperiode die vijfentwintig dagen per jaar niet mag overschrijden, evenals hun werkgever.
Deze onttrekking aan onderwerping geldt uitsluitend voor het seizoen- of gelegenheidspersoneel dat niet als regelmatig werknemer in de land- of tuinbouwsector tewerkgesteld is en voor zover de tewerkstelling bij één of meerdere werkgevers die ressorteren onder het Paritair Comité voor het tuinbedrijf per kalenderjaar niet meer bedraagt dan vijfentwintig arbeidsdagen.
De werkgever die zich op deze onttrekking beroept, moet de bij hem in dit verband tewerkgestelde werknemers vermelden in het enig sociaal document in het tuinbouwbedrijf, bedoeld in het koninklijk besluit van 30 december 1991 tot instelling van een enig sociaal document in het tuinbouwbedrijf.
Op eenvoudige aanvraag van de Rijksdienst voor sociale zekerheid aan de werkgever moeten, desgevallend schriftelijk, de gegevens vermeld in het enig sociaal document hem medegedeeld worden.
De werkgever die het enig sociaal document niet of niet volledig bijhoudt voor de bij hem in het raam van dit artikel tewerkgestelde werknemers, verliest het voordeel van de onttrekking.
```

### rsz-royal-decree-1969 p-1bb61bc59121d1554434762b (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867, lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Art. 3bis.<KB 2003-03-26/61, art. 1, 116; Inwerkingtreding : 01-07-2003> De toepassing van de wet wordt verruimd tot de gerechtigden op een doctoraatsbeurs, die in toepassing van de fiscale wetgeving vrijgesteld is van belasting, en tot de gerechtigden op een postdoctoraatsbeurs, voor zover de doctoraats- of postdoctoraatsbeurs toegekend wordt door een door private personen ingerichte universitaire instelling, bedoeld bij artikel 1 van het decreet van de Franse Gemeenschap van 5 september 1994 tot regeling van de universitaire studies en de academische graden of bij artikel 3 van het decreet van de Vlaamse Gemeenschap van 12 juni 1991 betreffende de universiteiten in de Vlaamse Gemeenschap; deze instelling wordt beschouwd als hun werkgever.
[2 Wat betreft de doctoraatsbeurs of de postdoctoraatsbeurs, die aan bovenvermelde voorwaarden voldoet, maar die toegekend wordt aan personen die niet in aanmerking komen voor de toepassing van de Europese verordeningen betreffende de sociale zekerheid, noch voor de toepassing van de internationale overeenkomsten inzake sociale zekerheid waar België door gebonden is, wordt de toepassing van de wet beperkt tot de regeling inzake verplichte verzekering tegen ziekte en invaliditeit, sector van de geneeskundige verzorging en uitkeringen, en tot de regeling betreffende de jaarlijkse vakantie van de werknemers.]2
----------
(1)<KB 2014-04-28/13, art. 1, 173; Inwerkingtreding : 01-01-2015>
(2)<KB 2022-10-07/12, art. 5, 234; Inwerkingtreding : 01-01-2021>
```

### rsz-royal-decree-1969 p-5a267ed9c0bc49212df1983b (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867, lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Art. 4.[1 De toepassing van de wet wordt beperkt tot de regeling betreffende de jaarlijkse vakantie van de werknemers, wat de leerlingen betreft, en dit tot 31 december van het jaar waarin ze de leeftijd van achttien jaar bereiken.]1
----------
(1)<KB 2014-06-29/21, art. 2, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>
```

### rsz-royal-decree-1969 p-ec942b7da81af09616be6777 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867, lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Art. 5.
<Opgeheven bij KB 2014-07-13/04, art. 2, 172; Inwerkingtreding : 01-10-2014>
```

### rsz-royal-decree-1969 p-f6f8a621b9d2a6b068702a36 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 15bis.<KB 2007-06-03/32, art. 2, 136; Inwerkingtreding : onbepaald en uiterlijke op : 01-07-2009>> De toepassing van de wet wordt verruimd wat betreft de regeling voor verplichte verzekering tegen ziekte en invaliditeit, sector van de geneeskundige verzorging en sector uitkeringen [2 ...]2 tot de volgende personen :
1° de geneesheren in opleiding tot geneesheer-specialist, in het raam van de regelen bepaald ter uitvoering van artikel 153, § 4, van de wet van 9 augustus 1963 tot instelling en organisatie van een regeling voor verplichte ziekte- en invaliditeitsverzekering, alsmede tot de verplegingsinstellingen waar de opleiding wordt gevolgd;
2° de geneesheren in opleiding tot huisarts, [1 alsmede tot de coördinatiecentra voor de opleiding in de huisartsgeneeskunde via dewelke deze geneesheren in opleiding tot huisarts hun opleiding volgen]1.
[2 ...]2.
----------
(1)<KB 2009-07-17/06, art. 1, 144; Inwerkingtreding : 01-07-2009>
(2)<KB 2014-04-28/13, art. 10, 173; Inwerkingtreding : 01-01-2015>
Afdeling 3. _ Uitsluitingen.
```

### rsz-royal-decree-1969 p-dee9fd1eab471f384e1abc6b (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 16.<KB 1987-08-24/30, art. 1, 018; Inwerkingtreding : 01-10-1987> Aan de toepassing van de wet worden onttrokken, de werknemers die occasionele arbeid verrichten, evenals de werkgevers uit hoofde van de tewerkstelling van die werknemers.
[1 Wordt beschouwd als occasionele arbeid, de activiteit of activiteiten verricht ten behoeve van het huishouden van de werkgever of zijn gezin, met uitzondering van manuele huishoudelijke activiteiten, voor zover de werknemer deze occasionele activiteiten binnen deze huishouding niet beroepsmatig en geregeld ontplooit en voor zover de activiteiten niet meer dan acht uur per week bij één of meerdere werkgevers bedragen.]1
----------
(1)<KB 2014-07-13/04, art. 1, 172; Inwerkingtreding : 01-10-2014>
```

### rsz-royal-decree-1969 p-2a6f55279e40b70f33866d67 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 16bis. <Ingevoegd bij KB 1999-06-13/53, art. 1; Inwerkingtreding : 01-01-2000> Aan de toepassing van de wet worden onttrokken de werknemers die arbeidsprestaties verrichten in het kader van een PWA-arbeidsovereenkomst, bedoeld in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst, evenals de werkgevers uit hoofde van hun tewerkstelling van die werknemers.
```

### rsz-royal-decree-1969 p-eead89272e228e6c6b0d3644 (cited by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867; excerpt; retrieve the complete passage with source.passages)

```text
Art. 17.<KB 1985-08-02/42, art. 1, 006> (§ 1. Aan de toepassing van de wet worden onttrokken voor zover de bedoelde betrekking in de loop van een kalenderjaar 25 arbeidsdagen niet overschrijdt bij één of meer werkgevers :) <KB 1987-11-19/31, art. 1, 020; Inwerkingtreding : 01-10-1987>
1° (het Rijk, de Gemeenschappen, de Gewesten, de bij de Rijksdienst voor sociale zekerheid [3 ...]3 aangesloten provinciale en plaatselijke overheidsdiensten, en de personen die zij tewerkstellen in een betrekking die arbeidsprestaties meebrengt, verricht) : <KB 1997-08-08/12, art. 1, 1°, 073; Inwerkingtreding : 01-07-1997>
a) als verantwoordelijk leider, beheerder, huismeester, monitor of adjunct-monitor in de cyclussen voor vakantiesport tijdens de schoolvakanties, de vrije dagen of de gedeelten in het onderwijs, of als animator van socio-culturele en sportactiviteiten tijdens de vrije dagen of daggedeelten in het onderwijs.
b) bij wijze van inleiding, aanschouwelijke voordracht of lezing, die plaats hebben na 16 u 30 of tijdens de vrije dagen of daggedeelten in het onderwijs.
2° de [1 Vlaamse Radio- en Televisieomroep (VRT)]1, de "Radio-Télévision culturelle francaise" (R.T.B.F.) en de "Belgische Rundfunk- und Fernsehnzentrum (B.R.F.)" alsmede de personen die, in hun organiek personeelskader opgenomen, daarenboven in hoedanigheid van artiest tewerkgesteld worden;
3° (het Rijk, de Gemeenschappen, de Gewesten, de provinciale en plaatselijke besturen, evenals de werkgevers georganiseerd als vereniging zonder winstoogmerk of vennootschap met een sociaal oogmerk waarvan de statuten bepalen dat de vennoten geen vermogensvoordeel nastreven, die vakantiekolonies, speelpleinen en sportkampen inrichten en de personen die zij als beheerder, huismeester, monitor of bewaker, alléén ti
[... 5901 characters after]
```

### rsz-royal-decree-1969 p-27ffd6e583844bf4c8371f00 (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Het verbod bedoeld in het eerste en tweede lid is niet van toepassing op personen bedoeld in § 1, eerste lid, 2°, van dit artikel.]5
[7 Het verbod bedoeld in het eerste en tweede lid is niet van toepassing op personen die een arbeidsovereenkomst of een overeenkomst voor het verrichten van diensten hebben gesloten via een Sociaal Bureau voor Kunstenaars tussen 31 december 2020 en 1 oktober 2022. Deze bepaling is van toepassing op de in het kader van deze overeenkomst geleverde prestaties tot en met 30 september 2023.]7
[8 § 1/2. Het uitoefenen van activiteiten in toepassing van § 1, eerste lid, 4° en 7°, is niet toegestaan wanneer:
1° de uitvoerder gedurende hetzelfde kalenderjaar voor dezelfde werkgever (of opdrachtgever) activiteiten uitoefent die op grond van artikel 17sexies zijn vrijgesteld van de toepassing van de wet, tenzij de uitvoerder en de opdrachtgever het bewijs leveren van het verschil in de aard van de activiteiten tussen de verschillende activiteiten
2° de uitvoerder op dezelfde dag voor dezelfde werkgever (of opdrachtgever) activiteiten uitoefent die op grond van artikel 17sexies zijn vrijgesteld van de toepassing van de wet, tenzij de uitvoerder en de opdrachtgever het bewijs leveren van het verschil in de aard van de prestaties tussen de verschillende activiteiten.]8
§ 2. [1 Dit artikel is alleen toepasselijk zo de werkgever vóór elke tewerkstelling ervan aangifte doet bij de [3 Rijksdienst voor Sociale Zekerheid]3.]1
[1 Tweede lid opgeheven.]1
[2 § 3. [3 De aangifte van tewerkstelling bedoeld in paragraaf 2, moet door de werkgever voorafgaand aan elke dag van tewerkstelling afzonderlijk gebeuren langs elektronische weg, onder de vorm en volgens de bepalingen van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels]3.
[5 In afwijking van het eerste lid, betreffende de werkgevers en de werknemers bedoeld in § 1, eerste lid, 1° en 3° tot en met 7°, moet de aangifte zoals bedoeld in § 2 van het aantal uren dat de werknemer tewerkgesteld zal worden voorafgaandelijk per tewerkstelling door de werkgever gebeuren langs elektronische weg, onder de vorm en volgens de bepalingen van het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.]5
§ 4. [3 ...]3;
§ 5. [3 ...]3.
§ 6. [3 ...]3.
§ 7. De werkgever dient de werknemer op de hoogte te stellen van de aangifte en de inhoud ervan. Dit kan gebeuren op welke wijze ook. De bewijslast berust bij de werkgever.
§ 8. [3 ...]3.
§ 9. [3 ...]3.]2
[5 § 10. Voor de werknemer die, in het kader van een in dit artikel bedoelde betrekking, meer dan 190 arbeidsuren gepresteerd heeft en vervolgens is aangeworven in het kader van een studentenarbeidsovereenkomst als bedoeld in titel VII van de voornoemde wet van 3 juli 1978, wordt het aantal uren studentenarbeid, verminderd met de uren die de voornoemde 190 uren overschrijden.
§ 11. Voor de toepassing van dit artikel wordt onder "arbeidsdagen" verstaan een dag van 8 uren.
Op de aangifte zoals bedoeld in § 2 wordt ieder begonnen uur aangegeven als een volledig uur.]5
----------
(1)<KB 2010-09-03/08, art. 1, 149; Inwerkingtreding : 08-10-2010>
```

### social-security-act-1969 p-46dd4b219708563ffe8f0b0e (context by lk-cbb0edbb-19cd-4d64-be28-8eca53a05867)

```text
Art. 1bis.[1 § 1. Deze wet vindt eveneens toepassing op de personen die over een kunstwerkattest beschikken of reeds beschikt hebben, en die omdat ze niet door een arbeidsovereenkomst kunnen zijn verbonden omdat het element "gezag" ontbreekt voor het bestaan van de overeenkomst in de zin van de artikelen 2, 3 en 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, tegen betaling van een loon en in opdracht van een natuurlijke persoon of rechtspersoon activiteiten verrichten zoals bedoeld in artikel 7, § 4, van de wet van xxx tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers.
In dat geval wordt de opdrachtgever als de werkgever beschouwd en moet hij de verplichtingen bedoeld in de artikelen 21 en volgende naleven, alsook de verplichting om een vergoeding te voorzien die gelijk is of hoger dan het loon waarop een werknemer voor eenzelfde functie bij dezelfde opdrachtgever recht zou hebben gehad, en in elk geval minstens gelijk aan het gewaarborgd gemiddeld minimum maandinkomen zoals bepaald in de collectieve arbeidsovereenkomst nr. 43.
§ 2. De kunstwerker maakt enkel gebruik van deze bepaling indien hij vrijwillig kiest voor de toepassing ervan in zijn professionele relaties met een opdrachtgever.
§ 3. Deze bepaling vindt geen toepassing wanneer de persoon de activiteit verricht ter gelegenheid van gebeurtenissen in zijn familiekring.
§ 4. De eerste paragraaf is niet van toepassing op de personen die de activiteiten verrichten in het kader van de rechtspersoon waarvan ze mandataris zijn, zoals bedoeld in artikel 3, § 1, vierde en vijfde lid, van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen.
§ 5. De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad en na het advies van de Nationale Arbeidsraad te hebben ingewonnen, de voorwaarden onder welke § 1 niet van toepassing is op personen die activiteiten verrichten, zoals bedoeld in artikel 7, § 4, van de wet van xxx tot oprichting van de Kunstwerkcommissie en tot verbetering van de sociale bescherming van kunstwerkers, met uitsluiting van artistiek-technische en artistiek-ondersteunende activiteiten, waarvoor zij enkel onkostenvergoedingen bepaald in hetzelfde besluit ontvangen.]1
----------
(1)<W 2022-12-16/09, art. 18, 091; Inwerkingtreding : 01-01-2024>
```

### social-security-act-1969 p-8899f3390ee9a107ba7d658a (context by lk-d269899e-74b1-4f0d-a9c8-97d7f7be6f94)

```text
- eenieder die er zich toe verbindt om tegen een prijs voor een opdrachtgever werken uit te voeren of te laten uitvoeren;
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
```

### social-security-act-1969 p-2cb6eaeb3ed75a7ea7fd01ac (context by lk-d759add6-e4a3-47ae-84c4-dc734262c09b)

```text
(11)<W 2018-12-21/49, art. 45, 072; Inwerkingtreding : 01-04-2019>
(12)<W 2019-04-13/09, art. 125, 075; Inwerkingtreding : 01-01-2020>
(13)<W 2022-02-28/04, art. 20, 081; Inwerkingtreding : 12-11-2020>
(14)<W 2022-12-26/01, art. 49, 088; Inwerkingtreding : onbepaald >
(15)<W 2024-05-15/19, art. 205, 092; Inwerkingtreding : 01-04-2022>
(16)<W 2024-05-15/19, art. 203, 092; Inwerkingtreding : 01-01-2027>
```

### rsz-royal-decree-1969 p-c4eb89013d129337cb6b404b (context by lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Art. 27bis. <Ingevoegd bij KB 2003-03-18/32, art. 3; Inwerkingtreding : 01-04-2003> § 1. Voor de in artikel 3, 9° van dit besluit bedoelde werknemers worden de bijdragen betaald op basis van een fictief forfaitair uurloon "L", per maand berekend en gelijk aan driemaal het G.G.M.M.I. van de maand, gedeeld door 494.
Het bedrag van het gewaarborgd gemiddeld minimum maandinkomen is het bedrag bedoeld in artikel 3 van de collectieve arbeidsovereenkomst nr. 43 van 2 mei 1988 gesloten in de Nationale Arbeidsraad houdende wijziging en coördinatie van de collectieve arbeidsovereenkomsten nr. 21 van 15 mei 1975 en nr. 23 van 25 juli 1975 betreffende de waarborg van een gemiddeld minimum maandinkomen, algemeen verbindend verklaard bij koninklijk besluit van 29 juli 1988.
§ 2. Het aantal uren waarop bijdragen verschuldigd zijn staat in strikte verhouding tot de werkelijk gedane opvang, uitgedrukt in opvangdagen, waarbij een opvangdag overeenstemt met de opvang van een niet-gehandicapt kind gedurende 1 dag. Het globaal aantal opvangdagen in een bepaalde periode wordt uitgedrukt door T.
Het aantal uren waarop bijdragen verschuldigd zijn wordt bekomen door T te vermenigvuldigen met de eenheidstijd E : aantal uren = T*E.
E wordt dermate vastgelegd dat de driemaandelijkse maximumprestatie van een onthaalouder aanleiding geeft tot een aangifte van 494 uren overeenstemmend met 65 dagen. Zonder onderscheid tussen de Gemeenschappen bekomt men de absolute maximumprestatie door 65 dagen te vermenigvuldigen met het maximum aantal kinderen waarvoor een onthaalouder kan worden erkend, namelijk 4. Het resultaat van deze vermenigvuldiging, met name (65*4) = 260 opvangdagen per kwartaal, wat overeenstemt met 494 uren. E = 494/260 = 1,9 uur.
§ 3. Voor de toepassing van artikel 24, 1°, wordt verondersteld dat een werktijdregeling van 5 dagen per week voor deze werknemers geldt en dat zij, ongeacht hun prestaties, aangegeven zijn als deeltijdse werknemers met een referentiepersoon, voltijdse onthaalouder, van wie wordt verondersteld dat zijn prestaties 38 uren per week bedragen.
De fictieve uren die overeenstemmen met maximum 20 (onbezoldigde) vakantiedagen per jaar en met de wettelijke feestdagen zonder opvang van kinderen worden door de werkgever door middel van een specifieke code aangegeven als gelijkgestelde prestaties van de onthaalouder.
De fictieve uren die overeenstemmen met de andere dagen waarop de onthaalouder beslist geen kinderen op te vangen, worden door de werkgever aangegeven als verlof zonder wedde.
Voor de gelijkgestelde dagen en voor de dagen verlof zonder wedde wordt het aantal opvangdagen dat overeenstemt met deze dagen en dat als basis dient voor de berekening van het aantal aan te geven fictieve uren, bekomen door het aantal van deze dagen te vermenigvuldigen met het gemiddeld aantal ingeschreven kinderen in de maand waarin deze dagen vallen. Het aantal aan te geven fictieve uren is gelijk aan het berekend aantal opvangdagen, vermenigvuldigd met de eenheidstijd E.
De fictieve uren die overeenstemmen met voorziene maar niet geleverde prestaties, te wijten aan de afwezigheid van kinderen die normaal door de werknemer worden opgevangen maar die afwezig zijn om redenen buiten zijn wil worden door de werkgever als gelijkgestelde prestaties aangegeven door middel van een specifieke code.
```

### rsz-royal-decree-1969 p-ba18720a9350ae81bfd22f77 (cited by lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Art. 28. Wat betreft de leerlingen bedoeld bij artikel 4, mag het dagloon, dat in aanmerking dient genomen voor de berekening van de bijdragen, niet lager zijn dan het totaal bedrag van de voordelen in natura die forfaitair worden vastgesteld bij artikel 20.
Voor de leerlingen wier (contractueel gemiddelde wekelijkse arbeidsduur) op een bestendige wijze verdeeld is over vijf dagen, wordt het minimum dagloon bedoeld bij het vorig lid verhoogd met 20 pct. <KB 2001-06-10/60, art. 9, 098; Inwerkingtreding : 01-01-2003>
De bijdragen zijn verschuldigd voor de dagen waarop de leerling ertoe gehouden is lessen te volgen krachtens zijn overeenkomst en voor de arbeidsdagen bedoeld (bij artikel 24, 1°, a, b, en c). <KB 2001-06-10/60, art. 9, 098; Inwerkingtreding : 01-01-2003>
```

### rsz-royal-decree-1969 p-fa5f6c1d291586724676f374 (context by lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Art. 29. Voor elk der feestdagen die de Rijksverlofkas voor de diamantnijverheid betaalt aan de werknemers van de diamantnijverheid, is het loon gelijk aan het quotiënt der deling van het totaal loon dat de werknemer verdiend heeft gedurende de kalendermaand waarin de feestdag begrepen is door het aantal dagen waarin de werknemer in dezelfde kalendermaand gewerkt heeft.
Ingeval er in de bewuste kalendermaand geen arbeidsprestaties werden geleverd, wordt deze bewerking op de vorige kalendermaand toegepast.
```

### rsz-royal-decree-1969 p-6d841aa0e232cf1ca917ff7e (context by lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
In het geval de collectieve arbeidsovereenkomst bedoeld in het tweede lid op het niveau van het paritair (sub)comité wordt gesloten, dan moet deze, om rechtsgeldig te zijn, twee definities bevatten gebaseerd op respectievelijk een hoge winst in 2022 en een uitzonderlijk hoge winst in 2022, die de ondernemingen afbakent waar tijdens de crisis goede resultaten zijn behaald. De koopkrachtpremie van maximum 500 euro kan enkel in die ondernemingen worden toegekend waar er in 2022 een hoge winst werd behaald. In die ondernemingen waar er een uitzonderlijk hoge winst in 2022 werd behaald, kan de koopkrachtpremie maximum 750 euro bedragen.
In het geval er een collectieve arbeidsovereenkomst op ondernemingsvlak wordt gesloten, voegt men een verantwoording toe dat men een onderneming is waar tijdens de crisis goede resultaten zijn behaald.
In afwijking van de voorwaarden in de paragrafen 1 tot en met 3, zijn volgende specifieke voorwaarden van toepassing op de koopkrachtpremie:
1° [9 de beslissing tot toekenning en het ontstaan van het recht op de koopkrachtpremie moeten zich situeren vóór 1 januari 2024 en opgenomen zijn in een overeenkomst zoals bedoeld in het tweede lid, afgesloten uiterlijk op 31 december 2023; de koopkrachtpremie mag enkel worden uitgereikt tussen 1 juni 2023 en 31 maart 2024;]9
2° op de koopkrachtpremie op papieren drager staat duidelijk vermeld dat zij geldig is tot en met 31 december 2024;
3° het totale bedrag van de door de werkgever toegekende koopkrachtpremies mag niet meer bedragen dan 750 euro per werknemer;
4° de keuze voor koopkrachtpremies op papieren drager wordt geregeld via een collectieve arbeidsovereenkomst. Kan een dergelijke overeenkomst op het niveau van de onderneming niet worden gesloten bij gebrek aan een vakbondsafvaardiging of gaat het om een personeelscategorie waarvoor het niet de gewoonte is dat deze door zulke overeenkomst wordt beoogd, dan wordt de keuze voor koopkrachtpremies op een papieren drager geregeld door een individuele schriftelijke overeenkomst. In dit geval is paragraaf 3, eerste lid, 3°, niet van toepassing.]8
[9 In geval van uitreiking van de koopkrachtpremie na 31 december 2023 wordt deze, in afwijking van artikel 21, eerste lid, gekoppeld aan de periode waarin het recht op de premie ontstaat op grond van de overeenkomst, bedoeld in het tweede lid.]9
----------
(1)<Ingevoegd bij KB 2020-07-15/03, art. 1, 213; Inwerkingtreding : 17-07-2020>
(2)<W 2020-07-31/16, art. 2, 214; Inwerkingtreding : 17-07-2020>
(3)<KB 2020-12-28/04, art. 6, 217; Inwerkingtreding : 31-12-2020>
(4)<KB 2021-07-21/01, art. 1, 221; Inwerkingtreding : 01-08-2021>
(5)<KB 2021-07-21/01, art. 2, 221; Inwerkingtreding : 01-08-2021>
(6)<KB 2021-12-19/01, art. 1, 223; Inwerkingtreding : 31-12-2021>
(7)<KB 2022-11-22/01, art. 3, 235; Inwerkingtreding : 01-12-2022>
(8)<KB 2023-04-23/01, art. 1, 239; Inwerkingtreding : 01-05-2023>
(9)<KB 2023-12-18/05, art. 1, 245; Inwerkingtreding : 31-12-2023>
(10)<KB 2024-06-02/05, art. 4, 252; Inwerkingtreding : 01-07-2024>
```

### rsz-royal-decree-1969 p-140429cdeb48216b26b267fa (cited by lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Art. 20.<KB 2004-04-27/31, art. 1, 120; Inwerkingtreding : 01-01-2003> § 1. De voordelen in natura worden geschat tegen een in euro uitgedrukt bedrag dat met hun courante waarde overeenstemt.
§ 2. Er wordt evenwel afgeweken van § 1 voor de hiernavolgende voordelen in natura :
1° kost en, wanneer de werknemer niet over een huis of verschillende woonvertrekken beschikt, inwoning worden als volgt geschat :
Eerste maaltijd (ontbijt) : 0,55 euro;
Tweede maaltijd (hoofdmaaltijd) : 1,09 euro;
Derde maaltijd (avondmaal) : 0,84 euro;
Inwoning (per dag) : 0,74 euro.
2° [1 het voordeel van het persoonlijk gebruik van een kosteloos ter beschikking gestelde vaste of mobiele PC, tablet, vaste of mobiele internetaansluiting, mobiele telefoon of vast of mobiel telefoonabonnement wordt forfaitair vastgesteld op :
a) 72 EUR per jaar voor een kosteloos ter beschikking gestelde vaste of mobiele PC;
b) 36 EUR per jaar voor een kosteloos ter beschikking gestelde tablet of een mobiele telefoon;
c) 60 EUR per jaar voor een kosteloos ter beschikking gestelde vaste of mobiele internetaansluiting; indien er meerdere abonnementen zijn, wordt dit bedrag slechts éénmaal in rekening gebracht;
d) 48 EUR per jaar voor een kosteloos ter beschikking gesteld vast of mobiel telefoonabonnement.]1
----------
(1)<KB 2018-02-07/07, art. 1, 198; Inwerkingtreding : 01-01-2018>
```

### rsz-royal-decree-1969 p-45c406120bd821f8a5a285e7 (context by lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Art. 21. <KB 2001-06-10/60, art. 4, 098; Inwerkingtreding : 01-01-2003> Het loon is gekoppeld aan de periode waarop het betrekking heeft. De sommen die betaald worden bij het verstrijken van een semester of van een jaar en waarvan het bedrag geen 20 pct. van de andere lonen voor dat semester of dat jaar te boven gaat, worden evenwel gekoppeld aan het kwartaal gedurende welke zij betaald worden of aan het laatste kwartaal waarin arbeidsdagen voorkomen.
De door artikel 19, § 2, 2°, als loon beschouwde vergoedingen worden gekoppeld aan de door deze vergoedingen gedekte periode. De vergoeding bedoeld bij artikel 19, § 2, 2°, c), wordt geacht een periode te dekken die ingaat onmiddellijk na het verstrijken van de opzeggingstermijn of van de periode die wordt gedekt door de vergoeding bedoeld bij artikel 19, § 2, 2°, a). De vergoeding bedoeld bij artikel 19, § 2, 2°, d), wordt, vanaf de datum van de beëindiging van de dienstbetrekking geacht een periode te dekken gelijk aan het quotiënt van de deling met als deeltal het totaal bedrag van de vergoeding betaald door de werkgever en als deler het normaal bedrag van het loon van de laatste volledige maand waarin arbeidsdagen voorkomen.
Het in artikel 19, § 1, tweede lid, bedoelde percentage wordt, hetzij elk kwartaal, hetzij op het ogenblik dat de vergoeding is verschuldigd, gevoegd bij de bedragen en voordelen die het loon uitmaken.
Het loon voor de prestaties bedoeld in de artikelen 14 en 15 van het koninklijk besluit van 10 juni 2001 tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels is gekoppeld aan de dag waarop de inhaalrust genomen wordt.
```

### rsz-royal-decree-1969 p-d55a6c89da9a5d2e403de7b4 (context by lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder "de wet" de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.
```

### rsz-royal-decree-1969 p-6185e1d8e3c6196925cadc90 (cited by lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Art. 1bis.[1 Voor de toepassing van de wet en van dit besluit wordt verstaan onder leerling, elke persoon die in het kader van een alternerende opleiding door een overeenkomst verbonden is met een werkgever, met uitzondering van de leerovereenkomst, bedoeld in artikel 3, 6°, en van de arbeidsovereenkomst.
Voor de toepassing van het eerste lid wordt verstaan onder alternerende opleiding, elke situatie die beantwoordt aan alle volgende voorwaarden samen :
1° de opleiding bestaat uit een deel dat uitgevoerd wordt op de werkvloer en een deel dat uitgevoerd wordt binnen of op initiatief en onder de verantwoordelijkheid van een onderwijs- of opleidingsinstelling; deze twee onderdelen beogen samen de uitvoering van één enkel opleidingsplan, zijn daarom op elkaar afgestemd en wisselen elkaar geregeld af;
2° de opleiding leidt tot een beroepskwalificatie;
3° het deel dat uitgevoerd wordt op de werkvloer voorziet op jaarbasis een gemiddelde arbeidsduur van minstens 20 uren per week, zonder rekening te houden met de feest- en vakantiedagen;
4° het deel dat uitgevoerd wordt binnen of op initiatief en onder de verantwoordelijkheid van een onderwijs- of opleidingsinstelling, omvat op jaarbasis :
- minstens 240 lesuren voor de jongeren die onderworpen zijn aan de deeltijdse leerplicht in toepassing van de wet van 29 juni 1983 betreffende de leerplicht;
- minstens 150 lesuren voor de jongeren die niet onderworpen zijn aan de leerplicht in toepassing van voornoemde wet van 29 juni 1983,
waarbij het aantal uren berekend kan worden naar rato van de totale duur van de opleiding;
de lesuren waarvoor de leerling eventueel van een vrijstelling geniet, toegekend door de voormelde onderwijs- of opleidingsinstelling, zijn begrepen in de 240 of 150 uren;
5° de beide delen van de opleiding worden uitgevoerd in het kader van en worden gedekt door één enkele overeenkomst waarbij de werkgever en de leerling betrokken partij zijn;
de opleiding kan worden uitgevoerd in het kader van meerdere opeenvolgende overeenkomsten op voorwaarde dat (1) de minima van de opleidingsuren binnen de onderwijs- of opleidingsinstelling het aantal bedoeld in punt 4 bereiken en dat (2) het volledige traject, bestaand uit verschillende opeenvolgende overeenkomsten, gegarandeerd en gecontroleerd wordt door de operator die verantwoordelijk is voor de opleiding;
6° de in 5° bedoelde overeenkomst voorziet een financiële bezoldiging voor de leerling die ten laste is van de werkgever en die beschouwd moet worden als een loon voor de toepassing van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<Ingevoegd bij KB 2014-06-29/21, art. 1, 176; Inwerkingtreding : 01-07-2015. Zie ook art. 3>
```

### rsz-royal-decree-1969 p-c424468e1643dea8a25f1f9d (context by lk-de47108d-97c3-4a51-9fb2-8ba31937c103)

```text
Art. 1ter. [1 Voor de toepassing van dit besluit wordt verstaan onder "provinciaal of plaatselijk bestuur", het bestuur bedoeld in artikel 1, § 1, vierde lid, van de wet.]1
----------
(1)<Ingevoegd bij KB 2017-03-15/07, art. 1, 189; Inwerkingtreding : 01-01-2017>
HOOFDSTUK I. - Toepassingsgebied.
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context by lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, § 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, § 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (cited by lk-f33dfd11-6b4d-457b-886c-d28f27dd2a04)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

