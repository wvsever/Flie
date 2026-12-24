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
  "seconds": 13.9,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.9,
  "detail": "run by the remote factory executor at e035a736678c5d84c8fbc3e84b31fbf2b566c59e"
 }
]
```

## lk-d68e318d-61a7-478f-8970-40b77e9f23e9

- inputSha256: `a74070919381edbca1bf84bd8c1f516985fdc7fca9d3728aac317a89c7826f2e`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-aa72138201df27a64d741adc (context), flemish-energy-decree-2009/p-ef313a77c9eba4eba35507b0 (cited), flemish-energy-decree-2009/p-05bd152b59ac465bac020be7 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d68e318d-61a7-478f-8970-40b77e9f23e9","kind":"financial","title":"Network liability aggregate compensation cap","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ef313a77c9eba4eba35507b0","versionId":"1540833","versionStart":"2026-03-21","quote":"De gezamenlijke toepassing van verschillende aansprakelijkheidsgronden kan nooit leiden tot een hogere vergoeding dan de integrale herstelling van de geleden schade. De vergoeding is beperkt tot 2.000.000 euro per incident, voor het geheel van de schadegevallen. Als het totale bedrag van de schadevergoedingen dat maximumbedrag overschrijdt, is de schadevergoeding die verschuldigd is aan elke netgebruiker naar evenredigheid beperkt. Dit maximumbedrag geldt niet voor schade aan personen."}],"actor":{"text":"Network users claiming compensation under the referenced liability provisions","evidenceIds":["e1"]},"action":{"text":"Limit aggregate compensation to full restoration of damage and allocate the incident cap proportionally when exceeded.","evidenceIds":["e1"]},"exceptions":[{"text":"The incident cap does not apply to personal injury.","evidenceIds":["e1"]}],"quantities":[{"text":"EUR 2,000,000 per incident across all damage claims.","evidenceIds":["e1"]}],"limitations":["Article 4.1.11/2: verify referenced subsections and contractual derogations; not a universal damages cap.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-df4bb09e-bd32-46f8-8c31-265923abc3db

- inputSha256: `5c84fa232ddc10bdc1776584b28cda9fe1cbb30f0a067a7f728c51b1ca7531e4`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-b0446014140a71b8450e00f3 (context), flemish-energy-decree-2009/p-b711e41ae1517a940d4c4f17 (cited), flemish-energy-decree-2009/p-ae682ffec70ff4ff862bf4ff (context)

```json
{"schemaVersion":"1.1.0","id":"lk-df4bb09e-bd32-46f8-8c31-265923abc3db","kind":"obligation","title":"EPB requirements extend to the entire works","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-b711e41ae1517a940d4c4f17","versionId":"1312295","versionStart":"2017-03-30","quote":"Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn."}],"actor":{"text":"Works, acts and modifications to a building subject to EPB requirements.","evidenceIds":["e1"]},"action":{"text":"Treat the full works as within the scope of applicable EPB requirements, including individual works not requiring a permit.","evidenceIds":["e1"]},"conditions":[{"text":"EPB requirements already apply to the building.","evidenceIds":["e1"]}],"limitations":["Article 11.1.1 §1; verify applicable EPB requirements and exemptions for each project.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e272709e-41bc-41cc-92d5-a7d4b8ff6a8e

- inputSha256: `eaa59c2346db2ae641c0ef21b46df86a67898913b7a26f4732b120194b7a26e9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-70668accfc93f68ba212726a (context), flemish-energy-decree-2009/p-5a93c19e2a925878ee5db97d (cited), flemish-energy-decree-2009/p-a6b9417b13c6cae4db403344 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e272709e-41bc-41cc-92d5-a7d4b8ff6a8e","kind":"deadline","title":"Appeal against refusal of electricity network connection","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5a93c19e2a925878ee5db97d","versionId":"1538214","versionStart":"2026-02-01","quote":"In geval van een weigering van de aansluitingsaanvraag delen de elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit hun gemotiveerde weigeringsbeslissing, vermeld in het eerste lid, onmiddellijk en integraal mee aan de netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of de aanvrager van de aansluiting op het net, met daarbij een uitdrukkelijke verwijzing naar de Vlaamse Nutsregulator als beroepsinstantie bij een geweigerde aansluiting."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5a93c19e2a925878ee5db97d","versionId":"1538214","versionStart":"2026-02-01","quote":"De netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of de aanvrager van de aansluiting op het net, dienen een beroep in bij de Vlaamse Nutsregulator binnen twee maanden na de kennisgeving van de weigering."}],"actor":{"text":"Network user, local electricity transmission network user or connection applicant.","evidenceIds":["e1","e2"]},"action":{"text":"Lodge an appeal with the Flemish Utilities Regulator against the notified refusal if contesting it.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Refusal of connection request in the circumstances of article 4.1.17/15.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Within two months following notification of the refusal.","evidenceIds":["e1","e2"]}],"limitations":["Article 4.1.17/15; preceding paragraphs concern congestion and flexible connection offers; verify current technical regulations and appeal procedure.","Archived source wording only. Verify authentic publication, later amendments, effective dates, related provisions and actual applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524

- inputSha256: `f72b08c8ea8e855b241864b479083a76a66b2569c30cae573bac1846ac8b58bc`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-151e38afd70b887a2ec0ad18 (context), flemish-energy-decree-2009/p-25ab17a2d359ba8d5e4db6b8 (cited), flemish-energy-decree-2009/p-6d4d4f834712c3396b00b5e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524","kind":"financial","title":"Flemish network reconnection deadline fine","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-25ab17a2d359ba8d5e4db6b8","versionId":"1540869","versionStart":"2026-03-21","quote":"De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is."}],"actor":{"text":"Network operator or heat/cold network operator.","evidenceIds":["e1"]},"action":{"text":"Article 13.3.4 imposes EUR 1,000 per day exceeding specified reconnection, thermal supply or budget-meter current limiter restoration deadlines in articles 6.1.2(3) or 6.2.2(3), unless the operator proves the delay was not attributable to it.","evidenceIds":["e1"]},"limitations":["P1-011 package rq-488c35400f00d975c1a4601850509aad. Archived Codex version identifiers preserved; verify authentic current text and commencement, including 1 September 2026 for article 11.2/2.1.","The underlying deadlines are in referenced provisions, not this article. Operator-specific; no penalty inferred for ordinary contractors.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f

- inputSha256: `f46036b7864a5fc0511bd7b058ef92d7767e2100738a0219443c5cb99aa6b21c`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-dc0111287a8ad2bdcb606fa2 (context), flemish-energy-decree-2009/p-ac7b6205303a0c239b869569 (cited), flemish-energy-decree-2009/p-825cb6ff052f0bb67672f56b (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f","kind":"financial","title":"Fee for legacy green certificate extension applications","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ac7b6205303a0c239b869569","versionId":"1490020","versionStart":"2023-12-17","quote":"§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 euro."}],"actor":{"text":"Applicant for article 7.1.1 §1 extension","evidenceIds":["e1"]},"action":{"text":"Pay fee to Energy Fund before submitting application.","evidenceIds":["e1"]},"timing":[{"text":"Before submission.","evidenceIds":["e1"]}],"quantities":[{"text":"EUR 4,000.","evidenceIds":["e1"]}],"limitations":["Article 7.1.1.. Verify operative version, precise referenced conditions, implementing rules and project-specific classification. Historical dates, rates and support periods do not establish current eligibility. Where a schedule is cited, use exact source rows, not this summary.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f1993458-f6e7-4a14-9f63-a95dbebde12d

- inputSha256: `72a985f9a5d91bf705b88c4eab0347177aee94c526dd031f9c65dc7ec40223bd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-bb745408580e498276a93947 (context), flemish-energy-decree-2009/p-5af851b30e6a433aad9e3ebd (cited), flemish-energy-decree-2009/p-df1add3a1a9b777cbb0dce5d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1993458-f6e7-4a14-9f63-a95dbebde12d","kind":"deadline","title":"Flemish energy fine remission, reduction and payment deferral requests","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-5af851b30e6a433aad9e3ebd","versionId":"1540874","versionStart":"2026-03-21","quote":"Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd."}],"actor":{"text":"Recipient of an administrative fine listed in article 13.4.4(2).","evidenceIds":["e1"]},"action":{"text":"A reasoned request by registered mail suspends the contested decision and must be directed to designated officials within 15 days from posting of the notification under paragraph 1. Officials communicate their decision within 30 days from posting of the request, with one reasoned extension of 30 days. Failure to send a decision within the prescribed period means the request is deemed granted.","evidenceIds":["e1","e2","e3","e4"]},"limitations":["P1-011 package rq-fa5b756d52c7318f0a36359912d42929. Archived Codex versions beginning 21 March 2026; verify authentic current text and commencement.","Only the listed sanctions; verify notification, posting evidence, service, and computation of periods. Not a general appeal period.","Independent review required. No executable rule; empty collections do not imply absence."]}
```

## lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e

- inputSha256: `b148eeb43bc4a3a42238077b7fc2f12ef784365a31f7c5c21d5436d22a1b1966`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-5eecf350562805ad30a86e1b (context), flemish-energy-decree-2009/p-a9a31b0952c59888273f8658 (cited), flemish-energy-decree-2009/p-872740d7eda3b54a70223c28 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e","kind":"financial","title":"Criminal penalties for investigation obstruction and unlicensed supply","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-a9a31b0952c59888273f8658","versionId":"1507411","versionStart":"2025-01-01","quote":"2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;"}],"actor":{"text":"Persons committing specified offences","evidenceIds":["e1","e2","e3"]},"action":{"text":"Subject to stated criminal penalties for obstructing statutory regulator or Government investigations, refusing legally required information, knowingly providing incorrect or incomplete information, or supplying electricity or gas to specified connected customers without supply licence.","evidenceIds":["e1","e2","e3"]},"quantities":[{"text":"Archived statutory fine EUR 1 to 500 and/or imprisonment one month to one year.","evidenceIds":["e1","e2","e3"]}],"limitations":["Article 13.2.1. assigned blocks 1–3. Verify cross-referenced provisions, actual implementing rules, operative version and actor classification. Historical dates and monetary amounts are not verified current entitlements or sanctions. Delegated authority is not automatic permission.","Archived wording only; independent legal review required. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e

- inputSha256: `19892a4c5c4c17b6a78086b4e3cd4288210e2f3b342ebbf5ba89aab6e28c82bd`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e","kind":"obligation","title":"Transfer of EPB declaration responsibility before provisional acceptance","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen."}],"actor":{"text":"New owner or new permit holder, and original declarant for data handover","evidenceIds":["e1","e2","e3","e4","e5"]},"action":{"text":"Transfer declaration responsibility to the new owner or permit holder only when all four conditions are met.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"Building to be built or under construction is sold or permit transferred before declaration submission.","evidenceIds":["e1","e2","e3","e4","e5"]},{"text":"Building not yet provisionally accepted at transfer; authentic deed names transfer and recipient; signed interim report lists measures and responsibilities; original declarant supplies necessary works data.","evidenceIds":["e1","e2","e3","e4","e5"]}],"limitations":["Article 11.1.9 §1; §2 special promoter-builder regime remains distinct. Verify form of interim report and current wording.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## lk-f8309631-9650-4389-a7f3-c58ea029d981

- inputSha256: `fc6bd8bc4ea5726c24f1e42fe71d2d923a45d7e059e483742c3e11eb9132f056`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-06e98f08af011158dcbcd225 (context), flemish-energy-decree-2009/p-676f6c7ad2801aa2cc389340 (cited), flemish-energy-decree-2009/p-73c4159b553688da0b29791b (cited), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8309631-9650-4389-a7f3-c58ea029d981","kind":"prohibition","title":"Flemish Energy Decree private distribution network prohibition and exceptions","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-676f6c7ad2801aa2cc389340","versionId":"1540846","versionStart":"2026-03-21","quote":"De aanleg en het beheer van een privédistributienet is principieel verboden."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"laadpunten voor voertuigen."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is."}],"actor":{"text":"Operator proposing to construct or operate a private electricity or gas distribution network.","evidenceIds":["e1"]},"action":{"text":"Article 4.7.1 prohibits private distribution network construction and operation in principle; exceptions cover networks where distribution is inherent and subordinate to the operator's total services, and vehicle charging points.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"If a permitted private distribution network crosses a public road, waterway, railway or other public domain, obtain distribution-network-operator consent. Where the public domain or a municipal road is crossed by its construction, follow the procedures and conditions of arts. 4.1.27 and 4.1.28 only after obtaining that consent.","evidenceIds":["e4","e5"]}],"exceptions":[{"text":"Article 4.7.1 §2 permits construction and operation of private distribution networks where distribution is inherent and subordinate to the operator's total services to the downstream customer, and vehicle charging points. The permitted categories do not waive crossing conditions.","evidenceIds":["e2","e3","e4"]}],"limitations":["P1-011 package rq-f2ece3b5471b70290ab4e27ed2907510; archived Codex versions beginning 21 March 2026, as indexed. Verify authentic, current version and special implementing provisions.","Do not equate every shared temporary construction-site supply with a permitted private distribution network. Establish network classification and check current implementing requirements.","Independent review required. No executable rule; empty collections do not imply absence.","Scope: a construction or electrical-installation company only where it actually undertakes construction or operation of a legally classified private distribution network. A temporary site connection, direct line, closed distribution network or ordinary customer installation is not classified by this proposition. The crossing consent record lk-b2e1f7af-e92b-4290-9cac-ddca7e07993f remains rejected as a standalone construction-relevance claim; this amendment states the prerequisite of the permitted-network exception, not an independent authorization procedure. Check network classification, related articles 4.7.2–4.7.3 and the full applicable crossing procedures before relying on the exception. No general contractor duty inferred."]}
```

## lk-fc7b7505-bd2a-4539-b954-e315c56f8080

- inputSha256: `d3d6feb6389471c614fb7b7ad39efa7fa715b8b2d6978e1c5b29e541ac251623`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-93e90cd75056dca2b08e8a73 (context), flemish-energy-decree-2009/p-586df201b46a69e8f3877521 (cited), flemish-energy-decree-2009/p-82238a1f5889e16df86db364 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-fc7b7505-bd2a-4539-b954-e315c56f8080","kind":"obligation","title":"Reference-project support agreement with first user","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-586df201b46a69e8f3877521","versionId":"1135936","versionStart":"2011-01-01","quote":"§ 2. Een onderneming, als vermeld in § 1, sluit met de eerste gebruiker een overeenkomst waarin het deel van de tegemoetkoming dat gegeven wordt om de investerings- en installatiekosten te dekken, wordt overgedragen aan de eerste gebruiker en waarin de gebruiker de onderneming toestaat om de resultaten van het project te gebruiken bij commercialisering."}],"actor":{"text":"Enterprise described in article 8.3.2 §1","evidenceIds":["e1"]},"action":{"text":"Conclude an agreement with the first user that transfers the portion of support covering investment and installation costs to the first user and permits the enterprise to use project results for commercialisation.","evidenceIds":["e1"]},"conditions":[{"text":"Reference project supported under §1; enterprise is within the statutory class.","evidenceIds":["e1"]}],"limitations":["Article 8.3.2 §2. Verify §1 and implementing programme; not an unconditional subsidy entitlement.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-aa72138201df27a64d741adc (context by lk-d68e318d-61a7-478f-8970-40b77e9f23e9)

```text
§ 4. De distributienetbeheerder wordt in de rechten van de netgebruiker gesteld ten opzichte van degene die het ontstaan of het aanhouden van de onderbreking veroorzaakte, voor de door hem betaalde vergoeding met toepassing van dit artikel.
De Vlaamse Regering bepaalt, na advies van de Vlaamse Nutsregulator, de voorwaarden en de procedure tot indiening van de aanvraag van de vergoeding.
```

### flemish-energy-decree-2009 p-ef313a77c9eba4eba35507b0 (cited by lk-d68e318d-61a7-478f-8970-40b77e9f23e9)

```text
De bepalingen van onderafdeling III tot en met V, VII en VIII gelden behoudens andersluidende contractuele bepalingen.
De bepalingen van onderafdeling III tot en met V, VII en VIII sluiten de toepassing van andere wettelijke bepalingen niet uit. De gezamenlijke toepassing van verschillende aansprakelijkheidsgronden kan nooit leiden tot een hogere vergoeding dan de integrale herstelling van de geleden schade. De vergoeding is beperkt tot 2.000.000 euro per incident, voor het geheel van de schadegevallen. Als het totale bedrag van de schadevergoedingen dat maximumbedrag overschrijdt, is de schadevergoeding die verschuldigd is aan elke netgebruiker naar evenredigheid beperkt. Dit maximumbedrag geldt niet voor schade aan personen.
De bedragen, vermeld in artikel 4.1.11/3 tot en met 4.1.11/5, worden vanaf 1 januari 2015 jaarlijks van rechtswege geïndexeerd door vermenigvuldiging met het gezondheidsindexcijfer voor de maand juni van het jaar n-1 en die te delen door het gezondheidsindexcijfer voor de maand juni 2013.
De bedragen, vermeld in artikel 4.1.11/7 tot en met 4.1.11/7/1, worden vanaf 1 januari 2027 jaarlijks van rechtswege geïndexeerd door de vermenigvuldiging van die bedragen met het gezondheidsindexcijfer van de maand december van het jaar n-1, gedeeld door het gezondheidsindexcijfer van de maand december 2025.
Onder gezondheidsindexcijfers als vermeld in het derde en vierde lid, wordt verstaan : het prijsindexcijfer dat berekend en benoemd wordt voor de toepassing van artikel 2, eerste lid, van het koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, bekrachtigd bij wet van 30 maart 1994.
```

### flemish-energy-decree-2009 p-05bd152b59ac465bac020be7 (context by lk-d68e318d-61a7-478f-8970-40b77e9f23e9)

```text
De netbeheerder is een forfaitaire vergoeding verschuldigd aan de netgebruiker die op zijn net is aangesloten als de leverancier van die netgebruiker niet tijdig een afrekenings- of slotfactuur kan bezorgen aan de netgebruiker conform de bepalingen die zijn vastgesteld krachtens dit decreet of in de technische reglementen, vermeld in artikel 4.2.1, op voorwaarde dat dit te wijten is aan een technische oorzaak waardoor gedurende minstens tien opeenvolgende dagen geen klantenwissel of wissel van toegangshouder mogelijk is of waardoor geen doorsturing van technische, relationele of meetgegevens aan de toegangshouder mogelijk is of waardoor een foutcode in de systemen van de distributienetbeheerder optreedt of waarbij meerdere van deze problemen zich tegelijk manifesteren. Indien de netbeheerder de nodige gegevens in de situaties, vermeld in het eerste lid, niet tijdig kan bezorgen, dan meldt hij dit aan de leverancier.
De leverancier meldt, zodra het hem bekend is, aan de netbeheerder dat hij aan de netgebruiker niet tijdig een afrekenings- of slotfactuur kan bezorgen conform de bepalingen vastgesteld krachtens dit decreet of in de technische reglementen, vermeld in artikel 4.2.1, om de reden vermeld in het eerste lid. De vergoeding is verschuldigd zodra een termijn van 180 dagen verstreken is die begint te lopen op de dag na die melding. De vergoeding bedraagt per dag:
1° 1,5 euro voor toegangspunten voor elektriciteit;
2° 1,5 euro voor toegangspunten voor aardgas.
De vergoeding is verschuldigd tot de dag waarop de netbeheerder de nodige gegevens ter beschikking stelt aan de leverancier conform het protocol dat de netbeheerders en de toegangshouders gebruiken voor de communicatie over de status, de relationele gegevens waaronder de stamgegevens, en de meetgegevens, de allocatie- en reconciliatiegegevens, de foutenafhandeling en de nettarieffacturatiegegevens.
De distributienetbeheerder wordt in de rechten van de netgebruiker gesteld ten opzichte van degene die het ontstaan of het aanhouden van de onderbreking veroorzaakte, voor de door hem betaalde vergoeding met toepassing van dit artikel.
```

### flemish-energy-decree-2009 p-b0446014140a71b8450e00f3 (context by lk-df4bb09e-bd32-46f8-8c31-265923abc3db)

```text
De Vlaamse Regering zorgt voor een certificatieregeling voor aannemers van hernieuwbare energiesystemen en energie-efficientiesystemen, in ieder geval voor kleinschalige warmwaterketels en verwarmingsketels op biomassa, fotovoltaïsche en thermische systemen op zonne-energie, ondiepe geothermische systemen en warmtepompen en aannemers van daarmee verband houdende energiediensten.
De Vlaamse Regering legt de procedure voor de certificering en de procedure en voorwaarden voor de schorsing en intrekking van die certificering vast. De Vlaamse Regering legt ook de kwaliteitseisen vast en wijst de instantie aan die belast is met de controle op hun werkzaamheden.
De Vlaamse Regering erkent certificaten als gelijkwaardig die door andere lidstaten of andere gewesten overeenkomstig de criteria van de richtlijn 2009/28/EG zijn afgegeven.
```

### flemish-energy-decree-2009 p-b711e41ae1517a940d4c4f17 (cited by lk-df4bb09e-bd32-46f8-8c31-265923abc3db)

```text
§ 1. De Vlaamse Regering bepaalt de EPB-eisen waaraan gebouwen moeten voldoen waarvoor een aanvraag tot het verkrijgen van een de omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt ingediend.
De invoering van de meldingsplicht, vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 laat voor de gebouwen, vermeld in het eerste lid, de door de Vlaamse Regering op grond van het eerste lid vastgestelde EPB-eisen onverminderd van toepassing.
Bij het vaststellen van de eisen wordt een onderscheid gemaakt tussen nieuwe en bestaande gebouwen. Er kan ook een onderscheid gemaakt worden tussen verschillende categorieën gebouwen. De Vlaamse Regering bepaalt welke EPB-eisen overeenkomen met een bijna-energieneutraal gebouw. De Vlaamse Regering zorgt er in dat kader voor dat :
1° uiterlijk op 1 januari 2021 de EPB-eisen voor alle nieuwe gebouwen overeenkomen met de EPB-eisen voor bijna-energieneutrale gebouwen;
2° na 31 december 2018 nieuwe gebouwen waarin overheidsinstanties zijn gehuisvest die eigenaar zijn van deze gebouwen, bijna-energieneutrale gebouwen zijn.
Als op een gebouw EPB-eisen van toepassing zijn, gelden die voor de totaliteit van de werken, handelingen en wijzigingen die aan het gebouw uitgevoerd worden en dus ook voor de werken, handelingen en wijzigingen die op zich niet vergunningsplichtig zijn.
Indien een gebouw waarvoor geen energie wordt verbruikt om een specifieke binnentemperatuur te verkrijgen, binnen de twaalf maanden na de ingebruikname van de werken waarvoor conform artikel 4.2.1, 1°, 6° en 7°, en artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009 een omgevingsvergunning werd aangevraagd of een melding werd gedaan, wordt aangepast om alsnog energie te verbruiken om een specifiek binnenklimaat te creëren, dan moet alsnog worden voldaan aan de EPB-eisen die van toepassing zouden zijn geweest mocht in het gebouw vanaf het begin energie zijn verbruikt om een specifiek binnenklimaat te creëren.
In afwijking van het vijfde lid kan de Vlaamse Regering een lijst van type gebouwen vaststellen die geacht worden steeds energie te verbruiken om een specifieke binnentemperatuur te bereiken.
```

### flemish-energy-decree-2009 p-ae682ffec70ff4ff862bf4ff (context by lk-df4bb09e-bd32-46f8-8c31-265923abc3db)

```text
§ 2. De Vlaamse Regering bepaalt de EPB-eisen waaraan bestaande gebouwen moeten voldoen als werken, wijzigingen of handelingen uitgevoerd worden die de energieprestatie van het gebouw bepalen en daarvoor geen aanvraag van een omgevingsvergunning voor stedenbouwkundige handelingen, als vermeld in artikel 4.2.1, 1°, 6° en 7°, van de Vlaamse Codex Ruimtelijke Ordening, moet worden ingediend, of geen melding, als vermeld in artikel 4.2.2, § 1, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, moet worden gedaan.
```

### flemish-energy-decree-2009 p-70668accfc93f68ba212726a (context by lk-e272709e-41bc-41cc-92d5-a7d4b8ff6a8e)

```text
§2. De Vlaamse Nutsregulator legt de elektriciteitsdistributienettarieven vast voor zowel de vaste als de flexibele injectie- en afnamecapaciteit bij flexibele aansluitingsovereenkomsten.
```

### flemish-energy-decree-2009 p-5a93c19e2a925878ee5db97d (cited by lk-e272709e-41bc-41cc-92d5-a7d4b8ff6a8e)

```text
Wanneer uit de netstudies naar aanleiding van een aansluitingsaanvraag of aanvraag voor de verhoging van de capaciteit van een bestaande aansluiting zou blijken dat de aanvraag zich bevindt binnen een congestiegebied en de elektriciteitsdistributienetbeheerder of beheerder van het plaatselijk vervoernet van elektriciteit daarbij voornemens is om de aansluitingsaanvraag te weigeren, bieden de elektriciteitsdistributienetbeheerders of de beheerder van het plaatselijk vervoernet van elektriciteit een flexibele aansluitingsovereenkomst aan de netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of aanvrager van een aansluiting op het net aan.
Een flexibele aansluitingsovereenkomst moet door de elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit niet aangeboden worden als die netbeheerders afdoende gemotiveerd, op basis van transparante, objectieve, niet-discriminerende en cijfermatige criteria, aantonen dat een aansluiting binnen een congestiegebied niet economisch efficiënt is. De Vlaamse Nutsregulator bepaalt voor die gemotiveerde weigeringsbeslissing nadere regels in de toepasselijke technische reglementen.
In geval van een weigering van de aansluitingsaanvraag delen de elektriciteitsdistributienetbeheerder en de beheerder van het plaatselijk vervoernet van elektriciteit hun gemotiveerde weigeringsbeslissing, vermeld in het eerste lid, onmiddellijk en integraal mee aan de netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of de aanvrager van de aansluiting op het net, met daarbij een uitdrukkelijke verwijzing naar de Vlaamse Nutsregulator als beroepsinstantie bij een geweigerde aansluiting. De netgebruiker, de gebruiker aangesloten op het plaatselijk vervoernet van elektriciteit of de aanvrager van de aansluiting op het net, dienen een beroep in bij de Vlaamse Nutsregulator binnen twee maanden na de kennisgeving van de weigering. Daarna beslist de Vlaamse Nutsregulator binnen een redelijke termijn over de gegrondheid van het beroep.
```

### flemish-energy-decree-2009 p-a6b9417b13c6cae4db403344 (context by lk-e272709e-41bc-41cc-92d5-a7d4b8ff6a8e)

```text
§1. In netgebieden op het elektriciteitsdistributienet en het plaatselijk vervoernet van elektriciteit waar de Vlaamse Nutsregulator van mening is dat de netinvestering niet de meest efficiënte oplossing is, kunnen de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit een permanente flexibele aansluitingsovereenkomst aanbieden. Die permanente flexibele aansluitingsovereenkomsten zijn ook mogelijk voor elektriciteitsopslagfaciliteiten. De Vlaamse Nutsregulator legt de voorwaarden en procedures voor de toepassing van een permanente flexibele aansluitingsovereenkomst vast in de toepasselijke technische reglementen.
Als een permanente flexibele aansluitingsovereenkomst is toegekend, volgens de voorwaarden en de procedure die de Vlaamse Nutsregulator heeft vastgelegd, evalueren de elektriciteitsdistributienetbeheerders en de beheerder van het plaatselijk vervoernet van elektriciteit tussentijds of een permanente flexibele aansluitingsovereenkomst de meeste efficiënte oplossing is. De Vlaamse Nutsregulator kan nadere regels bepalen voor deze evaluatie in de toepasselijke technische reglementen.
```

### flemish-energy-decree-2009 p-151e38afd70b887a2ec0ad18 (context by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
Tenzij dit decreet in een specifieke administratieve sanctie voorziet, kan de Vlaamse Nutsregulator een administratieve geldboete opleggen, al dan niet per dag. De administratieve geldboete per dag mag niet minder dan 250 euro per dag bedragen, noch meer dan 250.000 euro per dag, noch mag de administratieve geldboete in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
Met behoud van de toepassing van het eerste lid kan de Vlaamse Nutsregulator, tenzij dit decreet in een specifieke administratieve sanctie voorziet, een dwangsom opleggen, als de betrokken overtreder bij het verstrijken van de termijn die de Vlaamse Nutsregulator bepaalt, in gebreke blijft. De dwangsom mag niet minder dan 250 euro per dag
bedragen, noch meer dan 250.000 euro per dag, noch mag de dwangsom in totaal hoger zijn dan 5.000.000 euro of 3% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het laatste afgelopen boekjaar, als dat laatste bedrag lager is.
```

### flemish-energy-decree-2009 p-25ab17a2d359ba8d5e4db6b8 (cited by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder bij het niet-naleven van de termijnen voor de heraansluiting van de elektriciteits- of aardgastoevoer, voor de toevoer van thermische energie en voor de herinschakeling van de stroombegrenzer in de budgetmeter een administratieve geldboete op van 1000 euro per dag die de termijn, vermeld in artikel 6.1.2, § 3, of artikel 6.2.2, § 3, overschrijdt, tenzij de netbeheerder of de koude- of warmtenetbeheerder kan aantonen dat de oorzaak van de overschrijding van de termijn niet aan hem te wijten is.
```

### flemish-energy-decree-2009 p-6d4d4f834712c3396b00b5e8 (context by lk-e7248871-bd1f-4bc8-9d07-1ff05c5ff524)

```text
§ 1. De Vlaamse Nutsregulator legt aan een certificaatplichtige de volgende administratieve boete op :
1° een boete van :
a) 125 euro per groenestroomcertificaat dat de certificaatplichtige tot en met 31 maart 2012 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
b) 118 euro per groenestroomcertificaat dat de certificaatplichtige op 31 maart 2013 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
c) 100 euro per groenestroomcertificaat dat de certificaatplichtige na 31 maart 2013 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.10;
2° een boete van :
a) 41 euro per warmtekrachtcertificaat dat de certificaatplichtige tot en met 31 maart 2015 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.11;
b) 38 euro per warmtekrachtcertificaat dat de certificaatplichtige na 31 maart 2015 te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.1.11.
3° een boete van 125 euro per groenewarmtecertificaat dat de certificaatplichtige te weinig heeft ingediend bij de Vlaamse Nutsregulator in het kader van de certificatenverplichting, vermeld in artikel 7.2.3.
§ 1/1. [... vernietigd bij arrest Grondwettelijk Hof nr. 154/2013 van 13 november 2013].
```

### flemish-energy-decree-2009 p-dc0111287a8ad2bdcb606fa2 (context by lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f)

```text
§ 3. De Vlaamse Regering kan nadere regels bepalen voor de na te leven voorwaarden, de dossiersamenstelling en de te volgen procedure.
```

### flemish-energy-decree-2009 p-ac7b6205303a0c239b869569 (cited by lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f; excerpt; retrieve the complete passage with source.passages)

```text
[... 4266 characters before]
asis van het derde lid werd verkregen, of als de aanvraag tot verlenging op basis van het derde lid door het VEKA werd geweigerd uiterlijk zes maanden vanaf die weigering. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen kan aan het VEKA een tweede vijfjarige periode, vermeld in dit lid, aanvragen uiterlijk zes maanden na het verstrijken van de eerste vijfjarige periode vermeld in het vierde lid.
Het VEKA oordeelt of een aanvraag, vermeld in het derde, vierde of vijfde lid, van de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen gegrond is. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen levert daarvoor de vereiste bewijsstukken aan het VEKA. De eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen stelt op eenvoudig verzoek alle benodigde aanvullende informatie aan het VEKA ter beschikking. Wanneer de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen een aanvraag tot verlenging, als vermeld in het vierde lid, indient zonder dat eerder een aanvraag tot verlenging, vermeld in het derde lid, werd ingediend, dan verliest deze installatie alle rechten tot verlenging van de steunperiode die ze kan verkrijgen op grond van het derde lid.
§1/1. Om de verlengingsaanvragen, vermeld in paragraaf 1, te behandelen en verwerken, betaalt de aanvrager vóór het indienen van de aanvraag een re tributie aan het Energiefonds, vermeld in artikel 3.2.1. De retributie bedraagt 4000 euro.
```

### flemish-energy-decree-2009 p-825cb6ff052f0bb67672f56b (context by lk-f0c75c64-64e5-4c54-aa68-0aa3c558ec7f)

```text
§ 2. Wat installaties betreft die elektriciteit opwekken uit hernieuwbare energiebronnen met startdatum vanaf 1 januari 2013 en gelegen in het Vlaamse Gewest, worden groenestroomcertificaten toegekend aan de eigenaar van een productie-installatie of de natuurlijke persoon of rechtspersoon die daartoe door hem werd aangewezen.
In afwijking van het eerste lid worden, als het fotovoltaïsch zonne-energiesysteem in aanmerking komt om te voldoen aan de verplichting, vermeld in artikel 11.1.3, geen groenestroomcertificaten toegekend voor de opwekking van de hoeveelheid elektriciteit uit zonne-energie die nodig is om aan die voorwaarde te voldoen. Voor de hoeveelheid elektriciteit die door het fotovoltaïsche zonne-energiesysteem wordt geproduceerd bovenop de hoeveelheid die nodig is om aan die verplichting, vermeld in artikel 11.1.3, te voldoen, worden wel groenestroomcertificaten toegekend.
Een installatie met startdatum vanaf 1 januari 2013 krijgt enkel groenestroomcertificaten gedurende de afschrijvingsperiode die in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie wordt gehanteerd.
Het aantal groenestroomcertificaten dat wordt toegekend voor elke 1 000 kWh elektriciteit die wordt opgewekt uit hernieuwbare energiebronnen in installaties met startdatum vanaf 1 januari 2013, is gelijk aan 1, vermenigvuldigd met de van toepassing zijnde bandingfactor.
De Vlaamse Regering kan de toekenning van groenestroomcertificaten ook beperken op basis van het aantal vollasturen die gehanteerd worden in de berekeningsmethodiek van de onrendabele top voor die hernieuwbare energietechnologie. De Vlaamse Regering kan daarnaast voor nieuwe installaties en verlengingsaanvragen met betrekking tot de periodes, vermeld in artikel 7.1.1, § 1, vierde en vijfde lid, van bestaande installaties het aantal groenestroomcertificaten begrenzen tot een bepaalde hoeveelheid groenestroomcertificaten.
Bij productie-installaties voor fotovoltaïsche zonne-energie met startdatum vanaf 1 januari 2013 komen uitbreidingen die vanaf 1 september 2019 tot en met 31 december 2022 in dienst genomen zijn en die aangesloten zijn op hetzelfde toegangspunt, waarbij het gezamenlijke maximale vermogen van de omvormers van de installatie na de uitbreiding meer bedraagt dan 5 MW, niet in aanmerking voor het toekennen van groenestroomcertificaten, voor zover niet minstens 36 maanden verstreken zijn vanaf de ingebruikname van de installatie of de ingebruikname van de laatste uitbreiding op dat toegangspunt.
```

### flemish-energy-decree-2009 p-bb745408580e498276a93947 (context by lk-f1993458-f6e7-4a14-9f63-a95dbebde12d)

```text
§ 1. De betrokkene wordt van de beslissing tot het opleggen van de administratieve geldboete in kennis gesteld met een aangetekende brief met bericht van ontvangst. De met redenen omklede kennisgeving vermeldt het bedrag van de administratieve geldboete, de bepalingen die van belang zijn en de beroepsmogelijkheid.
```

### flemish-energy-decree-2009 p-5af851b30e6a433aad9e3ebd (cited by lk-f1993458-f6e7-4a14-9f63-a95dbebde12d)

```text
§ 2. De ambtenaren, daartoe aangewezen door de Vlaamse Regering, beslissen over de gemotiveerde verzoeken om kwijtschelding, vermindering of uitstel van betaling van de administratieve geldboeten, vermeld in artikel 13.4.1, § 1, §§ 3, 4, 5, 6, 7 en 8, artikel 13.4.2, § 1, artikel 13.4.2/1, artikel 13.4.2/2 en artikel 13.4.3, § 1, die de betrokkene met een aangetekende brief aan hen richt. Het verzoek schorst de bestreden beslissing.
De in het eerste lid vermelde verzoeken worden binnen vijftien dagen, te rekenen vanaf de datum van de afgifte op de post van de in § 1, vermelde aangetekende brief, gericht aan de daartoe door de Vlaamse Regering aangewezen ambtenaren.
De beslissing van de daartoe door de Vlaamse Regering aangewezen ambtenaren wordt binnen dertig dagen, te rekenen vanaf de datum van de afgifte op de post van het in het eerste lid vermelde verzoek, ter kennis gebracht van de indiener van het verzoekschrift. Met een met redenen omklede aangetekende brief, gericht aan de indiener van het verzoek, kan de bevoegde ambtenaar de voormelde termijn eenmalig verlengen met dertig dagen.
Als de beslissing niet binnen de gestelde termijn is verzonden, wordt het verzoek geacht te zijn ingewilligd.
```

### flemish-energy-decree-2009 p-df1add3a1a9b777cbb0dce5d (context by lk-f1993458-f6e7-4a14-9f63-a95dbebde12d)

```text
§ 3.Als de betrokkene het oneens is met de berekening van de administratieve geldboete die opgelegd is volgens artikel 13.4.1, § 2, artikel 13.4.2, § 2, en artikel 13.4.3, § 2, kan hij binnen tien dagen na de kennisgeving, vermeld in § 1, de ambtenaren die daartoe aangewezen zijn door de Vlaamse Regering per aangetekende brief op de hoogte brengen van de materiële vergissingen en rekenfouten die bij de berekening gemaakt zouden zijn. Na het verstrijken van die termijn is de beslissing definitief.
```

### flemish-energy-decree-2009 p-5eecf350562805ad30a86e1b (context by lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e)

```text
De Vlaamse Regering kan, na advies van de Vlaamse Nutsregulator, de leveranciers, de transmissienetbeheerder, de beheerder van het vervoersnet en netbeheerders openbaredienst-verplichtingen opleggen inzake programma's ter bevordering van het rationeel energiegebruik en hernieuwbare energiebronnen, minimumnormen inzake rationeel energiegebruik bij hun afnemers en investeringen in kwalitatieve warmtekrachtinstallaties, installaties voor de productie van groene stroom, groenestroomcertificaten of warmtekrachtcertificaten.
In afwijking van artikel 4.1.10, eerste lid, kan de netbeheerder of zijn werkmaatschappij echter in het kader van de uitvoering van de hun op grond van dit artikel opgelegde openbaredienstverplichtingen en onder de door de Vlaamse Regering vastgestelde voorwaarden, gegevens verstrekken aan personen die daarvoor door de Vlaamse Regering zijn aangewezen. De voormelde gegevens omvatten minstens:
1° de identificatie- en contactgegevens van afnemers;
2° de EAN-code;
3° de categorie van afnemer.
```

### flemish-energy-decree-2009 p-a9a31b0952c59888273f8658 (cited by lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e)

```text
Worden gestraft met een geldboete van een tot vijfhonderd euro en/of een gevangenisstraf van één maand tot één jaar :
1° zij die krachtens dit decreet verrichte verificaties of onderzoeken van de Vlaamse Nutsregulator of van de Vlaamse Regering hinderen, weigeren de informatie te verstrekken die zij gehouden zijn mede te delen krachtens dit decreet, of bewust verkeerde of onvolledige informatie verstrekken;
2° zij die elektriciteit of aardgas leveren aan afnemers die aangesloten zijn op een distributienet of plaatselijk vervoernet van elektriciteit, zonder over een leveringsvergunning te beschikken;
3° ...
```

### flemish-energy-decree-2009 p-872740d7eda3b54a70223c28 (context by lk-f2b89e3e-a739-47f1-bbe6-43070cdbed6e)

```text
De Vlaamse Nutsregulator legt de netbeheerder of de warmte- of koudenetbeheerder voor een overtreding van de openbaredienstverplichtingen, opgelegd op basis van artikel 4.1.22, 2° tot en met 4°, en artikel 4/1.1.6, een administratieve geldboete op die niet minder bedraagt dan 1000 euro en niet meer dan 1% van de omzet die de betrokken overtreder heeft gerealiseerd op de Vlaamse energiemarkt tijdens het afgelopen jaar.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-f6089f0e-d079-4ac3-bbc8-7833b456f45e)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2009 p-06e98f08af011158dcbcd225 (context by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
§ 4. Tegen een weigering, opschorting of beëindiging van toegang tot het gesloten distributienet kan overeenkomstig artikel 4.1.36, zonder voorafgaande bemiddeling, een geschillenbeslechtingsprocedure gevoerd worden bij de Vlaamse Nutsregulator.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang onterecht was, geeft de beheerder van het gesloten distributienet de betrokken persoon alsnog of opnieuw toegang tot zijn net.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang terecht was, heeft de betrokken persoon de mogelijkheid zich te wenden tot de beheerder van het net waaraan het gesloten distributienet gekoppeld is.
```

### flemish-energy-decree-2009 p-676f6c7ad2801aa2cc389340 (cited by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (cited by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context by lk-f8309631-9650-4389-a7f3-c58ea029d981)

```text
De door de Vlaamse Nutsregulator toegekende groenestroom-certificaten en warmtekrachtcertificaten worden geregistreerd in een centrale databank. De Vlaamse Regering bepaalt de specificaties die per certificaat in de centrale databank moeten worden vermeld.
Voor de uitvoering van zijn taken heeft het VEKA lees- en schrijfrecht in die centrale databank.
De netbeheerders en de transmissienetbeheerder hebben lees- en schrijfrecht in die centrale databank, wat betreft de uitvoering van de taken die hen door of krachtens artikel 7.1.3 zijn opgedragen.
Jaarlijks wordt door de Vlaamse Nutsregulator uiterlijk op 31 januari het aantal groenestroomcertificaten en warmte-krachtcertificaten dat gedurende het vorige kalenderjaar aan rechtspersonen is toegekend, actief openbaar gemaakt. De voormelde openbaar- making bevat al de volgende elementen per rechtspersoon:
1° het ondernemingsnummer, vermeld in artikel III.17 van het Wetboek van economisch recht, van de certificaatgerechtigde en ook de naam, het postnummer, de gemeente en het land die aan dat ondernemingsnummer of vergelijk- baar identificatienummer gekoppeld zijn;
2° het adres van de productie-installatie waar de certificaten terechtkomen, op basis van het postnummer van het vestigingsnummer of de andere lokalisatieparameter in het dossierbehandelingssysteem;
3° per productie-installatie en per ondernemingsnummer: het vermogen en de datum van indienstname, de technologie, het aantal groenestroomcertificaten en warmte-krachtcertificaten dat per jaar gedurende de vorige tien jaar is toe- gekend, en de minimumsteunwaarde ervan, vermeld in artikel 7.1.6 en 7.1.7 van dit decreet.
De Vlaamse Nutsregulator kan voor de unieke identificatie van de gebruikers van de databank het ondernemingsnummer, het rijksregisternummer of het vreemdelingennummer opvragen en gebruiken.
De databank dient voor het verwerken en opvolgen van de aanvraag, de behandeling, de toekenning, de verhandeling, de vernietiging en de inlevering van groenestroomcertificaten en warmte-krachtcertificaten, alsook voor de handhaving van de certificatenverplichtingen, de verkoop van elektriciteit als groene stroom, en voor controle en transparantie van de certificatenmarkt, en de rapportering en controle van andere verplichtingen die door of krachtens titel V en VII van dit decreet worden ingesteld.
De Vlaamse Nutsregulator is de verwerkingsverantwoordelijke, vermeld in artikel 4, 7), van de algemene verordening gegevensbescherming.
De persoonsgegevens die in het kader van het toekennen van groenestroomcertificaten of warmte-krachtcertificaten worden verwerkt, worden bewaard tot één jaar na het verstrijken van de periode waarin de groenestroomcertificaten of warmte-krachtcertificaten geldig zijn als bedoeld in artikel 7.1.5.
```

### flemish-energy-decree-2009 p-93e90cd75056dca2b08e8a73 (context by lk-fc7b7505-bd2a-4539-b954-e315c56f8080)

```text
§ 1. De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van ondernemingen die ontwikkelaar, fabrikant of distributeur zijn van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën, voor het uitvoeren van referentieprojecten.
```

### flemish-energy-decree-2009 p-586df201b46a69e8f3877521 (cited by lk-fc7b7505-bd2a-4539-b954-e315c56f8080)

```text
§ 2. Een onderneming, als vermeld in § 1, sluit met de eerste gebruiker een overeenkomst waarin het deel van de tegemoetkoming dat gegeven wordt om de investerings- en installatiekosten te dekken, wordt overgedragen aan de eerste gebruiker en waarin de gebruiker de onderneming toestaat om de resultaten van het project te gebruiken bij commercialisering.
```

### flemish-energy-decree-2009 p-82238a1f5889e16df86db364 (context by lk-fc7b7505-bd2a-4539-b954-e315c56f8080)

```text
De Vlaamse Regering kan een steunprogramma opstellen met tegemoetkomingen ten voordele van ondernemingen voor :
1° het voeren van sensibiliserings- en communicatieacties over rationeel energiegebruik, rationeel energiebeheer of hernieuwbare energietechnologieën;
2° de informatieverzameling en -verstrekking voor rationeel energiegebruik, rationeel energiebeheer of hernieuwbare energietechnologieën;
3° het organiseren van vormingsprojecten over rationeel energiegebruik, rationeel energiebeheer en hernieuwbare energietechnologieën.
```

