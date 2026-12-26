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
  "seconds": 13.0,
  "detail": "run by the remote factory executor at 0f04f0e1eff7ad036408e3fd82dd30d5f0504ded"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.6,
  "detail": "run by the remote factory executor at 0f04f0e1eff7ad036408e3fd82dd30d5f0504ded"
 }
]
```

## lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0

- inputSha256: `fd216280949856c4af7860565481e6d4566de60e8b39fab7087dcc44f93cfbb0`
- dependencyDigests: `{}`
- passages: flemish-housing-code-government-decree-2021/p-eaa14a3f4a6c7ac98fb2a050 (context), flemish-housing-code-government-decree-2021/p-8766af3aa769387cdb5a193f (cited), flemish-housing-code-government-decree-2021/p-4059d463074fcf7abe516f16 (context), flemish-housing-code-government-decree-2021/p-be05a0ba324973c518970bd0 (context), flemish-housing-code-government-decree-2021/p-21d00fb02717166c79faaa29 (cited), flemish-housing-code-government-decree-2021/p-5222f89cc173a4b940c73992 (context), flemish-housing-code-government-decree-2021/p-5bcf9fe1b16efe9d9485009b (cited), flemish-housing-code-government-decree-2021/p-725a7450bb705e8d4032ede0 (context), flemish-housing-code-government-decree-2021/p-fdbaf5e204db0564f26c2650 (context), flemish-housing-code-government-decree-2021/p-53073646041a525e53d0ce89 (cited), flemish-housing-code-government-decree-2021/p-d905fe22e86fd04ed2d58532 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0","kind":"financial","title":"Besluit Vlaamse Codex Wonen van 2021, art. 5.203 (aanpassingspremie for occupants aged 65 or over, version from 1 January 2021): the premium is 50% of the cost including VAT of the eligible adaptation works, rounded up to the next ten euros, at most €1,250 per category of works and only where at least €1,200 including VAT is invested per category; it is calculated on invoices for works by a contractor invoicing in the applicant's name under VAT royal decree no. 1 (or by a recognised local service-economy service), or for materials the applicant placed himself, dated before the application date and at most two years old on that date","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-8766af3aa769387cdb5a193f","versionId":"1412792","versionStart":"2021-01-01","quote":"Binnen de kredieten die daarvoor zijn ingeschreven op de begroting van het Vlaamse Gewest, en onder de voorwaarden, vermeld in dit hoofdstuk, wordt aan de aanvrager die daarvoor een aanvraag indient, een tegemoetkoming verleend in de kosten voor de aanpassing van de premiewoning aan de lichamelijke gesteldheid van de 65-plusser."},{"id":"e2","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-21d00fb02717166c79faaa29","versionId":"1412795","versionStart":"2021-01-01","quote":"De aanpassingswerken hebben betrekking op een of meer van de volgende categorieën:\n1° de aanpassing van de technische of sanitaire uitrusting aan de lichamelijke gesteldheid van de 65-plusser;\n2° de aanpassing van de constructieonderdelen van de woning aan de lichamelijke gesteldheid van de 65-plusser."},{"id":"e3","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-5bcf9fe1b16efe9d9485009b","versionId":"1412798","versionStart":"2021-01-01","quote":"De aanpassingspremie wordt vastgesteld op 50% van de kostprijs, inclusief btw, van de werkzaamheden die in aanmerking worden genomen conform artikel 5.200. De premie wordt afgerond naar het hogere tiental en bedraagt maximaal 1250 euro per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid. Het in aanmerking te nemen investeringsbedrag bedraagt minstens 1.200 euro, inclusief btw, per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid."},{"id":"e4","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-5bcf9fe1b16efe9d9485009b","versionId":"1412798","versionStart":"2021-01-01","quote":"De premie wordt berekend op basis van de facturen die daarvoor voorgelegd zijn, en die:\n1° betrekking hebben op werkzaamheden die uitgevoerd zijn door een aannemer, die daarvoor facturen op naam van de aanvrager aflevert conform het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of op werkzaamheden uitgevoerd door een dienst die erkend is voor de lokale diensteneconomie conform artikel 4 van het decreet van 22 december 2006 houdende de lokale diensteneconomie;\n2° betrekking hebben op de aankoop van materialen of uitrustingsgoederen die de aanvrager zelf heeft verwerkt of geplaatst en die passen binnen de werkzaamheden die in aanmerking worden genomen;\n3° dateren van voor de aanvraagdatum, en op de aanvraagdatum maximaal twee jaar oud zijn."},{"id":"e5","sourceId":"flemish-housing-code-government-decree-2021","passageId":"p-53073646041a525e53d0ce89","versionId":"1410768","versionStart":"2021-01-01","quote":"Dit besluit treedt in werking op 1 januari 2021, met uitzondering van de bepalingen waarvan de datum van inwerkingtreding bepaald wordt bij artikel 7.53 en 7.54."}],"actor":{"text":"The applicant for the adaptation premium (the occupant or the landlord of the premium dwelling); the contractor that carried out the works issues the invoices on which the premium is calculated.","evidenceIds":["e1","e4"]},"action":{"text":"The premium is calculated as 50% of the cost including VAT of the eligible adaptation works shown on the submitted invoices.","evidenceIds":["e3","e4"]},"conditions":[{"text":"The works adapt the premium dwelling in the Flemish Region to the physical condition of the occupant aged 65 or over, in one or both categories: technical or sanitary equipment, and construction elements of the dwelling.","evidenceIds":["e1","e2"]},{"text":"Invoices count if they concern works by a contractor that invoices in the applicant's name under VAT royal decree no. 1 of 29 December 1992 (or by a service recognised for the local service economy), or materials and equipment the applicant processed or placed himself that fit the eligible works.","evidenceIds":["e4"]}],"timing":[{"text":"Invoices are dated before the application date and are at most two years old on the application date.","evidenceIds":["e4"]}],"quantities":[{"text":"50% of the cost including VAT, rounded up to the next ten euros, at most €1,250 per category of adaptation works; at least €1,200 including VAT invested per category.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen consolidation of the Besluit Vlaamse Codex Wonen van 2021 (SHA-256 01d95548…3d1d32f); arts. 5.197, 5.200 and 5.203 are shown in versions from 1 January 2021 with no end date. Whether the aanpassingspremie is still open to applications on 9 December 2026, and how it relates to Mijn VerbouwPremie (title 3, chapter 1, arts. 5.186 onwards), was not verified.","The works that qualify are set by the minister (art. 5.200, second subparagraph, and art. 5.197); that ministerial list is not in this source; it is saved separately as `adaptation-premium-ministerial-decree-2019` (art. 5, version from 25 July 2022; other articles of that decree are covered by lk-34697d72 and lk-dd025dbd) and is not quoted here. The income limits of art. 5.198 and the ownership condition of art. 5.199 were read but are client-side conditions and are not part of this proposition.","Flie cannot verify the client's eligibility or a premium decision; an invoice layout that follows these conditions would be a convenience for the client, never a confirmation that the premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-01-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"Arts. 5.197, 5.200 and 5.203 are archived in versions from 1 January 2021, the day on which the Besluit Vlaamse Codex Wonen van 2021 entered into force (art. 7.52). The adaptation premium existed before under a decree of 21 December 2018, whose text is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-f10a29b6-c08b-4181-be61-1133674a9dc4

- inputSha256: `84b58827c58182a4cbfdc34e903a1a515f22579a46a6cf8433ac7d999ce96e20`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-2e21a7090a65871754578c71 (context), flemish-single-desk-premiums-decree-2022-02-04/p-888bab9fd733ad4cd2047e3a (cited), flemish-single-desk-premiums-decree-2022-02-04/p-4b34a0ed3698534a585b1cfa (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-energy-decree-2010/p-e780fc308fad666b0da5cca4 (context), flemish-energy-decree-2010/p-92ade6e0e1ac191299f2e668 (cited), flemish-energy-decree-2010/p-7879e97f303e07a246d87543 (context), flemish-energy-decree-2010/p-88287c8ca7f8844a161b441e (context), flemish-energy-decree-2010/p-468516ec0598161f706a8331 (cited), flemish-energy-decree-2010/p-a7fb04f81bac8b86c5357a5c (context), flemish-energy-decree-2010/p-9e23a406631f1739405a0ee7 (context), flemish-energy-decree-2010/p-96007c69d09fd61d224daf8b (cited), flemish-energy-decree-2010/p-fe04d8cfeaf9a1664b349d1c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f10a29b6-c08b-4181-be61-1133674a9dc4","kind":"definition","title":"Flemish single-desk premiums decree of 4 February 2022, art. 6: the Energy Decision defines 'eindfactuur' as the definitive and last invoice drawn up after delivery and installation of material or installations, 'investeerder' as the natural or legal person who finances the works and to whom the invoices are addressed, and 'uniek loket' as the single desk set up by this decree","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-888bab9fd733ad4cd2047e3a","quote":"eindfactuur: de definitieve en laatste factuur, die is opgemaakt na de levering en plaatsing van materiaal of installaties;"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-888bab9fd733ad4cd2047e3a","quote":"investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn;"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-888bab9fd733ad4cd2047e3a","quote":"uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"2° dit besluit, met uitzondering van de artikelen 11 en 21"},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-92ade6e0e1ac191299f2e668","versionId":"1552302","versionStart":"2027-01-01","quote":"eindfactuur: de definitieve en laatste factuur, die is opgemaakt na de levering en plaatsing van materiaal of installaties;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-468516ec0598161f706a8331","versionId":"1552302","versionStart":"2027-01-01","quote":"investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn"},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-96007c69d09fd61d224daf8b","versionId":"1552302","versionStart":"2027-01-01","quote":"uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022"}],"actor":{"text":"Applicants for Flemish energy premiums and contractors issuing their invoices.","evidenceIds":["e2"]},"action":{"text":"Use these definitions when reading the Energy Decision premium rules; the final invoice must be the last invoice issued after delivery and installation.","evidenceIds":["e1","e2","e3"]},"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read, so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","Relevant to invoicing: premiums can only be requested after the final invoice (art. 23) and the invoices must be addressed to the investor.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-07-01","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"],"note":"Art. 50, 2°, of the Flemish Government decree of 4 February 2022 brings the decree into force on 1 July 2022; art. 6, which inserts the three definitions in art. 1.1.1, § 2, of the Energy Decision, is not among the exceptions. The archived version of art. 1.1.1 from 1 January 2027 still holds the definitions of final invoice and investor in the same words and still defines the single desk by reference to this decree. Versions between 2022 and 20 July 2026 are not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-housing-code-government-decree-2021 p-eaa14a3f4a6c7ac98fb2a050 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
Het agentschap wordt aangeduid om de onterecht uitbetaalde tegemoetkomingen terug te vorderen. Bij terugvordering van tegemoetkomingen die ingevolge list, bedrog of valse verklaringen zijn verkregen, wordt het terug te vorderen bedrag verhoogd met de wettelijke intrest die verschuldigd is vanaf de dag van uitbetaling van de tegemoetkoming. De teruggevorderde bedragen worden conform artikel 5.2 van de Vlaamse Codex Wonen van 2021 toegewezen aan het Fonds voor de Huisvesting.
```

### flemish-housing-code-government-decree-2021 p-8766af3aa769387cdb5a193f (cited by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
Binnen de kredieten die daarvoor zijn ingeschreven op de begroting van het Vlaamse Gewest, en onder de voorwaarden, vermeld in dit hoofdstuk, wordt aan de aanvrager die daarvoor een aanvraag indient, een tegemoetkoming verleend in de kosten voor de aanpassing van de premiewoning aan de lichamelijke gesteldheid van de 65-plusser. De gerenoveerde of nieuwe premiewoning ligt in het Vlaamse Gewest.
De minister bepaalt welke aanpassingswerkzaamheden voor de tegemoetkoming in aanmerking worden genomen met toepassing van artikel 5.200. Hij kan de voorwaarden, vermeld in dit hoofdstuk, nader preciseren met detailmaatregelen en met uitvoeringsmaatregelen van bijkomende aard.
```

### flemish-housing-code-government-decree-2021 p-4059d463074fcf7abe516f16 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
Het inkomen van de 65-plusser voor wie de aanpassingswerken zijn uitgevoerd, in voorkomend geval verhoogd met het inkomen van zijn gehuwde of wettelijk samenwonende partner die de premiewoning meebewoont, mag niet meer bedragen dan:
1° 25.000 euro voor een alleenstaande;
2° 35.000 euro voor een alleenstaande met één persoon ten laste, te verhogen met 2800 euro per persoon ten laste vanaf de tweede persoon ten laste;
3° 35.000 euro voor andere personen, te verhogen met 2800 euro per persoon ten laste.
De bedragen, vermeld in het eerste lid, worden gekoppeld aan het gezondheidsindexcijfer 104,32 van oktober 2006. Ze worden jaarlijks op 1 januari aangepast aan het gezondheidsindexcijfer van de maand oktober die voorafgaat aan de aanpassing, en afgerond naar het hogere tiental.
```

### flemish-housing-code-government-decree-2021 p-be05a0ba324973c518970bd0 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
De 65-plusser heeft op de aanvraagdatum naast de premiewoning geen andere woning volledig in volle eigendom, tenzij het een ongeschikte woning betreft die hij heeft bewoond.
Als de 65-plusser bij de bewoner inwoont, is de 65-plusser een bloed- of aanverwant tot de tweede graad van de bewoner.
```

### flemish-housing-code-government-decree-2021 p-21d00fb02717166c79faaa29 (cited by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
De aanpassingswerken hebben betrekking op een of meer van de volgende categorieën:
1° de aanpassing van de technische of sanitaire uitrusting aan de lichamelijke gesteldheid van de 65-plusser;
2° de aanpassing van de constructieonderdelen van de woning aan de lichamelijke gesteldheid van de 65-plusser.
De minister bepaalt welke werken in aanmerking komen voor de aanpassingspremie.
Het agentschap kan een onderzoek ter plaatse instellen om na te gaan of de werken voldoen aan de voorwaarden die de minister daarvoor heeft gesteld en of ze effectief zijn uitgevoerd. De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de aanpassingspremie ter beschikking van het agentschap en legt ze onmiddellijk voor op eenvoudig verzoek van het agentschap.
De werkzaamheden worden uitgevoerd conform de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 en het Energiedecreet van 8 mei 2009.
```

### flemish-housing-code-government-decree-2021 p-5222f89cc173a4b940c73992 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
Het agentschap bezorgt de aanvrager binnen een maand nadat het de aanvraag heeft ontvangen, een ontvangstmelding per brief of via een elektronisch bericht, met vermelding van het verdere verloop van de procedure.
Binnen drie maanden nadat de aanvrager de documenten, vermeld in artikel 5.201, vierde lid, heeft voorgelegd, bezorgt het agentschap aan de aanvrager het overzicht van de facturen die in aanmerking worden genomen, en van de overige elementen die nuttig zijn voor de berekening van de aanpassingspremie of de beslissing tot weigering.
Als de aanvrager het niet eens is met het overzicht, vermeld in het tweede lid, kan hij binnen een maand nadat hij het overzicht heeft ontvangen, met een aangetekende brief beroep instellen bij de administrateur-generaal van het agentschap, die een beslissing neemt over de berekeningselementen binnen een termijn van drie maanden. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming betwisten door binnen een maand na de ontvangst ervan met een aangetekende brief beroep in te stellen bij de administrateur-generaal van het agentschap, die binnen een termijn van drie maanden de weigering bevestigt of de berekeningselementen voor de tegemoetkoming aan de aanvrager bezorgt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen drie maanden nadat hij de documenten, vermeld in artikel 5.201, vierde lid, heeft voorgelegd, noch een beslissing tot weigering, noch het overzicht heeft ontvangen, vermeld in het tweede lid, kan de aanvrager binnen een maand met een aangetekende brief beroep aantekenen bij de administrateur-generaal tegen het stilzitten van de administratie die binnen een termijn van drie maanden de aanvraag weigert of de berekeningselementen voor de tegemoetkoming aan de aanvrager bezorgt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Met behoud van de toepassing van artikel 5.200, eerste lid, en na de vastlegging van het benodigde krediet, bezorgt het agentschap de definitieve beslissing tot het verlenen van de aanpassingspremie. Het betaalt de aanpassingspremie uit binnen zes maanden nadat de documenten, vermeld in artikel 5.201, vierde lid, voorgelegd zijn.
```

### flemish-housing-code-government-decree-2021 p-5bcf9fe1b16efe9d9485009b (cited by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
De aanpassingspremie wordt vastgesteld op 50% van de kostprijs, inclusief btw, van de werkzaamheden die in aanmerking worden genomen conform artikel 5.200. De premie wordt afgerond naar het hogere tiental en bedraagt maximaal 1250 euro per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid. Het in aanmerking te nemen investeringsbedrag bedraagt minstens 1.200 euro, inclusief btw, per categorie van aanpassingswerken, vermeld in artikel 5.200, eerste lid.
De premie wordt berekend op basis van de facturen die daarvoor voorgelegd zijn, en die:
1° betrekking hebben op werkzaamheden die uitgevoerd zijn door een aannemer, die daarvoor facturen op naam van de aanvrager aflevert conform het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde of op werkzaamheden uitgevoerd door een dienst die erkend is voor de lokale diensteneconomie conform artikel 4 van het decreet van 22 december 2006 houdende de lokale diensteneconomie;
2° betrekking hebben op de aankoop van materialen of uitrustingsgoederen die de aanvrager zelf heeft verwerkt of geplaatst en die passen binnen de werkzaamheden die in aanmerking worden genomen;
3° dateren van voor de aanvraagdatum, en op de aanvraagdatum maximaal twee jaar oud zijn.
```

### flemish-housing-code-government-decree-2021 p-725a7450bb705e8d4032ede0 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
De toezichthouder kan zich laten bijstaan door deskundigen, in het bijzonder bij het afleggen van plaatsbezoeken.
Conform artikel 4.81, eerste lid, van de Vlaamse Codex Wonen van 2021 beschikt de toezichthouder over de bevoegdheid om alle informatie te verkrijgen die noodzakelijk of nuttig is voor de uitoefening van zijn toezichtsfunctie. Die informatie wordt hem kosteloos bezorgd.
```

### flemish-housing-code-government-decree-2021 p-fdbaf5e204db0564f26c2650 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
§ 5. In afwachting van de inwerkingtreding van boek 6, deel 9, titel 3, van dit besluit gelden voor het VWF paragraaf 1 tot en met 4, met dien verstande dat met de normale huurwaarde de contractueel vastgestelde huurprijs wordt bedoeld.
```

### flemish-housing-code-government-decree-2021 p-53073646041a525e53d0ce89 (cited by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
Dit besluit treedt in werking op 1 januari 2021, met uitzondering van de bepalingen waarvan de datum van inwerkingtreding bepaald wordt bij artikel 7.53 en 7.54.
```

### flemish-housing-code-government-decree-2021 p-d905fe22e86fd04ed2d58532 (context by lk-5a02a70c-66ab-46ec-bed4-3c1cbe1c79b0)

```text
Artikel 4.160 en 7.1 treden in werking op een door de Vlaamse Regering vast te stellen datum.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-2e21a7090a65871754578c71 (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
Art. 5/1. [1 § 1. Aan de werkmaatschappij, vermeld in artikel 2, kan een vergoeding worden gegeven voor de kost van de personeelsinzet bij de behandeling en de verwerking van de aanvragen, vermeld in artikel 1, in het kader van het unieke loket. De in aanmerking komende kost is beperkt tot het brutoloon van de personeelsleden, vermeld in het tweede lid, in fine, en de bijhorende werkgeversbijdrage.
De vergoeding wordt verstrekt binnen de perken van de daarvoor op de algemene uitgavenbegroting en het Energiefonds beschikbare middelen. De Vlaamse minister, bevoegd voor de energie, bepaalt jaarlijks het bedrag van de maximale vergoeding voor de werkmaatschappij op basis van de middelen die daarvoor beschikbaar gesteld zijn, alsook respectievelijk het aantal personeelsleden en hun niveau die worden vergoed.
De vergoedingen, vermeld in het eerste lid, worden vanaf kalenderjaar 2024 en maximaal tot in het kalenderjaar 2034 toegekend. De totaliteit van de gecumuleerde vergoedingen kunnen voor de werkmaatschappij met toepassing van besluit 2012/21/EU echter nooit meer bedragen dan 15 miljoen euro per jaar.
§ 2. Het VEKA is belast met de uitbetaling van de vergoedingen, vermeld in paragraaf 1. De minister kan nadere regels vastleggen voor de uitbetalingsprocedure.
Het VEKA houdt tot tien jaar na afloop van de verplichting, vermeld in dit besluit, alle gegevens bij die noodzakelijk zijn om vast te stellen of de verleende vergoeding verenigbaar is met het besluit 2012/21/EU en houdt die gegevens ter beschikking van de Europese Commissie.]1
----------
(1)<Ingevoegd bij BVR 2024-05-03/42, art. 105, 008; Inwerkingtreding : 05-07-2024>
Hoofdstuk 2. - Wijzigingen van het Energiebesluit van 19 november 2010
```

### flemish-single-desk-premiums-decree-2022-02-04 p-888bab9fd733ad4cd2047e3a (cited by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
Art. 6. In artikel 1.1.1, § 2, van het Energiebesluit van 19 november 2010, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 9 juli 2021, worden de volgende wijzigingen aangebracht:
1° er wordt een punt 23° /1 ingevoegd, dat luidt als volgt:
"23° /1 eindfactuur: de definitieve en laatste factuur, die is opgemaakt na de levering en plaatsing van materiaal of installaties;";
2° punt 44° wordt vervangen door wat volgt:
"44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;";
3° er wordt een punt 55° /1 ingevoegd, dat luidt als volgt:
"55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn;";
4° er wordt een punt 101° /1 ingevoegd, dat luidt als volgt:
"101° /1 uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;";
5° punt 108° /2° wordt vervangen door wat volgt:
"108° /2° woongebouw: wat afdeling I, hoofdstuk IV van titel VI betreft: een gebouw met minstens twee wooneenheden of een wooneenheid en minstens een niet-residentiële eenheid;".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-4b34a0ed3698534a585b1cfa (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
Art. 7. In artikel 4.1.2, § 5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 26 januari 2018, wordt de zinsnede "artikel 6.4.1/1 tot en met 6.4.1/5" vervangen door de zinsnede "artikel 6.4.1/1 tot en met 6.4.1/5/2 van dit besluit, en de tegemoetkomingen die worden berekend volgens artikel 5.191 voor de werkzaamheden, vermeld in artikel 5.189, § 2, eerste lid, 1° tot en met 4° en 7° van het Besluit Vlaamse Codex Wonen van 2021".
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1° het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2° dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-energy-decree-2010 p-e780fc308fad666b0da5cca4 (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
9° ...;
9°/0 biomassabrandstoffen: gasvormige of vaste brandstoffen die uit biomassa worden geproduceerd;
9° /1 biomethaan : een gas uit organisch-biologische stof dat geproduceerd is met hernieuwbare energiebronnen waarvan de eigenschappen werden gewijzigd als gevolg van een fysische en/of chemische behandeling om het uitwisselbaar te maken met aardgas van het net of het aardgas gebruikt voor voertuigen;
10° biotransportbrandstof : biomassa die wordt aangewend om een voertuig aan te drijven;
10°/0 bosbiomassa: van bosbouw afkomstige biomassa;
10° /1 brandstofcelwagen: een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter, gevoed door een brandstofcel;
11° bruikbare vloeroppervlakte : de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door het VEKA vastgelegde specificaties;
11° /0 bruto nominaal (elektrisch) vermogen: het bruto geïnstalleerd elektrisch vermogen dat de productie-installatie maximaal kan leveren, en dat niet softwarematig of op een andere manier wordt begrensd;
11° /1 bruto thermisch vermogen : het door de constructeur in de technische specificaties van de installatie vermelde maximaal thermisch vermogen, met uitsluiting van het ingaand thermisch vermogen;
11/1/1° burgerparticipatie: het betrekken van minstens 200 burgers door hen financieel te laten participeren, bijvoorbeeld door het aanbieden van aandelen via een coöperatieve vennootschap, of door het aanbieden van een obligatielening;".
11/2° cataloguswaarde : de aanbevolen catalogusprijs van het voertuig in nieuwe staat bij verkoop aan een particulier, exclusief opties en inclusief werkelijk betaalde belasting over de toegevoegde waarde, zonder rekening te houden met enige korting, vermindering, rabat of restorno. Indien het voertuig zonder batterij wordt verkocht, maar deze batterij wordt gehuurd of geleased, dan wordt bij de cataloguswaarde standaard de huurprijs van de batterij, inclusief BTW, voor een periode van 36 maanden gerekend;
11/3° centrale verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een warmtemeter of een warmwatermeter om het verbruik van verwarming, koeling en warm water te meten, op te slaan en weer te geven, geïnstalleerd bij de warmtewisselaar of het leveringspunt als de verwarming, de koeling of de warmwatervoorziening van een gebouw geleverd wordt door een warmte- of koudenet of door een centrale bron die verschillende gebouwen bedient;
12° certificaatgerechtigde : natuurlijke persoon of rechtspersoon die recht heeft op groenestroomcertificaten, overeenkomstig artikel 7.1.1 van het Energiedecreet van 8 mei 2009, of op warmtekrachtcertificaten, overeenkomstig artikel 7.1.2 van het Energiedecreet van 8 mei 2009;
13° certificatenverplichting : verplichting tot het inleveren van een aantal groenestroomcertificaten of warmtekrachtcertificaten, als vermeld in respectievelijk artikel 7.1.10 en 7.1.11 van het Energiedecreet van 8 mei 2009;
14° certificatiesoftware niet-residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type D voor de certificering van een of meer types van bestaande niet-residentiële gebouwen, waarmee het energieprestatiecertificaat niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat niet-residentiële gebouwen, kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° certificatiesoftware residentieel: de software die ter beschikking wordt gesteld door het VEKA aan de energiedeskundigen type A voor de certificering van bestaande residentiële gebouwen en bestaande kleine niet-residentiële gebouwen, en waarmee het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kan worden opgesteld en waarmee de berekende resultaten en de gegevens die aan de grondslag liggen van het energieprestatiecertificaat residentiële gebouwen, het energieprestatiecertificaat gemeenschappelijke delen en het energieprestatiecertificaat kleine niet-residentiële gebouwen kunnen worden doorgestuurd naar de energieprestatiecertificatendatabank;
15° /1 collectief woongebouw: een residentiële gebouweenheid waarbij verschillende personen die geen huishouden vormen samen wonen met uitzondering van welzijns- of gezondheidsvoorzieningen, internaten in een onderwijsinstelling, slaap-, verblijf- en leefruimtes in kazernes, religieuze gebouwen en penitentiaire voorzieningen;
16° collectieve huisvesting : huisvesting waarbij verschillende personen buiten gezinsverband in hetzelfde residentiële gebouw zijn gedomicilieerd;
16° /1 DABM : het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
```

### flemish-energy-decree-2010 p-92ade6e0e1ac191299f2e668 (cited by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
17° dagmeter : elektriciteitsmeter waarmee het verbruik wordt gemeten tijdens de normale uren, zoals vastgelegd door de netbeheerder;
18° ...
18/1° de afdeling, bevoegd voor milieu-inspectie: de subentiteit van het Departement Omgeving, bevoegd voor de uitvoering van de milieuhandhaving;
18° /2 ...;
19° ...
20° ...
21° dominerende aandeelhouder : elke natuurlijke of rechtspersoon die geen gemeente of provincie is en elke groep van personen die in onderling overleg optreden, die, rechtstreeks of onrechtstreeks, ten minste 10 procent bezitten van het kapitaal van de netbeheerder of van de stemrechten, verbonden aan de effecten die door hem zijn uitgegeven;
21/1° dunningen: het selectief of systematisch verwijderen van bomen uit een min of meer gelijkjarig bos met het doel de (dikte)groei en gezondheid van de resterende bomen te bevorderen;
21/2° dunningshout: hout dat afkomstig is van de bomen die bij de uitvoering van een dunning zijn geveld;
21/3° ...;
22° EAN-code : code die bestaat uit 18 cijfers voor de unieke identificatie van een toegangspunt op het elektriciteits- of aardgasnet (European Article Numbering);
23° economisch aantoonbare vraag : de vraag die de behoefte aan warmte of koeling niet overstijgt en waaraan anders onder marktvoorwaarden zou worden voldaan door andere processen van energieopwekking;
23° /1 eindfactuur: de definitieve en laatste factuur, die is opgemaakt na de levering en plaatsing van materiaal of installaties;
24° ..;
25° elektrisch rendement : netto-elektriciteitsproductie, gedeeld door het totale brandstofverbruik, uitgedrukt op de onderste verbrandingswaarde;
25/1° Elektrisch voertuig: een motorvoertuig, uitgerust met een aandrijving die bestaat uit ten minste één niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
26° energieaudit : doorlichting van een gebouw, domein of infrastructuur, waarbij het besparingspotentieel wordt onderzocht. Een energieaudit gaat gepaard met een uitgebreid rapport met gedetailleerde gegevens over economisch verantwoorde maatregelen om geld en energie te besparen door efficiënter met energie om te gaan, zonder het comfortniveau te verlagen. Het rapport omvat :
a) de huidige toestand van het gebouw en de installaties;
b) het energieverbruik (elektriciteit en brandstof), uitgezet tegen algemene referentiewaarden;
c) het huidige comfort van de gebruikers, uitgezet tegen het gewenste comfortniveau;
```

### flemish-energy-decree-2010 p-7879e97f303e07a246d87543 (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
d) concrete energiebesparende maatregelen;
27° energieaudit onderneming: een systematische procedure met de volgende doelstellingen:
a) toereikende informatie verzamelen over het huidige energiegebruiksprofiel van een gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie, of van private of publieke diensten,
b) mogelijkheden voor kosteneffectieve energiebesparing signaleren en kwantificeren
c) verslag uitbrengen van de resultaten;
27° /1 energiebalans onderneming: een systematische procedure met als doel alle energiestromen in een bepaald jaar in een bepaald gebouw of groep gebouwen, van een industriële of commerciële activiteit of installatie of van private of publieke diensten te inventariseren, en een overzicht van het energiegebruiksprofiel te geven;
28° energieconsulentenproject : een samenhangend geheel van activiteiten voor een specifieke doelgroep die gericht zijn op de bevordering van rationeel energiegebruik en -beheer via het voeren van campagnes en acties of informatieverzameling en -verstrekking inzake rationeel energiegebruik of de organisatie van vorming over rationeel energiegebruik;
29° energiedeskundige type A : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor residentiële gebouwen, het energieprestatiecertificaat kleine niet-residentiële gebouwen, en het energieprestatiecertificaat gemeenschappelijke delen opmaakt;
30°...;
31° ...;
32° energiedeskundige type D : de natuurlijke persoon, onderworpen aan het sociaal statuut van zelfstandige, of de bezoldigde medewerker van een rechtspersoon, die het energieprestatiecertificaat voor niet-residentiële gebouwen opmaakt;
32° /1 energie-efficiënte stadsverwarming of -koeling: de leidingen van een stadsverwarmings- en stadskoelingssysteem die een van de volgende energiebronnen of technologieën gebruikt:
a) ten minste 50% warmte uit hernieuwbare energiebronnen als vermeld in artikel 7.4.1, § 7, vierde lid;
b) ten minste 50% restwarmte, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, tweede lid, 1°, a), 2°, a), en 3° ;
c) ten minste 50% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a) of b);
d) ten minste 75% warmte uit kwalitatieve warmte-krachtkoppeling, die voldoet aan de voorwaarden, vermeld in artikel 7.4.1, § 7, vijfde lid;
e) ten minste 75% uit een combinatie van de energiebronnen of technologieën, vermeld in punt a), b) of d);
33° energiegebruik : het elektriciteitsgebruik en het energetische gebruik van energiedragers en niet het non-energetische gebruik van energiedragers in de vorm van als grondstof ingezette energiedragers;
33° /0 energiegemeenschap: een energiegemeenschap van burgers of een hernieuwbare-energiegemeenschap;
33/1 energiehuis: lokale entiteit, zoals vermeld in titel VIII van het Energiedecreet van 8 mei 2009, en instantie die op het niveau van één of meerdere gemeenten hetzij als kredietbemiddelaar, hetzij als kredietgever diensten gericht op energiebesparende investeringen en investeringen voor de woningkwaliteit aanbiedt aan de klant, en die in hoedanigheid van kredietgever en kredietbemiddelaar aan de volgende voorwaarden voldoet:
```

### flemish-energy-decree-2010 p-88287c8ca7f8844a161b441e (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
40° /6 factureringsinformatie: de informatie die wordt verstrekt op een factuur van een afnemer, afgezien van een betalingsverzoek;
41° feitelijke waarde: de broeikasgasemissiereductie die bereikt wordt met bepaalde of met alle stappen van een specifiek productieproces voor vloeibare biomassa of biomassabrandstof. Ze wordt berekend conform de methode, vermeld in deel B van bijlage XI, die bij dit besluit is gevoegd;
41°/1 finaal energiegebruik: wat hoofdstuk V van titel VI betreft: het energetische eindverbruik van energiedragers waarbij de energie-inhoud ervan benut wordt in een vestiging van een onderneming, niet-commerciële instelling of publiekrechtelijke rechtspersoon;
41°/2 fotovoltaïsch-thermische installatie: een installatie die bestaat uit zonnepanelen die elektriciteit en nuttige warmte opwekt;
42° gasvormige biomassa: een gasvormige brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
43° ...;
44° gebouw:
a) voor de toepassing van titel VI, hoofdstuk IV, afdeling I, titel VIII, titel IX en titel IX/1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken;
b) in afwijking van a), voor de toepassing van artikel 6.4.1/5/2, § 3, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt en waar geen gebouwgebonden warmteafgiftetoestel voorzien is;
c) in afwijking van a), voor de toepassing van artikel 6.4.1/1/2, 6.4.1/5/2, § 1, § 2 en § 4 en artikel 7.14.1, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt;
44° /1 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
45° geconcentreerde zonnethermie-installatie: een installatie die ingestraalde zonne-energie concentreert voor nuttige toepassing door van reflecterende oppervlakken gebruik te maken;
46° ...
46/2° gedeeltelijke herbouw: het bouwen van een nieuw gebouw na voorafgaande sloopwerken van een deel van een bestaand gebouw, al dan niet gecombineerd met de renovatie van overblijvende delen van het bestaande gebouw, waarbij het nieuwe deel een beschermd volume heeft dat groter is dan 800m3 of minstens een wooneenheid bevat of een renovatie van een bestaand gebouw, waarbij minstens 75% van de scheidingsconstructies die het totale beschermd volume van het gebouw na de werken omhullen en die grenzen aan de buitenomgeving, nieuw zijn;
47° gezondheidsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
47° /1 grote niet-residentiële eenheid: een niet-residentiële eenheid die geen kleine niet-residentiële eenheid is;
47°/1/1 herbebossing: het herstel van een bosareaal langs natuurlijke of kunstmatige weg, nadat de vorige begroeiing door het omhakken ervan of als gevolg van natuurlijke oorzaken, zoals brand of storm, is verwijderd;
```

### flemish-energy-decree-2010 p-468516ec0598161f706a8331 (cited by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
47/2° herbouw: het bouwen van een nieuw gebouw na de voorafgaande volledige sloop van een bestaand gebouw;
47° /2/1 hoofdbestemming: voor een gebouweenheid die bestaat uit verschillende gebouwdelen met een verschillende bestemming, wordt de hoofdbestemming van de gebouweenheid bepaald op basis van de totale bruikbare vloeroppervlakte die ingenomen is door elke bestemming in de gebouweenheid. Als gebouwdelen met de bestemming industrie meer dan 70% van de bruikbare vloeroppervlakte innemen, is de hoofdbestemming industrie. In alle andere gevallen wordt de hoofdbestemming gelijkgesteld aan de bestemming van de gebouwdelen met een andere bestemming dan industrie die de grootste bruikbare vloeroppervlakte beslaan. Als er geen grootste bruikbare vloeroppervlakte bepaald kan worden, is de hoofdbestemming niet residentieel;
47° /3 hoofdkrediet: een hypothecair krediet met een onroerende bestemming, als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht, dat uitsluitend of hoofdzakelijk bestemd is om het verwerven van woningen of appartementen te financieren, en dat wanneer er in dit kader meerdere kredieten werden afgesloten aan de volgende cumulatieve voorwaarden voldoet:
a) het hoofdkrediet kan nooit een overbruggingskrediet zijn;
b) het hoofdkrediet is het krediet dat betrekking heeft op het hoogste bedrag;
47° /3/1 horizontale dakoppervlakte: voor de toepassing van titel VI, hoofdstuk VII, de oppervlakte van de projectie van de buitenafmetingen van de overdekte constructie op een horizontaal vlak;
47/4° houtplantage: bos bestaande uit gelijkjarige bomen van één of enkele soorten, meestal exoten, aangelegd in een gelijkmatig verband door planten of zaaien met houtproductie als doel;
48° huishoudelijke eindafnemer : ofwel elke natuurlijke persoon die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie verblijven, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon, ofwel de eigenaar van de woning in kwestie, behalve als het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een rechtspersoon;
48° /0 hypothecair krediet: een hypothecair krediet als vermeld in artikel I.9, 53/1°, van het Wetboek van economisch recht;
48/1° individuele verbruiksmeter voor het warmte-, koelings- of warmwaterverbruik: een instrument dat ontworpen is om het verbruik van verwarming, koeling en warm water in een eenheid te meten, op te slaan en weer te geven;
49° industrieel gebouw : gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
50° ingrijpende energetische renovatie : een functiewijziging met een beschermd volume groter dan 800 m3 of een renovatie waarbij minstens de opwekkers om een specifiek binnenklimaat te realiseren volledig worden vervangen en minstens 75% van de bestaande en nieuwe scheidingsconstructies die het beschermd volume omhullen en die grenzen aan de buitenomgeving worden geïsoleerd, voor zover het geen ontmanteling, gedeeltelijke herbouw of herbouw betreft;
50° /1 ingrijpende renovatie: voor de toepassing van titel IX/1, de renovatie van een gebouw of parkeergebouw, waarbij meer dan 25% van de oppervlakte van de bouwschil een renovatie ondergaat;
51° inspectieprotocol niet-residentieel: het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type D de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware niet-residentieel;
52° inspectieprotocol residentieel : het document dat de minister bepaalt en dat de werkwijze vastlegt voor de opmaak van het EPC. De minister bepaalt minstens op welke wijze de inspectie ter plaatse wordt uitgevoerd, op welke wijze het projectdossier wordt samengesteld alsook de manier waarop de energiedeskundige type A de gegevens op een uniforme manier moet verzamelen, meten en omzetten bij gebruik van de certificatiesoftware residentieel;
53° Inspectieprotocol : inspectieprotocol residentieel of inspectieprotocol niet-residentieel;
53° /1 integraal milieujaarverslag: het verslag waarvan het model is opgenomen in bijlage I die gevoegd is bij het besluit van de Vlaamse Regering van 2 april 2004 tot invoering van het integrale milieujaarverslag;
54° intern verzelfstandigd agentschap: een agentschap als vermeld in artikel III.1, tweede lid, van het bestuursdecreet van 7 december 2018;
55° inventaris van het bouwkundig erfgoed : de inventaris van het bouwkundig erfgoed, vermeld in artikel 4.1.1 van het Onroerenderfgoeddecreet van 12 juli 2013;
55° /1 investeerder: de natuurlijke persoon of rechtspersoon die de werkzaamheden financiert en aan wie de facturen voor de werkzaamheden gericht zijn
```

### flemish-energy-decree-2010 p-a7fb04f81bac8b86c5357a5c (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
56° kantoorgebouw : gebouw dat bestemd is voor een dienstverleningsfunctie, waarin voornamelijk administratief werk wordt verricht, en waaronder ook de gebouwen vallen die bestemd zijn om te worden gebruikt voor de uitoefening van een vrij beroep als vermeld in artikel I.8, 35° van het Wetboek van economisch recht (tweede vermelding);
56/2° gesloten industrieel net: gesloten industrieel net, vermeld in artikel 2, 41° van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;";
57° kengetal niet-residentieel : de verhouding tussen enerzijds het primaire energieverbruik dat nodig is voor onder meer de verwarming, de sanitaire warmwatervoorziening, de koeling, de ventilatie en de ingebouwde lichtinstallatie van een niet-residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het niet-residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het niet-residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
58° kengetal publiek : de verhouding tussen enerzijds het bijgehouden gemeten globaal energieverbruik voor de verwarming, de warmtapwatervoorziening, de koeling, de ventilatie, de verlichting van een publiek gebouw en andere energieverbruik, en anderzijds de bruikbare vloeroppervlakte van het publieke gebouw;
59° kengetal residentieel : de verhouding tussen enerzijds het primair energieverbruik dat nodig is voor de verwarming, de sanitairwarmwatervoorziening, de koeling en de ventilatie van een residentieel gebouw, en anderzijds de bruikbare vloeroppervlakte van het residentiële gebouw, namelijk de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het residentiële gebouw, zoals berekend volgens de door het VEKA vastgelegde specificaties;
60° klantenkantoor : elk permanent kantoor dat toegankelijk is voor de eindafnemers die bij een elektriciteitsdistributienetbeheerder zijn aangesloten, waar onder andere informatie verstrekt wordt over aansluitingsmogelijkheden, elektriciteitstarieven of tarieven voor het gebruik van het elektriciteitsdistributienet;
60° /1 kleine niet-residentiële eenheid: een gebouweenheid met een niet-residentiële hoofdbestemming met een bruikbare vloeroppervlakte die niet groter dan 500 m2 is en waarbij het aaneengesloten geheel van niet-residentiële gebouweenheden binnen hetzelfde gebouw waarvan de gebouweenheid deel uitmaakt, een bruikbare vloeroppervlakte heeft die niet groter dan 1000 m2 is en geen niet-residentiële eenheid bevat die groter dan 500 m2 is;
61° kleinschalige warmtekrachtkoppeling : productie, afkomstig van warmtekrachtkoppelingseenheden met een geïnstalleerd vermogen van minder dan 1 MWe;
61° /1 kleinverbruiksmeetinrichting: de meetinrichting waarmee een kleinverbruiksmeting elektriciteit wordt uitgevoerd;
61° /2 kleinverbruiksmeting elektriciteit: meting bij een elektriciteitsdistributienetgebruiker met een aansluitingsvermogen onder de 56 kVA;
62° korteomloophout : hout van snelgroeiende houtachtige gewassen, waarbij de bovengrondse biomassa periodiek tot maximaal acht jaar na de aanplanting of na de vorige oogst in haar totaliteit wordt geoogst;
62/1° Oplaadpunt voor een elektrisch voertuig: een aansluiting, waarmee telkens één elektrisch voertuig kan worden opgeladen of waarmee de batterij van telkens één elektrisch voertuig kan worden vervangen;
63° laagspanning : spanningsniveau van 1 000 V of lager;
64° leesrecht : recht op toegang tot de centrale databank als vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren;
64/1° ...;
64° /2 leveringscontract: contract dat de relatie regelt tussen de netgebruiker en zijn leverancier van energie;
65° leveringsvergunning : vergunning voor de levering van elektriciteit of aardgas, als vermeld in artikel 4.3.1 van het Energiedecreet van 8 mei 2009;
65°/1° marginale gronden: bermen en gesloten stortgebieden niet bestemd als natuurgebied of landbouwgebied, onverminderd andere verplichtingen ter zake;
65/2° mest en/of land- en tuinbouwgerelateerde stromen : 1) dierlijke mest, 2) land- en tuinbouwproducten van plantaardige of dierlijke oorsprong, met name gewassen of delen van gewassen geteeld op een land- en tuinbouwbedrijf die niet als afval beschouwd worden en dierlijke producten afkomstig van veeteelt die niet als afval beschouwd worden en 3) land- en tuinbouwafval van plantaardige of dierlijke oorsprong, inclusief natuur- en bermmaaisel, waarbij dit land- en tuinbouwafval enkel een bewerking mag ondergaan hebben met als doel het te scheiden van land- en tuinbouwproducten die bestemd zijn voor rechtstreekse consumptie of voor verdere verwerking of met als doel het te kunnen transporteren;
66° micro-WKK : warmtekrachtkoppelingseenheid met een maximumcapaciteit van minder dan 50 kWe
```

### flemish-energy-decree-2010 p-9e23a406631f1739405a0ee7 (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
97° specifiek energiegebruik : het energiegebruik per eenheid van product van een bepaalde kwaliteit;
97°/0 stadsverwarmings- en stadskoelingssystemen: installaties voor warmte- of koudeopwekking en het netwerk voor de opslag en distributie van warmte of koude, bestaande uit zowel primaire transmissienetwerken als secundaire pijpleidingnetwerken voor de levering van warmte of koude aan consumenten. Wanneer hier sprake is van “stadsverwarming”, moet dit worden begrepen als stadsverwarmings- en/of stadskoelingssystemen, al naar gelang de netwerken samen of apart warmte of koude leveren;
97/1° standaarddossier: dossier inzake de aanvraag tot toekenning van groenestroomcertificaten en garanties van oorsprong aan een installatie die elektriciteit produceert uit zonne-energie, met inbegrip van de wijzigingen, rapporteringen en controles in dit dossier na de goedkeuring ervan;
97/3° standaardwaarde : een waarde die is afgeleid van een typische waarde middels toepassing van tevoren vastgestelde factoren en die, onder welomschreven voorwaarden, gebruikt mag worden in plaats van een feitelijke waarde;
98° stedenbouwkundige vergunning : de stedenbouwkundige vergunning, vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
98°/0 stekkerzonnepaneel: een mobiel decentraal elektriciteitsproductie-toestel voor zonne-energie dat zonder vaste verbinding wordt gekoppeld aan de elektrische binneninstallatie via een stopcontact;
98°/0/1 steunregeling voor hernieuwbare energie: een instrument, regeling of mechanisme, toegepast door een lidstaat of een groep lidstaten, die het gebruik van energie uit hernieuwbare bronnen bevordert door de kosten van deze energievorm te verlagen, de verkoopprijs te verhogen of het volume aangekochte energie te vergroten door een verplichting tot het gebruik van energie uit hernieuwbare bronnen of op een andere wijze; dit omvat, maar blijft niet beperkt tot, investeringssteun, belastingvrijstelling of -verlaging, terugbetaling van belasting, steunregelingen voor verplichting tot het gebruik van energie uit hernieuwbare bronnen, met inbegrip van regelingen betreffende groenestroomcertificaten, en rechtstreekse prijssteunregelingen, met inbegrip van feed-in-tarieven en degressieve of vaste premiebetalingen;
98/1° stronk: het gedeelte van een boom dat aan de wortel blijft vastzitten nadat de stam is geveld;
99° ...
99/1° tak: een uitspruitsel uit een stam of stengel of een secundaire stam of stengel die uit de hoofdstam of -stengel van een plant voortkomt;
99/1/1° taxidiensten: de taxidiensten vermeld in artikel 2, 4°, van het decreet van 20 april 2001 betreffende de organisatie van het personenvervoer over de weg;
99° /2 tariefperiode: een weerkerende periode in de tijd waarover meetgegevens gecumuleerd worden en waarop een overeenkomstig nettarief toegepast kan worden;
99° /2/1 telecontrole: een centraal besturingssysteem dat de netbeheerder de mogelijkheid geeft om beperkingen op te leggen overeenkomstig de regels van het toepasselijke technisch reglement;
99° /3 terugleveringscontract: contract dat de relatie regelt tussen de netgebruiker en de koper van de elektriciteit die de netgebruiker injecteert in het net;
99°/4 thermisch net: een warmte- of koudenet inclusief productie- en backup-infrastructuur en de bijhorende ondersteunende diensten;
100° thermisch rendement : nuttige warmte, gedeeld door het totale brandstofverbruik, uitgedrukt op de onderste verbrandingswaarde;
100°/0 thuisbatterij: voor de toepassing van titel VIII, hoofdstuk V, een stationaire installatie voor elektrochemische opslag van elektriciteit met een nominale capaciteit van meer dan 2 kWh, die geschikt is voor installatie en gebruik in een huishoudelijke omgeving;
100°/0/1 toegang weigeren tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld: de situatie waarin, nadat door de netbeheerder een aangetekende ingebrekestelling verstuurd werd, geen toegang verleend werd tot de ruimte waarin de elektriciteits- of aardgasmeter is opgesteld binnen de door de netbeheerder vooropgestelde termijn;
100/1° typische waarde : een raming van de broeikasgasemissie en broeikasgasemissiereductie voor een bepaalde productieketen van vloeibare biomassa of biomassabrandstoffen, die representatief is voor het verbruik in de Unie;
```

### flemish-energy-decree-2010 p-96007c69d09fd61d224daf8b (cited by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
100/2° uitkapbos: ongelijkjarig en meestal meersoortig bos waaruit periodiek bomen worden geoogst terwijl het bos tot in lengte van jaren in stand blijft. Hier vindt dus geen vlaktegewijze eindkap plaats;
101° unieke code : een code die op een unieke wijze het energieprestatiecertificaat residentiële gebouwen of niet-residentiële gebouwen identificeert en onder andere een unieke identificatie van de ligging van het gebouw en van de energiedeskundige respectievelijk type A of type D bevat;
101° /1 uniek loket: het unieke loket dat opgericht is bij het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021;
102° utiliteitsvoorzieningen : voorzieningen die nodig zijn voor de goede werking van de warmtekrachtinstallatie of de installatie voor productie van energie uit hernieuwbare energiebronnen, of die nodig zijn om de gebruikte energiebron voor de opwekking van elektriciteit of mechanische energie geschikt te maken;
102/1° van landbouw, aquacultuur, visserij of bosbouw afkomstige residuen: de residuen die rechtstreeks afkomstig zijn uit de landbouw, de aquacultuur, de visserij of de bosbouw, met uitsluiting van residuen van aanverwante bedrijfstakken of van verwerking;
102/2° vaste biomassa: vaste brandstof voor andere energiedoeleinden dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
102° /3 verbouwlening: de lening, vermeld in artikel 7.9.2/0/8;
102°/4 vereniging van mede-eigenaars: wat titel VII, hoofdstuk IX, afdeling II, onderafdeling I/2 betreft: de vereniging van mede-eigenaars zoals vermeld in artikel 3.86 van het Burgerlijk Wetboek, of, indien van toepassing, de deelvereniging of hoofdvereniging zoals vermeld in artikel 3.84, vierde lid, van het Burgerlijk Wetboek, elk voor de gemeenschappelijke delen waarvoor deze bevoegd zijn zoals bepaald in de basisakte;
103° verhuur :
a) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de onroerende leasing en de woninghuur van residentiële gebouwen of residentiële gebouweenheden;
b) de gewone huur, als het gaat over een verhuur over een periode van meer dan twee maanden, de handelshuur, de onroerende leasing en de concessies van niet-residentiële gebouwen of niet-residentiële gebouweenheden;
103° /1 verificatiebureau: de onafhankelijke en neutrale organisatie opgericht bij artikel 4 van de Energiebeleidsovereenkomst voor de verankering van en voor blijvende energie-efficiëntie in de Vlaamse energie-intensieve industrie;
104° ...;
104/1° vernieuwd constructieonderdeel : het constructieonderdeel waarvan de bestaande dragende structuur geheel of gedeeltelijk wordt vervangen;
104°/2 verordening (EU) 2023/2831: verordening (EU) 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun;
104° /3 verwarmingssysteem: een combinatie van de bestanddelen die nodig zijn voor een vorm van inpandige luchtbehandeling, waardoor de temperatuur wordt verhoogd;
105° vestigingseenheid : een plaats die geografisch gezien geïdentificeerd kan worden door een adres, waar ten minste een activiteit van de onderneming, de niet-commerciële instelling of de publiekrechtelijke rechtspersoon wordt uitgeoefend of vanwaaruit de activiteit wordt uitgeoefend, als vermeld in artikel I.2, 16° van het Wetboek van economisch recht;
105/1° VLAREL : het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu;
105° /1/1. Voertuigdelen: het systematisch en beurtelings door vooraf bepaalde personen gebruiken van één of meerdere voertuigen tegen betaling via een vereniging voor voertuigdelen, met uitzondering van het gebruik van voertuigen bestemd voor gewone verhuur of huurkoop;
105/2° warmtekostenverdeler: een instrument om het energieverbruik van verwarmingsradiatoren onderling te verdelen;
```

### flemish-energy-decree-2010 p-fe04d8cfeaf9a1664b349d1c (context by lk-f10a29b6-c08b-4181-be61-1133674a9dc4)

```text
105° /2/1 warmteopwekker: het onderdeel van een verwarmingssysteem dat nuttige warmte genereert via één of meerdere van de volgende processen:
a) de verbranding van brandstof in bijvoorbeeld een cv-ketel;
b) het joule-effect, dat plaatsvindt in de verwarmingselementen van een verwarmingssysteem met elektrische weerstand;
c) het opvangen van warmte uit de lucht, ventilatieafvoerlucht, of een water- of aardwarmtebron met behulp van een warmtepomp.
105/3° waterrijke gebieden: de gebieden met moerassen, vennen, veen- of plasgebieden, natuurlijk of kunstmatig, blijvend of tijdelijk, met stilstaand of stromend water, zoet, brak of zout, met inbegrip van zeewater, waarvan de diepte bij eb niet meer dan zes meter bedraagt;
106° welzijnsvoorziening : een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
107° werkdag : elke dag van de week, met uitzondering van zaterdag, zondag en de wettelijke feestdagen;
107° /1 wettelijke rentevoet: wat hoofdstuk IX van titel VII betreft: de rentevoet zoals bepaald in artikel 2, § 1, van de wet van 5 mei 1865 betreffende de lening tegen interest;
108° Wonen-Vlaanderen : het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen, opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen-Vlaanderen;
108° /1° woning: wat hoofdstuk IX van titel VII betreft: elk onroerend goed of het deel ervan dat ontworpen of aangepast is om afzonderlijk te worden gebruikt, dat hoofdzakelijk bestemd is voor de huisvesting, dat gelegen is in het Vlaamse Gewest, dat dient als hoofdverblijfplaats van een gezin of alleenstaande en waarvan één of meer uitsluitend natuurlijke personen eigenaar zijn;
108° /2° woongebouw: wat afdeling I, hoofdstuk IV van titel VI en hoofdstuk XI van titel VII betreft: een gebouw met minstens twee wooneenheden of een wooneenheid en minstens een niet-residentiële eenheid;
108° /3 Woonmaatschappij: de vennootschap zoals vermeld in artikel 4.36, § 1 van de Vlaamse Codex wonen van 2021
109° zelfopwekkingsinstallatie : een elektriciteitsopwekkingsinstallatie, zonder warmtebenuttiging, waarmee een natuurlijke of rechtspersoon elektriciteit produceert die hoofdzakelijk bestemd is voor eigen gebruik;
109/1° zero-emissie voertuig : een batterij elektrisch voertuig of een voertuig uitsluitend aangedreven door een elektrische motor gevoed door een brandstofcel;
110° nieuwbouw : het optrekken van een nieuw gebouw of het optrekken van een groot nieuw deel aan een bestaand gebouw met een beschermd volume dat groter is dan 800 m3, of met minstens een wooneenheid, al dan niet voorafgegaan door sloopwerken, gedeeltelijke herbouw, herbouw, of het ontmantelen van een gebouw;
111° ontmantelen : het verbouwen van een gebouw met een beschermd volume dat, voorafgaand aan de werken, groter is dan 3 000 m3, waarbij de dragende structuur van het gebouw behouden blijft, maar waarbij de installaties om een specifiek binnenklimaat te realiseren en minstens 75% van de scheidingsconstructies die grenzen aan de buitenomgeving worden vervangen;
112° renovatie: voor zover het geen ontmanteling, gedeeltelijke herbouw, herbouw of ingrijpende energetisch renovatie betreft:
a) het uitvoeren van aanpassingswerkzaamheden aan een bestaand gebouw, met inbegrip van het bouwen van een klein nieuw deel aan een bestaand gebouw, waarbij het nieuwe deel een beschermd volume heeft dat kleiner is dan of gelijk is aan 800 m® en geen extra wooneenheden bevat, al dan niet voorafgegaan door sloopwerken;
b) een functiewijziging met een beschermd volume kleiner dan of gelijk aan 800m3;
113° functiewijziging: de wijziging van de functie van een bestaand gebouw of een deel ervan, waarbij na de functiewijziging, in tegenstelling tot voordien energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen of de wijziging van industrie naar residentieel of niet-residentieel gebouw, als het geen ontmanteling betreft.
```

