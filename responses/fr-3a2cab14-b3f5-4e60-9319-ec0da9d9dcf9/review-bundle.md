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
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.7,
  "detail": "run by the remote factory executor at 7c7a8abfd5e544383a810a129eddbada3b422a9d"
 }
]
```

## lk-08ca0413-c76e-4895-a19a-2ace8dc20689

- inputSha256: `b1e84ea590c8be20c6279add64078657caca6c89ddf1ab61a171cd54fdf87348`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (context), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (cited), ghent-infrastructure-works-regulation-2021/p-62a490f95b10d816b2de4e54 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08ca0413-c76e-4895-a19a-2ace8dc20689","kind":"threshold","title":"Ghent NINF regulation, art. 39.1: when underground cables and pipes are laid, a cover of at least 60 cm is provided, unless legislation provides an explicit exception or the City of Ghent permits an exception after a request (vraag*) of the client; for utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, 'vraag' is read as 'announcement of works' (art. 61, footnote *)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"Bij aanleg van ondergrondse kabels en leidingen wordt een dekking voorzien van minimaal 60 cm,\ntenzij expliciete uitzondering voorzien is in de wetgeving of tenzij de Stad Gent na vraag* van de\nopdrachtgever toestemming geeft voor uitzondering."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The text is passive; it concerns whoever lays underground cables and pipes in the Ghent public domain (the client and its contractor).","evidenceIds":["e1"]},"action":{"text":"Lay underground cables and pipes with a cover of at least 60 cm.","evidenceIds":["e1"]},"exceptions":[{"text":"Not where legislation provides an explicit exception, or where the City permits an exception after a request (vraag*) of the client.","evidenceIds":["e1"]},{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (as amended by art. 9 of the decree of 16 March 2012), the terms 'vraag'/'vragen' in the Code are read as 'announcement of works' (art. 61, footnote *).","evidenceIds":["e2"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e3"]}],"quantities":[{"text":"Cover at least 60 cm.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The sentence after the cover rule says that house connections are made according to the rules of the art (passage p-b8cc7d3dc0d64284db57099c); whether this displaces the 60 cm cover for house connections is not stated. The interpretative note to art. 39.1 defines 'rules of the art' broadly (European and Belgian law, standards, technical specifications, reference specifications and craft customs).","Which legislative exceptions to the cover exist was not researched.","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","LR5 improvement 2026-12-24: split from the compound record lk-678f460d-4a87-4236-9834-1980e42b62f7, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 32 and 39.1 with different actors, triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-678f460d-4a87-4236-9834-1980e42b62f7","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25

- inputSha256: `abe9f871f55f460a8b75f9676a83dc78ad861924f28b6f8378e01121f6b0e085`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-4109fff44837f8ca864f4dcd (context), ghent-infrastructure-works-regulation-2021/p-b8372c142e7e0d48167e6889 (cited), ghent-infrastructure-works-regulation-2021/p-95bfec469df38ba967146870 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25","kind":"obligation","title":"Ghent NINF regulation, art. 17.3: the utility company reports every change from the original works request to the City of Ghent, and the City may require it to file a new request","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8372c142e7e0d48167e6889","quote":"Het nutsbedrijf meldt iedere wijziging t.o.v. de oorspronkelijke vraag* aan de Stad Gent. De Stad Gent\nkan verplichten dat het nutsbedrijf een nieuwe vraag* moet indienen."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company that filed a works request.","evidenceIds":["e1"]},"action":{"text":"Report every change from the original request to the City.","evidenceIds":["e1"]},"conditions":[{"text":"The City may require the utility company to file a new request.","evidenceIds":["e1"]}],"exceptions":[{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (network operators in which municipalities hold shares, which have the right to lay, maintain and operate distribution networks on the public domain and municipal roads of their participating municipalities), 'vraag'/'vragen' (request) is read as 'announcement of works' (art. 61, footnote *).","evidenceIds":["e2","e3"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Energy Decree art. 4.1.27, § 1, second paragraph is cited from the archived consolidated version 1445181 (from 9 April 2022); the Ghent footnote refers to the text as amended by art. 9 of the decree of 16 March 2012, and whether that earlier wording differs was not checked. Which network operators meet the municipal-shareholding condition is a fact not established here.","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","LR5 improvement 2026-12-24: split from the compound record lk-78b628dd-8992-4475-9c69-3af805912635, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 17 with different actors and triggers; this record states one of them. It adds the art. 61 footnote readings for network operators covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, and states only the bundled-request system that Ghent applies. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-78b628dd-8992-4475-9c69-3af805912635","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47

- inputSha256: `6e6d8cf2982164ecabf81cdc22457214b62fc188923c4685d6e8195a6d8f4235`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a82c3bf9e1480eeaedcb3d04 (cited), ghent-infrastructure-works-regulation-2021/p-658c9df2648bbe28862d33cc (cited), ghent-infrastructure-works-regulation-2021/p-2c80f4f87d67fad0f638b61c (context), ghent-infrastructure-works-regulation-2021/p-64a74abaa1357db01a8d1188 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47","kind":"obligation","title":"Ghent NINF regulation, art. 17 and 17.1 (works request, Ghent supplementary provision): before carrying out category 1 or 2 works (including connections) or specific works on the public domain or municipal infrastructure, the utility company submits their execution to the City of Ghent; Ghent applies the bundled digital request, which the client files digitally at the earliest after the ten-working-day answer period of the GIPOD synergy request, bundled with the other clients that reacted positively to that synergy request; for utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree the request is read as an announcement of works (art. 61, footnote *)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"Vooraleer onderstaande werken uit te voeren op het openbaar domein of aan gemeentelijke\ninfrastructuur legt het nutsbedrijf de uitvoering van de werken voor aan de Stad Gent:\n• Categorie 1 (inclusief overkoppelingen)\n• Categorie 2 (inclusief overkoppelingen)\n• Specifiek werk"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"Elke gemeente kiest één van beide systemen"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a82c3bf9e1480eeaedcb3d04","quote":"De Stad Gent past het systeem van de gebundelde digitale aanvraag toe."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"De opdrachtgever dient de vraag* digitaal (bijvoorbeeld per mail) in ten vroegste na het verstrijken\nvan de antwoordtermijn (tien werkdagen – art.13.2) voor de synergie-aanvraag in GIPOD."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"Als er andere opdrachtgevers positief reageerden op de synergie-aanvraag, dan dienen de\nopdrachtgevers de vraag* digitaal en gebundeld in."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or other client (opdrachtgever) of category 1, 2 or specific works in Ghent.","evidenceIds":["e1","e4"]},"action":{"text":"Submit the execution of the works to the City before carrying them out, by a digital request filed in the bundled system.","evidenceIds":["e1","e4"]},"conditions":[{"text":"Category 1 works (including connections), category 2 works (including connections) and specific works on the public domain or municipal infrastructure.","evidenceIds":["e1"]},{"text":"Each municipality chooses one of the two request systems of the Code; Ghent applies the bundled digital request.","evidenceIds":["e2","e3"]},{"text":"Where other clients reacted positively to the synergy request, the clients file their requests digitally and bundled.","evidenceIds":["e5"]}],"exceptions":[{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (network operators in which municipalities hold shares, which have the right to lay, maintain and operate distribution networks on the public domain and municipal roads of their participating municipalities), 'vraag'/'vragen' (request) is read as 'announcement of works' (art. 61, footnote *).","evidenceIds":["e6","e7"]}],"timing":[{"text":"At the earliest after the ten-working-day answer period of the GIPOD synergy request (art. 13.2) has expired.","evidenceIds":["e4"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e8"]}],"quantities":[{"text":"Ten working days.","evidenceIds":["e4"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Energy Decree art. 4.1.27, § 1, second paragraph is cited from the archived consolidated version 1445181 (from 9 April 2022); the Ghent footnote refers to the text as amended by art. 9 of the decree of 16 March 2012, and whether that earlier wording differs was not checked. Which network operators meet the municipal-shareholding condition is a fact not established here.","The content of the request is set in art. 19, which is not part of this record.","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","LR5 improvement 2026-12-24: split from the compound record lk-78b628dd-8992-4475-9c69-3af805912635, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 17 with different actors and triggers; this record states one of them. It adds the art. 61 footnote readings for network operators covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, and states only the bundled-request system that Ghent applies. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-78b628dd-8992-4475-9c69-3af805912635","evidenceIds":["e1","e4"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3

- inputSha256: `b571f45b7a5383222ecec5f96a50b9695543e38bbf307a952186c063f6abf541`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-171393f550d1f238da220974 (context), ghent-infrastructure-works-regulation-2021/p-b1791cc18234c0bde984bcc9 (cited), ghent-infrastructure-works-regulation-2021/p-7dc7c2dcf124da8d3150385f (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3","kind":"obligation","title":"Ghent NINF regulation, art. 32: longitudinal borings can only be allowed with the permission of the City of Ghent","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b1791cc18234c0bde984bcc9","quote":"Boringen in langsrichting kunnen enkel worden toegestaan mits de Stad Gent toestemming geeft."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The text is passive; it concerns whoever carries out borings for works in the Ghent public domain (the client and its contractor).","evidenceIds":["e1"]},"action":{"text":"Carry out a longitudinal boring only with the City's permission.","evidenceIds":["e1"]},"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","LR5 improvement 2026-12-24: split from the compound record lk-678f460d-4a87-4236-9834-1980e42b62f7, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 32 and 39.1 with different actors, triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-678f460d-4a87-4236-9834-1980e42b62f7","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-855b1645-f8f7-405f-9fce-d3b1e94733e5

- inputSha256: `b6802aa9485cd3b1ff180e85e69aba3ff4df68095ab3e302a51a8600462f906a`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (context), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (cited), ghent-infrastructure-works-regulation-2021/p-62a490f95b10d816b2de4e54 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-855b1645-f8f7-405f-9fce-d3b1e94733e5","kind":"obligation","title":"Ghent NINF regulation, art. 39.1: the contractor takes appropriate measures to prevent damage, paying attention among other things to trees, greenery and other plantings, sewer house connections and traffic loops","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"De aannemer neemt gepaste maatregelen om schade te voorkomen. Hierbij wordt o.a. ook aandacht\nbesteed aan bomen, groenvoorzieningen en andere beplantingen, huisaansluitingen van de riolering,\nverkeerslussen, …"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor (aannemer) of works in the Ghent public domain.","evidenceIds":["e1"]},"action":{"text":"Take appropriate measures to prevent damage.","evidenceIds":["e1"]},"conditions":[{"text":"Attention is paid among other things to trees, greenery and other plantings, sewer house connections and traffic loops; the list is open ('o.a.', '…').","evidenceIds":["e1"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The interpretative note to art. 39.1 defines 'rules of the art' broadly (European and Belgian law, standards, technical specifications, reference specifications and craft customs).","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","LR5 improvement 2026-12-24: split from the compound record lk-678f460d-4a87-4236-9834-1980e42b62f7, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 32 and 39.1 with different actors, triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-678f460d-4a87-4236-9834-1980e42b62f7","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d

- inputSha256: `633841ad8981804c52ce9a0bc0faaa6d9a64a5d7b24db4b53f19f26c6c3b8bcc`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a82c3bf9e1480eeaedcb3d04 (cited), ghent-infrastructure-works-regulation-2021/p-658c9df2648bbe28862d33cc (cited), ghent-infrastructure-works-regulation-2021/p-2c80f4f87d67fad0f638b61c (cited), ghent-infrastructure-works-regulation-2021/p-4109fff44837f8ca864f4dcd (context), ghent-infrastructure-works-regulation-2021/p-64a74abaa1357db01a8d1188 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d","kind":"deadline","title":"Ghent NINF regulation, art. 17.1 (bundled digital request, which Ghent applies): the City of Ghent answers at the latest within 6 weeks from the day the request was filed, giving its answer to each client in the synergy work; where it co-invests and must provide budgets or must submit a decision to the council for other reasons under the Local Government Decree, it may extend this term, taking the legal terms into account and notifying the extension within the 6 weeks; if no answer is given when the term expires, the applicant contacts the City to decide the start date by mutual agreement; for customer requests in which the utility company invokes a legal term or urgency the City keeps the assessment period as short as possible; for utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree the answer is read as a consultation and, without agreement within a reasonable term, they may still communicate the start date to the City (art. 61, footnotes ** and ***)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"De Stad Gent antwoordt*** ten laatste binnen 6 weken vanaf de dag waarop de vraag* werd\ningediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om\nandere redenen (volgens het Decreet Lokaal Bestuur) een beslissing voorleggen aan de\ngemeenteraad, dan kan ze deze termijn verlengen. Ze houdt hierbij rekening met de wettelijke"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"termijnen en ze meldt dit binnen de 6 weken.\nDe Stad Gent geeft op een gebundelde vraag* een antwoord*** dat ze bezorgt aan elke\nopdrachtgever die meegaat in het synergie-werk.\nAls na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact\nop met de Stad Gent om in onderling overleg te beslissen over de startdatum**."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"Voor de klantaanvragen waarvoor het nutsbedrijf een wettelijke termijn (art. III.3.3.23 TRDG en\nIII.3.3.29 TRDE) of urgentie inroept in haar vraag*, houdt de Stad Gent de beoordelingsperiode zo\nkort mogelijk."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a82c3bf9e1480eeaedcb3d04","quote":"De Stad Gent past het systeem van de gebundelde digitale aanvraag toe."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"Elke gemeente kiest één van beide systemen"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"De Stad Gent antwoordt*** ten laatste binnen 2 maanden vanaf de dag waarop de vraag* werd"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a82c3bf9e1480eeaedcb3d04","quote":"Onverminderd de ter zake geldende rechten en verplichtingen voor nutsmaatschappijen, behoudt de Stad Gent\nzich in het kader van het NINF-reglement en het minderhinder-beleid het recht voor om specifieke voorwaarden"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a82c3bf9e1480eeaedcb3d04","quote":"verbinden aan de domeintoelating/reservatievergunning, alsook om te weigeren of bepalen dat de\naangevraagde werken in een bepaalde periode worden uitgevoerd."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"***“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) wordt\nhet begrip “antwoord***/antwoordt***” in deze code gelezen als “overleg/treedt in overleg”."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"**“Bij gebreke aan een beslissing in onderling overleg binnen een redelijke termijn, hebben de\nnutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van 08.05.2009\n(Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) alsnog de\nmogelijkheid om de datum waarop de aangekondigde werken zullen starten over te maken aan de"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"Stad Gent. Bij de bepaling van deze startdatum trachten zij zoveel als mogelijk rekening te houden\nmet de verzuchtingen van de Stad Gent.”"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City of Ghent, answering a bundled works request, and the applicant awaiting the answer.","evidenceIds":["e1","e2"]},"action":{"text":"The City answers the bundled request within the term and sends its answer to each client in the synergy work; without an answer in time the applicant contacts the City to agree the start date.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Ghent applies the bundled digital request; the Code's individual-request system (art. 17.2, answer within 2 months) is the other system a municipality may choose and is not the Ghent system.","evidenceIds":["e4","e5","e6"]},{"text":"The City may extend the term if it co-invests and must provide budgets, or must submit a decision to the council for other reasons under the Local Government Decree; it takes the legal terms into account and notifies the extension within the 6 weeks.","evidenceIds":["e1","e2"]},{"text":"For customer requests in which the utility company invokes a legal term (art. III.3.3.23 TRDG and III.3.3.29 TRDE) or urgency, the City keeps the assessment period as short as possible.","evidenceIds":["e3"]},{"text":"Without prejudice to the rights and obligations of utility companies, the City reserves the right to attach specific conditions to the domain permit (reservation permit), to refuse it or to decide that the requested works are carried out in a given period.","evidenceIds":["e7","e8"]}],"exceptions":[{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (network operators in which municipalities hold shares, which have the right to lay, maintain and operate distribution networks on the public domain and municipal roads of their participating municipalities), 'vraag'/'vragen' (request) is read as 'announcement of works' (art. 61, footnote *). For those utility companies, 'antwoord'/'antwoordt' (answer) is read as 'overleg'/'treedt in overleg' (consultation), so for them the City's answer is a consultation (art. 61, footnote ***).","evidenceIds":["e10","e11","e9"]},{"text":"If no decision by mutual agreement is reached within a reasonable term, those utility companies may still communicate to the City the date on which the announced works will start, taking the City's wishes into account as far as possible (art. 61, footnote **).","evidenceIds":["e12","e13"]}],"timing":[{"text":"At the latest within 6 weeks from the day the request was filed; an extension is notified within the 6 weeks.","evidenceIds":["e1","e2"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e14"]}],"quantities":[{"text":"6 weeks.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Ghent also calls the answer a 'reservatievergunning' or 'domeintoelating' (art. 17 interpretative note).","Energy Decree art. 4.1.27, § 1, second paragraph is cited from the archived consolidated version 1445181 (from 9 April 2022); the Ghent footnote refers to the text as amended by art. 9 of the decree of 16 March 2012, and whether that earlier wording differs was not checked. Which network operators meet the municipal-shareholding condition is a fact not established here.","The answer may include the items listed in art. 17.3 (for example a time window, phasing and specific conditions); they are not part of this record.","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","LR5 improvement 2026-12-24: split from the compound record lk-78b628dd-8992-4475-9c69-3af805912635, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 17 with different actors and triggers; this record states one of them. It adds the art. 61 footnote readings for network operators covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, and states only the bundled-request system that Ghent applies. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-78b628dd-8992-4475-9c69-3af805912635","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-d95602e9-88c4-40d0-b289-8cebcf422c42

- inputSha256: `05cbc134b6b3b35ba69d2283c8db519ad776e2c517e4b75cb5503ccb92979a8d`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-171393f550d1f238da220974 (context), ghent-infrastructure-works-regulation-2021/p-b1791cc18234c0bde984bcc9 (cited), ghent-infrastructure-works-regulation-2021/p-7dc7c2dcf124da8d3150385f (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d95602e9-88c4-40d0-b289-8cebcf422c42","kind":"prohibition","title":"Ghent NINF regulation, art. 32: pneumatic borings are prohibited at all times for works in the public domain, except in exceptional circumstances, after mutual consultation and with a risk analysis by the client (bouwheer)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b1791cc18234c0bde984bcc9","quote":"Pneumatische boringen zijn ten allen tijde verboden voor werken in het openbaar domein, tenzij in\nuitzonderlijke omstandigheden, na onderling overleg en mits risico-analyse van de bouwheer."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Whoever carries out works in the Ghent public domain; the risk analysis for the exception is the client's (bouwheer).","evidenceIds":["e1"]},"action":{"text":"Do not use pneumatic borings for works in the public domain.","evidenceIds":["e1"]},"exceptions":[{"text":"Allowed only in exceptional circumstances, after mutual consultation and with a risk analysis by the client (bouwheer).","evidenceIds":["e1"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e2"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","LR5 improvement 2026-12-24: split from the compound record lk-678f460d-4a87-4236-9834-1980e42b62f7, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 32 and 39.1 with different actors, triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-678f460d-4a87-4236-9834-1980e42b62f7","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd

- inputSha256: `01133b4c0dcb8ac4b2a073ad9062d3fba598f5e88ae15ec7f50b3d98cce8dbd9`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-2c80f4f87d67fad0f638b61c (context), ghent-infrastructure-works-regulation-2021/p-4109fff44837f8ca864f4dcd (cited), ghent-infrastructure-works-regulation-2021/p-b8372c142e7e0d48167e6889 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd","kind":"deadline","title":"Ghent NINF regulation, art. 17.3: for an incomplete works request (not everything filed as described in art. 19), the City of Ghent reports this as soon as possible (target 2 weeks), and the assessment term starts only when the request is complete","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4109fff44837f8ca864f4dcd","quote":"Bij onvolledige vragen* (niet alles is ingediend zoals beschreven in art. 19) meldt de Stad Gent dit zo\nsnel mogelijk (streeftermijn is 2 weken). De beoordelingstermijn start pas als de vraag* vervolledigd\nis."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The City of Ghent, receiving an incomplete works request, and the applicant.","evidenceIds":["e1"]},"action":{"text":"The City reports an incomplete request as soon as possible; the assessment term starts only once the request is completed.","evidenceIds":["e1"]},"conditions":[{"text":"The request is incomplete when not everything was filed as described in art. 19.","evidenceIds":["e1"]}],"exceptions":[{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (network operators in which municipalities hold shares, which have the right to lay, maintain and operate distribution networks on the public domain and municipal roads of their participating municipalities), 'vraag'/'vragen' (request) is read as 'announcement of works' (art. 61, footnote *).","evidenceIds":["e2","e3"]}],"timing":[{"text":"As soon as possible, with a target of 2 weeks; the assessment term starts when the request is complete.","evidenceIds":["e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e4"]}],"quantities":[{"text":"2 weeks (target).","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Energy Decree art. 4.1.27, § 1, second paragraph is cited from the archived consolidated version 1445181 (from 9 April 2022); the Ghent footnote refers to the text as amended by art. 9 of the decree of 16 March 2012, and whether that earlier wording differs was not checked. Which network operators meet the municipal-shareholding condition is a fact not established here.","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","LR5 improvement 2026-12-24: split from the compound record lk-78b628dd-8992-4475-9c69-3af805912635, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 17 with different actors and triggers; this record states one of them. It adds the art. 61 footnote readings for network operators covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, and states only the bundled-request system that Ghent applies. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-78b628dd-8992-4475-9c69-3af805912635","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f

- inputSha256: `133d59f8e39f189e4c8c977e428f50fd96c1ca96bc7332106c01c2868928574b`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-4109fff44837f8ca864f4dcd (context), ghent-infrastructure-works-regulation-2021/p-b8372c142e7e0d48167e6889 (cited), ghent-infrastructure-works-regulation-2021/p-95bfec469df38ba967146870 (context), ghent-infrastructure-works-regulation-2021/p-706c9ad9c6a09b1497361087 (context), ghent-infrastructure-works-regulation-2021/p-26deffcd2207b7c4970d34f8 (cited), ghent-infrastructure-works-regulation-2021/p-c58db03dfcea82ce068862cb (context), flemish-energy-decree-2009/p-4b3641c70424770fe35bb2d6 (context), flemish-energy-decree-2009/p-f19bbe04f3a608980dd66e0b (cited), flemish-energy-decree-2009/p-087d19dd62d67cb0224086aa (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f","kind":"deadline","title":"Ghent NINF regulation, art. 17.3: works must start within one year after a positive answer of the City of Ghent; otherwise the utility company requests an extension or files a new request within the first year","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8372c142e7e0d48167e6889","quote":"De werken moeten starten binnen een jaar na een positief antwoord***. Zo niet moet het nutsbedrijf\nbinnen het eerste jaar een verlenging vragen* of een nieuwe vraag* indienen."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden\nde begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-f19bbe04f3a608980dd66e0b","versionId":"1445181","versionStart":"2022-04-09","versionEnd":"2999-12-31","quote":"In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-26deffcd2207b7c4970d34f8","quote":"***“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van\n08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) wordt\nhet begrip “antwoord***/antwoordt***” in deze code gelezen als “overleg/treedt in overleg”."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company that received a positive answer to its works request.","evidenceIds":["e1"]},"action":{"text":"Start the works within one year of the positive answer, or request an extension or file a new request within that first year.","evidenceIds":["e1"]},"exceptions":[{"text":"For utility companies covered by art. 4.1.27, § 1, second paragraph of the Energy Decree of 8 May 2009 (network operators in which municipalities hold shares, which have the right to lay, maintain and operate distribution networks on the public domain and municipal roads of their participating municipalities), 'vraag'/'vragen' (request) is read as 'announcement of works' (art. 61, footnote *). For those utility companies, 'antwoord'/'antwoordt' (answer) is read as 'overleg'/'treedt in overleg' (consultation), so for them the City's answer is a consultation (art. 61, footnote ***).","evidenceIds":["e2","e3","e4"]}],"timing":[{"text":"Within one year after the positive answer; the extension or new request is filed within the first year.","evidenceIds":["e1"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e5"]}],"quantities":[{"text":"One year.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Energy Decree art. 4.1.27, § 1, second paragraph is cited from the archived consolidated version 1445181 (from 9 April 2022); the Ghent footnote refers to the text as amended by art. 9 of the decree of 16 March 2012, and whether that earlier wording differs was not checked. Which network operators meet the municipal-shareholding condition is a fact not established here.","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","LR5 improvement 2026-12-24: split from the compound record lk-78b628dd-8992-4475-9c69-3af805912635, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of art. 17 with different actors and triggers; this record states one of them. It adds the art. 61 footnote readings for network operators covered by art. 4.1.27, § 1, second paragraph of the Energy Decree, and states only the bundled-request system that Ghent applies. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-78b628dd-8992-4475-9c69-3af805912635","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9

- inputSha256: `083d607e639cd44d37c8832b7d33fd4d588e91e6b98e26cbd1331973309ea90f`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (cited), ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (cited), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (context), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9","kind":"obligation","title":"Ghent NINF regulation, art. 28 (general execution rules): the contractor respects and keeps intact the infrastructure present (of utility companies, the road manager and third parties); existing sewers, utility lines, inspection pits and house connections stay intact and may be moved or adapted only with the prior permission of the owner or manager; directional stones, frames, street pots, covers and marker posts met are left in place or put back at the right level or coordinates; drainage is safeguarded at all times and gullies stay free, with particular attention when cleaning the road, storing material, dewatering and finishing the works; works follow the answer to the works request, the relevant SB 250 provisions and, in Ghent, any further conditions the City sets in the applicable permits","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"De aannemer respecteert de aanwezige infrastructuur (van de nutsbedrijven, van de"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Bestaande rioleringen en nutsleidingen (toezichts)putten en huisaansluitingen blijven intact. Het"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"verleggen of aanpassen ervan is slechts toegelaten mits voorafgaandelijke toelating van de eigenaar"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Als hij richtingstenen, omkaderingen, straatpotten, straatdeksels en aanduidingspalen ontmoet, dan"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"laat hij die op hun plaats of plaatst ze terug op het juiste niveau of volgens de juiste coördinaten,"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"Uit de meest recente versie van het SB 250 gelden alle relevante bepalingen. Voor zover niet anders"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6d7c6a72b01f5aaf54291b50","quote":"De werken dienen uitgevoerd te worden overeenkomstig alle in het antwoord*** op de vraag* voor"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-62f487df23fefa1bfcb408c2","quote":"Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-62f487df23fefa1bfcb408c2","quote":"Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The contractor carrying out utility or infrastructure works in Ghent.","evidenceIds":["e1"]},"action":{"text":"Keep existing infrastructure intact and drainage free during the works, and carry out the works under the conditions set.","evidenceIds":["e1","e2","e8"]},"conditions":[{"text":"Existing sewers, utility lines, (inspection) pits and house connections stay intact; moving or adapting them requires the prior permission of the owner or manager.","evidenceIds":["e2","e3"]},{"text":"Directional stones, frames, street pots, covers and marker posts encountered are left in place or put back at the right level or coordinates if they had to be removed temporarily.","evidenceIds":["e4","e5"]},{"text":"Drainage is safeguarded at all times and gullies kept free, with specific attention when cleaning the road, storing, dewatering, executing and finishing the works.","evidenceIds":["e8","e9"]},{"text":"All relevant provisions of the latest SB 250 apply unless agreed otherwise, and the works follow all modalities and conditions in the answer to the works request; the City may impose conditions not in the Code or deviating from it.","evidenceIds":["e6","e7","e10"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e11"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation; a company could keep these as standard work-order instructions for Ghent street works.","The SB 250 standard specification is still not archived (follow-up of 10 December 2026); its relevant provisions were not read.","LR5 improvement 2026-12-24: split into lk-073f965b-5781-45e3-93d2-c8779cd1e480 (protection of existing infrastructure and street fittings), lk-183630c5-a94a-4d04-82ee-8005ba758735 (drainage and gullies) and lk-04d5daca-752d-4658-b269-b0ad20372bf1 (execution under the works-request answer, the SB 250 and the permit conditions) after two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3); one review (claude-w25-rev-a) found the record compound. The original text is kept for history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"lifecycle":{"state":"SPLIT","reason":"Compound record joining independently amendable rules of Ghent NINF regulation art. 28: protection of existing infrastructure and street fittings, drainage and gullies, and execution under the works-request answer, the SB 250 and the conditions the City sets in the applicable permits; two blind Opus initial reviews (claude-w25-rev-a and claude-w25-rev-b, package lp-140d320578580442b110a2e3) reviewed it and claude-w25-rev-a asked for a split. Original meaning and history are kept. Successors: lk-073f965b-5781-45e3-93d2-c8779cd1e480 (infrastructure); lk-183630c5-a94a-4d04-82ee-8005ba758735 (drainage); lk-04d5daca-752d-4658-b269-b0ad20372bf1 (execution conditions).","successorIds":["lk-073f965b-5781-45e3-93d2-c8779cd1e480","lk-183630c5-a94a-4d04-82ee-8005ba758735","lk-04d5daca-752d-4658-b269-b0ad20372bf1"]}}
```

## lk-fc5dd063-d789-4b5c-b158-268183d4bd48

- inputSha256: `a7669e5c8493e0eda656ddfd902d7c4cb736ef940caec5a23cf8f689975a2d7d`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (context), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (cited), ghent-infrastructure-works-regulation-2021/p-62a490f95b10d816b2de4e54 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fc5dd063-d789-4b5c-b158-268183d4bd48","kind":"obligation","title":"Ghent NINF regulation, art. 39.1: in unpaved or semi-paved verges, a founded edge strip at least 30 cm wide, supported at the outer edge and at the same level as the verge, is laid around the cover","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"In onverharde of halfverharde bermen wordt rond het deksel een gefundeerde randstrook van\nminimaal 30 cm breed, gestut aan de buitenrand, en op hetzelfde niveau van de berm aangebracht."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The text is passive; it concerns whoever carries out the works in the Ghent public domain (the client and its contractor).","evidenceIds":["e1"]},"action":{"text":"Lay a founded edge strip around the cover.","evidenceIds":["e1"]},"conditions":[{"text":"In unpaved or semi-paved verges; the strip is at least 30 cm wide, supported at the outer edge and at the same level as the verge.","evidenceIds":["e1"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e2"]}],"quantities":[{"text":"Edge strip at least 30 cm wide.","evidenceIds":["e1"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","LR5 improvement 2026-12-24: split from the compound record lk-678f460d-4a87-4236-9834-1980e42b62f7, which two blind Opus initial reviews (claude-w25-rev-a and -b) found joined separately amendable rules of arts. 32 and 39.1 with different actors, triggers and exceptions; this record states one of them. The original keeps its text and history.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-678f460d-4a87-4236-9834-1980e42b62f7","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-40ebc12a29a94fcbca3a6684 (context by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-855b1645-f8f7-405f-9fce-d3b1e94733e5, lk-fc5dd063-d789-4b5c-b158-268183d4bd48)

```text
Het nutsbedrijf / de opdrachtgever verwijdert minstens tweemaal per week de niet-herbruikbare
materialen van het openbaar domein, tenzij andersluidende afspraken werden gemaakt op het
voorafgaandelijk overleg. Sowieso moet het openbaar domein in het weekend en in vakantieperiodes
vrij zijn van niet herbruikbare materialen. Op sommige plaatsen in de Stad Gent, zoals bijvoorbeeld
in het centrum, of bij bepaalde gebeurtenissen of manifestaties, zoals bijvoorbeeld een markt of een
optreden, kan de Stad Gent verplichten dat de niet-herbruikbare materialen afkomstig van de
opbraak met een hogere frequentie, of zelfs dagelijks van het openbaar domein wordt verwijderd.
Bij vaststelling van stockage die niet voldoet aan de regels kan de Stad Gent de opdrachtgever
aanmanen om de stockage te verwijderen en hiervoor een termijn opleggen. Als de stockage na de
opgelegde termijn niet is verwijderd, dan kan de Stad Gent de stockage ambtshalve laten verwijderen
en de kosten (inclusief administratieve kosten) verhalen op de opdrachtgever. In het geval van een
acuut veiligheidsprobleem kan de Stad Gent de stockage onmiddellijk ambtshalve laten verwijderen.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (inclusief datum)
als bewijs.
```

### ghent-infrastructure-works-regulation-2021 p-b8cc7d3dc0d64284db57099c (cited by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-855b1645-f8f7-405f-9fce-d3b1e94733e5, lk-fc5dd063-d789-4b5c-b158-268183d4bd48)

```text
Artikel 39. Schade
39.1. Preventie van schade
Interpretatieve nota Stad Gent
De regels van de kunst omvatten een te volgen werkwijze volgens Europese of Belgische wetgeving,
reglementering en normen, technische specificaties, technische voorlichtingen, referentiebestekken en/of
ambachtelijke gewoonten. Aannemers moeten zich regelmatig informeren omtrent de evolutie van de regels
van de kunst en de concrete verwoording ervan in referentiedocumenten.
Reglement over infrastructuur- en nutswerken in Gent - pag 38 van 56
De aannemer neemt gepaste maatregelen om schade te voorkomen. Hierbij wordt o.a. ook aandacht
besteed aan bomen, groenvoorzieningen en andere beplantingen, huisaansluitingen van de riolering,
verkeerslussen, …
Bij aanleg van ondergrondse kabels en leidingen wordt een dekking voorzien van minimaal 60 cm,
tenzij expliciete uitzondering voorzien is in de wetgeving of tenzij de Stad Gent na vraag* van de
opdrachtgever toestemming geeft voor uitzondering. Bij huisaansluitingen wordt er gewerkt volgens
de regels van de kunst.
In onverharde of halfverharde bermen wordt rond het deksel een gefundeerde randstrook van
minimaal 30 cm breed, gestut aan de buitenrand, en op hetzelfde niveau van de berm aangebracht.
39.2. Schade aan en in het openbaar domein
Alle schade aan het openbaar domein en aan gemeentelijke installaties, groenvoorzieningen,
meubilair, ondergrondse infrastructuur, … in het openbaar domein die wordt veroorzaakt door de
```

### ghent-infrastructure-works-regulation-2021 p-62a490f95b10d816b2de4e54 (context by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-855b1645-f8f7-405f-9fce-d3b1e94733e5, lk-fc5dd063-d789-4b5c-b158-268183d4bd48)

```text
uitvoering van de werken vanaf de aanvang tot de voorlopige oplevering wordt onmiddellijk gemeld.
Ze wordt onmiddellijk ter plaatse beveiligd in afwachting van een herstelling door het nutsbedrijf /
de opdrachtgever in overleg met de Stad Gent.
Tijdens de kantooruren wordt de schade onmiddellijk gemeld aan de contactpersoon van de Stad
Gent voor het betreffende werk. Buiten de kantooruren en indien de veiligheid in het gedrang komt
gebeurt deze melding onmiddellijk bij de contactpersoon van de Stad Gent (indien bereikbaar) en bij
de wachtdienst van de politie. Ten laatste op de eerstvolgende werkdag contacteert het nutsbedrijf/
de opdrachtgever de contactpersoon van de Stad Gent.
Als de schade een gevaar vormt voor de openbare veiligheid, dan beveiligt de opdrachtgever (zijn
aangestelde) het werk onmiddellijk, wordt noodzakelijke signalisatie aangebracht binnen de
termijnen zoals beschreven in art. 21 en voert de opdrachtgever (zijn aangestelde) de herstelling in
overleg zo snel mogelijk uit. In de andere gevallen (indien geen gevaar voor de openbare veiligheid)
start de opdrachtgever de herstellingen binnen de vijf werkdagen. Bij ontstentenis van genomen
maatregelen en na ingebrekestelling kan de Stad Gent van ambtswege maatregelen treffen en de
kosten (incl. administratieve en personeelskosten) verhalen op het/de in gebreke gebleven
(nuts)bedrijf/ opdrachtgever
Het herstel van door de werken veroorzaakte schade en de vervanging van alle door de werken
beschadigde materialen gebeurt op kosten van de opdrachtgever.
In het geval van schade aan beplanting en bomen in het openbaar domein ten gevolge van de werken
wordt op vraag van de Stad Gent en op kosten van de opdrachtgever een waardebepaling gedaan
```

### ghent-infrastructure-works-regulation-2021 p-706c9ad9c6a09b1497361087 (context by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
kabels en leidingen (KLIP-decreet), Inforum 228349
K.B. 25.01.2001 betreffende de tijdelijke of mobiele bouwplaatsen, Inforum 167859
M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de openbare
weg, Inforum 151617
Wet 04.08.1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, Inforum
103512
Wet 21.03.1991 betreffende de hervorming van sommige economische overheidsbedrijven, Inforum
13570, artikel 97 en volgende
K.B. 21.09.1988 betreffende de voorschriften en de verplichtingen van raadpleging en informatie bij
het uitvoeren van werken in de nabijheid van installaties van vervoer van gasachtige en andere
producten door middel van leidingen, Inforum 207046.
Wet 12.04.1965 betreffende het vervoer van gasachtige producten en andere door middel van
leidingen, Inforum 27510
Wet 06.04.1960 betreffende de uitvoering van bouwwerken, Inforum 299757
Wet 17.01.1938 tot regeling van het gebruik door de openbare besturen, de verenigingen van
gemeenten en concessiehouders van openbare diensten of van diensten van openbaar nut, van de
openbare domeinen van de Staat, van de provinciën en van de gemeenten, voor het aanleggen en
het onderhouden van leidingen en inzonderheid van gas- en waterleidingen, Inforum 27492
Wet 10.03.1925 op de elektriciteitsvoorziening, Inforum 27439
```

### ghent-infrastructure-works-regulation-2021 p-26deffcd2207b7c4970d34f8 (cited by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
Artikel 61. Voetnoten – relevante wetgeving met nood tot duiding
*“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van
08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) worden
de begrippen “vraag*, vragen*” in deze code gelezen als “aankondiging van werken”.
**“Bij gebreke aan een beslissing in onderling overleg binnen een redelijke termijn, hebben de
nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van 08.05.2009
(Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) alsnog de
mogelijkheid om de datum waarop de aangekondigde werken zullen starten over te maken aan de
Reglement over infrastructuur- en nutswerken in Gent - pag 48 van 56
Stad Gent. Bij de bepaling van deze startdatum trachten zij zoveel als mogelijk rekening te houden
met de verzuchtingen van de Stad Gent.”
***“Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van
08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) wordt
het begrip “antwoord***/antwoordt***” in deze code gelezen als “overleg/treedt in overleg”.
**** Voor de nutsbedrijven die gevat zijn door artikel 4.1.27 §1 tweede lid van het decreet van
08.05.2009 (Energiedecreet) (zoals gewijzigd door artikel 9 van het decreet van 16.03.2012) wordt dit
```

### ghent-infrastructure-works-regulation-2021 p-c58db03dfcea82ce068862cb (context by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
artikel 18.1 gelezen als volgt:
Om werken categorie 3 of dringende werken te mogen uitvoeren op het openbaar domein, beschikt
het nutsbedrijf over een algemene toelating**** voor dergelijke werken van de Stad Gent.
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3, lk-855b1645-f8f7-405f-9fce-d3b1e94733e5, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-d95602e9-88c4-40d0-b289-8cebcf422c42, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f, lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9, lk-fc5dd063-d789-4b5c-b158-268183d4bd48)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3, lk-855b1645-f8f7-405f-9fce-d3b1e94733e5, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-d95602e9-88c4-40d0-b289-8cebcf422c42, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f, lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9, lk-fc5dd063-d789-4b5c-b158-268183d4bd48)

```text
Artikel 69. Inwerkingtreding en overgangsbepalingen
Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating
voor bepaalde nuts- en infrastructuurwerken en signalisatie). Het college van burgemeester en
schepenen bepaalt wanneer dit hoofdstuk in werking treedt en kan hierbij overgangsbepalingen
vaststellen (bvb. in relatie tot de verwachte wijziging van het decreet van 4 april 2014 houdende de
uitwisseling van informatie over een inname van het openbaar domein in het Vlaamse Gewest
(GIPOD-decreet) en de uitbreiding van het digitale GIPOD-systeem)
De vergunningen voor nuts- en infrastructuurwerken verleend vóór de inwerkingtreding van dit
reglement blijven geldig, tenzij het noodzakelijk is om hierover een nieuwe beslissing te nemen. De
Stad Gent streeft in dat geval naar een maximale continuïteit voor eerder vergunde werken die reeds
in uitvoering of concreet gepland zijn.
Tweejaarlijks wordt de werking van dit reglement geëvalueerd.
(einde reglement)
Reglement over infrastructuur- en nutswerken in Gent - pag 52 van 56
Reglement over infrastructuur- en nutswerken in Gent - pag 53 van 56
Bijlage
Overzicht van bijkomende bepalingen per artikel
Afdeling 1: Algemene bepalingen
1. Voorwerp van de code Interpretatieve nota
2. Doel van de code Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-08ca0413-c76e-4895-a19a-2ace8dc20689, lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3, lk-855b1645-f8f7-405f-9fce-d3b1e94733e5, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-d95602e9-88c4-40d0-b289-8cebcf422c42, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f, lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9, lk-fc5dd063-d789-4b5c-b158-268183d4bd48)

```text
3. Wettelijk en statutair kader Interpretatieve nota
4. Naleving van de code Aanvullende bepaling
5. Sperperiode Aanvullende bepaling
6. Installaties Aanvullende bepaling
7. Overdracht Interpretatieve nota
8. Contactpersoon van de Stad Gent Interpretatieve nota
9. Toezichter en/of contactpersoon van de opdrachtgever Interpretatieve nota
Afdeling 2: Planning, coördinatie en studie van de werken Interpretatieve nota
10. Meerjarenplanning Deels afwijkende bepaling
11. Jaarplanning van werken met het (nuts)bedrijf als opdrachtgever
12. Jaarplanning van werken met de Stad Gent als opdrachtgever
13. Coördinatie en studie van een werk
14. Coördinatie en studie van een louter nutswerk
15. Coördinatie en studie van een werk andere dan loutere nutswerken met de Stad Interpretatieve nota
Gent als opdrachtgever (bouwheer) Deels afwijkende bepaling
16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan
de Stad Gent als (mede)opdrachtgever
Afdeling 3: Vraag* voor werken, algemene toelating voor werken en melding van
werken
Interpretatieve nota
```

### ghent-infrastructure-works-regulation-2021 p-4109fff44837f8ca864f4dcd (cited by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
III.3.3.29 TRDE) of urgentie inroept in haar vraag*, houdt de Stad Gent de beoordelingsperiode zo
kort mogelijk.
17.3. Afspraken die gelden voor beide systemen om vragen* voor werken in te dienen
Bij onvolledige vragen* (niet alles is ingediend zoals beschreven in art. 19) meldt de Stad Gent dit zo
snel mogelijk (streeftermijn is 2 weken). De beoordelingstermijn start pas als de vraag* vervolledigd
is.
In haar antwoord*** vermeldt de Stad Gent de coördinaten van haar contactpersoon en kan de Stad
Gent onder meer opnemen:
1. Een beoordeling of het werk al dan niet in een sperperiode valt en of het dus al dan niet mag
uitgevoerd worden (volgens art. 5)
2. Een tijdsvenster voor de uitvoering van de werken. Dit tijdsvenster en het tijdsvenster in de
signalisatievergunning (zodra gekend) worden op elkaar afgestemd.
3. Bijzondere voorwaarden voor de uitvoering van de werken voor zover bijzondere omstandigheden
dit vereisen.
4. Een tijdelijk verbod voor uitvoering van werken indien de uitvoering van het werk wordt gevraagd
in een periode of zone van de lijst die de Stad Gent hiervoor jaarlijks opmaakt (art. 23). Alle
antwoorden*** op de vraag* voor werken zijn onder voorbehoud van andere werken of periodes
of zones op deze lijst.
5. Afspraken rond de fasering van de werken
6. Specifieke voorwaarden inzake start van de werken
```

### ghent-infrastructure-works-regulation-2021 p-b8372c142e7e0d48167e6889 (cited by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
7. Afspraken over het al dan niet gelijktijdig werken aan één of beide zijden (pare en onpare zijde)
van de straat
8. Voorwaarden over herstel over de volledige breedte indien dit vereist is volgens het SB 250 of in
het geval van werken in de sperperiode van 5 jaar (art 37.1).
9. Specifieke voorwaarden voor (tijdelijk) herstel als een specifieke situatie dit vereist
10. In het geval van bestaande specifieke materialen: afspraken over gespecialiseerd herstel
11. Specifieke technische bepalingen voortbouwend op het SB 250 als een specifieke situatie dit
vereist (art. 3 en art 37.1)
12. Specifieke ‘minder hinder’ voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden (art. 34.1)
13. Specifieke voorwaarden naar communicatie in overleg (zie art. 26)
14. De afspraak om uitgenodigd te worden op de werfvergaderingen van een werk
De werken moeten starten binnen een jaar na een positief antwoord***. Zo niet moet het nutsbedrijf
binnen het eerste jaar een verlenging vragen* of een nieuwe vraag* indienen.
Het nutsbedrijf meldt iedere wijziging t.o.v. de oorspronkelijke vraag* aan de Stad Gent. De Stad Gent
kan verplichten dat het nutsbedrijf een nieuwe vraag* moet indienen.
```

### ghent-infrastructure-works-regulation-2021 p-95bfec469df38ba967146870 (context by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
Artikel 18. Algemene toelating voor en melding van werken
Afwijkende bepaling Stad Gent
Reglement over infrastructuur- en nutswerken in Gent - pag 18 van 56
Dit artikel is niet van toepassing in de Stad Gent. De algemene toelating voor werken en het melden van werken
wordt geregeld in Hoofdstuk III van dit reglement (Jaartoelating voor bepaalde nuts- en infrastructuurwerken
en signalisatie).
18.1. Algemene toelating voor werken ****
(…)
18.2. Melding van werken die onder de algemene toelating vallen
(…)
```

### flemish-energy-decree-2009 p-4b3641c70424770fe35bb2d6 (context by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
Met uitzondering van de uitoefening van de rechten, vermeld in artikel 4.1.23, § 3/1, kan de uitoefening door de netbeheerder van de rechten, vermeld in artikel 4.1.23, de eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed niet hinderen in zijn recht van omheinen, afbreken, verbouwen, herstellen of bouwen.
Als de eigenaar, pachter, domeinbeheerder of houder van een zakelijk recht een dergelijk recht, als vermeld in het eerste lid, wil uitoefenen, dan moet de netbeheerder de ondergrondse lijnen of leidingen, de bovengrondse lijnen en de steunen die geplaatst zijn op de onbebouwde grond, wegnemen, verplaatsen of aanpassen, voor zover deze de uitvoering van de rechten, vermeld in het eerste lid, hinderen. De eigenaar, pachter, domeinbeheerder of de houder van een zakelijk recht op het bewuste onroerend goed bezorgt de betrokken netbeheerder dat verzoek minstens zes maanden voor de geplande start van de werken.
De kosten voor het wegnemen, verplaatsen of aanpassen zijn ten laste van de betrokken netbeheerder.
De betrokken netbeheerder kan die kosten terugvorderen van respectievelijk de eigenaar, pachter, domeinbeheerder of van de houder van een zakelijk recht als die nog niet gestart is met de werken binnen een termijn van drie jaar na het verzoek tot wegneming, verplaatsing of aanpassing.
```

### flemish-energy-decree-2009 p-f19bbe04f3a608980dd66e0b (cited by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
§ 1. De netbeheerder heeft het recht het openbaar domein en de gemeentewegen te gebruiken voor de aanleg en het onderhoud van aardgasleidingen en elektrische lijnen boven of onder het openbaar domein, de gemeentewegen, en de bijbehorende uitrustingen, als hij over een voorafgaandelijke domeintoelating van de domeinbeheerder beschikt. Daarbij gelden de voorwaarden die de domeinbeheerder nuttig acht bij de verlening van de domeintoelating.
In afwijking van het eerste lid en onverminderd de bepalingen van artikel 4.1.28 hebben de netbeheerders, waarvan de gemeenten enerzijds geheel of gedeeltelijk en anderzijds rechtstreeks of onrechtstreeks aandeelhouder zijn, het recht om op het openbaar domein en de gemeentewegen die beheerd worden door een van hun deelnemende gemeenten, distributienetten aan te leggen, te onderhouden en uit te baten.
```

### flemish-energy-decree-2009 p-087d19dd62d67cb0224086aa (context by lk-47ded14e-2d6d-4b5b-8d4b-5e7635704d25, lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd, lk-f0d8236f-edae-4cf4-8ee4-936730c51f1f)

```text
§ 2. In afwijking van de procedure, vermeld in paragraaf 1, wordt, als voor de geplande werkzaamheden, vermeld in paragraaf 1, zowel een domeintoelating als een omgevingsvergunning voor stedenbouwkundige handelingen nodig is, de aanvraag tot het verkrijgen van een domeintoelating samengevoegd met de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen. Beide aanvragen worden samen ingediend bij het vergunningverlenende bestuursorgaan.
Het vergunningverlenende bestuursorgaan verzoekt binnen tien dagen na de ontvangst van de aanvraag elke domeinbeheerder van de gemeentewegen of elke domeinbeheerder op het openbaar domein van wie het geplande traject loopt of de werkzaamheden gepland zijn om een domeintoelating, als vermeld in paragraaf 1, te verlenen of af te wijzen. De door het verzoek gevatte domeinbeheerders brengen hun beslissing ter kennis van het vergunningverlenende bestuursorgaan, rekening houdend met volgende regelingen :
1° indien de vergunningsaanvraag onderworpen is aan een openbaar onderzoek, voorzien in het decreet van 25 april 2014 betreffende de omgevingsvergunning, wordt de beslissing ter kennis gebracht aan het vergunningverlenende bestuursorgaan binnen een termijn van dertig dagen, die ingaat de dag na deze waarop het openbaar onderzoek werd afgesloten;
2° in alle andere gevallen, wordt de beslissing ter kennis gebracht binnen een termijn van dertig dagen, ingaand de dag na deze van de ontvangst van het verzoek. Deze termijn kan door de domeinbeheerder eenmalig gemotiveerd worden verlengd met vijftien dagen.
Als de domeinbeheerder binnen de termijn, vermeld in het tweede lid, geen beslissing neemt, wordt de aanvraag tot het verkrijgen van de domeintoelating geacht te zijn toegestaan.
De beslissingen over het al dan niet verlenen van de domeintoelatingen en de omgevingsvergunning worden door het vergunningverlenende bestuursorgaan ter kennis gebracht van de aanvrager met een aangetekende brief of enige andere vorm van beveiligde zending, vermeld in artikel 2, 2°, van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### ghent-infrastructure-works-regulation-2021 p-a82c3bf9e1480eeaedcb3d04 (cited by lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d)

```text
Artikel 17. Vraag* voor werken
Interpretatieve nota Stad Gent
De Stad Gent hanteert in het kader van de beslissing over de vraag voor werken, zoals bedoeld in de Code, ook
de termen ‘reservatievergunning’ of ’domeintoelating’. Het gaat dan over de beslissing van het college van
burgemeester en schepenen over de vraag om op het openbaar domein van de Stad Gent, in een bepaalde
periode, bepaalde nuts- of infrastructuurwerken te mogen uitvoeren. Afhankelijk van deze beslissing, kunnen de
werken vervolgens concreet ingepland worden en zal de uitvoerder de nodige
signalisatie/uitvoeringsvergunning aanvragen of eventueel gebruik maken van een jaartoelating, voor zover het
NINF-reglement dit toelaat.
De bevoegde dienst is de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte (IPR).
Aanvullende bepaling Stad Gent
De Stad Gent past het systeem van de gebundelde digitale aanvraag toe. Hierbij dient maximaal gestreefd te
worden naar synergie en coördinatie tussen verschillende nuts- en/of infrastructuurwerken. De redenen van een
vastgesteld gebrek aan synergie en coördinatie zijn op eenvoudig verzoek te motiveren door de betrokken
partij(en).
Onverminderd de ter zake geldende rechten en verplichtingen voor nutsmaatschappijen, behoudt de Stad Gent
zich in het kader van het NINF-reglement en het minderhinder-beleid het recht voor om specifieke voorwaarden
Reglement over infrastructuur- en nutswerken in Gent - pag 16 van 56
verbinden aan de domeintoelating/reservatievergunning, alsook om te weigeren of bepalen dat de
aangevraagde werken in een bepaalde periode worden uitgevoerd.
```

### ghent-infrastructure-works-regulation-2021 p-658c9df2648bbe28862d33cc (cited by lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d)

```text
Vooraleer onderstaande werken uit te voeren op het openbaar domein of aan gemeentelijke
infrastructuur legt het nutsbedrijf de uitvoering van de werken voor aan de Stad Gent:
• Categorie 1 (inclusief overkoppelingen)
• Categorie 2 (inclusief overkoppelingen)
• Specifiek werk
De inhoud van de vraag* is beschreven in art. 19.
Er bestaan 2 systemen om een vraag* in te dienen: 1) ‘gebundelde digitale vraag*’ of 2) ‘individuele
vraag*’’. Elke gemeente kiest één van beide systemen
Het systeem van de ‘gebundelde digitale vraag*’ kan ingaan voor steden en gemeenten die voor dit
systeem kiezen.
17.1. Gebundelde digitale vraag*
De opdrachtgever dient de vraag* digitaal (bijvoorbeeld per mail) in ten vroegste na het verstrijken
van de antwoordtermijn (tien werkdagen – art.13.2) voor de synergie-aanvraag in GIPOD.
Als er andere opdrachtgevers positief reageerden op de synergie-aanvraag, dan dienen de
opdrachtgevers de vraag* digitaal en gebundeld in. De verschillende vragen* van elke opdrachtgever
in het synergiewerk worden in één bundel aan de Stad Gent overgemaakt.
De Stad Gent antwoordt*** ten laatste binnen 6 weken vanaf de dag waarop de vraag* werd
ingediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om
andere redenen (volgens het Decreet Lokaal Bestuur) een beslissing voorleggen aan de
gemeenteraad, dan kan ze deze termijn verlengen. Ze houdt hierbij rekening met de wettelijke
```

### ghent-infrastructure-works-regulation-2021 p-2c80f4f87d67fad0f638b61c (cited by lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d, lk-e4ef145b-5a6b-4071-a66b-addb9dbb54fd)

```text
termijnen en ze meldt dit binnen de 6 weken.
De Stad Gent geeft op een gebundelde vraag* een antwoord*** dat ze bezorgt aan elke
opdrachtgever die meegaat in het synergie-werk.
Als na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact
op met de Stad Gent om in onderling overleg te beslissen over de startdatum**.
Voor de klantaanvragen waarvoor het nutsbedrijf een wettelijke termijn (art. III.3.3.23 TRDG en
III.3.3.29 TRDE) of urgentie inroept in haar vraag*, houdt de Stad Gent de beoordelingsperiode zo
kort mogelijk.
17.2. Individuele vraag*
Elke opdrachtgever dient de vraag* digitaal (of op papier als de Stad Gent dit vraagt) in zonder te
wachten op het resultaat van de synergie-aanvraag.
De Stad Gent antwoordt*** ten laatste binnen 2 maanden vanaf de dag waarop de vraag* werd
ingediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om
andere redenen (volgens het Decreet Lokaal Bestuur) een beslissing voorleggen aan de
gemeenteraad, dan kan ze deze termijn verlengen. Ze houdt hierbij rekening met de wettelijke
termijnen en ze meldt dit binnen de 6 weken.
Als na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact
op met de Stad Gent om in onderling overleg te beslissen over de startdatum**.
Reglement over infrastructuur- en nutswerken in Gent - pag 17 van 56
Voor de klantaanvragen waarvoor het nutsbedrijf een wettelijke termijn (art. III.3.3.23 TRDG en
```

### ghent-infrastructure-works-regulation-2021 p-64a74abaa1357db01a8d1188 (context by lk-5b269d5c-f4ac-4d0b-b83f-c532d770cc47, lk-d838f2d2-3ebc-4572-8d4b-c67ffa73263d)

```text
Artikel 16. Coördinatie en studie van een gecombineerd werk met een andere instantie dan de Stad
Gent als (mede)opdrachtgever
Bij werken andere dan nutswerken met een andere instantie dan de Stad Gent als
(mede)opdrachtgever (De Lijn, Aquafin, rioolbeheerder, …) wordt een van de instanties aangesteld
als bouwheer. In regel trekt de bouwheer de coördinatie en studie. Art. 15 is van toepassing waarbij
de vermelding “de Stad Gent” moet vervangen worden door bouwheer. Tenzij anders geldende
afspraken werden gemaakt.
De nutsbedrijven worden in kennis gesteld van bepalingen in de samenwerkingsovereenkomst die
hierop zouden afwijken.
Afdeling 3. Vraag* voor werken, algemene toelating voor werken en melding van
werken
```

### ghent-infrastructure-works-regulation-2021 p-171393f550d1f238da220974 (context by lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3, lk-d95602e9-88c4-40d0-b289-8cebcf422c42)

```text
Artikel 31. Keuringen en beproevingen
Nutsbedrijven / opdrachtgevers moeten een systematiek hebben om alle werken van hun aannemers
in het openbaar domein steekproefsgewijs te controleren door middel van verdichtingsproeven. De
Stad Gent kan die systematiek opvragen en indien daar aanleiding toe is in overleg bijsturen.
De Stad Gent moet het toepassen van de systematiek steeds kunnen controleren onder meer met
beschikbare resultaten van proeven.
Als de Stad Gent dit vraagt voor werken van categorie 1 en 2 en specifieke werken die per
uitzondering worden toegestaan in de waarborgperiode en sperperiode van werken met nieuwe
bovenbouw, dan voert de opdrachtgever alle proeven zoals opgenomen in het SB 250 uit, op eigen
kosten. De opdrachtgever moet de Stad Gent uitnodigen voor proeven op werken zoals beschreven
in deze alinea.
De Stad Gent kan vragen om uitgenodigd te worden bij proeven op bepaalde werken. De
opdrachtgever kan hierop ingaan.
De Stad Gent kan beslissen om in eigen opdracht extra beproevingen te doen. Dan is de kost voor de
Stad Gent, tenzij de proef slecht herstel aan het licht brengt. In dat laatste geval is de kost voor de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-b1791cc18234c0bde984bcc9 (cited by lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3, lk-d95602e9-88c4-40d0-b289-8cebcf422c42)

```text
Artikel 32. Boringen
Boringen in langsrichting kunnen enkel worden toegestaan mits de Stad Gent toestemming geeft.
Pneumatische boringen zijn ten allen tijde verboden voor werken in het openbaar domein, tenzij in
uitzonderlijke omstandigheden, na onderling overleg en mits risico-analyse van de bouwheer.
```

### ghent-infrastructure-works-regulation-2021 p-7dc7c2dcf124da8d3150385f (context by lk-6a7495ff-4054-499e-8a26-ba698dc3c3c3, lk-d95602e9-88c4-40d0-b289-8cebcf422c42)

```text
Artikel 33. Definitief buiten dienst gestelde leidingen
In het geval van werken met de Stad Gent als bouwheer of medeopdrachtgever voorziet de betrokken
kabel- en leidingbeheerder om alle bij de studiefase gekende definitief buiten dienst gestelde
leidingen, die door de werkzaamheden zichtbaar worden in een gegraven sleuf of ander grondwerk
van de geplande werken van de bouwheer of medeopdrachtgever te verwijderen. Dit geldt ook voor
Reglement over infrastructuur- en nutswerken in Gent - pag 31 van 56
loutere nutswerken met louter nutsbedrijven als opdrachtgever als door het verwijderen het
uitwijken naar de rijweg kan vermeden worden.
Het knippen en verwijderen gebeurt steeds in opdracht en op kosten van de betrokken kabel- en
leidingbeheerder.
Tijdens de uitvoering van de werken wordt nagegaan of de verwijdering effectief kan plaatsvinden.
Bijvoorbeeld: als een leiding vrijkomt omdat andere leidingen verplaatst moeten worden, dan kan
verwijdering wel. Als er echter leidingen louter en alleen verplaatst moeten worden om een definitief
buitendienst gestelde leiding te verwijderen, dan geldt deze regeling niet. Er kunnen specifieke
afspraken over gemaakt worden.
Dit geldt ook voor recent definitief buitendienst gestelde leidingen die vrij komen te liggen als er
omwille van het werk nog eens gegraven moet worden.
Ingeval van de aanwezigheid van leidingen waarvan de beheerder niet gekend is en indien deze
leidingen de werken hindert, dan nodigt de uitvoerder van de werken en de opdrachtgever van het
werk alle leidingenbeheerders die geregistreerd zijn in KLIP en KLIM in de werkzone uit om ten laatste
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
Artikel 28. Algemene bepalingen bij de uitvoering van de werken
Aanvullende bepaling Stad Gent
Naast de bepalingen van het NINF-reglement en andere geldende reglementering, worden de voorwaarden voor
de uitvoering van nuts- en infrastructuurwerken vastgesteld in de toepasselijke vergunning(en):
domeintoelating/reservatievergunning, signalisatievergunning/uitvoeringsvergunning, jaartoelating. In het
kader van haar minderhinder-beleid, kan de Stad Gent steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden.
Er gebeurt geen werftransport met tractoren binnen de bebouwde kom, in schoolomgevingen en op
schoolfietsroutes.
In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en
einduren van de scholen, zoals nader bepaald onder artikel 29. Het werftransport maakt zoveel mogelijk gebruik
van het hoger wegennet. Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid
van transport over water overwogen worden. Als het om een watergebonden werf gaat, toont de opdrachtgever
de feitelijke onmogelijkheid van watertransport (of werfinrichting) aan.
Bij laad- en losbewegingen op de rijweg wordt steeds maximaal aandacht gegeven aan een voldoende en veilige
doorgang voor voetgangers en fietsers;
Werfroutes worden zo proper mogelijk gehouden, o.m. door afdekking van ladingen die veel stofhinder kunnen
geven, conform artikel 45 van het KB van 1/12/1975.
De aannemer handelt volgens de gemaakte afspraken op de coördinatievergadering en respecteert
```

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (cited by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
alle bepalingen van deze code. Deze bepalingen uit de code worden zoveel als mogelijk afgestemd
met de ‘Praktische leidraad voor werken in de omgeving van nutsinfrastructuur op het openbare
domein in Vlaanderen’.
Uit de meest recente versie van het SB 250 gelden alle relevante bepalingen. Voor zover niet anders
afgesproken.
De werken dienen uitgevoerd te worden overeenkomstig alle in het antwoord*** op de vraag* voor
een werk gestipuleerde uitvoeringsmodaliteiten en voorwaarden.
Op de werf moet er steeds iemand aanwezig zijn die Nederlands spreekt.
Reglement over infrastructuur- en nutswerken in Gent - pag 29 van 56
Voor werken categorie 1 is een dagboek van de werken steeds ter inzage op de werf.
De aannemer respecteert de aanwezige infrastructuur (van de nutsbedrijven, van de
domeinbeheerder, van derden, …) en houdt deze intact.
Bestaande rioleringen en nutsleidingen (toezichts)putten en huisaansluitingen blijven intact. Het
verleggen of aanpassen ervan is slechts toegelaten mits voorafgaandelijke toelating van de eigenaar
en/of beheerder.
Als hij richtingstenen, omkaderingen, straatpotten, straatdeksels en aanduidingspalen ontmoet, dan
laat hij die op hun plaats of plaatst ze terug op het juiste niveau of volgens de juiste coördinaten,
vermeld op de aanduidingsplaat, indien het voor de uitvoering van de werken noodzakelijk was ze
tijdelijk te verwijderen. De omkaderingen (ook onderkaders) en straatpotten worden zodanig
geplaatst, dat een normale bediening van de toestellen gewaarborgd is. Ontmoet hij problemen met
```

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (cited by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-b285d69e351670c4c9e74b50 (context by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
Artikel 29. Uren voor uitvoering van de werken
Aanvullende bepaling Stad Gent
De uren waarop gewerkt mag worden kunnen beperkt worden door de Stad Gent en kunnen zo nodig op basis
van een gemotiveerde aanvraag ook uitgebreid worden.
Het opstarten van werken (inclusief het plaatsen van de nodige signalisatie) gebeurt buiten de spitsuren, tenzij
op locaties waar de opstart geen verkeershinder veroorzaakt. Hierbij moet rekening gehouden worden met de
redelijkerwijze te verwachten ochtend- en avondspitsuren (doorgaans tussen 7u00 – 9u00 en 16u30 – 18u30).
In schoolomgevingen en op belangrijke schoolfietsroutes worden werftransporten vermeden tijden de begin- en
einduren van de scholen (d.i. op schooldagen tussen 7u30 en 8u30, tussen 15u30 en 16u30 uur en op woensdag
tussen 11u30 en 12u30). Uitzonderlijk kan hiervan afgeweken worden mits akkoord van de Stad Gent na
voorafgaande bespreking met de bevoegde dienst en mits de nodige flankerende maatregelen om de veiligheid
van voetgangers en fietsers te garanderen.
Belevering van werven tussen 22u00 en 6u00 en uitvoering van werken buiten de normale uren (zoals
nachtwerk) is enkel mogelijk met de nodige voorafgaande toelating overeenkomstig de politiereglementering
van de Stad Gent.
Er wordt slechts gewerkt op werkdagen (art. 59) tussen 7 en 18 uur. Dit geldt voor alle activiteiten
die direct of indirect met het werk verbonden zijn zoals leveringen, transporten, werfinrichting e.d.
Hiervan kan alleen afgeweken worden als er toestemming is van de Stad Gent. Deze verplichting geldt
algemeen met uitzondering van dringende werken en klantaansluitingen categorie 3.
Klantaansluitingen categorie 3 mogen ook op zaterdag tussen 7 en 18 uur.
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-f91991fb-abaa-4f61-a44e-2a7a5a3720b9)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

