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
  "seconds": 17.1,
  "detail": "run by the remote factory executor at 606717b61716be963bbdce00ee953b55e0d2a2d8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 8.5,
  "detail": "run by the remote factory executor at 606717b61716be963bbdce00ee953b55e0d2a2d8"
 }
]
```

## lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c

- inputSha256: `84ae0d0b738a0850c458cc9da9d2373c1013021a97b999f452555d66cac7c8e5`
- dependencyDigests: `{}`
- passages: brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6a99fa788cb4d2418dfb6fcd (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-25428e904880ffac285b217c (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-836b329444c6108bb751674c (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-6c8fe7553485afb497c37a37 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-2ab4bbef3a0bc34d9536efa4 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-757c592bf15353b75c1f9f09 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-470e225771e99474dc5ffa15 (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-e8f1d06b6d9570c3fbbf0afa (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-c6ee3ae67817e82cdcc296f0 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-0751ae05edb8f84ad187c0db (context), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-fe2aa46caee05496187bbdf7 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-38e1f34dccaab145f18c3283 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1d1b5280e369e0b2e0b13704 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1bf95df9c7645498b0f1d041 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-61e0b2fe9401e92b4d4c3984 (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1b75a4eea255ee87f4f2f51e (cited), brussels-roadworks-delegation-ministerial-decree-2019-04-04/p-1df1cf17a6d90d8a1cdb4b28 (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c","kind":"reference","title":"Brussels ministerial decree of 4 April 2019: the Director-General of Brussels Economie et Emploi (Brussels regional public service) receives delegated powers and signature to grant or refuse, commit and pay, refuse as inadmissible or unfounded, and recover the flat-rate compensation aids for businesses affected by works on the public road under arts. 84 to 86 of the ordinance of 3 May 2018 and the government decree of 14 February 2019","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-25428e904880ffac285b217c","quote":"Vu l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique, les articles 84 "},{"id":"e2","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-25428e904880ffac285b217c","quote":"relatif � l'indemnisation forfaitaire des commerces impact�s par un chantier en voirie publique ;"},{"id":"e3","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-2ab4bbef3a0bc34d9536efa4","quote":"Art. 3. Pour la d�cision d'octroi ou de refus des aides en ex�cution et en application des articles 84 � 86 l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral."},{"id":"e4","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-6c8fe7553485afb497c37a37","quote":"1� \" le Directeur g�n�ral \" : le Directeur g�n�ral de Bruxelles Economie et Emploi du Service public r�gional de Bruxelles ;"},{"id":"e5","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-c6ee3ae67817e82cdcc296f0","quote":"Art. 14. Le pr�sent arr�t� entre en vigueur le 4 avril 2019."},{"id":"e6","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-fe2aa46caee05496187bbdf7","quote":"Art. 12. Les comp�tences d�l�gu�es vis�es par le pr�sent arr�t� sont accord�es sous r�serve du droit d'�vocation du Ministre ayant l'Economie dans ses attributions."},{"id":"e7","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-757c592bf15353b75c1f9f09","quote":"Art. 4. Pour l'engagement et la liquidation des cr�dits affect�s � l'ex�cution et � l'application des articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e8","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-38e1f34dccaab145f18c3283","quote":"Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motiv�s par leur irrecevabilit� ou non-fond� en vertu des articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e9","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1d1b5280e369e0b2e0b13704","quote":"Art. 6. Pour la confirmation des infractions ainsi que pour la d�termination des modalit�s de contr�le et les conditions de restitutions des aides vis�es par les articles 84 � 86 de l'ordonnance du 3 mai 2018 et de l'arr�t� du 14 f�vrier 2019, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signatures est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e10","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1bf95df9c7645498b0f1d041","quote":"Art. 7. Pour l'ex�cution de la restitution des aides vis�es � l'article 6, ainsi que pour la correspondance relative � ces op�rations, d�l�gation de comp�tences et de signature est accord�e au Directeur g�n�ral, sans limitation de montant."},{"id":"e11","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-61e0b2fe9401e92b4d4c3984","quote":"Art. 8. Les d�l�gations accord�es par le pr�sent arr�t� au Directeur g�n�ral sont �galement accord�es � l'agent charg� de la suppl�ance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'emp�chement, et ce, conform�ment aux dispositions de l'article 7 de l'arr�t� du 25 mars 1999."},{"id":"e12","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1b75a4eea255ee87f4f2f51e","quote":"Art. 9. Lorsque le Directeur g�n�ral utilise les comp�tences d�l�gu�es par le pr�sent arr�t�, il fait pr�c�der la mention de son grade et sa signature de la formule \" Au nom du Ministre \"."},{"id":"e13","sourceId":"brussels-roadworks-delegation-ministerial-decree-2019-04-04","passageId":"p-1df1cf17a6d90d8a1cdb4b28","quote":"Art. 10. Les comp�tences d�l�gu�es par le pr�sent arr�t� le sont �galement � tous les chefs hi�rarchiques du Directeur g�n�ral."}],"actor":{"text":"Director-General of Brussels Economie et Emploi (and, under arts. 8 and 10, the deputy and hierarchical superiors).","evidenceIds":["e3","e4","e11","e13"]},"action":{"text":"Decides and signs, in the minister's name, on granting or refusing the flat-rate compensation aids for businesses affected by road works, on committing and paying the credits, on refusing applications as inadmissible or unfounded, on confirming infringements and on recovering aids.","evidenceIds":["e1","e2","e3","e7","e8","e9","e10","e12"]},"exceptions":[{"text":"The minister responsible for the economy keeps a right to take over (evocation).","evidenceIds":["e6"]}],"timing":[{"text":"In force from 4 April 2019 (art. 14).","evidenceIds":["e5"]}],"limitations":["Research package rq-4a6da5b183e0814dd1bda2196d4889a4.","Package rq-4a6da5b183e0814dd1bda2196d4889a4 assigns only the preamble passage; arts. 2 to 10, 12 and 14 are cited as context. Art. 11 (the Director-General may sub-delegate in writing, with notice to the ministers and the Court of Audit) was read and is not used.","Source brussels-roadworks-delegation-ministerial-decree-2019-04-04: Justel French text (NUMAC 2021041400, published 17 May 2021). The archived HTML renders accented characters as U+FFFD; quotes keep the extracted characters.","Relevance for Flie is indirect: the aid goes to affected shops, not to the contractor; a company working for or near shopkeepers can only point them to the competent service. The conditions and amounts of the aid are in arts. 84-86 of the ordinance and the decree of 14 February 2019, not read here.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition rejected by Opus; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."]}
```

## lk-0ef33276-41d0-40ab-91b7-fd31debe5504

- inputSha256: `a19aec49ea2b8c36c92d66ecb504286e656fbce07e1b42b0ab4af0ed27f4ba31`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-851fce94a7bf3246faa99108 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-0ef33276-41d0-40ab-91b7-fd31debe5504","kind":"amendment","title":"Environmental enforcement decree of 23 May 2025 (Omgevingshandhavingsbesluit, annex 3, art. 1, 1°, as amended by art. 41 of the decree of 1 October 2026, from 11 December 2026): 'titel IX' of the decree of 5 April 1995 on general provisions of environmental policy (DABM) is inserted next to title III, so that the new air-quality title of the DABM is added to the regulation that provision lists","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"ART 41. (vanaf 2026-12-11)"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd."},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"The Flemish Government, amending annex 3 to its decree of 23 May 2025 on environmental enforcement.","evidenceIds":["e2"]},"action":{"text":"Inserts 'titel IX' between 'titel III' and 'van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid' in art. 1, 1° of annex 3.","evidenceIds":["e2"]},"timing":[{"text":"The insertion applies from 11 December 2026 (arts. 41 and 42).","evidenceIds":["e1","e3"]}],"limitations":["The Omgevingshandhavingsbesluit of 23 May 2025 is not archived in the repository: what annex 3 regulates (for example which regulations, supervisors or sanctions it covers) and the full wording of its art. 1, 1° were not read, so the practical effect on a construction or field-service company (for example which breaches of air-quality rules can be enforced or fined, and by whom) is not established. The report to the Government (explanatory text, passage p-c3af29cf6dc2c24a108e7783, not law) says annex 3 entered into force on 1 April 2026.","Title IX of the DABM (inserted, according to the legal-basis section, by a decree of 13 May 2026) was not archived or read.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions.","The Omgevingshandhavingsbesluit is now archived (flemish-environmental-enforcement-government-decree-2025-05-23; proposition lk-a2bb7b4e): annex 3, art. 1 lists the rules for which municipal restoration authorities (municipal and intermunicipal staff, the mayor) are competent for class 2 and 3 installations, non-classified installations and offences in the open field; the Codex version from 11 December 2026 reads '1° titel III titel IX van het decreet van 5 april 1995', so title IX is added to that list.","Update, 9 December 2026: the DABM, including title IX, is now archived (`flemish-dabm-decree-1995`); the limitation above saying title IX was not archived or read is out of date. See lk-e9081024-305b-422d-8f49-63dfcd29dfc4 and the report flemish-dabm-decree-1995.md."]}
```

## lk-34697d72-1185-4770-b41e-efe8c92e208a

- inputSha256: `adc32ddbb09ffc313fcf6929dc06018bcdba27fad84d3e67b2b601c28ff72279`
- dependencyDigests: `{}`
- passages: adaptation-premium-ministerial-decree-2019/p-4855936c24e7a91a93bcc71c (context), adaptation-premium-ministerial-decree-2019/p-d254c4433ceb01432c4aa148 (cited), adaptation-premium-ministerial-decree-2019/p-c2291de8d7b8b7e663483410 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-34697d72-1185-4770-b41e-efe8c92e208a","kind":"financial","title":"Flemish adaptation premium ministerial decree (2019), art. 6: where the application concerns an existing or new care dwelling (zorgwoning) under art. 4.2.4 of the Flemish Spatial Planning Code, the premium for the care dwelling is calculated on the cost of the works 'mentioned in article 6 of this decree' (a self-reference in the archived text; presumably the eligible works of art. 5) whether they concern the main housing unit, the subordinate housing unit or both","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"adaptation-premium-ministerial-decree-2019","passageId":"p-d254c4433ceb01432c4aa148","versionId":"1367041","versionStart":"2019-06-01","quote":"Als de aanvraag betrekking heeft op een bestaande of een nieuwe zorgwoning met toepassing van artikel 4.2.4 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009"},{"id":"e2","sourceId":"adaptation-premium-ministerial-decree-2019","passageId":"p-d254c4433ceb01432c4aa148","versionId":"1367041","versionStart":"2019-06-01","quote":"wordt de tegemoetkoming voor de zorgwoning berekend op de kostprijs van de werkzaamheden, vermeld in artikel 6 van dit besluit, ongeacht of de werkzaamheden betrekking hebben op de hoofdwooneenheid of op de ondergeschikte wooneenheid, of op beide samen."}],"actor":{"text":"Applicant for the Flemish adaptation premium for a care dwelling (main unit with a subordinate unit for an older person), for example the client of a renovation contractor.","evidenceIds":["e1"]},"action":{"text":"The premium for the care dwelling is calculated on the cost of the works 'mentioned in article 6 of this decree' (presumably the eligible works listed in art. 5; see limitations), irrespective of which housing unit the works concern.","evidenceIds":["e2"]},"conditions":[{"text":"The application concerns an existing or new care dwelling within the meaning of art. 4.2.4 of the Flemish Spatial Planning Code of 15 May 2009.","evidenceIds":["e1"]}],"limitations":["Source: Flemish ministerial decree of 26 February 2019 on the conditions of the adaptation premium (aanpassingspremie), Codex Vlaanderen open-data JSON archived with SHA-256 d12c0821…; the passage's own article version is used.","In-force status on 9 December 2026 not verified: the Flemish adaptation premium is understood to have been integrated into Mijn VerbouwPremie under other rules (date and transitional rules not checked here); this decree may now govern only older applications or have been amended or repealed after the archived version.","Extraction/drafting anomaly: the text refers to the works 'mentioned in article 6 of this decree', i.e. to itself; the list of eligible works is in art. 5 (context passage p-fa01aa29f3df68c358ce4c47, version from 25 July 2022: bathroom, toilet, stairlift, grab rails, automated doors, ramps, widening doors, levelling floors, safe stairs, a separate unit for the 65-plus person). The reference was not resolved against the Belgian Official Gazette text.","Premium amounts, ceilings and income conditions are in the Besluit Vlaamse Codex Wonen van 2021 (arts. 5.196 to 5.207), which was not read for this claim.","Research proposition rejected by Opus: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-40607c35-6cd6-4774-9450-860dff434c8e

- inputSha256: `de231ec776f3e74df4a283fd1711929a830ab9ec675a8d39a8f7b6d5d50337b0`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-567b2133b12a2204ce04e989 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-b6421ecf9b4749c9fd9549ba (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-320cfcfa2d92a60e752a3688 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-1e784e4c92e42ce37f2befa9 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-8e4e9c2364a21f1ef45e9a50 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-851fce94a7bf3246faa99108 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-34ff4f1999c948f908f13343 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-cbe3e41d64ed0c33404d98da (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-40607c35-6cd6-4774-9450-860dff434c8e","kind":"threshold","title":"Ambient air limit values for particulate matter (VLAREM II annex 2.5.3.1, as replaced by art. 28 and annex 1 of the decree of 1 October 2026, from 11 December 2026): to be attained by 11 December 2026, PM10 50 µg/m3 daily (at most 35 exceedances a calendar year) and 40 µg/m3 annual, PM2.5 25 µg/m3 annual; to be attained by 1 January 2030, PM10 45 µg/m3 daily (at most 18 exceedances) and 20 µg/m3 annual, PM2.5 25 µg/m3 daily (at most 18 exceedances) and 10 µg/m3 annual; these are ambient standards for zones, not emission or site limits","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-8e4e9c2364a21f1ef45e9a50","versionStart":"2026-12-11","quote":"PM2,5\n1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden\nkalenderjaar | 10 µg/m³\nPM10\n1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden\nkalenderjaar | 20 μg/m3"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-851fce94a7bf3246faa99108","versionStart":"2026-12-11","quote":"Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt"},{"id":"e5","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-34ff4f1999c948f908f13343","versionStart":"2026-12-11","quote":"PM2,5\nkalenderjaar | 25 µg/m³\nPM10\n1 dag | 50 μg/m3 | mag niet vaker dan 35 keer per kalenderjaar worden overschreden\nkalenderjaar | 40 μg/m3"},{"id":"e6","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-b6421ecf9b4749c9fd9549ba","versionStart":"2026-12-11","quote":"ART 28. (vanaf 2026-12-11)"},{"id":"e7","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Environmental quality standard for ambient air in the Flemish Region; addressed to the environment and the authorities that assess and manage air quality, not directly to a company.","evidenceIds":["e1"]},"action":{"text":"Sets limit values for the protection of human health for PM10 and PM2.5, in two tables with attainment dates of 11 December 2026 and 1 January 2030.","evidenceIds":["e1","e2","e4"]},"timing":[{"text":"Annex 2.5.3.1 is replaced from 11 December 2026 (arts. 28 and 42).","evidenceIds":["e6","e7"]},{"text":"Table 2 values are to be attained by 11 December 2026; table 1 values by 1 January 2030.","evidenceIds":["e2","e4"]}],"quantities":[{"text":"By 1 January 2030: PM2.5 25 µg/m3 as a daily value not to be exceeded more than 18 times a calendar year and 10 µg/m3 as calendar-year value; PM10 45 µg/m3 daily (at most 18 exceedances) and 20 µg/m3 calendar-year.","evidenceIds":["e2","e3"]},{"text":"By 11 December 2026: PM2.5 25 µg/m3 calendar-year; PM10 50 µg/m3 daily (at most 35 exceedances a calendar year) and 40 µg/m3 calendar-year.","evidenceIds":["e4","e5"]}],"limitations":["These are ambient-air limit values assessed by the Flemish Environment Agency (VMM) at sampling points representative of zones; they are not emission limits for a construction site, yard or crusher and not workplace exposure limits (see the definition of air in lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e). Flie must not compare a site's own dust measurement with them or claim compliance.","The extracted table is flattened (the 2030 daily rows read 'mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden'); the reading above follows the obvious order of the table. Read the official annex before using any value. Other pollutants in the tables (NO2, SO2, benzene, CO, lead, arsenic, cadmium, nickel, benzo(a)pyrene) and the ozone, critical-level and average-exposure sections were read but not proposed.","The dust-deposition standards of annex 2.5.2 (lk-95df0a2e-0e40-435f-a276-1c1d9bb3726c) and the asbestos standard of annex 2.5.1 (lk-b6d9ee0b-f63f-439e-898a-57c7c49076de) are not replaced by this decree.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e

- inputSha256: `bbca5dcb00d2f3d2dc7b95db8df696a3f6712214993f72150b094adf9b5e173d`
- dependencyDigests: `{}`
- passages: flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7639db3215d3d9d6563feb16 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-d94155f88de956bb924113cc (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-7ee85cd1a6cdf5056db532c5 (cited), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-abe61b33f1ef1f0216e24513 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-c90ed5593e03d4c2b486bac3 (context), flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01/p-045547985e3d7e305a6b281d (cited)

```json
{"schemaVersion":"1.1.0","id":"lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e","kind":"definition","title":"Definition of air for the air-quality standards and policy tasks of VLAREM II part 2 (art. 1.1.2, definition 21°, as replaced by art. 1 of the decree of 1 October 2026, from 11 December 2026): 'lucht' is outdoor air in the troposphere, excluding places defined in 'artikel III.1-1.2, eerste lid' of the Codex on well-being at work where health and safety provisions at the workplace apply and to which members of the public normally have no access","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-d94155f88de956bb924113cc","versionStart":"2026-12-11","quote":"worden de definities “LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)” vervangen door wat volgt:"},{"id":"e2","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-7ee85cd1a6cdf5056db532c5","versionStart":"2026-12-11","quote":"21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;"},{"id":"e3","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-d94155f88de956bb924113cc","versionStart":"2026-12-11","quote":"ART 1. (vanaf 2026-12-11)"},{"id":"e4","sourceId":"flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01","passageId":"p-045547985e3d7e305a6b281d","versionStart":"2026-12-11","quote":"Dit besluit treedt in werking op 11 december 2026."}],"actor":{"text":"Definition in VLAREM II art. 1.1.2 for part 2 (environmental quality standards and policy tasks for air); it addresses no one directly and governs where the air-quality standards are assessed.","evidenceIds":["e1","e2"]},"action":{"text":"Defines 'lucht' (air) as outdoor air in the troposphere.","evidenceIds":["e2"]},"exceptions":[{"text":"Excluded are places defined in 'artikel III.1-1.2, eerste lid' of the Codex on well-being at work of 28 April 2017 where workplace health and safety provisions apply and to which members of the public normally have no access.","evidenceIds":["e2"]}],"timing":[{"text":"The new definitions block replaces the previous one from 11 December 2026 (arts. 1 and 42).","evidenceIds":["e3","e4"]}],"limitations":["The cited provision 'artikel III.1-1.2, eerste lid' does not appear in the archived Codex on well-being at work (`wellbeing-at-work-code-2017`); the workplace definition is in art. III.1-1, first paragraph, whose second paragraph excludes, among others, temporary or mobile construction sites from title III.1. Whether the exclusion in definition 21° covers a construction site, a yard or a depot therefore cannot be settled from the text; a human must check the reference and the authentic Gazette text.","The previous definition (VLAREM II art. 1.1.2, archived `flemish-vlarem-ii-1995`, definition 22°) already excluded workplaces in buildings of the undertaking or establishment and other places on its premises to which workers have access and the public normally has none; the change is mainly a new formulation by reference to the Codex.","The exclusion means the ambient-air standards of annex 2.5.3.1 are not assessed at such workplaces; it says nothing about occupational exposure limits for dust, asbestos or exhaust fumes, which follow the Codex on well-being at work. Flie must not present ambient-air values as workplace or worker-exposure limits.","Source: Flemish Government decree of 1 October 2026 (Belgian Official Gazette 1 December 2026, numac 2026008291) as archived from Codex Vlaanderen open data (SHA-256 2e85b545…6594c), plain text without version IDs. On the archive date (9 December 2026) Codex lists the operative articles under 'TOEKOMSTIGE ARTIKELVERSIES' with '(vanaf 2026-12-11)'; the authentic Gazette text and any correction or later amendment were not verified.","Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."]}
```

## lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270

- inputSha256: `56b8cadaaedfca4a7f7feb8924b25dee5e32604d9a2f7e039b4a27fb2c4f2b00`
- dependencyDigests: `{}`
- passages: brussels-roadworks-decree-2019-gazette-annexes/p-4a2ae72016dec3d3deb5df04 (context), brussels-roadworks-decree-2019-gazette-annexes/p-83fb80ef806ce6b35bc6a99f (cited), brussels-roadworks-decree-2019-gazette-annexes/p-a7f55fe594409945144b87ef (context), brussels-roadworks-decree-2019-gazette-annexes/p-29abf55df057efdf82a02a94 (context), brussels-roadworks-decree-2019-gazette-annexes/p-0c4d8ab0b61a42375adbc5ae (cited), brussels-roadworks-decree-2019-gazette-annexes/p-c9b1619366e665f504fdf46b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270","kind":"obligation","title":"Brussels road-works decree of 4 April 2019, art. 8 (entry into force deferred by art. 49, par. 2, 2°, a)): the authority competent for road authorisations and concessions, parking permits, concessions and reservations, night-work authorisations, police orders limiting or banning traffic, supplementary traffic regulations and decisions imposing vehicle routes uploads those adopted after the decree's entry into force into the IT system (Osiris)","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"L’autorité compétente pour adopter les décisions suivantes charge"},{"id":"e2","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"dans le système informatique les décisions adoptées après l’entrée en"},{"id":"e3","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"1° Les autorisations et les concessions de voirie;"},{"id":"e4","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"2° Les permis et les concessions de stationnement;"},{"id":"e5","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"3° Les réservations de stationnement;"},{"id":"e6","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"4° Les autorisations de travail de nuit;"},{"id":"e7","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"5° Les ordonnances de police limitant ou interdisant la circulation en"},{"id":"e8","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"6° Les règlements complémentaires sur la circulation routière;"},{"id":"e9","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-83fb80ef806ce6b35bc6a99f","quote":"7° Toute décision imposant le respect d’itinéraires automobiles"},{"id":"e10","sourceId":"brussels-roadworks-decree-2019-gazette-annexes","passageId":"p-0c4d8ab0b61a42375adbc5ae","quote":"a) L’article 8, relatif aux autres décisions à charger dans le système"}],"actor":{"text":"Authority competent to adopt the listed decisions (the passage does not name the authorities).","evidenceIds":["e1"]},"action":{"text":"Upload the listed decisions adopted after the decree's entry into force into the IT system.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Decisions covered: road authorisations and concessions; parking permits, concessions and reservations; night-work authorisations; police orders on traffic; supplementary traffic regulations; decisions imposing vehicle routes.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]}],"timing":[{"text":"Art. 8 enters into force on a date still to be set.","evidenceIds":["e10"]}],"limitations":["Research package rq-a4b295691c8d6d286db00a0294be2349. Source brussels-roadworks-decree-2019-gazette-annexes: Belgian Official Gazette of 29 April 2019, since 10 December 2026 an excerpt of that issue (PDF pages 220 to 266: the charging-points decree of 28 March 2019, the road-works decree and its annexes 1 to 6), extracted from PDF in two columns (French left, Dutch right, joined on one extracted line). The evidence was first read in the whole issue (SHA-256 b7257ce8…) and was rebound to the excerpt on 10 December 2026: new hash and passage IDs, same wording, every quote checked again as an exact substring. The Brussels government decree of 4 April 2019 executing the ordinance of 3 May 2018 on works on the public road is printed on Gazette pages 41246-41263. Quotes are fragments of the French column; the Dutch column on the same lines is the equally authentic Dutch text. The extraction renders m² as 'm_'.","A duty of authorities, not of contractors; it shows that parking reservations, night-work authorisations and police traffic orders are decisions separate from the site permit. Art. 8 is not in force (see the commencement limitation), so a contractor cannot assume those decisions are visible in Osiris.","Under art. 7, par. 2 (p-4a2ae72016dec3d3deb5df04, read as context), anyone may, after electronic identification, consult issued permits, art. 8 decisions, the annex 5 information and any diversions and signage plan once loaded.","The Justel consolidation archived as brussels-road-works-implementing-decree-2019-04-04 (French) shows the same wording without amendment markers; amendments after that archive, and the consolidated Dutch text, were not checked.","Commencement, checked on 10 December 2026: art. 49, § 2, 2°, of the decree leaves art. 8, Book II, title 4 (coordination of sites, arts. 16 to 18) and art. 33 to enter into force 'à une date à déterminer ultérieurement', and art. 49, § 1, 1°, does the same for Book II, title 4 of the ordinance of 3 May 2018. Justel's list of implementing decrees of the decree of 4 April 2019 (source brussels-road-works-implementing-decree-2019-04-04-implementing-decrees-list: only the three special-powers decrees 2020/002, 2020/034 and 2020/048 on the temporary permit regime) and of the ordinance (source brussels-public-road-works-ordinance-2018-implementing-decrees-list: eleven decrees, the newest of 18 June 2025, published 1 July 2025) name no decree that brings these provisions into force. On those lists, as read on 10 December 2026, arts. 8, 16 to 18 and 33 of the decree and the ordinance's coordination title are not in force. Both lists are secondary sources; a commencement decree published but not yet linked by Justel cannot be ruled out.","No executable rule. Empty collections do not imply that no conditions, exceptions, timing or quantities exist. Research proposition rejected by Opus; verify the original Gazette text in both languages, later amendments and the provisions of the ordinance it executes before any use."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6a99fa788cb4d2418dfb6fcd (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Signatures
Bruxelles, le 4 avril 2019.
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
D. GOSUIN
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-25428e904880ffac285b217c (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Préambule
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale chargé de l'Economie,
Vu la loi spéciale du 12 janvier 1989 relative aux Institutions bruxelloises, l'article 40, § 1er ;
Vu l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique, les articles 84 à 86 ;
Vu l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 18 juillet 2000 portant règlement de son fonctionnement et réglant la signature des actes du Gouvernement, les articles 5, 8°, et 10 ;
Vu l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique ;
Considérant l'ordonnance organique du 23 février 2006 portant les dispositions applicables au budget, à la comptabilité et au contrôle ;
Considérant l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
Considérant l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 13 juillet 2006 relatif au contrôle administratif et budgétaire ainsi qu'à l'établissement du budget ;
Considérant l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 19 octobre 2006 portant sur les acteurs financiers ;
Considérant l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 21 mars 2018 portant le statut administratif et pécuniaire des agents du Ministère de la Région de Bruxelles-Capitale, les articles 23 et 24 ;
Considérant que les Ministres du Gouvernement de la Région de Bruxelles-Capitale peuvent déléguer aux fonctionnaires généraux du Service public régional de Bruxelles certaines de leurs compétences ;
Considérant que le Ministre peut autoriser les fonctionnaires généraux, pour autant qu'il en donne connaissance, à déléguer ces compétences et à les laisser sous-déléguer aux agents statutaires et contractuels soumis à son autorité hiérarchique ;
Considérant que pour remplir la mission de manière efficace, dynamique et orientée vers le client, la délégation de décision et de signature sur le plan opérationnel aux fonctionnaires généraux est indispensable ;
Considérant que pour les mêmes raisons, il est indiqué aux fonctionnaires généraux de sous-déléguer leurs compétences, jusqu'au niveau le plus fonctionnel ;
Considérant que les décisions déléguées doivent toujours être prises dans les limites et le respect des conditions et des modalités fixées dans la réglementation afférente, arrêtée par le Gouvernement de la Région de Bruxelles-Capitale,
Arrête :
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-836b329444c6108bb751674c (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Liens
https://www.ejustice.just.fgov.be/eli/arrete/2019/04/04/2021041400/justel Copier le lien
Image de la publication officielle
PDF version consolidée
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-6c8fe7553485afb497c37a37 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 2. Pour l'application du présent arrêté, l'on entend par :
1° " le Directeur général " : le Directeur général de Bruxelles Economie et Emploi du Service public régional de Bruxelles ;
2° " l'ordonnance du 3 mai 2018 " : l'ordonnance du 3 mai 2018 relative aux chantiers en voirie publique ;
3° " l'arrêté du 25 mars 1999 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 25 mars 1999 relatif aux délégations de signature en matières financières accordées aux fonctionnaires généraux du Ministère de la Région de Bruxelles-Capitale ;
4° " l'arrêté du 14 février 2019 " : l'arrêté du Gouvernement de la Région de Bruxelles-Capitale du 14 février 2019 relatif à l'indemnisation forfaitaire des commerces impactés par un chantier en voirie publique.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-2ab4bbef3a0bc34d9536efa4 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 3. Pour la décision d'octroi ou de refus des aides en exécution et en application des articles 84 à 86 l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-757c592bf15353b75c1f9f09 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 4. Pour l'engagement et la liquidation des crédits affectés à l'exécution et à l'application des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-470e225771e99474dc5ffa15 (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Article 1er. Le présent arrêté s'applique à Bruxelles Economie et Emploi du Service public régional de Bruxelles, chargé de l'exécution des compétences relatives à l'économie, visée par l'article 6, § 1er, VI, tels que modifié à ce jour.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-e8f1d06b6d9570c3fbbf0afa (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 13. Le présent arrêté est communiqué au Ministre ayant les Finances et le Budget dans ses attributions, ainsi qu'au Ministre ayant la Fonction publique dans ses attributions, et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-c6ee3ae67817e82cdcc296f0 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 14. Le présent arrêté entre en vigueur le 4 avril 2019.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-0751ae05edb8f84ad187c0db (context by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 11. Le Directeur général peut déléguer tout ou partie des compétences qui lui ont été déléguées par le présent arrêté, et ce, conformément aux dispositions de l'arrêté du 25 mars 1999.
La délégation a lieu par le biais d'un acte écrit que le Directeur général communique sans délai au Ministre ayant l'Economie dans ses attributions ainsi qu'au Ministre ayant les Finances et le Budget dans ses attributions, au Ministre ayant la Fonction publique dans ses attributions et à la Cour des Comptes.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-fe2aa46caee05496187bbdf7 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 12. Les compétences déléguées visées par le présent arrêté sont accordées sous réserve du droit d'évocation du Ministre ayant l'Economie dans ses attributions.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-38e1f34dccaab145f18c3283 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 5. Pour les refus de demandes en obtention ou en liquidation des aides motivés par leur irrecevabilité ou non-fondé en vertu des articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1d1b5280e369e0b2e0b13704 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 6. Pour la confirmation des infractions ainsi que pour la détermination des modalités de contrôle et les conditions de restitutions des aides visées par les articles 84 à 86 de l'ordonnance du 3 mai 2018 et de l'arrêté du 14 février 2019, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signatures est accordée au Directeur général, sans limitation de montant.
On entend par confirmation de l'infraction, la décision du Directeur général par laquelle l'existence d'une infraction est reconnue.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1bf95df9c7645498b0f1d041 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 7. Pour l'exécution de la restitution des aides visées à l'article 6, ainsi que pour la correspondance relative à ces opérations, délégation de compétences et de signature est accordée au Directeur général, sans limitation de montant.
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-61e0b2fe9401e92b4d4c3984 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 8. Les délégations accordées par le présent arrêté au Directeur général sont également accordées à l'agent chargé de la suppléance de la fonction du titulaire ou qui le remplace en cas d'absence temporaire ou d'empêchement, et ce, conformément aux dispositions de l'article 7 de l'arrêté du 25 mars 1999.
En cas d'absence temporaire ou d'empêchement, l'agent concerné indique au-dessus de la mention de son grade et de sa signature, la formule " pour le Directeur général, absent ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1b75a4eea255ee87f4f2f51e (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 9. Lorsque le Directeur général utilise les compétences déléguées par le présent arrêté, il fait précéder la mention de son grade et sa signature de la formule " Au nom du Ministre ".
```

### brussels-roadworks-delegation-ministerial-decree-2019-04-04 p-1df1cf17a6d90d8a1cdb4b28 (cited by lk-06e60156-3f1a-4bd5-ad5b-ccb2483a0d1c)

```text
Art. 10. Les compétences déléguées par le présent arrêté le sont également à tous les chefs hiérarchiques du Directeur général.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-1e784e4c92e42ce37f2befa9 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 40. (vanaf 2026-12-11)
In artikel 6, punt 5°, b) van het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, gewijzigd bij de besluiten van de Vlaamse Regering van 1 maart 2013, 18 maart 2016 en 3 mei 2019, wordt de zinsnede “de wet van 28 december 1964 betreffende de bestrijding van de luchtverontreiniging” vervangen door “titel V, hoofdstuk 6 en titel IX van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid”.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-8e4e9c2364a21f1ef45e9a50 (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 41. (vanaf 2026-12-11)
In artikel 1, 1° van Bijlage 3 bij het besluit van de Vlaamse Regering van 23 mei 2025 over de omgevingshandhaving wordt tussen de zinsnede “titel III” en de zinsnede “van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid” de zinsnede “titel IX” ingevoegd.
BIJLAGE 1 (vanaf 2026-12-11)
Vervanging van bijlage 2.5.3.1 bij het besluit van de Vlaamse Regering tot wijziging van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne
Bijlage 2.5.3.1. Luchtkwaliteitsnormen
Afdeling 1. Grenswaarden voor de bescherming van de gezondheid van de mens
Tabel 1. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 1 januari 2030 moeten zijn bereikt
middelingstijd | grenswaarde
PM2,5
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 25 μg/m3 overschreden
kalenderjaar | 10 µg/m³
PM10
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 45 μg/m3 overschreden
kalenderjaar | 20 μg/m3
stikstofdioxide (NO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 200 μg/m3 overschreden
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 µg/m3 overschreden
kalenderjaar | 20 μg/m3
zwaveldioxide (SO2)
1 uur | mag niet vaker dan 3 keer per kalenderjaar worden 350 μg/m3 overschreden
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-851fce94a7bf3246faa99108 (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 50 μg/m3 overschreden
kalenderjaar | 20 μg/m3
benzeen
kalenderjaar | 3,4 μg/m3
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) | 10 mg/m3
1 dag | mag niet vaker dan 18 keer per kalenderjaar worden 4 mg/m3 overschreden
lood (Pb)
kalenderjaar | 0,5 μg/m3
arseen (As)
kalenderjaar | 6,0 ng/m³
cadmium (Cd)
kalenderjaar | 5,0 ng/m³
nikkel (Ni)
kalenderjaar | 20 ng/m³
benzo(a)pyreen
kalenderjaar | 1,0 ng/m³
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 2. Grenswaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
middelingstijd | grenswaarde
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-c90ed5593e03d4c2b486bac3 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
Artikel 10
10. Artikel 10, lid 1, tweede alinea, van richtlijn (EU) 2024/2881 schrijft voor dat lidstaten waarvan het grondgebied groter is dan 10.000 km² maar niet groter dan 100.000 km², ten minste één monitoringsupersite op een ruraleachtergrondlocatie instellen. Deze verplichting wordt niet hernomen in het ontworpen besluit.
In omzetting van artikel 10, lid 4, van richtlijn (EU) 2024/2881, bepaalt het ontworpen artikel 2.5.2.2.4, § 1, tweede lid, van titel II van het VLAREM:
“De Vlaamse Milieumaatschappij mag met de andere gewesten en/of met een of meer aangrenzende lidstaten van de Europese Unie samenwerken om een of meer bijkomende, gezamenlijke monitoringsupersites op stedelijkeachtergrondlocaties of rurale achtergrondlocaties in te stellen.”
Teneinde in een correcte omzetting van richtlijn (EU) 2024/2881 te voorzien, dient er daarbij over te worden gewaakt dat op het grondgebied van het Koninkrijk België minstens één monitoringsupersite op een ruraleachtergrondlocatie wordt ingesteld, al dan niet in samenwerking met andere bevoegde overheden.
Artikelen 43 tot 46
11. De artikelen 43 tot 46 dienen te worden vernummerd tot de artikelen 40 tot 43.
Bijlage 6
12. Verscheidene bepalingen van richtlijn (EU) 2024/2881 bevatten machtigingen aan de Europese Commissie. Dergelijke bepalingen behoeven, omwille van hun aard zelf, geen omzetting in de interne rechtsorde. Bovendien kan het omzetten van dergelijke bepalingen ten onrechte de indruk wekken dat de bevoegdheden van de Commissie worden ingeperkt door de ontworpen bepalingen, wat de rechtszekerheid niet ten goede komt.
In dit verband dient te worden gewezen op de hiernavolgende passage onder punt B van de ontworpen bijlage 2.5.3.6 bij titel II van het VLAREM (bijlage 6 bij het ontwerp):
“De Europese Commissie kan vereisen dat er een verslag wordt opgesteld en wordt ingediend dat de gelijkwaardigheid van de methode, overeenkomstig het eerste lid van dit punt aantoont.
Bij de beoordeling van de aanvaardbaarheid van het in het tweede lid van dit punt bedoelde verslag, verwijst de Europese Commissie naar haar richtsnoeren inzake het aantonen van gelijkwaardigheid. Als de Vlaamse Milieumaatschappij tussentijdse factoren heeft gebruikt om bij benadering tot gelijkwaardigheid te komen, wordt het feit dat er bij benadering sprake is van gelijkwaardigheid bevestigd of gewijzigd aan de hand van die richtsnoeren.”
Het verdient aanbeveling deze passage om te werken, zodat ze wordt benaderd vanuit het perspectief van de Vlaamse Milieumaatschappij.
TOEKOMSTIGE ARTIKELVERSIES
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-045547985e3d7e305a6b281d (cited by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 42. (vanaf 2026-12-11)
Dit besluit treedt in werking op 11 december 2026.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7639db3215d3d9d6563feb16 (context by lk-0ef33276-41d0-40ab-91b7-fd31debe5504, lk-40607c35-6cd6-4774-9450-860dff434c8e, lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 43. (vanaf 2026-12-11)
De Vlaamse minister, bevoegd voor de omgeving en de natuur, is belast met de uitvoering van dit besluit.
```

### adaptation-premium-ministerial-decree-2019 p-4855936c24e7a91a93bcc71c (context by lk-34697d72-1185-4770-b41e-efe8c92e208a)

```text
Het agentschap vraagt de inkomensgegevens rechtstreeks op bij de bevoegde dienst van de Federale Overheidsdienst Financiën.
Ambtenaren van de Europese Unie of andere internationale organisaties leggen de attesten voor, uitgaande van hun werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld.
Aanvragers die in het buitenland werken leggen in voorkomend geval het buitenlandse aanslagbiljet voor waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld.
```

### adaptation-premium-ministerial-decree-2019 p-d254c4433ceb01432c4aa148 (cited by lk-34697d72-1185-4770-b41e-efe8c92e208a)

```text
Als de aanvraag betrekking heeft op een bestaande of een nieuwe zorgwoning met toepassing van artikel 4.2.4 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt de tegemoetkoming voor de zorgwoning berekend op de kostprijs van de werkzaamheden, vermeld in artikel 6 van dit besluit, ongeacht of de werkzaamheden betrekking hebben op de hoofdwooneenheid of op de ondergeschikte wooneenheid, of op beide samen.
```

### adaptation-premium-ministerial-decree-2019 p-c2291de8d7b8b7e663483410 (context by lk-34697d72-1185-4770-b41e-efe8c92e208a)

```text
Dit besluit treedt in werking op 1 juni 2019.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-567b2133b12a2204ce04e989 (context by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 27. (vanaf 2026-12-11)
In hetzelfde besluit, het laatst gewijzigd bij het ministerieel besluit van 29 april 2025, wordt afdeling 2.5.7, die bestaat uit artikel 2.5.7.1 tot en met 2.5.7.4, opgeheven.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-b6421ecf9b4749c9fd9549ba (cited by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 28. (vanaf 2026-12-11)
Bijlage 2.5.3.1 van het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011 en gewijzigd bij het besluit van de Vlaamse Regering van 16 december 2016, wordt vervangen door de bijlage die als bijlage 1 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-320cfcfa2d92a60e752a3688 (context by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
ART 29. (vanaf 2026-12-11)
Bijlage 2.5.3.2 bij hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 14 januari 2011, wordt vervangen door de bijlage die als bijlage 2 bij dit besluit is gevoegd.
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-34ff4f1999c948f908f13343 (cited by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
PM2,5
kalenderjaar | 25 µg/m³
PM10
1 dag | 50 μg/m3 | mag niet vaker dan 35 keer per kalenderjaar worden overschreden
kalenderjaar | 40 μg/m3
stikstofdioxide (NO2)
1 uur | 200 μg/m3 | mag niet vaker dan 18 keer per kalenderjaar worden overschreden
kalenderjaar | 40 μg/m3
zwaveldioxide (SO2)
1 uur | 350 μg/m3 | mag niet vaker dan 24 keer per kalenderjaar worden overschreden
1 dag | 125 μg/m3 | mag niet vaker dan 3 keer per kalenderjaar worden overschreden
benzeen
kalenderjaar | 5 μg/m3
koolmonoxide (CO)
hoogste 8uurgemiddelde van een dag (1) | 10 mg/m3
lood (Pb)
kalenderjaar | 0,5 μg/m3
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag.
Tabel 3. Streefwaarden voor de bescherming van de gezondheid van de mens die uiterlijk op 11 december 2026 moeten zijn bereikt
arseen (As)
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-cbe3e41d64ed0c33404d98da (context by lk-40607c35-6cd6-4774-9450-860dff434c8e)

```text
kalenderjaar | 6,0 ng/m³
cadmium (Cd)
kalenderjaar | 5,0 ng/m³
nikkel (Ni)
kalenderjaar | 20 ng/m³
benzo(a)pyreen
kalenderjaar | 1,0 ng/m³
Afdeling 2. Streefwaarden en langetermijndoelstellingen voor ozon
A. Definities en criteria
De geaccumuleerde blootstelling aan ozon boven een drempel van 40 deeltjes per miljard (AOT40), uitgedrukt in (μg/m3) × uur, staat voor het gesommeerde verschil tussen de uurconcentraties boven 80 μg/m³ (= 40 deeltjes per miljard) en 80 μg/m³ over een bepaalde periode, waarbij uitsluitend de uurwaarden worden gebruikt die elke dag tussen 8 uur en 20 uur Midden-Europese tijd worden gemeten.
B. Streefwaarden voor ozon
doelstelling | middelingstijd | streefwaarde
bescherming van de gezondheid van de mens | hoogste 8uurgemiddelde van een dag(1) | mag, gemiddeld over drie jaar, niet vaker dan 18 dagen per 120 μg/m3 kalenderjaar worden overschreden(2) (3)
bescherming van de vegetatie | mei tot en met juli | AOT40 (berekend op 18 000 μg/m3 × u gemiddeld over basis van 5 jaar(2) uurwaarden)
(1) De hoogste 8-uurgemiddelde concentratie per dag wordt bepaald door analyse van de voortschrijdende gemiddelden over perioden van 8 uur, die ieder uur worden berekend op basis van de uurwaarden. Elk gemiddelde over 8 uur dat zo wordt berekend, telt voor de dag waarop de periode van 8 uur eindigt. Dat wil zeggen dat de eerste berekeningsperiode voor een bepaalde dag loopt van 17 uur op de dag daarvoor tot 1 uur op die dag. De laatste berekeningsperiode loopt van 16 uur tot 24 uur op die dag. (2) Als de 3- of 5-jaargemiddelden niet op basis van een volledige en ononderbroken reeks jaargegevens kunnen worden vastgesteld, is het vereiste minimumaantal jaargegevens voor de controle op de naleving van de streefwaarden voor ozon als volgt: - voor de streefwaarde voor de bescherming van de gezondheid van de mens: geldige gegevens over één jaar; - voor de streefwaarde voor bescherming van de vegetatie: geldige gegevens over drie jaar. (3) Tot en met 1 januari 2030 mag 120 μg/m3, gemiddeld over drie jaar, niet vaker dan 25 dagen per kalenderjaar worden overschreden.
C. Langetermijndoelstellingen voor ozon (O3) die uiterlijk op 1 januari 2050 moeten zijn bereikt
doelstelling | middelingstijd | langetermijndoelstelling
bescherming van de gezondheid van de mens | hoogste 8-uurgemiddelde van een dag gedurende een kalenderjaar | 100 μg/m3, mag niet vaker dan op 3 dagen per kalenderjaar worden overschreden (99e percentiel)
bescherming van de vegetatie | mei tot en met juli | AOT40 (berekend op basis van uurwaarden)
Afdeling 3. Kritieke niveaus voor de bescherming van de vegetatie en de natuurlijke ecosystemen
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-d94155f88de956bb924113cc (cited by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
ART 1. (vanaf 2026-12-11)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 september 2025, worden de definities “LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)” vervangen door wat volgt:
“DEFINITIES LUCHTVERONTREINIGING: MILIEUKWALITEITSNORMEN EN BELEIDSTAKEN (DEEL 2)
1° agglomeratie: een verstedelijkte zone met een bevolking van meer dan 250.000 inwoners of, in geval van een bevolking van 250.000 inwoners of minder, met een door de Vlaamse Milieumaatschappij vast te stellen bevolkingsdichtheid per km²;
2° alarmdrempel: een niveau waarboven een kortstondige blootstelling risico’s inhoudt voor de gezondheid van de bevolking als geheel;
3° antropogene emissie: emissie in de atmosfeer van verontreinigende stoffen door menselijke activiteiten;
4° AOT40: het gesommeerde verschil, uitgedrukt in (μg/m3).uur, tussen de uurconcentraties boven 80 μg/m3 (= 40 deeltjes per miljard) en 80 μg/m3 over een bepaalde periode. Alleen de uurwaarden worden gebruikt die elke dag tussen 8 en 20 uur Midden-Europese tijd worden gemeten;
5° arseen, cadmium, lood, nikkel en benzo(a)pyreen: het totale gehalte aan die elementen en verbindingen in de PM10-fractie;
6° beoordeling: een methode die wordt gebruikt om een niveau te meten, te berekenen, te voorspellen of te ramen;
7° beoordelingsdrempel: het niveau dat bepaalt welk beoordelingsregime moet worden gebruikt voor de beoordeling van de luchtkwaliteit;
8° bijdragen van natuurlijke bronnen: emissies van verontreinigende stoffen die niet direct of indirect zijn veroorzaakt door menselijke activiteiten, met inbegrip van natuurverschijnselen, zoals vulkanische uitbarstingen, seismische activiteiten, geothermische activiteiten, bosbranden, stormen, zeezout als gevolg van verstuivend zeewater of de atmosferische opwerveling of verplaatsing van natuurlijke deeltjes uit droge regio’s;
9° concentratiedoelstelling voor gemiddelde blootstelling: een niveau van de gemiddelde-blootstellingsindex dat moet worden bereikt met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen;
10° gemiddelde-blootstellingsindex (GBI): een gemiddeld niveau dat wordt bepaald op basis van metingen op stedelijkeachtergrondlocaties, verspreid over de territoriale eenheid voor gemiddelde blootstelling, of, als die territoriale eenheid geen stedelijk gebied omvat, op ruraleachtergrondlocaties, en dat de blootstelling van de bevolking weergeeft en wordt gebruikt om te controleren of aan de verplichting om de gemiddelde blootstelling te verminderen en aan de concentratiedoelstelling voor de gemiddelde blootstelling voor die territoriale eenheid is voldaan;
11° grenswaarde: een niveau dat op basis van wetenschappelijke kennis wordt vastgesteld met als doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen, en dat binnen een bepaalde termijn moet worden bereikt en, als het eenmaal is bereikt, niet meer mag worden overschreden;
12° immissieniveau of immissieconcentratie: de concentratie van een bepaalde stof in de omgevingslucht op een bepaalde plaats, als resultante van verschillende bronnen, inclusief natuurlijke en meteorologische verspreidingskarakteristieken;
13° inadembaar stof: de inadembare fractie van stof, namelijk de deeltjes die tot in de alveolen van de longen doordringen. Die fractie wordt gedefinieerd als de cumulatieve lognormale verdeling met een aerodynamische mediane diameter van 4,25 μm en een geometrische standaardafwijking van 1,5;
14° indicatieve metingen: metingen die hetzij met regelmatige tussenpozen gedurende een kalenderjaar, hetzij door middel van aselecte bemonstering worden gedaan om de niveaus vast te stellen overeenkomstig gegevenskwaliteitsdoelstellingen die minder strikt zijn dan die waaraan vaste metingen moeten voldoen;
15° informatiedrempel: een niveau waarboven kortstondige blootstelling een gezondheidsrisico inhoudt voor bijzonder gevoelige bevolkingsgroepen en kwetsbare groepen en waarbij een onmiddellijke en toereikende informatievoorziening noodzakelijk is;
16° internationale zeevaart: reizen over zee en in de kustwateren door vaartuigen van alle vlaggen, uitgezonderd vissersvaartuigen, die vertrekken van het grondgebied van het ene land en aankomen op het grondgebied van een ander land;
17° kritiek niveau: een niveau waarboven directe ongunstige gevolgen kunnen optreden voor sommige receptoren, zoals bomen, andere planten of natuurlijke ecosystemen, maar niet voor de mens;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-7ee85cd1a6cdf5056db532c5 (cited by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
18° landings- en startcyclus: de cyclus die het taxiën na landing en voor vertrek, starten, opstijgen, aanvliegen en landen en alle andere manoeuvres van het vliegtuig die plaatsvinden onder een hoogte van 3000 voet, omvat;
19° langetermijndoelstelling: een niveau dat op lange termijn moet worden bereikt, behalve als dat door proportionele maatregelen niet kan worden bereikt, met het doel de gezondheid van de mens en het milieu een doeltreffende bescherming te bieden;
20° LRTAP-verdrag: het verdrag betreffende grensoverschrijdende luchtverontreiniging over lange afstand, gedaan te Genève op 13 november 1979;
21° lucht: de buitenlucht in de troposfeer, met uitsluiting van plaatsen als gedefinieerd in artikel III.1-1.2, eerste lid van de Codex over het welzijn op het werk van 28 april 2017, waarop bepalingen over gezondheid en veiligheid op de arbeidsplaats van toepassing zijn en waartoe leden van het publiek gewoonlijk geen toegang hebben;
22° luchtverontreinigingshotspots: locaties binnen een zone met de hoogste concentraties waaraan de bevolking waarschijnlijk direct of indirect wordt blootgesteld gedurende een periode die significant is in verhouding tot de middelingstijd van de grenswaarden of de streefwaarden, ook als het verontreinigingsniveau sterk wordt beïnvloed door de emissies uit bronnen van zware verontreiniging, zoals nabijgelegen drukke en overbelaste wegen, één industriële bron of een industriegebied met veel bronnen, havens, luchthavens, intensieve verwarming van woningen, of een combinatie daarvan;
23° modelleringstoepassing: toepassing van een modelleringssysteem, opgevat als een keten van modellen en submodellen, met inbegrip van alle noodzakelijke inputgegevens, en de eventuele naverwerking;
24° monitoringsupersite: een meetstation op een stedelijkeachtergrondlocatie of ruraleachtergrondlocatie dat meerdere bemonsteringspunten combineert om langetermijngegevens over verschillende verontreinigende stoffen te verzamelen;
25° niveau: de concentratie van een verontreinigende stof in de lucht of de depositie daarvan op oppervlakken binnen een bepaalde tijd;
26° objectieve raming: informatie over het concentratie- of depositieniveau van een specifieke verontreinigende stof die door een analyse van deskundigen is verkregen en die het gebruik van statistische instrumenten kan omvatten;
27° oxidatief potentieel van zwevende deeltjes: een maat voor het vermogen van zwevende deeltjes om potentiële doelmoleculen te oxideren;
28° ozonprecursoren: stoffen die bijdragen tot de vorming van ozon in de onderste luchtlagen;
29° percentielwaarde Xq: de waarde die op de volgende wijze wordt berekend uit de waarden die over het hele jaar worden gemeten: alle werkelijk gemeten waarden, afgerond op de eenheid van 1 μg/m³, behalve voor de parameters waarvoor een grenswaarde < 5 μg/m³ is voorgeschreven, in welk geval er wordt afgerond op 0,01 μg/m³, worden op een rij gezet en voor elk meetpunt in de volgorde van grootte: X1 ≤ X2 ≤ X3 ≤ .....≤ Xk ≤ ..... ≤ Xn-1 ≤ Xn. Het q-percentiel is de waarde van het element met volgnummer k, waarbij k berekend wordt met de volgende formule: k = q x n, waarbij:
a) q = 0,98 voor het 98ste percentiel, 0,50 voor het 50ste percentiel, enzovoort;
b) n = het aantal werkelijk gemeten waarden.
De berekende waarde van k wordt afgerond op het meest nabijgelegen gehele getal. De percentielwaarde wordt maar als geldig beschouwd als ten minste 75% van de mogelijke waarden beschikbaar zijn en voor het bewuste meetpunt zo veel mogelijk gelijk over de hele referentieperiode zijn verdeeld;
30° PM2,5: zwevende deeltjes die een op grootte selecterende inlaat, zoals gedefinieerd in de referentiemethode voor bemonsteren en meten van PM2,5 NBN EN 12341 passeren met een efficiëntiegrens van 50% bij een aerodynamische diameter van 2,5 μm;
31° PM10: zwevende deeltjes die een op grootte selecterende inlaat, zoals gedefinieerd in de referentiemethode voor bemonsteren en meten van PM10 NBN EN 12341, passeren met een efficiëntiegrens van 50% bij een aerodynamische diameter van 10 µm;
32° polycyclische aromatische koolwaterstoffen: organische verbindingen die bestaan uit ten minste twee versmolten aromatische ringen die volledig uit koolstof en waterstof bestaan;
33° ruimtelijke representativiteit: een beoordelingsbenadering waarbij de meetgegevens over de luchtkwaliteit die op een bemonsteringspunt waargenomen zijn, representatief zijn voor een duidelijk afgebakend geografisch gebied, voor zover het verschil tussen de meetgegevens binnen dat gebied en de meetgegevens die op het bemonsteringspunt waargenomen zijn, een vooraf bepaald tolerantieniveau niet overschrijdt;
34° ruraleachtergrondlocaties: plaatsen in landelijke gebieden met een lage bevolkingsdichtheid waar de niveaus representatief zijn voor de blootstelling van de rurale bevolking in het algemeen, de vegetatie en de natuurlijke ecosystemen;
```

### flemish-vlarem-ii-air-quality-amendment-decree-2026-10-01 p-abe61b33f1ef1f0216e24513 (context by lk-ac5fdc0b-8ca4-4187-83f3-e5e1487a326e)

```text
35° stedelijkeachtergrondlocaties: plaatsen in stedelijke en voorstedelijke gebieden waar de niveaus representatief zijn voor de blootstelling van de stedelijke bevolking in het algemeen;
36° stikstofoxiden: de som van het totale aantal volumedelen per miljard (ppbv) van stikstofmonoxide (NO) en stikstofdioxide (NO2), uitgedrukt in massaconcentratie-eenheden van stikstofdioxide (µg/m³);
37° stof: deeltjes van om het even welke vorm, structuur of dichtheid die in de gasfase onder bemonsteringscondities verstrooid zijn en die kunnen worden opgevangen door filtering onder specifiek omschreven omstandigheden na representatieve bemonstering van het gas dat moet worden geanalyseerd, en die vóór de filter en op de filter achterblijven;
38° streefwaarde: een niveau dat op basis van wetenschappelijke kennis is vastgesteld met het doel schadelijke gevolgen voor de gezondheid van de mens of het milieu te vermijden, te voorkomen of te verminderen en dat voor zover mogelijk binnen een bepaalde termijn moet worden bereikt;
39° territoriale eenheid voor gemiddelde blootstelling: een deel van het grondgebied van het Vlaams Gewest dat door de Vlaamse Milieumaatschappij is aangewezen om de gemiddelde-blootstellingsindex te bepalen, en dat overeenkomt met een NUTS 1- of NUTS 2-regio als vermeld in Verordening (EG) nr. 1059/2003 van het Europees Parlement en de Raad of een combinatie van twee of meer aangrenzende NUTS 1- of NUTS 2-regio’s, op voorwaarde dat hun totale gecombineerde omvang kleiner is dan het gehele grondgebied van die lidstaat en niet groter dan 85.000 km²;
40° totaal gasvormig kwik: elementaire kwikdamp (HG°) en reactief gasvormig kwik, namelijk in water oplosbare kwikverbindingen met een voldoende hoge dampdruk om in de gasfase te bestaan;
41° totale depositie: de totale massa aan verontreinigende stoffen die binnen een gegeven gebied en gegeven tijdspanne van de atmosfeer wordt overgebracht naar oppervlakten zoals bodem, vegetatie, water of gebouwen;
42° ultrafijne deeltjes: deeltjes met een diameter van minder dan of gelijk aan 100 nm, waarbij ultrafijne deeltjes worden gemeten als deeltjesaantalconcentratie per kubieke centimeter voor een groottebereik met een ondergrens van 10 nm en voor een groottebereik zonder beperking voor de bovengrens;
43° vaste metingen: metingen die gedurende ten minste één kalenderjaar op vaste locaties worden uitgevoerd op bemonsteringspunten, hetzij continu, hetzij door aselecte bemonstering, om de niveaus te bepalen overeenkomstig de desbetreffende gegevenskwaliteitsdoelstellingen;
44° verplichtingen om de gemiddelde blootstelling te verminderen: een procentuele vermindering van de gemiddelde blootstelling van de bevolking, uitgedrukt als een gemiddelde-blootstellingsindex, van een territoriale eenheid voor gemiddelde blootstelling, die wordt vastgesteld met het doel de schadelijke gevolgen voor de gezondheid van de mens te verminderen, die binnen een bepaalde termijn moet worden bereikt en die niet meer mag worden overschreden als die eenmaal bereikt is;
45° vluchtige organische stoffen, afgekort VOS: organische stoffen van antropogene en biogene bronnen, uitgezonderd methaan, die onder invloed van zonlicht door reactie met stikstofoxiden fotochemische oxidanten kunnen produceren;
46° zone: een door de Vlaamse Milieumaatschappij afgebakend gedeelte van het grondgebied van het Vlaams Gewest met het oog op de beoordeling en het beheer van de luchtkwaliteit;
47° zwarte koolstof: koolstofhoudende aerosolen die door lichtabsorptie worden gemeten;
48° zwaveloxiden (SOX): alle zwavelverbindingen die worden uitgedrukt als zwaveldioxide, waaronder zwaveldioxide (SO2), zwaveltrioxide (SO3), zwavelzuur (H2SO4) en gereduceerde zwavelverbindingen, zoals waterstofsulfide (H2S), mercaptanen en dimethylsulfiden.”.
```

### brussels-roadworks-decree-2019-gazette-annexes p-4a2ae72016dec3d3deb5df04 (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
§ 2. Les impétrants, pour les chantiers qui les concernent, et les § 2. De verzoekers, voor de bouwplaatsen die hen aanbelangen, en de
administrateurs de voirie disposent d’un droit de consultation complet wegbestuurders beschikken over een volledig recht tot raadpleging van
des données, informations et documents chargés dans le système de gegevens, informatie en documenten die in het informaticasysteem
informatique. worden geladen.
Toute personne dispose, moyennant identification électronique préa- Elke persoon beschikt, middels een voorafgaande elektronische
lable, d’un droit de consultation limité aux données, informations et identificatie, over een recht tot raadpleging beperkt tot de volgende
documents suivants une fois ceux-ci chargés dans le système informa- gegevens, informatie en documenten eens ze in het informaticasysteem
tique : zijn geladen:
1° Les autorisations d’exécution de chantier délivrées; 1° De verstrekte uitvoerings-vergunningen;
2° Les décisions visées à l’article 8 du présent arrêté; 2° De in artikel 8 bedoelde beslissingen van dit besluit;
3° Les informations et la fiche descriptive visées à l’annexe 5, titre I 3° De in bijlage 5, titel I en II, van dit besluit, bedoelde informatie en
et II, du présent arrêté; beschrijvende fiche;
4° Le cas échéant, les déviations et le plan de signalisation. 4° Desgevallend de omleidingen en het signalisatieplan.
```

### brussels-roadworks-decree-2019-gazette-annexes p-83fb80ef806ce6b35bc6a99f (cited by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
Art. 8. Autres décisions à charger Art. 8. Andere beslissingen die opgeladen moeten worden
L’autorité compétente pour adopter les décisions suivantes charge De autoriteit die bevoegd is om de volgende beslissingen aan te
dans le système informatique les décisions adoptées après l’entrée en nemen laadt de aangenomen beslissingen in het informaticasysteem na
vigueur du présent arrêté : de inwerkingtreding van dit besluit;
1° Les autorisations et les concessions de voirie; 1° Verkeersvergunningen en -concessies;
2° Les permis et les concessions de stationnement; 2° Parkeervergunningen en -concessies;
3° Les réservations de stationnement; 3° Parkeerreserveringen;
4° Les autorisations de travail de nuit; 4° Vergunningen voor nachtarbeid;
5° Les ordonnances de police limitant ou interdisant la circulation en 5° Politiebevelen tot beperking of verbieding van het wegverkeer;
voirie;
6° Les règlements complémentaires sur la circulation routière; 6° Aanvullende voorschriften betreffende het wegverkeer;
41250 MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD
7° Toute décision imposant le respect d’itinéraires automobiles 7° Elke beslissing die respect voor autowegen oplegt (uitzonderlijke
(convois exceptionnels, permis d’environnement, etc.). konvooien, milieuvergunningen, enz.).
```

### brussels-roadworks-decree-2019-gazette-annexes p-a7f55fe594409945144b87ef (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
Art. 9. Redevance Art. 9. Heffing
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-29abf55df057efdf82a02a94 (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
§ 1er. L’ordonnance du 3 mai 2018 relative aux chantiers en voirie § 1. De ordonnantie van 3 mei 2018 betreffende de bouwplaatsen op
publique entre en vigueur le 1er octobre 2019, sauf en ce qui concerne de openbare weg treedt in werking op 1 oktober 2019, behalve de
les dispositions suivantes, qui entreront en vigueur à une date à volgende bepalingen, die op een later te bepalen datum in werking
déterminer ultérieurement : zullen treden:
1° Dans le livre II, le titre 4, relatif à la coordination des chantiers; 1° in boek II, titel 4, betreffende de coördinatie van de werven;
er
2° Dans le livre II, titre 5, chapitre 1 , section 1re, la sous-section 4, 2° In boek II, titel 5, hoofdstuk 1, sectie 1, ondersectie 4 betreffende de
relative à la possibilité de délégation à la Commission; mogelijkheid tot delegatie aan de Commissie;
3° L’article 45, relatif à la demande d’autorisation modificative 3° artikel 45, betreffende de vergunningsaanvraag ingediend door
introduite par un impétrant non coordonné; een niet-gecoördineerde verzoeker;
4° L’article 62, relatif à l’identification du matériel; 4° artikel 62, betreffende de identificatie van het materieel;
5° Le livre VI, relatif aux recours; 5° Boek V, betreffende het beroep;
6° L’article 80, § 4, alinéa 2; relatif à l’avertissement de l’administra- 6° artikel 80, § 4, alinea 2 ; betreffende de verwittiging van de
teur et de la Commission lors du chargement dans le système bestuurder en de Commissie tijdens de gegevensinvoer in het informa-
informatique d’un avertissement ou d’un procès-verbal; ticasysteem van een verwittiging of een proces-verbaal;
7° L’article 91 en ce qu’il abroge, dans l’ordonnance du 3 juillet 2008 7° Artikel 91 in zoverre dat het in de ordonnantie van 3 juli 2008
relative aux chantiers en voirie : betreffende de bouwplaatsen op de openbare weg wordt ingetrokken:
a) le titre 3, relatif à la coordination des chantiers; a) titel 3, betreffende de coördinatie van bouwterreinen;
b) le livre V relatif aux recours. b) Boek V met betrekking tot beroepen.
er
```

### brussels-roadworks-decree-2019-gazette-annexes p-0c4d8ab0b61a42375adbc5ae (cited by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
§ 2. Le présent arrêté entre en vigueur le 1 octobre 2019, sauf en ce § 2. Het huidige besluit treedt in werking op 1 oktober 2019, behalve
qui concerne les dispositions suivantes : wat betreft volgende bepalingen:
1° Dans l’article 39, § 1er, le point 1° et le point 2°, a), entrent en 1° in artikel 39, § 1, punt 1° en punt 2°, a), treden in werking op
vigueur le 1er décembre 2020; 1 december 2020;
2° Les dispositions suivantes entreront en vigueur à une date à 2° de volgende bepalingen zullen in werking treden op een later te
déterminer ultérieurement : bepalen datum:
a) L’article 8, relatif aux autres décisions à charger dans le système a) Artikel 8, betreffende andere beslissingen op te laden in het
informatique; informaticasysteem;
b) Dans le livre II, le titre 4, relatif à la coordination des chantiers; b) In boek II, titel 4, betreffende de coördinatie van werven;
c) L’article 33, relatif à l’identification du matériel; c) Artikel 33, betreffende de identificatie van het materieel;
d) L’article 46, § 2, 2°. d) Artikel 46, § 2, 2°.
```

### brussels-roadworks-decree-2019-gazette-annexes p-c9b1619366e665f504fdf46b (context by lk-eae1d8c0-5ea3-4b68-80d4-51dbde697270)

```text
Art. 50. Le Ministre ayant la Mobilité dans ses attributions est Art. 50. De minister bevoegd voor Mobiliteit is belast met de
chargé de l’exécution du présent arrêté. uitvoering van dit besluit.
Bruxelles, le 4 avril 2019. Brussel, 4 april 2019.
Pour le Gouvernement de la Région de Bruxelles-Capitale : Voor de Brusselse Hoofdstedelijke Regering :
Le Ministre-Président du Gouvernement de la Région de Bruxelles- De Minister-President van de Brusselse Hoofdstedelijke Regering,
Capitale chargé des Pouvoirs locaux, du Développement territorial, bevoegd voor Plaatselijke Besturen, Territoriale Ontwikkeling, Stede-
de la Politique de la Ville, des Monuments et Sites, des Affaires lijk Beleid, Monumenten en Landschappen, Studentenaangelegen-
étudiantes, du Tourisme, de la Fonction publique, de la Recherche heden, Toerisme, Openbaar Ambt, Wetenschappelijk Onderzoek en
scientifique et de la Propreté publique, Openbare Netheid,
R. VERVOORT R. VERVOORT
Le Ministre du Gouvernement de la Région de Bruxelles-Capitale, De Minister van de Brusselse Hoofdstedelijke Regering,
chargé de la Mobilité et des Travaux publics, bevoegd voor mobiliteit en Openbare Werken,
P. SMET P. SMET
MONITEUR BELGE — 29.04.2019 — BELGISCH STAATSBLAD 41263
0
1
23345416784191  241691
2 4 141840 84314430
12191

```

