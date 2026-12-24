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
  "seconds": 11.8,
  "detail": "run by the remote factory executor at c0fdfd88025fbf577b9762dabbe8a20a20ae39e8"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 4.9,
  "detail": "run by the remote factory executor at c0fdfd88025fbf577b9762dabbe8a20a20ae39e8"
 }
]
```

## lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25

- inputSha256: `1c12f1ce8b7508423cadaa2a207a1ceb32b67fb374b978af0c8d8f744806abf3`
- dependencyDigests: `{"lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387": "20d37b199508b2201327e6d6d491f50cbbb7ec7104fb2ff38fccf4bd3105028c"}`
- passages: pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-5f9ca06baa38584ef901f81b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25","kind":"obligation","title":"PC 124 asbestos demolition and removal workers (agreement 123570, art. 6, as replaced from 1 December 2021): category II A pay after the person's certificate and two positive evaluations, then category III after 2 years; new entrants not enrolled in the training within a year move to II A after 1 year, and workers already in service had to be enrolled before 1 April 2023","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e2","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"en die blootgesteld zijn aan het asbestrisico."},{"id":"e3","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e4","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"caat hebben behaald na 32 uur basisopleiding en na twee positieve"},{"id":"e5","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te"},{"id":"e6","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na"},{"id":"e7","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"de opleiding, een tweede evaluatie 1 jaar na de opleiding)."},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"gebeuren aan de hand van de criteria om tot een positieve evaluatie te"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"komen opgenomen in het standaard evaluatieformulier opgemaakt"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"De nieuwkomers die binnen het jaar na aanwerving niet werden"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"ingeschreven in een opleiding om het bedoelde persoonscertificaat te"},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e16","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e19","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-edac956af605e33e22b2572b","quote":"Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention\narbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur\nding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu\npersoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023\ningeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils\nhalen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.\ncategorie II A."}],"actor":{"text":"PC 124 employer of workers in the demolition and/or removal of asbestos or asbestos-containing materials who use specific protective equipment and are exposed to the asbestos risk.","evidenceIds":["e1","e2"]},"action":{"text":"Raises their wage to at least that of category II A once they have obtained the person's certificate after 32 hours of basic training and two positive evaluations with the same employer; after a positive evaluation they move to category III after 2 years.","evidenceIds":["e3","e4","e5"]},"conditions":[{"text":"The first evaluation takes place 6 months after the training and the second 1 year after the training.","evidenceIds":["e6","e7"]},{"text":"The evaluation uses the criteria in the standard evaluation form of Constructiv.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"New entrants who were not enrolled, within the year after recruitment, in a training for the person's certificate move automatically to category II A after 1 year.","evidenceIds":["e10","e11","e12"]},{"text":"Transitional rule (art. 6 of agreement 172483): workers already in service when that agreement entered into force who did not yet have the person's certificate had to be enrolled in a training for it before 1 April 2023. Otherwise they moved automatically to category II A at that moment.","evidenceIds":["e19"]}],"timing":[{"text":"The asbestos rule is the third indent of the third paragraph of art. 6 of agreement 123570/CO/124 as replaced by art. 3 of agreement 172483/CO/124 of 20 January 2022, in force from 1 December 2021. That agreement was made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced rule binds generally from 22 December 2021 at the earliest.","evidenceIds":["e13","e14","e15","e16","e3","e5","e12","e17","e18"]}],"quantities":[{"text":"32 hours of basic training; evaluations at 6 months and 1 year; category III after 2 years.","evidenceIds":["e4","e6","e7","e5"]}],"limitations":["The text does not say whether the 2 years to category III run from the second evaluation or from another moment. For 1 to 21 December 2021 the position of employers not bound through a signatory organisation was not established (art. 26 of the Act of 5 December 1968; the publication date it depends on was not read). The extension to workers who process weakly bound asbestos waste (art. 11bis) is recorded in lk-e9100432-4505-45e0-8f68-dbe1270807b8. Amendments after 2022 were not searched for.","Split on 23 December 2026 from lk-69851fdc-ced9-456e-86f0-5c1685dc143d; this record states only the category steps of asbestos workers.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","evidenceIds":["e3"],"note":"Atomic successor: the category steps of asbestos workers."},{"type":"DEPENDS_ON","target":"lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387","evidenceIds":["e3"],"note":"The asbestos item is part of the category II list of art. 6."}]}
```

## lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09

- inputSha256: `6beb956173ce6f01cf018325fb960543032f386c19b9f42937c2df87f1101ce1`
- dependencyDigests: `{"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106": "ed3dc2435a8df392117f03a0811b0adc0845b16a42d7413fdca7f09b8f1ebb31"}`
- passages: wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-904828c5f2299f8b4c74bf22 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-95c9d2c4246e69f302e6fbd9 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09","kind":"obligation","title":"Wage Protection Act art. 5: wages are paid in scriptural money, by circular cheque or transfer; cash where a sector agreement, implicit agreement or custom provides for it, against a signed receipt, or on request for the part that cannot be attached; no bank charges deducted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon wordt in giraal geld betaald."},{"id":"e3","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"2° een circulaire check of"},{"id":"e4","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"een overschrijving op een bank- of postcheckrekening."},{"id":"e5","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"De post- of banktaks mag niet worden afgetrokken van het loon."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>"},{"id":"e9","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald."},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"§ 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage in scriptural money: by circular cheque or by transfer to a bank or postal cheque account (royal decree of 5 March 1986, art. 1).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The worker may in any case choose a circular cheque rather than a transfer.","evidenceIds":["e5"]},{"text":"Postal or bank charges may not be deducted from the wage.","evidenceIds":["e6"]}],"exceptions":[{"text":"Cash payment by hand is allowed where a collective agreement concluded in a joint body, an implicit agreement or a custom in the sector provides for it.","evidenceIds":["e7"]},{"text":"On payment by hand the employer must present a receipt to the worker for signature.","evidenceIds":["e1"]},{"text":"Where the wage, or the bank or postal cheque account into which it is paid, is subject to attachment or transfer, the part of the wage that cannot be transferred or attached is paid, at the worker's request, by hand, by circular cheque or in another way set by the King (art. 5, § 6).","evidenceIds":["e10"]},{"text":"Where the worker is an illegally staying third-country national whose postal address and account details the employer does not know, the employer transfers the unpaid wage to the postal cheque account of the Deposit and Consignment Fund (art. 5, § 4/1).","evidenceIds":["e11"]}],"timing":[{"text":"The rule in this wording applies from 1 October 2016 (Act of 23 August 2015, art. 2; the consolidation footnote points to transitional rules in its art. 4). That Act is not archived.","evidenceIds":["e8"]},{"text":"Item 1° of the list in the royal decree of 5 March 1986 was deleted from 26 November 2026; its former content is not in the archived text.","evidenceIds":["e9"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. The royal decrees of 5 March 1986 (arts. 1 and 3) and 26 December 2015 (arts. 1 to 5) were read and are cited; other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","Whether an implicit agreement or custom on cash payment exists for joint committee 124, and whether a PC 124 collective agreement allows cash payment, was not established; whether a construction company may pay in cash is UNKNOWN. The moment at which a scriptural payment counts as made (art. 5 § 5 of the Act and art. 2 of the royal decree of 5 March 1986) is not covered.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only how wages are paid: scriptural money, the cash exception, the receipt and bank charges.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e2"],"note":"Atomic successor: how wages are paid: scriptural money, the cash exception, the receipt and bank charges."},{"type":"DEPENDS_ON","target":"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106","evidenceIds":["e2"],"note":"An implicit agreement or custom counts only if it was established and published under the royal decree of 26 December 2015."}]}
```

## lk-620cc963-8226-4486-8f3c-21d7ff28764e

- inputSha256: `4c6a6313530cfe052721b933d1572c177edb2de625dc4a71e1900800be1dc39b`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-27b97e15f0e3639db444a94f (context), unemployment-royal-decree-1991/p-84f2f66f75d40a683bcd6e10 (cited), unemployment-royal-decree-1991/p-3ea12490a08480f257e205d9 (cited), unemployment-royal-decree-1991/p-ae8779dc25c0b4adcddaad6a (cited), unemployment-ministerial-decree-1991/p-5440eedbdc4c04b48bc75f61 (context), unemployment-ministerial-decree-1991/p-3307f104f5ebc0f2e7d7b0b5 (cited), unemployment-ministerial-decree-1991/p-1920858742278a965f7bd775 (context), unemployment-royal-decree-1991/p-b9e0d9e7c15c333cbc355a35 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-620cc963-8226-4486-8f3c-21d7ff28764e","kind":"definition","title":"Unemployment royal decree arts. 44 and 45: benefits require being without work and wage through circumstances beyond one's will; work includes activity for a third party for a wage or benefit that can contribute to the upkeep of the worker or the family and any own activity that can enter economic exchange","jurisdiction":"BE","regulatoryIds":["REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-84f2f66f75d40a683bcd6e10","quote":"Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn."},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen."},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren."},{"id":"e5","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :"},{"id":"e6","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"Een werkloze kan, mits akkoord van de directeur, een vrijwillige en gratis activiteit voor een privé-persoon uitoefenen, indien deze activiteit niet plaats vindt in de professionele sfeer en de activiteit het voorwerp uitgemaakt heeft van een voorafgaandelijke aangifte bij het werkloosheidsbureau."},{"id":"e7","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"De voorafgaandelijke aangifte bedoeld in het vorig lid moet schriftelijk worden gedaan"},{"id":"e8","sourceId":"unemployment-ministerial-decree-1991","passageId":"p-3307f104f5ebc0f2e7d7b0b5","quote":"Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn."},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :"},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-3ea12490a08480f257e205d9","quote":"In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :\n1° studies betreffende de haalbaarheid van het vooropgestelde project;\n2° het inrichten van lokalen en het aanleggen van het materiaal;\n3° het leggen van contacten nodig voor de inwerkingstelling van het project."},{"id":"e11","sourceId":"unemployment-royal-decree-1991","passageId":"p-ae8779dc25c0b4adcddaad6a","quote":"De afwijking voorzien in het voorgaande lid geldt slechts gedurende ten hoogste zes maanden en kan slechts eenmaal verleend worden."}],"actor":{"text":"Any unemployed worker, including a temporarily unemployed worker.","evidenceIds":["e1"]},"action":{"text":"To receive benefits the worker must be without work and without wage through circumstances beyond his will; 'work' includes activity for oneself that can enter the economic exchange of goods and services (beyond ordinary management of one's own property) and activity for a third party for which the worker receives any wage or material benefit that can contribute to the upkeep of the worker or the family.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Activity for a third party is presumed, until proven otherwise, to yield a wage or material benefit.","evidenceIds":["e4"]}],"exceptions":[{"text":"Certain activities are not work, such as non-commercial leisure activities meeting cumulative conditions, unpaid artistic training, guardianship of unaccompanied minors and some volunteer firefighting.","evidenceIds":["e5","e9"]},{"text":"Ministerial rules (ministerial decree of 26 November 1991, art. 18): with the director's agreement an unemployed person may do a voluntary, unpaid activity for a private person if it is outside the professional sphere and was declared beforehand in writing to the unemployment office; no decision within 12 working days of a complete declaration counts as acceptance.","evidenceIds":["e6","e7","e8"]},{"text":"An unemployed person who prepares to set up as self-employed or to found an undertaking may, after a prior declaration to the unemployment office, keep benefits while doing feasibility studies, fitting out premises and installing equipment, and making the contacts needed to start (art. 45). This applies for at most six months and can be granted only once.","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-76e886cae64e0bf6b79a52b2da500517 (p-84f2f66f75d40a683bcd6e10, p-3ea12490a08480f257e205d9).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","For Flie, attendance by a worker on a declared temporary-unemployment day may be work in this sense; Flie should show such a day as a conflict for the office rather than silently record it. Whether a given attendance is work under art. 45 is not decided here. 9 December 2026 follow-up: the ministerial rule on voluntary activity for a private person (art. 18 of the ministerial decree, source unemployment-ministerial-decree-1991) is now recorded.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from unemployment-ministerial-decree-1991 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the upkeep element of art. 45, first paragraph, 2° and the derogation for preparing a self-employed activity are now stated."]}
```

## lk-764001e2-cfd2-473a-a933-8f079270ef98

- inputSha256: `1fd006e70e1f6b913f324c4c0a8042db82abe56c7895cbbe4dc2e2878f306359`
- dependencyDigests: `{}`
- passages: dimona-royal-decree-2002-recopy-2026-12/p-4a0d41b744b731813a52d157 (context), dimona-royal-decree-2002-recopy-2026-12/p-e74d69280d4e4abef0f43563 (cited), dimona-royal-decree-2002-recopy-2026-12/p-74df6399c1a2667dab6fe47a (context), dimona-royal-decree-2002-recopy-2026-12/p-aa67cabb87bb556af21aff77 (context), dimona-royal-decree-2002-recopy-2026-12/p-4d9dd2329f1d5d5dfc0d6ebe (cited), dimona-royal-decree-2002-recopy-2026-12/p-f96bb6e19d102acafe9002eb (context), dimona-royal-decree-2002-recopy-2026-12/p-13c2e4d93ac408aec5defacd (cited), dimona-royal-decree-2002-recopy-2026-12/p-7b30e2c9e38e8227f628456f (cited), dimona-royal-decree-2002-recopy-2026-12/p-56686a83a32a56b95e63cd88 (context), dimona-royal-decree-2002-recopy-2026-12/p-66c7682040fae864da1cabc1 (cited), dimona-royal-decree-2002-recopy-2026-12/p-31060e4fc903d2499f3e8644 (context), dimona-royal-decree-2002-recopy-2026-12/p-2ab64161192e2c7cd12e682d (context), dimona-royal-decree-2002-recopy-2026-12/p-65ade6229837ffa353b2111d (cited), dimona-royal-decree-2002-recopy-2026-12/p-71dd376c2bb5f7468353ed45 (context), dimona-royal-decree-2002-recopy-2026-12/p-071a909650e11a48bed6edf4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-764001e2-cfd2-473a-a933-8f079270ef98","kind":"definition","title":"Dimona royal decree of 5 November 2002, scope (arts. 1 and 3, as archived): employers declare the employment of their employees, except the persons listed in art. 3, § 1, 2°","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector."},{"id":"e5","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-e74d69280d4e4abef0f43563","quote":"Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca"},{"id":"e7","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-4d9dd2329f1d5d5dfc0d6ebe","quote":"Dit besluit is van toepassing op de werkgevers en op de werknemers."},{"id":"e8","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"Evenwel worden uit het toepassingsgebied uitgesloten :"},{"id":"e10","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>"},{"id":"e11","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-66c7682040fae864da1cabc1","quote":"ophouden uitwerking te hebben op (1 januari 2005)."},{"id":"e12","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-65ade6229837ffa353b2111d","quote":"deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee"},{"id":"e13","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-7b30e2c9e38e8227f628456f","quote":"Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :"},{"id":"e14","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"2° de personen bedoeld in de artikelen 16, 16bis, [2 ...]2 (17ter, § 1er,) 17quinquies (,17 sexies) en 18 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969"},{"id":"e15","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"5° [1 [4 ...]4;]1\n[1 6° [4 ...]4.]1"},{"id":"e16","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"1° [3 ...]3"},{"id":"e17","sourceId":"dimona-royal-decree-2002-recopy-2026-12","passageId":"p-13c2e4d93ac408aec5defacd","quote":"4° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>"}],"actor":{"text":"The employer. Employees are the persons whose employment is declared; the decree covers them but does not give them the duty to declare.","evidenceIds":["e7","e13"]},"action":{"text":"Communicates the data of the declaration to the institution that collects the social security contributions. In principle this covers all employers and all employees, in the private and the public sector.","evidenceIds":["e13","e1","e7"]},"conditions":[{"text":"For the persons referred to in art. 17, § 1, first paragraph, 1° and 3° to 7°, of the royal decree of 28 November 1969, the employer also communicates the data of art. 7/2.","evidenceIds":["e12"]}],"exceptions":[{"text":"Excluded are the persons referred to in arts. 16, 16bis, 17ter, § 1, 17quinquies, 17sexies and 18 of the royal decree of 28 November 1969 (art. 3, § 1, 2°). Points 1° and 3° to 6° of art. 3, § 1 no longer contain an exclusion in the archived text.","evidenceIds":["e8","e14","e16","e10","e17","e15"]}],"timing":[{"text":"A temporary exclusion of occasional workers in horticulture and in hotels and catering has ended. Art. 13 says that it ceased to have effect on 1 January 2005; the notes in art. 3 date the removal of points 3° and 4° from 1 July 2006. The exact end date is not settled here.","evidenceIds":["e5","e11","e10","e17"]}],"limitations":["Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).","Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked.","The statement that the declaration covers all employers and employees in both sectors, and the description of the temporary exclusion, come from the 2002 Report to the King: explanatory text, not operative law.","History only: the 2002 Report to the King lists more exclusions (among them miners, merchant seamen, occasional work, volunteers and trainees within their traineeship). That list no longer matches art. 3, § 1 and must not be used for current exclusions.","No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation.","The royal decree of 28 November 1969 was not read, so who the persons named in point 2° are is not described here.","Evidence repair, 23 December 2026: the quotations from dimona-royal-decree-2002 now cite the fresh official Justel copy archived under the same name with the suffix -recopy-2026-12, because the earlier file had permanently lost characters. Apart from the lost characters the quoted wording is the same; passage IDs of the earlier file named in these limitations refer to that file, which stays archived."]}
```

## lk-7cf34716-000a-41f7-89d3-638e066372a6

- inputSha256: `7ba95521e4abc1afcc178e9a8a99b5e804e470c5720691c2a2e3c1cb9cb07e35`
- dependencyDigests: `{}`
- passages: social-penal-code-2010/p-a16320018968adeabedc8c48 (context), social-penal-code-2010/p-9456c4936951d8bfa76902fd (cited), social-penal-code-2010/p-e88ae434c4427dac8975636b (cited), social-penal-code-2010/p-c8dc74f40e8243c3b57e74a7 (context), social-penal-code-2010/p-4c3bdc6889985bcf36129f53 (cited), social-penal-code-2010/p-7ce9a3031f0ce58a2010394a (context), social-penal-code-2010/p-849d25b0853d5228ebf286ab (context), social-penal-code-2010/p-ff956e1f5040ea3564f20762 (context), social-penal-code-2010/p-a82d57cfa4ba78d7371d4f6a (cited), social-penal-code-2010/p-6542167a0c20fcb63ebddfd8 (cited), social-criminal-law-amendment-act-2026-03-16/p-30f7408518c075f230eb2b24 (context), social-criminal-law-amendment-act-2026-03-16/p-7718f8c9c18de88e0b38507e (cited), social-criminal-law-amendment-act-2026-03-16/p-7dc71b1cc1831547e73bfbe0 (context), social-criminal-law-amendment-act-2026-03-16/p-b6b3771e06703926feb5c48b (context), social-criminal-law-amendment-act-2026-03-16/p-439bc5a4d1330db3b847801d (cited), social-criminal-law-amendment-act-2026-03-16/p-4411f702b33e46aecdc7e7e4 (context), subcontracting-act-2024-05-15/p-c879b15785bfd6e695a37a1d (context), subcontracting-act-2024-05-15/p-d65a1f4731be8238e6669c1e (cited), subcontracting-act-2024-05-15/p-ea19893cef3279d9efdff27b (context), social-criminal-law-amendment-act-2026-03-16/p-77d9dbf6581a389801c339c1 (context), social-criminal-law-amendment-act-2026-03-16/p-5ed616d21d3cf9c0e780426d (cited), social-criminal-law-amendment-act-2026-03-16/p-f4811a4c5cfef356930d93b3 (context), criminal-surcharges-act-1952-03-05/p-89eb1a6ac3e921f13e3a70a0 (context), criminal-surcharges-act-1952-03-05/p-ffcd467d4bd7204ab2e43494 (cited), criminal-surcharges-act-1952-03-05/p-6d0586e79d3bb6823797130b (context), social-criminal-law-amendment-act-2026-03-16/p-5914a66e502a7134388b09ac (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (cited), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (context), social-penal-code-2010/p-18e6e5f2c74ca7c2aeed4e4a (context), social-penal-code-2010/p-739c3b86722262f5c7dc1e2f (cited), social-penal-code-2010/p-1fa7b17269a71bb96f79837b (context), criminal-code-book-1-introduction-act-2024-02-29/p-718f24a32bc3e2508c2ff4bd (context), criminal-code-book-1-introduction-act-2024-02-29/p-e009e042cd21ea934f66fddb (cited), criminal-code-book-1-introduction-act-2024-02-29/p-81309e8beab4b58f7ec212df (context), criminal-code-book-1-introduction-act-2024-02-29/p-99df833b74d2e002d6d4276e (context), criminal-code-book-1-introduction-act-2024-02-29/p-9a6e1377e8647755f16c613a (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c025f9cf55afa75c207eb8e (context), criminal-code-book-1-introduction-act-2024-02-29/p-fb028193f1b787890a08092b (context), criminal-code-book-1-introduction-act-2024-02-29/p-f0803676ea34e8a468ce19c1 (cited), criminal-code-book-1-introduction-act-2024-02-29/p-c6839a807225a75185772b38 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-d393b8e0105220cbd08e9584 (context), criminal-code-harmonisation-act-ii-2026-03-30/p-fec251b6d4ba6ab18f130cd2 (cited), criminal-code-harmonisation-act-ii-2026-03-30/p-45d3115ff5c697601d5570b1 (context), criminal-code-book-1-introduction-act-2024-02-29/p-aacf61062e4819fb2ca9069c (context), criminal-code-book-1-introduction-act-2024-02-29/p-dfc34090c97f54c48e6d52ac (cited), criminal-code-book-1-introduction-act-2024-02-29/p-2c9922a455045150e2f31e77 (context), social-penal-code-aggravation-act-2025-12-19/p-9d842bef04e5e17bfe606056 (context), social-penal-code-aggravation-act-2025-12-19/p-bb94911432f8080c435524d0 (cited), social-penal-code-aggravation-act-2025-12-19/p-44dbff1e5c209965abbb82c7 (context), social-penal-code-aggravation-act-2025-12-19/p-9cbd76465c29c156a7cc8ea1 (context), social-penal-code-aggravation-act-2025-12-19/p-896b7e4c44bf199b92deda4b (cited), social-penal-code-aggravation-act-2025-12-19/p-8b974c2a2c46cc29a7b78252 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-dc91535363a859ccc5657335 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-12fe0c0cad775cd933962218 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-cf1ed301404a73ca32a7f939 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-8b2b9918da3c6d18f783084c (context), chamber-doc-56-1373-001-social-penal-code-bill/p-cea0d2f18e3456d586e6a3f6 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-d408216015168477b40adbda (context), chamber-doc-56-1373-001-social-penal-code-bill/p-236dd8ad99820ff0e4142145 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4bb460c053f8b886c60e501a (context), chamber-doc-56-1373-001-social-penal-code-bill/p-1bce43449a6eb63f8a16f497 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-2234b6e075b7b51a1fe55cc3 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-4e777d6e08874120257c81d8 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-49bb14ca968181cc21ae7d51 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-b989d40f4018b0580352cce5 (context), chamber-doc-56-1373-001-social-penal-code-bill/p-137607982e6acc6e6ac2bd77 (cited), chamber-doc-56-1373-001-social-penal-code-bill/p-9fd076c2139ca964584af954 (context), social-penal-code-2010/p-3f91a00b79a77682a359f6b3 (context), social-penal-code-2010/p-e883483edb6eb643587bd161 (cited), social-penal-code-2010/p-ccdc2aa03a0518de161c4b2a (context), social-penal-code-2010/p-d5a23f2f5a12f32e12046dec (context), social-penal-code-2010/p-90ffbba0fe38bf8907e94c54 (cited), social-penal-code-2010/p-ea0f0eb783e909530305d0ec (context), social-penal-code-2010/p-adddcd9d69ae5f908379cd55 (context), subcontracting-act-2024-05-15/p-34adafa647783ac63b78aaa4 (context), subcontracting-act-2024-05-15/p-1ae8874e7bd71226e0701f79 (cited), subcontracting-act-2024-05-15/p-cb1643e119db2f18ea0fb3c0 (context), subcontracting-act-2024-05-15/p-70b20d3fbbe2e189be1bd630 (context), subcontracting-act-2024-05-15/p-1c1034a374b5e7dd7bf7ee48 (cited), subcontracting-act-2024-05-15/p-c4b939e401c34ba675154bfe (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7cf34716-000a-41f7-89d3-638e066372a6","kind":"prohibition","title":"Social Penal Code art. 233 § 1: intentionally false, incomplete or withheld declarations to obtain or keep a social benefit are a level 4 offence; fine multiplied per worker when the employer acts for its workers; not for an insured person already excluded from the benefit (§ 3)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"§ 1. Met een sanctie van niveau 4 wordt bestraft, eenieder die [2 opzettelijk]2 :"},{"id":"e2","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"1° een onjuiste of onvolledige verklaring heeft afgelegd om ten onrechte een sociaal voordeel te bekomen of te"},{"id":"e3","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die"},{"id":"e4","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"3° een sociaal voordeel heeft bekomen waarop hij geen of slechts gedeeltelijk recht heeft ingevolge een"},{"id":"e5","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn"},{"id":"e6","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"lasthebber om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen"},{"id":"e7","sourceId":"social-penal-code-2010","passageId":"p-9456c4936951d8bfa76902fd","quote":"behouden, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers."},{"id":"e8","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming"},{"id":"e9","sourceId":"social-penal-code-2010","passageId":"p-4c3bdc6889985bcf36129f53","quote":"die vallen onder de bevoegdheid van de arbeidsgerechten;"},{"id":"e10","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>"},{"id":"e11","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;"},{"id":"e12","sourceId":"social-penal-code-2010","passageId":"p-a82d57cfa4ba78d7371d4f6a","quote":"7° een administratieve geldboete van 2400 tot 28.000 euro.]1"},{"id":"e13","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-7718f8c9c18de88e0b38507e","quote":"In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:\n1° in de inleidende zin van paragraaf 1 worden de woorden \"wetens en willens\" vervangen door het woord \"opzettelijk\";"},{"id":"e14","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-439bc5a4d1330db3b847801d","quote":"treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt."},{"id":"e15","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"hetzij uit een administratieve geldboete van 300 tot 3.500 euro."},{"id":"e16","sourceId":"subcontracting-act-2024-05-15","passageId":"p-d65a1f4731be8238e6669c1e","quote":"een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro"},{"id":"e17","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-5ed616d21d3cf9c0e780426d","quote":"Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:"},{"id":"e18","sourceId":"criminal-surcharges-act-1952-03-05","passageId":"p-ffcd467d4bd7204ab2e43494","quote":"wordt met [3 2,5 opdecimes]3 verhoogd"},{"id":"e19","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-c5d5cfd0758a573963a998bf","quote":"in het eerste lid, worden de woorden \"negentig decimes\" vervangen door de woorden \"2,5 opdecimes\""},{"id":"e20","sourceId":"social-penal-code-2010","passageId":"p-739c3b86722262f5c7dc1e2f","quote":"zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit"},{"id":"e21","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"1° opzet, voor de opzettelijke misdrijven;"},{"id":"e22","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen."},{"id":"e23","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken"},{"id":"e24","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-e009e042cd21ea934f66fddb","quote":"Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader."},{"id":"e25","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-9a6e1377e8647755f16c613a","quote":"worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld."},{"id":"e26","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-f0803676ea34e8a468ce19c1","quote":"Deze wet treedt in werking [1 op 1 september 2026]1"},{"id":"e27","sourceId":"criminal-code-harmonisation-act-ii-2026-03-30","passageId":"p-fec251b6d4ba6ab18f130cd2","quote":"vervangen door de woorden \"op 1 september 2026\"."},{"id":"e28","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien."},{"id":"e29","sourceId":"criminal-code-book-1-introduction-act-2024-02-29","passageId":"p-dfc34090c97f54c48e6d52ac","quote":"In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen."},{"id":"e30","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-bb94911432f8080c435524d0","quote":"wordt het woord \"zeventig\" telkens vervangen door het woord \"negentig\"."},{"id":"e31","sourceId":"social-penal-code-aggravation-act-2025-12-19","passageId":"p-896b7e4c44bf199b92deda4b","quote":"Inwerkingtreding : 1 februari 2026"},{"id":"e32","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"geldboeten worden met 8 vermenigvuldigd) en de wet"},{"id":"e33","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-12fe0c0cad775cd933962218","quote":"ficiënt van 2,5, waardoor de bedragen met 1,25 worden"},{"id":"e34","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"feiten die dateren van voor deze inwerkingtreding indien"},{"id":"e35","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-cea0d2f18e3456d586e6a3f6","quote":"het nieuwe systeem in concreto tot een mildere straf leidt."},{"id":"e36","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"moet het algemeen opzet worden"},{"id":"e37","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-236dd8ad99820ff0e4142145","quote":"terminologie (wetens en willens) te vervangen door het"},{"id":"e38","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-2234b6e075b7b51a1fe55cc3","quote":"Dit artikel wijzigt artikel 233 van het Sociaal Straf-"},{"id":"e39","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-4e777d6e08874120257c81d8","quote":"artikel 31 van het wetsontwerp werd ontwikkeld, kan"},{"id":"e40","sourceId":"chamber-doc-56-1373-001-social-penal-code-bill","passageId":"p-137607982e6acc6e6ac2bd77","quote":"duiden dat voor die misdrijven een algemeen opzet volstaat"},{"id":"e41","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze\nvan de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties."},{"id":"e42","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het\nmaximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e43","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e44","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e45","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3\nopzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet\nnemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4."},{"id":"e46","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het\nmaximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit\nWetboek."},{"id":"e47","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e48","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>"},{"id":"e49","sourceId":"social-penal-code-2010","passageId":"p-e883483edb6eb643587bd161","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."},{"id":"e50","sourceId":"social-penal-code-2010","passageId":"p-90ffbba0fe38bf8907e94c54","quote":"De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd\nwerden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te\nverhogen van een lager sanctieniveau naar de sanctie van niveau 4."},{"id":"e51","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"§ 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken\nwerden gepleegd door een sociaal verzekerde die, om die redenen, door de instelling die hem een voordeel\ntoekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd\nuitgesloten van het recht op dat voordeel gedurende een bepaalde periode."},{"id":"e52","sourceId":"social-penal-code-2010","passageId":"p-e88ae434c4427dac8975636b","quote":"(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>"},{"id":"e53","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:\n- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de\nminimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000\neuro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het\ndubbele van de maximumgeldboete op het feit gesteld;"},{"id":"e54","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1ae8874e7bd71226e0701f79","quote":"Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek."},{"id":"e55","sourceId":"subcontracting-act-2024-05-15","passageId":"p-1c1034a374b5e7dd7bf7ee48","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e56","sourceId":"social-penal-code-2010","passageId":"p-6542167a0c20fcb63ebddfd8","quote":"(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>"}],"actor":{"text":"Anyone, including an employer, its appointees or agents acting so that a worker obtains or keeps a social benefit to which the worker has no right.","evidenceIds":["e1","e5","e6"]},"action":{"text":"Commits a level 4 offence by intentionally making a false or incomplete declaration, or omitting or refusing a mandatory declaration or information, to wrongly obtain or keep a social benefit, or by obtaining a benefit not (fully) due as a result.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"'Social benefit' (art. 230, 1°) means a subsidy, allowance, benefit or other financial support granted under the laws and decrees on one of the matters within the competence of the labour courts; which benefits that covers (for example unemployment benefits such as temporary unemployment) depends on that competence, which was not read.","evidenceIds":["e8","e9"]},{"text":"Meaning of 'opzettelijk' from 1 September 2026: art. 7 of the Penal Code (Book I, Act of 29 February 2024) lets the law require intent ('opzet') for intentional offences. General intent is the purpose of adopting, with knowledge of the facts, the conduct the law makes punishable; a person acts with knowledge when aware that a circumstance exists or can exist in the ordinary course of things. Special intent adds the purpose of reaching the result the law names, or a particular state of mind the law names. Art. 77 applies Book I to offences in special laws and regulations unless they provide otherwise. These legal texts do not classify art. 233. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) does: for art. 56, which amends art. 233, it refers to its commentary on the moral element under art. 31, which says that under the scheme of the new Penal Code the general intent must be named in the description of the offence, by replacing the present wording 'wetens en willens' with 'opzettelijk'. The Council of State's advice printed with the bill says the new Penal Code uses 'opzettelijk' to show that general intent suffices for those offences. On that reading art. 233 asks for general intent and the amendment restates the same mental element in new words. Whether purpose wording in the article itself (such as acting in order to obtain or keep an advantage) amounts to a special intent is a question for the courts and is not decided here.","evidenceIds":["e21","e22","e23","e24","e25","e36","e37","e38","e39","e40"]},{"text":"Aggravating factor for level 4 offences (arts. 110/1 and 115/1, since 1 July 2024): that the offence was committed intentionally is an aggravating factor that the court must consider when choosing the level 4 penalty and the special penalties, and the administration when setting the administrative fine. Art. 233 already makes intent an element of the offence; the text does not say how the factor works in that case, so its effect on art. 233 is UNKNOWN.","evidenceIds":["e41","e43","e45","e47","e11","e12","e1"]}],"exceptions":[{"text":"Art. 233 § 3 (since 1 July 2024): §§ 1 and 2 do not apply where the offences were committed by a socially insured person whom the institution granting the benefit has, for those reasons, already excluded from the benefit to which the person has no right and has also excluded from the right to that benefit for a certain period. The exception names the insured person, not the employer.","evidenceIds":["e51","e52"]},{"text":"Arts. 110/1 and 115/1 (the aggravating factor and the minimum fines) do not apply to offences where the fact that they were committed knowingly and wilfully was already taken into account as an aggravating element to raise the penalty from a lower level to level 4. Whether an offence under art. 233 falls under this exclusion is not stated and is UNKNOWN.","evidenceIds":["e49","e50"]}],"timing":[{"text":"Until 31 August 2026 the introductory sentence of § 1 of art. 233 read 'wetens en willens' (knowingly and wilfully). Art. 56 of the Act of 16 March 2026 replaced those words by 'opzettelijk' (intentionally), in force on the day the new Penal Code entered into force (art. 64); that day is 1 September 2026 under art. 38 of the Act of 29 February 2024 introducing Book I, as amended by art. 252 of the Act of 30 March 2026. The offence therefore already had a mental element before that date; the amendment changed the word, not whether intent is required. The definition of intent in the new Penal Code is recorded as a condition.","evidenceIds":["e10","e13","e14","e26","e27"]},{"text":"For offences from 1 July 2024 to 31 August 2026 the earlier art. 101 applies (as replaced by art. 45 of the Act of 15 May 2024, which Justel dates from 1 July 2024): level 4 was imprisonment of six months to three years and a criminal fine of EUR 600-7,000, or one of those penalties alone, or an administrative fine of EUR 300-3,500, before surcharge. The Act of 16 March 2026 replaced that article. The amounts for offences before 1 July 2024 are UNKNOWN here, because the still earlier wording of art. 101 is not archived.","evidenceIds":["e15","e16","e17","e55"]},{"text":"Change of penalty regime on 1 September 2026: under art. 2 of the Penal Code (Book I, in force 1 September 2026) no heavier penalty may be imposed than the one provided by law when the offence was committed, and where the penal law changes after the offence the provisions most favourable to the offender apply; art. 77 applies Book I to offences in special laws unless they provide otherwise. For an act wholly before 1 September 2026 the penalty cannot exceed the one then in force; which regime is more favourable in a given case is not decided here, and the text does not say how an offence continuing across that date is treated. The same memorandum (not law) quotes point 9 of the Council of State's advice 78.472/16: the rules of Book I of the new Penal Code apply to acts committed from its entry into force, and to earlier acts if the new arrangement leads in concreto to a milder penalty; the memorandum answers that the bill does not aim to combine old and new rules to obtain the most favourable regime. Neither passage addresses an offence that continues across the date.","evidenceIds":["e28","e29","e25","e34","e35"]}],"quantities":[{"text":"When the employer, its appointee or agent commits the offence so that a worker obtains or keeps an undue benefit, the fine is multiplied by the number of workers concerned.","evidenceIds":["e5","e6","e7"]},{"text":"Level 4 fines for natural persons from 1 September 2026: criminal EUR 4,800-56,000 or administrative EUR 2,400-28,000 (other level 4 penalties exist).","evidenceIds":["e11","e12"]},{"text":"Criminal fine for legal persons at level 4 (art. 101/1): at least EUR 4,000 times the number of months of the minimum prison sentence, and not below the minimum fine set for the offence; at most EUR 16,000 times the number of months of the maximum prison sentence, and not below double the maximum fine. These amounts apply from 1 September 2026. Art. 101/1 entered into force together with the Act introducing Book I of the Penal Code (art. 138 of the Act of 15 May 2024).","evidenceIds":["e53","e54","e56"]},{"text":"Surcharge decimes come on top of the art. 101 amounts, for administrative fines too (art. 102). The Act of 5 March 1952 now increases fines by '2,5 opdecimes'; the Act of 16 March 2026 put those words in place of 'negentig decimes' (ninety decimes). 'Negentig' itself replaced 'zeventig' (seventy) from 1 February 2026 (Act of 19 December 2025, art. 2). Read arithmetically (a decime is one tenth) this is a factor 1.25 on the amounts in force from 1 September 2026, a factor 10 on the earlier amounts from 1 February to 31 August 2026, which gives the same totals, and a factor 8 on the earlier amounts from 1 July 2024 to 31 January 2026 (the factor for older offences was not established); the legal texts state the number of decimes, not the factor. The explanatory memorandum of the bill behind the Act of 16 March 2026 (Chamber document 56 1373/001; a parliamentary document, not law) states two of these factors itself: the new Penal Code multiplies the fines by 8 to set the decimes counter to zero, and the coefficient of 2,5 multiplies the amounts by 1.25 ((0.025 + 0.1) x 10). The factor 10 for ninety decimes remains arithmetic.","evidenceIds":["e18","e19","e20","e30","e31","e32","e33"]},{"text":"Minimum fines since 1 February 2026 (Act of 19 December 2025, arts. 3 and 4), where arts. 110/1 and 115/1 apply: a criminal fine may not be lower than half of the level 4 maximum of art. 101, and an administrative fine not lower than half of its level 4 maximum. On the ranges in force from 1 September 2026 that is EUR 28,000 (half of EUR 56,000) and EUR 14,000 (half of EUR 28,000), before the surcharge.","evidenceIds":["e42","e44","e46","e48","e11","e12","e1"]}],"limitations":["The rule for legal persons before 1 September 2026 was not read. The Justel note on art. 101/1 dates it from 8 April 2026, the date first set for the new Penal Code; the Act introducing Book I now gives 1 September 2026.","Research package rq-4e59aa7e336914429df59c6fc40b9841 (p-9456c4936951d8bfa76902fd, p-4c3bdc6889985bcf36129f53, p-e88ae434c4427dac8975636b). Context passage: p-a82d57cfa4ba78d7371d4f6a (art. 101).","Consolidated Dutch text of the Social Penal Code (Act of 6 June 2010) from the Belgian Official Gazette (Justel) PDF as archived, page footer dated 10-09-2026; later amendments and case law were not verified. Legislation.","Sanction amounts come from art. 101 as replaced with effect from 1 September 2026 (context passages p-ff956e1f5040ea3564f20762 and p-a82d57cfa4ba78d7371d4f6a). They exclude the surcharge decimes (opdeciemen) that art. 102 also applies to administrative fines (see the quantity claim on the surcharge); art. 103 caps a fine multiplied by the number of workers at 100 times the maximum fine (context passages p-739c3b86722262f5c7dc1e2f, p-1fa7b17269a71bb96f79837b). Whether a criminal or administrative route is taken is decided by the prosecutor and administration, not modelled here.","Whether a particular employer statement (for example temporary-unemployment communications or forms) is a 'declaration' under art. 233 was not analysed. For Flie, records feeding such declarations should match actual attendance.","9 December 2026 follow-up: the wording before 1 September 2026 is settled from the archived Act of 16 March 2026 (art. 56): 'wetens en willens' was replaced by 'opzettelijk', so intent was already an element. The earlier art. 101 (Act of 15 May 2024, art. 45, source subcontracting-act-2024-05-15) and the surcharge rule (Act of 5 March 1952, art. 1, source criminal-surcharges-act-1952-03-05, as amended by art. 2 of the Act of 16 March 2026, source social-criminal-law-amendment-act-2026-03-16) are archived and are now cited.","9 December 2026, archived texts: Book I of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29, arts. 2, 7, 38 and 77) and the Act of 30 March 2026 (source criminal-code-harmonisation-act-ii-2026-03-30, art. 252) were read. 'Opzettelijk' now has a statutory definition (art. 7 § 2: general or special intent) and the date of 1 September 2026 rests on a legal text. The Act of 30 March 2026 amends Justice legislation and holds no provision on the Social Penal Code. Not settled by these legal texts (the parliamentary documents read later are recorded in the next line): whether art. 233 asks for general or special intent, and whether the earlier words 'wetens en willens' meant the same in practice (case law not read). Art. 2 of the Penal Code (source criminal-code-book-1-introduction-act-2024-02-29) is recorded for the change of penalty regime on 1 September 2026; how it applies to an offence that continues across that date, and whether art. 2 reaches administrative fines, is not said in the text read. The Act of 19 December 2025 (source social-penal-code-aggravation-act-2025-12-19) was also read: it raised the surcharge from seventy to ninety decimes from 1 February 2026, so three surcharge periods exist, not two; the earlier statement of a single factor 10 before 1 September 2026 was too broad and is corrected.","9 December 2026, later saved texts: the parliamentary documents of the bill behind the Act of 16 March 2026 are archived (sources chamber-doc-56-1373-001-social-penal-code-bill, -002 report, -003 text adopted in committee, -004 text adopted in plenary on 12 March 2026; parliamentary documents, not law) and were read. On intent, the memorandum's commentary on art. 56 (amending art. 233) and the Council of State's general remark 14 are now recorded in the condition on 'opzettelijk': the drafters meant general intent and a change of wording only. This is the legislature's stated intention, not a court's reading; case law on 'wetens en willens' was still not read. The memorandum states the surcharge factors 8 and 1.25, which were recorded before as arithmetic only, and reproduces the Council of State's remark on the application of Book I in time; both are added to existing claims. The memorandum still names 8 April 2026 as the day the new Penal Code enters into force; the Act of 30 March 2026 moved that day to 1 September 2026, so the memorandum's date is outdated and the legal date stands. Its Dutch text speaks of replacing 'zeventig opdecimes' where the Act as adopted replaces 'negentig decimes'; the Act is the legal text. The documents are printed in two columns and the extraction interleaves Dutch and French, so quotes are short fragments of single lines. Still not said in the texts read: how an offence continuing across 1 September 2026 is treated, and whether art. 2 of the Penal Code reaches administrative fines.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from criminal-code-book-1-introduction-act-2024-02-29, social-criminal-law-amendment-act-2026-03-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exception of art. 233 § 3 and the rules of arts. 110/1 and 115/1 on intentional level 4 offences were added."]}
```

## lk-c22859ae-a81d-499a-98d7-278a0f046960

- inputSha256: `dc5112d8ae8d71a8201a8e5799fd5de8382ce8bf05a9f20f240f9ddf02443fad`
- dependencyDigests: `{}`
- passages: unemployment-royal-decree-1991/p-3c0b92def43f006596ace872 (context), unemployment-royal-decree-1991/p-091f2ff427eb51c8ffb3598b (cited), unemployment-royal-decree-1991/p-89d8ac88c232e05d48a5d32e (cited), unemployment-royal-decree-1991/p-95b2a045c1ace91ab0ac2159 (context), unemployment-royal-decree-1991/p-e6700de650fb39b7273ac7e5 (cited), unemployment-royal-decree-1991/p-a647ea1a1e91a46448a73b9c (context), unemployment-royal-decree-1991/p-d13d23dfb8956ebdd57e2157 (cited), unemployment-royal-decree-1991/p-cd5f4f8f8fbce15c7439fc8c (context), unemployment-royal-decree-1991/p-0cec444a09157796a2c4b234 (context), special-act-institutional-reform-1980-08-08/p-752970ddee3515a20a7e4605 (context), special-act-institutional-reform-1980-08-08/p-118839aca43a2b1cecc96324 (cited), special-act-institutional-reform-1980-08-08/p-ea40487da96632fac0ac0c86 (context), special-act-institutional-reform-1980-08-08/p-b3248eb598da08206257e4ba (context), special-act-institutional-reform-1980-08-08/p-9ed12691025f1ef4842e925e (cited), special-act-institutional-reform-1980-08-08/p-b3f1fe098bf4bb0cefced2dc (context), special-act-institutional-reform-1980-08-08/p-e02b7174e90fe374a8ba8bc9 (context), special-act-institutional-reform-1980-08-08/p-10523f7b748b47e05a62ce8e (cited), special-act-institutional-reform-1980-08-08/p-a50af655735d41e6da80f3f0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-c22859ae-a81d-499a-98d7-278a0f046960","kind":"definition","title":"Unemployment royal decree art. 79bis § 3: local employment agency (PWA) work is limited to listed users and activities (households, local authorities, schools and non-profits, horticulture and agriculture); commercial undertakings such as construction companies are not in the list (Walloon Region version quoted; Flemish Region version repealed from 2018)","jurisdiction":"BE","evidence":[{"id":"e1","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :"},{"id":"e2","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"ten behoeve van natuurlijke personen"},{"id":"e3","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"hulp voor klein tuinonderhoud;"},{"id":"e4","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits"},{"id":"e8","sourceId":"unemployment-royal-decree-1991","passageId":"p-e6700de650fb39b7273ac7e5","quote":"De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR)"},{"id":"e9","sourceId":"unemployment-royal-decree-1991","passageId":"p-d13d23dfb8956ebdd57e2157","quote":"De aanschafprijs van een PWA-cheque bedraagt 7,00 euro."},{"id":"e10","sourceId":"unemployment-royal-decree-1991","passageId":"p-89d8ac88c232e05d48a5d32e","quote":"<Opgeheven bij DVR 2017-07-07/30, art. 58, 273; Inwerkingtreding : 01-01-2018>"},{"id":"e11","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"11° de plaatselijke werkgelegenheidsagentschappen (PWA)."},{"id":"e12","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-118839aca43a2b1cecc96324","quote":"Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort."},{"id":"e13","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-9ed12691025f1ef4842e925e","quote":"(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>"},{"id":"e14","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-10523f7b748b47e05a62ce8e","quote":"blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang"},{"id":"e15","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten"},{"id":"e16","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers"},{"id":"e17","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"2° ten behoeve van de lokale overheden, de activiteiten van \" stadswacht \""},{"id":"e18","sourceId":"unemployment-royal-decree-1991","passageId":"p-091f2ff427eb51c8ffb3598b","quote":"De activiteiten bedoeld [6 in het eerste lid 3°, 4° en 6°]6 kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits."},{"id":"e19","sourceId":"unemployment-royal-decree-1991","passageId":"p-e6700de650fb39b7273ac7e5","quote":"Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité."}],"actor":{"text":"Users of local employment agency (PWA) workers and the agencies.","evidenceIds":["e1"]},"action":{"text":"PWA activities are limited to: help for natural persons (supervising the sick or children, administrative formalities, small garden maintenance, and household help only for legacy cases); city-watch and unmet-needs activities for local authorities; volunteer-type activities for schools, non-profits and non-commercial associations; in horticulture, the activities within the Joint Committee for horticulture, except mushroom growing and the planting and upkeep of parks and gardens; and in agriculture, seasonal activities at planting and harvest peaks and other temporary activities. The quotes come from the Walloon Region version of the article, which adds a pilot-project category (6°); items 1° to 5° read the same in the federal base text.","evidenceIds":["e1","e2","e3","e4","e17","e16","e15"]},"conditions":[{"text":"The activities of items 3° (unmet needs, for local authorities), 4° (schools, non-profits and non-commercial associations) and 6° (pilot project) may be performed only where the agency has not found them in the regular labour circuits in the municipality. The city-watch activities of item 2° are not subject to this condition.","evidenceIds":["e18"]},{"text":"Local employment agencies (PWA) are a regional matter of employment policy (Special Act of 8 August 1980, art. 6 § 1, IX, 11°, as inserted with effect from 1 July 2014). As long as the regions keep a PWA system, the federal authority continues the existing payment of unemployment benefits of the workers employed through an agency. Under art. 94 § 1 of the Special Act the authorities charged under existing rules keep exercising those competences under those rules as long as the regional parliament and government have not amended or repealed them. Read together, each regional version of art. 79bis is that region's own rule and the federal base text counts only where a region has not replaced it; this is a reading, see limitations.","evidenceIds":["e11","e12","e13","e14"]}],"exceptions":[{"text":"Laying out and maintaining parks and gardens for the horticultural sector is expressly excluded, as is mushroom growing; small garden maintenance for natural persons is a separate, allowed activity (item 1°, d).","evidenceIds":["e15","e3"]}],"timing":[{"text":"The Flemish Region version of art. 79bis was repealed by the Flemish decree of 7 July 2017 with effect from 1 January 2018.","evidenceIds":["e10"]}],"quantities":[{"text":"Purchase price of a PWA cheque under art. 79bis § 2 of the federal base text: between EUR 5.95 and 7.45, but for activities for agriculture and horticulture between EUR 5.95 and 6.20, an amount the Minister of Employment and Labour may set after advice of the competent joint committee; the German-speaking Community version of art. 79 states a price of EUR 7.00 per PWA cheque. All are recorded; which one a user pays follows from the regional allocation described in the limitations, which is a reading and not a quoted rule.","evidenceIds":["e8","e9","e19"]}],"limitations":["Research package rq-32c892b1b7b95e539427218f8745aac9 (p-091f2ff427eb51c8ffb3598b, p-e6700de650fb39b7273ac7e5, p-d13d23dfb8956ebdd57e2157). Context passage: p-89d8ac88c232e05d48a5d32e (repeal of the Flemish Region version).","Consolidated Dutch text of the royal decree of 25 November 1991 on unemployment regulations (Justel, text updated to 14 October 2026) as archived; the ministerial decree of 26 November 1991, RVA instructions and later amendments were not read unless stated. Legislation.","9 December 2026, archived texts: the Special Act of 8 August 1980 is archived (source special-act-institutional-reform-1980-08-08) and its art. 6 § 1, IX, 11° and art. 94 § 1 are recorded: PWA is a regional matter from 1 July 2014 and existing rules stay until the region changes them. The archived royal decree holds a federal base text of art. 79bis, a Walloon Region version (quoted here, last amended with effect from 1 January 2026), a repealed Flemish Region version and a German-speaking Community version; art. 79 also has Walloon, Brussels, German-speaking Community and Flemish versions. On that basis the Walloon version applies in the Walloon Region, the rule no longer applies in the Flemish Region, and the German-speaking Community version (with the EUR 7.00 cheque) is that Community's own; no Brussels-Capital Region version of art. 79bis is in the archived text, so there the federal base text would still be the rule. This allocation is a reading of the Special Act and the version labels, not a quoted rule: that the German-speaking Community exercises this regional competence rests on a transfer that is not archived, and the Special Act as read holds no rule in art. 6 § 1, IX on which region is competent for a given undertaking or person (place of residence, establishment or work). The listed user categories do not include commercial construction undertakings, so PWA workers do not appear usable for a construction company's site work; this is a reading of the list, not a verified exclusion.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from special-act-institutional-reform-1980-08-08 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the limits of item 5° and the items to which the labour-circuit condition applies are now stated."]}
```

## lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09

- inputSha256: `a164b76ac7f9da042a5c7f87cf2719341ae9218f0fecc2689bed9861d45d44da`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-260fefe7b37975f05dfcb867 (cited), pc124-cao-2011-10-13-conditions/p-dbdbf67a4dc461a13f79b000 (cited), pc124-cao-2011-10-13-conditions/p-5e7c493c57440a8a6299238d (cited), pc124-cao-2011-10-13-conditions/p-e52c3f4d3317dfed09b0e9f1 (cited), pc124-cao-2011-10-13-conditions/p-bf37263c5a070647126622bd (cited), pc124-cao-2011-10-13-conditions/p-857149795cfe569f168147c7 (cited), pc124-cao-2011-10-13-conditions/p-d839e7c2edddee3bafef8f7d (context), pc124-cao-2011-10-13-conditions/p-3f85f47c66c24b91a7a0b6b2 (context), pc124-cao-2011-10-13-conditions/p-7c4296cc60e5c5d07cb8d749 (cited), pc124-cao-2011-10-13-conditions/p-277fe6d490c8b20243106362 (context), pc124-cao-2011-10-13-conditions/p-63d566f513e3286a09301489 (context), pc124-cao-2011-10-13-conditions/p-fc77b9ad1279c86dde911ccf (cited), pc124-cao-2011-10-13-conditions/p-d1e2aa396eeac74dfa6d3d23 (context), pc124-cao-2011-10-13-conditions/p-d46be5e39404138ca48880dd (cited), pc124-cao-2011-10-13-conditions/p-67c3598c414a0f595ec91698 (context), fps-employment-posting-sheet-pc124-en/p-7dea1eff90987b8f87f8804f (context), fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (cited), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (context), fps-employment-posting-sheet-pc124-en/p-580b3607063b82a16b0b9547 (context), fps-employment-posting-sheet-pc124-en/p-d462fa77aca15a4ce58f3444 (cited), fps-employment-posting-sheet-pc124-en/p-ebd8c5efc7ba1245654f3f0d (context), pc124-wage-scales-cao-binding-2015-04-10/p-99713c8655cb1befaf26bedd (context), pc124-wage-scales-cao-binding-2015-04-10/p-069a7d65cf9989efc6ed0de6 (cited), pc124-wage-scales-cao-binding-2015-04-10/p-6926ea9932cf28451ca813cd (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-cao-2014-06-12-board-lodging/p-cf93a8d426df4a629ab9b45f (context), pc124-cao-2014-06-12-board-lodging/p-698215664c3a50b2aa2e7747 (cited), pc124-cao-2014-06-12-travel-costs/p-e2915084e2999628771dc720 (context), pc124-cao-2014-06-12-travel-costs/p-898cb4f327f3aeec17cd45a1 (cited), pc124-cao-2014-06-12-travel-costs/p-cb953e0223bae1ca12747afc (context), pc124-wage-supplements-cao-binding-2015-04-10/p-ae0c654c1f1a29d990439f52 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-aad22f4b428cc007967513b0 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-903b1e9eb15ce8d0a59f77f6 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-99bd15ab06a6e7227a7487f4 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-07dc62f8c19c9365ba773406 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-29b88c4a09599f34b1290995 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-3a06133e552139c674bdb00f (context), pc124-wage-supplements-cao-binding-2015-04-10/p-4e02ea4cd78163852cdb8e4c (context), pc124-wage-supplements-cao-binding-2015-04-10/p-d7fb04535dfe3b853a1fb17b (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-fd58d9118fc006509f5857f0 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-33a8a433b17da8ccb8efe4e3 (context), pc124-wage-supplements-cao-binding-2015-04-10/p-b43fada2203d1ffa2198c653 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-f28ab27064dec2a14d508d13 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-b5a540f7fc67f963490559fc (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-6c08e612312e2041214b4815 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-167b1a9f743ac0ebbba20037 (cited), pc124-wage-supplements-cao-binding-2015-04-10/p-66bcf6b3bc44746783360b19 (context), pc124-conditions-cao-2011-binding-2012-09-20-a/p-2e0e9c2149be74c81b5839dc (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-d48b0ff3e2349efc67b77c9a (cited), pc124-conditions-cao-2011-binding-2012-09-20-a/p-f570259461c14d93bcf677e9 (context), collective-agreements-act-1968/p-a3ad05756a53178d34f9bc2b (context), collective-agreements-act-1968/p-384076158ee5caffb9ca3388 (cited), collective-agreements-act-1968/p-f7af872a5b2e30a00d83a99b (context), collective-agreements-act-1968/p-7e368a41bca44b22b1a24544 (context), collective-agreements-act-1968/p-a697d61c3b1144682431b98f (cited), collective-agreements-act-1968/p-37886b99f618efb80ac3e3f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09","kind":"financial","title":"PC 124 special-works wage supplements (2011 agreement 106851, Art. 22-24, from 1 January 2011; same wording as arts. 2-4 of agreement 123049/CO/124 from 1 July 2014): tunnels, rock work, spires, chimney repairs, church cocks, cooling towers, gutters; not compensation for danger","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"ming, is gewaarborgd 10 du Travail 10"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"Het werk aan de topmachine 15 Travail à la toupie 15"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-dbdbf67a4dc461a13f79b000","quote":"Bouwen en herstellen van torenspitsen 25 Construction et réparation de flèches de tours 25"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-5e7c493c57440a8a6299238d","quote":"m hoogte in de ruimte 25 partir de 15 mètres de vide 25"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"Herstellingen van fabrieksschoorstenen 50 Réparations de cheminées d'usine 50"},{"id":"e6","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"Pose, enlèvement et entretien de coqs d'église .. 100"},{"id":"e7","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"lend raam 100 lettes 100"},{"id":"e8","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10"},{"id":"e9","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40"},{"id":"e10","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"Alleen voor stukadoorswerk: werken aan dakgoten, Pour le métier de plafonnage seulement: travail aux"},{"id":"e11","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Werken in de dakgoten zijn uitgesloten. Les travaux exécutés dans les corniches sont exclus."},{"id":"e12","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"den op het regelingsloon en hoeven slechts uitbe- le salaire conventionnel et ne doivent être payés"},{"id":"e13","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"die aan deze werken besteed worden. vaux."},{"id":"e14","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"bijslagen niet leiden tot een totaal bedrag dat 50%"},{"id":"e15","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7c4296cc60e5c5d07cb8d749","quote":"sible entre les travaux énumérés dans un même arti-"},{"id":"e16","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-fc77b9ad1279c86dde911ccf","quote":"De in dit artikel bedoelde loonbijslagen zijn dus niet Les suppléments de salaires prévus au présent arti-"},{"id":"e17","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-fc77b9ad1279c86dde911ccf","quote":"bestemd tot compenseren van het gevaar dat even- cle ne sont pas destinés à compenser le danger qu'il"},{"id":"e18","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-260fefe7b37975f05dfcb867","quote":"rekenen hebben met spanningen of emoties verbon- tes ou des émotions résultant de circonstances sor-"},{"id":"e19","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"op hangladders, hangende loopplanken, hangbrug- corniches, sur échelles, passerelles, ponts et écha-"},{"id":"e20","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"Voor de schilders: het werk aan dakgoten met behulp Pour les peintres: le travail aux corniches à l'aide"},{"id":"e21","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"bij genoemde dakgoot zich ten minste 15 m boven de dite corniche se trouvant à minimum 15 mètres du"},{"id":"e22","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"Voor de loodgieters-zinkbewerkers alleen: werken Pour les plombiers-zingueurs seulement: travaux aux"},{"id":"e23","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-857149795cfe569f168147c7","quote":"aan dakgoten in de ruimte en meer dan 15 m hoog corniches au-dessus du vide et à plus de 15 mètres"},{"id":"e24","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d46be5e39404138ca48880dd","quote":"Artikel 35. Deze CAO treedt in werking op 1 januari"},{"id":"e25","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)"},{"id":"e26","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"2.2.7.4 Wage allowances for special work"},{"id":"e27","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period"},{"id":"e28","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d462fa77aca15a4ce58f3444","quote":"Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the"},{"id":"e29","sourceId":"pc124-wage-scales-cao-binding-2015-04-10","passageId":"p-069a7d65cf9989efc6ed0de6","quote":"Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124)."},{"id":"e30","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"en vervangt de hoofdstukken 3, 4 en 9 van de CAO"},{"id":"e31","sourceId":"pc124-cao-2014-06-12-board-lodging","passageId":"p-698215664c3a50b2aa2e7747","quote":"en vervangt de hoofdstukken 11, 14, 16 en 17 van de"},{"id":"e32","sourceId":"pc124-cao-2014-06-12-travel-costs","passageId":"p-898cb4f327f3aeec17cd45a1","quote":"2014 en vervangt hoofdstuk 15 van de CAO van 13"},{"id":"e33","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e34","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e35","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-aad22f4b428cc007967513b0","quote":"de loontoeslagen (1)"},{"id":"e36","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-99bd15ab06a6e7227a7487f4","quote":"MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699"},{"id":"e37","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-29b88c4a09599f34b1290995","quote":"onder het nummer 123049/CO/124)"},{"id":"e38","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve"},{"id":"e39","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-d7fb04535dfe3b853a1fb17b","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e40","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e41","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e42","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Travaux en galeries : travaux de percement jusqu’à l’achèvement des Werken in galerijen: doorboringswerken tot bij de voltooiing van de"},{"id":"e43","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Travail ........................................................................................................... 10 ming, is gewaarborgd ................................................................................ 10"},{"id":"e44","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b43fada2203d1ffa2198c653","quote":"Préposés aux machines enripant des roches lorsque le travail doit être Bedienaars van rots-ripmachines als het werk in moeilijke omstan-"},{"id":"e45","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"d’exécution dangereuses) .......................................................................... 10 werkomstandigheden) ............................................................................... 10"},{"id":"e46","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Travail à la toupie ................................................................................... 15 Het werk aan de topmachine ............................................................... 15"},{"id":"e47","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-f28ab27064dec2a14d508d13","quote":"Construction et réparation de flèches de tours ................................. 25 Bouwen en herstellen van torenspitsen .............................................. 25"},{"id":"e48","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Travaux effectués par les ″peigneurs de rochers″ à partir de 15 mètres Werken uitgevoerd door de ″rotskammers″ vanaf 15 meter hoogte in"},{"id":"e49","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"de vide .......................................................................................................... 25 de ruimte ...................................................................................................... 25"},{"id":"e50","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Réparations de cheminées d’usine ...................................................... 50 Herstellingen van fabrieksschoorstenen ............................................. 50"},{"id":"e51","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"est la réparation de cheminées d’usine, à l’exclusion de ceux travaillant zijn in het herstellen van fabrieksschoorstenen met uitzondering van"},{"id":"e52","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"au sol. hen die op de grond tewerkgesteld zijn."},{"id":"e53","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Pose, enlèvement et entretien de coqs d’église ............................... 100 Plaatsen, wegnemen en onderhouden van torenhanen ............... 100"},{"id":"e54","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Pose et réparations de couvertures sur châssis à molettes ........... 100 Plaatsen en herstellingen van dakbekledingen op rollend"},{"id":"e55","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"raam ........................................................................................................... 100"},{"id":"e56","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"Construction de réfrigérants en béton monolithe : Bouwen van koeltorens in monolietbeton :"},{"id":"e57","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-b5a540f7fc67f963490559fc","quote":"- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10"},{"id":"e58","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40"},{"id":"e59","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,"},{"id":"e60","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"échelles, passerelles, ponts et échafaudages suspendus ...................... 10 hangende loopplanken, hangbruggen en hangsteigers ....................... 10"},{"id":"e61","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de"},{"id":"e62","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"crochet dite ″échelle à corniche″, la dite corniche se trouvant à haakladders, ″dakgootladder″ genaamd waarbij genoemde dakgoot"},{"id":"e63","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"minimum 15 mètres du sol ....................................................................... 10 zich ten minste 15 meter boven de grond bevindt .............................. 10"},{"id":"e64","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in"},{"id":"e65","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich"},{"id":"e66","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of"},{"id":"e67","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10"},{"id":"e68","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-167b1a9f743ac0ebbba20037","quote":"Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten."},{"id":"e69","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-2e0e9c2149be74c81b5839dc","quote":"Inhoudstafel van 11 oktober 2012"},{"id":"e70","sourceId":"pc124-conditions-cao-2011-binding-2012-09-20-a","passageId":"p-d48b0ff3e2349efc67b77c9a","quote":"20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011"},{"id":"e71","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;"},{"id":"e72","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"schoorstenen met uitzondering van hen die op de d'usine, à l'exclusion de ceux travaillant au soL\ngrond tewerkgesteld zijn."},{"id":"e73","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-e52c3f4d3317dfed09b0e9f1","quote":"- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20"},{"id":"e74","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-bf37263c5a070647126622bd","quote":"- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30\n- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40\nDe hoogte wordt altijd berekend van de funderings- La hauteur est toujours calculée à partir du radier\nplaat"},{"id":"e75","sourceId":"pc124-wage-supplements-cao-binding-2015-04-10","passageId":"p-6c08e612312e2041214b4815","quote":"- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20\n- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30\n- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40\nLa hauteur est toujours calculée à partir du radier. De hoogte wordt altijd berekend van de funderingsplaat af."},{"id":"e76","sourceId":"collective-agreements-act-1968","passageId":"p-384076158ee5caffb9ca3388","quote":"2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;\n3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;\n4. alle werknemers van een gebonden werkgever."},{"id":"e77","sourceId":"collective-agreements-act-1968","passageId":"p-a697d61c3b1144682431b98f","quote":"tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.\nDeze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid."}],"actor":{"text":"PC 124 blue-collar workers performing the special works listed in Art. 22 of the 2011 working-conditions agreement (art. 2 of agreement 123049/CO/124 from 1 July 2014, same wording).","evidenceIds":["e1","e2"]},"action":{"text":"Under Art. 22 of the 2011 agreement and, from 1 July 2014, art. 2 of agreement 123049/CO/124 (same wording), are entitled, for the hours spent on those works, to a supplement calculated on the conventional wage, including: tunnel boring until provisional lighting, ventilation and safety are in place 10%; rock-ripping machines in difficult conditions 10%; spindle moulder (toupie) 15%; building and repairing spires 25%; 'rock combers' from 15 m above a void 25%; repairs of factory chimneys, for workers specialised in that work, 50%; placing, removing and maintaining church cocks 100%; roofs on rolling frames 100%; monolithic concrete cooling towers 10% (25 to 40 m), 20% (40 to 60 m), 30% (60 to 80 m) and 40% (80 m and higher), with the height always calculated from the foundation slab; and three separate 10% gutter rows: plasterers only, work at gutters on suspended ladders, walkways, bridges and scaffolds (no height stated); painters, work at gutters using the hook ladder called 'gutter ladder' where the gutter is at least 15 m above the ground; plumbers-zinc workers only, work at gutters above the void and more than 15 m high where the workers are on suspended ladders, walkways, bridges or scaffolds.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10","e12","e13","e19","e20","e21","e22","e23","e42","e43","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67","e73","e74","e75"]},"conditions":[{"text":"Art. 22 states that the employer remains responsible for safety at work and that these supplements are not intended to compensate any danger in performing the work; they are paid because the workers face strain or emotions arising from out-of-the-ordinary circumstances. Art. 2 of agreement 123049/CO/124 keeps these sentences from 1 July 2014 (quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c).","evidenceIds":["e16","e17","e18"]},{"text":"Paid only to workers working at the stated heights and only for the hours spent on those works. Same rule in art. 2 of agreement 123049/CO/124 from 1 July 2014 (quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c).","evidenceIds":["e12","e13"]},{"text":"Supplements of Art. 22 and Art. 23 may be cumulated in some cases, but not between works listed in the same article, and the total may not exceed 50% of the normal wage (Art. 24). From 1 July 2014 the same rule is art. 4 of agreement 123049/CO/124 for the supplements of its arts. 2 and 3 (quoted, with the reading of 'same article', in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031).","evidenceIds":["e14","e15"]}],"exceptions":[{"text":"Work inside the gutters is excluded from the gutter supplements; the supplements for erecting and dismantling scaffolding more than 15 m above the void and for work on gutters from suspended ladders do not apply to work done by roofers. Both sentences are repeated in art. 2 of agreement 123049/CO/124 from 1 July 2014 (the roofer exclusion is quoted in lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490).","evidenceIds":["e11","e68"]},{"text":"The 50% supplement for repairs of factory chimneys is not due to workers employed on the ground.","evidenceIds":["e72","e51","e52"]}],"timing":[{"text":"Art. 22-24 of the agreement of 13 October 2011 applied in this wording from 1 January 2011 until 30 June 2014. From 1 July 2014 art. 8 of the PC 124 agreement of 12 June 2014 on wage supplements (123049/CO/124), concluded for an indefinite period, replaces chapters X, XII and XIII of the 2011 agreement, and its arts. 2 to 4 repeat the rule with the same wording, works and percentages. That agreement was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015, second edition), which reproduces it as its annex; under art. 32 of the Act of 5 December 1968 the decree takes effect from the agreement's entry into force but never more than one year before its publication, so from 1 July 2014. The FOD WASO posting sheet (guidance) attributes the same supplements and the 50% cap to that agreement. The other archived 12 June 2014 agreements replace, from 1 July 2014, chapters 2, 5, 6, 7 and 8 (wage scales), 3, 4 and 9 (worker categories), 11, 14, 16 and 17 (various working conditions) and 15 (travel costs) of the 2011 agreement; chapter 10 is replaced by agreement 123049. The 2011 wording became generally binding only from 11 October 2011: the royal decree of 20 September 2012 making the agreement generally binding was published in the Belgian Official Gazette of 11 October 2012, and under art. 32 of the Act of 5 December 1968 it cannot take effect more than one year before its publication; before that the agreement bound the signatory organisations and their member employers from its entry into force, organisations and employers that acceded or became members later from that moment, and all workers of a bound employer (art. 19 of that Act). Clauses on individual employment relations also bind the other employers and workers of the joint committee from fifteen days after the notice of deposit is published, unless the individual contract departs from them in writing (art. 26); when that notice was published was not established.","evidenceIds":["e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e70","e69","e71","e76","e77"]}],"quantities":[{"text":"Percentages between 10% and 100% depending on the work; cumulation cap 50% of the normal wage.","evidenceIds":["e1","e2","e3","e6","e14"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. Chapter 10 (Art. 22-24) was replaced from 1 July 2014 by art. 8 of agreement 123049/CO/124 of 12 June 2014, whose arts. 2-4 repeat it with the same wording (see timing and the LR5 improvement of 2026-12-11, third).","[Last sentence stale, corrected by the LR5 improvement of 2026-12-11 (re-review): the cumulation rule (2011 Art. 24; art. 4 of agreement 123049/CO/124) is recorded in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031; text kept for history.] Supplements for trenches, demolition of unstable buildings, refineries and nuclear hot zones, factory chimney construction, high-rise shell work and scaffolding are in existing proposition lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490 (2011 decree text) and are not repeated. The list is summarised: the source contains further rows (e.g. spire coverings, dome roofing) and exact row conditions must be read in the source before use. Art. 24 (p-7c4296cc60e5c5d07cb8d749) is outside the assigned packages and cited as context; it was not found in any existing proposition.","LR5 improvement 2026-12-11: title and actor no longer call these 'dangerous-work' supplements, since Art. 22 states that they do not compensate danger (purpose added as a condition); the merged gutter row split into the three Art. 22 rows (plasterers, painters, plumbers-zinc workers) with their own conditions.","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11: currency. The FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026) attributes the wage allowances for special work, including this list (its art. 2) and the 50% cumulation cap (its art. 4), to the 'CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)', which it says comes into effect on 1 July 2014 (passages p-f2ad57b0bf83df9a11db3621, p-ab2d696b6c32661e6a9302ee and p-d462fa77aca15a4ce58f3444). That agreement and its binding royal decree are not archived and were not read. Whether agreement 123049 replaced chapter 10 of the 2011 agreement from 1 July 2014, and with what wording, is therefore unknown, and so is whether the 2011 text stated here is the version in force. The sheet's English list shows the same rows read here (e.g. passage p-3efeb48d26eea251dd724289), but guidance does not establish the binding wording. Same limitation as companion lk-47eacb02-0a9b-47d5-b6bf-b8ae66dcef11. The church-cock row now reads 'placing, removing and maintaining' as in the source (e6).","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11 (second): the title and the first condition rest on the 2011 wording of Art. 22, which says the supplements are not intended to compensate danger: 'De in dit artikel bedoelde loonbijslagen zijn dus niet' / 'bestemd tot compenseren van het gevaar dat even-' (e16, e17, passage p-fc77b9ad1279c86dde911ccf). The posting sheet's summary of agreement 123049 (Art. 2, passage p-ab2d696b6c32661e6a9302ee; guidance, not law) keeps only the justification 'since the blue collar workers are confronted to tensions or emotions' and does not reproduce that sentence. Whether the sentence is in the wording in force depends on the unread agreement 123049 (currency limitation above) and stays unknown; re-read its Art. 2 when it is archived.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","[Currency question settled by the LR5 improvement of 2026-12-11 (agreement 123049/CO/124 and its binding royal decree now archived and read); text kept for history.] LR5 improvement 2026-12-11: currency made explicit. Title, actor and action are now framed as the 2011 text; a timing entry, legalValidity (entry into force 1 January 2011 known, application until unknown), coverage of dependencies (UNKNOWN) and an unresolved reference to the missing agreement 123049/CO/124 and its binding royal decree record that the wording in force from 1 July 2014 is unknown. The sheet passages are now cited as evidence (guidance, not law). The replacement clauses of the four archived 12 June 2014 agreements (pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6, pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc, pc124-cao-2014-06-12-board-lodging p-698215664c3a50b2aa2e7747, pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1) were checked: together they replace chapters 2-9, 11 and 14-17 of the 2011 agreement, not chapter 10; this is cited in the timing entry but does not settle currency. The source itself is still missing: the record must not be used as the current rate list, and Flie must not compute these supplements as validated amounts.","LR5 improvement 2026-12-11 (third): currency settled from the archived binding text. The royal decree of 10 April 2015 (pc124-wage-supplements-cao-binding-2015-04-10, Belgian Official Gazette of 6 May 2015, second edition, pp. 24699-24703) makes agreement 123049/CO/124 of 12 June 2014 generally binding and reproduces it; its art. 8 puts it in force on 1 July 2014 for an indefinite period and replaces chapters X, XII and XIII of the 2011 agreement. Its arts. 2-4 repeat Art. 22-24 of the 2011 agreement word for word apart from the article numbers and OCR (compared with the Gazette annex and the deposited text pc124-cao-2014-06-12-wage-supplements), including every row and condition recorded here and the sentence that the supplements do not compensate danger, so the 2011 text is history until 30 June 2014 and the same rule applies from 1 July 2014. The 2014 rows recorded here were added as quotations; the 2014 wording of the general rules (time only, conventional wage, purpose) is quoted in lk-ee114bef-2619-46df-b06d-c72364bead7c, that of the cumulation rule in lk-0ffcc0dc-3590-432a-ba7c-a409b4974031 and that of the trench, demolition, refinery, chimney-building, shell-work, scaffolding and roofer rows in lk-43fd402a-6c3b-4aaa-83d6-e8f8a738b490, and they are not repeated here. legalValidity.applicationUntil is now OPEN_ENDED, coverage.dependencies records the check, and the unresolved reference to the missing agreement was removed because the source is archived. The effective date under art. 32 of the Act of 5 December 1968 is this reader's application (publication 6 May 2015). No later amendment of agreement 123049 was found in the archive. The record is still research: Flie must not compute these supplements as validated amounts.","LR5 improvement 2026-12-11 (re-review of package lp-3d277fcbb4253fbde9776d6a): the 2011 dating now separates the agreement's own entry into force (1 January 2011, Art. 35; binding on the signatory organisations and their member employers under art. 19, 1° of the Act of 5 December 1968) from its generally binding effect: the royal decree of 20 September 2012 was published in the Belgian Official Gazette of 11 October 2012 (passage p-2e0e9c2149be74c81b5839dc, 'Inhoudstafel van 11 oktober 2012'), and art. 32 of that Act limits its retroactive effect to one year before publication, so the 2011 wording bound all PC 124 employers only from 11 October 2011 (this reader's application). entryIntoForce stays 2011-01-01; the timing entry and the legalValidity note say this.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"legalValidity":{"entryIntoForce":{"status":"KNOWN","value":"2011-01-01","evidenceIds":["e24","e70","e69","e71","e40","e41"],"note":"Entry into force of the agreement of 13 October 2011 (Art. 35), which first carried this rule in the wording recorded here. It bound the signatory organisations and their member employers from that date (art. 19, 1° of the Act of 5 December 1968); the royal decree of 20 September 2012 making it generally binding was published in the Belgian Official Gazette of 11 October 2012, so under art. 32 of that Act it bound all PC 124 employers only from 11 October 2011 (this reader's application)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The 2011 wording applied until 30 June 2014; from 1 July 2014 the same rule is arts. 2 to 4 of agreement 123049/CO/124, concluded for an indefinite period (art. 8). No end date and no amending or replacing agreement were found in the archive; amendments outside the archive were not searched."},"verifiedOn":"2026-12-11"},"coverage":{"dependencies":{"status":"PARTIAL","justification":"Agreement 123049/CO/124 and its binding royal decree of 10 April 2015 (Gazette of 6 May 2015) were read: arts. 2-4 repeat Art. 22-24 and art. 8 replaces chapter X from 1 July 2014. Amendments of agreement 123049 outside the archive were not searched.","passageIds":["p-aad22f4b428cc007967513b0","p-29b88c4a09599f34b1290995","p-d7fb04535dfe3b853a1fb17b","p-6c0f9d22cc19a38477e939f5","p-0bdd4ed71d11f396d4bbc92d"]}},"lifecycle":{"state":"ACTIVE","reason":"Rule in force: 2011 wording until 30 June 2014 and the same wording as arts. 2 to 4 of agreement 123049/CO/124 (generally binding by the royal decree of 10 April 2015) from 1 July 2014."}}
```

## lk-e9100432-4505-45e0-8f68-dbe1270807b8

- inputSha256: `70adcb762d186a9860888fe4b1df8db5fe79f84fbfd015e47e941ca902ba32c5`
- dependencyDigests: `{"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25": "1c12f1ce8b7508423cadaa2a207a1ceb32b67fb374b978af0c8d8f744806abf3"}`
- passages: fps-employment-posting-sheet-pc124-en/p-1d5b285dd64e15ecd5b38c1c (context), fps-employment-posting-sheet-pc124-en/p-d2868f06c25eb3f900be961d (cited), fps-employment-posting-sheet-pc124-en/p-f713545b5b1871805a26fa26 (context), pc124-cao-2022-01-20-worker-categories-amendment/p-5d3c72d6230f9f5f9e269a01 (context), pc124-cao-2022-01-20-worker-categories-amendment/p-9275227a0b851ddee03343ee (cited), pc124-cao-2022-01-20-worker-categories-amendment/p-30efff3526f54986a3bf4401 (cited), pc124-cao-2022-01-20-worker-categories-amendment/p-6d62e17a1c752ed7f0b250e7 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e9100432-4505-45e0-8f68-dbe1270807b8","kind":"definition","title":"PC 124 worker categories (agreement 123570, art. 11bis, added by agreement 172483): the provisions on the division into categories of workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials also apply to workers engaged in the processing and removal of weakly-bound asbestos waste, from 1 December 2021","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d2868f06c25eb3f900be961d","quote":"Art.11bis. The provisions concerning the division into categories for workers engaged in the"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d2868f06c25eb3f900be961d","quote":"engaged in the processing and removal of weakly-bound asbestos waste."},{"id":"e3","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-9275227a0b851ddee03343ee","quote":"précitée est complété avec un article 11 bis rédigé"},{"id":"e4","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-9275227a0b851ddee03343ee","quote":"verwerking en het afvoeren van zwak gebonden"},{"id":"e5","sourceId":"pc124-cao-2022-01-20-worker-categories-amendment","passageId":"p-30efff3526f54986a3bf4401","quote":"1 december 2021. 1er décembre 2021."},{"id":"e6","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e7","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e9","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e10","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Employer of PC 124 manual workers active in the processing and removal of weakly-bound asbestos waste.","evidenceIds":["e3","e4"]},"action":{"text":"Classifies those workers under the category provisions that apply to workers engaged in the demolition and/or removal of asbestos or asbestos-containing materials (art. 11bis, added to chapter 2 of 123570 by art. 4 of agreement 172483 of 20 January 2022).","evidenceIds":["e1","e2","e3","e4","e6"]},"conditions":[{"text":"The extension relies on the asbestos categorisation of agreement 123570 (see lk-69851fdc-ced9-456e-86f0-5c1685dc143d); that categorisation is not described here.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Art. 11bis applies from 1 December 2021, the date on which agreement 172483 enters into force (its art. 5).","evidenceIds":["e3","e5","e10"]},{"text":"Binding force: agreement 172483/CO/124 was made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 172483 starts on 1 December 2021, more than a year before 22 December 2022, so art. 11bis binds generally from 22 December 2021 at the earliest.","evidenceIds":["e7","e8","e9","e10","e6","e11","e12"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37 (improvement of the review package lp-c4307d20e1e561083232f4e0). The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle; it stays unchanged as history and its review binds only that original.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force are this reader's application of the Act to the dates in the decrees, for the reviewer to confirm. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Open point: the position of employers for 1 to 21 December 2021 is left open. Art. 26 of the Act of 5 December 1968 (collective-agreements-act-1968, passage p-a697d61c3b1144682431b98f) also makes the individual clauses of an agreement concluded in a joint committee binding on other employers and workers within its scope, unless the individual contract contains a contrary written clause, from fifteen days after the publication referred to in art. 25; that publication date was not read. The asbestos categorisation that art. 11bis extends is the asbestos indent of art. 6 (category II) as replaced by art. 3 of agreement 172483; those rules are not described here.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1","e2","e3","e4"],"note":"Atomic successor for the art. 11bis extension to weakly-bound asbestos waste; it has its own agreement, start date and binding decree."},{"type":"DEPENDS_ON","target":"lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25","evidenceIds":["e3","e4"],"note":"Art. 11bis extends the asbestos categorisation of agreement 123570 (category II asbestos workers); that categorisation is the subject of the target proposition."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
Art. 3. In artikel 6 (categorie II) van de voormelde collectieve Art. 3. Dans l’article 6 (catégorie II) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, wordt de bepalingen van het travail précitée du 12 juin 2014, les dispositions de l’alinéa 3, 3ème tiret,
3de lid, 3de streepje, vervangen door de volgende bepaling : sont remplacées par la disposition suivante :
″- Afbraak en/of verwijdering van asbest of van asbesthoudende ″- Démolition et/ou retrait d’amiante ou de matériaux contenant de
materialen : arbeiders die specifieke beschermingsmiddelen gebruiken l’amiante : les ouvriers qui utilisent des moyens de protection spécifi-
en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd ques et qui sont exposés à l’amiante. Leur salaire est augmenté jusqu’au
tot minimaal dat van categorie II A voor zover zij het persoonscertifi- moins celui de la catégorie II A pour autant qu’ils ont obtenu le certificat
caat hebben behaald na 32 uur basisopleiding en na twee positieve de personne après une formation de base de 32 heures et après deux
evaluaties bij dezelfde werkgever (een eerste evaluatie 6 maanden na évaluations positives auprès du même employeur (une première
de opleiding, een tweede evaluatie 1 jaar na de opleiding). Na positieve évaluation 6 mois après la formation, une deuxième 1 an après la
evaluatie gaan ze na 2 jaar over naar categorie III. De evaluatie dient te formation). Après une évaluation positive ils passent après 2 ans en
gebeuren aan de hand van de criteria om tot een positieve evaluatie te catégorie III. L’évaluation doit se faire selon les critères pour arriver à
komen opgenomen in het standaard evaluatieformulier opgemaakt une évaluation positive définis dans le formulaire standard d’évalua-
door Constructiv, het fonds voor bestaanszekerheid opgericht voor de tion élaboré par Constructiv, le fonds de sécurité d’existence institué
sector van het bouwbedrijf. pour le secteur de la construction.
De nieuwkomers die binnen het jaar na aanwerving niet werden Les nouveaux entrants qui dans l’année suivant l’engagement n’ont
ingeschreven in een opleiding om het bedoelde persoonscertificaat te pas été inscrits à une formation afin d’obtenir le certificat de personne
halen, gaan na 1 jaar automatisch over naar categorie II A.″. visé, passent automatiquement après 1 an dans la catégorie II A.″.
Commentaar : Commentaire :
In uitvoering van het sectoraal akkoord 2021-2022 geven de onder- En exécution de l’accord sectoriel 2021-2022, les partenaires sociaux
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
98918 BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205886] [2022/205886]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 20 janvier 2022, conclue au sein de la
20 januari 2022, gesloten in het Paritair Comité voor het bouwbe- Commission paritaire de la construction, modifiant la convention
drijf, tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a le Travail dans ses attributions est chargé
van dit besluit. de l’exécution du présent arrêté.
Gegeven te Brussel, 14 oktober 2022. Donné à Bruxelles, le 14 octobre 2022.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 20 januari 2022 Convention collective de travail du 20 janvier 2022
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscategorieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 9 mai 2022
9 mei 2022 onder het nummer 172483/CO/124) sous le numéro 172483/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing Article 1er. Cette convention collective de travail s’applique aux
op de werkgevers van de ondernemingen die ressorteren onder het employeurs des entreprises ressortissant à la Commission paritaire de
Paritair Comité voor het bouwbedrijf en op de arbeiders die zij la construction et aux ouvriers qu’ils occupent.
tewerkstellen.
Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk- On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en
gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du
in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen- 3 juillet 1978 relative aux contrats de travail.
komsten.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 4. Hoofdstuk II van de voormelde collectieve arbeidsovereen- Art. 4. Le chapitre II de la convention collective de travail du
komst van 12 juni 2014 wordt aangevuld met een artikel 11bis luidende 12 juin 2014 précitée est complété avec un article 11bis rédigé comme
als volgt : suit :
″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft ″Art. 11bis. Les dispositions concernant la répartition en catégories en
de arbeiders tewerkgesteld aan de afbraak en/of verwijdering van ce qui concerne les ouvriers occupés à la démolition et/ou retrait
asbest of van asbesthoudende materialen, zijn eveneens van toepassing d’amiante ou de matériaux contenant de l’amiante, sont également
op de arbeiders actief in de verwerking en het afvoeren van zwak d’application aux ouvriers actifs dans le traitement et le retrait des
gebonden asbestafval.″. déchets d’amiante faiblement lié.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 6. De arbeiders bedoeld in artikel 3 van deze collectieve Art. 6. Les ouvriers visés à l’article 3 de la présente convention
arbeidsovereenkomst die in dienst zijn op de datum van inwerkingtre- collective de travail qui sont en service à la date de l’entrée en vigueur
ding van deze collectieve arbeidsovereenkomst, en die het bedoelde de cette convention collective de travail, et qui n’ont pas encore obtenu
persoonscertificaat nog niet behaald hebben, dienen vóór 1 april 2023 le certificat de personne visé, doivent être inscrits avant le 1er avril 2023
ingeschreven te worden in een opleiding om dit persoonscertificaat te dans une formation afin d’obtenir ce certificat de personne, sinon ils
halen, zo niet gaan zij op dat ogenblik automatisch over naar passent automatiquement à ce moment à la catégorie II A.
categorie II A.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 14 octobre 2022.
14 oktober 2022.
De Minister van Werk, Le Ministre du Travail,
P.-Y. DERMAGNE P.-Y. DERMAGNE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2022/205865] [2022/205865]
14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin- 14 OCTOBRE 2022. — Arrêté royal rendant obligatoire la convention
dend wordt verklaard de collectieve arbeidsovereenkomst van collective de travail du 26 janvier 2022, conclue au sein de la
26 januari 2022, gesloten in het Paritair Comité voor het bont en Commission paritaire de la fourrure et de la peau en poil, relative
kleinvel, betreffende het stelsel van werkloosheid met bedrijfstoe- au régime de chômage avec complément d’entreprise pour les
slag voor de werknemers met een lange loopbaan (1) travailleurs ayant une carrière longue (1)
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25, lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09, lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-5f9ca06baa38584ef901f81b (context by lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 5.<W 1985-06-27/32, art. 1, 003> § 1. [2 Het loon wordt in giraal geld betaald. Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector.]2
[3 De Koning bepaalt de procedure en de nadere regels voor de vaststelling en de bekendmaking van een akkoord of een gebruik inzake de uitbetaling van het loon van hand tot hand in de sector.]3
(Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen.) <W 1992-06-26/30, art. 110, 007; Inwerkingtreding : 10-07-1992>
§ 2. [2 ...]2
§ 3. [2 ...]2
§ 4. [2 ...]2
[1 § 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1
De post- of banktaks mag niet worden afgetrokken van het loon.
§ 5. Bij uitbetaling in giraal geld stelt de Koning de toegelaten uitbetalingswijzen vast alsmede het ogenblik vanaf wanneer het loon geacht wordt te zijn uitbetaald aan de werknemer.
§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald. <W 2005-12-27/31, art. 8, 016; Inwerkingtreding : 01-01-2007>
Na het advies van de Nationale Arbeidsraad te hebben ingewonnen, stelt de Koning de procedure vast waarmee de werkgever van de overdracht van of het beslag op de rekening van de werknemer in kennis wordt gesteld.
----------
(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>
(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>
(3)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2015>
(4)<W 2026-04-02/04, art. 9, 037; Inwerkingtreding : 01-01-2026>
```

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 6. § 1. Een gedeelte van het loon mag in natura worden uitbetaald, wanneer deze wijze van betaling gebruikelijk of wenselijk is wegens de aard van de betrokken bedrijfstak of het betrokken beroep.
Dit gedeelte wordt schriftelijk geschat en ter kennis van de werknemer gebracht bij zijn indienstneming.
Het mag een vijfde van het totale bruto-loon niet overschrijden.
Het mag twee vijfde niet overschrijden, wanneer de werkgever een huis of een appartement ter beschikking van de werknemer stelt.
Het mag de helft niet overschrijden wanneer het de volgende werknemers betreft, die volledig bij de werkgever gehuisvest en gevoed worden:
1° het huispersoneel;
2° de huisbewaarders;
3° de leerlingen of de stagiairs.
§ 2. Als loon in natura mogen alleen worden verstrekt:
1° huisvesting;
2° gas, elektriciteit, water, verwarming en brandstof;
3° het genot van een grond;
4° voedsel gebruikt op de plaats waar de arbeid wordt verricht;
5° gereedschap, dienst- of werkkleding en het onderhoud ervan, voor zover de werkgever krachtens een wets- of reglementsbepaling niet verplicht is die te verstrekken of te onderhouden:
6° het voor de arbeid nodige materieel of materiaal dat ten laste van de werknemer is overeenkomstig zijn dienstbetrekking of het gebruik.
Het loon in natura mag geen sterke drank en geen voor de gezondheid van de werknemer en zijn gezin schadelijke produkten omvatten.
§ 3. Bij de betaling in natura mag de werkgever geen winst nastreven.
De voordelen genoemd in § 2, 2°, 5° en 6°, moeten worden geraamd tegen de kostprijs, die in geen geval meer dan de normale handelswaarde mag bedragen.
De waarde van de voeding alsook van de huisvesting behalve die waarvan sprake in § 1, vierde lid, moet forfaitair worden geraamd op de bedragen, bepaald voor de berekening van de bijdragen voor de sociale zekerheid. In dat geval is de levering van elektriciteit, verwarming en water begrepen in de forfaitaire raming.
Behalve voor de in het vorige lid bedoelde voeding en huisvesting, is het bewijs dat het bepaalde in deze paragraaf in acht is genomen, ten laste van de werkgever.
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-904828c5f2299f8b4c74bf22 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Tekst
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-95c9d2c4246e69f302e6fbd9 (cited by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Artikel 1.§ 1. De betaling van het loon in giraal geld geschiedt uitsluitend door middel van :
1° [1 ...]1;
2° een circulaire check of
3° een overschrijving op een bank- of postcheckrekening.
§ 2. Bij betaling van het loon in giraal geld heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening.
----------
(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-08d687e7c48e9bba1e238134 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Art. 2.Bij betaling van het loon op één van de in artikel 1 vermelde uitbetalingswijzen, wordt het loon geacht aan de werknemer uitbetaald te zijn :
1° [2 ...]2;
2° de dag waarop de bankrekening of de postcheckrekening van de werknemer gecrediteerd is;
3° de derde werkdag volgend op de datum die op de circulaire check is vermeld wanneer hij per post aan de werknemer wordt gezonden;
4° de eerste werkdag volgend op de datum waarop de circulaire check aan de werknemer is overhandigd;
[15° de dag waarop de postchequerekening van de Deposito- en Consignatiekas gecrediteerd is, wanneer het een betaling betreft ten aanzien van een werknemer zoals bedoeld in artikel 5, § 4/1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.]1
----------
(1)<KB 2013-04-23/06, art. 1, 002; Inwerkingtreding : 04-03-2013>
(2)<KB 2026-11-19/02, art. 11, 003; Inwerkingtreding : 26-11-2026>
```

### unemployment-royal-decree-1991 p-27b97e15f0e3639db444a94f (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 43.§ 1. Onverminderd de voorgaande bepalingen wordt de vreemde of staatloze werknemer slechts toegelaten tot het recht op uitkeringen indien hij voldoet aan de wetgeving die betrekking heeft op de vreemdelingen en op deze die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De in België verrichte arbeid komt slechts in aanmerking indien hij verricht werd overeenkomstig de wetgeving die betrekking heeft op de tewerkstelling van vreemde arbeidskrachten.
De artikelen 35, 36, 37, § 2 en 38, § 2, zijn slechts toepasselijk binnen de grenzen van een internationale overeenkomst. Nochtans zijn de artikelen 35 en 36 eveneens van toepassing op de onderdanen van de landen opgesomd in de wet van 13 december 1976 houdende goedkeuring van de bilaterale akkoorden betreffende de tewerkstelling in België van buitenlandse werknemers.
§ 2. [1 De vreemde of staatloze werknemer wiens arbeidsvergunning vervallen is en die na een termijn van 90 dagen de arbeid krachtens een nieuwe vergunning hervat heeft, moet op het ogenblik van de uitkeringsaanvraag opnieuw voldoen aan de voorwaarden van artikel 30 of 33 om tot het recht op uitkeringen te kunnen worden toegelaten.]1
Het voorgaande lid is niet toepasselijk op:
1° de werknemer die de toelating heeft zich met zijn gezin in België te vestigen;
2° de werknemer aan wie, in toepassing van de wetgeving die betrekking heeft op het in dienst hebben van vreemde arbeidskrachten, de arbeidsvergunning niet mag worden geweigerd;
3° de persoon die krachtens de toepasselijke wetgeving de hoedanigheid van vluchteling bezit.
----------
(1)<W 2025-07-18/06, art. 114, 329; Inwerkingtreding : 01-03-2026>
HOOFDSTUK III. - Toekenningsvoorwaarden.
Afdeling 1. - Onvrijwillig zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-84f2f66f75d40a683bcd6e10 (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 44. Om uitkeringen te kunnen genieten moet de werkloze wegens omstandigheden onafhankelijk van zijn wil zonder arbeid en zonder loon zijn.
```

### unemployment-royal-decree-1991 p-3ea12490a08480f257e205d9 (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 45.<KB 2006-07-28/33, art. 1, 154; Inwerkingtreding : 01-08-2006> Wordt voor de toepassing van artikel 44 als arbeid beschouwd :
1° de activiteit verricht voor zichzelf die ingeschakeld kan worden in het economische ruilverkeer van goederen en diensten en die niet beperkt is tot het gewone beheer van het eigen bezit;
2° de activiteit verricht voor een derde, waarvoor de werknemer enig loon of materieel voordeel ontvangt dat tot zijn levensonderhoud of dat van zijn gezin kan bijdragen.
Tot bewijs van het tegendeel wordt elke activiteit verricht voor een derde geacht een loon of een materieel voordeel op te leveren.
De Minister bepaalt na advies van het beheerscomité :
1° de voorwaarden en de modaliteiten die dienen vervuld te worden, zowel door de werkloze als door de begunstigde privé-persoon, opdat een vrijwillige en gratis activiteit voor een privé-persoon zou kunnen uitgeoefend worden met behoud van het recht op uitkeringen;
2° de gevallen waarin een vergoeding of een materieel voordeel dat aan een werkloze wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé persoon of van sportieve activiteiten als amateuristische sportbeoefenaar, voor de toepassing van het eerste lid, 2° en van artikel 46 buiten beschouwing worden gelaten.
Wordt inzonderheid, voor de toepassing van artikel 44, niet als arbeid beschouwd :
1° [3 de niet bezoldigde activiteit in het kader van een artistieke vorming;]3
2° [3 de artistieke activiteit die als hobby wordt verricht;]3
3° [3 de aanwezigheid van de kunstenaar bij een publieke tentoonstelling van zijn artistieke creaties, niet bedoeld in artikel 188, § 1, tweede lid, 4°;]3
4° de voogdij over niet-begeleide minderjarige vreemdelingen zoals bedoeld in het koninklijk besluit van 22 december 2003 tot uitvoering van Titel XIII, Hoofdstuk 6 " Voogdij over niet-begeleide minderjarige vreemdelingen " van de programmawet van 24 december 2002, voor zover de voogdij beperkt blijft tot het equivalent van twee voltijdse voogdijschappen;
5° de vrijetijdsbesteding, indien de volgende voorwaarden gelijktijdig vervuld worden :
a) de activiteit kan gezien zijn aard en omvang niet ingeschakeld worden in het economische ruilverkeer van goederen en diensten;
b) de werkloze bewijst dat de activiteit geen commercieel karakter heeft;
6° de activiteiten als vrijwillige brandweerman of als vrijwilliger bij de civiele bescherming indien zij, overeenkomstig een door de Minister vastgestelde lijst, beschouwd worden als activiteiten waaraan levensgevaar verbonden is of indien geen enkel voordeel toegekend wordt [2 of indien zij verricht zijn tijdens een periode waarin tijdelijke maatregelen van toepassing zijn genomen op basis van de wet van 15 mei 2007 betreffende de civiele veiligheid of van de wet van 14 augustus 2021 betreffende de maatregelen van bestuurlijke politie tijdens een epidemische noodsituatie]2.
In afwijking van het eerste lid, 1°, mag de werkloze die zich voorbereidt op de vestiging als zelfstandige of op een oprichting van een onderneming en die terzake een voorafgaandelijke verklaring aflegt bij het bevoegde werkloosheidsbureau met behoud van uitkeringen de volgende activiteiten verrichten :
1° studies betreffende de haalbaarheid van het vooropgestelde project;
2° het inrichten van lokalen en het aanleggen van het materiaal;
3° het leggen van contacten nodig voor de inwerkingstelling van het project.
```

### unemployment-royal-decree-1991 p-ae8779dc25c0b4adcddaad6a (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
De afwijking voorzien in het voorgaande lid geldt slechts gedurende ten hoogste zes maanden en kan slechts eenmaal verleend worden.
Een activiteit wordt voor de toepassing van het eerste lid, 1°, slechts beschouwd als een activiteit die beperkt is tot het gewone beheer van het eigen bezit indien gelijktijdig voldaan is aan de volgende voorwaarden :
1° de activiteit is niet daadwerkelijk ingeschakeld in het economisch ruilverkeer van goederen en diensten en wordt niet uitgeoefend met het oog op het verkrijgen van een opbrengst;
2° door de activiteit wordt de waarde van het bezit in stand gehouden of slechts in beperkte mate verhoogd;
3° de activiteit brengt door haar omvang het zoeken naar en het uitoefenen van een dienstbetrekking niet in het gedrang.
----------
(1)<KB 2022-07-30/10, art. 5, 305; Inwerkingtreding : 01-10-2022>
(2)<KB 2023-01-19/08, art. 1, 310; Inwerkingtreding : 07-02-2023>
(3)<KB 2024-06-20/02, art. 2, 321; Inwerkingtreding : 01-10-2022>
```

### unemployment-ministerial-decree-1991 p-5440eedbdc4c04b48bc75f61 (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 17. Wanneer niet voldaan werd aan de voorwaarden van artikel 16, tweede lid, 2°, worden de arbeidsdagen waavoor een loon werd betaald waarop de voorgeschreven inhoudingen voor de sociale zekerheid, niet of slechts ten dele werden verricht, niettemin in aanmerking genomen, met uitwerking op de datum van de uitkeringsaanvraag, indien gelijktijdig voldaan is aan de volgende voorwaarden :
1° de arbeidsprestaties werden verricht in een onder de sociale zekerheid, sector werkloosheid, vallend beroep of onderneming;
2° de werknemer levert het bewijs dat de werkgever werkelijk de ontbrekende inhoudingen aan de bevoegde instelling heeft gestort.
HOOFDSTUK V. - Bepalingen ter uitvoering van de artikelen 45, 46, 51 en 55 van het koninklijk besluit, betreffende de vereiste onvrijwillig zonder arbeid en zonder loon te zijn.
Afdeling I. - Zonder loon zijn.
```

### unemployment-ministerial-decree-1991 p-3307f104f5ebc0f2e7d7b0b5 (cited by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 18. <MB 2006-07-31/31, art. 1, 077; Inwerkingtreding : 01-08-2006> § 1. Een werkloze kan, mits akkoord van de directeur, een vrijwillige en gratis activiteit voor een privé-persoon uitoefenen, indien deze activiteit niet plaats vindt in de professionele sfeer en de activiteit het voorwerp uitgemaakt heeft van een voorafgaandelijke aangifte bij het werkloosheidsbureau.
De voorafgaandelijke aangifte bedoeld in het vorig lid moet schriftelijk worden gedaan en de identiteit van de partijen, de aard, de duur, de frequentie en de plaats van het werk vermelden en door beide partijen ondertekend worden.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in § 3, opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
§ 3. De directeur kan zijn akkoord weigeren, inzonderheid wanneer de tewerkstelling of haar verlenging tot gevolg zou hebben dat de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen of wanneer de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die gewoonlijk door vrijwilligers wordt verricht.
§ 4. Een vergoeding of een materieel voordeel, toegekend aan een werkloze, wordt voor de toepassing van artikel 45, eerste lid, 2°, en van artikel 46 van het koninklijk besluit buiten beschouwing gelaten indien de navermelde voorwaarden gelijktijdig vervuld zijn :
1° het voordeel wordt toegekend in het kader van activiteiten die de werkloze verricht ten bate van een privé-persoon of sportieve activiteiten als amateuristische sportbeoefenaar;
2° het voordeel dekt de kosten die door de werkloze in het kader van de voormelde activiteit werden gemaakt of het voordeel wordt door de fiscale wetgeving beschouwd als een niet belastbaar voordeel;
3° er werd voldaan aan de vereisten van §§ 1 tot 3 of de Rijksdienst heeft op eigen initiatief of op vraag van een belanghebbende overheid of vereniging, voorafgaandelijk op algemene wijze vastgesteld dat de betreffende activiteiten beantwoorden aan de omschrijving van punt 1° en dat de voordelen die worden toegekend in het kader van de betreffende activiteit voldoen aan de vereisten van punt 2°.
In de situatie bedoeld in het eerste lid, 3°, kan de Rijksdienst zijn algemene toelating afhankelijk stellen van de naleving van bepaalde voorwaarden; daarbij kan beslist worden dat bepalingen van § 1 inzake de aangifte en van de §§ 2 en 3 inzake het akkoord van de directeur, verder toepasselijk blijven.
```

### unemployment-ministerial-decree-1991 p-1920858742278a965f7bd775 (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 19.[1 [3 De voordelen die toegekend zijn in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, worden niet beschouwd als loon in de zin van artikel 46, § 1, eerste lid, 6°, van het koninklijk besluit, in hoofde van de werkloze die, overeenkomstig artikel 152quinquies van het koninklijk besluit, deze studies, opleiding,stage of leertijd mag volgen met behoud van de uitkeringen voor zover hij de studies, opleiding, stage of leertijd effectief volg]3.
De voordelen die toegekend zijn in het kader van, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, worden niet beschouwd als loon in de zin van artikel 46, § 1, eerste lid, 6°, van het koninklijk besluit, in hoofde van de persoon met wie de werkloze samenwoont [3 ...]3.
[3 ...]3
[3 ...]3
[3 ...]3
[3 ...]3
[3 ...]3
In afwijking van de vorige leden, wordt een studiebeurs waarop inhoudingen voor de sociale zekerheid worden verricht wel als een loon beschouwd.
In afwijking [2 van het eerste [3 en tweede]3]2, worden de voordelen die toegekend zijn in het kader, tijdens of ten gevolge van een opleiding, studies, een stage of een leertijd, beschouwd als loon in hoofde van de werkloze en in hoofde van de persoon met wie de werkloze samenwoont wanneer de activiteit die deze voordelen verschaft, wordt uitgeoefend in het kader van een arbeidsovereenkomst of wordt uitgeoefend als zelfstandige.]1
----------
(1)<MB 2017-10-08/08, art. 2, 114; Inwerkingtreding : 16-11-2017>
(2)<MB 2019-06-23/06, art. 1, 120; Inwerkingtreding : 15-07-2019>
(3)<MB 2022-06-21/06, art. 1, 123; Inwerkingtreding : 01-09-2022>
```

### unemployment-royal-decree-1991 p-b9e0d9e7c15c333cbc355a35 (context by lk-620cc963-8226-4486-8f3c-21d7ff28764e)

```text
Art. 45bis. <Ingevoegd bij KB 2006-07-28/33, art. 2; Inwerkingtreding : 01-08-2006> § 1. Een uitkeringsgerechtigde werkloze kan, in afwijking van de artikelen 44, 45 en 46 met behoud van uitkeringen vrijwilligerswerk in de zin van de wet van 3 juli 2005 betreffende de rechten van vrijwilligers uitoefenen, op voorwaarde dat hij dit voorafgaandelijk schriftelijk aangeeft bij het werkloosheidsbureau.
De voorafgaandelijke aangifte vermeldt de identiteit van de werkloze en van de organisatie, de aard, de duur, de frequentie en de plaats van het werk en de toegekende materiële of financiële voordelen. Zij wordt door beide partijen ondertekend.
Deze voorafgaandelijke aangifte kan terzijde geschoven worden wanneer zij door ernstige, nauwkeurige en overeenstemmende vermoedens wordt tegengesproken.
§ 2. De directeur kan de uitoefening van de activiteit verbieden of slechts aanvaarden binnen bepaalde perken indien hij vaststelt dat één of meer van de volgende punten vervuld is :
1° de activiteit niet of niet langer de kenmerken vertoont van vrijwilligerswerk als bedoeld in de voormelde wet;
2° de activiteit gezien haar aard, omvang en frequentie of gezien het kader waarin zij wordt uitgeoefend, niet of niet langer de kenmerken vertoont van een activiteit die in het verenigingsleven gewoonlijk door vrijwilligers wordt verricht;
3° de toegekende materiële of financiële voordelen, overeenkomstig de voormelde wet van 3 juli 2005, of van de fiscale wetgeving, niet geneutraliseerd kunnen worden;
4° de beschikbaarheid voor de arbeidsmarkt van de werkloze beduidend zou verminderen, behalve indien de werkloze vrijgesteld is van de verplichting beschikbaar te zijn voor de arbeidsmarkt.5
Het akkoord van de directeur geldt voor onbepaalde duur, behalve indien :
1° de activiteit volgens de aangifte slechts uitgeoefend wordt gedurende een bepaalde duur, in welk geval het akkoord voor een bepaalde duur geldt;
2° de directeur het noodzakelijk acht na verloop van 12 maanden in functie van de criteria opgenomen in het eerste lid opnieuw na te gaan of de activiteit nog als vrijwilligerswerk kan beschouwd worden, in welk geval de aangifte geldt voor een periode van twaalf maanden. In geval van verdere uitoefening van het vrijwilligerswerk na deze twaalf maanden moet de werkloze een nieuwe aangifte indienen overeenkomstig § 1.
Bij gebrek aan beslissing binnen een termijn van 12 werkdagen na de ontvangst van een volledige aangifte, wordt de uitoefening van de onbezoldigde activiteit met behoud van uitkeringen, geacht aanvaard te zijn.
Een eventuele beslissing houdende een verbod of een beperking, heeft slechts gevolgen voor de toekomst, behalve indien de activiteit niet onbezoldigd was.
De directeur maakt een kopie van zijn beslissing over aan de werkloze en aan de organisatie bedoeld in § 1, tweede lid.
§ 3. Indien de Rijksdienst op eigen initiatief of op vraag van een belanghebbende, op algemene wijze vaststelt dat de betreffende activiteiten beantwoorden aan de definitie van vrijwilligerswerk, dat de uitoefening van de activiteit de beschikbaarheid voor de arbeidsmarkt niet in de weg staat en dat de toegekende materiële of financiële voordelen geen beletsel vormen voor de toekenning van werkloosheidsuitkeringen, dan kan hij op algemene voorafgaandelijke wijze de uitoefening van het vrijwilligerswerk toelaten en vrijstelling van aangifte van de betreffende activiteiten overeenkomstig § 1 verlenen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4a0d41b744b731813a52d157 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit dat U ter ondertekening wordt voorgelegd, beoogt de veralgemening van de Onmiddellijke Aangifte van Tewerkstelling zoals deze werd ingevoerd door middel van twee Koninklijke Besluiten :
1. het Koninklijk Besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, dat de onmiddellijke aangifte invoerde voor de bouwsector en de sector van het personenvervoer;
2. het Koninklijk Besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels.
Oorspronkelijk was de Dimona-aangifte slechts verplicht voor bepaalde werknemers binnen deze sectoren.
Het initiële toepassingsgebied van de Dimona-aangifte werd inmiddels geleidelijk verder uitgebreid, zodat de aangifte nu bestaat voor alle werknemers in de bouwsector, de sector van het vervoer, en de uitzendsector, en voor de werknemers die in dienst zijn van werkgevers die op vrijwillige basis in het systeem ingestapt zijn.
De geleidelijke uitbreiding ging gepaard met een gerichte informatie- en sensibiliseringscampagne naar de werkgevers toe.
Voorliggend ontwerp vormt de volgende stap in deze geleidelijke uitbreiding : de veralgemening van de Dimona-aangifte tot alle werknemers en werkgevers.
In uitvoering van de nota van de Ministerraad van juli 1996 betreffende " de krachtlijnen m.b.t. de vereenvoudiging van de administratieve verplichtingen van de werkgevers en de werknemers " werden een aantal projecten op gang gebracht waaronder de invoering van een eenmalige, multifunctionele inzameling van loon- en arbeidstijdgegevens.
Ook de veralgemening van de Dimona-aangifte kadert in dit project, dat tot doel heeft tegen 1 januari 2003 de administratieve verplichtingen voor werkgevers op het vlak van de sociale zekerheid drastisch te vereenvoudigen via een doorgedreven informatisering van het beheer van de sociale zekerheid.
De veralgemeende Dimona-aangifte garandeert immers een juiste en snelle identificatie van werknemers en stelt op ondubbelzinnige en uniforme wijze de band vast tussen een werknemer en diens werkgever. Beide elementen zijn onontbeerlijk in een gemoderniseerd beheer van de sociale zekerheid.
Bovendien laat de veralgemening van de Dimona-aangifte toe dat een aantal verplichtingen op het vlak van sociale documenten worden vereenvoudigd.
Zo kunnen worden gerealiseerd :
- de afschaffing van het personeelsregister;
- de afschaffing van het individueel document;
- de vereenvoudiging van het speciaal personeelsregister;
- de afschaffing van de verplichting tot het toezenden van een kopie van de arbeidsovereenkomst voor studenten aan de Inspectie van de sociale wetten.
In welbepaalde sectoren is het om technische redenen nodig de invoering van de onmiddellijke aangifte uit te stellen. Dit is het geval voor de tijdelijke werknemers in de tuinbouwsector en de gelegenheidswerknemers in de horeca.
```

### dimona-royal-decree-2002-recopy-2026-12 p-e74d69280d4e4abef0f43563 (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Concrete oplossingen voor de betrokken sectoren zullen geen afbreuk doen aan het principe van de veralgemening van de onmiddellijke aangifte.
In het besluit wordt aan de Koning de mogelijkheid ingeschreven om het toepassingsgebied van de onmiddellijke aangifte te wijzigen.
Tenslotte laat de veralgemeende Dimona-aangifte, door het vaststellen van de relatie tussen een werknemer en een werkgever, toe dat er een interactief gegevensverkeer ontstaat tussen de werkgever en de instellingen van sociale zekerheid.
Nu reeds kan een werkgever die de aangifte verricht het resultaat van deze aangifte on-line consulteren via het internet. Andere interactieve toepassingen worden in het vooruitzicht gesteld.
Op die manier biedt de Dimona-aangifte aan de werkgevers ook een instrument van personeelsbeheer.
Onderzoek van de artikelen :
Artikelen 1, 2 en 3. Deze artikelen bepalen het toepassingsgebied van de verplichting tot Onmiddellijke Aangifte van Tewerkstelling.
De aangifte wordt in beginsel verplicht voor alle werkgevers en alle werknemers, dit zowel in de privé-sector als in de publieke sector.
De gelijkstellingen, opgesomd in artikel 2, zijn geënt op het toepassingsgebied van de regelgeving die het opstellen, bijhouden en bewaren van sociale documenten verplicht stelt.
De uitzonderingen waarin artikel 3 voorziet betreffen personen die niet aan de toepassing van de sociale zekerheid der werknemers onderworpen zijn, of situaties waar de invoering van de onmiddellijke aangifte op geen enkele wijze de vooropgestelde doelstellingen zou dienen.
Meer bepaald worden uit het toepassingsgebied uitgesloten :
- de mijnwerkers;
- de zeelieden ter koopvaardij;
- werknemers die occasionele arbeid verrichten, zoals dit gedefinieerd wordt in het Koninklijk Besluit van 28 november 1969 dat het toepassingsgebied van de sociale zekerheid voor werknemers regelt;
- werknemers die arbeidsprestaties verrichten in het kader van een P.W.A.-arbeidsovereenkomst;
- werknemers die minder dan 25 dagen per jaar zijn tewerkgesteld in de socio-culturele sector;
- vrijwilligers, zoals gedefinieerd in het voornoemd Besluit van 1969;
- niet-inwonende dienstboden met beperkte prestaties;
- stagiairs, voor zover de prestaties die worden verricht zich bevinden binnen de grenzen van de stageovereenkomst.
Verder voorziet artikel 3 in een tijdelijke uitsluiting voor gelegenheidswerknemers in de tuinbouwsector en in de horeca, conform het advies van de Nationale Arbeidsraad. In deze sectoren is het immers om technische redenen niet haalbaar de aangifteverplichting in te voeren vóór 1 januari 2004.
```

### dimona-royal-decree-2002-recopy-2026-12 p-74df6399c1a2667dab6fe47a (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
In de artikelen 4 tot en met 8 wordt bepaald wat wordt verstaan onder een aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-aa67cabb87bb556af21aff77 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied.
```

### dimona-royal-decree-2002-recopy-2026-12 p-4d9dd2329f1d5d5dfc0d6ebe (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en op de werknemers.
```

### dimona-royal-decree-2002-recopy-2026-12 p-f96bb6e19d102acafe9002eb (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 2.Voor de toepassing van dit besluit worden gelijkgesteld met :
1° werknemers :
a) de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon;
b) de personen die geen arbeid verrichten onder het gezag van een ander persoon maar die geheel of gedeeltelijk onderworpen zijn aan de sociale zekerheid van de werknemers;
c) [2 de leerlingen zoals bepaald in uitvoering van artikel 1, § 1, derde lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders;]2
[1 d) [3 de personen bedoeld in artikel 1/1 van de arbeidsongevallenwet van 10 april 1971;]3
e) [3 de personen bedoeld in artikel 1ter van de wet van 3 juli 1967 betreffende de preventie van of de schadevergoeding voor arbeidsongevallen, voor ongevallen op de weg van en naar het werk en voor beroepsziekten in de overheidssector.]3.]1
2° werkgevers : de personen die de onder 1° genoemde personen tewerkstellen of die met werkgevers worden gelijkgesteld in de gevallen en onder de voorwaarden bepaald bij de socialezekerheidswetgeving.
----------
(1)<KB 2013-01-14/05, art. 1, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2014-05-15/02, art. 25, 014; Inwerkingtreding : 01-07-2015>
(3)<W 2018-12-21/49, art. 22, 021; Inwerkingtreding : 01-01-2020>
```

### dimona-royal-decree-2002-recopy-2026-12 p-13c2e4d93ac408aec5defacd (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 3.§ 1. Evenwel worden uit het toepassingsgebied uitgesloten :
1° [3 ...]3
2° de personen bedoeld in de artikelen 16, 16bis, [2 ...]2 (17ter, § 1er,) 17quinquies (,17 sexies) en 18 van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders; <KB 2003-03-27/54, art. 2, 002; Inwerkingtreding : 01-01-2003> <KB 2005-07-03/49 art. 2, 006 ; Inwerkingtreding : 01-07-2004>
3° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
4° (...) <KB 2005-10-14/38, art. 1, 007; Inwerkingtreding : 01-07-2006>
5° [1 [4 ...]4;]1
[1 6° [4 ...]4.]1
§ 2. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, het in § 1 bedoelde toepassingsgebied wijzigen.
----------
(1)<KB 2013-01-14/05, art. 2, 011; Inwerkingtreding : 01-01-2013>
(2)<W 2016-12-25/48, art. 23, 018; Inwerkingtreding : 01-01-2017>
(3)<KB 2018-05-15/05, art. 28, 020; Inwerkingtreding : 01-01-2018>
(4)<W 2018-12-21/49, art. 23, 021; Inwerkingtreding : 01-01-2020>
HOOFDSTUK II. - Gegevens op de aangifte.
Afdeling I. - Aangifte van indiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-7b30e2c9e38e8227f628456f (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 4. De werkgever deelt aan de instelling, die belast is met de inning van de socialezekerheidsbijdragen, hierna de instelling genoemd, de volgende gegevens mee :
1° het nummer waaronder de werkgever is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn identificatienummer van de sociale zekerheid, bedoeld in artikel 1, 4° van het koninklijk besluit van 18 december 1996 houdende maatregelen met het oog op de invoering van een sociale identiteitskaart ten behoeve van alle sociaal verzekerden, met toepassing van de artikelen 38, 40, 41 en 49 van de wet van 26 juli 1996 houdende de modernisering van de sociale zekerheid en tot vrijwaring van de wettelijke pensioenstelsels of, bij ontbreken daarvan, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
2° het identificatienummer van de sociale zekerheid van de werknemer, bedoeld in artikel 1, 4° van voormeld koninklijk besluit van 18 december 1996, of, zo dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer;
3° het nummer van de sociale identiteitskaart, bedoeld in artikel 2, derde lid, 7°, van voormeld koninklijk besluit van 18 december 1996;
4° de datum van indiensttreding van de werknemer;
5° in voorkomend geval, het nummer van het Paritair Comité waaronder de werknemer ressorteert;
6° in voorkomend geval, de datum van uitdiensttreding van de werknemer;
7° in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
```

### dimona-royal-decree-2002-recopy-2026-12 p-56686a83a32a56b95e63cd88 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 12quater. <Ingevoegd bij W 2002-12-24/31, art. 207; Inwerkingtreding : 01-01-2003> Het koninklijk besluit van 22 februari 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
Het koninklijk besluit van 24 september 1998 tot invoering van een onmiddellijke aangifte van tewerkstelling van uitzendkrachten, met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, wordt opgeheven.
```

### dimona-royal-decree-2002-recopy-2026-12 p-66c7682040fae864da1cabc1 (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 13. Dit besluit treedt in werking op 1 januari 2003, met uitzondering van artikel 3, § 1, 3° en 4°, welke bepalingen in werking treden op 1 januari 2003 en ophouden uitwerking te hebben op (1 januari 2005). <W 2004-06-23/47, art. 2, 004 ; Inwerkingtreding : 01-01-2004>
```

### dimona-royal-decree-2002-recopy-2026-12 p-31060e4fc903d2499f3e8644 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 14. Onze Minister van Werkgelegenheid en Onze Minister van Sociale Zaken en Pensioenen zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### dimona-royal-decree-2002-recopy-2026-12 p-2ab64161192e2c7cd12e682d (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 7/1. [1 De werkgever die flexi-jobwerknemers tewerkstelt als bedoeld in artikel 3, 3°, van de wet van 16 november 2015 houdende diverse bepalingen inzake sociale zaken, deelt voor deze werknemers per kwartaal dat vervat is in de duurtijd van de arbeidsovereenkomst, de gegevens mee opgesomd in artikel 4, aangevuld met de hoedanigheid van flexi-jobwerknemer.
Gaat het om een arbeidsovereenkomst van bepaalde duur die mondeling wordt gesloten, dan worden de gegevens opgesomd in artikel 4 meegedeeld per dag, aangevuld met de hoedanigheid van flexi-jobwerknemer en het tijdstip van het begin en einde van de prestatie.]1
----------
(1)<Ingevoegd bij W 2015-11-16/05, art. 23, 015; Inwerkingtreding : 01-12-2015>
```

### dimona-royal-decree-2002-recopy-2026-12 p-65ade6229837ffa353b2111d (cited by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 7/2. [1 Samen met de gegevens opgesomd in artikel 4, deelt de werkgever voor de personen, bedoeld in artikel 17, § 1, eerste lid, 1° en 3° tot en met 7°, van voormeld koninklijk besluit van 28 november 1969, de volgende gegevens mee, niet vroeger dan 15 dagen voor het begin van elk kwartaal:
1° ingedeeld per kalenderkwartaal, het aantal uren, bedoeld in artikel 17, § 1, derde lid, van voormeld koninklijk besluit van 28 november 1969, waarop de werknemer zal worden tewerkgesteld;
2° de datum van indiensttreding en de datum van uitdiensttreding van de werknemer per kwartaal;
3° de aard van de gewerkte prestatie van de werknemer zoals bedoeld in artikel 17, § 1, eerste lid, 2°, of in het derde lid, 1° en 2°, van voormeld koninklijk besluit van 28 november 1969, volgens de door de Rijksdienst voor Sociale Zekerheid bepaalde modaliteiten.
De Rijksdienst voor Sociale Zekerheid treedt op als verwerkingsverantwoordelijke voor de persoonsgegevens bedoeld in het eerste lid.]1
----------
(1)<Ingevoegd bij KB 2021-12-23/09, art. 4, 022; Inwerkingtreding : 01-01-2022>
```

### dimona-royal-decree-2002-recopy-2026-12 p-71dd376c2bb5f7468353ed45 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 8. De gegevens opgesomd in deze afdeling worden meegedeeld uiterlijk op het tijdstip waarop de werknemer zijn prestaties aanvat.
Afdeling II. - Aangifte van uitdiensttreding.
```

### dimona-royal-decree-2002-recopy-2026-12 p-071a909650e11a48bed6edf4 (context by lk-764001e2-cfd2-473a-a933-8f079270ef98)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comité voor het bouwbedrijf de volgende gegevens mee :
1° de nummers van de kaarten, bedoeld in artikel 137, § 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2° een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### social-penal-code-2010 p-a16320018968adeabedc8c48 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 233. Onjuiste of onvolledige verklaringen betreffende de sociale voordelen
```

### social-penal-code-2010 p-9456c4936951d8bfa76902fd (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
§ 1. Met een sanctie van niveau 4 wordt bestraft, eenieder die [2 opzettelijk]2 :
1° een onjuiste of onvolledige verklaring heeft afgelegd om ten onrechte een sociaal voordeel te bekomen of te
doen bekomen, te behouden of te doen behouden;
2° heeft nagelaten of geweigerd om een verplichte verklaring af te leggen of de inlichtingen te verstrekken die
hij gehouden is te verstrekken om ten onrechte een sociaal voordeel te bekomen of te doen bekomen, te
behouden of te doen behouden;
3° een sociaal voordeel heeft bekomen waarop hij geen of slechts gedeeltelijk recht heeft ingevolge een
verklaring bedoeld bij het eerste lid, 1°, het nalaten of het weigeren van het afleggen van een verklaring of van
het verstrekken van inlichtingen bedoeld bij het eerste lid, 2°, of met een akte bedoeld bij de artikelen 232 en 235.
Wanneer de inbreuken bedoeld in het eerste lid begaan zijn door de werkgever, zijn aangestelde of zijn
lasthebber om een sociaal voordeel waarop de werknemer geen recht heeft te doen bekomen of te doen
behouden, wordt de geldboete vermenigvuldigd met het aantal betrokken werknemers.
Pagina 127 van 130 Copyright Belgisch S taatsblad 10-09-2026
```

### social-penal-code-2010 p-e88ae434c4427dac8975636b (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
§ 2. Met een sanctie van niveau 3 wordt bestraft eenieder die [2 opzettelijk]2 nagelaten heeft te verklaren dat hij
niet langer recht heeft op een sociaal voordeel, zelfs indien dit slechts gedeeltelijk is, om ten onrechte een sociaal
voordeel te behouden.
[1 § 3. De paragrafen 1 en 2 zijn niet van toepassing wanneer de in deze paragrafen bedoelde inbreuken
werden gepleegd door een sociaal verzekerde die, om die redenen, door de instelling die hem een voordeel
toekende, reeds werd uitgesloten van dit sociaal voordeel waarop hij geen recht heeft, en die bovendien werd
uitgesloten van het recht op dat voordeel gedurende een bepaalde periode.]1
----------
(1)<W 2024-05-15/19, art. 127, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2026-03-16/16, art. 56, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-c8dc74f40e8243c3b57e74a7 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 229. Tewerkstelling van een werkloze of van een persoon die een uitkeringsverzekering geniet
Met een sanctie van niveau 4 wordt bestraft, de werkgever, zijn aangestelde of zijn lasthebber die een persoon
doet werken of laat werken van wie hij weet dat deze uitkeringen wegens primaire ongeschiktheid of invaliditeit
geniet krachtens de wet betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen,
gecoördineerd op 14 juli 1994, of dat die werkloosheidsuitkeringen geniet waarop hij geen recht heeft uit hoofde
van die tewerkstelling.
De geldboete wordt vermenigvuldigd met het aantal betrokken werknemers.
HOOFDSTUK 10. - De inbreuken van valsheid, van het gebruik van valse stukken, van onjuiste of onvolledige
verklaringen en van oplichting in het sociaal strafrecht
```

### social-penal-code-2010 p-4c3bdc6889985bcf36129f53 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 230. Definities
Voor de toepassing van dit hoofdstuk wordt verstaan onder :
1° " sociaal voordeel " : een subsidie, een vergoeding, een uitkering of iedere andere financiële tegemoetkoming
die verleend of toegekend wordt op grond van de wetten en besluiten betreffende één van de aangelegenheden
die vallen onder de bevoegdheid van de arbeidsgerechten;
2° " bijdrage " : een bijdrage die verschuldigd of betaald is op grond van de wetten en besluiten betreffende één
van de aangelegenheden die vallen onder de bevoegdheid van de arbeidsgerechten.
```

### social-penal-code-2010 p-7ce9a3031f0ce58a2010394a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 231. Uitsluitingen
De in de artikelen 232 tot 235 bedoelde sancties worden toegepast met uitsluiting van de toepassing van [1 de
artikelen 451, 479, 480 en 691 van het Strafwetboek]1.
----------
(1)<W 2026-03-16/16, art. 55, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-849d25b0853d5228ebf286ab (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 234. Onjuiste of onvolledige verklaringen betreffende de bijdragen
```

### social-penal-code-2010 p-ff956e1f5040ea3564f20762 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101.[1 De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het
Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het
Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel
55 van het Strafwetboek;
```

### social-penal-code-2010 p-a82d57cfa4ba78d7371d4f6a (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van
het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het
Strafwetboek;
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45
van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.]1
Pagina 59 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2026-03-16/16, art. 21, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-6542167a0c20fcb63ebddfd8 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101/1. [1 De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: [2 geldboete van minimum 4000 euro]2 vermenigvuldigd met het getal van de maanden van de
minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; [2 met als maximum 16.000
euro]2 vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het
dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.]1
----------
(1)<W 2024-05-15/19, art. 46, 068; Inwerkingtreding : 08-04-2026>
(2)<W 2026-03-16/16, art. 22, 073; Inwerkingtreding : 01-09-2026>
```

### social-criminal-law-amendment-act-2026-03-16 p-30f7408518c075f230eb2b24 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 55. In artikel 231 van hetzelfde Wetboek, worden de woorden "de artikelen 196, 197, 210bis en 496 van het Strafwetboek en van de bepalingen van het koninklijk besluit van 31 mei 1933 betreffende de verklaringen af te leggen in verband met subsidies, vergoedingen en toelagen" vervangen door de woorden "de artikelen 451, 479, 480 en 691 van het Strafwetboek".
```

### social-criminal-law-amendment-act-2026-03-16 p-7718f8c9c18de88e0b38507e (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 56. In artikel 233 van hetzelfde Wetboek, gewijzigd bij de wet van 15 mei 2024, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-7dc71b1cc1831547e73bfbe0 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 57. In artikel 234 van hetzelfde Wetboek, worden de volgende wijzigingen aangebracht:
1° in de inleidende zin van paragraaf 1 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk";
2° in paragraaf 2 worden de woorden "wetens en willens" vervangen door het woord "opzettelijk".
```

### social-criminal-law-amendment-act-2026-03-16 p-b6b3771e06703926feb5c48b (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 63. In artikel 17, 2°, van dezelfde wet worden de woorden "als dader, mededader of medeplichtige, in België of in het buitenland, tot een correctionele of criminele hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een elektronisch toezicht of een autonome probatie" vervangen door de woorden "als dader of deelnemer, in België of in het buitenland, tot een in artikel 36 van het Strafwetboek bedoelde hoofdstraf, zelfs met uitstel, bestaande uit een gevangenisstraf, een geldboete, een werkstraf, een straf onder elektronisch toezicht of een probatiestraf".
HOOFDSTUK 9. - Inwerkingtreding
```

### social-criminal-law-amendment-act-2026-03-16 p-439bc5a4d1330db3b847801d (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 64. De artikelen 2, 3, 4, 6, 8, 9, 10, 11, 12, 14, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 37, 39, 40, 42, 43, 45, 1°, 46, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63 en 64 van deze wet treden in werking op de dag waarop de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek en de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek in werking treedt.
```

### social-criminal-law-amendment-act-2026-03-16 p-4411f702b33e46aecdc7e7e4 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 56-1373 Integraal Verslag : 10 maart 2026
```

### subcontracting-act-2024-05-15 p-c879b15785bfd6e695a37a1d (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 44. In artikel 100 van hetzelfde Wetboek worden de woorden "artikel 15" vervangen door de woorden "artikel 15/1" en de woorden "in de procedures met betrekking tot illegale arbeid en sociale fraude" worden vervangen door de woorden "in de procedures met betrekking tot sociale fraude, illegale arbeid, en sociale dumping".
```

### subcontracting-act-2024-05-15 p-d65a1f4731be8238e6669c1e (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 45. Artikel 101 van hetzelfde Wetboek wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De inbreuken bedoeld in Boek 2 worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 10 tot 100 euro.
De sanctie van niveau 2 bestaat uit hetzij een strafrechtelijke geldboete van 50 tot 500 euro, hetzij een administratieve geldboete van 25 tot 250 euro.
De sanctie van niveau 3 bestaat uit hetzij een strafrechtelijke geldboete van 200 tot 2.000 euro, hetzij een administratieve geldboete van 100 tot 1.000 euro.
De sanctie van niveau 4 bestaat uit hetzij een gevangenisstraf van zes maanden tot drie jaar en een strafrechtelijke geldboete van 600 tot 7.000 euro of uit één van die straffen alleen, hetzij uit een administratieve geldboete van 300 tot 3.500 euro.".
```

### subcontracting-act-2024-05-15 p-ea19893cef3279d9efdff27b (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 46. In hetzelfde Wetboek wordt een artikel 101/1 ingevoegd, luidende:
"Art. 101/1. De strafrechtelijke geldboeten op rechtspersonen toepasselijk
De strafrechtelijke geldboeten toepasselijk op inbreuken gepleegd door rechtspersonen, zijn:
- voor niveau 4: geldboete van minimum vijfhonderd euro vermenigvuldigd met het getal van de maanden van de minimumvrijheidsstraf, doch niet lager dan de minimumgeldboete op het feit gesteld; met als maximum tweeduizend euro vermenigvuldigd met het getal van de maanden van de maximumvrijheidsstraf, doch niet lager dan het dubbele van de maximumgeldboete op het feit gesteld;
- voor niveau 2 en 3: minimum en maximum als door het boek 2 van dit Wetboek op het feit gesteld.".
```

### social-criminal-law-amendment-act-2026-03-16 p-77d9dbf6581a389801c339c1 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 20. In artikel 100/13, § 2, tweede lid, van hetzelfde Wetboek, ingevoegd bij de wet van 29 maart 2012 en vervangen door de wet van 13 mei 2023, worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
```

### social-criminal-law-amendment-act-2026-03-16 p-5ed616d21d3cf9c0e780426d (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 21. Artikel 101 van hetzelfde Wetboek, vervangen door de wet van 15 mei 2024, wordt vervangen als volgt:
"Art. 101. De sanctieniveaus
De in Boek 2 bedoelde inbreuken worden bestraft met een sanctie van niveau 1, niveau 2, niveau 3 of niveau 4.
De sanctie van niveau 1 bestaat uit een administratieve geldboete van 80 tot 800 euro.
De sanctie van niveau 2 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 400 tot 4000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 200 tot 2000 euro.
De sanctie van niveau 3 bestaat uit een van de volgende straffen:
1° een strafrechtelijke geldboete van 1600 tot 16.000 euro;
2° een probatiestraf van zes maanden tot ten hoogste twaalf maanden zoals bedoeld in artikel 44 van het Strafwetboek;
3° een werkstraf van twintig uur tot ten hoogste honderdtwintig uur zoals bedoeld in artikel 45 van het Strafwetboek;
4° een geldstraf vastgesteld op basis van het verwachte of uit het misdrijf behaalde voordeel bedoeld in artikel 55 van het Strafwetboek;
5° een administratieve geldboete van 800 tot 8000 euro.
De sanctie van niveau 4 bestaat uit een van de volgende straffen:
1° een gevangenisstraf van zes maanden tot drie jaar;
2° een straf onder elektronisch toezicht van een maand tot ten hoogste een jaar zoals bedoeld in artikel 43 van het Strafwetboek;
3° de probatiestraf van meer dan twaalf maanden tot ten hoogste twee jaar zoals bedoeld in artikel 44 van het Strafwetboek;
```

### social-criminal-law-amendment-act-2026-03-16 p-f4811a4c5cfef356930d93b3 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
4° een werkstraf van meer dan honderdtwintig uur tot ten hoogste driehonderd uur zoals bedoeld in artikel 45 van het Strafwetboek;
5° een strafrechtelijke geldboete van 4800 tot 56.000 euro;
6° een cumulatie van een straf bedoeld in 1° tot en met 4° met een straf bedoeld in 5° ;
7° een administratieve geldboete van 2400 tot 28.000 euro.".
```

### criminal-surcharges-act-1952-03-05 p-89eb1a6ac3e921f13e3a70a0 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Tekst
```

### criminal-surcharges-act-1952-03-05 p-ffcd467d4bd7204ab2e43494 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1.Het bedrag der strafrechtelijke geldboeten uitgesproken door de hoven en rechtbanken krachtens het Strafwetboek en de bijzondere, zelfs van na deze wet daterende wetten en reglementen, wordt met [3 2,5 opdecimes]3 verhoogd, zonder dat die verhoging het juridisch karakter van die boeten wijzigt. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
De hoven en rechtbanken stellen in hun arresten of vonnissen vast, dat de geldboeten ten laste van de beklaagde uitgesproken bij toepassing van het Strafwetboek, [3 wetten en]3 van de bijzondere reglementen, met [3 2,5 opdecimes]3 is verhoogd bij toepassing van deze wet; tevens wordt het uit die verhoging voortvloeiende cijfer vermeld. <W 2000-06-26/42, art. 4, 006; Inwerkingtreding : 01-01-2002> <W 2003-02-07/38, art. 36, 007; Inwerkingtreding : 01-03-2004>
[3 Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.]3
De opdecimes worden terzelfdertijd en door dezelfde middelen als de hoofdsom geïnd, overeenkomstig de wet en het vonnis van veroordeling.
(NOTA : de opdecimes werden in het veleden verhoogd als volgt :
- 190 opdecimes bij W 1952-03-05/30, Inwerkingtreding : 13-04-1952 (oorspronkelijk aantal)
- 290 opdecimes bij W 22-12-1969, art. 1, Inwerkingtreding : 10-01-1970
- 390 opdecimes bij W 25-06-1975, art. 1, Inwerkingtreding : 03-08-1975
- 590 opdecimes bij W 02-07-1981, art. 36, Inwerkingtreding : 08-07-1981
- 790 opdecimes bij W 1989-12-22/31, art. 326, Inwerkingtreding : 09-01-1990
- 890 opdecimes bij W 1991-07-20/30, art. 48, Inwerkingtreding : 11-07-1991
- 990 opdecimes bij W 1996-06-26/30, art. 162, Inwerkingtreding : 10-07-1992
- 1490 opdecimes bij W 1993-12-24/33, art. 1, 1°, Inwerkingtreding : 01-01-1994)
----------
(1)<W 2016-12-25/01, art. 59, 010; Inwerkingtreding : 01-01-2017>
(2)<W 2025-12-19/18, art. 2, 011; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 2, 012; Inwerkingtreding : 01-09-2026>
```

### criminal-surcharges-act-1952-03-05 p-6d0586e79d3bb6823797130b (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 1bis. [1 opgeheven]1
----------
(1)<W 2010-06-06/06, art. 109, 13°, 008; Inwerkingtreding : 01-07-2011>
```

### social-criminal-law-amendment-act-2026-03-16 p-5914a66e502a7134388b09ac (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Wijziging van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-penal-code-2010 p-18e6e5f2c74ca7c2aeed4e4a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101/3. [1 De gelijkstelling van sancties van het Sociaal Strafwetboek met de straffen van het Strafwetboek
Voor de toepassing van de bepalingen van Boek I van het Strafwetboek worden de straffen van de niveaus 2
en 3 bepaald in artikel 101 gelijkgesteld met een straf van niveau 1 van het Strafwetboek en de straf van niveau 4
wordt gelijkgesteld met een straf van niveau 3 van het Strafwetboek.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 24, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-739c3b86722262f5c7dc1e2f (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 102. Opdeciemen
De opdeciemen bedoeld in artikel 1, eerste lid, van de wet van 5 maart 1952 betreffende de opdeciemen op
strafrechtelijke geldboeten zijn eveneens van toepassing op de administratieve geldboeten bedoeld bij dit
Wetboek.
De bevoegde administratie maakt in haar beslissing melding van de vermenigvuldiging ingevolge de voormelde
wet van 5 maart 1952 en vermeldt het getal dat het gevolg is van deze verhoging.
```

### social-penal-code-2010 p-1fa7b17269a71bb96f79837b (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 103.Vermenigvuldiging van de geldboete
Wanneer de geldboete wordt vermenigvuldigd met het aantal betrokken werknemers, kandidaat-werknemers,
kinderen, [2 stagiairs, zelfstandigen, minderjarigen of sekswerkers]2 geldt de regel zowel voor de strafrechtelijke
als voor de administratieve geldboete.
De vermenigvuldigde geldboete mag niet meer dan het honderdvoud van de maximumgeldboete bedragen.
----------
(1)<W 2013-11-11/03, art. 9, 011; Inwerkingtreding : 01-07-2013>
(2)<W 2024-05-03/26, art. 20, 069; Inwerkingtreding : 01-12-2024>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-718f24a32bc3e2508c2ff4bd (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 6. Materieel bestanddeel
Elk misdrijf vereist het bestaan van een materieel bestanddeel. Dit bestanddeel bestaat uit een handeling of een nalaten.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-e009e042cd21ea934f66fddb (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 7. Moreel bestanddeel
§ 1. Elk misdrijf vereist het bestaan van een moreel bestanddeel bij de dader. Dit moreel bestanddeel houdt voor alle misdrijven in, het in staat zijn bewust en uit vrije wil te handelen.
Het in staat zijn van de dader om bewust en uit vrije wil te handelen, wordt vermoed zolang dit het bestaan van een schuldontheffingsgrond, zoals bedoeld in artikel 21, niet aannemelijk maakt.
Naast de vereisten bedoeld in het eerste lid kan de wet voor een bepaald misdrijf volgende bijkomende vereisten stellen opdat aan het moreel bestanddeel zou zijn voldaan:
1° opzet, voor de opzettelijke misdrijven;
2° zware fout, voor de onopzettelijke misdrijven.
§ 2. Het opzet kan bestaan uit een algemeen opzet of een bijzonder opzet.
Het algemeen opzet bestaat uit het voornemen om met kennis van zaken het door de wet strafbaar gestelde gedrag aan te nemen. Er is sprake van het met kennis van zaken aannemen van het gedrag indien een persoon zich er bewust van is dat een omstandigheid bestaat of kan bestaan in de normale gang van zaken of dat een gevolg zich zal voordoen of zou kunnen voordoen binnen het normale verloop van de gebeurtenissen.
Het bijzonder opzet bestaat, naast de vereisten gesteld aan het algemeen opzet, uit het voornemen om het door de wet bepaalde resultaat te bereiken of uit een door de wet bepaalde bijzondere geestesgesteldheid bij de dader. Indien het bijzonder opzet bestaat uit het voornemen om een bepaald resultaat te bereiken, wordt dit resultaat geacht te zijn nagestreefd door de dader wanneer hij dit resultaat als doel van zijn gedrag had of wanneer hij dit heeft aanvaard als een gevolg dat zich zou voordoen binnen het normale verloop van de gebeurtenissen.
§ 3. De zware fout bestaat uit een ernstig gebrek aan voorzorg of voorzichtigheid.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-81309e8beab4b58f7ec212df (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 8. Verzwarend bestanddeel
De wet kan voorzien in elementen, verzwarende bestanddelen genoemd, die tot gevolg hebben dat het misdrijf met een straf van één of meer niveaus hoger wordt bestraft.
Afdeling 2. Strafbare poging
```

### criminal-code-book-1-introduction-act-2024-02-29 p-99df833b74d2e002d6d4276e (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 76. Gevolgen van de veroordelingen uitgesproken in een andere lidstaat van de Europese Unie
De veroordelingen uitgesproken door de strafgerechten van een andere lidstaat van de Europese Unie worden in aanmerking genomen onder dezelfde voorwaarden als de veroordelingen uitgesproken door de Belgische strafgerechten en hebben dezelfde rechtsgevolgen als deze veroordelingen. Indien de wet bepaalde vereisten stelt aan de door deze veroordeling opgelegde straf, wordt elke gelijkwaardige straf in aanmerking genomen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-9a6e1377e8647755f16c613a (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 77. Toepassing van de bepalingen van dit boek op boek II en de bijzondere wetten
Bij gebreke van andersluidende bepalingen in boek II en in de bijzondere wetten en verordeningen, worden de bepalingen van dit boek toegepast op de misdrijven die bij boek II alsook bij die bijzondere wetten en verordeningen strafbaar zijn gesteld.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c025f9cf55afa75c207eb8e (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 78. Omzetting en bepaling van de strafmaat in bijzondere wetten die geen strafniveau bepalen
§ 1. Indien de hoofdstraf in de bijzondere strafwet of in de uitvoering van de bijzondere strafwetten niet is omschreven als een straf van niveau 1 tot 8, moet de in de wet bepaalde straf als volgt worden gelezen:
1° indien het maximum van de hoofdstraf bestaat uit levenslange opsluiting of levenslange hechtenis, moet dit worden gelezen als een straf van niveau 8;
2° indien het maximum van de hoofdstraf bestaat uit meer dan twintig jaar opsluiting of hechtenis tot ten hoogste dertig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 7;
3° indien het maximum van de hoofdstraf bestaat uit meer dan vijftien jaar opsluiting of hechtenis tot ten hoogste twintig jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 5;
4° indien het maximum van de hoofdstraf bestaat uit meer dan tien jaar opsluiting of hechtenis tot ten hoogste vijftien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 4;
5° indien het maximum van de hoofdstraf bestaat uit vijf jaar opsluiting of hechtenis tot ten hoogste tien jaar opsluiting of hechtenis, moet dit worden gelezen als een straf van niveau 3;
6° indien het maximum van de hoofdstraf bestaat uit meer dan drie jaar gevangenisstraf tot ten hoogste vijf jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 3;
7° indien het maximum van de hoofdstraf bestaat uit een jaar gevangenisstraf tot ten hoogste drie jaar gevangenisstraf, moet dit worden gelezen als een straf van niveau 2;
8° indien het maximum van de hoofdstraf bestaat uit acht dagen gevangenisstraf tot ten hoogste twaalf maanden gevangenisstraf, moet dit worden gelezen als een straf van niveau 1;
9° indien het maximum van de hoofdstraf bestaat uit een geldboete van meer dan 25 euro, moet dit worden gelezen als een straf van niveau 1.
In afwijking van artikel 36, achtste lid, 1°, en artikel 38, negende lid, 1°, bestaat het minimale en maximale bedrag van de geldboete uit het bedrag dat in de bijzondere strafwet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
Indien het maximum van de hoofdstraf bestaat uit een gevangenisstraf van ten hoogste zeven dagen of een geldboete van ten hoogste 25 euro, moet de strafbaarstelling als opgeheven worden beschouwd.
§ 2. Indien naast de hoofdstraffen bedoeld in paragraaf 1, eerste lid, 1° tot 8°, de bijzondere wet voorziet in een geldboete als bijkomende straf, bestaat het minimale en maximale bedrag van de geldboete, in afwijking van artikel 52, § 1, uit het bedrag dat in de bijzondere wet respectievelijk is bepaald, vermenigvuldigd met 8, behoudens indien de feiten dateren van voor de inwerkingtreding van dit Wetboek. In dat laatste geval wordt het bedrag van de geldboete dat in de bijzondere wet respectievelijk is bepaald, verhoogd overeenkomstig de op het moment van de feiten van toepassing zijnde opdeciemen zoals bepaald in artikel 1 van de wet van 5 maart 1952 betreffende de opdécimes op de strafrechtelijke geldboeten.
§ 3. De poging tot het plegen van het misdrijf bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°, is niet strafbaar.
§ 4. Behoudens indien de bijzondere strafwet een bepaling bevat die hoofdstuk VII van boek 1 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, is artikel 19 niet van toepassing op de misdrijven bestraft met een straf omschreven in paragraaf 1, eerste lid, 1° tot 8°.
§ 5. Behoudens indien de bijzondere strafwet een bepaling bevat die artikel 85 van het Strafwetboek van 8 juni 1867 van toepassing verklaart, kunnen geen verzachtende omstandigheden worden aangenomen voor de misdrijven bestraft met een straf bedoeld in paragraaf 1, eerste lid, 6° tot 9°.
§ 6. Bij de keuze van de straf en de strafmaat binnen het na de toepassing van deze bepaling verkregen strafniveau legt de rechter geen zwaardere straf op dan diegene die in de bijzondere strafwet is bepaald.
§ 7. Indien de bijzondere strafwet verwijst naar "misdaden", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 4, 5, 6, 7 of 8 is gesteld".
Indien de bijzondere strafwet verwijst naar "wanbedrijven", zonder dat hierbij enige verwijzing wordt gemaakt naar een concrete strafmaat, moet dit worden gelezen als "misdrijven waarop een straf van niveau 1, 2 of 3 is gesteld".
```

### criminal-code-book-1-introduction-act-2024-02-29 p-fb028193f1b787890a08092b (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 37/1. [1 De verjaring van de bijzondere verbeurdverklaringen, die in kracht van gewijsde zijn getreden voor de inwerkingtreding van deze wet en niet zijn verjaard voor die datum, blijft onderworpen aan de bepalingen van het Strafwetboek van 6 juni 1867, die van kracht waren voor de inwerkingtreding van deze wet.]1
----------
(1)<Ingevoegd bij W 2026-03-30/02, art. 106, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-f0803676ea34e8a468ce19c1 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 38.Deze wet treedt in werking [1 op 1 september 2026]1, met uitzondering van de artikelen 42 en 46 van het Strafwetboek [2 ...]2 die in werking treden op 1 januari 2035 [3 en met uitzondering van artikelen 47, zesde lid, 48, vierde lid, 49, zesde lid, en 57, derde lid, van het Strafwetboek, die in werking treden op een door de Koning te bepalen datum en uiterlijk op 30 juni 2029]3.
De Koning kan voor de artikelen 42 en 46 van het Strafwetboek en artikel 25 van deze wet een datum van inwerkingtreding bepalen voorafgaand aan de datum vermeld in het eerste lid.
----------
(1)<W 2026-03-30/01, art. 252, 002; Inwerkingtreding : 03-04-2026>
(2)<W 2026-03-16/08, art. 25, 003; Inwerkingtreding : 01-09-2026>
(3)<W 2026-03-30/02, art. 107, 005; Inwerkingtreding : 01-09-2026>
```

### criminal-code-book-1-introduction-act-2024-02-29 p-c6839a807225a75185772b38 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Parlementaire werkzaamheden
Kamer van volksvertegenwoordigers (www.dekamer.be) Stukken : 55-3374 (2023-2024) Integraal verslag: 22 februari 2024.
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-d393b8e0105220cbd08e9584 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
HOOFDSTUK 44. - Wijziging van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-fec251b6d4ba6ab18f130cd2 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 252. In artikel 38, eerste lid, van de wet van 29 februari 2024 tot invoering van boek I van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking van deze wet in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 45. - Wijziging van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek
```

### criminal-code-harmonisation-act-ii-2026-03-30 p-45d3115ff5c697601d5570b1 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 253. In artikel 119 van de wet van 29 februari 2024 tot invoering van boek II van het Strafwetboek, worden de woorden "twee jaar na de dag van de bekendmaking ervan in het Belgisch Staatsblad" vervangen door de woorden "op 1 september 2026".
HOOFDSTUK 46. - Wijziging van de wet van 3 maart 2026 houdende harmonisatie van de geldende wetsbepalingen van Justitie met het Strafwetboek van 29 februari 2024
```

### criminal-code-book-1-introduction-act-2024-02-29 p-aacf61062e4819fb2ca9069c (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. De hiernavolgende bepalingen vormen boek I van het Strafwetboek:
"Boek 1. Algemene regels van het strafrecht
Hoofdstuk 1. Strafwet Artikel 1. Legaliteitsbeginsel
Niemand kan worden gestraft voor een misdrijf waarvan de bestanddelen niet in de wet worden omschreven.
Niemand kan worden gestraft met een straf waarin de wet niet voorziet.
Dit artikel staat niet in de weg aan de berechting en bestraffing van iemand die schuldig is aan een handelen of nalaten dat, ten tijde van het handelen of nalaten, een misdrijf was overeenkomstig de algemene beginselen die door de internationale volkerengemeenschap worden erkend.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-dfc34090c97f54c48e6d52ac (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. Toepassing van de strafwet in de tijd
Niemand kan worden bestraft voor een handelen of nalaten dat niet bij wet strafbaar was ten tijde van dat handelen of nalaten.
Evenmin kan een zwaardere hoofd- of bijkomende straf worden opgelegd dan die waarin ten tijde van het plegen van het misdrijf bij wet was voorzien.
In geval van wijziging van de strafwet na het plegen van het misdrijf gelden de voor de dader meest gunstige bepalingen.
```

### criminal-code-book-1-introduction-act-2024-02-29 p-2c9922a455045150e2f31e77 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. Toepassing van de strafwet in de ruimte
Behoudens de bij wet bepaalde uitzonderingen wordt het misdrijf, op Belgisch grondgebied door Belgen of vreemdelingen gepleegd, bestraft overeenkomstig de bepalingen van de Belgische wetten.
Het misdrijf, buiten het Belgisch grondgebied door Belgen of vreemdelingen gepleegd, wordt in België niet bestraft, behoudens in de bij wet bepaalde gevallen.
Het misdrijf is op het grondgebied van het Rijk gepleegd wanneer een van de constitutieve of verzwarende bestanddelen ervan materieel op dat grondgebied heeft plaatsgevonden.
```

### social-penal-code-aggravation-act-2025-12-19 p-9d842bef04e5e17bfe606056 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Verhoging van opdecimes
```

### social-penal-code-aggravation-act-2025-12-19 p-bb94911432f8080c435524d0 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 2. In artikel 1, eerste en tweede lid, van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd bij de wet van 25 december 2016, wordt het woord "zeventig" telkens vervangen door het woord "negentig".
HOOFDSTUK 3. - Geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
```

### social-penal-code-aggravation-act-2025-12-19 p-44dbff1e5c209965abbb82c7 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 3. Artikel 110/1 van het Sociaal Strafwetboek, ingevoegd bij de wet van 15 mei 2024, wordt aangevuld met twee leden, luidende:
"Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te verhogen van een lager sanctieniveau naar de sanctie van niveau 4.".
```

### social-penal-code-aggravation-act-2025-12-19 p-9cbd76465c29c156a7cc8ea1 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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
Dossiernummer : 2025121918
Naar boven
Naar boven
```

### social-penal-code-aggravation-act-2025-12-19 p-896b7e4c44bf199b92deda4b (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Titel
2025009854
19 DECEMBER 2025. - Wet betreffende de verhoging van opdecimes en de verzwaring van de geldboete voor inbreuk op het Sociaal Strafwetboek met een verzwarende factor
Bron: Sociale Zekerheid
Publicatie: 30 december 2025
Nummer: 2025009854
bladzijde: 98735
Dossiernummer: 2025-12-19/18
Inwerkingtreding : 1 februari 2026
Deze tekst heeft de volgende teksten gewijzigd:
1952030505 2010A09589
```

### social-penal-code-aggravation-act-2025-12-19 p-8b974c2a2c46cc29a7b78252 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Inhoudstafel
HOOFDSTUK 1. - Voorafgaande bepaling
```

### chamber-doc-56-1373-001-social-penal-code-bill p-dc91535363a859ccc5657335 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
de opdecimes als die betreffende de toepassing van décimes additionnels et celles concernant l’application
de strafwet in de tijd. Het is echter niet de bedoeling de la loi pénale dans le temps. Cependant, l’intention
om de oude en nieuwe regels te combineren om zo n’est pas d’envisager de combiner les règles anciennes
het meest gunstige regime te verkrijgen. Het doel is et nouvelles afin d’obtenir le régime le plus favorable.
om de situatie te verduidelijken, aangezien er op korte L’objectif est de clarifier la situation, car deux changements
tijd twee wijzigingen plaatsvinden: enerzijds worden de interviennent en peu de temps: d’une part, les décimes
opdecimes verhoogd bij wet van 19 december 2025 be- sont augmentés par la loi du 19 décembre 2025 relative à
treffende de verhoging van de bijkomende opdecimes la majoration des décimes additionnels et à l’aggravation
en de verzwaring van de geldboeten in geval van een des amendes en cas d’infraction au Code pénal social
inbreuk op het Sociaal Strafwetboek begaan met een commise avec un facteur aggravant, et d’autre part, le
verzwarende omstandigheid, en anderzijds integreert het nouveau Code pénal intègre les décimes actuels dans
nieuwe Strafwetboek de huidige decimes in het bedrag le montant des amendes pénales.
van de strafrechtelijke geldboeten.
De tekst die aan de Raad van State ter advies werd Le texte soumis au Conseil d’État pour avis a été
voorgelegd, is volledig herwerkt om rekening te houden entièrement remanié afin de tenir compte des obser-
met de opmerkingen die in zijn advies zijn geformuleerd. vations formulées dans son avis.
De wijzigingen die op de wet van 5 maart 1952 worden Les modifications qui sont apportées à la loi
aangebracht, zijn als volgt: du 5 mars 1952 sont les suivantes:
In het eerste lid van de wet van 5 maart 1952 vervangt Dans l’alinéa 1er de la loi du 5 mars 1952, le projet de
het wetsontwerp de woorden “zeventig opdecimes” door loi remplace les mots “septante décimes” par les mots
```

### chamber-doc-56-1373-001-social-penal-code-bill p-12fe0c0cad775cd933962218 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
de woorden “2,5 opdecimes”. Met de inwerkingtreding “2,5 décimes”. Avec l’entrée en vigueur du nouveau
van het nieuwe Strafwetboek (8 april 2026) worden alle Code pénal (8 avril 2026), toutes les amendes pénales
strafrechtelijke geldboeten die worden opgelegd op basis prononcées sur la base du nouveau Code pénal ainsi
van het nieuwe Strafwetboek en bijzondere wetten en que des lois et règlements particuliers sont augmentées
reglementen verhoogd met 2,5 opdecimes, zonder dat de 2,5 décimes, sans que cela ne change le caractère
dit het juridisch karakter van deze straffen wijzigt. juridique de la peine.
Het bedrag van de opdecimes wordt vastgesteld op 2,5, Le montant des décimes additionnels est fixé à 2,5, dès
aangezien het nieuwe Strafwetboek alle strafrechtelijke lors que le nouveau Code pénal augmente l’ensemble
geldboeten verhoogt om de teller van de opdecimes des amendes pénales afin de remettre le compteur des
op nul te zetten ten opzichte van de huidige situatie (de décimes additionnels à zéro par rapport à la situation
geldboeten worden met 8 vermenigvuldigd) en de wet actuelle (les amendes sont multipliées par 8) et que la
van 19 december 2025 betreffende de verhoging van loi du 19 décembre 2025 relative à la majoration des
opdecimes en de verzwaring van de geldboete voor in- décimes additionnels et à l’aggravation des amendes en
breuk op het Sociaal Strafwetboek met een verzwarende cas d’infraction au Code pénal social commise avec un
factor, de opdecimes verhoogt tot 90. De combinatie van facteur aggravant augmente les décimes additionnels
deze twee elementen leidt tot een toepasselijke coëf- à 90. La combinaison de ces deux éléments conduit
ficiënt van 2,5, waardoor de bedragen met 1,25 worden à fixer le coefficient applicable à 2,5, ce qui amène à
vermenigvuldigd ((0,025 + 0,1) × 10). multiplier les montants par 1,25 ((0,025 + 0,1) × 10).
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
14 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cf1ed301404a73ca32a7f939 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Het wetsontwerp wijzigt ook het tweede lid van de Le projet de loi modifie également l’alinéa 2 de la loi
wet van 5 maart 1952. De wijziging heeft tot doel niet du 5 mars 1952. La modification vise à se référer non plus
langer te verwijzen naar de bijzondere wet of naar bij- à la loi spéciale ou à des règlements particuliers mais
zondere reglementen, maar naar de bijzondere wetten aux lois et règlements particuliers. Ce changement est
en reglementen. Deze wijziging wordt voorgesteld in ad- proposé par l’avis 2025/008 du 19 novembre 2025 que
vies 2025/008 van 19 november 2025 dat de Adviesraad le Conseil consultatif a rendu sur le présent projet de
heeft uitgebracht over dit wetsontwerp. De Raad vraagt loi. Le Conseil se demande s’il ne conviendrait pas
zich af of het niet aangewezen is om na te gaan of het d’examiner s’il y a réellement lieu de mentionner les
werkelijk nodig is de term “loi spéciale” te vermelden, termes “loi spéciale”, compte tenu de la définition donnée
gelet op de definitie die aan dit begrip in het Belgische à cette notion en droit belge. De plus, il est opportun
recht wordt gegeven. Bovendien is het wenselijk om de d’utiliser la notion de “lois et règlements particuliers”
term “bijzondere wetten en reglementen” te gebruiken om afin d’assurer l’harmonisation avec le reste de l’article.
de harmonisatie met de rest van het artikel te waarbor- Les termes utilisés correspondent aussi à ceux qui sont
gen. De gebruikte termen stemmen eveneens overeen repris à l’article 77 du nouveau Code pénal qui stipule
met de termen die zijn opgenomen in artikel 77 van het ce qui suit: “À défaut de dispositions contraires dans
nieuwe Strafwetboek, dat als volgt luidt: “Bij gebreke van le livre II ainsi que dans les lois et règlements particu-
andersluidende bepalingen in boek II en in de bijzondere liers, les dispositions du présent livre s’appliquent aux
wetten en verordeningen, worden de bepalingen van dit infractions prévues au livre II ainsi que dans les lois et
boek toegepast op de misdrijven die bij boek II alsook règlements particuliers.”.
bij die bijzondere wetten en verordeningen strafbaar
```

### chamber-doc-56-1373-001-social-penal-code-bill p-8b2b9918da3c6d18f783084c (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 78, § 1, tweede lid, van het nieuwe Strafwetboek nouveau Code pénal s’applique. Or, cet article distingue
van toepassing is. Dit artikel maakt echter een onder- selon que les faits sont antérieurs ou postérieurs à
scheid naargelang de feiten vóór of na de inwerkingtreding l’entrée en vigueur du nouveau Code pénal. L’exposé
van het nieuwe Strafwetboek hebben plaatsgevonden. des motifs indique pourtant que les amendes doivent
De memorie van toelichting geeft nochtans aan dat de être augmentées de nonante décimes additionnels,
geldboeten moeten worden verhoogd met negentig sans modifier l’article 78 précité. Le Conseil d’État
opdecimes, zonder artikel 78 zelf te wijzigen. De Raad recommande d’adapter directement l’article 78, § 1er,
van State beveelt aan artikel 78, § 1, tweede lid, van het alinéa 2, du nouveau Code pénal en prévoyant une
nieuwe Strafwetboek rechtstreeks aan te passen door multiplication par dix.
een vermenigvuldiging met tien te voorzien.
De opmerking van de Raad van State kan als volgt Il peut être répondu à la remarque du Conseil d’État
worden beantwoord: De aanpassing van artikel 78 van comme suit: L’adaptation de l’article 78 du nouveau Code
het nieuwe Strafwetboek is niet opgenomen in het huidige pénal ne figure pas dans le présent projet, dès lors qu’elle
ontwerp, aangezien zij zal worden uitgevoerd via een sera réalisée par voie d’amendement au projet de la loi
amendement op het wetsontwerp tot wijziging van de modifiant la loi du 29 février 2024 introduisant le livre Ier
wet van 29 februari 2024 tot invoering van Boek I van du Code pénal et la loi du 29 février 2024 introduisant
het Strafwetboek en de wet van 29 februari 2024 tot le livre II du Code pénal (Doc. parl., DOC 56 1160/002).
invoering van Boek II van het Strafwetboek (Parl. St.,
DOC 56 1160/002).
Volgens het derde lid in ontwerp blijven de feiten die Selon l’alinéa 3 en projet, les faits antérieurs à l’entrée
```

### chamber-doc-56-1373-001-social-penal-code-bill p-cea0d2f18e3456d586e6a3f6 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
dateren van vóór de inwerkingtreding van het nieuwe en vigueur du nouveau Code pénal restent soumis à
Strafwetboek onderworpen aan het oude Strafwetboek l’ancien Code pénal et aux lois applicables au moment
en aan de wetten die van toepassing waren op het des faits. Pour le Conseil d’État, cette approche n’est pas
moment van de feiten. Voor de Raad van State is deze correcte: “Les règles énoncées au Livre Ier du nouveau
aanpak niet correct: “De regels van Boek I van het nieuw Code pénal s’appliquent aux faits commis à partir de
Strafwetboek zijn van toepassing op feiten gepleegd vanaf l’entrée en vigueur de ce nouveau code, ainsi qu’aux
de inwerkingtreding van dit nieuwe wetboek, alsook voor faits antérieurs à cette entrée en vigueur si le nouveau
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
DOC 56 1373/001 13
feiten die dateren van voor deze inwerkingtreding indien dispositif donne concrètement lieu à une peine moins
het nieuwe systeem in concreto tot een mildere straf leidt. sévère. Ni les mécanismes de conversion du nouveau
De conversiemechanismes uit het nieuw Strafwetboek Code pénal ni les dispositions de la loi du 5 mars 1952 ne
noch de bepalingen in de wet van 5 maart 1952, kunnen peuvent porter atteinte au principe de la non-rétroactivité
afbreuk doen aan het in artikel 2 nieuw Sw. bevestigde de la loi pénale, consacré par l’article 2 du nouveau C.
principe van de niet-retroactiveit van de strafwet, onder pén., sous réserve de l’application rétroactive des lois
voorbehoud van de retroactieve toepassing van de mil- pénales plus clémentes. (point 9)”.
dere strafwetten” (punt 9).
Deze opmerking van de Raad van State kan als Il peut être répondu à cette observation du Conseil
volgt worden beantwoord: De voorgestelde bepalingen d’État de la manière suivante: Les dispositions proposées
combineren zowel de regels inzake de toepassing van combinent à la fois les règles relatives à l’application des
```

### chamber-doc-56-1373-001-social-penal-code-bill p-d408216015168477b40adbda (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
derde lid van artikel 110 van het Sociaal Strafwetboek différentes, un 3° est inséré dans cet article modificatif
echter verschillend zijn, wordt in een bepaling onder 3° au lieu d’insérer les deux modifications dans le 2°.
ingevoegd in dit artikel in plaats van beide wijzigingen
in de bepaling onder 2° op te nemen.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-236dd8ad99820ff0e4142145 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 31 Art. 31
Deze bepaling wijzigt artikel 110/1 van het Sociaal Cette disposition modifie l’article 110/1 du Code pénal
Strafwetboek. Het moreel bestanddeel wordt in dit social. La composante morale est adaptée dans cet
artikel aangepast. Overeenkomstig het opzet van het article. Conformément à l’économie du nouveau Code
nieuwe Strafwetboek moet het algemeen opzet worden pénal, l’intention générale doit être mentionnée dans
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
36 DOC 56 1373/001
vermeld in de beschrijving van de inbreukdoor de huidige la description de l’infraction par le remplacement de la
terminologie (wetens en willens) te vervangen door het terminologie actuelle (sciemment et volontairement) par
woord “opzettelijk”. le mot “délibérément”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4bb460c053f8b886c60e501a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 32 Art. 32
Deze bepaling wijzigt artikel 113 van het Sociaal Cette disposition modifie l’article 113 du Code pénal
Strafwetboek. Het nieuwe Strafwetboek maakt een social. Le nouveau Code pénal met fin à la division
einde aan de driedeling tussen overtreding/wanbedrijf/ tripartite entre contravention/délit/crime. Dès lors, les
misdaad. Daarom worden de verwijzingen naar deze références à ces notions sont remplacées. Pour être en
begrippen vervangen. Om in overeenstemming te zijn concordance avec le nouveau Code pénal, il est proposé
met het nieuwe Strafwetboek, wordt voorgesteld om het de supprimer le mot “délictueuse” dans l’article 113.
woord “misdadig” in artikel 113 te schrappen.
Overeenkomstig advies nr. 78.472/16 van 24 decem- Conformément à l’avis n° 78.472/16 du 24 dé-
ber 2025 (punt 23) van de Raad van State worden de cembre 2025 (point 23) du Conseil d’État, les mots “à
woorden “driemaal” vervangen door de woorden “telkens”. trois reprises” sont remplacés par les mots “chaque fois”.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-1bce43449a6eb63f8a16f497 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 9, eerste lid van het wetsontwerp betreffende de de loi relatif à la numérotation du nouveau Code pénal.
nummering van het nieuwe Strafwetboek.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
46 DOC 56 1373/001
```

### chamber-doc-56-1373-001-social-penal-code-bill p-2234b6e075b7b51a1fe55cc3 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 56 Art. 56
Dit artikel wijzigt artikel 233 van het Sociaal Straf- Cet article modifie l’article 233 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-4e777d6e08874120257c81d8 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 31 van het wetsontwerp werd ontwikkeld, kan à l’article 31 du projet de loi peut être repris ici.
hier worden hernomen.
Naar aanleiding van advies nr. 78.472/16 van 24 de- Suite à l’avis n° 78.472/16 du 24 décembre 2025
cember 2025 (punt 23) van de Raad van State worden de (point 23) du Conseil d’État, les mots “à trois reprises”
woorden “driemaal” geschrapt omdat hun aanwezigheid sont supprimés car leur présence ne se justifie pas.
niet gerechtvaardigd is.
```

### chamber-doc-56-1373-001-social-penal-code-bill p-49bb14ca968181cc21ae7d51 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 57 Art. 57
Dit artikel wijzigt artikel 234 van het Sociaal Straf- Cet article modifie l’article 234 du Code pénal social.
wetboek.
De toelichting over het moreel bestanddeel die in Le commentaire portant sur l’élément moral développé
```

### chamber-doc-56-1373-001-social-penal-code-bill p-b989d40f4018b0580352cce5 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
maken van het ondoorzichtige systeem van opdeciemen.
12. In dezelfde geest valt niet te begrijpen dat de artikelen 19 12. Dans le même ordre d’idées, il est incompréhensible que
en 20 van het voorontwerp voorzien in een actualisering van de les articles 19 et 20 de l’avant-projet prévoient une actualisa-
bedragen van de geldboeten (strafrechtelijk en administratief) tion des montants des amendes (pénales et administratives)
in het Sociaal Strafwetboek, gelijk aan de actualisering in het dans le Code pénal social, équivalente à l’actualisation dans
Strafwetboek (namelijk een vermenigvuldiging met acht) en le Code pénal (à savoir une multiplication par huit) et que les
de stellers tegelijkertijd uitgaan van een bijkomende actua- auteurs se fondent en même temps sur une actualisation
lisering aan de hand van de wet van 5 maart 1952 (namelijk supplémentaire en s’appuyant sur la loi du 5 mars 1952 (à
de verhoging met 2,5 deciemen, zoals opgenomen in artikel 2 savoir une majoration de 2,5 décimes, telle qu’elle est inscrite
van het voorontwerp). à l’article 2 de l’avant-projet).
Het ligt immers voor de hand de bedragen van de sanctie- Il va en effet de soi qu’il faut multiplier par dix (plutôt que
niveaus in de artikelen 101 en 101/1 Soc.Sw. onmiddellijk in par huit), immédiatement dans l’avant-projet, les montants des
het voorontwerp te vermenigvuldigen met tien (in de plaats niveaux de peine fixés aux articles 101 et 101/1 du C. pén.
van met acht), en dit met ingang van de datum van inwer- soc., et ce à partir de la date d’entrée en vigueur du nouveau
kingtreding van het nieuw Strafwetboek (namelijk de datum Code pénal (à savoir la date d’entrée en vigueur de la loi dont
van inwerkingtreding van de thans aan te nemen wet). Dit l’adoption est actuellement envisagée). Cela suppose l’abro-
veronderstelt de opheffing van artikel 102 Soc.Sw. Ook hier gation de l’article 102 du C. pén. soc. Sur ce point également,
staat het aan de toekomstige wetgever om te beslissen of hij il appartiendra au législateur futur de décider s’il procédera à
een actualisering van de geldboeten zal doorvoeren door een une actualisation des amendes en adaptant les articles 101 et
aanpassing van de artikelen 101 en 101/1 Soc.Sw., of door 101/1 du C. pén. soc. ou en recourant à nouveau au système
```

### chamber-doc-56-1373-001-social-penal-code-bill p-137607982e6acc6e6ac2bd77 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
opnieuw gebruik te maken van het ondoorzichtige systeem opaque des décimes additionnels.
van opdeciemen.
HOOFDSTUK 3 - WIJZIGING VAN DE WET VAN 2 JUNI 2010 CHAPITRE 3 - MODIFICATION DE LA LOI DU 2 JUIN 2010
HOUDENDE BEPALINGEN VAN HET SOCIAAL STRAFRECHT COMPORTANT DES DISPOSITIONS DE DROIT PÉNAL
SOCIAL
13. Bij dit hoofdstuk worden geen opmerkingen gemaakt. 13. Ce chapitre n’appelle aucune observation.
HOOFDSTUK 4 - WIJZIGINGEN VAN HET SOCIAAL CHAPITRE 4 - MODIFICATIONS DU CODE PÉNAL SOCIAL
STRAFWETBOEK
Algemene opmerking Observation générale
14. In het nieuw Strafwetboek wordt het begrip “wetens 14. Dans le nouveau Code pénal, la notion de “sciemment
en willens” vervangen door het begrip “opzettelijk” om aan te et volontairement” est remplacée par la notion de “délibéré-
duiden dat voor die misdrijven een algemeen opzet volstaat ment” pour indiquer qu’en ce qui concerne ces infractions,
voor de strafbaarstelling. Eenzelfde werkwijze wordt gevolgd une intention générale suffit pour leur incrimination. Un même
voor onder andere het ontworpen artikel 110/1 Soc.Sw. (arti- procédé est suivi, entre autres, pour l’article 110/1, en projet,
kel 28 van het voorontwerp). du C. pén. soc. (article 28 de l’avant-projet).
Het voorontwerp brengt deze wijziging evenwel niet aan in L’avant-projet n’apporte toutefois pas cette modification
```

### chamber-doc-56-1373-001-social-penal-code-bill p-9fd076c2139ca964584af954 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
artikel 237 Soc.Sw. waar het begrip “wetens en willens” ook à l’article 237 du C. pén. soc. où la notion de “sciemment et
voorkomt. Dit moet worden verholpen. volontairement” apparaît également. Il y a lieu d’y remédier.
K A M E R • 3 e Z I T T I N G VA N D E 5 6 e Z I T T I N G S P E R I O D E 2025 2026 CHAMBRE 3 e S E S S I O N D E L A 5 6 e L É G I S L AT U R E
80 DOC 56 1373/001
```

### social-penal-code-2010 p-3f91a00b79a77682a359f6b3 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
, loon- en tewerkstellingsvoorwaarden, wordt er rekening gehouden met dit gebrek aan informatie bij het bepalen
van de sanctie overeenkomstig het eerste en derde lid van dit artikel.]1
Pagina 62 van 130 Copyright Belgisch S taatsblad 10-09-2026
----------
(1)<W 2020-06-12/05, art. 18, 046; Inwerkingtreding : 30-07-2020>
(2)<W 2026-03-16/16, art. 1, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-e883483edb6eb643587bd161 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 110/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de rechter in overweging moet nemen bij de keuze
van de sanctie onder de sancties van niveau 4 en bij de keuze van de bijzondere strafsancties.]1
[2 Als een strafrechtelijke geldboete opgelegd wordt, mag het bedrag ervan niet lager zijn dan de helft van het
maximumbedrag van de strafrechtelijke geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 52, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 3, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 31, 073; Inwerkingtreding : 01-09-2026>
HOOFDSTUK 4. - De op de administratieve geldboeten toepasselijke regels
```

### social-penal-code-2010 p-ccdc2aa03a0518de161c4b2a (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 111.Herhaling
[1 In geval van herhaling binnen de drie jaar die volgen op een administratieve of gerechtelijke beslissing tot
schuldigverklaring, op een administratieve beslissing tot oplegging van een administratieve geldboete van niveau
1, 2, 3 of 4 of op een gerechtelijke beslissing tot veroordeling tot een sanctie van niveau 1, 2, 3 of 4, kan het
bedrag van de administratieve geldboete op het dubbele van het maximum worden gebracht.
Deze termijn van drie jaar gaat in op de dag waarop de administratieve beslissing niet meer vatbaar is voor
beroep of op de dag waarop de gerechtelijke beslissing in kracht van gewijsde is gegaan.
De termijn wordt van de zoveelste tot de dag vóór de zoveelste berekend, vanaf de dag na de handeling of
gebeurtenis die er aanleiding toe geeft.
Deze regels zijn ook van toepassing in geval van herhaling binnen de voormelde termijn van drie jaar die volgt
op een administratieve beslissing tot schuldigverklaring of tot het opleggen van een administratieve geldboete
van een overheid die afhangt van de gefedereerde entiteiten, voor inbreuken van sociaal strafrecht, of op
gerechtelijke beslissingen tot veroordeling of tot schuldigverklaring met betrekking tot deze inbreuken.]1
----------
(1)<W 2024-05-15/19, art. 53, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-d5a23f2f5a12f32e12046dec (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
----------
(1)<W 2020-06-12/05, art. 19, 046; Inwerkingtreding : 30-07-2020>
```

### social-penal-code-2010 p-90ffbba0fe38bf8907e94c54 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 115/1. [1 Verzwarende factor
Wanneer de inbreuk bestraft wordt met een sanctie van niveau 4, maakt de omstandigheid dat hij [3
opzettelijk]3 gepleegd werd, een verzwarende factor uit die de bevoegde administratie in overweging moet
nemen bij de keuze van het bedrag van de administratieve geldboete van de sanctie van niveau 4.]1
[2 Het bedrag van de opgelegde administratieve geldboete mag niet lager zijn dan de helft van het
maximumbedrag van de administratieve geldboete voorzien in de sanctie van niveau 4 in artikel 101 van dit
Wetboek.
De voorgaande leden zijn niet van toepassing op inbreuken waarbij het feit dat deze wetens en willens gepleegd
werden reeds als verzwarend bestanddeel in aanmerking werd genomen om het toepasselijke sanctieniveau te
verhogen van een lager sanctieniveau naar de sanctie van niveau 4.]2
----------
(1)<Ingevoegd bij W 2024-05-15/19, art. 56, 068; Inwerkingtreding : 01-07-2024>
(2)<W 2025-12-19/18, art. 4, 071; Inwerkingtreding : 01-02-2026>
(3)<W 2026-03-16/16, art. 33, 073; Inwerkingtreding : 01-09-2026>
```

### social-penal-code-2010 p-ea0f0eb783e909530305d0ec (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 116. Uitstel
```

### social-penal-code-2010 p-adddcd9d69ae5f908379cd55 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 101/2. [1 De vervangende straffen bij niet-uitvoering van de probatiestraffen en werkstraffen
Wanneer de rechter een probatiestraf of een werkstraf van niveau 2 of 3 uitspreekt, legt hij een geldboete van
minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten
hoogste zes maanden op.
Wanneer hij een probatiestraf of een werkstraf van niveau 4 uitspreekt, legt de rechter een geldboete van
minstens 200 euro en ten hoogste 20.000 euro, of een gevangenisstraf van minstens één maand en ten
hoogste één jaar op.
Deze vervangende straffen kunnen worden toegepast in geval van de niet-uitvoering van de probatiestraf of
van de werkstraf.]1
----------
(1)<Ingevoegd bij W 2026-03-16/16, art. 23, 073; Inwerkingtreding : 01-09-2026>
```

### subcontracting-act-2024-05-15 p-34adafa647783ac63b78aaa4 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 137. In artikel 3 van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht worden de volgende wijzigingen aangebracht:
1° in het eerste lid worden de woorden "of de beslissing tot schuldigverklaring" ingevoegd tussen het woord "Strafwetboek" en het woord "betwist";
2° tussen het eerste en het tweede lid wordt een lid ingevoegd, luidende:
"Wanneer de overtreder in België noch een woonplaats, noch een verblijfplaats, noch een gekozen woonplaats heeft, wordt de hem verleende termijn verlengd als volgt:
1° vijftien dagen, wanneer hij in een aangrenzend land of in het Verenigd Koninkrijk verblijft;
2° dertig dagen, wanneer hij in een ander land van Europa verblijft;
3° tachtig dagen, wanneer hij in een ander werelddeel verblijft.".
HOOFDSTUK 9. - Inwerkingtreding
```

### subcontracting-act-2024-05-15 p-1ae8874e7bd71226e0701f79 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 138. Artikel 101/1, ingevoegd bij artikel 46 van deze wet, treedt in werking op de dag van de inwerkingtreding van de wet tot invoering van boek 1 van het Strafwetboek.
HOOFDSTUK 10. - Bevordering van de inzetbaarheid van de ontslagen werknemer bedoeld in artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten
```

### subcontracting-act-2024-05-15 p-cb1643e119db2f18ea0fb3c0 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Art. 139. Artikel 39ter van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt vervangen als volgt:
"Art. 39ter. § 1. Wanneer een werknemer bij ontslag gegeven door de werkgever recht heeft op een opzeggingstermijn die, berekend overeenkomstig de bepalingen van deze wet, theoretisch minstens 30 weken bedraagt op het ogenblik van het door de werkgever gegeven ontslag, heeft hij recht op een eenmalig forfaitair budget van 1.800 euro met het oog op het volgen en bekostigen van inzetbaarheidsbevorderende maatregelen.
Onder inzetbaarheidsbevorderende maatregelen verstaat men elke maatregel, inzonderheid de opleiding en de begeleiding waaraan de werknemer deelneemt, die wordt verstrekt door een professionele dienstverlener en die bedoeld is om de werknemer in staat te stellen zelf binnen een zo kort mogelijke termijn een betrekking bij een nieuwe werkgever te vinden of een beroepsbezigheid als zelfstandige te ontplooien. Tot die maatregelen behoren met name doch niet uitsluitend: bijkomend outplacement bovenop het outplacement waarop de werknemer reeds recht heeft op grond van de bepalingen van de wet van 5 september 2001 tot verbetering van de werkgelegenheidsgraad van de werknemers, een door de bevoegde overheden erkende opleiding of omscholing, loopbaancoaching of -begeleiding.
De Koning kan bij een besluit, vastgesteld na overleg in de Ministerraad, het bedrag van het in het eerste lid bedoelde budget verhogen of verlagen.
§ 2. Het in dit artikel bedoelde budget wordt gefinancierd door middel van de werkgeversbijdragen die verschuldigd zijn op het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, of op de met dat gedeelte overeenstemmende opzeggingsvergoeding. De Rijksdienst voor Sociale Zekerheid houdt deze werkgeversbijdragen in en stort deze door naar de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 38, § 3vicies bis van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers.
In geval een opzeggingstermijn wordt toegepast, worden de werkgeversbijdragen die overeenstemmen met het theoretische gedeelte van de opzeggingstermijn dat meer bedraagt dan twee derden van de opzeggingstermijn, met een minimum evenwel van 26 weken, vanaf het begin van de lopende opzeggingstermijn ingehouden op het loon.
§ 3. De werknemer die het budget wil opnemen waarop hij overeenkomstig dit artikel recht heeft, dient daartoe een aanvraag in bij de Rijksdienst voor Arbeidsvoorziening overeenkomstig de door de Koning vastgestelde modaliteiten.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingstermijn heeft hij vanaf het begin van de opzeggingstermijn het recht om, met behoud van loon, van het werk afwezig te zijn om de inzetbaarheidsverhogende maatregelen te volgen waarop hij overeenkomstig dit artikel recht heeft.
In afwijking van het tweede lid, heeft de werknemer die in toepassing van artikel 37/13 een transitietraject volgt, tijdens de duurtijd van dit transitietraject niet het recht om met behoud van loon van het werk afwezig te zijn om inzetbaarheidsbevorderende maatregelen te volgen.
Wanneer de werknemer is ontslagen met toepassing van een opzeggingsvergoeding, dient hij zich beschikbaar te houden om de inzetbaarheidsbevorderende maatregelen te volgen die hem worden voorgesteld. Deze verplichting voor de werknemer vervalt van zodra de werknemer een nieuwe arbeidsrelatie aangaat of een zelfstandige beroepsbezigheid ontplooit.
§ 4. De bepalingen van dit artikel zijn niet van toepassing op de werknemers die worden ontslagen in het kader van een herstructurering, bedoeld bij artikel 31 van de wet van 23 december 2005 betreffende het generatiepact.
§ 5. De bepalingen van dit artikel maken het voorwerp uit van een evaluatie door de Nationale Arbeidsraad en door het Beheerscomité van de Rijksdienst voor Arbeidsvoorziening binnen een termijn van twee jaar te rekenen vanaf de inwerkingtreding ervan.".
```

### subcontracting-act-2024-05-15 p-70b20d3fbbe2e189be1bd630 (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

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
Dossiernummer : 2024051519
Naar boven
Naar boven
```

### subcontracting-act-2024-05-15 p-1c1034a374b5e7dd7bf7ee48 (cited by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Titel
2024202958
15 MEI 2024. - Wet houdende wijziging van het sociaal strafrecht en diverse arbeidsrechtelijke bepalingen
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 21 juni 2024
Nummer: 2024202958
bladzijde: 77739
Dossiernummer: 2024-05-15/19
Inwerkingtreding : 1 juli 2024
Erratum :Publicatie van 19 juli 2024, nummer 2024007195, bladzijde 86567, Erratum. beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
2002012847 1981001359 2007002098 2007002099 1967070305 2010009590 1965041207 1981001048 1987012597 1944122850 1978070303 1969062710 2015205102 2010A09589
2 uitvoeringbesluiten
```

### subcontracting-act-2024-05-15 p-c4b939e401c34ba675154bfe (context by lk-7cf34716-000a-41f7-89d3-638e066372a6)

```text
Inhoudstafel
HOOFDSTUK 1. - Algemene bepaling
```

### unemployment-royal-decree-1991 p-3c0b92def43f006596ace872 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door de Ministers van Tewerkstelling en Arbeid en van Landbouw.
De activiteiten bedoeld in het eerste lid 1, 3° en 4° kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits.) <KB 1997-07-16/36, art. 1, 062; Inwerkingtreding : 01-09-1997>
§ 4.[3 De activiteiten verricht in het kader van het plaatselijk werkgelegenheidsagentschap mogen in hoofde van de PWA-werknemer 630 activiteitsuren per kalenderjaar en 70 activiteitsuren per kalendermaand niet overschrijden.
In afwijking van het vorige lid mag de PWA-werknemer per kalendermaand evenwel slechts ten hoogste 45 activiteitsuren verrichten die betrekking hebben op de activiteiten ten behoeve van natuurlijke personen, bedoeld in § 3, eerste lid, 1°, a) en/of c) en/of ten behoeve van de lokale overheden, bedoeld in § 3, eerste lid, 3°, en/of ten behoeve van verenigingen zonder winstoogmerk, andere dan onderwijsinstellingen, en andere niet-commerciële verenigingen bedoeld in § 3, eerste lid, 4°.
In afwijking van het eerste lid mag de PWA-werknemer die seizoens- en gelegenheidsgebonden activiteiten verricht in de land- en tuinbouwsector, bedoeld in § 3, eerste lid, 5°, ten hoogste 150 activiteitsuren per kalendermaand verrichten, waarvan ten hoogste 70 activiteitsuren die geen seizoens- en gelegenheidsgebonden activiteiten in de land- en tuinbouwsector zijn, waarvan ten hoogste 45 activiteitsuren die betrekking hebben op de activiteiten bedoeld in het vorige lid.
De Minister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien op de grenzen bedoeld in de vorige leden.]3
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>
Art. 79bis_WAALS_GEWEST.
<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 ) § 1. (Het plaatselijk werkgelegenheidsagentschap bepaalt het bedrag van het inschrijvingsrecht jaarlijks of per type activiteit te betalen door de kandidaat-gebruiker bedoeld in artikel 79, zonder dat dit (7,45 EUR) per kalenderjaar, per kandidaat-gebruiker mag overschrijden. Het agentschap mag evenwel beslissen geen inschrijvingsrecht te eisen. Het mag bij het bepalen van het verschuldigde bedrag onder meer onderscheid maken naargelang de kandidaat-gebruiker een natuurlijk persoon of een rechtspersoon is.) <KB 1999-06-13/49, art. 1, A), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002>
§ 2. (Het plaatselijk werkgelegenheidsagentschap bepaalt, binnen de in het derde lid vastgestelde grenzen, het bedrag van de aanschafprijs die de gebruiker verschuldigd is.
Het bedrag van de aanschafprijs kan variëren per soort activiteit en volgens het loonniveau in de streek. Een onderscheid kan bovendien gemaakt worden naargelang de gebruiker een natuurlijke persoon of een rechtpersoon is. Er kan eveneens een voorkeurtarief voor bepaalde categorieën van gebruikers voorzien worden.
De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR) en dient een veelvoud van (0,25 EUR) te zijn. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité.) <KB 1999-06-13/49, art. 1, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
```

### unemployment-royal-decree-1991 p-091f2ff427eb51c8ffb3598b (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) hulp voor de bewaking of de begeleiding van zieken of kinderen;
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
2° ten behoeve van de lokale overheden, de activiteiten van " stadswacht " volgens de bepaling van artikel 79ter;
3° ten behoeve van de lokale overheden, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door de Ministers van Tewerkstelling en Arbeid en van Landbouw.
[7 6° ten behoeve van de personen bedoeld in 1° tot 4°, de activiteiten die een structuur, actief op het grondgebied van het betrokken PWA en geselecteerd in het kader van de door FOREm gelanceerde oproep tot het indienen van projecten in het kader van het proefproject "Territoire zéro chômeur de longue durée", voornemens is uit te voeren in het kader van het proefproject.]7
De activiteiten bedoeld [6 in het eerste lid 3°, 4° en 6°]6 kunnen uitgeoefend worden wanneer het plaatselijk werkgelegenheidsagentschap niet heeft vastgesteld dat ze in de betreffende gemeente worden aangetroffen in de reguliere arbeidscircuits.) <KB 1997-07-16/36, art. 1, 062; Inwerkingtreding : 01-09-1997>
```

### unemployment-royal-decree-1991 p-89d8ac88c232e05d48a5d32e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 4.[3 De activiteiten verricht in het kader van het plaatselijk werkgelegenheidsagentschap mogen in hoofde van de PWA-werknemer 630 activiteitsuren per kalenderjaar [8 ...]8 niet overschrijden.
[8 ...]8
De Minister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien op de grenzen bedoeld [8 in het vorige lid]8.]3
----------
(1)<KB 2009-02-13/31, art. 1, 180; Inwerkingtreding : 01-07-2009>
(2)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-07-2009>
(3)<KB 2010-02-21/05, art. 1, 189; Inwerkingtreding : 01-03-2010>
(4)<KB 2012-07-23/01, art. 11, 206; Inwerkingtreding : 01-11-2012>
(5)<DWG 2021-12-22/21, art. 244, 304; Inwerkingtreding : 01-01-2022>
(6)<DWG 2022-12-21/67, art. 237, 314; Inwerkingtreding : 01-01-2023>
(7)<DWG 2023-12-13/13, art. 214, 325; Inwerkingtreding : 01-01-2024>
(8)<BWG 2026-01-22/04, art. 2, 331; Inwerkingtreding : 01-01-2026>
Art. 79bis_VLAAMS_GEWEST.
<Opgeheven bij DVR 2017-07-07/30, art. 58, 273; Inwerkingtreding : 01-01-2018>
Art. 79bis_DUITSTALIGE_GEMEENSCHAP.
<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 )
§ 1. [6 ...]6
§ 2. [6 ...]6
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
```

### unemployment-royal-decree-1991 p-95b2a045c1ace91ab0ac2159 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<DVR 2016-12-09/06, art. 25, 260; Inwerkingtreding : 18-01-2017>
(5)<DVR 2017-07-07/30, art. 57, 273; Inwerkingtreding : 01-01-2018>
```

### unemployment-royal-decree-1991 p-e6700de650fb39b7273ac7e5 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 79bis.<ingevoegd bij KB 1997-01-27/32, art. 1, Inwerkingtreding : 1994-06-01> (NOTA : een eerste vorm van onderhavig artikel 79bis, die bij KB 1994-05-10/31, art. 1, ingevoegd was, werd door de Raad van State vernietigd; zie preambule van KB 1997-01-27/32 ) § 1. (Het plaatselijk werkgelegenheidsagentschap bepaalt het bedrag van het inschrijvingsrecht jaarlijks of per type activiteit te betalen door de kandidaat-gebruiker bedoeld in artikel 79, zonder dat dit (7,45 EUR) per kalenderjaar, per kandidaat-gebruiker mag overschrijden. Het agentschap mag evenwel beslissen geen inschrijvingsrecht te eisen. Het mag bij het bepalen van het verschuldigde bedrag onder meer onderscheid maken naargelang de kandidaat-gebruiker een natuurlijk persoon of een rechtspersoon is.) <KB 1999-06-13/49, art. 1, A), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002>
§ 2. (Het plaatselijk werkgelegenheidsagentschap bepaalt, binnen de in het derde lid vastgestelde grenzen, het bedrag van de aanschafprijs die de gebruiker verschuldigd is.
Het bedrag van de aanschafprijs kan variëren per soort activiteit en volgens het loonniveau in de streek. Een onderscheid kan bovendien gemaakt worden naargelang de gebruiker een natuurlijke persoon of een rechtpersoon is. Er kan eveneens een voorkeurtarief voor bepaalde categorieën van gebruikers voorzien worden.
De aanschafprijs bedraagt minstens (5,95 EUR) en ten hoogste (7,45 EUR) en dient een veelvoud van (0,25 EUR) te zijn. <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
Voor activiteiten ten behoeve van de land- en tuinbouwsector bedraagt de aanschafprijs een bedrag dat niet lager mag zijn dan (5,95 EUR) en niet hoger dan (6,20 EUR). In afwijking van het eerste lid kan dit bedrag vastgesteld worden door de Minister van Tewerkstelling en Arbeid, na advies van het bevoegd Paritair Comité.) <KB 1999-06-13/49, art. 1, B), 086; Inwerkingtreding : 01-01-2000> <KB 2001-07-13/58, art. 8, 100; Inwerkingtreding : 01-01-2002> <KB 2008-12-23/31, art. 1, 176; Inwerkingtreding : 01-01-2009 ; zie ook art. 3>
(§ 3. De volgende activiteiten mogen in toepassing van artikel 79 worden verricht :
1° ten behoeve van natuurlijke personen
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) hulp voor de bewaking of de begeleiding van zieken of kinderen;
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
2° ten behoeve van de lokale overheden, de activiteiten van " stadswacht " volgens de bepaling van artikel 79ter;
3° ten behoeve van de lokale overheden, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
```

### unemployment-royal-decree-1991 p-a647ea1a1e91a46448a73b9c (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
De in deze paragraaf voorziene beslissingen worden genomen door een College van directeurs of hun plaatsvervangers, samengesteld uit drie leden die aangewezen worden door de Rijksdienst onder zijn ambtenaren die titularis zijn van de graad van directeur van het werkloosheidsbureau of titularis zijn van een graad van minstens rang 13, en worden met een aangetekend schrijven aan het agentschap ter kennis gebracht.
Het agentschap kan binnen een termijn van 30 kalenderdagen volgend op de ontvangst van de beslissing bij het beheerscomité beroep aantekenen. De termijn van 30 kalenderdagen is een vervaltermijn. Het beheerscomité beslist binnen een termijn van (zestig kalenderdagen) te rekenen vanaf de ontvangst van het beroepschrift.) <KB 2002-06-05/32, art. 1, 114; Inwerkingtreding : 28-06-2002, maar zie ook artikel 2 van KB 2002-06-05/32> <KB 2007-01-10/31, art. 2, 3°, 159; Inwerkingtreding : 22-01-2007; zie ook art. 3>
(§ 13. De Minister kan, op voorstel van het beheerscomité, de bedragen vermeld in § 8, eerste en derde lid, § 9, eerste lid en § 10, vierde lid, 3° elk jaar met ingang van 1 maart aanpassen, rekening houdende met de evolutie van het netto-inkomen uit laagbetaalde arbeid als loontrekkende tijdens het voorgaande kalenderjaar.
De PWA-werknemer is gerechtigd op het bedrag dat in toepassing van het vorig lid geldt op het tijdstip van de uitbetaling van de PWA-cheque door de uitbetalingsinstelling of dat geldt voor de maand waarvoor de verzekeringmaatschappij de toeslag bedoeld in § 10, vierde lid, 3°, betaalt.) <KB 2003-02-28/33, art. 1, 123; Inwerkingtreding : 01-03-2003>
----------
(1)<KB 2010-08-26/03, art. 1, 194; Inwerkingtreding : 01-09-2010; zie ook art. 2>
(2)<KB 2011-12-28/29, art. 10, 203; Inwerkingtreding : 01-01-2012>
(3)<KB 2012-07-23/01, art. 10, 206; Inwerkingtreding : 01-11-2012>
(4)<BESL 2026-02-21/01, art. 1, 330; Inwerkingtreding : 01-03-2026>
(5)<BESL 2026-10-01/03, art. 1, 335; Inwerkingtreding : 01-09-2026>
Art. 79_DUITSTALIGE_GEMEENSCHAP.
<KB 1996-11-28/36, art. 1, 055; Inwerkingtreding : 01-06-1994> § 1. [4 ...]4
§ 2. [4 Op een gebruikersformulier dat ter beschikking wordt gesteld door het plaatselijk werkgelegenheidsagentschap bedoeld in artikel 8, § 1, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, omschrijft de kandidaat-gebruiker de door de PWA-werknemer te verrichten activiteit die men niet aantreft in de reguliere arbeidscircuits en die in het Duitse taalgebied verricht wordt.
De kandidaat-gebruiker biedt het ingevulde gebruikersformulier ter validering aan bij het plaatselijk werkgelegenheidsagentschap bedoeld in het eerste lid [9 ...]9.
Het plaatselijk werkgelegenheidsagentschap valideert het gebruikersformulier [9 ...]9 indien de aangegeven activiteit overeenkomstig 79bis, § 3, verricht mag worden en bezorgt één exemplaar aan de gebruiker. Het plaatselijk werkgelegenheidsagentschap behoudt het tweede exemplaar. [9 ...]9
[9 De gebruiker die over een gevalideerd gebruikersformulier beschikt, krijgt toegang tot een persoonlijke zone van een elektronisch portaal dat ter beschikking wordt gesteld door de Dienst voor arbeidsbemiddeling.]9
De kandidaat-gebruiker mag de activiteit slechts laten verrichten indien hij in het bezit is van een gevalideerd gebruikersformulier.
De [6 Gemeenschapsminister]6 bepaalt de inhoud en het model van het gebruikersformulier.]4
§ 3. [9 De gebruiker die over een gevalideerd gebruikersformulier beschikt, kan PWA-cheques kopen als hij:
1° die PWA-cheques bestelt via zijn persoonlijke zone op het elektronische portaal. Hij maakt aan het plaatselijk werkgelegenheidsagentschap een bedrag over dat overeenstemt met het gewenste aantal PWA-cheques vermenigvuldigd met de aanschafprijs van een PWA-cheque;
```

### unemployment-royal-decree-1991 p-d13d23dfb8956ebdd57e2157 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
2° zich de PWA-cheques ter plaatse aanschaft bij het plaatselijk werkgelegenheidsagentschap.
De aanschafprijs van een PWA-cheque bedraagt 7,00 euro. Na advies van het beheerscomité van de Dienst voor arbeidsbemiddeling kan de Gemeenschapsminister dat bedrag aanpassen.
Met een PWA-cheque wordt één activiteitsuur betaald overeenkomstig § § 5 tot 6.
Een PWA-cheque staat op naam van de gebruiker die hem heeft gekocht en kan niet aan andere gebruikers worden overgedragen.]9
(§ 4. [9 Onverminderd de voorwaarden bepaald in de wet van 14 juli 1994 betreffende de verplichte verzekering voor geneeskundige verzorging en uitkeringen en de uitvoeringsbesluiten ervan, worden de volgende personen beschouwd als werkzoekenden die activiteiten kunnen uitoefenen in het kader van het plaatselijk werkgelegenheidsagentschap overeenkomstig artikel 8, § 3, van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, voor zover zij hun hoofdverblijfplaats in België hebben, niet langer onderworpen zijn aan de deeltijdse leerplicht en de wettelijke pensioenleeftijd niet hebben bereikt:
1° de werkzoekende die de leeftijd van 45 jaar nog niet heeft bereikt en al minstens één jaar als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling is ingeschreven;
2° de werkzoekende die de leeftijd van 45 jaar heeft bereikt en al minstens zes maanden als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling is ingeschreven.
In afwijking van het eerste lid kunnen werkzoekenden vanaf de eerste dag dat ze als niet-werkende werkzoekende bij de Dienst voor arbeidsbemiddeling zijn ingeschreven, activiteiten verrichten in het kader van het plaatselijk werkgelegenheidsagentschap, voor zover zij niet direct aan het werk kunnen op de primaire arbeidsmarkt en PWA-activiteiten zinvol kunnen zijn voor hun integratie op de arbeidsmarkt. Die werkzoekenden hebben een grote achterstand op de arbeidsmarkt door sociale of gezondheidsgerelateerde problemen of door een gebrek aan kwalificaties of taalkennis. In geval van sociale of gezondheidsgerelateerde problemen zijn ze bovendien niet in staat minstens halftijds te werken.
In afwijking van het eerste en het tweede lid mogen werklozen die als deeltijdse werknemers tewerkgesteld zijn en werklozen die het stelsel van werkloosheid met bedrijfstoeslag genieten of een aanvullende vergoeding voor ontslagen oudere grensarbeiders ontvangen, geen activiteit verrichten overeenkomstig dit artikel.
De Gemeenschapsminister kan, in noodsituaties en omwille van het algemeen belang, afwijkingen voorzien van de voorwaarden inzake de duur van de inschrijving bij de Dienst voor arbeidsbemiddeling als niet-werkende werkzoekende.
De periodes bepaald in artikel 3, 1°, 2°, 3°, 6° en 9°, van het besluit van 28 september 2018 tot uitvoering van het decreet van 28 mei 2018 betreffende de AktiF- en AktiF PLUS-maatregel ter bevordering van de werkgelegenheid, worden gelijkgesteld met de in het eerste, tweede en vijfde lid vermelde duur van de inschrijving bij de Dienst voor arbeidsbemiddeling als niet-werkende werkzoekende.
Het plaatselijk werkgelegenheidsagentschap bezorgt de PWA-arbeidsovereenkomst vermeld in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst, vóór de aanvang van de prestaties, aan de werkzoekende die prestaties verricht in het kader van een plaatselijk werkgelegenheidsagentschap.
Het plaatselijk werkgelegenheidsagentschap bezorgt aan de PWA-werknemer maandelijks een prestatieformulier waaruit blijkt dat de PWA-werknemer aan de vereisten voldoet om activiteiten te verrichten met toepassing van dit artikel. Die activiteiten mogen alleen verricht worden door PWA-werknemers die in het bezit zijn van een geldig prestatieformulier. Een PWA-werknemer kan voor verschillende gebruikers werken.
Voor elk aangevangen activiteitsuur noteert de PWA-werknemer, vóór de aanvang van de prestaties, de datum, het uur en de naam of benaming van de gebruiker op zijn prestatieformulier.]9
(§ 4bis. [4 ...]4
§ 5. [9 Op het einde van elke maand vullen de gebruiker en de PWA-werknemer samen een attest in waaruit blijkt hoeveel aangevangen activiteitsuren de PWA-werknemer bij de gebruiker heeft verricht. Dat prestatieattest wordt opgemaakt in twee exemplaren en wordt ondertekend door beide partijen.
De gebruiker bewaart zijn exemplaar gedurende één jaar.
De PWA-werknemer dient zijn prestatieattesten samen met zijn prestatieformulier maandelijks in bij de Dienst voor arbeidsbemiddeling.
De Dienst voor arbeidsbemiddeling verklaart de door de PWA-werknemer ingediende activiteitsuren ongeldig, als betrokkene niet voldoet aan de voorwaarden vermeld in paragraaf 4 of als het aantal activiteitsuren hoger is dan de grenzen vermeld in artikel 79bis, § 4.
De Dienst voor arbeidsbemiddeling betaalt aan de PWA-werknemer maandelijks een bedrag van 6,00 euro per niet ongeldig verklaard activiteitsuur dat betrokkene heeft ingediend.]9
```

### unemployment-royal-decree-1991 p-cd5f4f8f8fbce15c7439fc8c (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
§ 6. [9 De gebruiker heeft een PWA-tegoed dat gelijk is aan de som van de overeenkomstig § 3 aangekochte PWA-cheques, verminderd met de som van de overeenkomstig § 5 ingediende activiteitsuren die PWA-werknemers bij de gebruiker hebben verricht. De Dienst voor arbeidsbemiddeling trekt deze activiteitsuren maandelijks af van het PWA-tegoed van de gebruiker, waarbij de activiteitsuren eerst in mindering worden gebracht van de PWA-cheques die het langst geleden zijn aangekocht.
De gebruiker mag alleen activiteiten laten verrichten, als hij een positief saldo op zijn PWA-tegoed heeft. Als in een maand de door PWA-werknemers overeenkomstig § 5 ingediende, bij de gebruiker verrichte activiteitsuren het PWA-tegoed overschrijden, vordert de Dienst voor arbeidsbemiddeling het verschil, vermenigvuldigd met de in § 3, tweede lid, bepaalde aanschafprijs, terug van de gebruiker.
De gebruiker kan zijn resterende PWA-tegoed te allen tijde op verzoek en zonder opgave van redenen door de Dienst voor arbeidsbemiddeling laten terugbetalen. Het terug te betalen bedrag wordt berekend door het in het eerste lid omschreven PWA-tegoed te vermenigvuldigen met de betaalde aanschafprijs van de overeenkomstig § 3 aangekochte PWA-cheques.
In afwijking van het derde lid wordt het bedrag dat de Dienst voor arbeidsbemiddeling aan de gebruiker terugbetaalt voor de PWA-cheques die aanleiding geven tot een fiscaal attest en waarvoor de terugbetaling na het kalenderjaar van de aankoop wordt gevraagd, berekend door de aanschafprijs te vermenigvuldigen met het verschil tussen 100% en het percentage bepaald in artikel 145/21, tweede lid, van het Wetboek van de Inkomstenbelastingen 1992. Het verschil tussen de aanschafprijs en het bedrag dat de Dienst voor arbeidsbemiddeling aan de gebruiker terugbetaalt, wordt in dit geval aan het Waals Gewest betaald.]9
§ 7. [4 De Dienst voor arbeidsbemiddeling verklaart het gebruikersformulier van de gebruiker ongeldig als de gebruiker :
1° een activiteit laat verrichten die niet beantwoordt aan de activiteit vermeld op zijn overeenkomstig § 2 gevalideerd gebruikersformulier;
2° zijn verplichtingen niet nakomt die vastgelegd zijn in de wet van 7 april 1999 betreffende de PWA-arbeidsovereenkomst;
3° [9 het in paragraaf 5 vermelde maandelijkse prestatieattest niet binnen de gestelde termijn invult en ondertekent;]9
4° de in § 9, tweede lid, bedoelde tegemoetkoming in de verplaatsingskosten van de PWA-werknemer niet binnen de gestelde termijn uitbetaalt;
5° de tegemoetkoming in de verplaatsingskosten van de PWA-werknemer, vermeld in artikel 5 [9 ...]9 van het koninklijk besluit van 17 december 1999 betreffende de PWA-werknemers van wie het loon betaald wordt door de openbare centra voor maatschappelijk welzijn, niet binnen de gestelde termijn uitbetaalt;
[9 6° een negatief saldo op zijn PWA-tegoed heeft en geen gevolg geeft aan de in § 6, tweede lid, vermelde terugvordering door de Dienst voor arbeidsbemiddeling binnen een maand nadat hij daarvan schriftelijk in kennis is gesteld door de Dienst voor arbeidsbemiddeling.]9
In de gevallen vermeld in het eerste lid kan de gebruiker gedurende een periode van twaalf maanden geen activiteiten laten verrichten met toepassing van dit artikel. Tijdens die periode kan de gebruiker geen PWA-cheques aankopen en kan het plaatselijk werkgelegenheidsagentschap geen gebruikersformulier valideren dat door die gebruiker ingediend wordt.
De Dienst voor arbeidsbemiddeling bezorgt die beslissing binnen een termijn van dertig kalenderdagen aan de betrokken gebruikers.
Binnen een termijn van dertig kalenderdagen die ingaat vanaf de kennisneming van de beslissing, kan de betrokken gebruiker bij de Gemeenschapsminister beroep instellen tegen de beslissing van de Dienst voor arbeidsbemiddeling.
De Gemeenschapsminister neemt een beslissing en brengt die beslissing binnen twee maanden na ontvangst van het beroep ter kennis van de indiener van het beroep en van de Dienst voor arbeidsbemiddeling.
Indien de Gemeenschapsminister geen beslissing neemt binnen de termijn vermeld in het vijfde lid worden de straffen bepaald in het eerste en het tweede lid toegepast.
De activiteiten worden, wat de werkloze betreft, niet beschouwd als verricht in het kader van een plaatselijk werkgelegenheidsagentschap indien de werkloze te kwader trouw heeft gehandeld, inzonderheid als hij niet toegelaten activiteiten uitoefent.]4
§ 8. [9 De Dienst voor arbeidsbemiddeling bezorgt de gebruiker die een natuurlijke persoon is, elk jaar vóór 1 april een fiscaal attest waarin de bedragen worden vermeld die de gebruiker in het voorgaande kalenderjaar heeft gebruikt voor de aankoop van PWA-cheques overeenkomstig § 3.
[10 Van die bedragen worden de bedragen afgetrokken die de Dienst voor arbeidsbemiddeling aan de gebruikers heeft terugbetaald en die betrekking hebben op de PWA-cheques die in het vorige kalenderjaar overeenkomstig paragraaf 3 zijn aangekocht en waarvoor de terugbetaling overeenkomstig § 6, derde lid, ook in het vorige kalenderjaar heeft plaatsgevonden]10.
De Dienst voor arbeidsbemiddeling geeft de gegevens vermeld in de fiscale attesten elk jaar vóór 1 maart door aan de Federale Overheidsdienst Financiën.]9
```

### unemployment-royal-decree-1991 p-0cec444a09157796a2c4b234 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
a) [1 thuishulp met huishoudelijk karakter.
Deze activiteit mag slechts uitgeoefend worden indien de volgende voorwaarden gelijktijdig vervuld zijn :
- de werkloze was op 1 maart 2004 verbonden met een PWA- arbeidsovereenkomst;
- de werkloze heeft de activiteit thuishulp met huishoudelijk karakter daadwerkelijk bij een gebruiker uitgeoefend in de loop van de periode van 18 kalendermaanden die voorafgaan aan de maand waarin hij de activiteit wil uitoefenen;
- de werkloze was na 1 maart 2004 niet gedurende een ononderbroken periode van acht maanden of meer verbonden met een arbeidsovereenkomst;
- de kandidaat-gebruiker was op 1 maart 2004 in het bezit van een in de zin van artikel 79, § 2, derde lid, gevalideerd gebruikersformulier voor het verrichten van voormelde activiteit;
- [2 [4 de werkloze is 50 jaar of ouder op 1 juli 2009 of heeft een blijvende graad van arbeidsongeschiktheid van ten minste 33 pct. heeft, vastgesteld overeenkomstig de procedure voorzien in artikel 141.]4 ]2
De voormelde periode van 18 kalendermaanden bedoeld in het vorig lid wordt verlengd met de duur van de vergoede periodes van arbeidsongeschiktheid, voor zover het volledige, ononderbroken maanden betreft en/of door overmacht.]1
b) [6 hulp bij toezicht op, opvang, begeleiding of ondersteuning van kinderen, zieken, ouderen of personen met ondersteuningsbehoefte;]6
c) hulp voor het verrichten van administratieve formaliteiten;
d) hulp voor klein tuinonderhoud;
[5 e) kleine onderhouds- en reparatiewerken op de woonplaats van de gebruiker die op grond van hun geringe omvang niet door vaklui worden uitgevoerd;
f) het toezicht op en de verzorging van huisdieren in afwezigheid van hun eigenaar, als er geen dierenpension in de nabije omgeving is;]5
2° [5 ...]5
3° [6 ten behoeve van het Ministerie, de instellingen van openbaar nut, het Parlement en de Sociaal-Economische Raad van de Duitstalige Gemeenschap, alsook ten behoeve van de lokale besturen van het Duitse taalgebied]6, activiteiten beantwoordend aan de noden waaraan niet tegemoet gekomen wordt door de reguliere arbeidscircuits, inzonderheid ingevolge het tijdelijke en exceptionele karakter van de nood of ingevolge het feit dat deze nood door recente maatschappelijke evoluties ontstaan of merkelijk toegenomen is.
Kunnen inzonderheid als dergelijke activiteiten worden beschouwd, de bescherming van het leefmilieu, de buurtveiligheid en het tegemoetkomen aan buurtnoden, de begeleiding van kinderen, jongeren en van sociaal zwakkeren, alsmede socio-culturele activiteiten die van occasionele aard of van beperkte omvang zijn;
4° ten behoeve van onderwijsinstellingen, verenigingen zonder winstoogmerk en andere niet-commerciële verenigingen, activiteiten die door hun aard of hun omvang of door hun occasioneel karakter gewoonlijk verricht worden door vrijwilligers, inzonderheid de activiteiten van personen die hulp verlenen ter gelegenheid van sociale, culturele, sportieve, caritatieve of levensbeschouwelijke manifestaties;
5° ten behoeve van de tuinbouwsektor, de activiteiten uitgeoefend binnen het Paritair Comité voor het tuinbouwbedrijf, met uitsluiting van de champignonteelt en het aanplanten en onderhouden van parken en tuinen en ten behoeve van de landbouwsector, de seizoensgebonden activiteiten overeenstemmend met arbeidspieken bij het planten en het oogsten en de andere tijdelijke activiteiten, volgens de modaliteiten en formaliteiten vastgesteld door [5 de Gemeenschapsminister]5.
[5 ...]5
§ 4. [5 De activiteiten vermeld in het kader van het plaatselijk werkgelegenheidsagentschap mogen, voor de PWA-werknemer met [6 hoofdverblijfplaats]6 in het Duitse taalgebied, 630 activiteitsuren per kalenderjaar en 70 activiteitsuren per maand niet overschrijden.
```

### special-act-institutional-reform-1980-08-08 p-752970ddee3515a20a7e4605 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
[12 ...]12
[12 ...]12
[12 ...]12
[12 2°/1 de tewerkstelling van personen die het recht op maatschappelijke integratie of het recht op financiële maatschappelijke hulp genieten;]12
3° [12 3° de tewerkstelling van buitenlandse arbeidskrachten, met uitzondering van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen en de vrijstellingen van beroepskaarten verbonden aan de specifieke verblijfssituatie van de betrokken personen.
De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de federale overheid gemachtigde ambtenaren.]12
[12 4° de toepassing van de normen betreffende de arbeidskaart afgeleverd in het kader van de specifieke verblijfssituatie van de betrokken personen. Het toezicht op de naleving van deze normen behoort tot de bevoegdheid van de federale overheid. De vaststelling van de inbreuken kan eveneens worden verricht door de daartoe door de gewesten gemachtigde ambtenaren;
5° de beslissings- en uitvoeringsbevoegdheid om de actieve en passieve beschikbaarheid van de werklozen te controleren en het opleggen van sancties dienaangaande.
De federale overheid blijft bevoegd voor het normatief kader voor de regelgeving inzake passende betrekking, actief zoekgedrag, administratieve controle en sancties, en voor de materiële uitvoering van de sancties, en dit zonder afbreuk te doen aan de gewestelijke bevoegdheid bedoeld in 6°.
Het gewest kan de uitoefening van zijn bevoegdheid inzake de controle op de actieve beschikbaarheid delegeren aan de federale overheid tegen betaling. In dat geval sluiten de gewestregering en de federale overheid voorafgaandelijk een overeenkomst om de kost van deze dienst te bepalen;
6° het bepalen van de voorwaarden waaronder vrijstellingen van beschikbaarheid voor de arbeidsmarkt voor uitkeringsgerechtigde werklozen met behoud van de uitkeringen in geval van studiehervatting, het volgen van een beroepsopleiding of een stage kunnen worden toegekend en de beslissing om deze vrijstelling al dan niet toe te kennen.
Voor het bepalen van de soort rechthebbende werkzoekende die voor de in eerste lid bedoelde vrijstelling in aanmerking komt, is het eensluidend advies van de Ministerraad vereist.
De gewesten kennen een financiële tegemoetkoming toe aan de federale overheid voor de in het eerste lid bedoelde vrijstellingen wanneer het percentage van vrijgestelde dagen in de loop van één jaar omwille van beroepsopleiding, studiehervatting of stage in verhouding tot het totaal aantal vergoede dagen werkloosheid van hetzelfde jaar, 12 % overschrijdt in dit gewest. De vrijstellingen voor beroepsopleidingen die voorbereiden op een knelpuntberoep en de vrijstellingen toegekend in het kader van een activiteitencoöperatie worden niet in aanmerking genomen in dit mechanisme;
7° het doelgroepenbeleid :
a) de verminderingen van de werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid is niet bevoegd om vermindering van werkgeversbijdragen in te voeren die vastgesteld worden in functie van de eigen kenmerken van de werknemers.
De federale overheid blijft echter bevoegd voor de structurele verminderingen van werkgeversbijdragen voor de sociale zekerheid, voor de verminderingen van werknemersbijdragen alsook voor de vermindering van werkgeversbijdragen voor de sociale zekerheid die vastgesteld worden in functie van de eigen kenmerken van de werkgever of in functie van de activiteitensector.
Evenwel zijn de gewesten bevoegd voor :
- de verminderingen voor de bagger- en sleepvaartsector en voor de koopvaardij, met uitzondering van de vermindering van werknemersbijdragen voor de sociale zekerheid voor de bagger- en sleepvaartsector;
- de verminderingen voor de sector van de sociale economie;
```

### special-act-institutional-reform-1980-08-08 p-118839aca43a2b1cecc96324 (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
- de verminderingen voor onthaalouders;
- de verminderingen voor huispersoneel;
- de verminderingen voor kunstenaars.
De federale instellingen bevoegd voor de socialezekerheidsbijdragen, zijn de enige administratieve en technische operatoren.
b) de activering van de uitkeringen toegekend door de werkloosheidsverzekering of van de financiële maatschappelijke bijstand, in geval van werkhervatting, met het behoud van een uitkering die door de werkgever in mindering wordt gebracht van het loon.
De federale instellingen bevoegd voor werkloosheidsuitkeringen of bevoegd voor financiële maatschappelijke bijstand, zijn de enige administratieve en technische operatoren.
c) de toekenning van premies aan uitkeringsgerechtigde werklozen die het werk hervatten of die een beroepsopleiding hebben gevolgd;
d) de toekenning van premies aan de werkgevers en de leerlingen in het kader van stelsels van alternerend leren;
8° de bevordering van de buurtdiensten en -banen;
9° de toekenning van toelagen die tot doel hebben de bevordering van de arbeidsmogelijkheden van de oudere werknemers, de kwaliteit van de arbeidsvoorwaarden van de oudere werknemers en de organisatie van de arbeid van oudere werknemers;
10° het stelsel waarbij werknemers het recht hebben om op het werk afwezig te zijn met behoud van hun loon voor het volgen van erkende opleidingen;
11° de plaatselijke werkgelegenheidsagentschappen (PWA).
Zolang de gewesten een PWA-systeem behouden, zet de federale overheid de bestaande betaling van de werkloosheidsuitkeringen van de werknemers tewerkgesteld in het kader van een plaatselijk werkgelegenheidsagentschap voort. Indien het aantal personen dat in het PWA-systeem is tewerkgesteld gemiddeld over het jaar hoger is dan 7 291 gerechtigden wat betreft het Vlaamse Gewest en 7 466 gerechtigden wat betreft het Waalse Gewest, dan is het betrokken gewest een responsabiliseringsbijdrage verschuldigd overeenkomstig artikel 35nonies, § 3, van de bijzondere wet van 16 januari 1989 betreffende de financiering van de gemeenschappen en gewesten;
12° in de aangelegenheid van de outplacement, de terugbetaling van de outplacementkosten aan de werkgevers, het opleggen van sancties aan de werkgevers bij gebrek aan outplacement en het opleggen van andere vereisten dan deze die het voorwerp uitmaken van de collectieve arbeidsovereenkomst nr. 51 van 10 februari 1992 betreffende outplacement, gesloten in de schoot van de Nationale Arbeidsraad, en bindend verklaard bij het koninklijk besluit van 10 april 1992 en de collectieve arbeidsovereenkomst nr. 82 van 10 juli 2002 betreffende outplacement voor werknemers van vijfenveertig jaar en ouder die worden ontslagen, bindend verklaard bij het koninklijk besluit van 20 september 2002, zoals gewijzigd bij de collectieve arbeidsovereenkomst nr. 82bis, gesloten in de schoot van de Nationale Arbeidsraad op 17 juli 2007 en bindend verklaard bij het koninklijk besluit van 3 oktober 2007;
13° de voorwaarden volgens dewelke gebruik kan worden gemaakt van uitzendarbeid in het kader van tewerkstellingstrajecten.]12
X. (Wat de openbare werken en het vervoer betreft :
1° de wegen en hun aanhorigheden;
2° de waterwegen en hun aanhorigheden;
(2°bis het juridisch stelsel van de land- en waterwegenis, welke ook de beheerder ervan zij, met uitzondering van de spoorwegen beheerd door de Nationale Maatschappij der Belgische Spoorwegen.) <W 1993-07-16/30, art. 2, § 9, 006; Inwerkingtreding : 1993-07-30>
3° de havens en hun aanhorigheden;
```

### special-act-institutional-reform-1980-08-08 p-ea40487da96632fac0ac0c86 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
4° de zeewering;
5° de dijken;
6° de veerdiensten;
7° de uitrusting en de uitbating van de luchthavens en de openbare vliegvelden, met uitzondering van de luchthaven Brussel-Nationaal;
8° het gemeenschappelijk stads- en streekvervoer, met inbegrip van de bijzondere vormen van geregeld vervoer(, het taxivervoer en het verhuren van auto's met chauffeur;) <W 1993-07-16/30, art. 2, § 10, 006; Inwerkingtreding : 1993-07-30>
9° de loodsdiensten en de bebakeningsdiensten van en naar de havens, evenals de reddings- en sleepdiensten op zee.
[13 10° de regels van politie over het verkeer op waterwegen, met uitsluiting van de regelgeving inzake het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking, het vervoer van radioactieve stoffen en het vervoer van ontplofbare stoffen;
11° de regels met betrekking tot de bemanningsvoorschriften inzake de binnenvaart en de regels inzake de veiligheid van binnenschepen en binnenschepen die ook voor niet-internationale reizen op zee worden gebruikt;
12° de minimale technische veiligheidsnormen inzake het bouwen en onderhouden van wegen en hun aanhorigheden, en van waterwegen en hun aanhorigheden;
13° de reglementering inzake het vervoer van gevaarlijke goederen en uitzonderlijk vervoer over de weg, met uitsluiting van de regelgeving inzake nucleair vervoer, het vervoer van explosieven en het vervoer van dierlijke stoffen die een gevaar vormen voor de bevolking;
14° onder de voorwaarde van het afsluiten van een samenwerkingsakkoord overeenkomstig artikel 92bis, § 4nonies, en voor een periode die beperkt is tot de duur ervan, de bijkomende financiering voor investeringen in de aanleg, aanpassing of modernisering van de spoorlijnen, alsook van de bijkomende uitrusting op de onbewaakte stopplaatsen, om hun zichtbaarheid en intermodaliteit met openbaar vervoer, actieve vervoerswijzen, taxi's en autodelen te verbeteren voor zover deze verder gaan dan de investeringen die voorzien zijn in een meerjareninvesteringsplan dat effectief in voldoende financiering door de federale overheid voorziet teneinde een aantrekkelijk en performant aanbod voor het spoorvervoer dat goed aansluit op de andere vervoermiddelen te verzekeren op het gehele grondgebied, en in een door het bovengenoemde samenwerkingsakkoord vastgelegde evenredigheid ten opzichte van de federale financiering.]13
De bevoegdheden bedoeld in 2°, 3°, 4° en 9°, houden het recht in om in de territoriale wateren en op het continentaal plat de werken en aktiviteiten uit te voeren, met inbegrip van het baggeren, die noodzakelijk zijn voor de uitoefening van deze bevoegdheden.) <W 1988-08-08/30, art. 4, § 11, 002; Inwerkingtreding : 1989-01-01>
[14 XI. Het dierenwelzijn.]14
[15 XII. Wat het verkeersveiligheidsbeleid betreft :
1° het bepalen van de snelheidsbeperkingen op de openbare wegen, met uitzondering van de autosnelwegen zoals gedefinieerd in artikel 1, j), van het verdrag inzake het wegverkeer, gedaan te Wenen op 8 november 1968;
2° de regelgeving inzake het plaatsen en de technische eisen, evenals de controle op de verkeerstekens, met uitzondering van de verkeerstekens met betrekking tot douanestroken, aan overwegen en kruisingen met spoorwegen en op de militaire wegen;
3° de regelgeving inzake maximaal toegelaten massa en massa's over de assen van de voertuigen die gebruik maken van de openbare wegen, evenals de ladingzekering en de afmetingen en de signalisatie van de lading;
4° het toezicht op de naleving van de technische federale voorschriften voor voertuigen met het oog op hun inverkeerstelling en de technische keuring van voertuigen die op de weg rijden in toepassing van de federale normen, met dien verstande dat de natuurlijke en rechtspersonen gevestigd in een gewest vrij zijn om hun voertuig te laten controleren in een centrum voor technische keuring dat in een ander gewest is gelegen;
5° de homologatie van radars en andere instrumenten die gelinkt zijn met de gewestelijke bevoegdheden;
6° de reglementering inzake de scholing en examens betreffende de kennis en de vaardigheid die nodig zijn voor het besturen van voertuigen van elke categorie, met inbegrip van de organisatie en erkenningsvoorwaarden van rijscholen en examencentra en met inbegrip van het toezicht op de rijgeschiktheid van de bestuurders en de kandidaat-bestuurders die lijden aan een vermindering van hun functionele vaardigheden, met uitzondering van de federale bevoegdheid inzake het bepalen van de kennis en de vaardigheden die nodig zijn voor het besturen van voertuigen, met dien verstande dat de inwoners van een gewest vrij zijn om een rijschool te kiezen die, of examen af te leggen in een centrum dat in een ander gewest is gelegen en met dien verstande dat een in een bepaald gewest erkende rijschool eveneens in de andere gewesten werkzaam mag zijn;
```

### special-act-institutional-reform-1980-08-08 p-b3248eb598da08206257e4ba (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
3° de samenwerking tussen de spoorwegen, enerzijds, en de maatschappijen voor stads- en streekvervoer, anderzijds, met het oog op de coördinatie en de bevordering van het openbaar vervoer;) <W 1988-08-08/30, art. 4, § 15, 002; Inwerkingtreding : 1989-01-01
4° [18 de wijziging van de opdrachten bedoeld in artikel 5, § 1, III, tweede lid;]18
(5° de maatregelen die een weerslag hebben op het landbouwbeleid.) <W 1993-07-16/30, art. 2, § 12, 006; Inwerkingtreding : 1993-07-30>
[18 6° het vaststellen van de regels van politie over het verkeer op waterwegen.]18
§ 4. (De (Regeringen) worden betrokken bij : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° (het ontwerpen van de federale regelingen inzake produktnormen [19 ...]19 , bedoeld in § 1, II, tweede lid, 1° [19 ...]19 .) <W 1993-07-16/30, art. 2, § 13, 006; Inwerkingtreding : 1994-05-07>
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
3° het ontwerpen van de regels van de algemene politie [19 met uitzondering van de regels van politie over het verkeer op waterwegen bedoeld in § 1, X, 10°,]19 en de reglementering op het verkeer en vervoer, alsook van de technische voorschriften inzake verkeers- en vervoermiddelen;
[19 Indien, wat de opstelling van de politieregels voor het wegverkeer betreft, in het kader van deze betrokkenheid een ongunstig advies wordt uitgebracht door een van de betrokken regeringen, organiseert de bevoegde federale overheid een interministeriële conferentie alvorens een beslissing te nemen. Bij gebrek aan een akkoord, neemt de federale Ministerraad de uiteindelijke beslissing.
Elke gewestregering kan wijzigingen aan de politieregels voor het wegverkeer voorstellen. De bevoegde federale overheid legt die ter overleg voor aan de regeringen van de drie gewesten. In geval van een consensus over die wijzigingen, neemt de Koning ze aan of dient Hij ze in de Kamer van volksvertegenwoordigers.]19
4° het ontwerpen van de regels betreffende de organisatie en de uitwerking van de veiligheid van het luchtverkeer op de regionale luchthavens en de openbare vliegvelden;
5° de uitwerking van [19 de studies over de perspectieven van energiebevoorrading]19 bedoeld in artikel 6, § 1, VII, tweede lid.) <W 1988-08-08/30, art. 4, § 16, 002; Inwerkingtreding : 1989-01-01>
(6° het ontwerpen van de federale algemene bepalingen bedoeld in artikel 9, § 1, tweede lid, van de wet van 31 december 1963 betreffende de civiele bescherming;
7° het ontwerpen van federale algemene bepalingen bedoeld in artikel 189 van de nieuwe gemeentewet.) <W 1993-07-16/30, art. 2, § 13, b), 006; Inwerkingtreding : 1993-07-30>
[19 8° het ontwerpen van de regels betreffende de organisatie en de werking van het nationaal crisiscentrum.]19
[20 § 4bis. De federale overheid wordt betrokken bij het sluiten van het samenwerkingsakkoord bedoeld in artikel 92bis, § 2, i).]20
§ 5. (De federale overheid en de betrokken Gewestregeringen bepalen in overleg de wijze waarop het beleid inzake in-, uit-, en doorvoer van afvalstoffen kan worden gecoördineerd.) <W 1993-07-16/30, art. 2, § 14, 006; Inwerkingtreding : 1993-07-30>
[21 § 5bis. Alvorens de toestemming kan worden gegeven voor een handelsvestiging, bedoeld in artikel 6, § 1, VI, eerste lid, 6°, met een netto-handelsoppervlakte van meer dan 20 000 m2 gelegen op een afstand van minder dan twintig kilometer van een ander gewest of van verschillende andere gewesten, geeft de regering van het gewest op het grondgebied waar de handelsvestiging gelegen is, kennis van het ontwerp van handelsvestiging aan de regering van elk betrokken gewest.
Indien de regering van een betrokken gewest hierom verzoekt, wordt er tussen de betrokken regeringen overleg gepleegd.]21
§ 6. De (Regeringen) geven inlichtingen : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
```

### special-act-institutional-reform-1980-08-08 p-9ed12691025f1ef4842e925e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
1° Aan de Minister tot wiens bevoegdheid de energie behoort, over het beheer van de verenigingen van gemeenten voor gas- en electriciteitsvoorziening;
2° (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
[22 § 6bis. In de aangelegenheden die tot de bevoegdheid van de federale overheid behoren, vereisen de individuele erkenning of de erkenning van rechtswege van één of meer plaatsen als toeristisch of gelijkaardig centrum, en de wijziging van de desbetreffende normering, het eensluidend advies van het betrokken gewest of de betrokken gewesten.]22
§ 7. De (Regeringen) bedoeld in de § 2 tot 6 zijn de (Regeringen) bepaald in deze wet alsmede de overheid die bevoegd is voor het andere grondgebied dan dat van het Vlaamse Gewest of het Waalse Gewest.
§ 8. (Indien een voorstel van wet, decreet of ordonnantie een materie betreft, bedoeld in de §§ 2, 2bis, 3, 3bis, 4, 5, en in artikel 11, tweede lid, vindt het overleg, de betrokkenheid of de adviesverlening van de federale overheid en de betrokken Gemeenschaps- of Gewestregeringen plaats volgens de regelen bepaald in het reglement van de Wetgevende Kamer of (het Parlement) waarbij het voorstel van wet, decreet of ordonnantie wordt ingediend.) <W 1993-07-16/30, art. 2, § 15, 006; Inwerkingtreding : 1993-07-30> <W 2006-03-27/33, art. 2, B, 032; Inwerkingtreding : 21-04-2006>
----------
(1)<W 2010-02-21/01, art. 2, 037; Inwerkingtreding : 08-03-2010>
(2)<W 2012-07-19/27, art. 5, 042; Inwerkingtreding : 14-10-2012>
(3)<W 2012-07-19/27, art. 6, 042; Inwerkingtreding : 14-10-2012>
(4)<W 2014-01-06/54, art. 14, 046; Inwerkingtreding : 01-07-2014>
(5)<W 2014-01-06/54, art. 15, 046; Inwerkingtreding : 01-07-2014>
(6)<W 2014-01-06/54, art. 16, 046; Inwerkingtreding : 01-07-2014>
(7)<W 2014-01-06/54, art. 17, 046; Inwerkingtreding : 01-07-2014>
(8)<W 2014-01-06/54, art. 18, 046; Inwerkingtreding : 01-07-2014>
(9)<W 2014-01-06/54, art. 19, 046; Inwerkingtreding : 01-07-2014>
(10)<W 2014-01-06/54, art. 20, 046; Inwerkingtreding : 01-07-2014>
(11)<W 2014-01-06/54, art. 21, 046; Inwerkingtreding : 01-07-2014>
(12)<W 2014-01-06/54, art. 22, 046; Inwerkingtreding : 01-07-2014>
(13)<W 2014-01-06/54, art. 23, 046; Inwerkingtreding : 01-07-2014>
(14)<W 2014-01-06/54, art. 24, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-b3f1fe098bf4bb0cefced2dc (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
(15)<W 2014-01-06/54, art. 25, 046; Inwerkingtreding : 01-07-2014>
(16)<W 2014-01-06/54, art. 26, 046; Inwerkingtreding : 01-07-2014>
(17)<W 2014-01-06/54, art. 27, 046; Inwerkingtreding : 01-07-2014>
(18)<W 2014-01-06/54, art. 28, 046; Inwerkingtreding : 01-07-2014>
(19)<W 2014-01-06/54, art. 29, 046; Inwerkingtreding : 01-07-2014>
(20)<W 2014-01-06/54, art. 30, 046; Inwerkingtreding : 01-07-2014>
(21)<W 2014-01-06/54, art. 31, 046; Inwerkingtreding : 01-07-2014>
(22)<W 2014-01-06/54, art. 32, 046; Inwerkingtreding : 01-07-2014>
(23)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
(24)<W 2018-07-30/32, art. 2, 050; Inwerkingtreding : 06-09-2018>
```

### special-act-institutional-reform-1980-08-08 p-e02b7174e90fe374a8ba8bc9 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 93.De wet van 21 juli 1971 betreffende de bevoegdheid en de werking van de Cultuurraden voor de Nederlandse Cultuurgemeenschap en voor de Franse Cultuurgemeenschap, met uitzondering van de artikelen 4 en 5, en de wet van 20 januari 1978 houdende organisatie van de vormen van internationale culturele samenwerking, in toepassing van artikel [1 127, § 1]1 , van de Grondwet, worden opgeheven.
----------
(1)<W 2014-01-06/54, art. 46, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-10523f7b748b47e05a62ce8e (cited by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 94.(§ 1.) Onverminderd het bepaalde in artikel 83, § 2 en 3, blijven de overheden die door de wetten en verordeningen met bevoegdheden belast zijn die onder de Gemeenschappen en de Gewesten ressorteren, die bevoegdheden uitoefenen volgens de procedures door de bestaande regels bepaald, zolang (hun Parlementen) en hun ((Regeringen)) die regels niet hebben gewijzigd of opgeheven. <W 1989-01-16/30, art. 67, § 2, 004; Inwerkingtreding : 1989-01-01> <<W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>> <W 2006-03-27/33, art. 2, C, 034; Inwerkingtreding : 21-04-2006>
[1 § 1bis. In afwijking van paragraaf 1 en uiterlijk tot 31 december 2019, blijven de instellingen die belast zijn met het administratief beheer en de uitbetaling van de gezinsbijslagen, tegen volledige vergoeding, belast met hun taken.
Zolang deze instellingen belast blijven met hun taken, kan noch een gemeenschap noch de Gemeenschappelijke Gemeenschapscommissie wijzigingen aan de essentiële elementen van dit administratief beheer en van deze uitbetaling of aan de regels ten gronde die een significante impact hebben op het administratief beheer of de uitbetaling, in werking laten treden.
Tussen de inwerkingtreding van onderhavige paragraaf en het ogenblik dat alle gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie overeenkomstig het vierde lid instaan voor het administratief beheer en de uitbetalingen van de gezinsbijslagen, kunnen wijzigingen aangebracht worden aan de essentiële elementen van de modaliteiten van het administratief beheer en van deze uitbetaling of aan de regels ten gronde die een significante impact hebben op het administratief beheer of de betaling van de gezinsbijslagen, gezamenlijk door de gemeenschappen en de gemeenschappelijke gemeenschapscommissie via een samenwerkingsakkoord na overleg met de in het eerste lid bedoelde instellingen. Deze wijzigingen zijn toepasselijk ten aanzien van de gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie die nog niet zelf instaan voor het administratief beheer en de uitbetaling.
Elke gemeenschap en de Gemeenschappelijke Gemeenschapscommissie staan vanaf 1 januari 2020, zelf of door middel van instellingen die zij oprichten of erkennen, volledig in voor het administratief beheer en de uitbetaling van de gezinsbijslagen. Een gemeenschap of de Gemeenschappelijke Gemeenschapscommissie kan evenwel, elk wat haar betreft, beslissen om het administratief beheer en de uitbetaling van de gezinsbijslagen eerder te verzekeren door haarzelf of door instellingen die zij opricht of erkent. In dit geval notificeert de gemeenschap of de Gemeenschappelijke Gemeenschapscommissie deze beslissing aan de Federale Staat ten minste negen maanden vóór de overname. De overname gebeurt per 1 januari en ten vroegste op 1 januari 2016.
De gemeenschappen en de Gemeenschappelijke Gemeenschapscommissie sluiten een samenwerkingsakkoord over de uitwisseling van gegevens of de centralisering ervan. In zoverre het samenwerkingsakkoord betrekking heeft op de periode vóór 1 januari 2020 is de federale overheid eveneens partij. Zolang dit samenwerkingsakkoord, niet afgesloten is, blijven de openbare instellingen bedoeld in het eerst lid instaan voor het administratief beheer van de uitwisseling en de centralisering van de gegevens.
In geval van toepassing van de derde zin van het vijfde lid, kan een koninklijk besluit, vastgesteld na overleg in de Ministerraad, bepalen welke overheidsinstelling het administratief beheer van de uitwisseling en de centralisering van de gegevens verderzet.]1
[2 § 1ter. In afwijking van § 1 en uiterlijk tot 31 december 2019, blijft de federale overheid belast, om tegen vergoeding, de persoonlijke aandelen van de rechthebbenden voor de prestaties die betrekking hebben op de bevoegdheden van de gemeenschappen op een geplafonneerde wijze te integreren in zijn maximumfactuur, behoudens wanneer één of meerdere gemeenschappen of de Gemeenschappelijke Gemeenschapscommissie het anders beslissen.
Wanneer een gemeenschap of de Gemeenschappelijke Gemeenschapscommissie beslist om niet langer een beroep te doen op deze dienst, notificeert zij deze beslissing aan de federale overheid uiterlijk tien maanden op voorhand. Deze stopzetting gebeurt op 1 januari.
In 2014 zal deze beslissing echter genotificeerd kunnen worden aan de federale overheid tot 1 oktober.]2
(§ 2. Onverminderd het bepaalde in artikel 83, §§ 2 en 3, blijven de procedures, regelingen en feitelijke toestanden die bestaan op 1 januari 1989 voor iedere aangelegenheid bedoeld in artikel 92bis, §§ 2, 3 en 4, van kracht totdat een samenwerkingsakkoord voor die aangelegenheid is gesloten.
§ 3. De procedures bedoeld in artikel 32, §§ 1 tot 4, van de gewone wet van 9 augustus 1980 tot hervorming der instellingen, zijn van toepassing wanneer er een geschil ontstaat tengevolge van de uitlegging of de toepassing van § 2 van dit artikel. Bij gebreke van consensus in het Overlegcomité bedoeld in artikel 31 van dezelfde wet, worden de partijen geacht akkoord te gaan om hun geschil te laten beslechten door het rechtscollege bedoeld bij artikel 92bis, § 5.) <W 1989-01-16/30, art. 67, § 1, 004; Inwerkingtreding : 1989-01-01>
----------
(1)<W 2014-01-06/54, art. 44, 046; Inwerkingtreding : 01-07-2014>
(2)<W 2014-01-06/54, art. 45, 046; Inwerkingtreding : 01-07-2014>
```

### special-act-institutional-reform-1980-08-08 p-a50af655735d41e6da80f3f0 (context by lk-c22859ae-a81d-499a-98d7-278a0f046960)

```text
Art. 95. Deze wet treedt in werking op 1 oktober 1980.
(TITEL VI. - OVERGANGSBEPALING.) <W 1988-08-08/30, art. 17, 002; Inwerkingtreding : 1988-08-23>
```

### pc124-cao-2011-10-13-conditions p-260fefe7b37975f05dfcb867 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Het blijft niettemin waar dat het, wegens de bijzon- Il n'en reste pas moins qu'en raison des caractéris-
dere omstandigheden waarin bepaalde taken moeten tiques propres à l'exécution de certaines tâches, il
uitgevoerd worden, gerechtvaardigd is hiervoor een soit justifié d'y attacher un supplément de salaire par-
loonbijslag uit te keren aangezien de arbeiders af te ce que les ouvriers ont à compter avec des contrain-
rekenen hebben met spanningen of emoties verbon- tes ou des émotions résultant de circonstances sor-
den aan buitengewone omstandigheden. tant de l'ordinaire.
Deze loonbijslagen zijn bijgevolg enkel verschuldigd En conséquence, ces suppléments de salaires sont
over de tijd waarin de arbeiders bezig zijn met de uniquement dus pour le temps pendant lequel les ou-
hierna nader omschreven werken: vriers sont occupés à des travaux tels qu'ils se trou-
vent détaillés ci-après:
Toe te kennen loonbijslag Supplément de salaire à accorder
Herstelling van leidaken (natuurlijke of kunstmatige) Réparation de couvertures en ardoises (naturelles ou
of pannendaken op normaal dakwerk gelegen op artificielles) ou en tuiles sur des toitures normales si-
minimum 20 m hoogte wanneer er kroonlijsten ont- tuées à un niveau minimum de 20 mètres au-dessus
breken 10 du sol, quand il n'y a pas de corniche de base 10
Schilderen van metalen gebinten en pylonen op een Peinture de charpentes métalliques et de pylônes à
minimum van 15 m hoogte 10 une hauteur de 15 mètres au minimum 10
Werken met continu glijbekisting op m'inder dan 25 m Travaux avec coffrage glissant continu à moins de 25
hoogte 10 mètres de hauteur 10
Rioleringswerken en andere leidingen uitgevoerd in Travaux d'égouts et autres canalisations exécutés en
```

### pc124-cao-2011-10-13-conditions p-dbdbf67a4dc461a13f79b000 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
nauwe sleuven met een diepte van ten minste 1,70 m tranchées étroites d'au moins 1,70 mètres de profon-
10 deur 10
Werken in galerijen: doorboringswerken tot bij de vol- Travaux en galeries: travaux de percement jusqu'à
tooiing van de voorlopige verlichtings- en ventilatie- l'achèvement des installations provisoires d'éclairage
installaties en tot dat de veiligheid, overeenkomstig et de ventilation et que soit assurée la sécurité con-
het algemeen reglement voor de arbeidsbescher- formément au Règlement Général pour la Protection
ming, is gewaarborgd 10 du Travail 10
Bedienaars van rots-ripmachines ais het werk in Préposés aux machines enripant des roches lorsque
moeilijke omstandigheden moet worden uitgevoerd le travail doit être exécuté dans des conditions diffi-
(rotsachtig talud en gevaarlijke werkomstandigheden) ciles (talus rocheux et conditions d'exécution dange-
10 reuses) 10
Het werk aan de topmachine 15 Travail à la toupie 15
Nieuwe bekledingen van torenspitsen en koepelda- Revêtements neufs de flèches de tours et dômes . 25
ken 25
Bouwen en herstellen van torenspitsen 25 Construction et réparation de flèches de tours 25
Slopingswerken aan gebouwen die in wankele toe- Travaux de démolition des immeubles dont la stabi-
stand verkeren 25 lité est compromise 25
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 15
Werken in de omheining of aan gebouwen van in Travaux dans l'enceinte ou aux bâtiments des raffi-
werking zijnde petroleumraffinaderijen (onder "om- neries de pétrole en activité (on entend par "enceinte
```

### pc124-cao-2011-10-13-conditions p-5e7c493c57440a8a6299238d (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
heining van petroleumraffinaderijen" wordt verstaan des raffineries de pétrole" le lieu où il y a danger et
de plaats waar gevaar bestaat of waar speciale voor- où des précautions spéciales sont imposées en rai-
zorgsmaatregelen wegens gevaar opgelegd zijn), en son de ce danger) et travaux dans la zone chaude
werken in de warme zone van kerncentrales 25 d'une centrale nucléaire 25
Gezien de installaties van de petroleumraffinaderijen Etant donné que les installations des raffineries de
en kemcentrales verschillen van streek tot streek, pétrole et des centrales nucléaires sont différentes
wordt overeengekomen dat de verschillende interpre- de région à région, il est convenu que les différentes
tatiemogelijkheden, die eventueel kunnen opreen possibilités d'interprétation susceptibles de surgir en-
tussen de plaatselijke werknemers- en werkgeversor- tre les organisations locales de travailleurs et des
ganisaties, samen door dezen dienen onderzocht. employeurs devront être examinées en commun par
Gevraagd wordt de bijslag van 25% als een maxi- celles-ci Il est demandé de considérer ce supplé-
mum te beschouwen. ln ieder geval kan deze bijslag ment de 25% comme un maximum. En aucun cas, le
nooit minder dan 15% bedragen. Bij ontstentenis van supplément ne pourra être inférieur à 15%. A défaut
een plaatselijk interpretatievergelijk wordt de normale d'un accord d'interprétation sur le plan local, la procé-
verzoeningsprocedure ingesteld op verzoek van de dure de conciliation normale est instaurée à la de-
meest gerede partij. mande de la partie la plus diligente.
Werken uitgevoerd door de "rotskammers" vanaf 15 Travaux effectués par les "peigneurs de rochers" à
m hoogte in de ruimte 25 partir de 15 mètres de vide 25
Bouwen van fabrieksschoorstenen 40 Construction de cheminées d'usine 40
Deze loonbijslag is toegekend aan de arbeiders die Ce supplément de salaire est accordé aux ouvriers
```

### pc124-cao-2011-10-13-conditions p-e52c3f4d3317dfed09b0e9f1 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
gespecialiseerd zijn in de bouw van fabrieksschoor- dont la spécialité est la construction de cheminées
stenen met uitzondering van hen die op de grond te- d'usine, à l'exclusion de ceux travaillant au soL
werkgesteld zijn.
Herstellingen in opzoeking uitgevoerd aan de bekle- Réparations en recherche effectuées aux revête-
ding van torenspitsen en koepels 50 ments de flèches de tours et dômes 50
Vernieuwing van dakbedekkingen van torenspitsen Renouvellement des couvertures de flèches de tours
en koepels, wanneer er kroonlijsten ontbreken 50 et dômes, lorsqu'il n'y a pas de corniche de base . 50
Herstellingen van fabrieksschoorstenen 50 Réparations de cheminées d'usine 50
Deze loonbijslag is toegekend aan de arbeiders die Ce supplément de salaire est accordé aux ouvriers
gespecialiseerd zijn in het herstellen van fabrieks- dont la spécialité est la réparation de cheminées
schoorstenen met uitzondering van hen die op de d'usine, à l'exclusion de ceux travaillant au soL
grond tewerkgesteld zijn.
Plaatsen, wegnemen en onderhouden van torenha- Pose, enlèvement et entretien de coqs d'église .. 100
nen 100
Plaatsen en herstellingen van dakbekledingen op ro- Pose et réparations de couvertures sur châssis à mo-
lend raam 100 lettes 100
Bouwen van koeltorens in monolietbeton: Construction de réfrigérants en béton monolithe:
- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10
- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 16
```

### pc124-cao-2011-10-13-conditions p-bf37263c5a070647126622bd (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
d
- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30
- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40
De hoogte wordt altijd berekend van de funderings- La hauteur est toujours calculée à partir du radier
plaat at
In de hoogte uitgevoerde ruwbouvvvverken (toren- en Travaux de gros oeuvre (immeubles-tours et buil-
flatgebouwen), wanneer degene die deze werken uit- dings) effectués en hauteur, si celui qui les exécute
voert zich rechtstreeks in de ruimte bevindt: se trouve directement au-dessus du vide:
- werken op een hoogte van 25 tot 40 m 10 - travaux à hauteur de 25 à 40 mètres 10
- werken op een hoogte van 40 tot 60 m 20 - travaux à hauteur de 40 à 60 mètres 20
- werken op een hoogte van 60 tot 80 m 30 - travaux à hauteur de 60 à 80 mètres 30
- werken op een hoogte van 80 m en hoger 40 - travaux à hauteur de 80 mètres et plus 40
Het oprichten en het afbreken van steigers: Le placement et l'enlèvement d'échafaudages:
- meer dan 10m in de ruimte 10 - au-dessus de 10 mètres de vide 10
- meer dan 15 m in de ruimte 25 - au-dessus de 15 mètres de vide 25
Alleen voor stukadoorswerk: werken aan dakgoten, Pour le métier de plafonnage seulement: travail aux
op hangladders, hangende loopplanken, hangbrug- corniches, sur échelles, passerelles, ponts et écha-
gen en hangsteigers 10 faudages suspendus 10
Voor de schilders: het werk aan dakgoten met behulp Pour les peintres: le travail aux corniches à l'aide
van de haakladders, "dakgootladder" genaamd waar- de l'échelle à crochet dite "échelle à corniche", la
```

### pc124-cao-2011-10-13-conditions p-857149795cfe569f168147c7 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
bij genoemde dakgoot zich ten minste 15 m boven de dite corniche se trouvant à minimum 15 mètres du
grond bevindt 10 sol . 10
Voor de loodgieters-zinkbewerkers alleen: werken Pour les plombiers-zingueurs seulement: travaux aux
aan dakgoten in de ruimte en meer dan 15 m hoog corniches au-dessus du vide et à plus de 15 mètres
voorzover de arbeiders zich bevinden op hanglad- de hauteur pour autant que les ouvriers se trouvent
ders, hangende loopplanken, hangbruggen of hang- sur des échelles suspendues, des passerelles sus-
steigers 10 pendues, des ponts suspendus ou des échafaudages
suspendus 10
Werken in de dakgoten zijn uitgesloten. Les travaux exécutés dans les corniches sont exclus.
De loonbijslagen voor het oprichten en het afbreken Les suppléments de salaires pour le placement et
van steigers nneer dan 15 m in de ruimte en voor l'enlèvement d'échafaudages au-dessus de 15 mè-
werken aan dakgoten op hangladders, hangende tres de vide et pour le travail aux corniches, sur
loopplanken, hangbruggen en hangsteigers zijn niet échelles, passerelles, ponts et échafaudages sus-
van toepassing voor de werken uitgevoerd door de pendus ne sont pas applicables aux travaux exé-
dakdekkers. cutés par des ouvriers couvreurs.
De aangeduide percentages moeten berekend wor- Les pourcentages indiqués doivent être calculés sur
den op het regelingsloon en hoeven slechts uitbe- le salaire conventionnel et ne doivent être payés
taald te worden aan de arbeiders die werken op de qu'aux seuls ouvriers travaillant aux diverses hau-
verschillende aangeduide hoogten en voor de uren teurs citées et pour les heures consacrées à ces tra-
die aan deze werken besteed worden. vaux.
```

### pc124-cao-2011-10-13-conditions p-d839e7c2edddee3bafef8f7d (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 17
cf
Ongezonde, hinderlijke of lastige werken Il. Travaux insalubres, incommodes ou pénibles
```

### pc124-cao-2011-10-13-conditions p-3f85f47c66c24b91a7a0b6b2 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
2.001 tot 2.500 g/cm2 200 2.001 à 2.500 g/cm2 200
2.501 tot 3.000 g/cm2 300 2.501 à 3.000 g/cm2 300
De volgende prestaties worden van de arbeiders ge- Les prestations réclamées des ouvriers sont les sui-
vraagd: vantes:
Druk van: Pression de:
0 tot 1.250 g/cm2: 3 ploegen van 8 uur 0 à 1.250 g/cm2: 3 équipes de 8 heures
1.251 tot 2.000 g/cm2: 4 ploegen van 6 uur 1.251 à 2.000 g/cm2: 4 équipes de 6 heures
2.001 tot 2.500 g/cm2: 6 ploegen van 4 uur 2.001 à 2.500 g/cm2: 6 équipes de 4 heures
2.501 tot 3.000 g/cm2: 8 ploegen van 3 uur 2.501 à 3.000 g/cm2: 8 équipes de 3 heures
Voor de werken waarbij men zich bedient van bonen Pour les travaux où l'on se sert de bottes ou de cuis-
of dijlaarzen, moeten deze door de werkgever ver- sardes, celles-ci doivent être fournies par l'em-
schaft worden. ployeur.
Samenvoeging van de loonbijslagen voor bijzon- III. Cumul des suppléments de salaires pour travaux
dere werken spéciaux
```

### pc124-cao-2011-10-13-conditions p-7c4296cc60e5c5d07cb8d749 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 24. In bepaalde gevallen kan men Article 24. Dans certains cas les suppléments de sa-
. de loonbij-
slagen bepaald bij de artikelen 22 en 23 samenvoe- laires prévus aux articles 22 et 23 peuvent être cu-
gen. mulés.
Het samenvoegen van de bijslagen is evenwel niet Toutefois, le cumul des suppléments n'est pas pos-
mogelijk voor de in eenzelfde artikel vermelde wer- sible entre les travaux énumérés dans un même arti-
ken. Bovendien mag de samenvoeging van de loon- cle. De plus, le cumul ne peut conduire à un supplé-
bijslagen niet leiden tot een totaal bedrag dat 50% ment de salaire total supérieur à 50% du salaire nor-
van het normale loon overschrijdt. mal.
Net ais bij de artikelen 22 en 23 zijn deze loonbijsla- Comme pour les articles 22 et 23, c'est en raison de
gen, wegens de bijzondere aard van deze werken, la nature spéciale de ce genre de prestations que
alleen maar verschuldigd voor de tijd waarin bedoel- ces suppléments de salaire sont uniquement dus
de werken inderdaad worden uitgevoerd. pour le temps pendant lequel les travaux en cause
sont réellement effectués.
Hoofdstuk 11 — Beschermingskleding Chapitre 11 — Vêtements de protection
```

### pc124-cao-2011-10-13-conditions p-277fe6d490c8b20243106362 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 25. De werkgevers zijn verplicht bescher- Article 25. Les employeurs sont tenus de fournir des
mingskledij tegen regen en koude ter beschikking te vêtements de protection contre la pluie et le froid aux
stellen van de arbeiders die aan dergelijk weer zijn ouvriers soumis à de semblables intempéries. Les
blootgesteld. De kledij moet de bescherming geven vêtements doivent offrir la protection telle que déter-
zoals bepaald in het ARAB, de codex over het welzijn minée dans le RGPT, le codex sur le bien-être au
op het werk en de welzijnswet van 4 augustus 1996 travail et la loi du 4 août 1996 sur le bien-être et ses
en haar uitvoeringsbesluiten. arrêtés d'exécution.
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail —20
d
Hoofdstuk 12— Arbeid in opeenvolgende Chapitre 12 — Travail en équipes successives
ploegen
```

### pc124-cao-2011-10-13-conditions p-63d566f513e3286a09301489 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 21. De ploegbazen Article 21. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen vvordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger ligt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde loon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 10— Loonbijslagen voor Chapitre 10— Suppléments de salaire pour
bijzondere werken travaux spéciaux
I. Werken bij de uitvoering waarvan de arbeiders ge- I. Travaux pour l'exécution desquels les ouvriers sont
voelens van onzekerheid, vrees, onrust, kunnen on- exposés à éprouver des sentiments d'insécurité,
dervinden, in weerwil van de getroffen veiligheids- d'appréhension, d'inquiétude, en dépit des mesures
maatregelen. de sécurité prises.
```

### pc124-cao-2011-10-13-conditions p-fc77b9ad1279c86dde911ccf (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 22. Onverminderd de dwingende bepalingen Article 22. Sans préjudice des dispositions impéra-
van het Algemeen Reglement voor de Arbeidsbe- tives du Règlement Général pour la Protection du
scherming, de codex over het welzijn op het werk en Travail, du Codex sur le bien-être au travail et de la
de welzijnswet van 4 augustus 1996 en haar uitvoe- loi du 4 août 1996 sur le bien-être et ses arrêtés
ringsbesluiten, die verplichtingen opleggen aan de d'exécution, qui imposent des obligations aux ou-
arbeiders, is de werkgever verantwoordelijk voor de vriers, la responsabilité d'assurer la sécurité du tra-
arbeidsveiligheid. vail incombe à l'employeur.
Hierbij wordt hij bijgestaan door de dienst voor be- En cela il est aidé par le service de prévention et de
scherming en preventie op het werk en door de vak- protection au travail et, s'il y en a une, par la déléga-
bondsaivaardiging, indien er één is. tion syndicale.
De in dit artikel bedoelde loonbijslagen zijn dus niet Les suppléments de salaires prévus au présent arti-
bestemd tot compenseren van het gevaar dat even- cle ne sont pas destinés à compenser le danger qu'il
tueel bestaat bij de uitvoering van de betrokken pres- y aurait à effectuer les prestations en cause.
tati es .
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 14
Aile voorzorgsmaatregelen en aangepaste maatrege- En effet, toutes précautions et mesures appropriées
len moeten immers steeds getroffen zijn om de uit- doivent toujours être prises pour que le travail puisse
voering van het werk mogelijk te maken in omstan- s'effectuer dans les conditions de sécurité et de pro-
digheden die voldoende veiligheid en bescherming tection suffisante.
waarborgen.
```

### pc124-cao-2011-10-13-conditions p-d1e2aa396eeac74dfa6d3d23 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 34. De werkgever neemt de kosten op zich Article 34. L'employeur prend à sa charge les frais
die verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 18 — Geldigheidsduur Chapitre 18 — Durée de validité
```

### pc124-cao-2011-10-13-conditions p-d46be5e39404138ca48880dd (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 35. Deze CAO treedt in werking op 1 januari Article 35. La présente CCT entre en vigueur le
2011 en vervangt de CAO van 21 juni 2007 betref- 1 er janvier 2011 et remplace la CCT du 21 juin 2007
fende de arbeidsvoorwaarden en de cao van 13 relative aux conditions de travail et la CCT du 13
oktober 2011 betreffende de arbeidsvoorwaarden, octobre 2011 relative aux conditions de travail,
geldig van 1 januari 2009 tot 31 december 2010. valable du 1 janvier 2009 au 31 décembre 2010.
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT con-
voor het Bouwbedrijf gesloten CAO's. clues au sein de la Commission Paritaire de la Cons-
truction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij aangete- gnifiée par lettre recommandée, adressée au Prési-
kend schrijven, gericht aan de Voorzitter van het Pa- dent de la Commission Paritaire de la Construction.
ritair Comité voor het Bouwbedrijf.
```

### pc124-cao-2011-10-13-conditions p-67c3598c414a0f595ec91698 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 36. In afwijking op artikel 35, 1 ste lid heeft Article 36. Par dérogation à l'article 35, 1 er alinéa,
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 28
```

### fps-employment-posting-sheet-pc124-en p-7dea1eff90987b8f87f8804f (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
JC 124 17
Latest modification: 13/10/2026
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies
2.2.7.2 Categories of blue collar workers
```

### fps-employment-posting-sheet-pc124-en p-f2ad57b0bf83df9a11db3621 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage
supplement, according to the appreciation of the employer. This allowance is calculated based on the
wages of a blue collar worker of the category III and the employer determines the amount of the wage
allowance.
The so-called "first millers" however, may be entitled to allowances of at least 10% that are calculated
based on the wage of the worker of category III.
2.2.7.3 Validity
Art.35. This CLA comes into effect on 1 January 2011 and is concluded for an indefinite period
CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)
2.2.7.4 Wage allowances for special work
Activities during the execution of which the blue collar workers may experience feelings of uncertainty,
fear, unrest, in spite of the affected security measures
```

### fps-employment-posting-sheet-pc124-en p-ab2d696b6c32661e6a9302ee (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 2 Due to the particular circumstances in which certain tasks have to be performed, it is justified to
pay a wage allowance for this, since the blue collar workers are confronted to tensions or emotions
linked to extraordinary circumstances.
These wage allowances are consequently only payable for the period during which the blue collar
workers perform the further defined tasks:
• Repairing slate roofs (natural or artificial) or tile roofs on normal roofing situated at a height of
min. 20 meters when the cornices are missing: 10%
• Painting metal skeletons and pylons at a height of min of 15 meters: 10%
• Working with continuously sliding formwork at a height of less than 25 meters: 10%
• Sewerage and other pipes work executed in close slots with a depth of at least 1,70 meters:
10%
• Working in galleries: at boring work until the completion of the provisional lighting and
ventilation-installations and until the safety is guaranteed, in accordance to the general
regulations for labour protection: 10%
• Operators of rock-rip machines if the work is to be performed in difficult circumstances (rocky
embankment and dangerous working conditions): 10%
• Work on the top machine: 15%
• New roof coverings of spires and dome roofs: 25%
• Building and restoring of spires: 25%
• Demolition work to unstable buildings: 25%
```

### fps-employment-posting-sheet-pc124-en p-580b3607063b82a16b0b9547 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
building site: 25%
• Working with a thermal lance:
o outside: 25%
o inside: 50%
• Working in compressed air under a pressure of
o 0 to 1,250 g / cm ²: 50%
o 1,251 to 2,000 g / cm ²: 100%
o 2,001 to 2,500 g / cm ² 200%
o 2,501 to 3,000 g / cm ²: 300%
• The following performances are required from the blue collar workers under a pressure of
o 0 to 1,250 g / cm ²: 3 shifts of 8 hours
o 1,251 to 2,000 g / cm ²: 4 shifts of 6 hours
o 2,001 to 2,500 g / cm ²: 6 shifts of 4 hours
o 2,501 to 3,000 g / cm ²: 8 shifts of 3 hours.
2.2.7.6 Aggregation of the wage allowances for special works
```

### fps-employment-posting-sheet-pc124-en p-d462fa77aca15a4ce58f3444 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 4. In certain cases, the wage allowances referred to by the Articles 2 and 3 may be merged.
Merging the allowances is however not possible for the activities mentioned in the same section.
Moreover, merging of the wage allowances may not lead to a total amount that exceeds 50% of the
normal wage.
Just as it is the case for the Articles 2 and 3, given the particular nature of these activities, these wage
allowances are only due for the time during which the activities referred are actually performed.
2.2.7.7 Validity
This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period
2.2.8 Specific allowances in companies that produce and / or supply ready-mixed
concrete
CLA of 26 June 2006 (80435) (R.D.18/05/2008 - B.O.G.03/07/2008)
amended by the CLA of 8 October 2009 (96323) (R.D.13/06/2010 - B.O.G.20/08/2010)
2.2.8.1 Scope
```

### fps-employment-posting-sheet-pc124-en p-ebd8c5efc7ba1245654f3f0d (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 1.This CLA applies to:
1. the blue collar workers employed by companies producing and / or supply ready-mixed
concrete;
2. the employers who employ blue collar workers referred to under 1 °.
JC 124 21
Latest modification: 13/10/2026
2.2.8.2 Organisation and
```

### pc124-wage-scales-cao-binding-2015-04-10 p-99713c8655cb1befaf26bedd (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 10. Het minimum uurloon voor de studenten die tewerkgesteld zijn in het kader van een overeenkomst voor studenten, bedoeld bij titel VII van de wet van 3 juli 1978 op de arbeidsovereenkomsten, wordt per 1 juli 2014 als volgt vastgesteld, ongeacht de periode van tewerkstelling :
- voor de studenten die een bouwopleiding volgen : 9,775 EUR;
- voor de overige studenten : 8,967 EUR.
Deze uurlonen worden ieder jaar per 1 juli geïndexeerd. Het nieuwe minimumloon is gelijk aan het basisbedrag vermenigvuldigd met het nieuwe indexcijfer en gedeeld door het aanvangsindexcijfer.
Voor de toepassing van het 2de lid wordt verstaan onder :
- "basisbedrag" : het bedrag geldig op 1 juli 2014;
- het "nieuwe indexcijfer" : het gemiddelde van de viermaandelijkse gezondheidsindexcijfers voor april en mei van het jaar waarin de aanpassing gebeurt;
- het "aanvangsindexcijfer" : 100,61.
HOOFDSTUK VII. - Geldigheidsduur
```

### pc124-wage-scales-cao-binding-2015-04-10 p-069a7d65cf9989efc6ed0de6 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 11. Deze collectieve arbeidsovereenkomst treedt in werking op 1 juli 2014 en vervangt de hoofdstukken 2, 5, 6, 7 en 8 van de collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoorwaarden (registratienummer : 106851/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-wage-scales-cao-binding-2015-04-10 p-6926ea9932cf28451ca813cd (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 12. In afwijking op artikel 11, 1ste lid heeft artikel 8, 3de lid van deze overeenkomst pas uitwerking nadat een koninklijk besluit in uitvoering van artikel 19 van de arbeidswet van 16 maart 1971 werd genomen op verzoek van het paritair comité.
Gezien om te worden gevoegd bij het koninklijk besluit van 10 april 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-cao-2014-06-12-board-lodging p-cf93a8d426df4a629ab9b45f (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 7. De werkgever neemt de kosten op zich die Article 7. L'employeur prend à sa charge les frais
verbonden zijn aan de persoonlijke kaart voor het liés à la carte personnelle pour l'utilisation du tachy-
gebruik van de tachograaf. Indien de betrokken ar- graphe. Si l'ouvrier concerné quitte volontairement
beider binnen de 5 jaar de onderneming verlaat of l'entreprise ou est licencié pour motif grave dans les
ontslagen wordt om dringende redenen, dan dient hij 5 ans, il doit alors rembourser une partie de ces frais
een deel van deze kost (pro rata temporis) terug te à l'employeur (proportionnellement au temps écoulé).
betalen.
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Durée de validité
```

### pc124-cao-2014-06-12-board-lodging p-698215664c3a50b2aa2e7747 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 8. Deze CAO treedt in werking op 1 juli 2014 Article 8. La présente CCT entre en vigueur le
en vervangt de hoofdstukken 11, 14, 16 en 17 van de 1er juillet 2014 et remplace les chapitres 11, 14, 16
CAO van 13 oktober 2011 betreffende de et 17 de la CCT du 13 octobre 2011 relative aux
arbeidsvoorwaarden (registratienummer: 106851/C0/ conditions de travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Diverse arbeidsvoorwaarden - CAO - 12/06/2014 - CCT - Conditions de travail diverses - 4
```

### pc124-cao-2014-06-12-travel-costs p-e2915084e2999628771dc720 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 10. De ondernemingen werken op Article 10. Les entreprises établissent un plan de
bedrijfsniveau een mobiliteitsplan uit in overleg met mobilité au niveau de l'entreprise en concertation
de syndicale delegatie en de werknemers. avec la délégation syndicale et les travailleurs.
De werkgever zal de principes opstellen voor het L'employeur établira les principes pour le transport
vervoer van de arbeiders naar de bouwplaatsen, des ouvriers vers les chantiers, en tenant compte
Tegemoetkoming in de reiskosten — CAO — 12/06/2014— CCT — Intervention dans les frais de déplacement — 4
waarbij zal rekening gehouden worden met volgende des éléments suivants: l'emplacement du chantier, le
elementen: de plaats van de bouwplaats, de lieu de résidence des ouvriers et les compétences
woonplaats van de arbeiders en de competenties nécessaires sur le chantier.
nodig op de bouwplaats.
```

### pc124-cao-2014-06-12-travel-costs p-898cb4f327f3aeec17cd45a1 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 11. Deze CAO treedt in werking op 1 juli Article 11. La présente CCT entre en vigueur le
2014 en vervangt hoofdstuk 15 van de CAO van 13 ler juillet 2014 et remplace le chapitre 15 de la CCT
oktober 2011 betreffende de arbeidsvoorwaarden du 13 octobre 2011 relative aux conditions de travail
(reg istratienummer: 106851/C0/1240000). (numéro d'enregistrement: 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties, moyen-
in achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aangetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Paritair Comité voor het Bouwbedrijf.
Tegemoetkoming in de reiskosten — CAO — 12/06/2014 — CCT — Intervention dans les frais de déplacement —5
Barème A: Ouvriers qui se déplacent par chemin de fer
Barema A: Arbeiders die met de trein reizen
(valable à partir du / geldig vanaf 01.07.2014)
Distance Déplacement Indemnité Distance Déplacement Indemnité
en km quotidien de mobilité en km quotidien de mobilité
```

### pc124-cao-2014-06-12-travel-costs p-cb953e0223bae1ca12747afc (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Carte train Montant journalier Carte train Montant journalier
hebdomadaire hebdomadaire
10,00 39 35,50 3,3930
2 10,00 40 37,00 3,4800
3 10,00 41 37,00 3,5670
4 10,90 42 37,00 3,6540
5 11,70 0,4350 43 39,00 3,7410
6 12,50 0,5220 44 39,00 3,8280
7 13,20 0,6090 45 39,00 3,9150
8 14,00 0,6960 46 41,00 4,0020
9 14,70 0,7830 47 41,00 4,0890
10 15,50 0,8700 48 41,00 4,1760
11 16,20 0,9570 49 43,00 4,2630
12 17,00 1,0440 50 43,00 4,3500
13 17,70 1,1310 51 43,00 4,4370
14 18,50 1,2180 52 44,00 4,5240
15 19,20 1,3050 53 44,00 4,6110
16 20,00 1,3920 54 44,00 4,6980
17 20,70 1,4790 55 45,50 4,7850
18 21,50 1,5660 56 45,50 4,8720
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-ae0c654c1f1a29d990439f52 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 10. A l’article 14 de la convention collective de travail du Art. 10. In artikel 14 van de collectieve arbeidsovereenkomst van
25 juin 2009 - Octroi d’une prime à la formation, la date du 25 juni 2009 - Toekenning van een opleidingspremie, wordt datum
31 décembre 2013 est remplacée par ″31 décembre 2017″. 31 december 2013 door ″31 december 2017″ vervangen.
CHAPITRE V. — Dispositions finales HOOFDSTUK V. — Slotbepalingen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-aad22f4b428cc007967513b0 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 11. Cette convention collective de travail est conclue pour une Art. 11. Deze collectieve arbeidsovereenkomst wordt gesloten voor
durée déterminée. Elle entre en vigueur le 1er janvier 2014 et expire le een bepaalde duur. Ze treedt in werking op 1 januari 2014 en verstrijkt
31 décembre 2017. op 31 december 2017.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[2015/200998] [2015/200998]
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux suppléments gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
de salaires (1) de loontoeslagen (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-903b1e9eb15ce8d0a59f77f6 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-99bd15ab06a6e7227a7487f4 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24699
CHAPITRE IV. — Convention collective de travail du 25 juin 2009 HOOFDSTUK IV. — Collectieve arbeidsovereenkomst van 25 juni 2009
Octroi d’une prime à la formation Toekenning van een opleidingspremie
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-07dc62f8c19c9365ba773406 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014,
paritaire de la construction, relative aux suppléments de salaires. gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
loontoeslagen.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-29b88c4a09599f34b1290995 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de Art. 2. De minister bevoegd voor Werk is belast met de uitvoering
l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 10 avril 2015. Gegeven te Brussel, 10 april 2015.
PHILIPPE FILIP
Par le Roi : Van Koningswege :
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Suppléments de salaires Loontoeslagen
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123049/CO/124) onder het nummer 123049/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-3a06133e552139c674bdb00f (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
24700 MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD
CHAPITRE II. — Suppléments de salaire pour travaux spéciaux HOOFDSTUK II. — Loonbijslagen voor bijzondere werken
I. Travaux pour l’exécution desquels les ouvriers sont exposés à I. Werken bij de uitvoering waarvan de arbeiders gevoelens van
éprouver des sentiments d’insécurité, d’appréhension, d’inquiétude, onzekerheid, vrees, onrust, kunnen ondervinden, in weerwil van de
en dépit des mesures de sécurité prises getroffen veiligheidsmaatregelen
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-4e02ea4cd78163852cdb8e4c (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 7. Les heures prestées la nuit entre 22 et 6 heures sont payées à Art. 7. ’s Nachts gepresteerde uren tussen 22 en 6 uur worden
raison de 125 p.c. du salaire. betaald tegen 125 pct. van het loon.
Dans ce cas également, il est accordé une demi-heure d’interruption In dit geval wordt er eveneens een half uur dienstonderbreking voor
du travail sans perte de rémunération, destinée à la prise d’un repas. schafttijd toegekend, zonder loonverlies.
Pour les travaux subissant l’influence des marées (tels que les travaux Voor de werken die de invloed van de getijden ondergaan (zoals
aux digues et aux brise-lames), les heures prestées le matin entre 6 et werken aan dijken en golfbrekers), worden de ’s ochtends tussen 6 en
7 heures et les heures prestées le soir, entre 18 et 22 heures sont payées 7 uur en ’s avonds tussen 18 en 22 uur gepresteerde uren betaald tegen
à raison de 115 p.c. du salaire. 115 pct. van het loon.
Cette disposition ne peut toutefois pas entraîner la réduction de ce Deze bepaling mag echter niet tot gevolg hebben dat het bedrag
que l’employeur octroyait jusqu’ici en application de dispositions vermindert van hetgeen de werkgever tot hiertoe in het kader van de
propres à l’entreprise. beschikkingen eigen aan de onderneming, toekende.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-d7fb04535dfe3b853a1fb17b (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres X, XII et XIII de la convention 1 juli 2014 en vervangt de hoofdstukken X, XII en XIII van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer: 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeids-
Commission paritaire de la construction. overeenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
*
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
[C − 2015/12066] [C − 2015/12066]
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-fd58d9118fc006509f5857f0 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative à la modernisa- gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
tion du droit du travail et la modification de différentes conven- de modernisering van het arbeidsrecht en wijziging van verschil-
tions collectives de travail relatives à l’organisation du temps de lende collectieve arbeidsovereenkomsten over arbeidstijdorganisa-
travail dans les entreprises qui ressortissent à la Commission tie in de ondernemingen die ressorteren onder het Paritair Comité
paritaire de la construction (1) voor het bouwbedrijf (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-33a8a433b17da8ccb8efe4e3 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 2. Sans préjudice des dispositions impératives du Règlement Art. 2. Onverminderd de dwingende bepalingen van het Algemeen
Général pour la Protection du Travail, du Codex sur le bien-être au Reglement voor de Arbeidsbescherming, de codex over het welzijn op
travail et de la loi du 4 août 1996 sur le bien-être et ses arrêtés het werk en de welzijnswet van 4 augustus 1996 en haar uitvoerings-
d’exécution, qui imposent des obligations aux ouvriers, la responsabi- besluiten, die verplichtingen opleggen aan de arbeiders, is de werkge-
lité d’assurer la sécurité du travail incombe à l’employeur. ver verantwoordelijk voor de arbeidsveiligheid.
En cela il est aidé par le service de prévention et de protection au Hierbij wordt hij bijgestaan door de dienst voor bescherming en
travail et, s’il y en a une, par la délégation syndicale. preventie op het werk en door de vakbondsafvaardiging, indien er
één is.
Les suppléments de salaires prévus au présent article ne sont pas De in dit artikel bedoelde loonbijslagen zijn dus niet bestemd tot
destinés à compenser le danger qu’il y aurait à effectuer les prestations compenseren van het gevaar dat eventueel bestaat bij de uitvoering van
en cause. de betrokken prestaties.
En effet, toutes précautions et mesures appropriées doivent toujours Alle voorzorgsmaatregelen en aangepaste maatregelen moeten immers
être prises pour que le travail puisse s’effectuer dans les conditions de steeds getroffen zijn om de uitvoering van het werk mogelijk te maken
sécurité et de protection suffisante. in omstandigheden die voldoende veiligheid en bescherming waar-
borgen.
Il n’en reste pas moins qu’en raison des caractéristiques propres à Het blijft niettemin waar dat het, wegens de bijzondere omstandig-
l’exécution de certaines tâches, il soit justifié d’y attacher un supplé- heden waarin bepaalde taken moeten uitgevoerd worden, gerechtvaar-
ment de salaire parce que les ouvriers ont à compter avec des digd is hiervoor een loonbijslag uit te keren aangezien de arbeiders af
contraintes ou des émotions résultant de circonstances sortant de te rekenen hebben met spanningen of emoties verbonden aan buiten-
l’ordinaire. gewone omstandigheden.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b43fada2203d1ffa2198c653 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
En conséquence, ces suppléments de salaires sont uniquement dus Deze loonbijslagen zijn bijgevolg enkel verschuldigd over de tijd
pour le temps pendant lequel les ouvriers sont occupés à des travaux waarin de arbeiders bezig zijn met de hierna nader omschreven
tels qu’ils se trouvent détaillés ci-après : werken :
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Réparation de couvertures en ardoises (naturelles ou artificielles) ou Herstelling van leidaken (natuurlijke of kunstmatige) of pannen-
en tuiles sur des toitures normales situées à un niveau minimum de daken op normaal dakwerk gelegen op minimum 20 m hoogte wanneer
20 mètres au-dessus du sol, quand il n’y a pas de corniche de er kroonlijsten ontbreken ........................................................................... 10
base .............................................................................................................. 10
Peinture de charpentes métalliques et de pylônes à une hauteur de 15 Schilderen van metalen gebinten en pylonen op een minimum van
mètres au minimum ................................................................................... 10 15 m hoogte ................................................................................................. 10
Travaux avec coffrage glissant continu à moins de 25 mètres de Werken met continu glijbekisting op minder dan 25 m hoogte .... 10
hauteur .......................................................................................................... 10
Travaux d’égouts et autres canalisations exécutés en tranchées Rioleringswerken en andere leidingen uitgevoerd in nauwe sleuven
étroites d’au moins 1,70 mètres de profondeur .................................... 10 met een diepte van ten minste 1,70 m .................................................... 10
Travaux en galeries : travaux de percement jusqu’à l’achèvement des Werken in galerijen: doorboringswerken tot bij de voltooiing van de
installations provisoires d’éclairage et de ventilation et que soit assurée voorlopige verlichtings- en ventilatieinstallaties en tot dat de veilig-
la sécurité conformément au Règlement général pour la Protection du heid, overeenkomstig het algemeen reglement voor de arbeidsbescher-
Travail ........................................................................................................... 10 ming, is gewaarborgd ................................................................................ 10
Préposés aux machines enripant des roches lorsque le travail doit être Bedienaars van rots-ripmachines als het werk in moeilijke omstan-
exécuté dans des conditions difficiles (talus rocheux et conditions digheden moet worden uitgevoerd (rotsachtig talud en gevaarlijke
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-f28ab27064dec2a14d508d13 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
d’exécution dangereuses) .......................................................................... 10 werkomstandigheden) ............................................................................... 10
Travail à la toupie ................................................................................... 15 Het werk aan de topmachine ............................................................... 15
Revêtements neufs de flèches de tours et dômes ............................. 25 Nieuwe bekledingen van torenspitsen en koepeldaken ................ 25
Construction et réparation de flèches de tours ................................. 25 Bouwen en herstellen van torenspitsen .............................................. 25
Travaux de démolition des immeubles dont la stabilité est compro- Slopingswerken aan gebouwen die in wankele toestand
mise ............................................................................................................... 25 verkeren ....................................................................................................... 25
Travaux dans l’enceinte ou aux bâtiments des raffineries de pétrole en Werken in de omheining of aan gebouwen van in werking zijnde
activité (on entend par ″enceinte des raffineries de pétrole″ le lieu où il petroleumraffinaderijen (onder ″omheining van petroleumraffinade-
y a danger et où des précautions spéciales sont imposées en raison de rijen″ wordt verstaan de plaats waar gevaar bestaat of waar speciale
ce danger) et travaux dans la zone chaud d’une centrale voorzorgsmaatregelen wegens gevaar opgelegd zijn), en werken in de
nucléaire ....................................................................................................... 25 warme zone van kerncentrales ................................................................ 25
Etant donné que les installations des raffineries de pétrole et des Gezien de installaties van de petroleumraffinaderijen en kerncentra-
centrales nucléaires sont différentes de région à région, il est convenu les verschillen van streek tot streek, wordt overeengekomen dat de
que les différentes possibilités d’interprétation susceptibles de surgir verschillende interpretatiemogelijkheden, die eventueel kunnen oprij-
entre les organisations locales de travailleurs et des employeurs zen tussen de plaatselijke werknemers- en werkgeversorganisaties,
devront être examinées en commun par celles-ci. Il est demandé de samen door dezen dienen onderzocht. Gevraagd wordt de bijslag van
considérer ce supplément de 25 p.c. comme un maximum. En aucun 25 pct. als een maximum te beschouwen. In ieder geval kan deze bijslag
cas, le supplément ne pourra être inférieur à 15 p.c. A défaut d’un nooit minder dan 15 pct. bedragen. Bij ontstentenis van een plaatselijk
accord d’interprétation sur le plan local, la procédure de conciliation interpretatievergelijk wordt de normale verzoeningsprocedure inge-
normale est instaurée à la demande de la partie la plus diligente. steld op verzoek van de meest gerede partij.
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-b5a540f7fc67f963490559fc (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Travaux effectués par les ″peigneurs de rochers″ à partir de 15 mètres Werken uitgevoerd door de ″rotskammers″ vanaf 15 meter hoogte in
de vide .......................................................................................................... 25 de ruimte ...................................................................................................... 25
Construction de cheminées d’usine .................................................... 40 Bouwen van fabrieksschoorstenen ...................................................... 40
Ce supplément de salaire est accordé aux ouvriers dont la spécialité Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd
est la construction de cheminées d’usine, à l’exclusion de ceux zijn in de bouw van fabrieksschoorstenen met uitzondering van hen die
travaillant au sol. op de grond tewerkgesteld zijn.
Réparations en recherche effectuées aux revêtements de flèches de Herstellingen in opzoeking uitgevoerd aan de bekleding van toren-
tours et dômes ............................................................................................. 50 spitsen en koepels ....................................................................................... 50
MONITEUR BELGE — 06.05.2015 − Ed. 2 — BELGISCH STAATSBLAD 24701
Renouvellement des couvertures de flèches de tours et dômes, Vernieuwing van dakbedekkingen van torenspitsen en koepels,
lorsqu’il n’y a pas de corniche de base .................................................. 50 wanneer er kroonlijsten ontbreken .......................................................... 50
Réparations de cheminées d’usine ...................................................... 50 Herstellingen van fabrieksschoorstenen ............................................. 50
Ce supplément de salaire est accordé aux ouvriers dont la spécialité Deze loonbijslag is toegekend aan de arbeiders die gespecialiseerd
est la réparation de cheminées d’usine, à l’exclusion de ceux travaillant zijn in het herstellen van fabrieksschoorstenen met uitzondering van
au sol. hen die op de grond tewerkgesteld zijn.
Pose, enlèvement et entretien de coqs d’église ............................... 100 Plaatsen, wegnemen en onderhouden van torenhanen ............... 100
Pose et réparations de couvertures sur châssis à molettes ........... 100 Plaatsen en herstellingen van dakbekledingen op rollend
raam ........................................................................................................... 100
Construction de réfrigérants en béton monolithe : Bouwen van koeltorens in monolietbeton :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-6c08e612312e2041214b4815 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
La hauteur est toujours calculée à partir du radier. De hoogte wordt altijd berekend van de funderingsplaat af.
Travaux de gros œuvre (immeubles-tours et buildings) effectués en In de hoogte uitgevoerde ruwbouwwerken (toren- en flatgebouwen),
hauteur, si celui qui les exécute se trouve directement au-dessus du wanneer degene die deze werken uitvoert zich rechtstreeks in de
vide : ruimte bevindt :
- travaux à hauteur de 25 à 40 mètres ................................................ 10 - werken op een hoogte van 25 tot 40 meter .................................... 10
- travaux à hauteur de 40 à 60 mètres ................................................ 20 - werken op een hoogte van 40 tot 60 meter .................................... 20
- travaux à hauteur de 60 à 80 mètres ................................................ 30 - werken op een hoogte van 60 tot 80 meter .................................... 30
- travaux à hauteur de 80 mètres et plus ........................................... 40 - werken op een hoogte van 80 meter en hoger ............................... 40
Le placement et l’enlèvement d’échafaudages : Het oprichten en het afbreken van steigers:
- au-dessus de 10 mètres de vide ........................................................ 10 - meer dan 10 meter in de ruimte ....................................................... 10
- au-dessus de 15 mètres de vide ........................................................ 25 - meer dan 15 meter in de ruimte ....................................................... 25
Pour le métier de plafonnage seulement : travail aux corniches, sur Alleen voor stukadoorswerk : werken aan dakgoten, op hangladders,
échelles, passerelles, ponts et échafaudages suspendus ...................... 10 hangende loopplanken, hangbruggen en hangsteigers ....................... 10
Pour les peintres : le travail aux corniches à l’aide de l’échelle à Voor de schilders : het werk aan dakgoten met behulp van de
crochet dite ″échelle à corniche″, la dite corniche se trouvant à haakladders, ″dakgootladder″ genaamd waarbij genoemde dakgoot
minimum 15 mètres du sol ....................................................................... 10 zich ten minste 15 meter boven de grond bevindt .............................. 10
Pour les plombiers-zingueurs seulement : travaux aux corniches Voor de loodgieters-zinkbewerkers alleen : werken aan dakgoten in
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-167b1a9f743ac0ebbba20037 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
au-dessus du vide et à plus de 15 mètres de hauteur pour autant de ruimte en meer dan 15 meter hoog voorzover de arbeiders zich
que les ouvriers se trouvent sur des échelles suspendues, bevinden op hangladders, hangende loopplanken, hangbruggen of
des passerelles suspendues, des ponts suspendus ou des échafaudages hangsteigers ................................................................................................. 10
suspendus ..................................................................................................... 10
Les travaux exécutés dans les corniches sont exclus. Werken in de dakgoten zijn uitgesloten.
Les suppléments de salaires pour le placement et l’enlèvement De loonbijslagen voor het oprichten en het afbreken van steigers
d’échafaudages au-dessus de 15 mètres de vide et pour le travail aux meer dan 15 meter in de ruimte en voor werken aan dakgoten op
corniches, sur échelles, passerelles, ponts et échafaudages suspendus ne hangladders, hangende loopplanken, hangbruggen en hangsteigers zijn
sont pas applicables aux travaux exécutés par des ouvriers couvreurs. niet van toepassing voor de werken uitgevoerd door de dakdekkers.
Les pourcentages indiqués doivent être calculés sur le salaire De aangeduide percentages moeten berekend worden op het rege-
conventionnel et ne doivent être payés qu’aux seuls ouvriers travaillant lingsloon en hoeven slechts uitbetaald te worden aan de arbeiders die
aux diverses hauteurs citées et pour les heures consacrées à ces travaux. werken op de verschillende aangeduide hoogten en voor de uren die
aan deze werken besteed worden.
II. Travaux insalubres, incommodes ou pénibles II. Ongezonde, hinderlijke of lastige werken
```

### pc124-wage-supplements-cao-binding-2015-04-10 p-66bcf6b3bc44746783360b19 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 3. Comme pour l’article 2, c’est en raison de la nature spéciale Art. 3. Zoals voor artikel 2 zijn de aangegeven loonbijslagen wegens
de ce genre de prestations que les suppléments de salaires indiqués ne de bijzondere aard van deze werken alleen maar verschuldigd voor de
sont dus que pour le temps pendant lequel les travaux en cause sont tijd waarin bedoelde werken worden uitgevoerd.
réellement effectués.
A. Liste des travaux insalubres A. Lijst der ongezonde werken
Supplément de salaire à accorder p.c. Toe te kennen loonbijslag pct.
Travail au chalumeau à gaz ou à l’arc électrique sur métaux ayant été Werken met de steekvlam met gas of met elektrische boogvlam op
peints, galvanisés ou plombés .................................................................. 10 geschilderde, gegalvaniseerde of verloodde metalen .......................... 10
Travaux de peinture au pistolet et de vaporisation ......................... 10 Pistoolschilderwerken en verstuivingwerken .................................. 10
Travail au pistolet dans les travaux de plafonnage ......................... 10 Het werk met pistool in de stukadoorwerken ................................. 10
Nettoyage au jet de sable ...................................................................... 10 Reinigen met zandstralen ...................................................................... 10
Travail effectué par les ouvriers affectés à l’épandage à la lance de Werk uitgeoefend door arbeiders die met de spuit koolwaterstof-
produits hydrocarbonés (goudron ou bitume) sous forme liquide et houdende producten (teer of bitumen) in de vorm van vloeistof en
sous pression ou qui sont en contact direct avec ces produits .......... 10 onder druk spreiden, of die rechtstreeks in contact komen met die
producten ..................................................................................................... 10
Travail à la disqueuse si le travail est fait de manière continue Het werken met een snijschijf als tenminste 1 uur lang ononder-
pendant au moins 1 heure d’affilée ......................................................... 10 broken wordt gewerkt ............................................................................... 10
Vidage des sacs de ciment dans la bétonnière ............................... 12,5 Het uitgieten van zakken cement in de betonmolen .................... 12,5
Manipulation du ciment en vrac lorsqu’il n’y a pas d’installations Behandeling van los cement wanneer er geen speciale installaties zijn
spéciales et que l’ouvrier est sérieusement exposé aux poussières de en de arbeider ernstig blootgesteld is aan stuivend cement ........... 12,5
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-2e0e9c2149be74c81b5839dc (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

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
Belgisch Staatsblad
Inhoudstafel van 11 oktober 2012
Numac : 2012012040
2012012040
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-d48b0ff3e2349efc67b77c9a (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
20 SEPTEMBER 2012. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-conditions-cao-2011-binding-2012-09-20-a p-f570259461c14d93bcf677e9 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 13 oktober 2011, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de arbeidsvoorwaarden.
```

### collective-agreements-act-1968 p-a3ad05756a53178d34f9bc2b (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 18.[1 § 1. De overeenkomst, de toetreding van een organisatie of een werkgever tot de overeenkomst en de opzegging van een overeenkomst voor onbepaalde tijd of van een overeenkomst voor bepaalde tijd met verlengingsbeding, worden neergelegd bij de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
De neerlegging van een overeenkomst, toetreding of opzegging, op papier opgemaakt en ondertekend met de handgeschreven handtekening, moet gebeuren bij de Griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen, via post of aanbieding ter Griffie.
De neerlegging van een overeenkomst, toetreding of opzegging die werd ondertekend met de elektronische handtekening, zoals bepaald in artikel 2, § 1, tweede lid, punt 6, moet gebeuren op elektronische wijze op de door de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg op haar website gepreciseerde manier.
§ 2. De neerlegging wordt geweigerd, wanneer de overeenkomst niet voldoet aan het bepaalde in de artikelen 13, 14 en 16.
§ 3. De Koning regelt alle nadere modaliteiten van de neerlegging.]1
----------
(1)<KB 37 2020-06-24/10, art. 2, 030; Inwerkingtreding : 01-03-2020>
AFDELING III. _ BINDING.
```

### collective-agreements-act-1968 p-384076158ee5caffb9ca3388 (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 19. De overeenkomst is bindend voor :
1. de organisaties die ze hebben aangegaan en de werkgevers die lid van die organisaties zijn of de overeenkomst hebben aangegaan, vanaf de datum van inwerkingtreding;
2. de organisaties en werkgevers die tot de overeenkomst toetreden en de werkgevers die lid van die organisaties zijn, vanaf de toetreding;
3. de werkgevers die lid worden van een gebonden organisatie, vanaf de datum van hun lidmaatschap;
4. alle werknemers van een gebonden werkgever.
```

### collective-agreements-act-1968 p-f7af872a5b2e30a00d83a99b (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 20. Wanneer een onderneming geheel of gedeeltelijk wordt overgedragen, moet de nieuwe werkgever de overeenkomst die de vroegere werkgever bond, eerbiedigen totdat zij ophoudt uitwerking te hebben.
```

### collective-agreements-act-1968 p-7e368a41bca44b22b1a24544 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 25. Van een in een paritair orgaan gesloten overeenkomst wordt het onderwerp, de datum, de duur, de werkingssfeer en de plaats van neerlegging bekendgemaakt door een bericht in het Belgisch Staatsblad.
Wordt eveneens door een bericht in het Belgisch Staatsblad bekendgemaakt, de opzegging van een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding.
```

### collective-agreements-act-1968 p-a697d61c3b1144682431b98f (cited by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 26. Van een in een paritair orgaan gesloten overeenkomst zijn de bedingen die verband houden met de individuele betrekkingen tussen werkgever en werknemer, bindend voor alle andere werkgevers en werknemers dan de bij artikel 19 bedoelde die behoren tot het ressort van het paritair orgaan en voor zover zijvallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald, tenzij in de individuele arbeidsovereenkomst schriftelijk een met de overeenkomst strijdig beding is opgenomen.
Deze bepaling is van toepassing vijftien dagen na de bekendmaking bedoeld in artikel 25, eerste lid.
(De in het paritair orgaan gesloten overeenkomst is niet vatbaar voor vernietiging door de Raad van State, afdeling administratie, als bedoeld in artikel 14, eerste lid, van de op 12 januari 1973 gecoördineerde wetten op de Raad van State.) <W 1991-07-20/31, art. 107, 004; Inwerkingtreding : 1991-08-11>
```

### collective-agreements-act-1968 p-37886b99f618efb80ac3e3f7 (context by lk-d03882f8-bb29-492e-a7de-9e1d0e1bcd09)

```text
Art. 27.[1 Bij overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37 blijven de daarin gesloten overeenkomsten bindend voor de werkgevers en werknemers die vóór die overgang eronder vielen, totdat het paritair comité of subcomité waaronder zij na die overgang ressorteren, de toepassing van de in zijn schoot geldende overeenkomsten op die werkgevers en werknemers heeft geregeld.
Voor de toepassing van het eerste lid wordt bedoeld met:
"overgang van een paritair comité of subcomité naar een ander paritair comité of subcomité ingevolge een koninklijk besluit in de zin van de artikelen 35 en 37": de overgang naar een ander paritair comité of subcomité ingevolge de wijziging van de werkingssfeer van een paritair comité of subcomité of ingevolge de oprichting of de opheffing van een paritair comité of subcomité.
Het eerste lid is eveneens van toepassing op de werkgevers en de werknemers waarvan de overgang van een paritair comité of van een paritair subcomité naar een ander paritair comité of paritair subcomité heeft plaatsgevonden tussen 15 februari 2018 en 31 december 2022.]1
----------
(1)<W 2022-12-26/27, art. 4, 034; Inwerkingtreding : 01-01-2023>
AFDELING V. _ ALGEMEEN VERBINDEND VERKLARING.
```

### fps-employment-posting-sheet-pc124-en p-1d5b285dd64e15ecd5b38c1c (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
and welders;
e) in the enterprises engaged in plastering, cementing and jointing work and those employing
ornementists and staff workers: the skilled blue collar workers known as “plasterers-copyists
of mouldings "and " simili- plasterers". Under "copyist of mouldings" are to be understood the
blue collar workers having the necessary competence to copy the mouldings themselves and
to execute them and to do all that is needed to do so.
f) the enterprises for demolition and / or removal of asbestos or asbestos-containing materials:
the blue collar workers capable of preparing the workshop all by themselves.
```

### fps-employment-posting-sheet-pc124-en p-d2868f06c25eb3f900be961d (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 11. The degree of professionalism of the blue collar workers who perform certain tasks or
functions specific to the work with ready-mixed concrete.
The activities and functions of the blue collar workers engaged in preparing or transporting the ready-
mixed concrete and in maintenance shall be paid at the rate that suits their qualification.
JC 124 10
Latest modification: 13/10/2026
Art.11bis. The provisions concerning the division into categories for workers engaged in the
demolition and/or removal of asbestos or materials containing asbestos also apply to workers
engaged in the processing and removal of weakly-bound asbestos waste.
2.1.3 Assessment of professional competence
```

### fps-employment-posting-sheet-pc124-en p-f713545b5b1871805a26fa26 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Art. 12. Only the employer shall assess the degree of professionalism of each worker he employs. The
employer shall also determine the corresponding wages on the basis of the scale of the control
wages.
2.1.4 Lower managerial staff
2.1.4.1 The foremen.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-5d3c72d6230f9f5f9e269a01 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
sector van het bouwbedrijf secteur de (a construction.
De nieuwkomers die binnen het jaar na Les nouveaux entrants qui dans l'année suivant
cao Arbeiderscategorieën - 20/01/2022 - CCT Catégorie d'ouvriers-1
aanwerving niet werden ingeschreven in een l'engagement n'ont pas été inscrits à une formation
opleiding om het bedoelde persoonscertificaat te afin d'obtenir le certifcat de personne visé, passent
halen, gaan na 1 jaar automatisch over naar automatiquement après 1 ans dans la catégorie "
ceieqotte tl A" A»
Commentaar: Commentaire:
In uitvoering van het sectoraal akkoord 2021-2022 En exécution de l'accord sectoriel 2021-2022, les
geven de ondertekende sociale partners de partenaires sociaux signataires chargent
opdracht aan Constructiv een standaard Constructiv avec l'élaboration d'un formulaire
evaluatieformulier op te maken, te bekrachtigen standard d'évaluation, à valider par le groupe de
door de werkgroep asbest tegen uiterlijk 31 maart travail amiante pour le 31 mars 2022 au plus tard.
2022.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-9275227a0b851ddee03343ee (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 4. Hoofdstuk 2 van de voormelde cao van Article 4. Le chapitre 2 de la CCT du 12 juin 2014
12 juni 2014 wordt aangevuld met een artikel 11bis précitée est complété avec un article 11 bis rédigé
luidende als volgt: comme suit:
"Artikel 11bis. De bepalingen over de indeling in "Article 11bis. Les dispostions concernant la
categorieën wat betreft de arbeiders tewerkgesteld répartition en catégories en ce qui concerne les
aan de afbraak en/of verwijderdering van asbest of ouvriers occupés à la démolition et/ou retrait
van asbesthoudende materialen, zijn eveneens d'amiante ou de matériaux contenant de l'amiante,
van toepassing op de arbeiders actief in de sont également d'application aux ouvriers actifs
verwerking en het afvoeren van zwak gebonden dans le traitement et le retrait des déchets
asbestafval. ss d'amiante faiblement lié. »
Hoofdstuk 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2022-01-20-worker-categories-amendment p-30efff3526f54986a3bf4401 (cited by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 5. Deze cao treedt in werking op Article 5. Cette CCT entre en vigueur le
1 december 2021. 1er décembre 2021.
Zij heeft dezelfde geldigheidsduur en Sa durée de validité et ses modalités de
opzegmodaliteiten als de voormelde cao van 12 dénonciation sont identiques à celles de la CCT
juni 2014 betreffende de arbeiderscategorieën die précitée du 12 juin 2014 relative aux catégories
zij wijzigt. d'ouvriers.qu'elle modifie.
```

### pc124-cao-2022-01-20-worker-categories-amendment p-6d62e17a1c752ed7f0b250e7 (context by lk-e9100432-4505-45e0-8f68-dbe1270807b8)

```text
Artikel 6. De arbeiders bedoeld in artikel 3 van Article 6. Les ouvriers visés à t'article 3 de la
deze cao die in dienst zijn op de datum van présente CCT qui sont en service à la date de
inwerkingtreding van deze cao, en die het l'entrée en vigueur de cette CCT, et qui n'ont
bedoelde persoonscertificaat nog niet behaald encore obtenu le certificat de personne visé,
hebben, dienen vóór 1 april 2023 ingeschreven te doivent être inscrits avant le 1er avril 2023 dans
worden in een opleiding om dit persoonscertificaat une formation afin d'obtenir ce certificat de
te halen, zoniet gaan zij op dat ogenblik personne, sinon ils passent automatiquement à ce
automatisch over naar categorie II A. moment à la catégorie II A.
cao Arbeiderscategorieën - 20/01/2022 - CCT Catégorie d'ouvriers - 2
```

