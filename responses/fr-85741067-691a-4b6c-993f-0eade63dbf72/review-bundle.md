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
  "seconds": 8.0,
  "detail": "run by the remote factory executor at c3ef8492d896fb86e801b0d5cce7b18e4cace495"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.4,
  "detail": "run by the remote factory executor at c3ef8492d896fb86e801b0d5cce7b18e4cace495"
 }
]
```

## lk-d3df466e-e3fd-41a2-8536-1e756708fdf2

- inputSha256: `f42f360efcb1a07d45383dde6dadfc165a83f627aa89d898f693ce86d57dc0ff`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-d3df466e-e3fd-41a2-8536-1e756708fdf2",
 "kind": "threshold",
 "title": "Flemish Energiebesluit art. 6.4.1/6, § 5 (version 1 July 2025 to 31 December 2026): for the energy premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 the eligible investment amount is at least EUR 1,000 excluding VAT per category of energy-saving works (not per invoice)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b",
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "authorityType": "LEGISLATION",
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-2a1acc49ff737f3dd350cc60",
   "versionId": "1527401",
   "versionStart": "2025-07-01",
   "versionEnd": "2026-12-31",
   "quote": "Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1."
  }
 ],
 "actor": {
  "text": "Applicants for the listed Energiebesluit premiums (the contractor's invoices carry the investment amount but the contractor is not the addressee).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The eligible investment amount must be at least EUR 1,000 excluding VAT per category of energy-saving works mentioned in arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Quoted from the version of art. 6.4.1/6 in force from 1 July 2025 to 31 December 2026 (publisher version dates, not verified legal applicability); the same sentence continues unchanged in the version from 1 January 2027, recorded in lk-29ff227e-c759-4435-8bee-9bc7834be3a9.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least EUR 1,000 excluding VAT, per category of energy-saving works; the minimum is set per category, not per invoice.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Source: Energiebesluit of 19 November 2010 (flemish-energy-decree-2010), archived consolidated text, art. 6.4.1/6, § 5, passage p-2a1acc49ff737f3dd350cc60. Which categories of Mijn VerbouwPremie rest on the Energiebesluit and which on the Besluit Vlaamse Codex Wonen van 2021 was not established; the Codex Wonen minimum of EUR 1,000 per category is recorded in lk-68ad1be7-29c9-408b-a090-c9d12e82293d.",
  "The other rules the original joined are already recorded atomically and are not duplicated: Besluit Vlaamse Codex Wonen van 2021 art. 5.189, § 6 minimum of EUR 1,000 per category (lk-68ad1be7-29c9-408b-a090-c9d12e82293d), art. 5.191, § 1 invoice conditions and two-year age (lk-c9a2fb41-58d6-4533-a16e-029ac03d549a), art. 5.189, § 9 and art. 5.191, § 5 common parts (lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706), art. 5.190, § 1 application after the works (lk-c8998190-acc5-4661-b8b3-2aec8c54432b), art. 5.194 invoices already used (lk-8ddf65e8-de23-420c-914b-9b010ff4e51e); Energiebesluit art. 6.4.1/6, § 5 application after the final invoice (lk-c9514efe-219f-4eb4-8e4a-cd52f5c43a3d; from 1 January 2027 lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e) and 24-month invoice age (lk-b1db21a5-1ca3-4300-a568-eb03c0f8be64; from 1 January 2027 lk-c3ff1747-3904-4137-9f02-09acd500b88f); single-desk decree of 4 February 2022 art. 3 application contents (lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769); ministerial decree of 25 February 2026 minimum particulars per category (for example lk-6f77973c-2efe-4c90-be0d-a0bf3676c999) and its entry into force and transitional rule (lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9).",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.",
  "LR5 improvement 2026-12-11: split from the compound record lk-2f144c70-517c-4253-a53a-fb56b7bfbe31, which an LR5 review (ATOMICITY, MAJOR) found joined independently amendable rules. This successor records the Energiebesluit minimum investment of EUR 1,000 per category in the version that ends on 31 December 2026; the version from 1 January 2027 is lk-29ff227e-c759-4435-8bee-9bc7834be3a9 and the agency guidance on invoices is lk-adcaecd9-3b73-4f05-a6ff-12d55f18bb66. Quotations and claims come from the original (evidence renumbered); the original keeps all its evidence and history."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-2f144c70-517c-4253-a53a-fb56b7bfbe31",
   "evidenceIds": [
    "e1"
   ],
   "note": "Atomic successor: the Energiebesluit minimum of EUR 1,000 per category of works, which the original stated in its quantities together with the Codex Wonen minimum and other rules."
  }
 ]
}
```

### flemish-energy-decree-2010 p-c1bd7ff91e1e6804818b7f0f (context)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-2a1acc49ff737f3dd350cc60 (cited)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, § 1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e330c2f301946885529868c7 (context)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

## lk-29ff227e-c759-4435-8bee-9bc7834be3a9

- inputSha256: `3779d658ab5eee2f1638a103158a30bf070afc803b126104bdee87d562970fff`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-29ff227e-c759-4435-8bee-9bc7834be3a9",
 "kind": "threshold",
 "title": "Flemish Energiebesluit art. 6.4.1/6, § 5 (version from 1 January 2027): for the energy premiums of arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 the eligible investment amount is at least EUR 1,000 excluding VAT per category of energy-saving works (not per invoice)",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b",
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "authorityType": "LEGISLATION",
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-340f1787b5a6bce02506ad24",
   "versionId": "1545978",
   "versionStart": "2027-01-01",
   "versionEnd": "",
   "quote": "Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1."
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-climate-amending-decree-2026-05-29",
   "sourceSha256": "94f1095305cf3205a94d228de506f6a17b29da9e556799f6eb742bf866a8e45c",
   "passageId": "p-af3bdf0dcf39ffa497ece9d5",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Artikelen 17, 18 en 26 treden in werking op 1 januari 2027."
  },
  {
   "id": "e3",
   "sourceId": "flemish-energy-climate-amending-decree-2026-05-29",
   "sourceSha256": "94f1095305cf3205a94d228de506f6a17b29da9e556799f6eb742bf866a8e45c",
   "passageId": "p-cb907779d5159db7e3920032",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede"
  }
 ],
 "actor": {
  "text": "Applicants for the listed Energiebesluit premiums (the contractor's invoices carry the investment amount but the contractor is not the addressee).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "The eligible investment amount must be at least EUR 1,000 excluding VAT per category of energy-saving works mentioned in arts. 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "This version of art. 6.4.1/6 applies from 1 January 2027: art. 18 of the Flemish government decree of 29 May 2026 amends only the first paragraph of § 5 (the list of premiums for the final-invoice rule), and art. 69 brings it into force on that date; the minimum-investment sentence is word for word the same as in the version ending 31 December 2026 (lk-d3df466e-e3fd-41a2-8536-1e756708fdf2).",
   "evidenceIds": [
    "e1",
    "e3",
    "e2"
   ]
  }
 ],
 "quantities": [
  {
   "text": "At least EUR 1,000 excluding VAT, per category of energy-saving works; the minimum is set per category, not per invoice.",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Source: Energiebesluit of 19 November 2010 (flemish-energy-decree-2010), archived consolidated text, art. 6.4.1/6, § 5 in the version from 1 January 2027 (p-340f1787b5a6bce02506ad24), and the Flemish government decree of 29 May 2026 (flemish-energy-climate-amending-decree-2026-05-29), arts. 18 and 69. Art. 66 of that decree keeps arts. 6.4.1/5/2 and 6.4.1/6 as in force on 31 December 2026 for applications under art. 6.4.1/5/2, §§ 1, 2 and 4 made before 1 January 2027; it does not concern the premiums this minimum names. Version dates are publisher metadata, not verified legal applicability.",
  "The other rules the original joined are already recorded atomically and are not duplicated: Besluit Vlaamse Codex Wonen van 2021 art. 5.189, § 6 minimum of EUR 1,000 per category (lk-68ad1be7-29c9-408b-a090-c9d12e82293d), art. 5.191, § 1 invoice conditions and two-year age (lk-c9a2fb41-58d6-4533-a16e-029ac03d549a), art. 5.189, § 9 and art. 5.191, § 5 common parts (lk-ab684187-6a0b-48b5-92cd-5d4a9dcb9706), art. 5.190, § 1 application after the works (lk-c8998190-acc5-4661-b8b3-2aec8c54432b), art. 5.194 invoices already used (lk-8ddf65e8-de23-420c-914b-9b010ff4e51e); Energiebesluit art. 6.4.1/6, § 5 application after the final invoice (lk-c9514efe-219f-4eb4-8e4a-cd52f5c43a3d; from 1 January 2027 lk-51506d46-fece-4f3c-9ec8-78c3a4c5107e) and 24-month invoice age (lk-b1db21a5-1ca3-4300-a568-eb03c0f8be64; from 1 January 2027 lk-c3ff1747-3904-4137-9f02-09acd500b88f); single-desk decree of 4 February 2022 art. 3 application contents (lk-42f2777e-5ba6-4cf9-9f10-04007ccf4769); ministerial decree of 25 February 2026 minimum particulars per category (for example lk-6f77973c-2efe-4c90-be0d-a0bf3676c999) and its entry into force and transitional rule (lk-a8e1f0cf-754f-4a0c-947f-44834ae814a9).",
  "Research proposition only, not legal advice and not an executable rule; it does not establish that a company, building, work or person is covered, nor that anyone complies or that a premium will be granted. Empty arrays do not establish the absence of conditions or exceptions.",
  "LR5 improvement 2026-12-11: split from the compound record lk-2f144c70-517c-4253-a53a-fb56b7bfbe31, which an LR5 review (ATOMICITY, MAJOR) found joined independently amendable rules. This successor records the same Energiebesluit minimum in the version from 1 January 2027, which the original could not hold because its quoted-version period would have become empty (review B, CURRENCY, MINOR); the version ending 31 December 2026 is lk-d3df466e-e3fd-41a2-8536-1e756708fdf2. Quotations and claims come from the original (evidence renumbered); the 2027 quotation and the amending decree's arts. 18 and 69 were added; the original keeps all its evidence and history."
 ],
 "relationships": [
  {
   "type": "SPLIT_FROM",
   "target": "lk-2f144c70-517c-4253-a53a-fb56b7bfbe31",
   "evidenceIds": [
    "e1"
   ],
   "note": "Atomic successor for the version from 1 January 2027 of the Energiebesluit minimum the original quoted in its version ending 31 December 2026 (its limitations named p-340f1787b5a6bce02506ad24 as the replacement)."
  }
 ]
}
```

### flemish-energy-decree-2010 p-548792c22869b91fb5037903 (context)

```text
§4. De elektriciteitsdistributienetbeheerders kennen aan investeerders in andere gebouwen dan premiewoningen, woongebouwen of collectieve woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan hun net, de premies, vermeld in artikel 6.4.1/5, 6.4.1/5/1 en 6.4.1/5/2, § 1, § 2 en § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De elektriciteitsdistributienetbeheerders kennen aan investeerders in gebouwen in het Vlaamse Gewest die aangesloten zijn op privédistributienetten, vermeld in artikel 4.7.1, § 2, eerste lid, 1°, van het Energiedecreet van 8 mei 2009, de premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/2, toe. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
De beheerder van het plaatselijk vervoernet van elektriciteit kent aan investeerders in andere gebouwen dan woningen, wooneenheden of woongebouwen die aangesloten zijn op gesloten distributienetten die gekoppeld zijn aan zijn net, de premies, vermeld in artikel 6.4.1/5/2, § 3, toe, als die gebouwen in het Vlaamse Gewest liggen. De inhoudelijke premievoorwaarden zijn van overeenkomstige toepassing.
```

### flemish-energy-decree-2010 p-340f1787b5a6bce02506ad24 (cited)

```text
§5. De premies, vermeld in artikel 6.4.1/1 tot en met 6.4.1/5/1, kunnen pas worden aangevraagd nadat de eindfactuur voor de uitgevoerde werkzaamheden is opgemaakt.
De premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode van 24 maanden die voorafgaan aan de aanvraagdatum.
Het ventilatiesysteem, vermeld in artikel 6.4.1/1/3, eerste lid, kan alleen worden aangemeld voor facturen die gedateerd zijn in de periode van 24 maanden die voorafgaan aan de datum van de aanmelding.
Elke individuele premie en de som van de uitbetaalde premies, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/1/2, 6.4.1/1/3, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/5, 6.4.1/5/1, 6.4.1/5/2 en 6.4.1/9, kan nooit hoger zijn dan het totale factuurbedrag, exclusief btw, dat betrekking heeft op de in aanmerking komende investeringskosten.
Het in aanmerking komend investeringsbedrag bedraagt minstens 1000 euro, exclusief btw, per categorie van energiebesparende werkzaamheden, vermeld in artikel 6.4.1/1, 6.4.1/1/1, 6.4.1/5 en 6.4.1/5/1.
§5/1. In afwijking van paragraaf 5 kan de premie vermeld in artikel 6.4.1/1/6 worden aangevraagd op basis van een factuur voor het aangekochte en zelf geplaatste materiaal. Deze factuur vermeldt minstens de volgende gegevens:
1° naam en adres van de investeerder;
2° de soort, het merk en het type van het isolatiemateriaal;
3° de kostprijs van het materiaal;
4° het aantal vierkante meter isolatiemateriaal;
5° de dikte van het isolatiemateriaal;
6° de Rd-waarde van het isolatiemateriaal.
De som van de premie, vermeld in artikel 6.4.1/1/6, tweede lid, en de verhoging, vermeld in artikel 6.4.1/1/6, derde lid, inclusief de premie, vermeld in artikel 6.4.1/1/3, is begrensd tot 100% van de investeringskosten, vermeld op de betreffende facturen, exclusief btw.
De premies, vermeld in artikel 6.4.1/1/6, kunnen alleen worden uitbetaald voor facturen die zijn gedateerd in de periode 1 juli 2022 tot en met 30 juni 2024. De premie kan worden aangevraagd tot 24 maanden volgende op de factuurdatum.
```

### flemish-energy-decree-2010 p-e750025e269678049f07e8e4 (context)

```text
§6. In afwijking van 6.4.1/1, 6.4.1/1/1, 6.4.1/1/4, 6.4.1/1/5, 6.4.1/1/6 en 6.4.1/6 worden de premies niet verleend aan woonmaatschappijen voor woningen, wooneenheden en woongebouwen die het voorwerp uitmaken van hun opdrachten vermeld in artikel 4.40 van de Vlaamse Codex Wonen van 2021.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-46045bb50572ae134e67d5df (context)

```text
Artikel 35 en 53 zijn uitsluitend van toepassing op alle EPB-dossiers waarvoor op de datum van inwerkingtreding van artikel 53 de definitieve EPB-aangifte nog niet werd ingediend.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-af3bdf0dcf39ffa497ece9d5 (cited)

```text
Art. 69. Artikel 48 treedt in werking op de dag van de bekendmaking ervan in het Belgisch Staatsblad.
Artikelen 31 en 42 treden in werking op 1 juli 2026.
Artikelen 43 tot en met 47 treden in werking op 1 september 2026.
Artikelen 17, 18 en 26 treden in werking op 1 januari 2027.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-737d3511083b71c08399e922 (context)

```text
Art. 70. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het klimaat, zijn, ieder wat de eigen bevoegdheid betreft, belast met de uitvoering van dit besluit.
Brussel, 29 mei 2026.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
H. BONTE
```

### flemish-energy-climate-amending-decree-2026-05-29 p-7369de9097f82bead196f68d (context)

```text
Art. 17. In artikel 6.4.1/5/2 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en het laatst gewijzigd bij het besluit van de Vlaamse Regering van 12 december 2025 worden de volgende wijzigingen aangebracht:
1� paragraaf 1 wordt opgeheven;
2� paragraaf 2 wordt opgeheven;
3� paragraaf 4 wordt opgeheven;
4� in paragraaf 5, eerste lid wordt de zin "De premie vermeld in paragraaf 1, wordt altijd begrensd tot maximum 40% van de in aanmerking komende investeringskosten, exclusief btw." opgeheven;
5� in paragraaf 5, eerste lid wordt de zinsnede "2," opgeheven;
6� in paragraaf 5, eerste lid wordt de zinsnede "en 4," opgeheven;
7� in paragraaf 5, worden het tweede lid tot en met het derde lid opgeheven;
8� in paragraaf 6 wordt de zinsnede "1, 2," opgeheven;
9� in paragraaf 6 wordt de zinsnede "en 4" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cb907779d5159db7e3920032 (cited)

```text
Art. 18. In artikel 6.4.1/6, § 5, eerste lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022, wordt de zinsnede "6.4.1/5/2, § 1," vervangen door de zinsnede "6.4.1/5/1,".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-cefacaada930cd3bad7bd654 (context)

```text
Art. 19. In artikel 6.4.1/6/3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 16 juni 2023 en gewijzigd bij de besluiten van de Vlaamse Regering van 4 maart 2025 en 12 december 2025 worden de volgende wijzigingen aangebracht:
1� het tweede lid wordt vervangen door wat volgt:
"Om in aanmerking te komen voor de tegemoetkomingen, vermeld in artikel 6.4.1/8, bedraagt het inkomen van de afnemer niet meer dan:
1� 29.220 euro voor een alleenstaande;
2� 43.820 euro voor een alleenstaande met ��n persoon ten laste, te verhogen met 4.320 euro per bijkomende persoon ten laste;
3� 43.820 euro voor andere personen, te verhogen met 4.320 euro per persoon ten laste.";
2� het derde lid wordt vervangen door wat volgt:
"De bedragen, vermeld in het tweede lid, worden gekoppeld aan het gezondheidsindexcijfer, vermeld in artikel 5.187, vijfde en zesde lid, van het Besluit Vlaamse Codex Wonen van 2021.";
3� het vierde lid wordt opgeheven.
```

## lk-f2920043-ee89-4f94-89af-c178dfe2187d

- inputSha256: `66b4765ef5f30d8cb6d66efcac33d62f6e4eee3f954fb636417c9aa3fb33bde5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-f2920043-ee89-4f94-89af-c178dfe2187d",
 "kind": "exception",
 "title": "Flemish Energiebesluit: Demolition and reconstruction grant reduced-VAT exclusion",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-215ae05d9965497802c88c0a",
   "versionId": "1535852",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw."
  }
 ],
 "actor": {
  "text": "Applicant for demolition and reconstruction grant",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Projects in the specified permit cohort eligible under federal law for reduced VAT below 21% are excluded from the grant",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [
  {
   "text": "Permit application from applicable reduced VAT commencement and federal reduced VAT eligibility",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 7.12.1., publisher version 1535852, recorded start 2026-01-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.",
  "Check the 2026 closure/transition and federal VAT eligibility separately; no active grant inferred."
 ]
}
```

### flemish-energy-decree-2010 p-e2732c95c51ef3bb9e5f7f41 (context)

```text
§ 6. Onverminderd de andere gevallen van verplichte terugvordering, wordt de premie door het VEKA teruggevorderd wanneer :
1° de voorwaarden die door of krachtens dit artikel van toepassing zijn, niet zijn nageleefd;
2° de omgevingsvergunning voor stedenbouwkundige handelingen die voor het bouwproject verleend is :
a) niet volledig wordt uitgevoerd binnen de termijnen, vermeld in artikel 99, § 1, eerste lid, 1° en 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
b) wordt vernietigd door de Deputatie, de Raad voor Vergunningsbetwistingen of de Raad van State, en de beslissing of het arrest kracht van gewijsde heeft;
c) voorafgaand aan de ingebruikname van het appartementsgebouw dat of de woning die heropgebouwd zal worden, wordt overgedragen aan een rechtspersoon;
3° de eigendom van de grond, het af te breken gebouw of het appartementsgebouw of de woning in de loop van het bouwproject wordt overgedragen aan een rechtspersoon of met een zakelijk recht wordt belast ten voordele van een rechtspersoon;
4° uit de voor de heropgerichte woning ingediende EPB-aangifte, of ingeval van een heropgericht appartementsgebouw voor de wooneenheden ervan ingediende EPB-aangiftes, blijkt dat niet aan de op het project van toepassing zijnde EPB-eisen is voldaan;
5° voor bouwprojecten waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd vanaf 1 januari 2023 uit de voor de heropgerichte woning ingediende EPB-aangifte, of ingeval van een heropgericht appartementsgebouw voor de wooneenheden ervan ingediende EPB-aangiftes, waaruit blijkt dat het E-peil meer dan E24 bedraagt.
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (cited)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

### flemish-energy-decree-2010 p-893a202e173824c08b9cbd68 (context)

```text
§1. Aan de investeerder die daarvoor een aanvraag indient, worden premies verleend voor de volgende categorieën van energiebesparende werkzaamheden in bestaande premiewoningen, woongebouwen en collectieve woongebouwen of andere gebouwen die geheel of gedeeltelijk worden herbestemd tot nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw, en die in het Vlaamse Gewest liggen:
1° een premie voor nieuwe dak- of zoldervloerisolatie die door een aannemer is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 4,5 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 4 euro/m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 8 euro/m2 begrensd op 100 m2
2° een premie voor nieuwe spouwmuurisolatie die door een aannemer in een buitenmuur is geplaatst. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 5 euro/m2 / de gebruikte materialen, de plaatsingstechnieken en de plaatsers voldoen volledig aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties, voor de plaatsing van isolatie in spouwmuren
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 5 euro/m2 de premies vermeld, in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
3° een premie voor nieuwe isolatie die door een aannemer aan de buitenkant van een buitenmuur is geplaatst, op voorwaarde dat de warmteweerstand Rd van de nieuw aangebrachte isolatielaag minimaal 3 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 30 euro per m2 /
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 15 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
4° een premie voor isolatie die een aannemer aan de binnenkant van een buitenmuur heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 15 euro per m2 / de uitgevoerde werkzaamheden worden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden, of de isolatiematerialen worden geplaatst door een aannemer waarvan op het ogenblik van de uitvoering de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie als vermeld in artikel 8.5.1, §1, 8°, van dit besluit. Als die aannemer niet beschikt over het certificaat van bekwaamheid voor de plaatsing van binnenmuurisolatie, vermeld in artikel 8.5.1, §1, 8°, van dit besluit, wordt de kwaliteitsvolle uitvoering gevalideerd door een persoon die beschikt over dat certificaat.
premieaanvragen die vanaf 1 juli 2025 tot en met 28 februari 2026 zijn ingediend 10 euro per m2 de premies, vermeld in punt 2°, 3° en 4°, zijn samen begrensd op 100 m2
5° een premie voor nieuwe vloerisolatie die een aannemer op volle grond heeft geplaatst of nieuwe isolatie die een aannemer op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte heeft geplaatst, op voorwaarde dat de warmteweerstand van de nieuw aangebrachte isolatielaag minimaal 2 m2K/W bedraagt. De premie wordt op de volgende wijze vastgesteld:
criterium premie bijkomende voorwaarden
premieaanvragen die vóór 1 juli 2025 zijn ingediend 6 euro/m2 /
```

## lk-c91001ba-50d3-4b25-a13f-b06b9f739323

- inputSha256: `b9ccac957bc518dee19a63df38bb5b0f683e49b77e318924dff123b80bfead22`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-c91001ba-50d3-4b25-a13f-b06b9f739323",
 "kind": "financial",
 "title": "Flemish Energiebesluit: Demolition and reconstruction premium EPB recovery condition",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-e2732c95c51ef3bb9e5f7f41",
   "versionId": "1535852",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "Onverminderd de andere gevallen van verplichte terugvordering, wordt de premie door het VEKA teruggevorderd wanneer :"
  },
  {
   "id": "e2",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-e2732c95c51ef3bb9e5f7f41",
   "versionId": "1535852",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "4° uit de voor de heropgerichte woning ingediende EPB-aangifte, of ingeval van een heropgericht appartementsgebouw voor de wooneenheden ervan ingediende EPB-aangiftes, blijkt dat niet aan de op het project van toepassing zijnde EPB-eisen is voldaan;"
  }
 ],
 "actor": {
  "text": "VEKA",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Recover the premium if the relevant EPB declaration shows applicable EPB requirements were not met",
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
  "Publisher version 1535852, recorded period 2026-01-01T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-9125c5f996f99e1a7d9b42e0 (context)

```text
§ 5. De vergunningverlenende overheden bezorgen maandelijks aan het VEKA elektronisch een lijst van de verleende en vernietigde omgevingsvergunningen voor stedenbouwkundige handelingen met als voorwerp de afbraak van een gebouw of gebouwen en de herbouw van woningen of appartementen die ermee gepaard gaat. De minister kan nadere regels vaststellen voor de wijze waarop die gegevens worden bezorgd.
Uit de verleende omgevingsvergunning blijkt dat zij zowel het aspect afbraak als het aspect herbouw van een woning of een appartementsgebouw bevat.
De premie wordt door het VEKA uitbetaald binnen de drie maanden nadat de aanvrager het VEKA het bewijs heeft voorgelegd van het einde van de sloopwerken. De minister kan nadere regels bepalen met betrekking tot de bewijsstukken die worden aanvaard.
```

### flemish-energy-decree-2010 p-e2732c95c51ef3bb9e5f7f41 (cited)

```text
§ 6. Onverminderd de andere gevallen van verplichte terugvordering, wordt de premie door het VEKA teruggevorderd wanneer :
1° de voorwaarden die door of krachtens dit artikel van toepassing zijn, niet zijn nageleefd;
2° de omgevingsvergunning voor stedenbouwkundige handelingen die voor het bouwproject verleend is :
a) niet volledig wordt uitgevoerd binnen de termijnen, vermeld in artikel 99, § 1, eerste lid, 1° en 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
b) wordt vernietigd door de Deputatie, de Raad voor Vergunningsbetwistingen of de Raad van State, en de beslissing of het arrest kracht van gewijsde heeft;
c) voorafgaand aan de ingebruikname van het appartementsgebouw dat of de woning die heropgebouwd zal worden, wordt overgedragen aan een rechtspersoon;
3° de eigendom van de grond, het af te breken gebouw of het appartementsgebouw of de woning in de loop van het bouwproject wordt overgedragen aan een rechtspersoon of met een zakelijk recht wordt belast ten voordele van een rechtspersoon;
4° uit de voor de heropgerichte woning ingediende EPB-aangifte, of ingeval van een heropgericht appartementsgebouw voor de wooneenheden ervan ingediende EPB-aangiftes, blijkt dat niet aan de op het project van toepassing zijnde EPB-eisen is voldaan;
5° voor bouwprojecten waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd vanaf 1 januari 2023 uit de voor de heropgerichte woning ingediende EPB-aangifte, of ingeval van een heropgericht appartementsgebouw voor de wooneenheden ervan ingediende EPB-aangiftes, waaruit blijkt dat het E-peil meer dan E24 bedraagt.
```

### flemish-energy-decree-2010 p-215ae05d9965497802c88c0a (context)

```text
§ 7. In afwijking van paragraaf 1 tot en met 4 komen dossiers waarbij de omgevingsvergunning voor stedenbouwkundige handelingen werd aangevraagd vanaf de dag dat voor de werken en doelgroep die het voorwerp uitmaakt van deze premie een btw-verlaging van minder dan 21% in werking treedt, niet in aanmerking voor de sloop-en-heropbouwpremie indien zij op basis van de federale btw-wetgeving in aanmerking kunnen komen voor de btw-verlaging van minder dan 21% bij sloop en heropbouw.
```

## lk-eed6af13-dd44-4343-9f89-0cfb637f06d0

- inputSha256: `ae540fe4a7445016288f2caa871e4978ab810479b6a8bda40a022fac07416df6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-eed6af13-dd44-4343-9f89-0cfb637f06d0",
 "kind": "deadline",
 "title": "Flemish Energiebesluit: Demolition rebuilding grant payout after evidence of demolition completion",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-9125c5f996f99e1a7d9b42e0",
   "versionId": "1535852",
   "versionStart": "2026-01-01",
   "versionEnd": "",
   "quote": "De premie wordt door het VEKA uitbetaald binnen de drie maanden nadat de aanvrager het VEKA het bewijs heeft voorgelegd van het einde van de sloopwerken."
  }
 ],
 "actor": {
  "text": "VEKA",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Pay the premium within three months after the applicant supplies evidence that demolition works have ended, subject to the other eligibility provisions",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 7.12.1., publisher version 1535852, recorded start 2026-01-01T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-392321e7d6a1387349e0ccac (context)

```text
§ 4. Om in aanmerking te komen voor de premie, vermeld in paragraaf 1, meldt de aanvrager zich, op straffe van onontvankelijkheid, uiterlijk binnen drie maanden vanaf de datum van de verlening van de omgevingsvergunning voor stedenbouwkundige handelingen aan via een webapplicatie die het VEKA daarvoor ter beschikking stelt. De aanmelding bevat minstens de volgende gegevens :
1° de unieke identificatie en de contactgegevens van de premie-aanvrager;
2° een kopie van het ontvangstbewijs van de vergunningverlenende overheid;
3° het rekeningnummer waarop de premie wordt uitbetaald;
4° een verklaring op erewoord dat aan de voorwaarden, vermeld in paragraaf 2, is voldaan;
5° een kopie van de omgevingsvergunning voor stedenbouwkundige handelingen die voor dat dossier is verleend, waaruit blijkt dat voldaan is aan de voorwaarden, vermeld in § 2, 2° ;
6° een verklaring op eer dat men op basis van de federale btw-wetgeving voor dit bouwproject niet in aanmerking kan komen voor het btw-tarief lager dan 21% bij sloop en heropbouw en geen aanvraag daartoe ingediend heeft of zal indienen;
7° voor bouwprojecten waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd vanaf 1 januari 2023 de startverklaring voor de op te richten woning of het op te richten appartementsgebouw, waaruit blijkt dat elke heropgerichte wooneenheid een E-peil van niet meer dan E24 zal halen;
8° het asbestinventarisattest, vermeld in hoofdstuk 3, afdeling 6 van het decreet van 23 december 2011 betreffende het duurzaam beheer van materiaalkringlopen en afvalstoffen, van het af te breken gebouw, of de conformiteitsverklaring van het sloopopvolgingsplan, vermeld in hoofdstuk 4, afdeling 4.3 van hetzelfde decreet, van het af te breken gebouw.
```

### flemish-energy-decree-2010 p-9125c5f996f99e1a7d9b42e0 (cited)

```text
§ 5. De vergunningverlenende overheden bezorgen maandelijks aan het VEKA elektronisch een lijst van de verleende en vernietigde omgevingsvergunningen voor stedenbouwkundige handelingen met als voorwerp de afbraak van een gebouw of gebouwen en de herbouw van woningen of appartementen die ermee gepaard gaat. De minister kan nadere regels vaststellen voor de wijze waarop die gegevens worden bezorgd.
Uit de verleende omgevingsvergunning blijkt dat zij zowel het aspect afbraak als het aspect herbouw van een woning of een appartementsgebouw bevat.
De premie wordt door het VEKA uitbetaald binnen de drie maanden nadat de aanvrager het VEKA het bewijs heeft voorgelegd van het einde van de sloopwerken. De minister kan nadere regels bepalen met betrekking tot de bewijsstukken die worden aanvaard.
```

### flemish-energy-decree-2010 p-e2732c95c51ef3bb9e5f7f41 (context)

```text
§ 6. Onverminderd de andere gevallen van verplichte terugvordering, wordt de premie door het VEKA teruggevorderd wanneer :
1° de voorwaarden die door of krachtens dit artikel van toepassing zijn, niet zijn nageleefd;
2° de omgevingsvergunning voor stedenbouwkundige handelingen die voor het bouwproject verleend is :
a) niet volledig wordt uitgevoerd binnen de termijnen, vermeld in artikel 99, § 1, eerste lid, 1° en 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning;
b) wordt vernietigd door de Deputatie, de Raad voor Vergunningsbetwistingen of de Raad van State, en de beslissing of het arrest kracht van gewijsde heeft;
c) voorafgaand aan de ingebruikname van het appartementsgebouw dat of de woning die heropgebouwd zal worden, wordt overgedragen aan een rechtspersoon;
3° de eigendom van de grond, het af te breken gebouw of het appartementsgebouw of de woning in de loop van het bouwproject wordt overgedragen aan een rechtspersoon of met een zakelijk recht wordt belast ten voordele van een rechtspersoon;
4° uit de voor de heropgerichte woning ingediende EPB-aangifte, of ingeval van een heropgericht appartementsgebouw voor de wooneenheden ervan ingediende EPB-aangiftes, blijkt dat niet aan de op het project van toepassing zijnde EPB-eisen is voldaan;
5° voor bouwprojecten waarvoor de omgevingsvergunning voor stedenbouwkundige handelingen is aangevraagd vanaf 1 januari 2023 uit de voor de heropgerichte woning ingediende EPB-aangifte, of ingeval van een heropgericht appartementsgebouw voor de wooneenheden ervan ingediende EPB-aangiftes, waaruit blijkt dat het E-peil meer dan E24 bedraagt.
```

## lk-25e7344b-1f73-48fa-a24c-fd4d617273ec

- inputSha256: `a214c9f4aa818adcf5f273bf8cfa32bcf3cf2ab6023cf9692a5b045c9359787c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-25e7344b-1f73-48fa-a24c-fd4d617273ec",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Large non-residential EPC label E baseline from 2030",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-250ccb99a9311fb47c8e0214",
   "versionId": "1508362",
   "versionStart": "2024-07-05",
   "versionEnd": "",
   "quote": "Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt."
  }
 ],
 "actor": {
  "text": "Large non-residential unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Continuously hold a valid non-residential EPC showing at least label E from 1 January 2030 under the baseline provision",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "From 1 January 2030",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Minimum label E",
   "evidenceIds": [
    "e1"
   ]
  }
 ],
 "limitations": [
  "Archived article 9.2.6/3., publisher version 1508362, recorded start 2024-07-05T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement.",
  "Earlier or different requirements apply to specified public-sector units in subsequent wording; do not apply baseline universally."
 ]
}
```

### flemish-energy-decree-2010 p-0866e6ca03d8162001af2680 (context)

```text
De installaties in de nieuwbouw van industriële gebouwen waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 maart 2017, voldoen aan de eisen voor technische installaties vermeld in bijlage XII, die bij dit besluit is gevoegd.
De ontwerpvertrektemperatuur θsupply, design van warmteafgiftesystemen met water als warmtetransporterend fluïdum in de nieuwbouw van EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, bedraagt maximaal 45°C. De ontwerpvertrektemperatuur van het warmteafgiftesysteem θsupply, design wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
Het installatierendement ηinst,heat van opwekkers op de eigen site voor centrale verwarming met water als warmtetransporterend fluïdum in nieuw op te richten EPW- en EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2025, bedraagt minimaal 130%. Het installatierendement ηinst,heat van opwekkers voor centrale ruimteverwarming met water als warmtetransporterend fluïdum wordt bepaald conform bijlage V en VI, die bij dit besluit zijn gevoegd.
```

### flemish-energy-decree-2010 p-250ccb99a9311fb47c8e0214 (cited)

```text
Elke grote niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat niet-residentiële gebouwen waaruit blijkt dat minimaal een label E behaald wordt.
In afwijking van het eerste lid voldoen grote niet-residentiële eenheden in publieke gebouwen en gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de OCMW's, de autonome gemeentebedrijven, extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones, de hulpverleningszones en de overheidsbedrijven; met uitzondering van gebouweenheden in gebouwen voor gemeenschapsonderwijs en gesubsidieerd onderwijs, al vanaf 1 januari 2028 aan deze verplichting.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en de niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste en tweede lid en met behoud van toepassing van het vierde en vijfde lid, is de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, tijdens de geldigheid van dit energieprestatiecertificaat vrijgesteld van de verplichtingen, vermeld in het eerste en tweede lid, op voorwaarde dat voldaan is aan de volgende eisen:
1° uit het energieprestatiecertificaat blijkt dat het gebouw of de gebouweenheid voldoet aan de E-peileis;
2° het energieprestatiecertificaat heeft betrekking op het volledige grote niet-residentiële gebouw of de gebouweenheid.
```

### flemish-energy-decree-2010 p-26c8c70646ccbcfd45e8f678 (context)

```text
Elk klein niet-residentieel gebouw of elke kleine niet-residentiële eenheid beschikt vanaf 1 januari 2030 altijd over een geldig energieprestatiecertificaat kleine niet-residentiële gebouwen waaruit blijkt dat, afhankelijk van het type bebouwing, het volgende minimale label behaald is:
2030 2035 2040
kleine niet-residentiële eenheid (kNR) in gebouw met meerdere eenheden of kNR in een gesloten bebouwing D C C
kNR in open of half open bebouwing E D C
In afwijking van het eerste lid kunnen kleine niet-residentiële eenheden er ook voor kiezen om vanaf 1 januari 2030 te voldoen aan de verplichting, vermeld in artikel 9.2.6/3, die wordt opgelegd aan grote niet-residentiële eenheden.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar of als er een erfpacht of opstalrecht op het kleine niet-residentiële gebouw of de kleine niet-residentiële gebouweenheid bestaat, door respectievelijk de erfpachter of de opstalhouder van de kleine niet-residentiële gebouwen en de kleine niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid dienen kleine niet-residentiële eenheden die in hun geheel afgebroken worden, niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de kleine niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de kleine niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de kleine niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de kleine niet-residentiële eenheid.
De melding, vermeld in het vierde lid, 2°, bevat minstens een kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
```

## lk-659c91ba-7b99-45c0-8542-dfbccbadc6de

- inputSha256: `a1726a96c6eb093239309d5c25ec8dc02a08da2150ef6a803d56ae4fff36f820`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-659c91ba-7b99-45c0-8542-dfbccbadc6de",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Non-residential EPC metering evidence",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-699d0fa4901312a54e95c50f",
   "versionId": "1483078",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "De eigenaar, houder van een zakelijk recht of gebruiker van het gebouw of de niet-residentiële gebouweenheid houdt alle meetgegevens van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters bij die nodig zijn om het energieprestatiecertificaat niet-residentiële gebouwen op te maken en stelt die gegevens en alle gegevens die nodig zijn voor de bepaling van de energiescore, ter beschikking van de energiedeskundige type D."
  }
 ],
 "actor": {
  "text": "Owner, holder of a real right or user of the building or non-residential unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Keep metering data needed to prepare the non-residential EPC and provide it and energy-score data to the type D energy expert",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.2.6/1., publisher version 1483078, recorded start 2023-09-07T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-f336fbbfbc91a41880442467 (context)

```text
In de gevallen vermeld in artikel 9.2.3, § 1, derde lid, artikel 9.2.3/1, § 1, derde lid, artikel 9.2.4, derde lid, artikel 9.2.8, § 1, derde lid, artikel 9.2.8/1, § 1, derde lid en artikel 9.2.9, derde lid, bezorgt de eigenaar van een gebouweenheid binnen het appartementsgebouw ook een kopie van het energieprestatiecertificaat gemeenschappelijke delen aan de kandidaat-koper of de kandidaat-huurder.
```

### flemish-energy-decree-2010 p-699d0fa4901312a54e95c50f (cited)

```text
De eigenaar, houder van een zakelijk recht of gebruiker van het gebouw of de niet-residentiële gebouweenheid houdt alle meetgegevens van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters bij die nodig zijn om het energieprestatiecertificaat niet-residentiële gebouwen op te maken en stelt die gegevens en alle gegevens die nodig zijn voor de bepaling van de energiescore, ter beschikking van de energiedeskundige type D.
De meterstanden van nutsmeters, elektriciteitsmeters, gasmeters, warmtemeters en brandstofdebietmeters die nodig zijn om het hernieuwbare aandeel te bepalen, worden jaarlijks in een webapplicatie geregistreerd door de eigenaar, de houder van een zakelijk recht, de gebruiker of een energiedeskundige type D, aangesteld door de eigenaar, de houder van een zakelijk recht of gebruiker. De minister bepaalt op welke wijze de meterstanden opgenomen en geregistreerd moeten worden.
De minister kan nadere regels vaststellen over het gebruik van de meters in het kader van de opmaak van het energieprestatiecertificaat voor niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-5c69255d59a4c361b4c4bcc3 (context)

```text
Alle grote niet-residentiële eenheden beschikken continu over een geldig energieprestatiecertificaat voor niet-residentiële gebouwen en dit vanaf de hierna volgende data:
1° de publieke gebouwen en de gebouwen die geen publiek gebouw zijn maar worden gebruikt door de federale overheid, inclusief de parastatalen; de Vlaamse overheid, inclusief de intern en extern verzelfstandigde agentschappen; de provinciale overheden, inclusief de autonome provinciebedrijven en de extern verzelfstandigde agentschappen; de gemeentelijke overheden, inclusief de O.C.M.W.'s, autonome gemeentebedrijven, de extern verzelfstandigde agentschappen en verenigingen en vennootschappen voor maatschappelijk welzijn; de intergemeentelijke samenwerkingsverbanden; de politiezones; de hulpverleningszones en de overheidsbedrijven: 1 januari 2024;
2° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte groter dan of gelijk aan 1000 m2: 1 januari 2025;
3° de grote niet-residentiële eenheden ander dan vermeld in punt 1°, met een bruikbare vloeroppervlakte kleiner dan 1000 m2: 1 januari 2026.
Aan de verplichting, vermeld in het eerste lid, wordt voldaan door de eigenaar, de houder van een zakelijk recht of als er een erfpacht of opstalrecht op het niet-residentiële gebouw of de niet-residentiële gebouweenheid bestaat door respectievelijk de erfpachter of de opstalhouder van de niet-residentiële gebouwen en niet-residentiële gebouweenheden, vermeld in het eerste lid.
In afwijking van het eerste lid hoeven grote niet-residentiële eenheden die in hun geheel afgebroken worden niet te voldoen aan de verplichting, vermeld in het eerste lid, als cumulatief voldaan wordt aan de volgende voorwaarden:
1° voor de sloop van de grote niet-residentiële eenheid is een omgevingsvergunning verleend dat het aspect afbraak bevat conform in artikel 4.2.1, 1°, c) van de Vlaamse Codex Ruimtelijke Ordening;
2° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid meldt dat bij het VEKA uiterlijk één maand voor de verplichting, vermeld in het eerste lid, in werking treedt, of in voorkomend geval, één maand voordat het energieprestatiecertificaat vernieuwd moet worden;
3° de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder van de grote niet-residentiële eenheid bewijst uiterlijk binnen vijf jaar nadat de omgevingsvergunning is verleend als vermeld in 1°, het einde van de sloopwerken van de grote niet-residentiële eenheid.
De melding, vermeld in het derde lid, 2°, bevat minstens en kopie van de verleende vergunning, de ligging en de gegevens van de eigenaar, houder van een zakelijk recht, erfpachter of opstalhouder. De minister kan nadere regels bepalen voor de vorm en de inhoud van de melding.
In afwijking van het eerste lid en met behoud van toepassing van het derde en vierde lid kan de eigenaar, de houder van een zakelijk recht of in voorkomend geval de erfpachter of de opstalhouder van een grote niet-residentiële eenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het volledige grote niet-residentiële gebouw of de gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan verplichting, vermeld in het eerste lid.
```

## lk-846bf55e-1991-4447-a182-a66c401ab638

- inputSha256: `7b8807d9ac65819ea138675dec973db54797d979fe8c20f7d5d1e42d55fe8ef9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.2.0",
 "id": "lk-846bf55e-1991-4447-a182-a66c401ab638",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Non-residential real-right deed EPC statement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-10b543eb2f4ecf0c07a452cf",
   "versionId": "1483084",
   "versionStart": "2023-09-07",
   "versionEnd": "",
   "quote": "Iedereen die een onderhandse akte voor de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid opmaakt, moet vermelden of er voor het gebouw of de niet-residentiële gebouweenheid een geldig energieprestatiecertificaat niet-residentiële gebouwen bestaat en of het ter kennis werd gebracht van de opstalhouder of erfpachthouder."
  }
 ],
 "actor": {
  "text": "Drafter of private deed creating or transferring superficies or emphyteusis over a non-residential building or unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "State whether a valid non-residential EPC exists and whether it was communicated to the right holder",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.2.8/1., publisher version 1483084, recorded start 2023-09-07T00:00:00, recorded end unknown; these are source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-b8eba2b4a4bbfa5b893cef2d (context)

```text
§ 1. Een eigenaar die een opstalrecht of een erfpachtrecht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid vestigt of overdraagt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de onderhandse akte, of indien er geen onderhandse akte is voor het verlijden van de authentieke akte.".
De eigenaar moet op eenvoudig verzoek van een kandidaat-opstalhouder of kandidaat-erfpachter hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid draagt de eigenaar aan de opstalhouder of erfpachter een geldig energieprestatiecertificaat niet-residentiële gebouwen over.
```

### flemish-energy-decree-2010 p-10b543eb2f4ecf0c07a452cf (cited)

```text
§ 2. Iedereen die een onderhandse akte voor de vestiging of de overdracht van het opstalrecht of de erfpacht op een niet-residentieel gebouw of op een niet-residentiële gebouweenheid opmaakt, moet vermelden of er voor het gebouw of de niet-residentiële gebouweenheid een geldig energieprestatiecertificaat niet-residentiële gebouwen bestaat en of het ter kennis werd gebracht van de opstalhouder of erfpachthouder.
```

### flemish-energy-decree-2010 p-25e85e26cbe9427d4e410880 (context)

```text
§ 3. In alle authentieke akten voor de vestiging of de overdracht van het opstalrecht of de erfpacht op niet-residentiële gebouwen of niet-residentiële gebouweenheden neemt de instrumenterende ambtenaar in de verklaring van de eigenaar of hun gemandateerden op of de opstalhouder of erfpachter voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldig energieprestatiecertificaat niet-residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de opstalhouder of erfpachter ter beschikking werd gesteld en neemt de datum en de unieke code van het geldig energieprestatiecertificaat niet-residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de vestiging van een opstalrecht of erfpacht bij niet-residentiële gebouwen en bij niet-residentiële gebouweenheden heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste niet-residentiële gebouw of de bewuste niet-residentiële gebouweenheid geen geldig energieprestatiecertificaat niet-residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

## lk-570153cb-6230-44ab-94e7-357d9dad9bc7

- inputSha256: `7a14897bd9f5fdf855e91905742f9bdf8d29dce96a0ee32584578c4ff215bdc6`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-570153cb-6230-44ab-94e7-357d9dad9bc7",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Non-residential rental EPC",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-89b731b7f5ceb674cb2e6088",
   "versionId": "1483085",
   "versionStart": "2023-10-01",
   "versionEnd": "",
   "quote": "Een eigenaar of de houder van een zakelijk recht die een niet-residentieel gebouw of een niet-residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen."
  }
 ],
 "actor": {
  "text": "Owner or holder of a real right renting a non-residential building or unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Hold a non-residential EPC",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Publisher version 1483085, recorded period 2023-10-01T00:00:00 to ?; this is source metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; check surrounding conditions, exceptions, subsequent law and current applicability independently. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-25e85e26cbe9427d4e410880 (context)

```text
§ 3. In alle authentieke akten voor de vestiging of de overdracht van het opstalrecht of de erfpacht op niet-residentiële gebouwen of niet-residentiële gebouweenheden neemt de instrumenterende ambtenaar in de verklaring van de eigenaar of hun gemandateerden op of de opstalhouder of erfpachter voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldig energieprestatiecertificaat niet-residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het geldig energieprestatiecertificaat niet-residentiële gebouwen aan de opstalhouder of erfpachter ter beschikking werd gesteld en neemt de datum en de unieke code van het geldig energieprestatiecertificaat niet-residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de vestiging van een opstalrecht of erfpacht bij niet-residentiële gebouwen en bij niet-residentiële gebouweenheden heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste niet-residentiële gebouw of de bewuste niet-residentiële gebouweenheid geen geldig energieprestatiecertificaat niet-residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

### flemish-energy-decree-2010 p-89b731b7f5ceb674cb2e6088 (cited)

```text
Een eigenaar of de houder van een zakelijk recht die een niet-residentieel gebouw of een niet-residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat niet-residentiële gebouwen.
Het energieprestatiecertificaat niet-residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de nieuwe huurovereenkomst.
De eigenaar of de houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-huurder hem een geldig energieprestatiecertificaat niet-residentiële gebouwen kunnen voorleggen. Bij het aangaan van een nieuwe huurovereenkomst verstrekt de eigenaar of de houder van een zakelijk recht van het gebouw de huurder een kopie van een geldig energieprestatiecertificaat niet-residentiële gebouwen.
```

### flemish-energy-decree-2010 p-e172165596d972044ecf078b (context)

```text
In afwijking van artikel 9.2.6/3, eerste lid, artikel 9.2.8, § 1, eerste lid, artikel 9.2.8/1, §1, eerste lid, en artikel 9.2.9, eerste lid, kan de eigenaar of de houder van een zakelijk recht van een niet-residentieel gebouw of een niet-residentiële gebouweenheid die al over een geldig energieprestatiecertificaat bij de bouw beschikt, dat slaat op het hele gebouw of de hele niet-residentiële gebouweenheid, het voormelde energieprestatiecertificaat gebruiken om te voldoen aan de verplichtingen, vermeld in artikel 9.2.6/3, artikel 9.2.8, § 1, tweede en derde lid, § 2 en § 3, artikel 9.2.8/1, §1, tweede en derde lid, §2 en §3, en in artikel 9.2.9, tweede en derde lid.
```

## lk-23aa11d8-f0f1-40d3-9f1a-917d27fbe5be

- inputSha256: `028798a55726c026e3c6529165d581178510be96c73ab2a009a8abbca7a35ff9`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-23aa11d8-f0f1-40d3-9f1a-917d27fbe5be",
 "kind": "obligation",
 "title": "Flemish Energiebesluit: Residential rental EPC",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-energy-decree-2010",
   "sourceSha256": "64caefb8c3fd872cb4cfa51c15a68515ef858f67e892fd3aa0c7f5dc0257fe5a",
   "passageId": "p-9cd02c0b41add9a15bfb83fd",
   "versionId": "1483056",
   "versionStart": "2023-10-01",
   "versionEnd": "",
   "quote": "Een eigenaar of de houder van een zakelijk recht die een residentieel gebouw of een residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat residentiële gebouwen."
  }
 ],
 "actor": {
  "text": "Owner or holder of a real right",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Hold a residential EPC when renting out a residential building or unit",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Archived article 9.2.4., publisher version 1483056, recorded start 2023-10-01T00:00:00, recorded end unknown; these are metadata, not verified legal applicability.",
  "Only the narrow cited claim is proposed; surrounding exceptions, related enactments, later amendments and current applicability must be independently checked. No executable rule or entitlement."
 ]
}
```

### flemish-energy-decree-2010 p-55e530968d449954cfb67994 (context)

```text
§ 3. In alle authentieke akten voor de vestiging of de overdracht van het opstalrecht of de erfpacht op residentiële gebouwen of op residentiële gebouweenheden neemt de instrumenterende ambtenaar in de verklaring van de eigenaar, de houder van een zakelijk recht of hun gemandateerden op of de opstalhouder of erfpachter voor het verlijden van de authentieke akte op de hoogte is gebracht van het bestaan en de inhoud van het geldig energieprestatiecertificaat residentiële gebouwen. De instrumenterende ambtenaar vermeldt in de authentieke akte of het geldig energieprestatiecertificaat residentiële gebouwen aan de opstalhouder of erfpachter ter beschikking werd gesteld en neemt de datum en de unieke code van het geldig energieprestatiecertificaat residentiële gebouwen in de authentieke akte op.
In het kader van de uitoefening van zijn functie als instrumenterende ambtenaar bij de vestiging van een opstalrecht of erfpacht bij residentiële gebouwen en bij residentiële gebouweenheden heeft de instrumenterende ambtenaar leesrecht in de energieprestatiecertificatendatabank.
Als de instrumenterende ambtenaar bij het verlijden van de authentieke akte vaststelt dat er voor het bewuste residentiële gebouw of de bewuste residentiële gebouweenheid geen geldig energieprestatiecertificaat residentiële gebouwen beschikbaar is, brengt hij het VEKA daarvan onmiddellijk op de hoogte.
```

### flemish-energy-decree-2010 p-9cd02c0b41add9a15bfb83fd (cited)

```text
Een eigenaar of de houder van een zakelijk recht die een residentieel gebouw of een residentiële gebouweenheid verhuurt, beschikt over een energieprestatiecertificaat residentiële gebouwen.
Het energieprestatiecertificaat residentiële gebouwen moet beschikbaar zijn:
1° als er publiciteit wordt gemaakt: ten laatste bij de eerste bekendmaking van die publiciteit;
2° als er geen publiciteit wordt gemaakt: ten laatste voorafgaand aan het sluiten van de nieuwe huurovereenkomst.
De eigenaar of de houder van een zakelijk recht moet op eenvoudig verzoek van een kandidaat-huurder een geldig energieprestatiecertificaat residentiële gebouwen kunnen voorleggen. Bij het aangaan van een nieuwe huurovereenkomst verstrekt de eigenaar van het gebouw of de gebouweenheid de huurder een kopie van een geldig energieprestatiecertificaat residentiële gebouwen.
```

### flemish-energy-decree-2010 p-b6093259f681a8528336ec55 (context)

```text
Als er in het kader van echtscheiding of de beëindiging van een al dan niet wettelijke samenwoning een notariële overdracht in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van het residentieel gebouw en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan geldt de verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, niet.
Als een notariële overdracht in volle eigendom van een deel van die volle eigendom plaatsvindt tussen natuurlijke personen die allen reeds eigenaar zijn van één residentieel gebouw in kwestie, en waarbij minstens een van hen daar zijn hoofdverblijfplaats heeft en behoudt, dan geldt de verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, niet.
De verplichting, vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid, is niet van toepassing op authentieke akten met een declaratieve werking.
In geval een rechtspersoon wordt gesplitst of indien een rechtspersoon fusioneert met, of wordt overgenomen door een andere rechtspersoon, dan ontstaat door die splitsing, fusie of overneming voor de gebouwen van die rechtspersonen echter geen verplichting, als vermeld in artikel 9.2.3, §1, eerste lid en artikel 9.2.3/1, §1, eerste lid.
```

