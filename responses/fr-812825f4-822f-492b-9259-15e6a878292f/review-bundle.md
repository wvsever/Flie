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
  "seconds": 10.5,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.5,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 }
]
```

## lk-cd2b9dbb-d6db-4063-b8f9-0933303b8ff0

- inputSha256: `ae74d17e876db8209b11f7c7e63f99f87bace16b381393d39209e832bc26cda3`
- dependencyDigests: `{"lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9": "16c1007347ce0c5d07c97018c000c8f914f70a92a5a409a04617dafb86d3d7c1"}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cd2b9dbb-d6db-4063-b8f9-0933303b8ff0","kind":"deadline","title":"Temporary Work Act, art. 8, § 4: three months before the storage period ends, the agency worker is asked by registered letter what should happen to the stored contract","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The provider of the electronic archiving service or the temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Asks the agency worker by registered dispatch what should be done with the stored copy of the electronically signed contract.","evidenceIds":["e1"]},"conditions":[{"text":"If the agency worker wishes it, the provider or the agency transfers the document in a readable and usable form to the non-profit association SIGeDIS, which takes over the archiving.","evidenceIds":["e2"]}],"timing":[{"text":"Three months before the end of the storage period, which lasts at least until five years after the end of the contract.","evidenceIds":["e1","e3"]},{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e4"]}],"limitations":["What happens if the agency worker does not answer is not stated in § 4.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only the question to the worker before the storage period ends (§ 4, first and second paragraphs).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: the question to the worker before the storage period ends (§ 4, first and second paragraphs)."},{"type":"DEPENDS_ON","target":"lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9","evidenceIds":["e1"],"note":"Presupposes the storage of the electronically signed contract."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e4"],"note":"Temporary Work Act of 24 July 1987, art. 8: the quoted paragraph has the wording of the Act of 30 August 2016 (art. 2), in force 1 October 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d4ccb251-f110-495b-a5d5-2fd0277f6009

- inputSha256: `305a68a51485dba61771761333c50f443d2c33b614133cb40829f121214f3b3a`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (cited), temporary-work-act-1987-recopy-2026-12/p-f31e0476c3561a4cfde205b0 (context), labour-act-2026-05-18/p-ba1bc6233da001780d4fc2d0 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (cited), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d4ccb251-f110-495b-a5d5-2fd0277f6009","kind":"obligation","title":"Temporary Work Act, art. 8, §§ 2 and 3: the agency contract is in writing by the start of employment, and otherwise only the rules for open-ended contracts apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :"},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014"},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst."},{"id":"e6","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:"},{"id":"e7","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"2° het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;"},{"id":"e8","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"3° de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2°;"},{"id":"e9","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"4° het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat."},{"id":"e10","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-f4404edfb00680ee60e748e6","quote":"(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>"},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-ddac4ba095c1cfb9a5c6b7ed","quote":"c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven."},{"id":"e12","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The temporary work agency.","evidenceIds":["e1"]},"action":{"text":"Has the contract for temporary agency work recorded in writing at the latest when the agency worker enters employment.","evidenceIds":["e1"]},"conditions":[{"text":"An electronically signed contract counts as written if it is signed with a qualified electronic signature or a qualified electronic seal within Regulation (EU) No 910/2014.","evidenceIds":["e2","e3"]},{"text":"It also counts as written if another electronic signature ensures the identity of the parties, their consent to the content and the integrity of the contract. In a dispute the agency proves that the signature does this.","evidenceIds":["e2","e4"]},{"text":"Without a writing that meets § 2, only the rules for open-ended employment contracts apply. The agency worker may then end the contract within seven days after entering employment, without notice or compensation.","evidenceIds":["e5"]}],"exceptions":[{"text":"The consequence of a missing writing does not apply if all three remaining conditions are met. First, before the start the agency sent the worker a draft electronic contract for signature, which the worker had not signed by the start. Second, the worker began work for the user at the time stated in the draft. Third, the agency declared the employment (Dimona) at the latest when the work for the user began.","evidenceIds":["e6","e7","e8","e9"]}],"timing":[{"text":"Since 11 June 2026 the first paragraph of § 2 and condition 1° of § 3 are repealed (Act of 18 May 2026, art. 26).","evidenceIds":["e10","e11"]},{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e12"]}],"limitations":["The text states the writing duty without naming who bears it. Naming the agency is a reading of §§ 2 to 4, which place the proof, the draft and the storage with the agency.","What the repealed first paragraph of § 2 and condition 1° of § 3 said before 11 June 2026 was not read.","For an open-ended agency contract, art. 8ter, § 2, has its own writing rule.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only the writing duty and the consequence of its absence (§§ 2 and 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: the writing duty and the consequence of its absence (§§ 2 and 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-11","evidenceIds":["e10","e11","e12"],"note":"Temporary Work Act of 24 July 1987, art. 8, §§ 2 and 3: the present wording follows the Act of 18 May 2026 (art. 26), in force 11 June 2026, which removed an exception from § 3. The basic rule on a written contract is from 1 October 2016. An earlier wording applied before."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9

- inputSha256: `16c1007347ce0c5d07c97018c000c8f914f70a92a5a409a04617dafb86d3d7c1`
- dependencyDigests: `{}`
- passages: temporary-work-act-1987-recopy-2026-12/p-526a541b0af27172ebb57bf7 (context), temporary-work-act-1987-recopy-2026-12/p-e2c6661cf82ab083d844f97b (cited), temporary-work-act-1987-recopy-2026-12/p-f4404edfb00680ee60e748e6 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9","kind":"obligation","title":"Temporary Work Act, art. 8, § 4: an electronically signed agency contract is stored for at least five years after it ends, free for the agency worker","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent."},{"id":"e2","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken."},{"id":"e3","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd."},{"id":"e4","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht."},{"id":"e5","sourceId":"temporary-work-act-1987-recopy-2026-12","passageId":"p-e2c6661cf82ab083d844f97b","quote":"(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>"}],"actor":{"text":"The provider of an electronic archiving service, or the temporary work agency that runs such a service for its own account.","evidenceIds":["e1"]},"action":{"text":"Stores a copy of the contract for temporary agency work that was concluded with an electronic signature.","evidenceIds":["e1"]},"conditions":[{"text":"Storage is free for the agency worker.","evidenceIds":["e2"]},{"text":"The agency worker has access to the stored copy at any time.","evidenceIds":["e3"]},{"text":"The archiving service meets the conditions for qualified electronic archiving of book XII, title 2, of the Code of Economic Law.","evidenceIds":["e4"]}],"timing":[{"text":"Storage is guaranteed at least until five years after the end of the contract.","evidenceIds":["e2"]},{"text":"Art. 8 has had its present structure since 1 October 2016 (Act of 30 August 2016).","evidenceIds":["e5"]}],"limitations":["The text is in the passive voice and does not say who must arrange the storage.","The archiving rules of book XII, title 2, of the Code of Economic Law and the definitions in its art. I.18, 17° and 18°, were not read for this record.","§ 4 concerns contracts signed electronically. It sets no storage rule for contracts signed on paper.","Read in the archived Dutch consolidation of the Act of 24 July 1987 (text updated to 1 June 2026). The Official Gazette texts and later amendments were not read.","Split on 24 December 2026 from lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18; this record states only the electronic storage of the contract (§ 4, first paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-3d5fe835-508b-4c6f-b068-1dd0a3313a18","evidenceIds":["e1"],"note":"Atomic successor: the electronic storage of the contract (§ 4, first paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2016-10-01","evidenceIds":["e5"],"note":"Temporary Work Act of 24 July 1987, art. 8: the quoted paragraph has the wording of the Act of 30 August 2016 (art. 2), in force 1 October 2016. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03

- inputSha256: `bcfee132be0df7bdcd7b307cc7e91a43a6aced8e78ad0327dc9f231fbc5b0fb8`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-f0545a5565edea762c1a26bf (context), wage-protection-act-1965/p-d23edd388901c431da9d016f (cited), wage-protection-act-1965/p-75a485429338605511a09961 (cited), wage-protection-act-1965/p-696a06c294f2f991fee4aa35 (cited), wage-protection-act-1965/p-1db3c3d98a6293750a5dd983 (cited), wage-protection-act-1965/p-9b60b0cb5a9bb563c4311a5a (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-95c9d2c4246e69f302e6fbd9 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-27861bf59b3c5ef04e7b34d0 (context), wage-protection-act-1965/p-6a410b15810918ced20ab331 (cited), wage-protection-act-1965/p-2b225a83c3dc96caba21ac85 (context), wage-protection-act-1965/p-6e8e86bf24c49b52c1ad940b (cited), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), wage-protection-act-1965/p-27c2e51343f7ce75089fcc09 (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03","kind":"deadline","title":"Wage Protection Act art. 9: wages are paid at least twice a month at most 16 days apart (monthly for white-collar staff), on the dates a CAO sets, else those of the work rules (no later than the 7th working day after the period), else by the 4th working day; hours with catch-up rest have their own payment moment","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"Het loon moet op gezette tijden, ten minste tweemaal in de maand, met een tussenpoos van ten hoogste zestien dagen, worden uitbetaald"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"het loon van de bedienden, dat ten minste om de maand moet worden uitbetaald;"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"het commissieloon van andere werknemers dan de handelsvertegenwoordigers, dat ten minste om de drie maanden moet worden uitbetaald."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"Bij vooruitbetaling moet het bedrag bij benadering overeenstemmen met het verschuldigde netto-loon."},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"moet een van die betalingen een definitieve betaling uitmaken van het loon van de maand."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"Van het bepaalde in het eerste lid kan worden afgeweken bij beslissing van het bevoegde paritair comit"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"moet het loon worden uitbetaald op de tijdstippen en binnen de termijnen die worden bepaald door een collectieve arbeidsovereenkomst."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"de bepalingen van deze reglementen mogen de datum van uitbetaling van het loon niet later vaststellen dan de zevende werkdag na de arbeidsperiode waarover de uitbetaling geschiedt."},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"moet het loon uiterlijk worden uitbetaald op de vierde werkdag na de arbeidsperiode waarvoor de uitbetaling geschiedt."},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-1db3c3d98a6293750a5dd983","quote":"Voor het loon is van rechtswege rente verschuldigd met ingang van het tijdstip waarop het eisbaar wordt."},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"Voor de werknemers die betaald worden tegen tariefloon, taakloon of akkoordloon moet evenwel een gedeeltelijk of definitieve betaling ten minste om de maand geschieden."},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"het commissieloon van de handelsvertegenwoordigers, uitbetaald volgens de bepalingen van de wet tot instelling van het statuut van de handelsvertegenwoordigers;"},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-d23edd388901c431da9d016f","quote":"de aandelen in de winst en andere gelijksoortige prestaties, waarvan de betaling geschiedt overeenkomstig het akkoord tussen partijen, het werkplaatsreglement of enig ander vigerend reglement."},{"id":"e14","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-08d687e7c48e9bba1e238134","quote":"wordt het loon geacht aan de werknemer uitbetaald te zijn :"},{"id":"e15","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-08d687e7c48e9bba1e238134","quote":"de dag waarop de bankrekening of de postcheckrekening van de werknemer gecrediteerd is;"},{"id":"e16","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-08d687e7c48e9bba1e238134","quote":"de derde werkdag volgend op de datum die op de circulaire check is vermeld wanneer hij per post aan de werknemer wordt gezonden;"},{"id":"e17","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-08d687e7c48e9bba1e238134","quote":"de eerste werkdag volgend op de datum waarop de circulaire check aan de werknemer is overhandigd;"},{"id":"e18","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-08d687e7c48e9bba1e238134","quote":"(2)<KB 2026-11-19/02, art. 11, 003; Inwerkingtreding : 26-11-2026>"},{"id":"e19","sourceId":"wage-protection-act-1965","passageId":"p-75a485429338605511a09961","quote":"moet het gewone loon voor elk uur dat verricht werd boven de grens van 40 uren of boven een lagere grens, zoals vastgesteld ingevolge een collectieve arbeidsovereenkomst, betaald worden op hetzelfde ogenblik en vastgesteld worden op dezelfde manier als het loon dat verschuldigd is voor de betaalperiode gedurende dewelke de inhaalrust is toegekend geworden."},{"id":"e20","sourceId":"wage-protection-act-1965","passageId":"p-75a485429338605511a09961","quote":"moet het overloon betaald worden volgens de bepalingen van artikel 9 van deze wet."},{"id":"e21","sourceId":"wage-protection-act-1965","passageId":"p-6a410b15810918ced20ab331","quote":"heeft de werknemer bij elke betaalperiode recht op het gewone loon voor de gemiddelde wekelijkse arbeidsduur vastgesteld bij de collectieve arbeidsovereenkomst."},{"id":"e22","sourceId":"wage-protection-act-1965","passageId":"p-696a06c294f2f991fee4aa35","quote":"heeft de werknemer bij elke betaalperiode recht op het gewone loon voor de gemiddelde wekelijkse arbeidsduur vastgesteld bij de collectieve arbeidsovereenkomst of het arbeidsreglement."},{"id":"e23","sourceId":"wage-protection-act-1965","passageId":"p-6e8e86bf24c49b52c1ad940b","quote":"De bepalingen van artikel 9ter zijn eveneens van toepassing op de werknemer die deeltijds is tewerkgesteld in een variabele werkregeling"},{"id":"e24","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend."},{"id":"e25","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust."},{"id":"e26","sourceId":"wage-protection-act-1965","passageId":"p-9b60b0cb5a9bb563c4311a5a","quote":"Wanneer de dienstbetrekking een einde neemt, moet het nog verschuldigde loon onverwijld worden uitbetaald en uiterlijk op de eerste betaaldag die volgt op de datum waarop de dienstbetrekking eindigt"},{"id":"e27","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comit"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage at regular intervals, at least twice a month with at most 16 days between payments; one of the two is the final payment for the month; an advance approximates the net wage due.","evidenceIds":["e1","e4","e5"]},"exceptions":[{"text":"White-collar employees: at least monthly; commission of sales representatives: under their own statute; commission of other workers: at least every three months; profit shares and similar: as agreed or as the work rules or another regulation in force provide.","evidenceIds":["e2","e12","e3","e13"]},{"text":"Workers paid by tariff, task or piece rate receive a partial or final payment at least monthly.","evidenceIds":["e11"]},{"text":"A generally binding joint committee decision may derogate from the twice-monthly rule.","evidenceIds":["e6"]},{"text":"Art. 9bis, § 1 of the Act: under art. 26bis of the Labour Act, the ordinary wage for each hour worked above the 40-hour limit (or a lower limit set by collective agreement) is paid at the same time as the wage for the pay period in which the catch-up rest is granted, not on the art. 9 cycle for the period worked (the six-month and end-of-contract rules of art. 9bis, § 1 are recorded in lk-ac0a9482-11ca-4091-ab88-76af187ee4b3). Overtime pay due under art. 29 of the Labour Act still follows art. 9 (art. 9bis, § 2).","evidenceIds":["e19","e20"]},{"text":"Arts. 9ter, 9quinquies and 9sexies of the Act: where a working-time scheme under art. 20bis or 20ter of the Labour Act applies (and for part-time workers on a variable schedule under art. 11bis, third paragraph, of the Act of 3 July 1978, for the contractual working time only), the worker is entitled at each pay period to the ordinary wage for the average weekly working time set by the collective agreement (art. 20ter: or the work rules), whatever hours were worked in that period.","evidenceIds":["e21","e22","e23"]},{"text":"Employers under the Joint Committee for Construction and their manual workers (royal decree no. 213 of 26 September 1983, art. 1), art. 7 as replaced with effect from 26 June 2008: where catch-up rest days are granted for the extra hours of § 1 (up to 180 a year), those hours are paid, by derogation from art. 9, when the catch-up rest is granted; for Saturday hours under § 2, if the worker chooses catch-up rest, the 50% supplement is paid when the work is done and the normal wage, by derogation from art. 9, when the catch-up rest is taken. The extra-hours scheme itself is recorded in lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e and the Saturday scheme in lk-de12268b-a577-454e-9707-0dfe146fd270.","evidenceIds":["e27","e24","e25"]}],"timing":[{"text":"Payment dates follow the applicable collective agreement; failing that, the work rules, which may not set a date later than the 7th working day after the work period; failing both, by the 4th working day after the period at the latest.","evidenceIds":["e7","e8","e9"]},{"text":"Context (art. 10): interest is due by operation of law from the time the wage is payable.","evidenceIds":["e10"]},{"text":"When the wage counts as paid (royal decree of 5 March 1986, art. 2): on the day the worker's bank or postal cheque account is credited; on the third working day after the date on a circular cheque sent by post; on the first working day after the date a circular cheque is handed over. Item 1° of that list was deleted with effect from 26 November 2026; its former content is not in the saved text. So for a transfer the date that must fall within the periods of art. 9 is the date of crediting, not the date of the payment order.","evidenceIds":["e14","e15","e16","e17","e18"]},{"text":"Context (art. 11): when employment ends, the wage still due is paid without delay and at the latest on the first pay day after the end date; that rule is recorded in lk-79fb9466-be53-4844-bf4d-8cd297f01657.","evidenceIds":["e26"]}],"quantities":[{"text":"At least twice a month; at most 16 days apart; 7th or 4th working day.","evidenceIds":["e1","e8","e9"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-1db3c3d98a6293750a5dd983, p-d23edd388901c431da9d016f; p-1db3c3d98a6293750a5dd983 is context. The LR5 improvement added p-75a485429338605511a09961, p-6a410b15810918ced20ab331, p-6e8e86bf24c49b52c1ad940b, p-696a06c294f2f991fee4aa35 and p-9b60b0cb5a9bb563c4311a5a (Act) and p-5ba80df940dd8236e42b830c and p-20dca576856104e5d0c74265 (royal decree no. 213).","No PC 124 joint committee decision derogating under art. 9 was checked. PC 124 collective agreements on the time of wage payment are recorded separately (lk-d8a8fb64-b07e-462c-8db5-cf4247636ed1, lk-c6ec76a3-1089-4218-ad4f-398493c09b68). Construction practice (fortnightly advance, monthly settlement) was not verified here.","Art. 10 (p-1db3c3d98a6293750a5dd983) is context.","9 December 2026, archived texts: the royal decree of 5 March 1986 (scriptural-wage-payment-royal-decree-1986-03-05) was read for the moment at which a wage paid in scriptural money counts as paid; its art. 2, 5° (payment to the Deposit and Consignment Office for the workers of art. 5, § 4/1 of the Act) is left out here.","For Flie: an approved time export must be available early enough for the company's payroll provider to meet these dates; Flie pays no wages.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-12: added the derogations that move the payment moment of part of the wage away from the art. 9 cycle (art. 9bis, arts. 9ter/9quinquies/9sexies of the Act, and royal decree no. 213, art. 7, §§ 1 and 2, for construction employers and their manual workers) and art. 11 as context, after two blind reviews found them missing; the title now says hours with catch-up rest have their own payment moment. Negative scenario: a PC 124 worker who chooses the 20% supplement instead of catch-up rest for art. 7, § 1 hours is not covered by the royal decree's derogation, so those hours stay on the art. 9 cycle. Not checked: whether a PC 124 collective agreement or other sector instrument further derogates. No typed relationship is added: the derogating provisions are recorded in other records that are not assigned to this improvement.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-26","evidenceIds":["e18"],"note":"Latest part: royal decree of 5 March 1986 art. 2 (when wages count as paid), amended by the royal decree of 19 November 2026 from 26 November 2026. Art. 9 of the Wage Protection Act itself is much older, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be

- inputSha256: `959eef6fd49664cc41ff17096be5a900102e9adbfcb2167bf95d433557222670`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-60af25f9313e0b864898ba9a (context), wage-protection-act-1965/p-3f69170cd77c1eb8dee69627 (cited), wage-protection-act-1965/p-10b75928abddb5d21c000b01 (context), programme-act-2022-12-26/p-2751d491bbf7b924a6bd4afb (context), programme-act-2022-12-26/p-d259e16e615a1422b00fd75e (cited), programme-act-2022-12-26/p-4f0bd50622b2b476eb55b328 (context), rva-infosheet-e21-construction-economic-causes/p-4dbb4eea20586f59023f1f6a (context), rva-infosheet-e21-construction-economic-causes/p-15646291b41d4a0fc3a6de8c (cited), rva-infosheet-e21-construction-economic-causes/p-59f30736457c4763b6ec06b2 (context), pc124-cao-2014-06-12-board-lodging/p-57d30f23caee3e38c50c9fd8 (context), pc124-cao-2014-06-12-board-lodging/p-9bbe38192263c541a949bcf6 (cited), pc124-cao-2014-06-12-board-lodging/p-cf93a8d426df4a629ab9b45f (cited), pc124-cao-2014-06-12-board-lodging/p-698215664c3a50b2aa2e7747 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-0da968be700c53621d3c56b2 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-c2885f53596d5e439543c582 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-98757d8e8c1759f5d686f794 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-690f3e0d762ca1fef3c8bb73 (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-3874b65e820b4486bed8247a (context), pc124-cao-binding-2015-04-10-working-conditions-123026/p-5b2d817a0ef729f2b1a03ed0 (cited), pc124-cao-binding-2015-04-10-working-conditions-123026/p-d7cb1aed208936c2a13a36d8 (context), social-security-act-1969/p-35f4577aaa34a59e285a205a (context), social-security-act-1969/p-e1d9374d5a02c4b78b0c6158 (cited), social-security-act-1969/p-9552b0ce95cba5d65e815e13 (context), judicial-code-part-5-seizure-1967/p-3b0566f3d0900b5922b51380 (context), judicial-code-part-5-seizure-1967/p-4911d46653085f38af8a1eb3 (cited), judicial-code-part-5-seizure-1967/p-85c9f15e2b233a0bf703ac4c (context), judicial-code-part-5-seizure-1967/p-a382efc5f2bbe466a19fedac (context), judicial-code-part-5-seizure-1967/p-909881aa5c4c86e7ca8eabb9 (cited), judicial-code-part-5-seizure-1967/p-26e1b88d6bcb31a794dc8db1 (context), judicial-code-part-5-seizure-1967/p-cc78ab7e40943ef9b729fcf5 (context), judicial-code-part-5-seizure-1967/p-c2d1848bb1cfd535734573e9 (cited), judicial-code-part-5-seizure-1967/p-4edc04c3564b786595d07ebd (context), wage-protection-act-1965/p-83f398a454ce6fc766591b23 (context), wage-protection-act-1965/p-6599dbc135a0302c7ae14e29 (cited), wage-protection-act-1965/p-2def108539642b26ad3b4e76 (context), judicial-code-part-5-seizure-1967/p-4a1cfe32fbc709e52ef3c59d (context), judicial-code-part-5-seizure-1967/p-a6f2804a015898004e0124fe (cited), judicial-code-part-5-seizure-1967/p-714c3087d9d05bc27e035e78 (context), judicial-code-part-5-seizure-1967/p-ea3a503e609f19841ab32620 (context), judicial-code-part-5-seizure-1967/p-968afc9bcc06a47fb3e40ceb (cited), judicial-code-part-5-seizure-1967/p-0fadd5916d96008c3ec0dd8d (context), work-rules-act-1965/p-b7666f49430ee2ba2d624a82 (context), work-rules-act-1965/p-2b5a10c4824fcdd6bcf8c73b (cited), work-rules-act-1965/p-6ae8df0f967e47c7af5eac72 (context), employment-contracts-act-1978/p-8c81ac5a2bc15b9ad8c438b6 (context), employment-contracts-act-1978/p-eb7fcbc704b29d2f528c793a (cited), employment-contracts-act-1978/p-fabf00aeff98e132c05b5dc8 (context), employment-contracts-act-1978/p-94cb15ee6fa1a523e8d43bef (context), employment-contracts-act-1978/p-f2fc1327a56c258ea13bdc39 (cited), employment-contracts-act-1978/p-8ba0eb4520ceea1dc8d2f0ea (context), judicial-code-part-5-seizure-1967/p-f0e12d2f86d0b78adbeaa24c (cited), judicial-code-part-5-seizure-1967/p-5bdce872b04d149bcd8d86ba (context), programme-act-2022-12-26/p-9c3ebe1c323398280066b5aa (context), programme-act-2022-12-26/p-e4eeb2ebe7d9cf77f0f8af24 (cited), programme-act-2022-12-26/p-226b9d07eee125c074146204 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be","kind":"threshold","title":"Wage Protection Act art. 23: only listed deductions (tax, social security, fines under the work rules, damages under art. 18 Employment Contracts Act, cash advances, guarantee, flexitime overpayment) and in total at most one fifth of the net cash wage; no later recovery of social-security contributions not withheld in time; seizure and assignment of wages follow their own limits","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Op het loon van de werknemer mogen alleen in mindering worden gebracht:"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de inhoudingen krachtens de belastingwetgeving, de wetgeving op de sociale zekerheid en krachtens particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid;"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de krachtens het werkplaatsreglement opgelegde geldboeten;"},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de vergoedingen en schadeloosstellingen, verschuldigd ter uitvoering van artikel 18 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de voorschotten in geld verstrekt door de werkgever;"},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"de gestelde borg voor het nakomen der verplichtingen van de werknemer;"},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"het loon dat teveel werd betaald aan de werknemer tewerkgesteld met een glijdend uurrooster"},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"mag niet meer bedragen dan "},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"n vijfde van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd"},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"vrijwillig zijn dienstbetrekking heeft be"},{"id":"e12","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"kan de Koning toelaten dat een bijdrage van de werknemer voor het verschaffen van de soorten voordelen zoals limitatief opgesomd bij artikel 6 wordt ingehouden op het loon."},{"id":"e13","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"(2)<W 2018-01-15/02, art. 6, 029; Inwerkingtreding : 15-02-2018>"},{"id":"e14","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Het totaal van de inhoudingen [3 bedoeld in de vorige leden]3"},{"id":"e15","sourceId":"programme-act-2022-12-26","passageId":"p-d259e16e615a1422b00fd75e","quote":"De werkgever kan het nettobedrag van de uitkeringen die hij moet betalen aan de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 54, inhouden op het aan de werknemer verschuldigd nettoloon."},{"id":"e16","sourceId":"rva-infosheet-e21-construction-economic-causes","passageId":"p-15646291b41d4a0fc3a6de8c","quote":"U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen."},{"id":"e17","sourceId":"pc124-cao-2014-06-12-board-lodging","passageId":"p-9bbe38192263c541a949bcf6","quote":"tieve kost wordt terugbetaald door de werknemer, in-"},{"id":"e18","sourceId":"pc124-cao-2014-06-12-board-lodging","passageId":"p-cf93a8d426df4a629ab9b45f","quote":"ontslagen wordt om dringende redenen, dan dient hij"},{"id":"e19","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-c2885f53596d5e439543c582","quote":"Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e20","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-98757d8e8c1759f5d686f794","quote":"onder het nummer 123026/CO/124)"},{"id":"e21","sourceId":"pc124-cao-binding-2015-04-10-working-conditions-123026","passageId":"p-5b2d817a0ef729f2b1a03ed0","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e22","sourceId":"social-security-act-1969","passageId":"p-e1d9374d5a02c4b78b0c6158","quote":"De werkgever mag op de werknemer niet de werknemersbijdrage verhalen, waarvan hij de inhoudingen te gepasten tijde zou nagelaten hebben te verrichten."},{"id":"e23","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-4911d46653085f38af8a1eb3","quote":"kan bij deurwaardersexploot uitvoerend beslag onder derden leggen, op de bedragen en zaken die deze aan zijn schuldenaar verschuldigd zijn."},{"id":"e24","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven"},{"id":"e25","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-909881aa5c4c86e7ca8eabb9","quote":"per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag."},{"id":"e26","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"1° wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen"},{"id":"e27","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-c2d1848bb1cfd535734573e9","quote":"2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde"},{"id":"e28","sourceId":"wage-protection-act-1965","passageId":"p-6599dbc135a0302c7ae14e29","quote":"Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:"},{"id":"e29","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst."},{"id":"e30","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-a6f2804a015898004e0124fe","quote":"De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling."},{"id":"e31","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort"},{"id":"e32","sourceId":"work-rules-act-1965","passageId":"p-2b5a10c4824fcdd6bcf8c73b","quote":"Indien de straf bestaat in een geldboete mag het totaal van de per dag opgelegde boeten een vijfde van het dagloon niet overschrijden."},{"id":"e33","sourceId":"employment-contracts-act-1978","passageId":"p-eb7fcbc704b29d2f528c793a","quote":"die na de feiten met de werknemer zijn overeengekomen of door de rechter vastgesteld, op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965"},{"id":"e34","sourceId":"employment-contracts-act-1978","passageId":"p-f2fc1327a56c258ea13bdc39","quote":"Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst"},{"id":"e35","sourceId":"employment-contracts-act-1978","passageId":"p-f2fc1327a56c258ea13bdc39","quote":"De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden."},{"id":"e36","sourceId":"employment-contracts-act-1978","passageId":"p-f2fc1327a56c258ea13bdc39","quote":"De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden."},{"id":"e37","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-f0e12d2f86d0b78adbeaa24c","quote":"(2)<W 2023-12-19/05, art. 57, 134; Inwerkingtreding : 06-01-2024>"},{"id":"e38","sourceId":"judicial-code-part-5-seizure-1967","passageId":"p-968afc9bcc06a47fb3e40ceb","quote":"(7)<W 2019-05-05/19, art. 117, 131; Inwerkingtreding : 08-11-2023>"},{"id":"e39","sourceId":"programme-act-2022-12-26","passageId":"p-e4eeb2ebe7d9cf77f0f8af24","quote":"Dit hoofdstuk treedt in werking op 1 januari 2023."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"May deduct from the wage only (subject to the conditions and exceptions below): tax and social-security withholdings (social-security contributions only at the proper time) and contributions to supplementary social-security schemes; fines imposed under the work rules; damages owed under art. 18 of the Employment Contracts Act; cash advances; a guarantee for the worker's obligations; and flexitime overpayments not recovered by the end of the reference period or contract.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e22"]},"conditions":[{"text":"On the competent joint committee's proposal the King may allow a worker's contribution for the in-kind benefits listed in art. 6 to be deducted from the wage (paragraph inserted with effect from 15 February 2018; not for third-country seasonal workers paying rent for housing arranged by or through the employer).","evidenceIds":["e12","e13"]},{"text":"A withholding from the net wage that stands outside the list of art. 23: under art. 53, second paragraph, of the Programme Act of 26 December 2022, an employer that wrongly put a worker on temporary unemployment, and must therefore pay the normal wage and repay the benefits to the RVA under art. 54, may withhold the net amount of those benefits from the net wage owed to the worker. RVA's construction leaflet E21 (guidance, not law) says the same. Neither text links this withholding to art. 23 or to its one-fifth limit.","evidenceIds":["e15","e16"]},{"text":"The PC 124 collective agreement of 12 June 2014 on various working conditions (123026/CO/124, arts. 6 and 7; made generally binding by the royal decree of 10 April 2015, Gazette of 29 April 2015, and concluded for an indefinite period) makes the worker pay back the administrative cost of the drivers' medical selection when he leaves voluntarily or is dismissed for serious cause within the year, and part of the cost of the tachograph card when that happens within five years. The agreement does not say that the sum may be taken from the wage, and art. 23 does not list such a repayment.","evidenceIds":["e17","e18","e19","e20","e21"]},{"text":"Three of the listed deductions have a condition of their own in another Act. Fines: the total of the fines per day may not exceed one fifth of the daily wage (Work Rules Act of 8 April 1965, art. 18; lk-ddbab3dc-97a1-4ecf-a319-6808f172b42d). Damages under art. 18 of the Employment Contracts Act: only if agreed with the worker after the facts or fixed by the court. Guarantee: only as a collective agreement provides, placed in deposit within fifteen days after it is withheld, and at most six months' wage (Employment Contracts Act, art. 23; lk-2854b3fe-092b-43b2-b0d8-8599fbce8693).","evidenceIds":["e32","e33","e34","e35","e36"]}],"exceptions":[{"text":"The one-fifth limit does not apply when the worker committed fraud or left voluntarily before settling art. 18 damages.","evidenceIds":["e10","e11"]},{"text":"Social-security contributions not withheld in time: the employer may not recover from the worker the worker's contribution that it failed to withhold at the proper time (Act of 27 June 1969, art. 26; lk-f7cb73bd-ec84-418a-a547-8644c449450b), so it may not deduct such arrears from a later wage.","evidenceIds":["e22"]},{"text":"Seizure or assignment of the wage: what the employer must pay to a third party because the wage is seized or validly assigned is not a deduction listed in art. 23, and its one-fifth limit is not the limit for it. Judicial Code arts. 1409 to 1412 set the part of the net monthly wage that can be seized or assigned: nothing up to a protected amount, a limited share of the next slices and everything above the highest amount, with a reduction per dependent child (lk-7df35a1d-3368-4b4a-a707-5ecb639d1ac4). Those limits do not apply to seizure or assignment for the maintenance obligations listed in art. 1412, or where the wage must be paid to the spouse or another beneficiary under the provisions listed there. For the procedure of an assignment see lk-0cc9c0fd-92c0-4386-9b53-4b5953cd6fd3.","evidenceIds":["e23","e24","e25","e26","e27","e28"]},{"text":"Collective debt settlement (Judicial Code, arts. 1675/7 and 1675/9): once the worker's request is declared admissible, seizures to obtain payment and assignments are suspended; from receipt of the registry's notice the employer pays every sum due to the worker into the account that the debt mediator has opened for this.","evidenceIds":["e29","e30","e31"]}],"quantities":[{"text":"The total of the deductions 'referred to in the preceding paragraphs' may not exceed one fifth of the cash wage due at each payment, taken after the withholdings for tax, social security and supplementary social-security schemes.","evidenceIds":["e14","e8","e9"]}],"limitations":["Research package rq-59e05b1e3dc5ec1312d0a7346129545a; passages cited: p-3f69170cd77c1eb8dee69627.","The one-fifth cap is understood here as covering the deductions other than the tax, social-security and supplementary-scheme withholdings of 1°, because the base is the cash wage after those withholdings; the text itself says 'the deductions referred to in the preceding paragraphs' and that reading was not checked against case law or guidance. No royal decree allowing a worker's contribution for in-kind benefits was checked.","Overlap: lk-8b0a87cc-42ef-4b49-a13b-c027e380c181 cites this article as context for recovering overpaid holiday pay; this proposition records the general deduction rule.","9 December 2026, later saved texts: RVA leaflet E21 (rva-infosheet-e21-construction-economic-causes, guidance, not law) and the PC 124 agreement of 12 June 2014 (pc124-cao-2014-06-12-board-lodging) were read and added, together with art. 53 of the Programme Act of 26 December 2022, which was already saved. The Act lists the permitted deductions exhaustively ('only'). How the 2022 withholding relates to that list and to the one-fifth limit, and whether the repayments of the PC 124 agreement may be collected from the wage at all, are questions of legal judgment that the saved texts do not answer; no reading is chosen here. The scope of the one-fifth cap is still not checked against case law or FOD WASO guidance.","For Flie: damage to company vehicles or tools may only be charged to a worker within art. 18 of the Employment Contracts Act and this one-fifth limit; Flie should not suggest automatic wage deductions.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: corrected the stale note that the binding decree of the PC 124 agreement of 12 June 2014 was not found; the royal decree of 10 April 2015 (pc124-cao-binding-2015-04-10-working-conditions-123026) is archived and reproduces arts. 6 and 7. Whether a later PC 124 agreement replaced those articles was not verified."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-06","evidenceIds":["e37","e38","e39"],"note":"Cautious date: Judicial Code art. 1409, used for the limits on seizure and assignment, has its amounts and their base from the Act of 19 December 2023, in force on 6 January 2024. The later changes concern yearly amounts and rounding, which this record does not state. The payment into the account opened by the debt mediator (art. 1675/9) has its quoted wording since 8 November 2023 and the withholding of art. 53 of the Programme Act of 26 December 2022 applies since 1 January 2023. Art. 23 of the Wage Protection Act itself was last changed on 15 February 2018, so the main rule applied earlier."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b

- inputSha256: `f45d5cdc854d37b885211493b8f4081b048425f1cded86d2cb003b7412613028`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-6a410b15810918ced20ab331 (context), wage-protection-act-1965/p-2b225a83c3dc96caba21ac85 (cited), wage-protection-act-1965/p-6e8e86bf24c49b52c1ad940b (context), performance-statement-royal-decree-1984-01-18/p-9098e6d15470d9a07f7c461b (context), performance-statement-royal-decree-1984-01-18/p-34f01c2983b667a71b5770ab (cited), performance-statement-royal-decree-1984-01-18/p-d0f1a5019edeb954f863ac3a (cited), performance-statement-royal-decree-1984-01-18/p-98d262cb4fd3a57c35f66287 (cited), performance-statement-royal-decree-1984-01-18/p-1066feb2731e0bd86a6cdd30 (cited), performance-statement-royal-decree-1984-01-18/p-1a406a298f12c668e35c8535 (cited), performance-statement-royal-decree-1984-01-18/p-5f5a23a7ef36d7bab26aea35 (cited), performance-statement-royal-decree-1984-01-18/p-7327777f226fa5f3e3e02825 (cited), performance-statement-royal-decree-1984-01-18/p-f93f5dc2aefbf5869162d1f8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b","kind":"obligation","title":"Wage Protection Act art. 9quater: under flexible or averaged working-time regimes the worker must be informed, on paper or electronically, of the state of his daily and weekly hours","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-2b225a83c3dc96caba21ac85","quote":"Bij toepassing van een arbeidsstelsel op basis van artikel (20,"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-2b225a83c3dc96caba21ac85","quote":"20bis, en 26bis van de arbeidswet van 16 maart 1971) (en van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten)"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-2b225a83c3dc96caba21ac85","quote":"moet de werknemer worden ingelicht (, hetzij in papieren vorm, hetzij in elektronische vorm,) over de staat van zijn prestaties met betrekking tot de dagelijkse en de wekelijkse arbeidsduur die hij moet verrichten."},{"id":"e4","sourceId":"wage-protection-act-1965","passageId":"p-2b225a83c3dc96caba21ac85","quote":"(De Koning stelt de nadere regelen voor de toepassing van dit artikel vast.)"},{"id":"e5","sourceId":"wage-protection-act-1965","passageId":"p-2b225a83c3dc96caba21ac85","quote":"<L 2007-06-03/81, art. 21, 019; Inwerkingtreding : 02-08-2007>"},{"id":"e6","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-34f01c2983b667a71b5770ab","quote":"maakt de werkgever voor elke betrokken werknemer een staat op van zijn prestaties in verhouding met de dagelijkse en wekelijkse arbeidsduur die hij gehouden is te presteren."},{"id":"e7","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-34f01c2983b667a71b5770ab","quote":"Deze inlichtingen worden gegeven aan de werknemer bij elke definitieve betaling samen met de afrekening"},{"id":"e8","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-d0f1a5019edeb954f863ac3a","quote":"Wanneer het arbeidsstelsel geen overschrijding inhoudt van het werkrooster opgelegd door het arbeidsreglement, vermeldt de werkgever :"},{"id":"e9","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-d0f1a5019edeb954f863ac3a","quote":"het aantal uren dat gepresteerd is in de loop van de betaalperiode;"},{"id":"e10","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-98d262cb4fd3a57c35f66287","quote":"Wanneer het arbeidsstelsel een overschrijding van het werkrooster opgelegd door het arbeidsreglement inhoudt, vermeldt de werkgever :"},{"id":"e11","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-98d262cb4fd3a57c35f66287","quote":"het aantal uren inhaalrust dat nog moet toegekend worden op het einde van de betaalperiode."},{"id":"e12","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-98d262cb4fd3a57c35f66287","quote":"Deze inlichtingen worden elke dag vermeld en de werknemer kan er op elk ogenblik kennis van nemen."},{"id":"e13","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-98d262cb4fd3a57c35f66287","quote":"Het bijhouden van deze staat is nochtans niet vereist wanneer de overschrijding van het werkrooster opgelegd door het arbeidsreglement enkel voortvloeit uit de toepassing van een arbeidsstelsel gebaseerd op artikel 22, 3"},{"id":"e14","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-1066feb2731e0bd86a6cdd30","quote":"Bij toepassing van een collectieve arbeidsovereenkomst, gesloten krachtens artikel 20bis van de arbeidswet van 16 maart 1971, vermeldt de werkgever :"},{"id":"e15","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-1066feb2731e0bd86a6cdd30","quote":"het aantal uren dat elke dag werd gepresteerd;"},{"id":"e16","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-1a406a298f12c668e35c8535","quote":"moet de werkgever die over een register of over geschikte apparaten beschikt, die het juiste uur registreren waarop de werknemer zijn arbeidsdag begint en eindigt en die de inlichtingen die zij bevatten ter beschikking houdt van de werknemers en ze bewaart overeenkomstig het bepaalde in artikel 4"},{"id":"e17","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-5f5a23a7ef36d7bab26aea35","quote":"De staten bedoeld in artikel 1 moeten worden bewaard overeenkomstig de modaliteiten voorzien in artikel 25 van het koninklijk besluit van 8 augustus 1980 betreffende het bijhouden van sociale documenten."},{"id":"e18","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-7327777f226fa5f3e3e02825","quote":"Art. 5. Dit besluit heeft uitwerking met ingang van 1 januari 1984."},{"id":"e19","sourceId":"performance-statement-royal-decree-1984-01-18","passageId":"p-1066feb2731e0bd86a6cdd30","quote":"Art. 3bis. <KB 1985-04-11/31, art. 2, 002>"}],"actor":{"text":"The employer applying a working-time regime based on art. 20 § 2, 20bis or 26bis of the Labour Act or a variable part-time schedule (art. 11bis, third paragraph, Employment Contracts Act).","evidenceIds":["e1","e2"]},"action":{"text":"Informs the worker of the state of his performances relative to the daily and weekly working time he must work.","evidenceIds":["e3"]},"conditions":[{"text":"The information may be given on paper or electronically (wording since 2 August 2007).","evidenceIds":["e3","e5"]},{"text":"The King sets the detailed rules. He did so in the royal decree of 18 January 1984: the employer draws up, for each worker concerned, a statement of his performances relative to the daily and weekly working time he must work, and gives it to the worker at each final wage payment together with the pay statement of art. 15.","evidenceIds":["e4","e6","e7"]},{"text":"Content under that decree. Regime that does not exceed the schedule of the work rules (art. 2): hours above or below the art. 26bis average at the end of the previous pay period, hours worked during the pay period, and hours above or below the average at its end. Regime that exceeds the schedule of the work rules (art. 3): compensatory-rest hours still owed at the end of the previous pay period, hours worked per day, compensatory rest granted per day, and compensatory rest still owed at the end of the period. Collective agreement under art. 20bis of the Labour Act (art. 3bis): hours above or below the average at the end of the previous period, hours worked each day, and hours above or below the average at the end of the period.","evidenceIds":["e8","e9","e10","e11","e14","e15"]},{"text":"In the art. 3 and art. 3bis cases the daily items are entered every day and the worker may consult them at any time. Art. 3ter: an employer who has a register or suitable devices that record the exact time at which the worker starts and ends his working day, keeps their information available to the workers and retains it as art. 4 requires, need not enter daily the hours worked and the compensatory rest granted per day.","evidenceIds":["e12","e16"]},{"text":"The statements are kept under the rules of art. 25 of the royal decree of 8 August 1980 on keeping social documents.","evidenceIds":["e17"]}],"exceptions":[{"text":"No statement is required where the schedule of the work rules is exceeded only through a regime based on art. 22, 3° of the Labour Act (royal decree of 18 January 1984, art. 3, last paragraph).","evidenceIds":["e13"]}],"timing":[{"text":"The royal decree of 18 January 1984 has effect from 1 January 1984; its arts. 3bis and 3ter were inserted by a royal decree of 11 April 1985.","evidenceIds":["e18","e19"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-2b225a83c3dc96caba21ac85.","9 December 2026, archived texts: the implementing royal decree of 18 January 1984 (performance-statement-royal-decree-1984-01-18) was read and added. Its art. 1 names only arts. 20, § 2 and 26bis of the Labour Act and its art. 3bis art. 20bis; it says nothing about the variable part-time schedule of art. 11bis, third paragraph, of the Employment Contracts Act that art. 9quater of the Act also covers, and nothing about the electronic form the Act allows since 2007, so how the decree applies to those two points is not settled by the saved text. The cross-reference in art. 9quater reads 'artikel 20, § 2, 20bis, en 26bis' of the Labour Act: where the extraction shows a replacement character, the saved Justel file holds byte 0xA7, the section sign in ISO-8859-1.","For Flie: a worker's hours balance shown in the app could be part of this information duty, and art. 3ter of the 1984 decree relieves an employer with a register or suitable devices recording exact start and end times, kept available to workers and retained, from the daily entries. Whether Flie's time records are such a device, and whether they meet the retention rule of art. 25 of the 1980 decree, is not established and must not be claimed; the statement itself goes with the pay statement, which the payroll provider issues.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: art. 25 of the royal decree of 8 August 1980, to which art. 4 of the 1984 decree refers, now reads in the wording in force since 1 September 2002 (social-documents-royal-decree-1980-justel-2026-12-09, p-16f6336fd88748af33b6cab1): it lists the personnel registers, individual accounts and certain contracts kept five years and does not name performance statements, so the retention period that applies to these statements is not settled by the saved texts."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2007-08-02","evidenceIds":["e5"],"note":"Wage Protection Act of 12 April 1965, art. 9quater: its marker (Act of 3 June 2007, art. 21) is in force from 2 August 2007. The implementing provisions quoted in the record are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09

- inputSha256: `60a5bc294f27ce33939488de49fcb59121a4becfc44ef59b820c39f7f257dc42`
- dependencyDigests: `{"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106": "2173b5e43a0bb33a1deec84cf40b82321bace878877b71603e0db834b8e75c3f"}`
- passages: wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-904828c5f2299f8b4c74bf22 (context), scriptural-wage-payment-royal-decree-1986-03-05/p-95c9d2c4246e69f302e6fbd9 (cited), scriptural-wage-payment-royal-decree-1986-03-05/p-08d687e7c48e9bba1e238134 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09","kind":"obligation","title":"Wage Protection Act art. 5: wages are paid in scriptural money, by circular cheque or transfer; cash where a sector agreement, implicit agreement or custom provides for it, against a signed receipt, or on request for the part that cannot be attached; no bank charges deducted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Indien de uitbetaling van het loon van hand tot hand gebeurt, moet de werkgever een kwitantie van deze uitbetaling aan de werknemer ter ondertekening voorleggen."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon wordt in giraal geld betaald."},{"id":"e3","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"2° een circulaire check of"},{"id":"e4","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"een overschrijving op een bank- of postcheckrekening."},{"id":"e5","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening."},{"id":"e6","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"De post- of banktaks mag niet worden afgetrokken van het loon."},{"id":"e7","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Het loon kan evenwel van hand tot hand worden uitbetaald, voor zover deze modaliteit is bepaald bij een in een paritair orgaan gesloten collectieve arbeidsovereenkomst, of door een impliciet akkoord of een gebruik in de sector."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(2)<W 2015-08-23/23, art. 2, 025; Inwerkingtreding : 01-10-2016; zie ook overgangsbepalingen in art. 4>"},{"id":"e9","sourceId":"scriptural-wage-payment-royal-decree-1986-03-05","passageId":"p-95c9d2c4246e69f302e6fbd9","quote":"(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>"},{"id":"e10","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"§ 6. Wanneer het loon van de werknemer of zijn bank- of postcheckrekening waarop zijn loon wordt gestort het voorwerp uitmaakt van beslag of overdracht, gebeurt de uitbetaling van het gedeelte van het loon dat niet voor overdracht of beslag vatbaar is (op verzoek van de werknemer) van hand tot hand, door middel van een [4 circulaire cheque]4 of volgens een andere wijze van betaling die door de Koning wordt bepaald."},{"id":"e11","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"§ 4/1. Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever, maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Pays the wage in scriptural money: by circular cheque or by transfer to a bank or postal cheque account (royal decree of 5 March 1986, art. 1).","evidenceIds":["e2","e3","e4"]},"conditions":[{"text":"The worker may in any case choose a circular cheque rather than a transfer.","evidenceIds":["e5"]},{"text":"Postal or bank charges ('post- of banktaks') may not be deducted from the wage.","evidenceIds":["e6"]}],"exceptions":[{"text":"Cash payment by hand is allowed where a collective agreement concluded in a joint body, an implicit agreement or a custom in the sector provides for it.","evidenceIds":["e7"]},{"text":"On payment by hand the employer must present a receipt to the worker for signature.","evidenceIds":["e1"]},{"text":"Where the wage, or the bank or postal cheque account into which it is paid, is subject to attachment or transfer, the part of the wage that cannot be transferred or attached is paid, at the worker's request, by hand, by circular cheque or in another way set by the King (art. 5, § 6).","evidenceIds":["e10"]},{"text":"Where the worker is an illegally staying third-country national whose postal address and account details the employer does not know, the employer transfers the unpaid wage to the postal cheque account of the Deposit and Consignment Fund (art. 5, § 4/1).","evidenceIds":["e11"]}],"timing":[{"text":"The rule in this wording applies from 1 October 2016 (Act of 23 August 2015, art. 2; the consolidation footnote points to transitional rules in its art. 4). That Act is not archived.","evidenceIds":["e8"]},{"text":"Item 1° of the list in the royal decree of 5 March 1986 was deleted from 26 November 2026; its former content is not in the archived text.","evidenceIds":["e9"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Art. 1 of the royal decree of 5 March 1986 is cited; the royal decree of 26 December 2015 on establishing and publishing a sectoral implicit agreement or custom on cash payment is not cited here but recorded in lk-973f8ede-2f38-43e8-ab1d-c1164f78f106. Other implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","Whether an implicit agreement or custom on cash payment exists for joint committee 124, and whether a PC 124 collective agreement allows cash payment, was not established; whether a construction company may pay in cash is UNKNOWN. The moment at which a scriptural payment counts as made (art. 5 § 5 of the Act and art. 2 of the royal decree of 5 March 1986) is not covered.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only how wages are paid: scriptural money, the cash exception, the receipt and bank charges.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e2"],"note":"Atomic successor: how wages are paid: scriptural money, the cash exception, the receipt and bank charges."},{"type":"DEPENDS_ON","target":"lk-973f8ede-2f38-43e8-ab1d-c1164f78f106","evidenceIds":["e2"],"note":"An implicit agreement or custom counts only if it was established and published under the royal decree of 26 December 2015."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-11-26","evidenceIds":["e9","e8"],"note":"Latest part: royal decree of 5 March 1986, amended by the royal decree of 19 November 2026 from 26 November 2026. Art. 5, § 1, of the Wage Protection Act (payment in scriptural money) applies from 1 October 2016; the transitional rules of the Act of 23 August 2015, art. 4, are not archived. An earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-90f6f82f-df56-4590-9650-c7e870e2037c

- inputSha256: `4fedf4e58d5213c09dc28967c8ed17f44e517fb434feeac42e1543c7d2a351f1`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-90e60a778c8216a697caccd1 (context), wage-protection-act-1965/p-1c4839a7bdee55a6279a9b36 (cited), wage-protection-act-1965/p-3df9d7196edbf56881f4aee1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-90f6f82f-df56-4590-9650-c7e870e2037c","kind":"obligation","title":"Wage Protection Act art. 5 § 4/1: unpaid wages of an illegally staying third-country national whose postal address and account are unknown to the employer are transferred to the Deposit and Consignment Office","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"Als de werknemer een illegaal verblijvende onderdaan van een derde land is, bedoeld in de wet van 11 februari 2013 tot vaststelling van sancties en maatregelen voor werkgevers van illegaal verblijvende onderdanen van derde landen en zijn postadres en gegevens betreffende zijn bank- of postchequerekening zijn onbekend voor de werkgever"},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"maakt laatstgenoemde, door middel van een overschrijving, het loon dat hij nog niet heeft betaald, over op de postcheque-rekening van de Deposito- en Consignatiekas.]1"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-1c4839a7bdee55a6279a9b36","quote":"(1)<W 2013-02-11/13, art. 11, 023; Inwerkingtreding : 04-03-2013>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Transfers the wage that has not yet been paid to the postal cheque account of the Deposit and Consignment Office.","evidenceIds":["e2"]},"conditions":[{"text":"The worker is an illegally staying third-country national within the meaning of the Act of 11 February 2013, and both the postal address and the bank or postal cheque account details are unknown to the employer.","evidenceIds":["e1"]}],"timing":[{"text":"In force since 4 March 2013 (Act of 11 February 2013, art. 11).","evidenceIds":["e3"]}],"limitations":["Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. No implementing decree is cited in this record; implementing decrees, later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","Split on 23 December 2026 from lk-c20d2f0c-a3dc-4076-8657-4621c6776516; this record states only unpaid wages of an illegally staying worker whose address and account are unknown.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-c20d2f0c-a3dc-4076-8657-4621c6776516","evidenceIds":["e2"],"note":"Atomic successor: unpaid wages of an illegally staying worker whose address and account are unknown."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-03-04","evidenceIds":["e3"],"note":"Wage Protection Act art. 5, § 4/1, was inserted by the Act of 11 February 2013, art. 11, in force on 4 March 2013 (archived amendment marker)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-cfd33865-c150-446c-87a8-20548505243c

- inputSha256: `9075478ad9517d526d42da7660887ac5dfadd76c2d0454b0f1040ddd6fbd86fe`
- dependencyDigests: `{}`
- passages: wage-protection-act-1965/p-d56a96736010119e27eedce0 (context), wage-protection-act-1965/p-2a9b99c42e724bb6b549b3f7 (cited), wage-protection-act-1965/p-babc0833fd791adb135df614 (cited), final-pay-statement-royal-decree-1966-09-27/p-e1776eb58d04b71edb22aa98 (context), final-pay-statement-royal-decree-1966-09-27/p-f1efd229c12c643d038c57ac (cited), final-pay-statement-royal-decree-1966-09-27/p-bb015348b19fff40ff78cf77 (cited), final-pay-statement-royal-decree-1966-09-27/p-5f3f2c3409dae2115b7b58be (cited), final-pay-statement-royal-decree-1966-09-27/p-35a2f3118c27d60ca4b06e7a (cited), final-pay-statement-royal-decree-1966-09-27/p-09514c77d1de627eb9e6fb5f (context), pay-statement-data-royal-decree-2009-09-20/p-8cfc2e9b524834d166735e47 (context), pay-statement-data-royal-decree-2009-09-20/p-a8107d617e106002a349e1f7 (cited), pay-statement-data-royal-decree-2009-09-20/p-7c453b01514b3258112d047c (cited), pay-statement-data-royal-decree-2009-09-20/p-6d46d237964290576e275a53 (cited), pay-statement-data-royal-decree-2009-09-20/p-ab1d610b1c04b42cc93ad192 (context), wage-protection-act-1965/p-f78b273552aebf88e0222b80 (cited), wage-protection-act-1965/p-15cabdc4401969fe1d11c126 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cfd33865-c150-446c-87a8-20548505243c","kind":"obligation","title":"Wage Protection Act art. 15: at each final wage payment the worker receives a pay statement on paper or electronically","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wage-protection-act-1965","passageId":"p-2a9b99c42e724bb6b549b3f7","quote":"Bij elke definitieve betaling wordt aan de werknemer een afrekening overhandigd (, hetzij in papieren vorm, hetzij in elektronische vorm)."},{"id":"e2","sourceId":"wage-protection-act-1965","passageId":"p-2a9b99c42e724bb6b549b3f7","quote":"De Koning kan bepalen dat de afrekening bepaalde gegevens moet bevatten"},{"id":"e3","sourceId":"wage-protection-act-1965","passageId":"p-2a9b99c42e724bb6b549b3f7","quote":"Binnen zes maanden na de inwerkingtreding van deze wet bepalen de paritaire comit"},{"id":"e4","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-f1efd229c12c643d038c57ac","quote":"dat op de datum waarop dit besluit in werking treedt geen beslissing heeft genomen bij toepassing van artikel 15, tweede lid, van die wet, of wiens beslissing op die datum niet algemeen verbindend is verklaard."},{"id":"e5","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-bb015348b19fff40ff78cf77","quote":"De afrekening die aan de werknemer bij elke definitieve betaling wordt overhandigd moet, voor zover ze niet overbodig zijn, de volgende gegevens bevatten:"},{"id":"e6","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-bb015348b19fff40ff78cf77","quote":"5. omvang van de prestaties (uren, dagen, maanden, aantal stuks, enz.);"},{"id":"e7","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-5f3f2c3409dae2115b7b58be","quote":"14. af te trekken bedragen (voorschotten, voordelen in natura, boeten, overdracht van en beslag op loon, enz.), zo nodig in bijlage gedetailleerd te vermelden;"},{"id":"e8","sourceId":"final-pay-statement-royal-decree-1966-09-27","passageId":"p-35a2f3118c27d60ca4b06e7a","quote":"Art. 3. Dit besluit treedt in werking op 1 januari 1967."},{"id":"e9","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-a8107d617e106002a349e1f7","quote":"het aantal overuren dat voor de betrokken betaalperiode geen recht geeft op een fiscale lastenverlaging;"},{"id":"e10","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-a8107d617e106002a349e1f7","quote":"het aantal overuren dat voor de betrokken betaalperiode recht geeft op een fiscale lastenverlaging."},{"id":"e11","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-a8107d617e106002a349e1f7","quote":"Deze gegevens moeten in aparte rubrieken worden onderverdeeld."},{"id":"e12","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-a8107d617e106002a349e1f7","quote":"het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comit"},{"id":"e13","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-7c453b01514b3258112d047c","quote":"het bedrag van de sociale werkbonus"},{"id":"e14","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-7c453b01514b3258112d047c","quote":"het bedrag van de fiscale werkbonus"},{"id":"e15","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-7c453b01514b3258112d047c","quote":"(1)<Ingevoegd bij KB 2024-03-05/05, art. 2, 002; Inwerkingtreding : 01-04-2024>"},{"id":"e16","sourceId":"pay-statement-data-royal-decree-2009-09-20","passageId":"p-6d46d237964290576e275a53","quote":"Art. 2. Dit besluit heeft uitwerking met ingang van 1 juli 2009."},{"id":"e17","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht"},{"id":"e18","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"§ 2. De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15 voor zover zij, gedurende de periode van tewerkstelling bedoeld in paragraaf 1, 1°, van dit artikel, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :"},{"id":"e19","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden."},{"id":"e20","sourceId":"wage-protection-act-1965","passageId":"p-babc0833fd791adb135df614","quote":"§ 5. Na afloop van de door de Koning krachtens § 2 vastgestelde periode zijn de werkgevers verplicht de in artikel 15 bedoelde afrekening op te stellen overeenkomstig ditzelfde artikel."},{"id":"e21","sourceId":"wage-protection-act-1965","passageId":"p-f78b273552aebf88e0222b80","quote":"van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht"},{"id":"e22","sourceId":"wage-protection-act-1965","passageId":"p-f78b273552aebf88e0222b80","quote":"§ 2. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15."}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Hands the worker a pay statement (afrekening) at every final payment, on paper or in electronic form.","evidenceIds":["e1"]},"conditions":[{"text":"The King may prescribe data that the statement must contain and how they are grouped in headings (power, not a direct rule); the joint committees determine which data the document must contain, and the Act provides that the King acts on the National Labour Council's advice where they fail to do so or no joint committee exists.","evidenceIds":["e2","e3"]},{"text":"Royal decree of 27 September 1966 (private sector): the statement must contain, as far as they are not superfluous, fifteen items, among them the employer's name and address, the worker's name and registration number with the employer, the period covered, the extent of the performances (hours, days, months, pieces), the base wage, the sums due in cash (for work done, overtime supplements, public holidays and compensatory rest, maintained wage during suspension, premiums) and benefits in kind, the gross total, social-security deductions, the taxable amount, the withholding tax, the net sum, the amounts to deduct (advances, benefits in kind, fines, assignment and attachment of wage) and the net amount to pay. By its art. 1 this decree applies only to employers for whom no joint committee exists or whose joint committee had, on 1 January 1967, taken no decision under art. 15, second paragraph, of the Act, or none declared generally binding.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Royal decree of 20 September 2009 (all statements under art. 15, where applicable): the statement shows, in separate headings, the number of overtime hours of the pay period that give no right to a tax reduction and the number that do; overtime here means the overtime of art. 29 of the Labour Act and also the hours for which a wage supplement is granted under art. 7, § 1, second paragraph, of royal decree no. 213 on working time in construction (PC 124). Since 1 April 2024 it also shows, in separate headings, the amount of the social work bonus and of the fiscal work bonus.","evidenceIds":["e9","e10","e11","e12","e13","e14","e15"]}],"exceptions":[{"text":"Art. 15bis: an employer whose undertaking carries on real, substantial activities in a country other than Belgium and who temporarily employs workers in Belgium is exempt from drawing up this statement for a period set by the King, provided it supplies the designated officials, on request, with the comparable pay documents of the country where it is established and/or a translation. It must draw up the statement if it does not supply the requested documents, and after that period. The conditions are recorded in lk-5a37d7d7-c3be-41b7-8ca4-05985ef10b23.","evidenceIds":["e17","e18","e19","e20"]},{"text":"Art. 15ter: an employer established abroad with real, substantial activities there who employs drivers in Belgium temporarily in the road-transport sector is exempt from drawing up this statement (§ 2).","evidenceIds":["e21","e22"]}],"timing":[{"text":"The 1966 decree entered into force on 1 January 1967; the 2009 decree has effect from 1 July 2009; its art. 1bis (work bonus) from 1 April 2024.","evidenceIds":["e8","e16","e15"]}],"limitations":["Research package rq-4a514a41b530d811d3f9ce412ce8173b; passages cited: p-2a9b99c42e724bb6b549b3f7.","9 December 2026, archived texts: the royal decrees of 27 September 1966 (final-pay-statement-royal-decree-1966-09-27) and 20 September 2009 (pay-statement-data-royal-decree-2009-09-20) were read and added. Whether the 1966 list applies to a PC 124 employer depends on whether the Joint Committee for Construction had a generally binding decision under art. 15 on 1 January 1967; no such decision is in the archive, so that point stays open. The 2009 decree names the royal decree no. 213 hours explicitly and has no such scope limit.","9 December 2026, later saved texts: a PC 124 rule on pay-slip content is now saved with its binding decree. The royal decree of 10 April 2015 (pc124-travel-cao-binding-2015-04-10) declares generally binding the agreement of 12 June 2014 on travel costs, whose art. 9 says the pay slip states the amount of the mobility allowance and that a monthly written per-day detail of kilometres is handed over with the pay slip; this is recorded in lk-4cdca7b6-f3cc-464e-8882-cf817b56965f and, for the 2019 agreement, lk-c065dfa8-d7d3-4033-aba4-daff86430744, and is not repeated here. It is an agreement on travel costs, not a decision of the joint committee under art. 15 on the content of the pay statement, so the question whether the 1966 list applies to a PC 124 employer stays open.","For Flie: pay statements come from the payroll provider; Flie does not issue them. The split of overtime hours by tax treatment is a payroll matter; Flie's export can only carry the hours and the kind of overtime the company recorded.","Archived consolidated Justel text of the Act of 12 April 1965 on the protection of workers' wages (legislation; Justel text updated to 14 April 2026). The passages have no recorded versionId. Later amendments, implementing royal decrees, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-04-01","evidenceIds":["e15"],"note":"Latest part: the social and fiscal work bonus on the pay statement, inserted in the royal decree of 20 September 2009 from 1 April 2024 (royal decree of 5 March 2024, art. 2). The other parts are older, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358

- inputSha256: `1ecfd7ff3c596ae8753696cc407bddb1be072d996651b8f103d22bdd0e9b9f56`
- dependencyDigests: `{}`
- passages: walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-dbf1257e00c5cbac6cddcc4e (context), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-a60b5f46fa429bf26afa7d1b (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-57522cf34ed07404e7695a62 (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-ab54ff10f9ee5baae002281b (cited), walloon-site-coordination-exemptions-decree-2015-07-16-fr/p-0f100c1f45734f48fc8b2d6b (context), walloon-road-works-decree-2009/p-3480c4aefa14aa77c481b5b2 (context), walloon-road-works-decree-2009/p-2f004dccb03670c2ec929bfe (cited), walloon-road-works-decree-2009/p-d4113d48b9b397997514ccfb (context), walloon-road-works-decree-2009/p-0f1a38132ea4009f5c296a5a (context), walloon-road-works-decree-2009/p-f868a229804a9ede7290e89c (cited), walloon-road-works-decree-2009/p-2889c98dd6673639162f3ced (context), walloon-road-works-decree-2009/p-40e96fd45bc9b0f656a38d99 (context), walloon-road-works-decree-2009/p-141e0df94b7c6c6b0fa4d4c0 (cited), walloon-road-works-decree-2009/p-0620ab8c13c49fc2b51e1d28 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358","kind":"deadline","title":"Walloon technical regulation of 20 March 2015 arts. 4 and 5, with art. 32 § 2 of the decree of 30 April 2009: urgent works, works under a final court decision and works under a European Commission formal notice are exempt from the prior site-execution authorisation of art. 19 of that decree but must be reported to the road or watercourse manager at the latest on the first working day after the works, and, except in force majeure, persons referred to in art. 8 of the decree must also warn the manager before the works start; openings under 5 m² and at most 5 m long without opening traffic lanes, regional-domain works without opening it (except resurfacing) and ordinary watercourse maintenance must be reported at least five days before the works start; exempt persons are still treated as authorisation holders for the decree's execution rules","jurisdiction":"BE-WAL","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"Les chantiers et les types de chantiers visés à l'article 19 du décret sont dispensés de l'autorisation préalable d'exécution de chantier:"},{"id":"e2","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes"},{"id":"e3","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"2° en vertu d'une décision des autorités judiciaires qui n'est plus susceptible de recours."},{"id":"e4","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"3° en vertu d'une mise en demeure de la Commission européenne"},{"id":"e5","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"Ces chantiers font cependant l'objet d'une information auprès du gestionnaire au plus tard le premier jour ouvrable suivant les travaux."},{"id":"e6","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"§2. Les chantiers suivants font cependant l'objet d'une information auprès du gestionnaire au plus tard cinq jours avant le début des travaux:"},{"id":"e7","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"1° en vertu de leur importance limitée: les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres"},{"id":"e8","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"a) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie,"},{"id":"e9","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"b) les travaux ordinaires de curage, d'entretien et de réparation"},{"id":"e10","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-ab54ff10f9ee5baae002281b","quote":"Les personnes dispensées à l'article 4 sont néanmoins considérées comme bénéficiaires d'autorisation pour l'application des articles 29, 32, 34, 35, 36 37, 39, 38, 40, 41, et 42, du décret."},{"id":"e11","sourceId":"walloon-road-works-decree-2009","passageId":"p-2f004dccb03670c2ec929bfe","quote":"sont dispensés de l'autorisation d'exécution de chantier."},{"id":"e12","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"Cette dispense d'autorisation d'exécution de chantier est applicable lorsque les délais imposés dans cette décision ne permettent pas l'obtention d'une autorisation d'exécution de chantier;"},{"id":"e13","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-a60b5f46fa429bf26afa7d1b","quote":"lorsque la procédure de coordination rend impossible l'exécution des travaux dans le délai prescrit par le droit européen."},{"id":"e14","sourceId":"walloon-site-coordination-exemptions-decree-2015-07-16-fr","passageId":"p-57522cf34ed07404e7695a62","quote":"ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire."},{"id":"e15","sourceId":"walloon-road-works-decree-2009","passageId":"p-f868a229804a9ede7290e89c","quote":"§2. Sauf force majeure, sont également tenues d'avertir le gestionnaire (...), avant le début des travaux, les personnes (...) visées à l'article 8 exécutant un chantier dispensé d'autorisation d'exécution de chantier."},{"id":"e16","sourceId":"walloon-road-works-decree-2009","passageId":"p-141e0df94b7c6c6b0fa4d4c0","quote":"29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018"}],"actor":{"text":"Persons who carry out works under, on or above Walloon roads or watercourses that would otherwise need a site-execution authorisation under art. 19 of the decree.","evidenceIds":["e1","e11"]},"action":{"text":"Urgent works, works ordered by a final court decision whose time limits do not allow obtaining an authorisation, and works under a European Commission formal notice where the coordination procedure (the regulation's wording) makes it impossible to carry out the works within the time required by European law are exempt from the prior site-execution authorisation, but are reported to the manager; except in force majeure, a person referred to in art. 8 of the decree who carries out an exempt site also warns the manager before the works start.","evidenceIds":["e1","e2","e3","e4","e5","e12","e13","e15"]},"conditions":[{"text":"Works without opening traffic lanes with a public-domain opening under 5 m² and at most 5 m long (such as a cabinet, a connection or poles), regional-domain works not requiring opening it (except resurfacing) and ordinary cleaning, maintenance and repair works within the meaning of art. 6 of the law of 28 December 1967, together with all works under, on or above non-navigable watercourses that do not require opening the manager's domain, are reported to the manager in advance.","evidenceIds":["e6","e7","e8","e9","e14"]},{"text":"Exempt persons are still treated as authorisation holders for decree arts. 29, 32 and 34 to 42.","evidenceIds":["e10"]}],"timing":[{"text":"Urgent, court-ordered and Commission-notice works: information to the manager at the latest on the first working day after the works. That information does not replace the warning of art. 32 § 2 of the decree (in force 1 April 2018): except in force majeure, a person referred to in art. 8 of the decree who carries out an exempt site warns the manager before the works start.","evidenceIds":["e5","e15","e16"]},{"text":"Small openings, regional-domain works without opening and ordinary watercourse maintenance: information to the manager at the latest five days before the works start.","evidenceIds":["e6"]}],"quantities":[{"text":"Opening under 5 m², at most 5 m long; information 5 days before (small openings, works without opening, ordinary maintenance); information by the first working day after the works (urgent, court-ordered and Commission-notice works), besides the warning before the start under decree art. 32 § 2.","evidenceIds":["e5","e6","e7","e15"]}],"limitations":["Research package rq-43da623a0aa3e7b7af3b34043315e757 (walloon-site-coordination-exemptions-decree-2015-07-16-fr). Assigned passages p-a60b5f46fa429bf26afa7d1b (art. 4 § 1) and p-57522cf34ed07404e7695a62 (art. 4 § 2); context passages p-ab54ff10f9ee5baae002281b (art. 5) and walloon-road-works-decree-2009 p-2f004dccb03670c2ec929bfe (decree art. 19).","Source: Walloon Government order of 16 July 2015 approving the technical regulation of the Site Coordination Commission of 20 March 2015 on the exemptions of arts. 10, 12 and 19 of the decree of 30 April 2009 (Wallex French text; M.B. 2 September 2015; shown as in force from 12 September 2015 with no end date). Later amendments, and whether a newer regulation replaced it, were not verified. Applies in the Walloon Region only.","Context in walloon-road-works-decree-2009: art. 8 lists the persons who must register (network operators and anyone entitled to use the road or watercourse for works), art. 10 (programming, in force 1 June 2017 per the Wallex note), art. 12 (coordination) and art. 19 (execution authorisation). Registration under art. 8 is covered by lk-0c1dbdb5-055c-4cbf-a9bb-5cc809551616.","Art. 4 § 2 does not say expressly that its works are exempt from authorisation; it is read here from its place in art. 4 ('cependant') and should be confirmed. Whether 'cinq jours' are calendar or working days is not stated in the passage. Of decree arts. 29 to 42 only art. 32 § 2 is recorded here. Regulation art. 5 treats exempt persons as authorisation holders for the whole of art. 32, whose § 1 requires authorisation holders to warn the manager by sending ('par envoi') at the latest seven days before the works start (p-0f1a38132ea4009f5c296a5a), while § 2 deals specifically with exempt sites and sets no number of days; whether the seven-day period also binds exempt persons is not settled by the texts. No text read says when an exempt urgent, court-ordered or Commission-notice site counts as force majeure.","For Flie: Flie does not file with the Walloon coordination platform (PoWalCo). A Walloon road or watercourse work order could hold the exemption ground chosen by the office and the information deadline as a reminder; the choice of exemption is the company's own and Flie must not claim an information was sent.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2018-04-01","evidenceIds":["e16"],"note":"Latest start among the parts of this record: arts. 12 to 25 and 29 to 42 of the Walloon decree of 30 April 2009 are in force from 1 April 2018 (art. 52). The technical regulation itself is shown by Wallex as in force from 12 September 2015. Wallex lists amending decrees of 2018 and 2020 but marks none under arts. 19 or 32."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-55446441-3bc1-49aa-aea7-039f6601394a

- inputSha256: `276b34f881c1d8ecd07aae1245430db2a1987576b0bf5d4a00653dd4e252d817`
- dependencyDigests: `{}`
- passages: welfare-act-1996/p-0373747d51a8a9d409566d1d (cited), welfare-act-1996/p-805e51fe8380e290232af35e (cited), welfare-act-1996/p-31b294cd6c055ab967ad5b9a (cited), welfare-act-1996/p-1e77ab4128f3d83f938c894a (cited), welfare-act-1996/p-a53f6a25e9b7ba56709db55a (cited), welfare-act-1996/p-17e023384f688c0bcde3f409 (context), social-criminal-law-amendment-act-2026-03-16/p-c5d5cfd0758a573963a998bf (context), social-criminal-law-amendment-act-2026-03-16/p-2af3c7ea6c46fcd72dd5ed20 (cited), social-criminal-law-amendment-act-2026-03-16/p-724887f8365fba921e77e149 (context), privacy-act-2018/p-f1b99d6ba2c4c445b99f74fa (context), privacy-act-2018/p-8415742218e520eda236434b (cited), privacy-act-2018/p-4e45a3f582a2fc1f704de13e (context), welfare-act-1996/p-bf0c3515befbaf1c2ba7af1f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-55446441-3bc1-49aa-aea7-039f6601394a","kind":"obligation","title":"Psychosocial files stay confidential: prevention adviser and confidential person are bound by professional secrecy, the employer gives a copy of the adviser's opinion only to the worker facing changed conditions or, where the request concerns violence, harassment or unwanted sexual behaviour at work, to the requester or accused person considering court action, and art. 32septiesdecies, as worded, excludes, subject to the reservations it states, the data subject's access to the listed documents by derogation from the repealed Act of 8 December 1992 (Welfare Act arts. 32quinquiesdecies-32septiesdecies)","jurisdiction":"BE","regulatoryIds":["REG-5a30188b-8bc3-42d2-917c-918d4c67b5fd","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"De werkgever bezorgt uitsluitend aan de volgende personen een afschrift van het advies van de preventieadviseur"},{"id":"e2","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"en de vertrouwenspersonen zijn gehouden door het beroepsgeheim bedoeld in"},{"id":"e3","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"de werknemer ten aanzien van wie de werkgever in toepassing van dit hoofdstuk overweegt maatregelen te nemen die de arbeidsvoorwaarden van de werknemer kunnen wijzigen;"},{"id":"e4","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"in de hypothese dat zij overwegen een rechtsvordering in te stellen."},{"id":"e5","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"de elementen van het advies die noodzakelijk zijn om deze doelstelling te bereiken."},{"id":"e6","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"deelt de preventieadviseur, van zodra het verzoek werd aanvaard, de identiteit van de verzoeker mee aan de werkgever"},{"id":"e7","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"geen toegang tot de persoonsgegevens en de oorsprong van de gegevens die opgenomen zijn in de volgende documenten :"},{"id":"e8","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"In afwijking van artikel 10 van de wet van 8 december 1992"},{"id":"e9","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"<W 2014-02-28/21, art. 25, 029; Inwerkingtreding : 01-09-2014>"},{"id":"e10","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"<W 2014-02-28/21, art. 26, 029; Inwerkingtreding : 01-09-2014>"},{"id":"e11","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"Indien de werkgever het noodzakelijk acht met het oog op de toepassing van de preventiemaatregelen, bezorgt hij aan de leden van de hi"},{"id":"e12","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"behalve in het kader van de informatie bedoeld in artikel 32/2,"},{"id":"e13","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"schriftelijk de werkgever over de risico's met een collectief karakter die voortvloeien uit het verzoek"},{"id":"e14","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"overhandigt de preventieadviseur een schriftelijk advies dat handelt over de resultaten van het onpartijdig onderzoek van het verzoek en waarvan de inhoud wordt vastgesteld door de Koning, aan de werkgever"},{"id":"e15","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"[3 artikel 352]3 van het Strafwetboek."},{"id":"e16","sourceId":"welfare-act-1996","passageId":"p-0373747d51a8a9d409566d1d","quote":"(2)<W 2023-04-07/29, art. 16, 045; Inwerkingtreding : 01-06-2023>"},{"id":"e17","sourceId":"welfare-act-1996","passageId":"p-0373747d51a8a9d409566d1d","quote":"(3)<W 2026-03-16/16, art. 3, 050; Inwerkingtreding : 01-09-2026>"},{"id":"e18","sourceId":"social-criminal-law-amendment-act-2026-03-16","passageId":"p-2af3c7ea6c46fcd72dd5ed20","quote":"worden de woorden \"artikel 458\" vervangen door de woorden \"artikel 352\"."},{"id":"e19","sourceId":"privacy-act-2018","passageId":"p-8415742218e520eda236434b","quote":"De wet van 8 december 1992 tot bescherming van de persoonlijke levensfeer ten opzichte van de verwerking van persoonsgegevens wordt opgeheven."},{"id":"e20","sourceId":"welfare-act-1996","passageId":"p-805e51fe8380e290232af35e","quote":"de persoon die een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk heeft ingediend of de in dit verzoek vermelde aangeklaagde, in de hypothese dat zij overwegen een rechtsvordering in te stellen."},{"id":"e21","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"onder voorbehoud van de toepassing van artikel 32quinquiesdecies, tweede lid, 1°"},{"id":"e22","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"het verzoek tot formele psychosociale interventie, onder voorbehoud van de toepassing van artikel 32quaterdecies, eerste lid, en artikel 32quinquiesdecies, tweede lid, 3°, b)"},{"id":"e23","sourceId":"welfare-act-1996","passageId":"p-31b294cd6c055ab967ad5b9a","quote":"werden gehoord door de preventieadviseur, onder voorbehoud van de toepassing van artikel 32quaterdecies, tweede lid;"},{"id":"e24","sourceId":"welfare-act-1996","passageId":"p-1e77ab4128f3d83f938c894a","quote":"De werknemer die een formele psychosociale interventie verzoekt, ontvangt een kopie van zijn verzoek."},{"id":"e25","sourceId":"welfare-act-1996","passageId":"p-1e77ab4128f3d83f938c894a","quote":"In het kader van een formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk, ontvangen de aangeklaagde en de getuigen een kopie van hun verklaringen."},{"id":"e26","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"hij deelt aan de aangeklaagde de feiten mee die hem ten laste worden gelegd;"},{"id":"e27","sourceId":"welfare-act-1996","passageId":"p-a53f6a25e9b7ba56709db55a","quote":"delen de preventieadviseur en de vertrouwenspersoon aan de personen die eraan deelnemen de informatie mee die naar hun mening pertinent is voor het goede verloop van deze interventie;"}],"actor":{"text":"The prevention adviser and the confidential persons (professional secrecy, art. 32quinquiesdecies); the employer that receives the prevention adviser's opinion on a formal psychosocial request (copies of the opinion, art. 32sexiesdecies).","evidenceIds":["e1","e2"]},"action":{"text":"Give a copy of the opinion only to the worker towards whom measures changing working conditions are considered, and, where the formal request concerns violence, harassment or unwanted sexual behaviour at work, to the requester or the accused person named in it if they consider legal action; where the employer deems it necessary for applying the prevention measures, give the members of the requester's hierarchical line the elements of the opinion needed for that purpose.","evidenceIds":["e3","e4","e5","e11","e20"]},"conditions":[{"text":"By exception to secrecy, once the formal request is accepted the adviser tells the employer the requester's identity, except in the context of the information referred to in art. 32/2, § 3, second paragraph (a request about risks of a collective nature); informs the employer in writing of the risks of a collective nature arising from the request; and hands the employer a written opinion on the results of the impartial examination of the request (art. 32quinquiesdecies, second paragraph, 2° a) to c)).","evidenceIds":["e6","e12","e13","e14"]}],"exceptions":[{"text":"Art. 32septiesdecies, as worded, states that by derogation from art. 10 of the Act of 8 December 1992 (since repealed by art. 280 of the Act of 30 July 2018) the person concerned has no access to the personal data and their origin in: the adviser's and confidential person's notes of informal interviews (subject to the information they share with the participants), the formal request (but the requester receives a copy of it and, in cases of violence, harassment or unwanted sexual behaviour at work, the accused person is told the facts alleged), statements of persons heard (but in such cases the accused person and the witnesses receive a copy of their own statements), the adviser's opinion (subject to the disclosure rules) and special personal data noted by them. Its effect next to GDPR art. 15 and art. 23 was not verified.","evidenceIds":["e7","e8","e19","e21","e22","e23","e24","e25","e26","e27"]}],"timing":[{"text":"Wording of the Act of 28 February 2014, in force 1 September 2014.","evidenceIds":["e9","e10"]},{"text":"Art. 32quinquiesdecies as amended by the Act of 7 April 2023, art. 16 (in force 1 June 2023; points 3° a) and f)), and by the Act of 16 March 2026, art. 3 (in force 1 September 2026), which replaced 'artikel 458' by 'artikel 352' of the Criminal Code ('Strafwetboek') in the professional-secrecy sentence; the secrecy duty itself is unchanged in substance.","evidenceIds":["e15","e16","e17","e18"]}],"limitations":["Text read in the archived Justel consolidation of the Welfare Act of 4 August 1996 (welfare-act-1996, Dutch), whose title note gives text updates to 1 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign and the degree sign with U+FFFD, so quotes stop before those characters and some end mid-phrase.","Art. 32septiesdecies still refers to art. 10 of the repealed Act of 8 December 1992; how it applies alongside GDPR art. 15 and art. 23 restrictions was not checked. Relevance to Flie: psychosocial documents do not belong in Flie, and Flie's personal-data export must not be relied on for them.","Research proposition read against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-11: added the later amendments of art. 32quinquiesdecies from its archived footnotes and from art. 3 of the Act of 16 March 2026 (timing), the condition that the hierarchical line receives elements of the opinion only if the employer deems it necessary (art. 32sexiesdecies, second paragraph), the art. 32/2, § 3, second paragraph carve-out from the identity disclosure with quotes for 2° b) and c), and the repeal of the Act of 8 December 1992 by art. 280 of the Act of 30 July 2018 (title and exception now qualify the access exclusion). The title now says the employer 'gives' the copy only to the listed persons ('bezorgt uitsluitend aan'). Atomicity: the record still joins three articles with different actors (secrecy of adviser and confidential persons, the employer's copies, the access exclusion); the actor now names each, and a split was not made because the claims are short and consistent."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-09-01","evidenceIds":["e15","e17"],"note":"Latest start among the parts: the reference to art. 352 of the Criminal Code in art. 32quinquiesdecies Welfare Act applies from 1 September 2026 (Act of 16 March 2026, art. 3). The duties themselves are older: the wording of the other articles dates from 1 September 2014 and other points of art. 32quinquiesdecies from 1 June 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-971c4df6-bfdf-4c59-9668-278ecccdac19

- inputSha256: `df76ce2966168e0a3cfe2320103e317912ed9ad5df80828c22b3c06ee821d947`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-89a6f2e29451c2c11b6f3da7 (context), wellbeing-at-work-code-2017/p-4e08f68b67891d524f4948c9 (cited), wellbeing-at-work-code-2017/p-5489b82b46e1c1f2f1b16c14 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-971c4df6-bfdf-4c59-9668-278ecccdac19","kind":"obligation","title":"From 1 January 2026 the employer regularly informs all workers that an incapacitated worker may ask for a visit before return to work and of their rights; the employer may ask the occupational physician to invite an incapacitated worker, who need not accept; the employer bears the worker's travel costs for the visit (Code art. I.4-71/4 §§ 1, 3 and 7)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4e08f68b67891d524f4948c9","quote":"informeert de werkgever alle werknemers regelmatig over de mogelijkheid om een bezoek voorafgaand aan de werkhervatting te vragen in geval van arbeidsongeschiktheid"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4e08f68b67891d524f4948c9","quote":"De werkgever kan de preventieadviseur-arbeidsarts verzoeken om een arbeidsongeschikte werknemer uit te nodigen voor een bezoek voorafgaand aan de werkhervatting."},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4e08f68b67891d524f4948c9","quote":"De werkgever neemt de verplaatsingskosten van de werknemer voor het bezoek voorafgaand aan de werkhervatting voor zijn rekening."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4e08f68b67891d524f4948c9","quote":"De werknemer is niet verplicht om in te gaan op deze uitnodiging van de preventieadviseur-arbeidsarts."},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4e08f68b67891d524f4948c9","quote":"De preventieadviseur-arbeidsarts informeert de werkgever indien de werknemer niet ingaat op zijn uitnodiging."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-4e08f68b67891d524f4948c9","quote":"<Ingevoegd bij KB 2025-12-17/05, art. 8, 032; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Inform all workers regularly of the possibility to ask for a pre-return visit in case of incapacity and of their rights; optionally ask the physician to invite an incapacitated worker; pay the worker's travel costs for the visit.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The worker is not obliged to accept the employer-initiated invitation; the physician tells the employer if he does not.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Art. I.4-71/4 inserted by the royal decree of 17 December 2025, in force 1 January 2026.","evidenceIds":["e6"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The package passage is labelled mechanically 'Art. I.4' and is art. I.4-71/4. How often 'regularly' is, and any transitional rule of the royal decree of 17 December 2025 (not archived), were not found in the text read. Relevance to Flie: the company may record that it informed workers; Flie should not hold medical content.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-10: split from the compound record lk-7e35058a-3bf9-42a4-a924-d83ea9c36d4d, which two independent reviews found joined two separately amendable articles with different triggers (art. I.4-71/2 work-rules contact procedure and art. I.4-71/4 pre-return visit). This record keeps the art. I.4-71/4 claims and evidence unchanged; the stale note that art. I.4-71/2 was context outside the package is not carried over."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7e35058a-3bf9-42a4-a924-d83ea9c36d4d","evidenceIds":["e1","e3"],"note":"Atomic successor: the information duty, optional employer request and travel costs of art. I.4-71/4, which the original joined with the art. I.4-71/2 work-rules procedure."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e6"],"note":"Art. I.4-71/4 of the Code on well-being at work was inserted by art. 8 of the royal decree of 17 December 2025, in force on 1 January 2026. The decree itself is not archived, so its transitional provisions were not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-edccc03d-2247-4248-8e78-1b49940ef209

- inputSha256: `ce18c0cbe6c7b01e312a33c1fb38bcf0147cfa8d9eb8ba1b0e1961b4b2aa5058`
- dependencyDigests: `{}`
- passages: wellbeing-at-work-code-2017/p-5edc8734f9585ff1761b990a (context), wellbeing-at-work-code-2017/p-efe439f7872719886b21c283 (cited), wellbeing-at-work-code-2017/p-89a6f2e29451c2c11b6f3da7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-edccc03d-2247-4248-8e78-1b49940ef209","kind":"obligation","title":"From 1 January 2026 the employer must lay down in the work rules a procedure for keeping contact with incapacitated workers, stating at least who contacts them and how often; the procedure is part of an active absence policy and may never aim to check whether health-related absence is justified (Code art. I.4-71/2)","jurisdiction":"BE","regulatoryIds":["REG-8e0f99f0-88ee-4621-995c-e5ee181a2b66","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"wellbeing-at-work-code-2017","passageId":"p-efe439f7872719886b21c283","quote":"De werkgever neemt in het arbeidsreglement een procedure op voor het onderhouden van contact met arbeidsongeschikte werknemers"},{"id":"e2","sourceId":"wellbeing-at-work-code-2017","passageId":"p-efe439f7872719886b21c283","quote":"door wie de arbeidsongeschikte werknemer gecontacteerd zal worden;"},{"id":"e3","sourceId":"wellbeing-at-work-code-2017","passageId":"p-efe439f7872719886b21c283","quote":"de frequentie van het contact."},{"id":"e4","sourceId":"wellbeing-at-work-code-2017","passageId":"p-efe439f7872719886b21c283","quote":"Deze procedure maakt deel uit van een actief afwezigheidsbeleid"},{"id":"e5","sourceId":"wellbeing-at-work-code-2017","passageId":"p-efe439f7872719886b21c283","quote":"Deze procedure beoogt in geen geval na te gaan of de afwezigheid van de werknemers om gezondheidsredenen gegrond is."},{"id":"e6","sourceId":"wellbeing-at-work-code-2017","passageId":"p-efe439f7872719886b21c283","quote":"<Ingevoegd bij KB 2025-12-17/05, art. 6, 032; Inwerkingtreding : 01-01-2026>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Include in the work rules a procedure for keeping contact with incapacitated workers that lays down at least who will contact the incapacitated worker and the frequency of the contact.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The contact procedure is part of an active absence policy and may never aim to check whether health-related absence is justified.","evidenceIds":["e4","e5"]}],"timing":[{"text":"Art. I.4-71/2 inserted by the royal decree of 17 December 2025, in force 1 January 2026.","evidenceIds":["e6"]}],"limitations":["Text read in the archived Justel consolidation of the Code on well-being at work of 28 April 2017 (wellbeing-at-work-code-2017, Dutch), whose title note gives text updates to 3 June 2026; force on 8 December 2026 was not verified against the Belgian Official Gazette. The extraction replaces the section sign, the degree sign and some accented letters with U+FFFD, so quotes stop before those characters and some end mid-phrase.","The deadline for adapting existing work rules and any transitional rule lie in the royal decree of 17 December 2025, which is not archived, so they are unknown. The procedure for amending work rules (Work Rules Act) was not read. Relevance to Flie: a contact log for absent workers must not become a control on whether sickness is genuine.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","LR5 improvement 2026-12-10: split from the compound record lk-7e35058a-3bf9-42a4-a924-d83ea9c36d4d, which two independent reviews found joined two separately amendable articles with different triggers (art. I.4-71/2 work-rules contact procedure and art. I.4-71/4 pre-return visit). This record keeps the art. I.4-71/2 claims and evidence unchanged; art. I.4-71/2 is the cited passage, not context outside the package."],"relationships":[{"type":"SPLIT_FROM","target":"lk-7e35058a-3bf9-42a4-a924-d83ea9c36d4d","evidenceIds":["e1"],"note":"Atomic successor: the work-rules contact procedure of art. I.4-71/2, which the original joined with the art. I.4-71/4 pre-return visit."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e6"],"note":"Art. I.4-71/2 of the Code on well-being at work was inserted by art. 6 of the royal decree of 17 December 2025, in force on 1 January 2026. The decree itself is not archived, so its transitional provisions were not read."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### temporary-work-act-1987-recopy-2026-12 p-526a541b0af27172ebb57bf7 (context by lk-cd2b9dbb-d6db-4063-b8f9-0933303b8ff0, lk-d4ccb251-f110-495b-a5d5-2fd0277f6009, lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9)

```text
Art. 7. Voor de toepassing van deze wet, wordt verstaan onder :
1° uitzendbureau : de onderneming waarvan de activiteit erin bestaat uitzendkrachten in dienst te nemen om hen ter beschikking van gebruikers te stellen met het oog op de uitvoering van een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid;
2° arbeidsovereenkomst voor uitzendarbeid : de overeenkomst waarbij een uitzendkracht zich tegenover een uitzendbureau verbindt om, tegen loon, een bij of krachtens hoofdstuk I van deze wet toegelaten tijdelijke arbeid bij een gebruiker te verrichten;
3° uitzendkracht : de werknemer die zich door een arbeidsovereenkomst voor uitzendarbeid verbindt om ter beschikking van één of meer gebruikers te worden gesteld.
```

### temporary-work-act-1987-recopy-2026-12 p-e2c6661cf82ab083d844f97b (cited by lk-cd2b9dbb-d6db-4063-b8f9-0933303b8ff0, lk-d4ccb251-f110-495b-a5d5-2fd0277f6009, lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9)

```text
Art. 8.[1 § 1. Geen bewijs wordt toegelaten tegen het vermoeden dat de overeenkomst bedoeld onder artikel 7, 2°, een arbeidsovereenkomst is.
De bepalingen van de artikelen 2, 3 en 5 zijn van toepassing op de arbeidsovereenkomst voor uitzendarbeid.
§ 2.[2 ...]2
De arbeidsovereenkomst voor uitzendarbeid moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt.
Voor de toepassing van [2 het eerste lid]2 wordt de elektronisch ondertekende overeenkomst beschouwd als een schriftelijke overeenkomst, op voorwaarde dat de elektronische ondertekening gebeurt :
- door een gekwalificeerde elektronische handtekening of een gekwalificeerd elektronisch zegel, bedoeld in respectievelijk artikel 3.12. en 3.27. van Verordening (EU) nr. 910/2014 van het Europees Parlement en de Raad van 23 juli 2014 betreffende elektronische identificatie en vertrouwensdiensten voor elektronische transacties in de interne markt en tot intrekking van Richtlijn 1999/93/EG,
- of door een andere elektronische handtekening die toelaat de identiteit van de partijen, hun instemming met de inhoud van de overeenkomst en het behoud van de integriteit van die overeenkomst te verzekeren. In geval van betwisting is het aan het uitzendbureau om aan te tonen dat deze elektronische handtekening daadwerkelijk deze functies verzekert.
§ 3. Bij ontstentenis van een geschrift overeenkomstig de bepalingen van paragraaf 2 gelden voor de arbeidsovereenkomst voor uitzendarbeid uitsluitend de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten. In dat geval kan de uitzendkracht echter binnen zeven dagen na de indiensttreding, zonder opzegging noch vergoeding, een einde maken aan de overeenkomst.
Het vorige lid is evenwel niet van toepassing wanneer de volgende voorwaarden cumulatief vervuld zijn:
1° [2 ...]2
2° het uitzendbureau heeft voorafgaand aan de indiensttreding een ontwerp van elektronische arbeidsovereenkomst ter ondertekening toegezonden aan de uitzendkracht, doch de uitzendkracht heeft dat ontwerp van elektronische arbeidsovereenkomst niet ondertekend uiterlijk op het tijdstip waarop hij in dienst treedt;
3° de uitzendkracht heeft zijn arbeidsprestaties bij de gebruiker aangevat op het tijdstip zoals bepaald in het ontwerp van arbeidsovereenkomst als bedoeld in de bepaling onder 2°;
4° het uitzendbureau heeft de indiensttreding van de uitzendkracht aangegeven, in overeenstemming met het koninklijk besluit van 5 november 2002 tot invoering van een onmiddellijke aangifte van tewerkstelling en met toepassing van artikel 38 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels, uiterlijk op het tijdstip waarop de uitzendkracht zijn arbeidsprestaties bij de gebruiker heeft aangevat.
§ 4. Een exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid wordt opgeslagen bij een verlener van een elektronische archiveringsdienst die of bij een uitzendbureau dat voor eigen rekening dergelijke dienst verleent. Deze elektronische opslag is kosteloos in hoofde van de uitzendkracht en dient ten minste gewaarborgd te worden totdat een termijn van vijf jaar te rekenen vanaf het einde van de arbeidsovereenkomst voor uitzendarbeid is verstreken. De toegang van de uitzendkracht tot het bewaarde exemplaar wordt op elk moment gewaarborgd. Drie maanden voor het verstrijken van deze periode vraagt de verlener van de elektronische archiveringsdienst of het uitzendbureau aan de uitzendkracht, via aangetekende zending, wat er dient te gebeuren met het bij hem bewaarde exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst voor uitzendarbeid.
Wanneer de uitzendkracht dit wenst, maakt de verlener van de elektronische archiveringsdienst of het uitzendbureau dit document, in een leesbare en gebruiksklare vorm, over aan de vzw SIGeDIS, opgericht overeenkomstig artikel 12 van het koninklijk besluit van 12 juni 2006 tot uitvoering van Titel III, hoofdstuk II, van de wet van 23 december 2005 betreffende het generatiepact, met het oog op een overname van de elektronische archiveringsdienst.
Indien de door de Koning aangewezen ambtenaren erom verzoeken, dan moet het uitzendbureau onmiddellijk het exemplaar van de door middel van een elektronische handtekening aangegane arbeidsovereenkomst aan hen kunnen voorleggen dat opgeslagen wordt bij de verlener van een elektronische archiveringsdienst die aangewezen is conform artikel 6, § 1, 17°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, of bij haarzelf.
Voor de toepassing van deze paragraaf wordt onder "elektronische archiveringsdienst" verstaan: een dienst zoals bepaald bij artikel I.18.17° en 18°, van het Wetboek van economisch recht.
De elektronische archiveringsdienst dient te voldoen aan de voorwaarden inzake gekwalificeerde elektronische archivering die vastgesteld worden door boek XII, titel 2, van het Wetboek van economisch recht.]1
----------
(1)<W 2016-08-30/10, art. 2, 025; Inwerkingtreding : 01-10-2016>
```

### temporary-work-act-1987-recopy-2026-12 p-f4404edfb00680ee60e748e6 (cited by lk-cd2b9dbb-d6db-4063-b8f9-0933303b8ff0, lk-d4ccb251-f110-495b-a5d5-2fd0277f6009, lk-fa674671-8ae8-4a73-98c9-3ae573fb28d9)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987-recopy-2026-12 p-f31e0476c3561a4cfde205b0 (context by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### labour-act-2026-05-18 p-ba1bc6233da001780d4fc2d0 (context by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 25. Deze afdeling treedt in werking op 1 juni 2026.
Afdeling 6. - Uitzendarbeid
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (cited by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (context by lk-d4ccb251-f110-495b-a5d5-2fd0277f6009)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### wage-protection-act-1965 p-f0545a5565edea762c1a26bf (context by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 8. Behoudens tegenbewijs worden de leveringen en de diensten aan de werknemer in het kader van artikel 7 gedaan of verleend door de echtgenoot of de kinderen van de werkgever of van diens aangestelden of door enig persoon die bij de werkgever, bij diens aangestelden of onderaannemers inwoont, vermoed door de werkgever zelf of zijn aangestelden te zijn gedaan of verleend.
Worden evenzo vermoed aan de werknemer te zijn gedaan of verleend, de leveringen en de diensten aan zijn echtgenoot en aan zijn kinderen alsmede aan de personen die bij hem inwonen.
```

### wage-protection-act-1965 p-d23edd388901c431da9d016f (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 9. Het loon moet op gezette tijden, ten minste tweemaal in de maand, met een tussenpoos van ten hoogste zestien dagen, worden uitbetaald, behalve wat betreft:
1° het loon van de bedienden, dat ten minste om de maand moet worden uitbetaald;
2° het commissieloon van de handelsvertegenwoordigers, uitbetaald volgens de bepalingen van de wet tot instelling van het statuut van de handelsvertegenwoordigers;
3° het commissieloon van andere werknemers dan de handelsvertegenwoordigers, dat ten minste om de drie maanden moet worden uitbetaald.
4° de aandelen in de winst en andere gelijksoortige prestaties, waarvan de betaling geschiedt overeenkomstig het akkoord tussen partijen, het werkplaatsreglement of enig ander vigerend reglement.
Bij vooruitbetaling moet het bedrag bij benadering overeenstemmen met het verschuldigde netto-loon.
In de gevallen waarin het loon ten minste tweemaal in de maand moet betaald worden, moet een van die betalingen een definitieve betaling uitmaken van het loon van de maand.
Voor de werknemers die betaald worden tegen tariefloon, taakloon of akkoordloon moet evenwel een gedeeltelijk of definitieve betaling ten minste om de maand geschieden.
(Van het bepaalde in het eerste lid kan worden afgeweken bij beslissing van het bevoegde paritair comité door de Koning algemeen verbindend verklaard.) <KB 1-3-1971, art. 16, 2°>
(Onverminderd het bepaalde in het eerste en derde lid, moet het loon worden uitbetaald op de tijdstippen en binnen de termijnen die worden bepaald door een collectieve arbeidsovereenkomst.
Bij ontstentenis van een collectieve arbeidsovereenkomst, moet het loon worden uitbetaald op de tijdstippen en binnen de termijnen die zijn vastgesteld in het arbeidsreglement of in enig ander vigerend reglement; de bepalingen van deze reglementen mogen de datum van uitbetaling van het loon niet later vaststellen dan de zevende werkdag na de arbeidsperiode waarover de uitbetaling geschiedt.
Bij ontstentenis van een collectieve arbeidsovereenkomst of van bepalingen in het arbeidsreglement of in enig ander vigerend reglement, moet het loon uiterlijk worden uitbetaald op de vierde werkdag na de arbeidsperiode waarvoor de uitbetaling geschiedt.) <W 1985-06-27/32, art. 2, 003>
```

### wage-protection-act-1965 p-75a485429338605511a09961 (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 9bis. <KBN225 7-12-1983,art. 13> § 1. Bij toepassing van artikel 26bis van de Arbeidswet van 16 maart 1971 moet het gewone loon voor elk uur dat verricht werd boven de grens van 40 uren of boven een lagere grens, zoals vastgesteld ingevolge een collectieve arbeidsovereenkomst, betaald worden op hetzelfde ogenblik en vastgesteld worden op dezelfde manier als het loon dat verschuldigd is voor de betaalperiode gedurende dewelke de inhaalrust is toegekend geworden.
Wanneer de inhaalrust wegens het bepaalde in artikel 26bis, § 3, vierde lid, van dezelfde wet niet wordt toegekend, wordt het loon dat verschuldigd blijft betaald op het einde van de in dat lid bepaalde termijn van zes maanden en wordt het op dezelfde manier vastgesteld als het loon dat op dat ogenblik zou verschuldigd geweest zijn.
Wanneer de inhaalrust niet kan worden toegekend vóór het einde van de opzeggingstermijn of vóór het einde van de overeenkomst voor een bepaalde tijd of een duidelijk omschreven werk of wanneer zonder opzegging een einde wordt gemaakt aan een overeenkomst voor onbepaalde tijd, moet het loon overeenkomstig artikel 11 worden betaald en moet het op dezelfde manier worden vastgesteld als het loon dat verschuldigd is of zou verschuldigd geweest zijn op het ogenblik van het einde van de arbeidsovereenkomst.
§ 2. In geval overwerk wordt verricht dat recht geeft op overloon overeenkomstig artikel 29 van dezelfde wet, moet het overloon betaald worden volgens de bepalingen van artikel 9 van deze wet.
```

### wage-protection-act-1965 p-696a06c294f2f991fee4aa35 (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 9sexies. [1 In geval van toepassing van artikel 20ter van de arbeidswet van 16 maart 1971, heeft de werknemer bij elke betaalperiode recht op het gewone loon voor de gemiddelde wekelijkse arbeidsduur vastgesteld bij de collectieve arbeidsovereenkomst of het arbeidsreglement.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 72, 028; Inwerkingtreding : 01-02-2017>
```

### wage-protection-act-1965 p-1db3c3d98a6293750a5dd983 (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 10. <W 2002-06-26/55, art. 82, 011; Inwerkingtreding : 01-07-20005> Voor het loon is van rechtswege rente verschuldigd met ingang van het tijdstip waarop het eisbaar wordt.
Die rente wordt berekend op het loon, vooraleer de in artikel 23 bedoelde inhoudingen in mindering zijn gebracht.
```

### wage-protection-act-1965 p-9b60b0cb5a9bb563c4311a5a (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 11. Wanneer de dienstbetrekking een einde neemt, moet het nog verschuldigde loon onverwijld worden uitbetaald en uiterlijk op de eerste betaaldag die volgt op de datum waarop de dienstbetrekking eindigt, onverminderd, wat betreft de handelsvertegenwoordigers, het bepaalde in de wet tot instelling van hun statuut.
In zodanig geval moet de uitbetaling van het nog verschuldigde loon, indien de werknemer het verzoekt, door tussenkomst van (DE POST) of een bank worden uitbetaald. <W 1991-03-21/30, art. 130, 005; Inwerkingtreding : 01-10-1992>
De post- of banktaks mag niet worden afgetrokken van het loon.
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-95c9d2c4246e69f302e6fbd9 (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03, lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

```text
Artikel 1.§ 1. De betaling van het loon in giraal geld geschiedt uitsluitend door middel van :
1° [1 ...]1;
2° een circulaire check of
3° een overschrijving op een bank- of postcheckrekening.
§ 2. Bij betaling van het loon in giraal geld heeft de werknemer in ieder geval het recht te kiezen voor een betaling door middel van [1 ...]1 een circulaire check, eerder dan door middel van een overschrijving op een bank- of postcheckrekening.
----------
(1)<KB 2026-11-19/02, art. 10, 003; Inwerkingtreding : 26-11-2026>
```

### scriptural-wage-payment-royal-decree-1986-03-05 p-08d687e7c48e9bba1e238134 (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03, lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09)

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

### scriptural-wage-payment-royal-decree-1986-03-05 p-27861bf59b3c5ef04e7b34d0 (context by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 3.§ 1. Wanneer het loon van de werknemer of het tegoed van zijn bank- of postcheckrekening waarop zijn loon wordt overgeschreven, het voorwerp zijn van een overdracht of een beslag, betaalt de werkgever de werknemer, naar keuze van deze laatste, ofwel van hand tot hand, ofwel met [1 ...]1 een circulaire check.
§ 2. In geval van overdracht van of in geval van beslag op het tegoed van zijn bank- of postcheckrekening waarop zijn loon wordt overgeschreven, deelt de werknemer, uiterlijk de vierde werkdag voor de gewone betalingsdag van het loon, de werkgever bij een ter post aangetekende brief mede :
1) in geval van overdracht, hetzij een afschrift van de betekening van de overdracht aan de gecedeerde schuldenaar, die door deze laatste aan de werknemer op zijn verzoek wordt overhandigd, hetzij een document dat aan de werknemer op zijn verzoek wordt overhandigd door de gecedeerde schuldenaar, waaruit blijkt dat het tegoed van zijn post- of bankrekening het voorwerp uitmaakt van een overdracht;
2) in geval van beslag, een afschrift van de aanzegging van het beslag.
----------
(1)<KB 2026-11-19/02, art. 12, 003; Inwerkingtreding : 26-11-2026>
```

### wage-protection-act-1965 p-6a410b15810918ced20ab331 (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03, lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Art. 9ter. <W 1985-01-22/30,art. 85, 002> In geval van toepassing van artikel 20bis van de arbeidswet van 16 maart 1971, heeft de werknemer bij elke betaalperiode recht op het gewone loon voor de gemiddelde wekelijkse arbeidsduur vastgesteld bij de collectieve arbeidsovereenkomst.
Wanneer op de dag dat de arbeidsovereenkomst een einde neemt of op het einde van de bij collectieve arbeidsovereenkomst vastgestelde periode, de werknemer minder heeft gewerkt dan de overeengekomen gemiddelde arbeidsduur, blijft het hem uitbetaalde loon verworven en kan het niet in mindering worden gebracht van het nog verschuldigde loon.
Heeft hij daarentegen meer uren gepresteerd, dan is hem het loon voor die meer gepresteerde arbeidsuren verschuldigd.
```

### wage-protection-act-1965 p-2b225a83c3dc96caba21ac85 (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03, lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Art. 9quater. <W 1985-01-22/30, art. 84, § 1, 002> Bij toepassing van een arbeidsstelsel op basis van artikel (20, § 2, 20bis, en 26bis van de arbeidswet van 16 maart 1971) (en van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten), moet de werknemer worden ingelicht (, hetzij in papieren vorm, hetzij in elektronische vorm,) over de staat van zijn prestaties met betrekking tot de dagelijkse en de wekelijkse arbeidsduur die hij moet verrichten. <W 1985-01-22/30, art. 84, § 2, 002> <W 1989-12-22/31, art. 184, 004; Inwerkingtreding : 09-01-1990> <L 2007-06-03/81, art. 21, 019; Inwerkingtreding : 02-08-2007>
(De Koning stelt de nadere regelen voor de toepassing van dit artikel vast.) <W 1985-01-22/30, art. 84, § 3, 002>
```

### wage-protection-act-1965 p-6e8e86bf24c49b52c1ad940b (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03, lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Art. 9quinquies. (ingevoegd bij W 1989-12-22/31, art. 185) De bepalingen van artikel 9ter zijn eveneens van toepassing op de werknemer die deeltijds is tewerkgesteld in een variabele werkregeling zoals bedoeld bij artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van het vorige lid hebben evenwel enkel betrekking op de betaling van het gewone loon voor de arbeidsduur zoals overeengekomen in de arbeidsovereenkomst.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03; excerpt; retrieve the complete passage with source.passages)

```text
Art. 6. Het loon van de inhaalverlofdagen wordt gefinancierd door een bijdrage aan het Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf, waarvan de inning en invordering geschieden door de Rijksdienst voor sociale zekerheid.
Voor het jaar 1983 is de bijdrage gelijk aan 2,5 pct. van het op 108 pct. gebrachte bedrag van alle lonen over het jaar 1982, zoals dat bedrag blijkt uit de aangiften welke met betrekking tot de in artikel 1 bedoelde werklieden aan de Rijksdienst zijn gedaan door de werkgevers die gedurende één van de eerste drie kwartalen van 1983 werklieden in dienst zullen hebben gehad.
Het bedrag van de bijdrage maakt het voorwerp uit van een debetbericht, verzonden aan de werkgevers door de Rijksdienst in de loop van de maand september 1983 en opgesteld door voornoemde Dienst op basis van de loongegevens in zijn bezit op dat ogenblik. De bijdrage is verschuldigd op 30 september 1983 en dient te worden betaald aan de Rijksdienst ten laatste op 31 oktober 1983.
Voor het jaar 1984 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebracht bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden respectievelijk voor het vierde kwartaal van 1983, het eerste, het tweede en het derde kwartaal van 1984. De bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen geind.
(Voor het jaar 1985 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1984, en voor het eerste, tweede en derde kwartaal van 1985. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Voor het jaar 1986 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1985, en voor het eerste, tweede en derde kwartaal van 1986. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geind.
Deze bepalingen zullen niet van toepassing zijn indien het paritair comité voor het bouwbedrijf de overeenkomst sluit, bedoeld in artikel 23, § 3.) <W 1985-01-22/30, art. 40, 002>
(Voor het jaar 1987 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct, gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1988 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1987 en voor het eerste, tweede en derde kwartaal van 1988. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <KB492 1986-12-31/39, art. 2, § 1, 003>
(Voor het jaar 1989 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1988 en voor het eerste, tweede en derde kwartaal van 1989. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.
Voor het jaar 1990 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden, en dit respectievelijk voor het vierde kwartaal van 1989, en voor het eerste, tweede en derde kwartaal van 1990. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 1988-12-30/31, art. 107, 004; Inwerkingtreding : 1989-01-01>
(Voor het jaar 1991 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1990 en voor het eerste, tweede en derde kwartaal van 1991. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.
Voor het jaar 1992 is de bijdrage gelijk aan 2,6 pct. van het op 108 pct. gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en dit respectievelijk voor het vierde kwartaal van 1991 en voor het eerste, tweede en derde kwartaal van 1992. Deze bijdrage wordt per kwartaal, samen met de sociale-zekerheidsbijdragen, geïnd.) <W 1991-07-20/31, art. 97, 007; Inwerkingtreding : 1991-08-11>
(Wanneer de Koning, op grond van artikel 2, derde lid, het recht op een aantal rustdagen vaststelt voor de jaren na 1992, (tot 2000) bepaalt Hij eveneens, bij in een Ministerraad overlegd besluit, de bijdrage alsmede de berekeningsbasis ervan. De bijdrage wordt per kwartaal samen met de sociale-zekerheidsbijdragen geïnd.) <W 1990-12-29/30, art. 167, 006; Inwerkingtreding : 1991-01-01> <W 2000-08-12/62, art. 170, 1°, 008; Inwerkingtreding : 10-09-2000>
(Voor de jaren na 2000 is de bijdrage gelijk aan 2,6 % van het op 108 % gebrachte bedrag van alle lonen die bij de Rijksdienst zijn aangegeven met betrekking tot de in artikel 1 bedoelde werklieden en respectievelijk voor het vierde kwartaal van het voorafgaande jaar, en voor het eerste, tweede en derde kwartaal van het betrokken jaar. Deze bijdrage wordt per kwartaal, samen met de sociale zekerheidsbijdragen, geïnd.) <W 2000-08-12/62, art. 170, 2°, 008; Inwerkingtreding : 10-09-2000>
De opbrengst van de bij dit besluit vastgestelde bijdrage, verminderd met de inningskosten, wordt door de Rijksdienst aan het Fonds voor bestaanszekerheid voor de arbeiders van de bouwnijverheid overge
[... 412 more characters]
```

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 7.<W 2008-06-08/31, art. 63, 011; Inwerkingtreding : 26-06-2008> § 1. In de ondernemingen bedoeld in artikel 1, kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden [1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden.
Bij ontstentenis van de in het vorige lid bedoelde keuze vóór het einde van de betaalperiode, worden inhaalrustdagen toegekend.
De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren. In geval er inhaalrustdagen worden toegekend, worden de bijkomend gepresteerde uren, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, betaald op het ogenblik dat de inhaalrust wordt toegekend.
[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1
[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1
§ 2. In afwijking van het verbod op zaterdagwerk bedoeld in artikel 4, 2°, van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken en onverminderd andere bepalingen genomen krachtens een wet, die zaterdagwerk mogelijk maken, kan er in de ondernemingen bedoeld in artikel 1, op zaterdag gewerkt worden [2 gedurende 96 uren]2 per kalenderjaar per arbeider.
Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren op zaterdag werden gepresteerd, kunnen inhaalrustdagen toegekend worden. Er wordt een loontoeslag van 50 % toegekend per uur gepresteerd op zaterdag, ongeacht of er gekozen wordt voor de toekenning van inhaalrustdagen of niet. Indien de arbeider voor de toekenning van inhaalrustdagen kiest wordt deze loontoeslag betaald op het ogenblik van het verrichten der prestaties en het normale loon, in afwijking van de bepalingen van artikel 9 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, op het ogenblik van het nemen van de inhaalrust. Het aantal uren gepresteerd op zaterdag komt in mindering van het aantal uren bepaald in § 1, eerste lid.
De gevallen waarin op zaterdag kan gewerkt worden, zijn :
1° de werken die op geen enkel ander ogenblik kunnen uitgevoerd worden;
2° de werken waarbij de gelijktijdige uitvoering van bouwactiviteiten en andere activiteiten op dezelfde plaats risico's inhoudt voor de veiligheid en/of gezondheid van de werknemers of derden;
3° de werken die om technische redenen niet combineerbaar zijn met andere activiteiten.
Voor het werken op zaterdag is het akkoord vereist van de meerderheid van de vakbondsafvaardiging. Bij ontstentenis van een vakbondsafvaardiging, kan er op zaterdag gewerkt worden mits de werkgever een protocol van toetreding tot de regeling ondertekent samen met minstens één arbeider. Dit protocol moet medeondertekend worden door de gewestelijke vakbondssecretarissen indien aanwezig in het gewest, van wie de handtekening rechtstreeks of na tussenkomst van de lokale beroepsorganisatie wordt bekomen. De gewestelijke vakbondssecretarissen beschikken over een termijn van veertien dagen om het protocol te ondertekenen dan wel hun weigering kenbaar te maken.
In geval van weigering wordt via plaatselijk overleg getracht een verzoening te bereiken. Bij het uitblijven van een oplossing na uitputting van het plaatselijk overleg, maakt de meest gerede partij het geschil aanhangig bij het verzoeningsbureau van het paritair comité.
Het protocol van toetreding tot de regeling is geldig voor de duur van één jaar en wordt behoudens protest stilzwijgend hernieuwd.
Het werken op zaterdag gebeurt steeds op vrijwillige basis. De vrijwilligheid van de arbeider moet vastgesteld worden in een schriftelijk akkoord uiterlijk op het tijdstip van de aanvang der werkzaamheden, ondertekend door de arbeider en de werkgever. Dit schriftelijk akkoord wordt bewaard op de bouwplaats.
----------
(1)<W 2010-04-28/01, art. 113, 012; Inwerkingtreding : 20-05-2010>
(2)<W 2015-04-23/01, art. 18, 014; Inwerkingtreding : 27-04-2015>
(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>
```

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### wage-protection-act-1965 p-27c2e51343f7ce75089fcc09 (context by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 12. De kwijting voor afrekening door de werknemer afgegeven bij het einde van de dienstbetrekking, sluit generlei afstand van zijn rechten in.
Zij geldt slechts als ontvangstbewijs.
```

### royal-decree-213-1983 p-260db1982738258eb4f75030 (context by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Tekst
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (cited by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (context by lk-0b8817b7-678b-4a9c-bb8c-24a81bdb7d03)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### wage-protection-act-1965 p-60af25f9313e0b864898ba9a (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 22. Niettegenstaande elke strijdige overeenkomst heeft de werknemer altijd het recht toezicht uit te oefenen op het meten, het wegen of elke andere verrichting dienend om de hoeveelheid of de hoedanigheid van de verrichte arbeid vast te stellen en alzo het bedrag van het loon te bepalen.
HOOFDSTUK IV. - Inhoudingen op het loon.
```

### wage-protection-act-1965 p-3f69170cd77c1eb8dee69627 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 23.Op het loon van de werknemer mogen alleen in mindering worden gebracht:
1° de inhoudingen krachtens de belastingwetgeving, de wetgeving op de sociale zekerheid en krachtens particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid;
2° de krachtens het werkplaatsreglement opgelegde geldboeten;
(3° de vergoedingen en schadeloosstellingen, verschuldigd ter uitvoering van artikel 18 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, en van artikel 24 van de wet van 1 april 1936 op de arbeidsovereenkomst wegens dienst op binnenschepen en van artikel 5 van de wet van 10 februari 2003 betreffende de aansprakelijkheid van en voor personeelsleden in dienst van openbare rechtspersonen.) <W 2003-02-10/34, art. 7, 012; Inwerkingtreding : 09-03-2003>
4° de voorschotten in geld verstrekt door de werkgever;
5° de gestelde borg voor het nakomen der verplichtingen van de werknemer;
[1 6° het loon dat teveel werd betaald aan de werknemer tewerkgesteld met een glijdend uurrooster als bedoeld in artikel 20ter van de arbeidswet van 16 maart 1971, die de uren die hij minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur, niet tijdig heeft ingehaald op het einde van de referteperiode of wanneer de arbeidsovereenkomst een einde neemt.]1
[2 Op voorstel van het bevoegde paritair comité kan de Koning toelaten dat een bijdrage van de werknemer voor het verschaffen van de soorten voordelen zoals limitatief opgesomd bij artikel 6 wordt ingehouden op het loon. In dat geval en overeenkomstig het voorstel van het bevoegde paritair comité, bepaalt Hij de wijze waarop de waarde van het betrokken voordeel en van de bijdrage wordt geraamd.
Worden van de toepassing van het voorgaande lid uitgesloten, de seizoenarbeiders die onderdaan zijn van een derde land, in de zin van artikel 3, b), van de richtlijn 2014/36/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de voorwaarden voor toegang en verblijf van onderdanen van derde landen met het oog op tewerkstelling als seizoenarbeider, en die huur betalen voor huisvesting door of via de werkgever geregeld in de zin van artikel 20, lid 2, a), van diezelfde richtlijn.]2
Het totaal van de inhoudingen [3 bedoeld in de vorige leden]3 mag niet meer bedragen dan één vijfde van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid.
Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd of vóór de afrekening van de in het eerste lid, 3°, bedoelde vergoedingen en schadeloosstellingen vrijwillig zijn dienstbetrekking heeft beëindigd.
----------
(1)<W 2017-03-05/03, art. 73, 028; Inwerkingtreding : 01-02-2017>
(2)<W 2018-01-15/02, art. 6, 029; Inwerkingtreding : 15-02-2018>
(3)<W 2018-01-15/02, art. 7, 029; Inwerkingtreding : 15-02-2018>
HOOFDSTUK V. - (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### wage-protection-act-1965 p-10b75928abddb5d21c000b01 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 24. (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### programme-act-2022-12-26 p-2751d491bbf7b924a6bd4afb (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 52. Artikel 49 treedt in werking op de datum die de Koning bepaalt.
De artikelen 50 en 51 treden in werking op 1 januari 2023.
HOOFDSTUK 3. - Onrechtmatig betaalde uitkeringen in geval van tijdelijke werkloosheid
```

### programme-act-2022-12-26 p-d259e16e615a1422b00fd75e (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 53. Indien de werkgever zich steunt op artikel 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, om zijn werknemer geen arbeid te verschaffen terwijl er, al naar gelang het geval, geen sprake is van overmacht, technische stoornis, slecht weer of gebrek aan werk wegens economische oorzaken, is de werkgever ertoe gehouden om het normale loon te betalen aan zijn werknemer voor de dagen tijdens welke er geen sprake is van een schorsing van de uitvoering van de arbeidsovereenkomst op grond van een van voormelde artikelen.
De werkgever kan het nettobedrag van de uitkeringen die hij moet betalen aan de Rijksdienst voor Arbeidsvoorziening overeenkomstig artikel 54, inhouden op het aan de werknemer verschuldigd nettoloon.
```

### programme-act-2022-12-26 p-4f0bd50622b2b476eb55b328 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 54. De Rijksdienst voor Arbeidsvoorziening kan de aan de werknemer onrechtmatig betaalde brutosommen terugvorderen bij zijn werkgever indien de werkgever zijn werknemer in tijdelijke werkloosheid heeft geplaatst terwijl er geen sprake was van tijdelijke werkloosheid in de zin van artikel 26, 49, 50, 51 of 77/4 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### rva-infosheet-e21-construction-economic-causes p-4dbb4eea20586f59023f1f6a (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Hebben de arbeiders recht op uitkeringen tijdelijke werkloosheid?
Werknemers die vanaf 01.07.2022 tijdelijk werkloos worden gesteld wegens economische oorzaken, hebben onmiddellijk recht op uitkeringen en moeten niet voldoen aan toelaatbaarheidsvoorwaarden. Dat betekent dat de ze, afhankelijk van hun leeftijd, tijdens een bepaalde periode (referteperiode) die de uitkeringsaanvraag onmiddellijk voorafgaat, niet een bepaald aantal arbeidsdagen in loondienst (wachttijd) moeten bewijzen.
Voor meer info, zie het infoblad werknemers T32 “Heeft u recht op uitkeringen tijdelijke werkloosheid?”
De gebruikelijke vergoedbaarheidsvoorwaarden zijn op hen van toepassing (o. a. arbeidsgeschikt zijn, de voorwaarden voor de uitoefening van een nevenactiviteit ...).
```

### rva-infosheet-e21-construction-economic-causes p-15646291b41d4a0fc3a6de8c (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Wat indien u werknemers tijdelijk werkloos stelt terwijl er geen sprake is van een geldige schorsing van de uitvoering van hun arbeidsovereenkomst op grond van werkgebrek wegens economische oorzaken?
In dergelijk geval bent u verplicht om het normale loon te betalen aan de werknemers voor de dagen waarop de uitvoering van hun arbeidsovereenkomst niet geldig is geschorst.
U moet in dergelijk geval het brutobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid terugbetalen aan de RVA.
U mag het nettobedrag van de ten onrechte betaalde uitkeringen tijdelijke werkloosheid inhouden van het nettoloon dat u aan de werknemers moet betalen.
Deze werkwijze is van toepassing op de ten onrechte betaalde uitkeringen die betrekking hebben op de periode vanaf 1 juli 2022.
```

### rva-infosheet-e21-construction-economic-causes p-59f30736457c4763b6ec06b2 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Wat is het bedrag van de uitkering voor tijdelijke werkloosheid?
In geval van tijdelijke werkloosheid ontvangen de arbeiders een bedrag gelijk aan 60% van hun gemiddeld loon (begrensd tot 3.500,99 euro bruto per maand), en dit ongeacht de gezinstoestand.
Op de uitkeringen tijdelijke werkloosheid wordt 26,75% bedrijfsvoorheffing ingehouden.
Voor de leerlingen beoogd in artikel 1bis van het voormelde KB van 28.11.1969, is het bedrag van de uitkeringen een forfaitair bedrag.
```

### pc124-cao-2014-06-12-board-lodging p-57d30f23caee3e38c50c9fd8 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
ste 2 maanden van het kwartaal voorgaand aan précède le trimestre au cours duquel l'adaptation
het kwartaal waarin de aanpassing gebeurt; a lieu;
- het aanvangsindexcijfer: 100,355. - l'indice de départ: 100,355.
Het bedrag van die vergoedingen wordt evenwel Toutefois, le montant de ces indemnités n'est modifié
slechts aangepast wanneer de koppeling aan het in- que lorsque l'incidence de la liaison à l'indice impli-
dexcijfer volgende weerslag heeft: que les changements suivants:
Diverse arbeidsvoorwaarden — CAO — 12/06/2014 — CCT — Conditions de travail diverses — 3
£':27 .1«0«..««ele«.
11, .4> . .eeAwdeeeeedmeeewe:f Amy- A
a) verhoging of verlaging met € 0,02 voor de huis- a) une augmentation ou diminution de € 0,02 pour
vestingsvergoeding; l'indemnité de logement;
b) verhoging of verlaging met € 0,05 voor de kostver- b) une augmentation ou diminution de € 0,05 pour
goeding. l'indemnité de nourriture.
Hoofdstuk 5 - Kosten verbonden aan Chapitre 5 - Frais liés à la sélection médicale
medische schifting en tachograaf et au tachygraphe
```

### pc124-cao-2014-06-12-board-lodging p-9bbe38192263c541a949bcf6 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Artikel 6. De kosten die verbonden zijn aan de ge- Article 6. Les frais liés à la sélection et à la surveil-
neeskundige schifting en het geneeskundig toezicht lance médicale des conducteurs de véhicules à mo-
op de bestuurders van motorvoertuigen, ingesteld teur, tel qu'instauré par l'AR du 23 mars 1998 (MB du
door het KB van 23 maart 1998 (BS 30 april 1998), 30 avril 1998), sont pris en charge par l'employeur.
worden gedragen door de werkgever. De administra- Le coût administratif est remboursé par le travailleur
tieve kost wordt terugbetaald door de werknemer, in- s'il quitte volontairement l'entreprise ou est licencié
dien hij de onderneming vrijwillig verlaat of ontslagen pour motif grave dans l'année d'obtention du permis.
wordt omwille van dringende reden binnen het jaar
van het bekomen van het bewijs.
```

### pc124-cao-2014-06-12-board-lodging p-cf93a8d426df4a629ab9b45f (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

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

### pc124-cao-2014-06-12-board-lodging p-698215664c3a50b2aa2e7747 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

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

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-0da968be700c53621d3c56b2 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
artikel 28;
23726 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-c2885f53596d5e439543c582 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative à diverses conditions de travail. ten in het Paritair Comité voor het bouwbedrijf, betreffende diverse
arbeidsvoorwaarden.
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-98757d8e8c1759f5d686f794 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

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
Diverses conditions de travail Diverse arbeidsvoorwaarden
(Convention enregistrée le 19 août 2014 (Overeenkomst geregistreerd op 19 augustus 2014
sous le numéro 123026/CO/124) onder het nummer 123026/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
er
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-690f3e0d762ca1fef3c8bb73 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Article 1 . La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
du 3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
CHAPITRE II. — Vêtements de protection HOOFDSTUK II. — Beschermingskleding
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-3874b65e820b4486bed8247a (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-5b2d817a0ef729f2b1a03ed0 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 8. La présente convention collective de travail entre en vigueur Art. 8. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres XI, XIV, XVI et XVII de la 1 juli 2014 en vervangt de hoofdstukken XI, XIV, XVI en XVII van de
convention collective de travail du 13 octobre 2011 relative aux collectieve arbeidsovereenkomst van 13 oktober 2011 betreffende de
conditions de travail (numéro d’enregistrement : 106851/CO/124). arbeidsvoorwaarden (registratienummer : 106851/CO/124).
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
[2015/201228] [2015/201228]
```

### pc124-cao-binding-2015-04-10-working-conditions-123026 p-d7cb1aed208936c2a13a36d8 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
10 AVRIL 2015. — Arrêté royal rendant obligatoire la convention 10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend
collective de travail du 12 juin 2014, conclue au sein de la wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,
Commission paritaire de la construction, relative aux catégories gesloten in het Paritair Comité voor het bouwbedrijf, betreffende
d’ouvriers (1) de arbeiderscategorieën (1)
PHILIPPE, Roi des Belges, FILIP, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### social-security-act-1969 p-35f4577aaa34a59e285a205a (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 25. Bij ontstentenis van een schriftelijk gedane toerekening, op het ogenblik van de betaling, door de schuldenaar van verschillende schulden, wordt de betaling op de oudste schuld toegerekend. De werkgever mag in geen geval zijn betaling voor een bepaalde regeling bestemmen.
```

### social-security-act-1969 p-e1d9374d5a02c4b78b0c6158 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 26. De werkgever mag op de werknemer niet de werknemersbijdrage verhalen, waarvan hij de inhoudingen te gepasten tijde zou nagelaten hebben te verrichten.
De werkgever is verplicht het nadeel te herstellen dat de werknemer heeft geleden ingevolge de nalatigheid of de vertraging bij de overdracht van de bijdragen.
```

### social-security-act-1969 p-9552b0ce95cba5d65e815e13 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 27.[1 § 1. Erkende sociale secretariaten zijn sociale dienstverrichters zoals vermeld in art. 31ter, § 2, 1° van de wet van 29 juni 1981 betreffende de algemene beginselen van de sociale zekerheid der werknemers die krachtens hun erkenning de sociale bijdragen van hun aangesloten werkgevers innen met het oog op doorstorting aan de instellingen belast met de inning van de sociale zekerheidsbijdragen.
§ 2. De Koning stelt de voorwaarden vast waaronder sociale secretariaten van werkgevers door de Minister bevoegd voor de Sociale Zaken kunnen worden erkend ten einde in hoedanigheid van mandataris van hun aangeslotenen, de door deze wet bepaalde formaliteiten te vervullen. Hij bepaalt hun rechten en verplichtingen.
De Koning kan, aan de categorieën werkgevers die Hij bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, een financiële tussenkomst toekennen in de aansluitingskosten bij een erkend sociaal secretariaat, waarvan Hij het bedrag, de voorwaarden en de nadere regelen van de toekenning bepaalt.
De bedrijfsrevisoren van de sociale secretariaten brengen bij de Minister bevoegd voor de Sociale Zaken en bij de Rijksdienst voor Sociale Zekerheid binnen zestig dagen na de statutaire goedkeuring van het jaarverslag, schriftelijk verslag uit over de uitvoering van hun opdracht, inzonderheid met betrekking tot het boekhoudkundig plan door de Koning bepaald.
Het gebruik van de benaming " sociaal secretariaat " is uitsluitend voorbehouden aan de mandatarissen die overeenkomstig de door de Koning vastgestelde bepalingen als sociaal secretariaat erkend zijn.
De erkenning geeft aan het sociaal secretariaat het exclusieve recht om de door de aangesloten werkgevers verschuldigde bijdragen uitsluitend op girale wijze te innen en door te storten aan de Rijksdienst voor Sociale Zekerheid.
Bij gebreke aan deze specifieke erkenning is het een sociale dienstverrichter, zoals bedoeld in artikel 31ter, § 2, 1°, van voornoemde wet van 29 juni 1981 verboden tot de inning van bijdragen over te gaan.
§ 3. De erkenning als sociaal secretariaat kan worden ingetrokken door de Minister bevoegd voor de Sociale Zaken, op grond van een [3 ...]3 verslag van de [3 ...]3 Inspectie van de Rijksdienst voor Sociale Zekerheid en na advies van het Beheerscomité van de voormelde Rijksdienst dat de verantwoordelijken van het sociaal secretariaat hoort. Laatstgenoemden kunnen hun middelen ook schriftelijk uiteenzetten.
De beslissing tot intrekking kan onder meer gebaseerd worden op volgende elementen :
1° het feit dat het sociaal secretariaat, wetens en willens, de sociale wetgeving overtreedt of helpt te overtreden;
2° de vaststelling dat het aantal van de aangesloten werkgevers of van de door hen tewerkgestelde werknemers gedurende een ononderbroken periode van vier kwartalen lager is dan de door de Koning in de erkenningsvoorwaarden vastgestelde minima;
3° een manifest en blijvend gebrek aan kwaliteit, dat blijkt uit de resultaten van de kwaliteitsbarometer, zoals bepaald in artikel 27bis.
Het verslag van de in het eerste lid beoogde [3 inspectiedienst]3 bevat onder meer een gemotiveerd advies van de vermelde [3 dienst]3 betreffende de intrekking van de erkenning.]1
[4 ...]4
----------
(1)<W 2009-12-30/01, art. 51, 040; Inwerkingtreding : 01-01-2010>
(2)<W 2016-07-10/03, art. 20, 062; Inwerkingtreding : 01-01-2017>
(3)<W 2017-09-30/01, art. 14, 066; Inwerkingtreding : 01-07-2017>
(4)<W 2022-02-28/04, art. 25, 081; Inwerkingtreding : 01-01-2022>
```

### judicial-code-part-5-seizure-1967 p-3b0566f3d0900b5922b51380 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1538. De koopsom wordt verdeeld zoals bepaald is in de titel "Evenredige verdeling".
HOOFDSTUK IV. _ Uitvoerend beslag onder derden.
```

### judicial-code-part-5-seizure-1967 p-4911d46653085f38af8a1eb3 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1539.De schuldeiser die een uitvoerbare titel bezit, kan bij deurwaardersexploot uitvoerend beslag onder derden leggen, op de bedragen en zaken die deze aan zijn schuldenaar verschuldigd zijn.
Het beslag kan ook slaan op schuldvorderingen met tijdsbepaling, voorwaardelijke of betwistbare schuldvorderingen die de schuldenaar toebehoren.
Bij stilzitten van zijn schuldenaar, kan de schuldeiser, met toepassing van artikel [1 5.242]1 van het Burgerlijk Wetboek, dezelfde rechtspleging instellen.
De artikelen 1452 tot 1455 vinden toepassing op het uitvoerend beslag onder derden; de tekst van die artikelen evenals die van artikel 1543 wordt in de akte van beslag overgenomen.
(Het beslag wordt bij deurwaardersexploot binnen acht dagen aan de beslagen schuldenaar aangezegd. Wanneer het beslag slaat op inkomsten bedoeld in de artikelen 1409, §§ 1 en 1bis, en 1410, bevat de aanzegging, op straffe van nietigheid, het aangifteformulier voor kind ten laste waarvan het model bepaald is door de minister van Justitie.) <W 2006-07-20/39, art. 19, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
----------
(1)<W 2022-04-28/25, art. 9, 128; Inwerkingtreding : 01-01-2023>
```

### judicial-code-part-5-seizure-1967 p-85c9f15e2b233a0bf703ac4c (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1539bis. [1 Voor de toepassing van artikel 1539, eerste lid, kan de gerechtsdeurwaarder inlichtingen opvragen bij het centraal aanspreekpunt van de Nationale Bank van België via de overeenkomstig artikel 6, tweede lid, van de wet van 8 juli 2018 houdende organisatie van een centraal aanspreekpunt van rekeningen en financiële contracten en tot uitbreiding van de toegang tot het centraal bestand van berichten van beslag, delegatie, overdracht, collectieve schuldenregeling en protest, aangewezen centraliserende organisatie.
De centraliserende organisatie verstrekt de gerechtsdeurwaarder de volgende gegevens:
1° de identificatie van de bank of de banken en van de bankrekening of de bankrekeningen van de schuldenaar;
2° in voorkomend geval:
a) indien het beschikbare saldo gelijk is aan of groter is dan het bedrag waarop beslag wordt gelegd: de informatie dat het beschikbare bedrag toereikend is;
b) indien het beschikbare saldo lager is dan het bedrag waarop beslag wordt gelegd: het beschikbare saldo.]1
----------
(1)<Ingevoegd bij W 2024-05-15/03, art. 75, 138; Inwerkingtreding : 07-06-2024>
```

### judicial-code-part-5-seizure-1967 p-a382efc5f2bbe466a19fedac (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1408.<W 1993-01-14/34, art. 6, 011; Inwerkingtreding : 1993-03-02>
§ 1. Behalve op zaken, niet vatbaar voor beslag verklaard door bijzondere wetten, mag ook geen beslag worden gelegd :
1° op het nodige bed en beddegoed van de beslagene en van zijn gezin, de kleren en het linnengoed volstrekt noodzakelijk voor hun persoonlijk gebruik alsmede de meubelen nodig om deze op te bergen, [1 een wasmachine, een strijkijzer en een strijkplank]1 voor het onderhoud van het linnen, de toestellen die noodzakelijk zijn voor de verwarming van de gezinswoning, de tafel en de stoelen die voor de familie een gemeenschappelijke maaltijd mogelijk maken, alsook het vaatwerk en het huishoudgerei dat volstrekt noodzakelijk is voor het gezin, een meubel om het vaatwerk en het huishoudgerei op te bergen, een toestel om warme maaltijden te bereiden, een toestel om voedingsmiddelen te bewaren, één verlichtingstoestel per bewoonde kamer, de voorwerpen die noodzakelijk zijn voor de mindervalide gezinsleden, de voorwerpen die bestemd zijn om te worden gebruikt door de kinderen ten laste die onder hetzelfde dak wonen, de gezelschapsdieren, de voorwerpen en produkten die noodzakelijk zijn voor de lichaamsverzorging en voor het onderhoud van de vertrekken, het gereedschap dat nodig is voor het onderhoud van de tuin, een en ander met uitsluiting van de luxemeubelen en luxeartikelen;
2° [1 op de boeken en overige voorwerpen nodig voor de voortzetting van studies of voor de beroepsopleiding van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen; in zoverre het om toestellen en benodigdheden voor toegang tot het internet gaat, geldt de onbeslagbaarheid niet voor de betaling van de prijs van die goederen;]1
3° [1 op de goederen die de beslagene, zijn echtgenoot of wettelijk samenwonende volstrekt nodig heeft voor zijn beroep, daarin begrepen de toestellen en de benodigdheden voor toegang tot het internet, tot een totale waarde van 2500 euro, geraamd op het tijdstip van het beslag en naar keuze van de beslagene, behalve voor de betaling van de prijs van die goederen;]1
4° op de voorwerpen die dienen voor de uitoefening van de eredienst;
5° op de levensmiddelen en brandstof die de beslagene en zijn gezin voor een maand nodig hebben;
6° [1 een computer met internetverbinding en een printer in zoverre er geen enkele computer en/of printer geviseerd wordt door de bepalingen onder 2° of 3°, behalve voor de betaling van de prijs van die goederen;]1
[1 7° op de mobiele telefoon van de beslagene, zijn echtgenoot of wettelijk samenwonende en de kinderen ten laste van de beslagene die onder hetzelfde dak wonen, tot een waarde van 500 euro per telefoon, geraamd op het tijdstip van het beslag, behalve voor de betaling van de prijs van die goederen, en, indien voormeld bedrag wordt overschreden, wordt er in ieder geval ten minste één mobiele telefoon van inbeslagname vrijgesteld.]1
§ 2. De in § 1 bedoelde voorwerpen blijven voor beslag vatbaar indien zij zich op een andere plaats bevinden dan daar waar de beslagene gewoonlijk woont of werkt.
§ 3. De moeilijkheden inzake de toepassing van dit artikel worden beslecht door de beslagrechter op grond van het proces-verbaal van beslaglegging, waarin de opmerkingen van de beslagene, op straffe van verval aan de gerechtsdeurwaarder mee te delen, hetzij op het tijdstip van het beslag, hetzij binnen [1 vijftien]1 dagen na de betekening van de eerste akte van beslag, worden aangetekend.
Bij de neerlegging ter griffie van een afschrift van het proces-verbaal van beslaglegging door de gerechtsdeurwaarder of door de meest gerede partij, binnen [1 vijfentwintig]1 dagen na de overhandiging van het afschrift van dat proces-verbaal of, indien daartoe grond bestaat, van de betekening van het beslag aan de schuldenaar, bepaalt de beslagrechter dag en uur van het onderzoek en de regeling van de moeilijkheden, de schuldeiser en de schuldenaar vooraf gehoord of opgeroepen. De griffier roept de partijen op en verwittigt de instrumenterende gerechtsdeurwaarder.
De procedure kan niet worden voortgezet indien de in het vorige lid bedoelde neerlegging van het afschrift van het proces-verbaal niet heeft plaatsgehad.
De vordering schorst de [1 verdere procedure over de betwiste goederen]1, doch de goederen blijven onder beslag totdat uitspraak is gedaan.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen; zijn beschikking is niet vatbaar voor verzet of hoger beroep; de rechtspleging kan onmiddellijk worden hervat.
----------
(1)<W 2023-04-07/45, art. 3, 132; Inwerkingtreding : 25-06-2023>
```

### judicial-code-part-5-seizure-1967 p-909881aa5c4c86e7ca8eabb9 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be; excerpt; retrieve the complete passage with source.passages)

```text
Art. 1409.< KB 2000-12-06/32, art. 1-3, 036; Inwerkingtreding : 01-01-2001> (Zie NOTA'S onder ARTIKEL) § 1. Bedragen uitgekeerd ter uitvoering van een arbeidsovereenkomst, een leerovereenkomst, een statuut, een abonnement, alsmede die welke worden uitgekeerd aan personen die tegen loon onder het gezag van een ander persoon arbeid verrichten buiten een arbeidsovereenkomst, [en het vakantiegeld betaald krachtens de wetgeving op de jaarlijkse vakantie] kunnen onbeperkt overgedragen of in beslag genomen worden voor het gedeelte van hun totaal bedrag boven [2 1.706 euro]2 per kalendermaand. <W 2005-12-27/31, art. 2, 054; Inwerkingtreding : 09-01-2006>
Het gedeelte van die bedragen boven [2 1.414 euro]2 en tot ten hoogste [2 1.560 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 30 % in totaal, het gedeelte boven [2 1.560 euro]2 en tot ten hoogste [2 1.706 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan 40 % in totaal; het gedeelte boven [2 1.316 euro]2 en tot ten hoogste [2 1.414 euro]2 per kalendermaand, kan niet worden overgedragen of in beslag genomen voor meer dan een vijfde in totaal.
Het gedeelte van genoemde bedragen dat [2 1.316 euro]2 per kalendermaand niet te boven gaat, is niet vatbaar voor overdracht of beslag.
[Wanneer personen die inkomsten genieten bedoeld in het eerste lid één of meer kinderen ten laste hebben, wordt het voor beslag of overdracht vatbare bedrag, binnen de grenzen ervan, verminderd met [2 81 euro]2 per kind ten laste.] De Koning bepaalt [bij een besluit vastgesteld na overleg in de Ministerraad] wat moet verstaan worden onder kind ten laste. <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004> <W 2006-07-20/39, art. 15, 1°, 056; Inwerkingtreding : 30-01-2007; zie ook W 2006-07-20/39, art. 29>
[Hij bepaalt bij een besluit vastgesteld na overleg in de Ministerraad eveneens de regels voor de bewijsvoering, erin begrepen de bewijskracht en de geldigheidsduur van de bewijzen alsook de regels van rechtspleging. Daartoe kan Hij, tot 31 december 2004, wettelijke bepalingen uitvaardigen en wijzigen, zelfs inzake aangelegenheden die de Grondwet uitdrukkelijk aan de wet voorbehoudt, met uitsluiting van de aangelegenheden waarvoor de meerderheid voorgeschreven in artikel 4, derde lid, van de Grondwet wordt vereist. Vóór 1 januari 2005 dient de Koning bij de Kamer van volksvertegenwoordigers een wetsontwerp in ter bekrachtiging van de besluiten uitgevaardigd krachtens dit lid en die wettelijke bepalingen uitvaardigen of wijzigen. De besluiten die vóór 1 januari 2006 niet worden bekrachtigd hebben geen uitwerking.] <W 2003-12-22/42, art. 377, 044; Inwerkingtreding : 10-01-2004>
§ 1bis. Inkomsten uit andere activiteiten dan deze bedoeld in § 1, kunnen onbeperkt over
[... 4508 characters after]
```

### judicial-code-part-5-seizure-1967 p-26e1b88d6bcb31a794dc8db1 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
[2 De nieuwe bedragen treden in werking vanaf de eerste dag van de maand na die waarin ze zijn bekendgemaakt in het Belgisch Staatsblad. Ze treden uit werking op de door de Koning bepaalde datum of, bij gebreke daarvan, op 31 december van het jaar van hun inwerkingtreding en uiterlijk één jaar na hun inwerkingtreding.
Tijdens de laatste maand waarin zij van kracht zijn, verricht de Koning de in paragraaf 2 of in deze paragraaf bedoelde aanpassing. Indien de aanpassing geschiedt op basis van paragraaf 2, houdt hij rekening met het indexcijfer van de maand die aan de aanpassing voorafgaat. De nieuwe bedragen treden in werking op de eerste dag van de maand die volgt op hun aanpassing.]2
(NOTA 1 : Aanpassing der bedragen.
Voor de aanpassingen van de bedragen 27 000 F, 29 000 F en 35 000 F vóór 01-01-2001, zie gearchiveerde versie 035. Het bedrag 32.000 F werd niet vóór 01-01-2001 aangepast ; zie B.S. 20-10-2000, p. 35374.
De bedragen 27.000 F, 29.000 F, 32.000 F, 35.000 F en 2.000 F worden respetievelijk
vanaf 01-01-2001 : 33.400 F = 827,96 EUR, 35.800 F = 887,46 EUR, 39.500 F = 979,18 EUR, 43.200 F = 1070,90 EUR en 2.100 F = 52,06 EUR; KB 2000-12-06/32, art. 1-3; Inwerkingtreding : 01-01-2001; VARIA 2000-12-16/31, art. M.
Andere aanpassingen van bedragen vermeld in artikel 1409 :
<2001-12-07/31, art. 1 tot 3; Inwerkingtreding : 01-01-2002>
<2002-12-10/33, art. 1 tot 3; Inwerkingtreding : 01-01-2003>
<2003-12-04/30, art. 1 tot 3; Inwerkingtreding : 01-01-2004>
<2004-12-09/30, art. 1 tot 3; Inwerkingtreding : 01-01-2005>
<2005-12-07/32, art. 1 tot 3; Inwerkingtreding : 01-01-2006>
<2006-12-05/31, art. 1 tot 3; Inwerkingtreding : 01-01-2007>
<KB 2007-12-11/30, art. 1 tot 3; Inwerkingtreding : 01-01-2008>
<KB 2008-12-08/30, art. 1 tot 3, Inwerkingtreding : 01-01-2009>
<KB 2009-12-03/14, art. 1 tot 3, 067; Inwerkingtreding : 01-01-2010>
<KB 2010-12-08/02, art. 1 et 2; Inwerkingtreding : 01-01-2011>
<KB 2011-12-12/07, art. 1, 2 en 3, 073; Inwerkingtreding : 01-01-2012>
<KB 2012-12-13/01, art. 1, 2 en 3, 075; Inwerkingtreding : 01-01-2013>
<KB 2013-12-15/28, art. 1 en 2, 078; Inwerkingtreding : 01-01-2014> )
```

### judicial-code-part-5-seizure-1967 p-cc78ab7e40943ef9b729fcf5 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1411quater. <Ingevoegd bij W 2005-12-27/31, art. 6; Inwerkingtreding : 01-01-2007> § 1. In geval van beslag op een zichtrekening, deelt de kredietinstelling in de in artikel 1452 bedoelde verklaring een lijst mee van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die aan de datum van het beslag voorafgaat.
In geval van overdracht van een bedrag dat op een zichtrekening gecrediteerd is, deelt de kredietinstelling bij ter post aangetekende brief aan de gerechtsdeurwaarder, de overnemer of de schuldeiser, binnen vijftien dagen vanaf de ontvangst van de kennisgeving de overdracht, het saldo op de zichtrekening mee evenals een lijst van de bedragen voorzien van een code die gecrediteerd zijn tijdens de periode van dertig dagen die de datum van de overdracht voorafgaat alsook de datum waarop die bedragen voorzien van een code gecrediteerd werden.
§ 2.
1. Indien het beslag of de overdracht werd betekend door een gerechtsdeurwaarder maakt deze de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt de gerechtsdeurwaarder deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst, binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
2. Indien het beslag of de overdracht niet werd betekend door een gerechtsdeurwaarder, maakt de overnemer of de schuldeiser de in artikel 1411ter, § 2, omschreven berekening.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij deze berekening aan de schuldenaar bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1.
Op straffe van nietigheid van het beslag of van de overdracht verstuurt hij een kopie van de berekening aan de kredietinstelling bij een ter post aangetekende brief met bericht van ontvangst binnen acht dagen na de kennisgeving van de verklaring bedoeld in § 1. Na ontvangst ervan door de kredietinstelling kan de schuldenaar vrij beschikken over de in de berekening vermelde bedragen die niet vatbaar zijn voor beslag of overdracht.
3. Op straffe van nietigheid van het beslag of van de overdracht wordt bij de ter post aangetekende brief met bericht van ontvangst aan de schuldenaar, een antwoordformulier gevoegd waarvan de Koning het model bepaalt.
4. Op straffe van verval deelt de schuldenaar, binnen acht dagen vanaf de aanbieding aan zijn woonplaats van de ter post aangetekende brief met bericht van ontvangst, zijn opmerkingen op het antwoordformulier mee aan de afzender bij ter post aangetekende brief met bericht van ontvangst.
5. Op straffe van verval legt de gerechtsdeurwaarder, de schuldeiser of de overnemer, binnen vijf dagen vanaf de aanbieding aan het op het antwoordformulier vermelde adres van de ter post aangetekende brief met bericht van ontvangst die de opmerkingen van de schuldenaar bevat, ter griffie van de beslagrechter een afschrift van de berekening en van het gestandaardiseerd antwoordformulier met de opmerkingen van de schuldenaar neer.
De beslagrechter bepaalt dag en uur van het onderzoek en de regeling van de moeilijkheden, na de schuldeiser of de overnemer en de schuldenaar te hebben gehoord of opgeroepen.
De griffier roept de partijen op en verwittigt, in voorkomend geval, de instrumenterende gerechtsdeurwaarder.
De beslagrechter doet uitspraak bij voorrang boven alle andere zaken, zowel in aanwezigheid als bij ontstentenis van de partijen.
Zijn beschikking is niet vatbaar voor verzet of hoger beroep.
```

### judicial-code-part-5-seizure-1967 p-c2d1848bb1cfd535734573e9 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1412. <W 1987-03-31/52, art. 87, 004; Inwerkingtreding : 06-06-1987> (De beperkingen uitsluiting waarin de artikelen 1409, 1409bis en 1410, § 1, § 2, 1° tot 7°, §3 en § 4 voorzien, zijn niet van toepassing:) <W 1993-01-14/34, art. 11, 1°, 011; Inwerkingtreding : 1993-03-02>
1° wanneer de overdracht of het beslag wordt verricht wegens de onderhoudsverplichtingen bedoeld in de artikelen 203, 203bis, 205, 206, 207, 213, 223, 301, 303, (...) 336 of 364 van het Burgerlijk Wetboek, in artikel 1280, eerste lid, van dit Wetboek of in een overeenkomst, gesloten krachtens artikel 1288 (...) van dit Wetboek; <W 2007-04-27/00, art. 39, 1°, 062; Inwerkingtreding : 01-09-2007>
2° wanneer het loon, het pensioen of de toelage moet worden uitgekeerd aan de echtgenoot of aan een andere uitkeringsgerechtigde bij toepassing van de artikelen 203ter, 221, (301, § 11) van het Burgerlijk Wetboek of van artikel 1280, vijfde lid, van dit Wetboek; <W 2007-04-27/00, art. 39, 2°, 062; Inwerkingtreding : 01-09-2007>
(3° wanneer de rechter artikel 387ter, tweede lid, van het Burgerlijk Wetboek heeft toegepast.) <W 2006-07-18/38, art. 5, 057; Inwerkingtreding : 14-09-2006>
Wanneer de bedragen die aan de (onderhoudsplichtige)verschuldigd zijn hem geheel of gedeeltelijk niet mogen worden uitgekeerd om een van de redenen in het eerste lid bedoeld, zijn die bedragen slechts vatbaar voor overdracht of beslag om een andere reden, tot beloop van het bedrag dat is vastgesteld overeenkomstig de bepalingen van dit hoofdstuk, verminderd met de bedragen die zijn overgedragen, in beslag genomen of aan de echtgenoot of de uitkeringsgerechtigde betaald, krachtens de wetsbepalingen die in het eerste lid worden genoemd. <W 1993-01-14/34, art. 11, 2°, 011; Inwerkingtreding : 1993-03-02>
```

### judicial-code-part-5-seizure-1967 p-4edc04c3564b786595d07ebd (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1412bis. <ingevoegd bij W 1994-06-30/32, art. 1, Inwerkingtreding : 21-01-1995> § 1. De goederen die toebehoren aan de Staat, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de instellingen van openbaar nut en, in het algemeen, aan alle publiekrechtelijke rechtspersonen, zijn niet vatbaar voor beslag.
§ 2. Onverminderd het bepaalde in artikel 8, tweede lid, van de wet van 21 maart 1991 betreffende de hervorming van sommige ecomomische overheidsbedrijven, zijn echter wel vatbaar voor beslag :
1° de goederen ten aanzien waarvan de in § 1 bedoelde publiekrechtelijke rechtspersonen verklaard hebben dat ze in beslag genomen kunnen worden. Deze verklaring moet uitgaan van de bevoegde organen. Ze moet worden neergelegd op de plaatsen die door artikel 42 zijn bepaald voor de betekening van de gerechtelijke akten.
De Koning bepaalt de wijze waarop deze neerlegging geschiedt;
2° bij gebreke van een dergelijke verklaring of wanneer de tegeldemaking van de erin opgenomen goederen niet volstaat tot voldoening van de schuldeiser, de goederen die voor deze rechtspersonen kennelijk niet nuttig zijn voor de uitoefening van hun taak of voor de continuïteit van de openbare dienst.
§ 3. De in § 1 bedoelde publiekrechtlijke rechtspersonen wier goederen overeenkomstig § 2, 2°, in beslag genomen worden, kunnen verzet doen. Ze kunnen aan de beslagleggende schuldeiser andere goederen ter beslagneming aanbieden. Het aanbod is bindend voor de beslagleggende schuldeiser indien het goed op het Belgisch grondgebied gelegen is en de tegeldemaking volstaat tot voldoening van de schuldeiser.
Indien de beslagleggende schuldeiser aanvoert dat niet is voldaan aan de in het vorige lid bedoelde voorwaarden inzake de vervanging van het in beslag genomen goed, wendt de meest gerede partij zich tot de rechter onder de in artikel 1395 gestelde voorwaarden.
§ 4. Verzet kan alleen worden gedaan bij exploot te betekenen aan de beslaglegger, samen met een dagvaarding om te verschijnen voor de beslagrechter. De eis schorst de tenuitvoerlegging en moet, op straffe van verval, worden ingesteld binnen een maand te rekenen van het beslagexploot betekend aan de schuldenaar.
Het vonnis kan niet bij voorraad ten uitvoer worden gelegd. Het is niet vatbaar voor verzet.
De termijn om hoger beroep in te stellen is een maand te rekenen van de betekening van het vonnis. De rechter in hoger beroep doet uitspraak met voorrang boven alle andere zaken. Tegen een bij verstek gewezen arrest kan geen verzet worden gedaan.
```

### wage-protection-act-1965 p-83f398a454ce6fc766591b23 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 27. De overdracht van het loon moet gebeuren bij een akte onderscheiden van die welke de hoofdverbintenis waarvan zij uitvoering waarborgt, bevat.
Die akte wordt opgemaakt in zoveel exemplaren als er partijen zijn met een onderscheiden belang.
(In de gevallen waarin de wet van 12 juni 1991 op het consumentenkrediet toepasselijk is, moeten de bepalingen van de artikelen 28 tot 32 in de akte voorkomen.) <W 1991-06-12/30, art. 113, 006; Inwerkingtreding : onbepaald >
De bepalingen van dit artikel zijn voorgeschreven op straffe van nietigheid.
```

### wage-protection-act-1965 p-6599dbc135a0302c7ae14e29 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 28.Bij gebreke van verzet door de overdrager overeenkomstig artikel 29 heeft de overdracht gevolg, nadat de overnemer:
1° aan de overdrager kennis heeft gegeven van zijn voornemen de overdracht uit te voeren;
2° aan de gecedeerde schuldenaar [1 een bevestiging heeft gezonden dat de onder 1° bedoelde kennisgeving verzonden werd]1;
3° na het verstrijken van de termijn van verzet, aan de gecedeerde schuldenaar [1 zijn beslissing heeft verzonden om tot de uitvoering van de overdracht over te gaan]1.
----------
(1)<W 2016-03-07/08, art. 2, 026; Inwerkingtreding : 31-03-2016>
```

### wage-protection-act-1965 p-2def108539642b26ad3b4e76 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 28bis.<Ingevoegd bij KB 2004-12-27/41, art. 6; Inwerkingtreding : onbepaald > De aanzegging bedoeld in artikel 28, 1°, bevat, op straffe van nietigheid, het aangifteformulier voor kind ten laste, waarvan het model bepaald is door de Minister van Justitie.
```

### judicial-code-part-5-seizure-1967 p-4a1cfe32fbc709e52ef3c59d (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1675/6.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [2 De rechter onderzoekt de vordering. Hij kan te dien einde de verzoeker in raadkamer oproepen.
Binnen de acht dagen na de neerlegging van het verzoekschrift, na de zitting in raadkamer, of na neerlegging van het vervolledigde verzoekschrift overeenkomstig artikel 1675/4, § 3, doet de rechter uitspraak over de toelaatbaarheid van de vordering.]2
§ 2 Als de rechter het verzoek toelaatbaar acht, stelt hij in zijn beschikking, met diens akkoord, een schuldbemiddelaar aan en, in voorkomend geval, een gerechtsdeurwaarder en/of een notaris.
§ 3. In zijn beschikking doet de rechter ambtshalve uitspraak over de eventuele toekenning van volledige of gedeeltelijke rechtsbijstand.
§ 4. [1 [2 De griffie voert de beschikking van toelaatbaarheid in het register bedoeld in artikel 1675/20 in, en deelt deze beschikking mee aan de griffies [3 van de rechtbanken en van de hoven]3 waarbij de in artikel 1675/5 bedoelde procedures aanhangig zijn gemaakt.]2]1
----------
(1)<W 2010-04-06/20, art. 3, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2019-05-05/19, art. 36, 117; Inwerkingtreding : 01-01-2023>
(3)<W 2023-12-19/05, art. 65, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-a6f2804a015898004e0124fe (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1675/7.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. Onverminderd de toepassing van § 3, doet de beschikking van toelaatbaarheid een toestand van samenloop ontstaan tussen de schuldeisers en heeft de opschorting van de loop van de interesten en de onbeschikbaarheid van het vermogen van de verzoeker tot gevolg.
Tot de boedel behoren alle goederen van de verzoeker op het ogenblik van de beschikking, alsmede de goederen die hij tijdens de uitvoering van de collectieve aanzuiveringsregeling verkrijgt.
(De gevolgen van de overdrachten van schuldvordering worden geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling. Op dezelfde wijze, behalve in geval van tegeldemaking van het vermogen, worden de gevolgen van de zakelijke zekerheden en van de voorrechten geschorst tot het einde, de verwerping of de herroeping van de aanzuiveringsregeling.) <W 2005-12-13/35, art. 7, 051; Inwerkingtreding : 31-12-2005>
§ 2. [2 Alle middelen van tenuitvoerlegging die strekken tot de betaling van een geldsom worden geschorst. Hetzelfde geldt voor de beslagen die vóór de beschikking van toelaatbaarheid gelegd werden. Deze laatste behouden evenwel hun bewarend karakter.
Echter, indien de dag van de gedwongen verkoop van de in beslag genomen roerende goederen reeds vóór de beschikking van toelaatbaarheid was bepaald en door aanplakking bekendgemaakt, geschiedt deze verkoop voor rekening van de boedel. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling, uitstel of afstel van de verkoop toestaan.
Indien voorafgaand aan deze beschikking van toelaatbaarheid, de beschikking gewezen overeenkomstig de artikelen 1580, 1580bis en 1580ter, niet langer vatbaar is voor het verzet bedoeld in de artikelen 1033 en 1034, kunnen de verkoopverrichtingen na uitvoerend onroerend beslag eveneens voor rekening van de boedel worden voortgezet. Indien het belang van de boedel zulks vereist, kan de arbeidsrechtbank, op verzoek van de schuldenaar of de schuldbemiddelaar die handelt in het kader van een gerechtelijke aanzuiveringsregeling en na oproeping van de ingeschreven hypothecaire [4 schuldeisers, de ingeschreven bevoorrechte schuldeisers, desgevallend de in het Pandregister geregistreerde schuldeisers, de beslagleggende schuldeiser en de schuldeisers die een vordering ingesteld krachtens artikel 5.243 van het Burgerlijk Wetboek hebben laten kantmelden]4, ten minste acht dagen voor de zitting bij gerechtsbrief, uitstel of afstel van de verkoop toestaan. De schuldenaar of de schuldbemiddelaar dient de notaris belast met de verkoop van het goed schriftelijk te informeren van zijn verzoek tot uitstel of afstel. Dit verzoek tot uitstel of afstel van de verkoop is niet langer ontvankelijk na aanmaning aan de schuldenaar die plaatsvindt overeenkomstig artikel 1582.
In geval van beslag gevoerd tegen meerdere schuldenaars waarvan slechts één tot de collectieve schuldenregeling werd toegelaten, wordt de gedwongen verkoop van de roerende of onroerende goederen voortgezet overeenkomstig de regels van het roerend of onroerend beslag. Na betaling van de hypothecaire en bijzonder bevoorrechte schuldeisers, stort de notaris desgevallend het saldo van het gedeelte van de verkoopprijs dat aan de schuldenaar toekomt, aan de schuldbemiddelaar. Deze storting is bevrijdend net zoals de storting gedaan door de koper overeenkomstig artikel 1641.
Ten aanzien van personen die zich persoonlijk [4 zeker]4 hebben gesteld voor een schuld van de schuldenaar, worden de middelen van tenuitvoerlegging geschorst tot de homologatie van de minnelijke aanzuiveringsregeling, tot de neerlegging van het in artikel 1675/11, § 1, bedoelde proces-verbaal of tot de verwerping van de aanzuiveringsregeling. Ten aanzien van personen die de in artikel 1675/16bis, § 2, bedoelde verklaring hebben neergelegd, worden de uitvoeringsmaatregelen geschorst tot de rechter uitspraak heeft gedaan over de bevrijding.]2
[3 § 2bis. De beschikking van toelaatbaarheid brengt van rechtswege de schrapping [4 mee]4 van de vorderingen ingediend op basis van de procedure bedoeld in artikel 1675/5.]3
§ 3. De beschikking van toelaatbaarheid houdt voor de verzoeker het verbod in om, behoudens toestemming van de rechter :
- enige daad te stellen die een normaal vermogensbeheer te buiten gaat;
- enige daad te stellen die een schuldeiser zou bevoordelen, behoudens de betaling van een onderhoudsschuld voor zover deze geen achterstallen betreft;
- zijn onvermogen te vergroten.
§ 4. De gevolgen van de beschikking van toelaatbaarheid lopen verder, onder voorbehoud van de bepalingen van de aanzuiveringsregeling, tot de verwerping, het einde of de herroeping van de aanzuiveringsregeling.
§ 5. Onverminderd de toepassing van artikel 1675/15 is iedere daad gesteld door de schuldenaar in weerwil van de gevolgen verbonden aan de beschikking van toelaatbaarheid niet tegenwerpbaar aan de schuldeisers.
§ 6. De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op het opmaken van het bericht van collectieve schuldenregeling bedoeld in [3 1390quater]3.
(NOTA : op een datum vastgesteld door de Koning zal § 6 zo zijn :
§ 6. (De gevolgen van de beschikking van toelaatbaarheid vangen aan de eerste dag die volgt op de ontvangst in het bestand van berichten van het bericht van collectieve schuldenregeling als bedoeld in artikel 1390quater.) <W 2000-05-29/36, art. 24, 035; Inwerkingtreding : 29-01-2011>)
----------
(1)<W 2017-08-11/14, art. 50, 102; Inwerkingtreding : 01-05-2018>
```

### judicial-code-part-5-seizure-1967 p-714c3087d9d05bc27e035e78 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
(2)<W 2018-04-15/14, art. 3, 103; Inwerkingtreding : 01-05-2018>
(3)<W 2019-05-05/19, art. 37, 117; Inwerkingtreding : 01-01-2023>
(4)<W 2023-12-19/05, art. 66, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-ea3a503e609f19841ab32620 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1675/8bis.[1 In geval van niet-toelaatbaarheid, geeft de griffier binnen de drie dagen [2 na de uitspraak]2 kennis van de beschikking aan de verzoeker en aan zijn echtgenoot of wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/16ter en, in voorkomend geval, aan zijn raadsman.]1
----------
(1)<Ingevoegd bij W 2019-05-05/19, art. 39, 117; Inwerkingtreding : 01-01-2023>
(2)<W 2023-12-19/05, art. 67, 134; Inwerkingtreding : 06-01-2024>
```

### judicial-code-part-5-seizure-1967 p-968afc9bcc06a47fb3e40ceb (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1675/9.<Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999> § 1. [7 Uiterlijk vijf dagen na de uitspraak van de beschikking van toelaatbaarheid moet de griffier deze ter kennis brengen van:
1° de verzoeker en zijn echtgenoot of de wettelijk samenwonende, onder toevoeging van de tekst van artikel 1675/7 en, in voorkomend geval, aan zijn raadsman;
2° de schuldeisers en de personen die een persoonlijke zekerheid hebben gesteld onder toevoeging van de tekst van paragraaf 2 van dit artikel, alsook van de tekst van artikel 1675/7 en, in voorkomend geval, van een formulier van aangifte van schuldvordering;
3° de schuldbemiddelaar;
4° de betrokken schuldenaars onder toevoeging van de tekst van artikel 1675/7. Zij worden ervan op de hoogte gebracht dat iedere betaling, vanaf ontvangst van de beschikking, op een door de schuldbemiddelaar daartoe geopende rekening moet worden gestort, waarop alle betalingen aan de verzoeker worden gestort. De schuldbemiddelaar stelt de verzoeker in staat doorlopend te worden geïnformeerd over de rekening, de verrichtingen erop en het saldo ervan.
De griffie deelt zowel de nadere regels van inschrijving in het register bedoeld in artikel 1675/20 als de tekst van artikel 1675/15bis, § 1, mee.]7
[4 § 1bis. [7 ...]7]4
§ 2. [4 De aangifte van schuldvordering moet uiterlijk een maand na kennisgeving van de beschikking van toelaatbaarheid aan de schuldbemiddelaar worden meegedeeld [8 ...]8.]4 [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven is deze termijn drie maanden; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is de termijn vijf maanden.]5
Die aangifte omschrijft de aard van de schuldvordering alsmede de verantwoording ervan, het bedrag ervan in hoofdsom, interesten en kosten, de eventuele redenen van voorrang, alsook de procedures waartoe ze aanleiding kan geven.
(§ 3. [4 Wanneer een schuldeiser geen aangifte van schuldvordering doet binnen de termijn bedoeld in paragraaf 2, eerste lid, deelt de schuldbemiddelaar hem mee dat hij over een laatste termijn van vijftien dagen beschikt, te rekenen vanaf ontvangst van deze mededeling, om alsnog aangifte te doen. [5 Indien de schuldenaar en de schuldeiser in twee verschillende Staten binnen de Europese Unie verblijven, is deze termijn dertig dagen; verblijven zij in twee verschillende Staten buiten de Europese Unie, dan is deze termijn vijfenvijftig dagen.]5 Wanneer de aangifte niet wordt meegedeeld binnen deze termijn, wordt de betreffende schuldeiser geacht afstand te doen van zijn schuldvordering. In dat geval verliest de schuldeiser zijn recht om zich te verhalen op de schuldenaar en de personen die voor hem een persoonlijke zekerheid hebben gesteld. Hij herwint dit recht in geval van afwijzing of herroeping van de aanzuiveringsregeling.
De tekst van dit artikel en van de [9 kennisgeving bedoeld in paragraaf 1]9 wordt gevoegd bij de mededeling bedoeld in het eerste lid.]4) <W 2005-12-13/35, art. 9, 051; Inwerkingtreding : 31-12-2005>
§ 4. [2 De schuldbemiddelaar stelt, uit de bedragen die hij met toepassing van § 1, 4°, ontvangt, een leefgeld ter beschikking van de verzoeker dat [6 tenminste]6 gelijk is aan het bedrag dat met toepassing van de artikelen [7 1409 tot 1412]7 wordt beschermd. Met de uitdrukkelijke schriftelijke instemming van de verzoeker mag dit leefgeld tijdelijk worden verminderd, maar moet het altijd hoger zijn, zowel in de minnelijke als in de gerechtelijke aanzuiveringsregeling, dan de in artikel 14 van de wet van 26 mei 2002 betreffende het recht op maatschappelijke integratie bedoelde bedragen, vermeerderd met de som van de in artikel 1410, § 2, 1°, bedoelde bedragen.]2
----------
(1)<W 2010-04-06/20, art. 5, 070; Inwerkingtreding : 03-05-2010>
(2)<W 2012-03-26/01, art. 2, 074; Inwerkingtreding : 23-04-2012>
(3)<W 2013-01-14/16, art. 80, 076; Inwerkingtreding : 01-09-2013>
(4)<W 2019-05-05/19, art. 40, 117; Inwerkingtreding : 01-01-2023>
(5)<W 2022-12-26/05, art. 15, 131; Inwerkingtreding : 09-01-2023>
(6)<W 2023-12-19/05, art. 68, 134; Inwerkingtreding : 06-01-2024>
(7)<W 2019-05-05/19, art. 117, 131; Inwerkingtreding : 08-11-2023>
```

### judicial-code-part-5-seizure-1967 p-0fadd5916d96008c3ec0dd8d (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
(8)<W 2024-05-15/03, art. 77, 138; Inwerkingtreding : 07-06-2024>
(9)<W 2026-02-08/04, art. 56, 147; Inwerkingtreding : 26-02-2026>
Afdeling 3. - Minnelijke aanzuiveringsregeling. <Ingevoegd bij W 1998-07-05/57, art. 2, Inwerkingtreding : 01-01-1999>
```

### work-rules-act-1965 p-b7666f49430ee2ba2d624a82 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 17. De straffen moeten, op straffe van nietigheid, uiterlijk de eerste werkdag na die waarop de tekortkoming is vastgesteld, door de werkgever of door zijn aangestelde ter kennis worden gebracht van degenen die ze hebben opgelopen.
Vóór de datum van de eerstvolgende uitbetaling van het loon moet de werkgever de opgelegde straf inschrijven in een register waarin tegenover de namen van de betrokken werknemers de datum, de reden, alsmede de aard van de straf en indien het een boete betreft, het bedrag ervan worden vermeld.
Het register moet worden voorgelegd telkens wanneer de bevoegde ambtenaren en beambten daarom verzoeken.
```

### work-rules-act-1965 p-2b5a10c4824fcdd6bcf8c73b (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 18. Indien de straf bestaat in een geldboete mag het totaal van de per dag opgelegde boeten een vijfde van het dagloon niet overschrijden.
```

### work-rules-act-1965 p-6ae8df0f967e47c7af5eac72 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 19. De opbrengst van de geldboeten moet worden aangewend ten voordele van de werknemers. Waar een ondernemingsraad bestaat, moet de bestemming van de opbrengst der geldboeten na overleg met deze worden vastgelegd.
```

### employment-contracts-act-1978 p-8c81ac5a2bc15b9ad8c438b6 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 17.De werknemer is verplicht :
1� zijn werk zorgvuldig, eerlijk en nauwkeurig te verrichten, op tijd, plaats en wijze zoals is overeengekomen;
2� te handelen volgens de bevelen en de instructies die hem worden gegeven door de werkgever, zijn lasthebbers of zijn aangestelden met het oog op de uitvoering van de overeenkomst;
3� [1 zowel gedurende de overeenkomst als na het be�indigen daarvan, zich ervan te onthouden:
a) een bedrijfsgeheim in de zin van artikel I.17/1, 1�, van het Wetboek van economisch recht, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan krijgen, op onrechtmatige wijze te verkrijgen, te gebruiken of openbaar te maken in de zin van artikel XI.332/4 van hetzelfde Wetboek, alsook geheimen in verband met persoonlijke of vertrouwelijke aangelegenheden, waarvan hij in de uitoefening van zijn beroepsarbeid kennis kan hebben, bekend te maken;
b) daden van oneerlijke concurrentie te verrichten of daaraan mede te werken;]1
4� zich te onthouden van al wat schade kan berokkenen hetzij aan zijn eigen veiligheid, hetzij aan die van zijn medearbeiders, van zijn werkgever, of van derden;
5� het hem toevertrouwde arbeidsgereedschap en de ongebruikte grondstoffen in goede staat aan de werkgever terug te geven.
----------
(1)<W 2018-07-30/18, art. 43, 089; Inwerkingtreding : 24-08-2018>
```

### employment-contracts-act-1978 p-eb7fcbc704b29d2f528c793a (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 18.Ingeval de werknemer bij de uitvoering van zijn overeenkomst de werkgever of derden schade berokkent, is hij enkel aansprakelijk voor zijn bedrog en zijn zware schuld.
Voor lichte schuld is hij enkel aansprakelijk als die bij hem eerder gewoonlijk dan toevallig voorkomt.
Op straffe van nietigheid mag niet worden afgeweken van de bij het eerste en het tweede lid vastgestelde aansprakelijkheid, tenzij, en alleen wat de aansprakelijkheid tegenover de werkgever betreft, bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
De werkgever kan de vergoedingen en de schadeloosstellingen die hem krachtens dit artikel verschuldigd zijn en die na de feiten met de werknemer zijn overeengekomen of door de rechter vastgesteld, op het loon inhouden in de voorwaarden als bepaald bij artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
[1 Een melding of openbaarmaking, overeenkomstig de wet van 20 december 2022 betreffende de meldingskanalen en de bescherming van de melders van integriteitsschendingen in de federale overheidsinstanties en bij de ge�ntegreerde politie, vormt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]1
[2 Een melding of openbaarmaking overeenkomstig de wet van 28 november 2022 betreffende de bescherming van melders van inbreuken op het Unie- of nationale recht vastgesteld binnen een juridische entiteit in de private sector maakt geen zware schuld, noch bedrog, noch gewoonlijke lichte schuld uit waarvoor de werknemer burgerlijk aansprakelijk kan worden gesteld, dit ongeacht de motivering van de werknemer.]2
----------
(1)<W 2022-12-08/09, art. 68, 108; Inwerkingtreding : 02-01-2023>
(2)<W 2022-11-28/02, art. 35, 110; Inwerkingtreding : 15-02-2023>
```

### employment-contracts-act-1978 p-fabf00aeff98e132c05b5dc8 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 19. De werknemer is niet verantwoordelijk voor de beschadigingen of de sleet toe te schrijven aan het regelmatig gebruik van het voorwerp, noch voor het toevallig verlies ervan.
Is het werk eenmaal in ontvangst genomen dan is hij niet meer aansprakelijk voor het gebrekkig werk.
```

### employment-contracts-act-1978 p-94cb15ee6fa1a523e8d43bef (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
(4)<W 2019-04-07/06, art. 14, 094; Inwerkingtreding : 29-04-2019>
(5)<W 2022-05-08/02, art. 17, 103; Inwerkingtreding : 01-04-2022; Opheffing : 30-06-2022>
(6)<W 2022-10-07/09, art. 22, 105; Inwerkingtreding : 10-11-2022>
```

### employment-contracts-act-1978 p-f2fc1327a56c258ea13bdc39 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 23. (Van de werknemer mag een borgtocht alleen worden gevraagd overeenkomstig de bepalingen voorzien in een collectieve arbeidsovereenkomst, of, bij gebrek aan een dergelijke overeenkomst, in een collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad en bij koninklijk besluit algemeen verbindend verklaard.) <W 1985-07-18/33, art. 2, 011>
Elke borgtocht, bestemd om de nakoming van de verplichtingen van de werknemer te waarborgen moet in bewaring worden gegeven bij de Nationale Bank van Belgi�, bij de Deposito- en Consignatiekas, bij de Algemene Spaar- en Lijfrentekas, bij het Gemeentekrediet van Belgi�, bij een bank of bij een private spaarkas beheerd volgens de bepalingen van het koninklijk besluit van 23 juni 1967.
De inbewaringgeving geschiedt op naam van de werknemer, met vermelding van de bestemming.
De werkgever geeft de borgtocht in bewaring binnen vijftien dagen na de datum, waarop zij door de werknemer is gestort of op zijn loon ingehouden.
Door het feit alleen van de inbewaringgeving verkrijgt de werkgever voor elke schuldvordering wegens de gehele of gedeeltelijke niet-nakoming van de verplichtingen van de werknemer een voorrecht op de borgtocht.
Het bedrag van de borgtocht kan alleen dan aan de werknemer terugbetaald of in handen van de werkgever gestort worden, wanneer partijen het eens zijn of een uittreksel uit een in kracht van gewijsde gegane rechterlijke beslissing wordt overgelegd.
De omvang van de borgtocht mag het bedrag van zes maanden loon niet overschrijden.
```

### employment-contracts-act-1978 p-8ba0eb4520ceea1dc8d2f0ea (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 23bis. <W 1985-07-18/33, art. 3, 011> De borgtochten die v��r de inwerkingtreding van deze wet toegekend werden, moeten aangepast worden aan de beschikkingen van de in artikel 23, eerste lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten bedoelde collectieve arbeidsovereenkomsten en dit binnen een termijn van zes maanden die ingaat de dag waarop de werkgever gebonden is door de collectieve arbeidsovereenkomst.
```

### judicial-code-part-5-seizure-1967 p-f0e12d2f86d0b78adbeaa24c (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
<KB 2015-12-14/03, art. 1 en 2, 092; Inwerkingtreding : 01-01-2016>
<KB 2016-12-11/02, art. 1, 2 en 3, 098; Inwerkingtreding : 01-01-2017>
<KB 2017-12-17/14, art. 1-3, 101; Inwerkingtreding : 01-01-2018>
<KB 2018-12-16/06, art. 1-3, 111; Inwerkingtreding : 01-01-2019>
<KB 2019-12-09/04, art. 1-3, 121; Inwerkingtreding : 01-01-2020>
<W 2020-12-20/02, art. 6, 124; Inwerkingtreding : 24-12-2020; Opheffing : 31-03-2021>
<KB 2021-12-17/06, art. 1-3, 127; Inwerkingtreding : 03-01-2022>
<KB 2023-12-12/05, art. 1, 136; Inwerkingtreding : 28-12-2023>
<KB 2024-12-05/09, art. 1, 140; Inwerkingtreding : 23-12-2024>
<KB 2025-12-03/02, art. 1-2, 146; Inwerkingtreding : 01-01-2026>
----------
(1)<W 2009-05-06/03, art. 12, 065; Inwerkingtreding : 29-05-2009>
(2)<W 2023-12-19/05, art. 57, 134; Inwerkingtreding : 06-01-2024>
(3)<W 2026-02-08/04, art. 55, 147; Inwerkingtreding : 26-02-2026>
```

### judicial-code-part-5-seizure-1967 p-5bdce872b04d149bcd8d86ba (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 1409bis. <ingevoegd bij W 1993-01-14/34, art. 8, Inwerkingtreding : 1993-03-02> De schuldenaar die niet beschikt over inkomsten als bedoeld in artikel 1409, kan voor hem en zijn gezin de noodzakelijke inkomsten behouden welke berekend worden overeenkomstig de artikelen 1409 (, § 1,) en 1411. <W 2000-03-24/50, art. 3, 034; Inwerkingtreding : 14-05-2000>
Iedere aanspraak van de schuldenaar, steunend op het eerste lid, wordt aan de beslagrechter voorgelegd overeenkomstig artikel 1408, § 3. Deze kan de duur beperken tijdens welke deze inkomsten van de schuldenaar niet voor beslag vatbaar zijn.
```

### programme-act-2022-12-26 p-9c3ebe1c323398280066b5aa (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 55. De werknemer blijft gerechtigd op het loon op basis van artikel 53 dat de werkgever nog verschuldigd is voor de periode van 1 juli 2022 tot en met 31 december 2022 op basis van artikel 2 van de wet van 30 juli 2022 houdende diverse bepalingen inzake tijdelijke werkloosheid.
De onrechtmatig betaalde uitkeringen betreffende de periode van 1 juli 2022 tot en met 31 december 2022 die door de Rijksdienst voor Arbeidsvoorziening nog niet werden teruggevorderd op basis van artikel 3 van de wet van 30 juli 2022 houdende diverse bepalingen inzake tijdelijke werkloosheid, kunnen door de Rijksdienst voor Arbeidsvoorziening worden teruggevorderd op basis van artikel 54.
```

### programme-act-2022-12-26 p-e4eeb2ebe7d9cf77f0f8af24 (cited by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 56. Dit hoofdstuk treedt in werking op 1 januari 2023.
HOOFDSTUK 4. - Afschaffen van de terugbetaling van de inschakelingsvergoedingen
```

### programme-act-2022-12-26 p-226b9d07eee125c074146204 (context by lk-316fbc7e-33b7-4c54-9d2e-791bcb27f7be)

```text
Art. 57. Artikel 38 van de wet van 23 december 2005 betreffende het generatiepact, gewijzigd bij de wetten van 20 juli 2006, 26 december 2013 en 23 april 2015, wordt opgeheven.
```

### performance-statement-royal-decree-1984-01-18 p-9098e6d15470d9a07f7c461b (context by lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Tekst
```

### performance-statement-royal-decree-1984-01-18 p-34f01c2983b667a71b5770ab (cited by lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Artikel 1. In geval van toepassing van een arbeidsstelsel gebaseerd op de artikelen 20, § 2, en 26bis van de Arbeidswet van 16 maart 1971, maakt de werkgever voor elke betrokken werknemer een staat op van zijn prestaties in verhouding met de dagelijkse en wekelijkse arbeidsduur die hij gehouden is te presteren.
Deze inlichtingen worden gegeven aan de werknemer bij elke definitieve betaling samen met de afrekening die bedoeld is in het artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon van de werknemers.
```

### performance-statement-royal-decree-1984-01-18 p-d0f1a5019edeb954f863ac3a (cited by lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Art. 2. Wanneer het arbeidsstelsel geen overschrijding inhoudt van het werkrooster opgelegd door het arbeidsreglement, vermeldt de werkgever :
1° het aantal uren dat op het einde van de vorige betaalperiode gepresteerd werd boven of onder het gemiddelde bedoeld in het artikel 26bis, § 1, van de arbeidswet van 16 maart 1971;
2° het aantal uren dat gepresteerd is in de loop van de betaalperiode;
3° het aantal uren dat op het einde van de betaalperiode gepresteerd werd boven of onder het gemiddelde bedoeld in artikel 26bis, § 1, van de arbeidswet van 16 maart 1971.
```

### performance-statement-royal-decree-1984-01-18 p-98d262cb4fd3a57c35f66287 (cited by lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Art. 3. Wanneer het arbeidsstelsel een overschrijding van het werkrooster opgelegd door het arbeidsreglement inhoudt, vermeldt de werkgever :
1° het aantal uren inhaalrust dat nog moest worden toegekend op het einde van de vorige betaalperiode;
2° het aantal gepresteerde uren per dag;
3° het aantal uren inhaalrust dat toegekend wordt per dag;
4° het aantal uren inhaalrust dat nog moet toegekend worden op het einde van de betaalperiode.
Deze inlichtingen worden elke dag vermeld en de werknemer kan er op elk ogenblik kennis van nemen.
Het bijhouden van deze staat is nochtans niet vereist wanneer de overschrijding van het werkrooster opgelegd door het arbeidsreglement enkel voortvloeit uit de toepassing van een arbeidsstelsel gebaseerd op artikel 22, 3°, van de arbeidswet van 16 maart 1971.
```

### performance-statement-royal-decree-1984-01-18 p-1066feb2731e0bd86a6cdd30 (cited by lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Art. 3bis. <KB 1985-04-11/31, art. 2, 002> Bij toepassing van een collectieve arbeidsovereenkomst, gesloten krachtens artikel 20bis van de arbeidswet van 16 maart 1971, vermeldt de werkgever :
1° het aantal uren dat op het einde van de vorige betaalperiode gepresteerd werd boven of onder het gemiddelde bepaald krachtens artikel 20bis van de arbeidswet van 16 maart 1971;
2° het aantal uren dat elke dag werd gepresteerd;
3° het aantal uren dat op het einde van de betaalperiode gepresteerd werd boven of onder het gemiddelde bepaald krachtens artikel 20bis van de arbeidswet van 16 maart 1971.
De bepalingen van artikel 3, tweede lid, zijn van toepassing op de bij het 2° bedoelde inlichtingen.
```

### performance-statement-royal-decree-1984-01-18 p-1a406a298f12c668e35c8535 (cited by lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Art. 3ter. <KB 1985-04-11/31, art. 3, 002> In afwijking op artikel 3, tweede lid, en op artikel 3bis, tweede lid, moet de werkgever die over een register of over geschikte apparaten beschikt, die het juiste uur registreren waarop de werknemer zijn arbeidsdag begint en eindigt en die de inlichtingen die zij bevatten ter beschikking houdt van de werknemers en ze bewaart overeenkomstig het bepaalde in artikel 4, de inlichtingen bedoeld bij artikel 3, eerste lid, 2° en 3°, en bij artikel 3bis, 2°, niet dagelijks vermelden.
```

### performance-statement-royal-decree-1984-01-18 p-5f5a23a7ef36d7bab26aea35 (cited by lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Art. 4. De staten bedoeld in artikel 1 moeten worden bewaard overeenkomstig de modaliteiten voorzien in artikel 25 van het koninklijk besluit van 8 augustus 1980 betreffende het bijhouden van sociale documenten.
```

### performance-statement-royal-decree-1984-01-18 p-7327777f226fa5f3e3e02825 (cited by lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Art. 5. Dit besluit heeft uitwerking met ingang van 1 januari 1984.
```

### performance-statement-royal-decree-1984-01-18 p-f93f5dc2aefbf5869162d1f8 (context by lk-3ec0cb20-e8fb-409f-b77e-1c3ccc66437b)

```text
Art. 6. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

### wage-protection-act-1965 p-90e60a778c8216a697caccd1 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09, lk-90f6f82f-df56-4590-9650-c7e870e2037c)

```text
Art. 4. Het loon in geld moet worden uitbetaald in munt die wettelijk gangbaar is in België, wanneer de werknemer er zijn activiteit uitoefent.
Wanneer deze activiteit wordt uitgeoefend in het buitenland, moet het loon in geld, op verzoek van de werknemer, geheel of gedeeltelijk worden uitbetaald, hetzij in munt die wettelijk gangbaar is in België, hetzij in munt die wettelijk gangbaar is in het land waar de werknemer zijn activiteit uitoefent.
De werkgever dient ervoor te waken dat de wisselwaarborg die hij verkrijgt voor zijn bestelling of aanbesteding, uitgebreid wordt tot het loon van de werknemer.
```

### wage-protection-act-1965 p-1c4839a7bdee55a6279a9b36 (cited by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09, lk-90f6f82f-df56-4590-9650-c7e870e2037c)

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

### wage-protection-act-1965 p-3df9d7196edbf56881f4aee1 (context by lk-549362eb-1ca2-47ed-9b0a-dd4be7848b09, lk-90f6f82f-df56-4590-9650-c7e870e2037c)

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

### wage-protection-act-1965 p-d56a96736010119e27eedce0 (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 14. De uitbetaling van hand tot hand moet, behoudens akkoord van partijen, gedaan worden op de plaats waar de arbeid wordt verricht of in de onmiddellijke nabijheid ervan.
Behalve voor de daarin te werk gestelde werknemers, mag de uitbetaling in geen geval geschieden:
1° in een kantine, in een lokaal waar dranken, eetwaren of enigerlei goederen worden verkocht;
2° in vermaakgelegenheden;
3° in lokalen palend aan de onder 1° en 2° genoemde plaatsen of in de aanhorigheden daarvan.
```

### wage-protection-act-1965 p-2a9b99c42e724bb6b549b3f7 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 15.Bij elke definitieve betaling wordt aan de werknemer een afrekening overhandigd (, hetzij in papieren vorm, hetzij in elektronische vorm). <W 2007-06-03/81, art. 22, 019; Inwerkingtreding : 02-08-2007>
[1 De Koning kan bepalen dat de afrekening bepaalde gegevens moet bevatten, en op welke wijze deze gegevens in rubrieken moeten worden onderverdeeld.]1
Binnen zes maanden na de inwerkingtreding van deze wet bepalen de paritaire comités welke gegevens dat stuk moet bevatten.
Deze beslissingen van de paritaire comités kunnen door de Koning algemeen verbindend worden verklaard (...) <KB 1-3-1971, art. 16, 3°.>
Wanneer de paritaire comités in gebreke blijven, of wanneer er geen paritair comité bestaat, neemt de Koning de in het [1 derde lid]1 bedoelde maatregelen op advies van de Nationale Arbeidsraad.
----------
(1)<W 2009-03-27/37, art. 52, 020; Inwerkingtreding : 17-04-2009>
```

### wage-protection-act-1965 p-babc0833fd791adb135df614 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 15bis.[1 § 1. Voor de toepassing van dit artikel wordt verstaan onder :
1° werkgevers : de werkgevers, in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, namelijk activiteiten andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, en die op het Belgische grondgebied één of meerdere werknemers in de zin van de bepaling onder 2° van deze paragraaf tewerkstellen;
2° werknemers : de werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die, hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
§ 2. De werkgevers zijn gedurende een door de Koning bepaalde periode vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15 voor zover zij, gedurende de periode van tewerkstelling bedoeld in paragraaf 1, 1°, van dit artikel, aan de door de Koning aangewezen ambtenaren, op hun verzoek, bezorgen :
1° een kopie van de documenten betreffende het loon bepaald door de wetgeving van het land waar de werkgever gevestigd is en welke vergelijkbaar zijn met de in artikel 15 bedoelde afrekening en/of;
2° in afwijking van artikel 36 van het Sociaal Strafwetboek, een vertaling, hetzij in één van de landstalen, hetzij in het Engels, van de documenten bedoeld in de bepaling onder 1°.
Zij kunnen door de Koning, volgens de voorwaarden die Hij bepaalt, rekening houdende met de beperkte duur van hun activiteiten in België of de bijzondere aard van deze activiteiten, worden vrijgesteld van de verplichting om de documenten bedoeld in het eerste lid, 1° en 2°, te bezorgen.
§ 3. Na afloop van de tewerkstellingsperiode bedoeld in paragraaf 1, 1°, zijn de werkgevers ertoe gehouden, gedurende een periode van één jaar, de documenten bedoeld in paragraaf 2 te bezorgen aan de door de Koning aangewezen ambtenaren.
§ 4. Wanneer de werkgevers die ertoe gehouden zijn, de in paragraaf 2 bedoelde documenten niet bezorgen overeenkomstig dezelfde paragraaf en paragraaf 3, wanneer het verzoek werd gedaan, zijn zij ertoe gehouden de in artikel 15 bedoelde afrekening op te stellen en bij te houden.]1
§ 5. Na afloop van de door de Koning krachtens § 2 vastgestelde periode zijn de werkgevers verplicht de in artikel 15 bedoelde afrekening op te stellen overeenkomstig ditzelfde artikel.
[1 § 6. De documenten bedoeld in paragraaf 2, 1° en 2°, en in paragraaf 3 kunnen op papieren drager of in elektronische vorm worden bezorgd.]1
[2 § 7. Het huidige artikel is niet van toepassing op werkgevers die één of meerdere bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer, zoals bedoeld in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.]2
----------
(1)<W 2016-12-11/03, art. 11, 027; Inwerkingtreding : 30-12-2016>
(2)<W 2022-06-19/01, art. 18, 034; Inwerkingtreding : 11-07-2022>
```

### final-pay-statement-royal-decree-1966-09-27 p-e1776eb58d04b71edb22aa98 (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Tekst
```

### final-pay-statement-royal-decree-1966-09-27 p-f1efd229c12c643d038c57ac (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers van de particuliere sector, bedoeld in artikel 1 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, voor wie geen paritair comité bestaat of wier onderneming ressorteert onder een paritair comité dat op de datum waarop dit besluit in werking treedt geen beslissing heeft genomen bij toepassing van artikel 15, tweede lid, van die wet, of wiens beslissing op die datum niet algemeen verbindend is verklaard.
```

### final-pay-statement-royal-decree-1966-09-27 p-bb015348b19fff40ff78cf77 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 2. De afrekening die aan de werknemer bij elke definitieve betaling wordt overhandigd moet, voor zover ze niet overbodig zijn, de volgende gegevens bevatten:
1. naam en adres van de werkgever;
2. naam en beginletter van de voornaam van de werknemer;
3. inschrijvingsnummer van de werknemer bij de werkgever;
4. periode waarop de afrekening betrekking heeft;
5. omvang van de prestaties (uren, dagen, maanden, aantal stuks, enz.);
6. basisloon, welke ook de eenheid zij die gebruikt wordt om het vast te stellen (uur-, maand-, stuk-, prestatieloon, enz.);
7. a) in speciën verschuldigde sommen:
voor gepresteerde arbeid (5 X 6);
als toeslag voor overuren; voor feestdagen en inhaalrustdagen; ingevolge wettelijke en conventionele verplichtingen tot behoud van het loon tijdens de schorsing van de uitvoering van de overeenkomst;
als premiën, enz.;
b) voordelen in natura.
Alleen de sommen verschuldigd als premiën, enz., alsmede de voordelen in natura mogen onder één en dezelfde benaming gegroepeerd worden voor zover dit de duidelijkheid niet schaadt;
c) totaal brutoloon (7a + 7b);
8. inhoudingen voor de sociale zekerheid;
9. bedragen vrijgesteld van inhoudingen voor de sociale zekerheid;
10. belastbaar bedrag ((7 + 9) - 8);
11. bedrag van de bedrijfsvoorheffing (belastingwetgeving);
12. bedragen vrijgesteld van belastingen;
13. netto toegekende som ((10 + 12) - 11);
```

### final-pay-statement-royal-decree-1966-09-27 p-5f3f2c3409dae2115b7b58be (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
14. af te trekken bedragen (voorschotten, voordelen in natura, boeten, overdracht van en beslag op loon, enz.), zo nodig in bijlage gedetailleerd te vermelden;
15. in speciën te betalen netto-bedrag.
```

### final-pay-statement-royal-decree-1966-09-27 p-35a2f3118c27d60ca4b06e7a (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 3. Dit besluit treedt in werking op 1 januari 1967.
```

### final-pay-statement-royal-decree-1966-09-27 p-09514c77d1de627eb9e6fb5f (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 4. Onze Minister van Tewerkstelling en Arbeid is belast met de uitvoering van dit besluit.
```

### pay-statement-data-royal-decree-2009-09-20 p-8cfc2e9b524834d166735e47 (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Tekst
```

### pay-statement-data-royal-decree-2009-09-20 p-a8107d617e106002a349e1f7 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Artikel 1. De afrekening welke krachtens artikel 15 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers, bij elke definitieve betaling van het loon aan de werknemer overhandigd wordt, moet in voorkomend geval volgende gegevens bevatten :
1° het aantal overuren dat voor de betrokken betaalperiode geen recht geeft op een fiscale lastenverlaging;
2° het aantal overuren dat voor de betrokken betaalperiode recht geeft op een fiscale lastenverlaging.
Deze gegevens moeten in aparte rubrieken worden onderverdeeld.
Voor de toepassing van dit artikel wordt verstaan onder overuren, het overwerk bedoeld in artikel 29 van de arbeidswet van 16 maart 1971 evenals de uren waarvoor krachtens artikel 7, § 1, tweede lid, van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren, een loontoeslag wordt toegekend.
```

### pay-statement-data-royal-decree-2009-09-20 p-7c453b01514b3258112d047c (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 1bis. [1 De afrekening zoals bedoeld in artikel 1 moet in voorkomend geval eveneens de volgende gegevens bevatten:
1° het bedrag van de sociale werkbonus, zijnde het bedrag dat overeenstemt met de werkbonus, als bedoeld in artikel 2 van de wet van 20 december 1999 tot toekenning van een werkbonus aan werknemers met lage lonen en van andere verminderingen van de persoonlijke bijdragen van sociale zekerheid;
2° het bedrag van de fiscale werkbonus, zijnde het bedrag van de bijkomende vermindering voor de werkbonus dat overeenkomstig de toepassingsregels en berekeningswijze vastgelegd in de bijlage III bij het koninklijk besluit tot uitvoering van het Wetboek van de inkomstenbelastingen 1992 (KB/WIB92) is afgetrokken voor de vaststelling van het bedrag van de bij de bron verschuldigde bedrijfsvoorheffing.
Deze gegevens moeten in aparte rubrieken worden onderverdeeld.]1
----------
(1)<Ingevoegd bij KB 2024-03-05/05, art. 2, 002; Inwerkingtreding : 01-04-2024>
```

### pay-statement-data-royal-decree-2009-09-20 p-6d46d237964290576e275a53 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 2. Dit besluit heeft uitwerking met ingang van 1 juli 2009.
```

### pay-statement-data-royal-decree-2009-09-20 p-ab1d610b1c04b42cc93ad192 (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 3. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Châteauneuf-de-Grasse, 20 september 2009.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke Kansen, belast met het Migratie- en Asielbeleid,
Mevr. J. MILQUET
```

### wage-protection-act-1965 p-f78b273552aebf88e0222b80 (cited by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 15ter. [1 § 1. Voor de toepassing van dit artikel moet worden begrepen onder :
1° werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer : de werkgevers in de zin van artikel 1, van wie de onderneming in een ander land dan België daadwerkelijk substantiële activiteiten verricht, en die in het kader van activiteiten in de sector van het wegvervoer zoals gedefinieerd in artikel 2, 5°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan, één of meerdere bestuurders tewerkstellen in de zin van de voornoemde wet van 5 maart 2002;
2° bestuurders : werknemers in de zin van artikel 1 die tijdelijk arbeidsprestaties verrichten in België en die hetzij gewoonlijk werken op het grondgebied van één of meer andere landen dan België, hetzij zijn aangeworven in een ander land dan België;
3° substantiële activiteiten : activiteiten verricht door een onderneming, andere dan uitsluitend intern beheer of administratieve activiteiten, in de zin van artikel 2, 3°, van de wet van 5 maart 2002 betreffende de arbeids-, loon- en tewerkstellingsvoorwaarden in geval van detachering van werknemers in België en de naleving ervan.
§ 2. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn vrijgesteld van het opstellen van de afrekening bedoeld in artikel 15.
§ 3. De werkgevers die bestuurders tewerkstellen in het kader van activiteiten in de sector van het wegvervoer zijn ertoe gehouden na de detacheringsperiode, op uitdrukkelijk verzoek van de door de Koning aangewezen ambtenaren, en uiterlijk acht weken na de datum van het verzoek, een kopie te verstrekken van de documenten betreffende het loon, zoals bepaald bij de wetgeving van het land waar de werkgever gevestigd is en die gelijkwaardig zijn met de in artikel 15 bedoelde afrekening. Zowel het verzoek van de voormelde ambtenaren als de aan hen te verstrekken documenten moet gebeuren via de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012. De voormelde ambtenaren hebben toegang tot de meegedeelde gegevens via deze verbonden openbare interface. De Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg is verantwoordelijk voor de verwerking wat betreft de eigen verwerking van de gegevens die gegenereerd worden door deze toegang.
Indien de werkgever die gevestigd is in een andere lidstaat van de Europese Unie of in het Verenigd Koninkrijk, de bovenstaande documenten niet binnen de bepaalde termijn verstrekt of indien de door de Koning aangewezen ambtenaren het verzoek niet kunnen sturen omdat de werkgever geen gebruikersaccount heeft aangemaakt op de openbare interface die verbonden is met het informatiesysteem interne markt "IMI" in de zin van de Verordening (EU) nr. 1024/2012, kunnen de voormelde ambtenaren via het voormelde informatiesysteem interne markt "IMI" om bijstand van de bevoegde autoriteiten van de lidstaat van vestiging van de werkgever verzoeken.
In afwijking van het eerste lid, wanneer de werkgever gevestigd is in een land dat geen lid is van de Europese Unie, noch het Verenigd Koninkrijk is, gebeurt zowel het verzoek van de door de Koning aangewezen ambtenaren, als de door de werkgever te verstrekken documenten per post of via e-mail.]1
----------
(1)<Ingevoegd bij W 2022-06-19/01, art. 19, 034; Inwerkingtreding : 11-07-2022>
```

### wage-protection-act-1965 p-15cabdc4401969fe1d11c126 (context by lk-cfd33865-c150-446c-87a8-20548505243c)

```text
Art. 16. Zelfs op grond van een volmacht of van een mondelinge of schriftelijke, algemene of bijzondere, al dan niet beloonde lastgeving, is het verboden:
1° aan de werkgever, aan zijn echtgenoot, aan zijn kinderen of de personen die bij hem inwonen, of aan zijn aangestelden het loon van de werknemer te overhandigen aan:
a) de exploitant, de houder, de zaakvoerder of de vergunninghouder van een kantine, van een lokaal waar dranken, eetwaren of enigerlei goederen worden verkocht, of van een vermaakgelegenheid;
b) de echtgenoot, de kinderen of de personen die bij hem inwonen, of de aangestelden van de onder a) bedoelde personen;
c) ieder die bij een van de onder a) genoemde personen inwoont;
2° aan de onder 1°, a), b) en c), bedoelde personen het loon van de werknemer in ontvangst te nemen.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-dbf1257e00c5cbac6cddcc4e (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 4.Travaux dispensés de l'autorisation préalable d'exécution de chantiers.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-a60b5f46fa429bf26afa7d1b (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
§1 er. Les chantiers et les types de chantiers visés à l'article 19 du décret sont dispensés de l'autorisation préalable d'exécution de chantier:
1° en vertu de l'urgence: toute intervention préventive ou consécutive à des incidents portant atteinte à la sécurité des biens ou des personnes ou destinée à assurer la pérennité des services publics et des services d'urgence. Est notamment considérée comme incident nécessitant une intervention urgente: la fuite sur un réseau d'eau ou de gaz, la rupture de réseau, l'incident électrique, le risque imminent d'incident sur un câble ou une canalisation, l'effondrement de la chaussée, l'effondrement de berge menaçant un ouvrage, une voie de communication, un bâtiment ou portant atteinte à l'intégrité du cours d'eau;
2° en vertu d'une décision des autorités judiciaires qui n'est plus susceptible de recours. Cette dispense d'autorisation d'exécution de chantier est applicable lorsque les délais imposés dans cette décision ne permettent pas l'obtention d'une autorisation d'exécution de chantier;
3° en vertu d'une mise en demeure de la Commission européenne lorsque la procédure de coordination rend impossible l'exécution des travaux dans le délai prescrit par le droit européen.
Ces chantiers font cependant l'objet d'une information auprès du gestionnaire au plus tard le premier jour ouvrable suivant les travaux.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-57522cf34ed07404e7695a62 (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
§2. Les chantiers suivants font cependant l'objet d'une information auprès du gestionnaire au plus tard cinq jours avant le début des travaux:
1° en vertu de leur importance limitée: les travaux sans ouverture des voies de circulation dont l'ouverture du domaine public est inférieure à 5 mètres carrés avec une longueur maximale de 5 mètres notamment: placement armoire, raccordement, poteaux...;
2° en vertu du type de travaux:
a) tous les travaux concernant le domaine public régional et ses dépendances ne nécessitant pas l'ouverture de celui-ci, à l'exception du renouvellement du revêtement de la voirie,
b) les travaux ordinaires de curage, d'entretien et de réparation au sens de l'article 6 de la loi du 28 décembre 1967 ainsi que tous les travaux sous, sur ou au-dessus des cours d'eau non navigables ne nécessitant pas l'ouverture du domaine du gestionnaire.
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-ab54ff10f9ee5baae002281b (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 5.Personnes dispensées mais considérées comme bénéficiaires d'autorisation.
Les personnes dispensées à l'article 4 sont néanmoins considérées comme bénéficiaires d'autorisation pour l'application des articles 29, 32, 34, 35, 36 37, 39, 38, 40, 41, et 42, du décret.
Vu et annexé à l'arrêté du Gouvernement wallon du 16 juillet 2015 approuvant le règlement technique de la Commission de coordination des chantiers du 20 mars 2015 relatif aux dispenses prévues aux articles 10, 12 et 19 du décret du 30 avril 2009 relatif à l'information, la coordination et l'organisation des chantiers sous, sur et au-dessus des voiries ou des cours d'eau.
Namur, le 16 juillet 2015.
Le Ministre-Président,
P. MAGNETTE Le Ministre des Pouvoirs locaux, de la Ville, du Logement et de l'Énergie, P. FURLAN
Conseil d’Etat
Lien
M.B. du 02/09/2015, p. 55941
(Numac : 2015203920)
En vigueur du 12/09/2015 au ...
Du 12/09/2015 au ...
Thème(s)
Mon compte
Nom d'utilisateur
Mot de passe
Nom d'utilisateur et/ou mot de passe invalide
Mot de passe oublié ?
Inscrivez-vous dès maintenant !
```

### walloon-site-coordination-exemptions-decree-2015-07-16-fr p-0f100c1f45734f48fc8b2d6b (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Accès rapides
Gallilex
```

### walloon-road-works-decree-2009 p-3480c4aefa14aa77c481b5b2 (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 18.
Lorsque le demandeur de coordination visé à l'article 14, §1er, est le gestionnaire concerné par le chantier et qu'il ne reçoit que des réponses négatives ou ne reçoit pas de réponse dans le délai à la demande de coordination visée à l'article 14, §1er, ou lorsque le chantier de ce gestionnaire n'est pas soumis à coordination, il est dispensé de la demande d'autorisation d'exécution.
```

### walloon-road-works-decree-2009 p-2f004dccb03670c2ec929bfe (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 19.
DRW du 28 novembre 2013, art. 19
La Commission approuve, dans un règlement, la liste des chantiers et des types de chantiers qui, en raison notamment de l'urgence, d'une décision des autorités judiciaires qui n'est plus susceptible de recours, d'une mise en demeure de la Commission européenne lorsque la procédure d'autorisation rend impossible l'exécution des travaux dans le délai prescrit par le droit européen ou de leur importance limitée, sont dispensés de l'autorisation d'exécution de chantier. Ce règlement est approuvé par le Gouvernement et publié au Moniteur belge.
(modifié par décret du 28 novembre 2013)
Section 2
Introduction et instruction de la demande
```

### walloon-road-works-decree-2009 p-d4113d48b9b397997514ccfb (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 20.
DRW du 28 novembre 2013, art. 20
Le coordinateur-pilote envoie au gestionnaire compétent au plus tard dans les sept jours à dater de l'expiration des délais visés à l'article 16, §2 , le dossier commun de demande d'autorisation d'exécution de chantier visé à l'article 16.
Dans le cas de l'article 17, alinéa 1er, le demandeur de coordination ou le maître d'ouvrage envoie un dossier simplifié d'exécution de chantier au gestionnaire compétent.
DRW du 28 novembre 2013, art. 21
```

### walloon-road-works-decree-2009 p-0f1a38132ea4009f5c296a5a (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
§1er. Au plus tard septjours avant le début des travaux, le bénéficiaire de l'autorisation d'exécution de chantier en avertit, par envoi, le gestionnaire (...) .
DRW du 28 novembre 2013, art. 32, 2°
(...)
```

### walloon-road-works-decree-2009 p-f868a229804a9ede7290e89c (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
§2. Sauf force majeure, sont également tenues d'avertir le gestionnaire (...), avant le début des travaux, les personnes (...) visées à l'article 8 exécutant un chantier dispensé d'autorisation d'exécution de chantier.
Chapitre II
Obligations durant l'exécution du chantier
```

### walloon-road-works-decree-2009 p-2889c98dd6673639162f3ced (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 33.
Durant toute la durée du chantier, l'autorisation d'exécution de chantier doit se trouver en permanence à l'endroit où les travaux sont exécutés.
```

### walloon-road-works-decree-2009 p-40e96fd45bc9b0f656a38d99 (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 51.
Le présent décret n'est pas applicable aux notifications de voirie, aux déclarations préalables de travaux, aux demandes d'autorisation ou de permissions de voirie, introduites avant l'entrée en vigueur du présent décret en exécution de:
DRW du 22 juillet 2010, art. 128, 2°
1° (...- décret du 28 novembre 2013)
2° des articles 12 et 14 de la loi du 28 décembre 1967 relative aux coins d'eau non navigables;
3° l'article 1er, alinéas 4 et 5, de la loi du 17 janvier 1938 réglant l'usage par les autorités publiques, associations et communes et concessionnaires de services publics ou d'utilité publique, des domaines publics de l'État, des provinces et des communes, pour l'établissement et l'entretien de canalisations et notamment des canalisations d'eau et de gaz;
4° l'article 19 du décret du 12 avril 2001 relatif à l'organisation du marché régional de l'électricité;
5° l'article 19 du décret du 19 décembre 2002 relatif à l'organisation du marché régional du gaz.
Cet article entrera en vigueur le 1er décembre 2017 (voyez l'article 52, al. 3 ).
```

### walloon-road-works-decree-2009 p-141e0df94b7c6c6b0fa4d4c0 (cited by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Art. 52.
Les articles 1er, 8, 9, 26, 27, 28, 43 et 44 entrent en vigueur le 1er janvier 2017.
Les articles 10 et 11 du décret entrent en vigueur le 1er juin 2017.
Les articles 12 à 25, 29 à 42, 45 à 49, 2° et 50 à 51 entrent en vigueurle 1er avril 2018 (Décrets du 21 décembre 2016 et 30 novembre 2017)
Promulguons le présent décret, ordonnons qu'il soit publié au Moniteur belge .
Namur, le 30 avril 2009.
Le Ministre-Président,
R. DEMOTTE
Le Ministre du Logement, des Transports et du Développement territorial,
A. ANTOINE
Le Ministre du Budget, des Finances et de l'Équipement,
M. DAERDEN
Le Ministre des Affaires intérieures et de la Fonction publique,
Ph. COURARD
Le Ministre de l'Économie, de l'Emploi, du Commerce extérieur et du Patrimoine,
J.-C. MARCOURT
La Ministre de la Recherche, des Technologies nouvelles et des Relations extérieures,
Mme M.-D. SIMONET
Le Ministre de la Formation,
M. TARABELLA
```

### walloon-road-works-decree-2009 p-0620ab8c13c49fc2b51e1d28 (context by lk-66dc6d4e-4d98-4b7a-b664-e5788b94b358)

```text
Le Ministre de la Santé, de l'Action sociale et de l'Égalité des Chances,
D. DONFUT
Le Ministre de l'Agriculture, de la Ruralité, de l'Environnement et du Tourisme,
B. LUTGEN
Conseil d’Etat
M.B. du 18/06/2009, p. 42597
(Numac : 2009202577)
En vigueur du 01/01/2021 au ...
Du 01/01/2021 au ...
Du 09/07/2018 au 31/12/2020
Du 01/07/2018 au 08/07/2018
Du 08/12/2017 au 30/06/2018
Du 20/11/2017 au 07/12/2017
Du 01/01/2017 au 19/11/2017
Informations utiles
Ce décret a été modifié par:
- le décret-programme du 22 juillet 2010
- le décret du 16 juin 2011
- le décret du 18 juillet 2012
- le décret du 19 décembre 2012
```

### welfare-act-1996 p-0373747d51a8a9d409566d1d (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
----------
(1)<W 2014-02-28/21, art. 24, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-04-07/29, art. 16, 045; Inwerkingtreding : 01-06-2023>
(3)<W 2026-03-16/16, art. 3, 050; Inwerkingtreding : 01-09-2026>
```

### welfare-act-1996 p-805e51fe8380e290232af35e (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 32sexiesdecies.[1 De werkgever bezorgt uitsluitend aan de volgende personen een afschrift van het advies van de preventieadviseur bedoeld in artikel 32quinquiesdecies, tweede lid, 2°, c) :
1° de werknemer ten aanzien van wie de werkgever in toepassing van dit hoofdstuk overweegt maatregelen te nemen die de arbeidsvoorwaarden van de werknemer kunnen wijzigen;
2° de persoon die een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk heeft ingediend of de in dit verzoek vermelde aangeklaagde, in de hypothese dat zij overwegen een rechtsvordering in te stellen.
Indien de werkgever het noodzakelijk acht met het oog op de toepassing van de preventiemaatregelen, bezorgt hij aan de leden van de hiërarchische lijn van de verzoeker, de elementen van het advies die noodzakelijk zijn om deze doelstelling te bereiken.
De wetgeving betreffende de openbaarheid van bestuur is niet van toepassing :
1° op het in het eerste lid bedoelde afschrift van het advies van de preventieadviseur ten aanzien van de werkgever die een administratieve overheid is in de zin van deze wetgeving;
2° op de documenten van het individueel dossier van het verzoek die in het bezit zijn van de met het toezicht belaste ambtenaar.]1
----------
(1)<W 2014-02-28/21, art. 25, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-31b294cd6c055ab967ad5b9a (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 32septiesdecies.<ingevoegd bij W 2007-01-10/33, art. 14; Inwerkingtreding : 16-06-2007> [1 ...]1 In afwijking van artikel 10 van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens, [1 heeft de betrokken persoon]1 geen toegang tot de persoonsgegevens en de oorsprong van de gegevens die opgenomen zijn in de volgende documenten :
1°de notities die de preventieadviseur en de vertrouwenspersoon hebben gemaakt tijdens de gesprekken gevoerd [1 in het kader van een informele psychosociale interventie]1, onder voorbehoud van de toepassing van artikel 32quinquiesdecies, tweede lid, 1°
2° [1 het verzoek tot formele psychosociale interventie, onder voorbehoud van de toepassing van artikel 32quaterdecies, eerste lid, en artikel 32quinquiesdecies, tweede lid, 3°, b)]1;
3° de documenten die de verklaringen bevatten van de personen die, tijdens het onderzoek van [1 het verzoek tot formele psychosociale interventie]1, werden gehoord door de preventieadviseur, onder voorbehoud van de toepassing van artikel 32quaterdecies, tweede lid;
4° [1 het advies van de preventieadviseur, onder voorbehoud van de toepassing van artikel 32quinquiesdecies, tweede lid, 2°, c), d), e), en artikel 32sexiesdecies]1;
5° de bijzondere gegevens van persoonlijke aard vastgesteld door de [1 preventieadviseur bedoeld in artikel 32sexies, § 1]1 of de vertrouwenspersoon naar aanleiding van de stappen die zij hebben ondernomen en die uitsluitend aan hen zijn voorbehouden.
----------
(1)<W 2014-02-28/21, art. 26, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-1e77ab4128f3d83f938c894a (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 32quaterdecies.[1 De werknemer die een formele psychosociale interventie verzoekt, ontvangt een kopie van zijn verzoek.
In het kader van een formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk, ontvangen de aangeklaagde en de getuigen een kopie van hun verklaringen.]1
----------
(1)<W 2014-02-28/21, art. 23, 029; Inwerkingtreding : 01-09-2014>
```

### welfare-act-1996 p-a53f6a25e9b7ba56709db55a (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 32quinquiesdecies.[1 De preventieadviseur bedoeld in artikel 32sexies, § 1, en de vertrouwenspersonen zijn gehouden door het beroepsgeheim bedoeld in [3 artikel 352]3 van het Strafwetboek.
In afwijking van deze verplichting gelden de volgende bepalingen :
1° in het kader van een informele psychosociale interventie delen de preventieadviseur en de vertrouwenspersoon aan de personen die eraan deelnemen de informatie mee die naar hun mening pertinent is voor het goede verloop van deze interventie;
2° in het kader van het onderzoek van het verzoek van een werknemer tot formele psychosociale interventie :
a) deelt de preventieadviseur, van zodra het verzoek werd aanvaard, de identiteit van de verzoeker mee aan de werkgever, behalve in het kader van de informatie bedoeld in artikel 32/2, § 3, tweede lid;
b) informeert de preventieadviseur, met toepassing van artikel 32/2, § 3, tweede lid, schriftelijk de werkgever over de risico's met een collectief karakter die voortvloeien uit het verzoek en, in voorkomend geval verstrekt hij in toepassing van artikel 32/2, § 3, vijfde lid, schriftelijk aan de werkgever de voorstellen voor individuele maatregelen;
c) overhandigt de preventieadviseur een schriftelijk advies dat handelt over de resultaten van het onpartijdig onderzoek van het verzoek en waarvan de inhoud wordt vastgesteld door de Koning, aan de werkgever en aan de vertrouwenspersoon wanneer hij op informele wijze in dezelfde situatie is tussengekomen;
d) verstrekt de preventieadviseur schriftelijk aan de verzoeker en aan de andere rechtstreeks betrokken persoon de voorstellen van preventiemaatregelen die betrekking hebben op de specifieke arbeidssituatie en die vervat zijn in het advies bedoeld in punt c) evenals hun verantwoording, waarbij deze laatste moet toelaten de situatie gemakkelijker te begrijpen en de afloop van de procedure gemakkelijker te aanvaarden;
e) verstrekt de preventieadviseur die deel uitmaakt van een externe dienst voor preventie en bescherming op het werk, op schriftelijke wijze, aan de preventieadviseur van de interne dienst voor preventie en bescherming op het werk, de voorstellen van preventiemaatregelen die betrekking hebben op de specifieke arbeidssituatie, de voorstellen die tot doel hebben elke herhaling van de feiten in andere arbeidssituaties te voorkomen die vervat zijn in het advies bedoeld in punt c) evenals hun verantwoording, waarbij deze laatste hem moet toelaten zijn coördinatieopdrachten uit te voeren;
3° onverminderd de bepaling van 2° verstrekt de preventieadviseur in het kader van het onderzoek van het verzoek van een werknemer tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk, de volgende inlichtingen :
a) hij deelt aan de werkgever de identiteit mee van de getuigen bedoeld in artikel [2 32terdecies/1, eerste lid, 2°, voor zover zij hebben ingestemd met deze mededeling]2;
b) hij deelt aan de aangeklaagde de feiten mee die hem ten laste worden gelegd;
c) hij deelt aan de werkgever voorstellen voor bewarende maatregelen mee vóór de overhandiging van het advies bedoeld in 2°, c, indien de ernst van de feiten het vereist;
d) hij verstrekt aan ieder die een belang kan aantonen een kopie van het document waarbij de werkgever op de hoogte wordt gebracht van het feit dat een verzoek tot formele psychosociale interventie voor feiten van geweld, pesterijen of ongewenst seksueel gedrag op het werk werd ingediend evenals een kopie van het verzoek tot interventie van de met het toezicht belaste ambtenaar bedoeld in artikel 32septies;
e) hij deelt aan het Centrum voor gelijkheid van kansen en voor racismebestrijding en aan het Instituut voor de gelijkheid van vrouwen en mannen het advies mee bedoeld in 2°, c), evenwel zonder dat het Centrum en het Instituut het advies mogen overmaken aan de werknemer, wanneer deze instellingen hierom schriftelijk verzoeken en voor zover de werknemer over dit verzoek schriftelijk zijn akkoord heeft gegeven;
[2 f) hij informeert de werkgever over het feit dat het verzoek melding maakt van feiten van geweld of pesterijen op het werk die al dan niet verband houden met een discriminatiegrond zoals bedoeld in artikel 32ter, tweede lid, of van feiten van ongewenst seksueel gedrag op het werk;]2
4° de preventieadviseur houdt het individueel dossier van het verzoek, met inbegrip van de documenten die de verklaringen bevatten van de personen die in het kader van een formele psychosociale interventie werden gehoord door de preventieadviseur, ter beschikking van de met het toezicht belaste ambtenaar;
5° de preventieadviseur houdt het individueel dossier van het verzoek, met inbegrip van de documenten die de verklaringen bevatten van de personen die in het kader van een formele psychosociale interventie werden gehoord door de preventieadviseur, ter beschikking van het openbaar ministerie, voor zover deze personen in hun verklaring schriftelijk hebben toegestemd met deze overdracht;
6° de preventieadviseur en de vertrouwenspersoon kunnen met de preventieadviseur-arbeidsgeneesheer de informatie uitwisselen die naar hun mening noodzakelijk is opdat geschikte maatregelen zouden kunnen genomen worden ten aanzien van de werknemer die meent schade ten gevolge van psychosociale risico's op het werk te ondervinden, op voorwaarde dat de werknemer schriftelijk heeft toegestemd met deze uitwisseling;
7° de preventieadviseur en de vertrouwenspersoon wisselen met elkaar de informatie uit die nodig is voor het vervullen van hun opdrachten.]1
```

### welfare-act-1996 p-17e023384f688c0bcde3f409 (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 32octiesdecies.<ingevoegd bij W 2007-01-10/33, art. 15; Inwerkingtreding : 16-06-2007> De griffier van de arbeidsrechtbank en deze van het arbeidshof, stellen de door de Koning aangeduide dienst [2 ...]2 in kennis van de beslissingen die werden genomen krachtens artikel 578, 11° van het Gerechtelijk wetboek.
De griffiers van de correctionele rechtbank en deze van het hof van beroep stellen de door de Koning aangeduide dienst [2 ...]2 in kennis van de beslissingen betreffende misdrijven [1 die voortvloeien uit de toepassing van dit hoofdstuk]1.
De griffier van de Raad van State, [2 afdeling bestuursrechtspraak]2, stelt de door de Koning aangeduide dienst [2 ...]2 in kennis van de arresten die betrekking hebben op zaken waarin middelen worden ingeroepen betreffende de toepassing van dit hoofdstuk.
----------
(1)<W 2014-02-28/21, art. 27, 029; Inwerkingtreding : 01-09-2014>
(2)<W 2023-04-07/29, art. 17, 045; Inwerkingtreding : 01-06-2023>
```

### social-criminal-law-amendment-act-2026-03-16 p-c5d5cfd0758a573963a998bf (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 2. In artikel 1 van de wet van 5 maart 1952 betreffende de opdecimes op de strafrechtelijke geldboeten, laatstelijk gewijzigd door de wet van 19 december 2025, worden de volgende wijzigingen aangebracht:
1° in het eerste lid, worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
2° in het tweede lid, worden de woorden "wet of van de bijzondere" vervangen door de woorden "wetten en" en worden de woorden "negentig decimes" vervangen door de woorden "2,5 opdecimes";
3° tussen het tweede en het derde lid wordt er een lid ingevoegd, luidende:
"Voor de bijzondere wetten en reglementen die geen strafniveau bepalen, is artikel 78, § 1, tweede lid, van het Strafwetboek van 29 februari 2024 van toepassing.".
HOOFDSTUK 3. - Wijziging van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk
```

### social-criminal-law-amendment-act-2026-03-16 p-2af3c7ea6c46fcd72dd5ed20 (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 3. In artikel 32quinquiesdecies, eerste lid, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, ingevoegd bij de wet van 10 januari 2007 en vervangen bij de wet van 28 februari 2014 worden de woorden "artikel 458" vervangen door de woorden "artikel 352".
HOOFDSTUK 4. - Wijziging van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap
```

### social-criminal-law-amendment-act-2026-03-16 p-724887f8365fba921e77e149 (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 4. Artikel 13 van de wet van 10 augustus 2005 houdende begeleidende maatregelen met betrekking tot de instelling van een bijzondere onderhandelingsgroep, een vertegenwoordigingsorgaan en procedures betreffende de rol van de werknemers in de Europese Vennootschap, wordt opgeheven.
HOOFDSTUK 5. - Wijziging van de wet van 2 juni 2010 houdende bepalingen van het sociaal strafrecht
```

### privacy-act-2018 p-f1b99d6ba2c4c445b99f74fa (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 279. In artikel 111 van dezelfde wet wordt het tweede lid vervangen als volgt :
"Een toetreding tot een bij een beraadslaging van een sectoraal comité verleende algemene machtiging blijft mogelijk mits diegene die om toetreding verzoekt een geschreven en ondertekende verbintenisverklaring bezorgt aan hetzij het Sectoraal comité van het Rijksregister hetzij het Sectoraal comité van de Sociale Zekerheid en van de Gezondheid of, eens de wet een einde heeft gesteld aan deze comités, aan het orgaan dat door de wetgever wordt opgericht om beraadslagingen te verlenen met betrekking tot de uitwisseling van persoonsgegevens of het gebruik van het Rijksregisternummer, waarin hij bevestigt zich aan te sluiten bij de voorwaarden van de desbetreffende beraadslaging en dit onverminderd de controlebevoegdheden die de Gegevensbeschermingsautoriteit kan uitoefenen. De toetredingen tot de algemene machtigingen worden bekend gemaakt op de website van het orgaan dat belast is met de ontvangst ervan.".
HOOFDSTUK II. - Opheffingsbepalingen
```

### privacy-act-2018 p-8415742218e520eda236434b (cited by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Art. 280. De wet van 8 december 1992 tot bescherming van de persoonlijke levensfeer ten opzichte van de verwerking van persoonsgegevens wordt opgeheven.
Het koninklijk besluit van 13 februari 2001 ter uitvoering van de wet van 8 december 1992 tot bescherming van de persoonlijke levenssfeer ten opzichte van de verwerking van persoonsgegevens wordt opgeheven.
Het koninklijk besluit van 17 december 2003 tot vaststelling van de nadere regels met betrekking tot de samenstelling en de werking van bepaalde sectorale comités opgericht binnen de Commissie voor de bescherming van de persoonlijke levenssfeer wordt opgeheven.
```

### privacy-act-2018 p-4e45a3f582a2fc1f704de13e (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
Artikel 15, § 3, van de wet van 25 december 2016 betreffende de verwerking van passagiersgegevens wordt opgeheven.
HOOFDSTUK III. - Inwerkingtreding en overgangsbepalingen
```

### welfare-act-1996 p-bf0c3515befbaf1c2ba7af1f (context by lk-55446441-3bc1-49aa-aea7-039f6601394a)

```text
(1)<Ingevoegd bij W 2023-04-07/29, art. 15, 045; Inwerkingtreding : 01-06-2023>
Afdeling 3. [1 - Mededeling van informatie en toegang tot documenten.]1
----------
(1)<W 2014-02-28/21, art. 22, 029; Inwerkingtreding : 01-09-2014>
```

### wellbeing-at-work-code-2017 p-89a6f2e29451c2c11b6f3da7 (context by lk-971c4df6-bfdf-4c59-9668-278ecccdac19, lk-edccc03d-2247-4248-8e78-1b49940ef209)

```text
Art. I.4-71/3. [1 � 1. Dit artikel is van toepassing op alle communicatie tussen de actoren bedoeld in dit hoofdstuk.
� 2. Onverminderd artikel I.4-22, mag de preventieadviseur-arbeidsarts telkens hij het nuttig acht, en met de toestemming van de werknemer, met de behandelend arts en de adviserend arts overleggen over de gezondheidstoestand van de werknemer en hierover gegevens met hen delen, met het oog op faciliteren van de werkhervatting van de arbeidsongeschikte werknemer. De toestemming van de werknemer wordt schriftelijk en per betrokken actor gegeven.
Daartoe maakt de preventieadviseur-arbeidsarts gebruik van het TRIO-platform overeenkomstig de wet van 31 januari 2025 houdende de oprichting en organisatie van het TRIO-platform.
� 3. De preventieadviseur-arbeidsarts gebruikt het TRIO-platform bedoeld in � 2, tweede lid, eveneens om de adviserend arts te informeren over het verloop van de procedures bepaald in dit hoofdstuk.
� 4. De preventieadviseur-arbeidsarts mag met het oog op het faciliteren van de werkhervatting eveneens overleggen met andere actoren bedoeld in dit hoofdstuk, inzonderheid andere preventieadviseurs, de Terug Naar Werk Co&#1110;rdinator, de (dis)ability-casemanager, de begeleiders van de diensten en instellingen van de Gewesten en Gemeenschappen die deelnemen aan de socioprofessionele re-integratie, mits toestemming van de werknemer, die schriftelijk en per betrokken actor wordt gegeven.
� 5. Op de website van de FOD Werkgelegenheid kunnen modellen ter beschikking worden gesteld om de toestemming bedoeld in dit artikel te vragen.]1
----------
(1)<Ingevoegd bij KB 2025-12-17/05, art. 7, 032; Inwerkingtreding : 01-01-2026>
Afdeling 1/2. [1 Het bezoek voorafgaand aan de werkhervatting]1
----------
(1)<Ingevoegd bij KB 2025-12-17/05, art. 8, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-4e08f68b67891d524f4948c9 (cited by lk-971c4df6-bfdf-4c59-9668-278ecccdac19)

```text
Art. I.4-71/4. [1 � 1. Met het oog op het faciliteren van de werkhervatting in geval van arbeidsongeschiktheid, informeert de werkgever alle werknemers regelmatig over de mogelijkheid om een bezoek voorafgaand aan de werkhervatting te vragen in geval van arbeidsongeschiktheid, en over hun rechten in dat verband.
� 2. De arbeidsongeschikte werknemer kan het bezoek voorafgaand aan de werkhervatting rechtstreeks vragen bij de preventieadviseur-arbeidsarts. Vanaf het ogenblik dat de preventieadviseur-arbeidsarts deze aanvraag ontvangt, informeert hij de werkgever, tenzij de werknemer hiervoor geen toestemming geeft.
� 3. De werkgever kan de preventieadviseur-arbeidsarts verzoeken om een arbeidsongeschikte werknemer uit te nodigen voor een bezoek voorafgaand aan de werkhervatting. Vanaf het ogenblik dat de preventieadviseur-arbeidsarts deze aanvraag ontvangt, informeert hij de werknemer.
De werknemer is niet verplicht om in te gaan op deze uitnodiging van de preventieadviseur-arbeidsarts. De preventieadviseur-arbeidsarts informeert de werkgever indien de werknemer niet ingaat op zijn uitnodiging.
� 4. De preventieadviseur-arbeidsarts nodigt de werknemer zo snel mogelijk uit voor het bezoek voorafgaand aan de werkhervatting, zodat hij op basis van de gezondheidstoestand van de werknemer en de resultaten van het onderzoek en overleg bedoeld in � 5, indien nodig maatregelen inzake aangepast of ander werk en/of een aanpassing van de werkpost kan voorstellen aan de werkgever met het oog op het faciliteren van de werkhervatting van de arbeidsongeschikte werknemer.
� 5. Indien nodig onderzoekt de preventieadviseur-arbeidsarts zo snel mogelijk de werkpost van de werknemer met het oog op het nagaan van de mogelijkheden tot aanpassing van deze werkpost. Als de gezondheidsproblematiek verband houdt met de psychosociale risico's van het werk of met musculoskeletale risico's op het werk, kan de preventieadviseur-arbeidsarts zich laten bijstaan door een preventieadviseur met deze specifieke deskundigheid.
Mits toestemming van de werknemer kan de preventieadviseur-arbeidsarts ook overleg plegen met andere personen die kunnen bijdragen tot het slagen van de re-integratie, inzonderheid de behandelend arts, de adviserend arts, de Terug Naar Werk Co&#1110;rdinator en/of de begeleider van de diensten en instellingen van de Gewesten en Gemeenschappen die deelnemen aan de socioprofessionele re-integratie.
� 6. De preventieadviseur-arbeidsarts formuleert, in voorkomend geval, zijn voorstellen betreffende het aangepast of ander werk en/of de aanpassingen van de werkpost op het formulier voor de gezondheidsbeoordeling.
� 7. De werkgever neemt de verplaatsingskosten van de werknemer voor het bezoek voorafgaand aan de werkhervatting voor zijn rekening.]1
----------
(1)<Ingevoegd bij KB 2025-12-17/05, art. 8, 032; Inwerkingtreding : 01-01-2026>
Afdeling 2. [1 - Het re-integratietraject van de werknemer die het overeengekomen werk tijdelijk of definitief niet kan uitoefenen]1
----------
(1)<Ingevoegd bij KB 2022-09-11/03, art. 7, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-5489b82b46e1c1f2f1b16c14 (context by lk-971c4df6-bfdf-4c59-9668-278ecccdac19)

```text
Art. I.4-72.Het re-integratietraject bedoeld in dit hoofdstuk beoogt de re-integratie te bevorderen van de werknemer die het overeengekomen werk niet kan uitoefenen, door deze werknemer :
- ofwel tijdelijk een aangepast of een ander werk te geven in afwachting van het opnieuw uitoefenen van zijn overeengekomen werk,
- ofwel definitief een aangepast of een ander werk te geven indien de werknemer definitief ongeschikt is voor het uitoefenen van zijn overeengekomen werk.
[1 In geval van een arbeidsongeval of beroepsziekte, kan het re-integratietraject bedoeld in deze afdeling ten vroegste worden opgestart voor de werknemer die het overeengekomen werk niet kan uitoefenen, op het moment waarop de tijdelijke arbeidsongeschiktheid die voortvloeit uit dit arbeidsongeval of deze beroepsziekte een einde heeft genomen in overeenstemming met de arbeidsongevallen- en beroepsziektewetgeving.]1
Het Comit� neemt deel aan het ontwikkelen van een globale omkadering van het re-integratiebeleid dat in de onderneming wordt gevoerd, overeenkomstig artikel I.4-79.
----------
(1)<KB 2022-09-11/03, art. 8, 020; Inwerkingtreding : 01-10-2022>
```

### wellbeing-at-work-code-2017 p-5edc8734f9585ff1761b990a (context by lk-edccc03d-2247-4248-8e78-1b49940ef209)

```text
Art. I.4-71/1.[1 Zonder afbreuk te doen aan artikel I.4-22, en in opvolging van artikel I.4-4, � 3 [2 en van de beschikbare informatie over de arbeidsongeschiktheid van de werknemer]2, informeert de preventieadviseur-arbeidsarts, of zijn verpleegkundig personeel, de arbeidsongeschikte werknemer zo snel mogelijk over de mogelijkheden bij werkhervatting, met inbegrip van de mogelijkheid om [2 een gesprek te hebben met de preventieadviseur-arbeidsarts of zijn verpleegkundig personeel,]2 een bezoek voorafgaand aan de werkhervatting te vragen of een re-integratietraject op te starten, met het oog op het faciliteren van werkhervatting via aanpassingen aan de werkpost en/of via aangepast of ander werk.]1
----------
(1)<Ingevoegd bij KB 2022-09-11/03, art. 6, 020; Inwerkingtreding : 01-10-2022>
(2)<KB 2025-12-17/05, art. 5, 032; Inwerkingtreding : 01-01-2026>
```

### wellbeing-at-work-code-2017 p-efe439f7872719886b21c283 (cited by lk-edccc03d-2247-4248-8e78-1b49940ef209)

```text
Art. I.4-71/2. [1 � 1. De werkgever neemt in het arbeidsreglement een procedure op voor het onderhouden van contact met arbeidsongeschikte werknemers, waarin ten minste het volgende is vastgelegd:
1� door wie de arbeidsongeschikte werknemer gecontacteerd zal worden;
2� de frequentie van het contact.
� 2. Deze procedure maakt deel uit van een actief afwezigheidsbeleid dat tot doel heeft de terugkeer naar het werk in geval van arbeidsongeschiktheid te faciliteren en voor te bereiden. Deze procedure beoogt in geen geval na te gaan of de afwezigheid van de werknemers om gezondheidsredenen gegrond is.]1
----------
(1)<Ingevoegd bij KB 2025-12-17/05, art. 6, 032; Inwerkingtreding : 01-01-2026>
Afdeling 1/1. [1 Communicatie tussen actoren]1
----------
(1)<Ingevoegd bij KB 2025-12-17/05, art. 7, 032; Inwerkingtreding : 01-01-2026>
```

