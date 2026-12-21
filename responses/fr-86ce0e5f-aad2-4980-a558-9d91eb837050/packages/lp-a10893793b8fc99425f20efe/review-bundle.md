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
  "seconds": 12.7,
  "detail": "run by the remote factory executor at 44f4f2656acb03b560a677d22f9515e901b50960"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at 44f4f2656acb03b560a677d22f9515e901b50960"
 }
]
```

## lk-43f2f1b0-24a0-4b20-983a-9f331671229f

- inputSha256: `3833893453dbef7ede4655d3fdcbaf31310544f9d7d67003bf6f637d98e03994`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (context), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (cited), ghent-infrastructure-works-regulation-2021/p-50ecfa17794aec7337e7f871 (cited), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-43f2f1b0-24a0-4b20-983a-9f331671229f","kind":"reference","title":"Ghent NINF regulation, art. 66, §§ 3-4 (chapter III): the information duties of arts. 26.2 and 26.3 apply to works under an annual authorisation unless the college sets other conditions in it, and the general rules on execution of works (art. 28), working hours (art. 29) and site safety, hindrance-reduction and accessibility (art. 34) must also be strictly observed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-091a92886ab9536122b2c69e","quote":"§3. De informatieplicht van artikelen 26.2 en 26.3 zijn van toepassing, tenzij het college van\nburgemeester en schepenen bij de toekenning van de jaartoelating andere voorwaarden vaststelt."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-50ecfa17794aec7337e7f871","quote":"§4. De algemene bepalingen inzake de uitvoering van werken (artikel 28), de uren voor uitvoering\nvan de werken (artikel 29) en op het vlak van veiligheid van de werf, minderhinder-maatregelen en\ntoegankelijkheid (artikel 34) moeten ook in het kader van werken onder jaartoelating strikt nageleefd\nworden."}],"actor":{"text":"The holder of an annual authorisation carrying out works under it.","evidenceIds":["e1","e2"]},"action":{"text":"Complies with the information duties of arts. 26.2 and 26.3 and strictly with arts. 28 (general execution rules), 29 (hours) and 34 (site safety, hindrance reduction and accessibility).","evidenceIds":["e1","e2"]},"exceptions":[{"text":"The college may set other information conditions when granting the authorisation.","evidenceIds":["e1"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","Arts. 26, 28, 29 and 34 were not part of this batch and were read only for context: art. 26.3 requires, for category 3 and urgent works, a site board naming the client, a client phone number, the start date and expected end date, and a card to residents of nearby buildings at the latest on the start day; art. 29 (per the 6 December 2026 reading in the legal-sources register) sets working days 7:00-18:00. Their exact wording should be cited from their own passages."]}
```

## lk-4decdd2d-ec7a-4049-b184-138f9d1678ab

- inputSha256: `a0aebffb5bbd017d58da688501cba9f0999590b71aa2d0325424452f89a42313`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-35276fd92f53ec7f2720727f (context), ghent-infrastructure-works-regulation-2021/p-89a183b981e86cae49c23ccf (cited), ghent-infrastructure-works-regulation-2021/p-111b3a0fdf9df016201d9485 (context), ghent-infrastructure-works-regulation-2021/p-e0ec7cd47883800fdc3d6590 (cited), ghent-infrastructure-works-regulation-2021/p-28039aa2de438ee5a6885df8 (cited), ghent-infrastructure-works-regulation-2021/p-42ddf2911ac1140e0c8f1c06 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context), road-works-signalling-ministerial-decree-1999/p-531bee79f0e545f0f4cac297 (context), road-works-signalling-ministerial-decree-1999/p-f700156632f75ea2e42c9cdd (cited), road-works-signalling-ministerial-decree-1999/p-b9f54714fe083f514e858f07 (context), road-works-signalling-ministerial-decree-1999/p-09163eaf5d12d26e7e46c833 (context), road-works-signalling-ministerial-decree-1999/p-395ec86b3b08b527bf0b65e8 (cited), road-works-signalling-ministerial-decree-1999/p-60f4bf01e0b014bb43515700 (context), road-code-1975/p-b3f415516615927788474732 (context), road-code-1975/p-2b1dedac0bcd49515cca219d (cited), road-code-1975/p-51edaa91f897d024451bb8b5 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-c6811e36d20ff58989a2dc30 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-07eb2ebb82cb67391885fc34 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-ee1947cf76b3130ca81e50d7 (context), flemish-traffic-regulation-government-decree-2024-07-19/p-b5f39022c3539bebdd0f242a (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-da66ec27b48244ef0bde6917 (cited), flemish-traffic-regulation-government-decree-2024-07-19/p-5266f9d7f33372debb099edc (context), flemish-traffic-regulation-government-decree-2024-07-19/p-50ca62741d7cd66cc20924e6 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-4decdd2d-ec7a-4049-b184-138f9d1678ab","kind":"deadline","title":"Ghent NINF regulation, art. 21 (signalling of works): the contractor submits its signalling plan (with diversions) for approval to the Ghent police or the City, which answer within one month for category 1 and 2 and specific works (except customer connections) and within five working days for category 3 works with traffic hindrance and customer connections (in Ghent without a guaranteed standard term); works start only after signalling under an approved plan; when signalling is missing or not compliant, the person responsible places or corrects it as soon as possible and at the latest within 1 hour if safety is at stake, or 24 hours otherwise, after notice by the City or police, failing which they may do it themselves and recover the costs; the signalling contact's name and phone number is shown past the works in yellow on a black board (ministerial decree of 7 May 1999), and under the Road Code (art. 78.1.1; in Flanders from 1 June 2027 Flemish traffic regulation art. 55) signalling is the duty of whoever carries out the works, with priority, prohibition, mandatory and parking signs only with the mayor's authorisation","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"De aannemer van het nutsbedrijf / de opdrachtgever legt zijn signalisatieplan (met omleidingen"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"indien van toepassing) ter goedkeuring voor bij de politie van de Stad Gent of de Stad Gent. De Stad"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"Gent/politie antwoordt binnen de maand nadat de signalisatie-aanvraag werd ingediend in het geval"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"antwoordt de Stad Gent binnen de vijf werkdagen nadat de signalisatie-aanvraag werd ingediend."},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"Voor categorie 3 werken met verkeershinder en klantaansluitingen garandeert de Stad Gent geen standaard"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-89a183b981e86cae49c23ccf","quote":"mogen worden met een signalisatievergunning."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"melding door de Stad Gent of de politie. Als dit na 1 uur, respectievelijk 24 uur niet in orde werd"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-28039aa2de438ee5a6885df8","quote":"en kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het"},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e0ec7cd47883800fdc3d6590","quote":"werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende"},{"id":"e15","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-f700156632f75ea2e42c9cdd","quote":"b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e16","sourceId":"road-works-signalling-ministerial-decree-1999","passageId":"p-395ec86b3b08b527bf0b65e8","quote":"b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer."},{"id":"e17","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert."},{"id":"e18","sourceId":"road-code-1975","passageId":"p-2b1dedac0bcd49515cca219d","quote":"- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft."},{"id":"e19","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert."},{"id":"e20","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-07eb2ebb82cb67391885fc34","quote":"2� de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1�."},{"id":"e21","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-da66ec27b48244ef0bde6917","quote":"Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1."},{"id":"e22","sourceId":"flemish-traffic-regulation-government-decree-2024-07-19","passageId":"p-b5f39022c3539bebdd0f242a","quote":"Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven."}],"actor":{"text":"The contractor of the utility company or client (signalling plan); the person responsible for site signalling (corrections).","evidenceIds":["e1","e8"]},"action":{"text":"Obtain approval of the signalling plan before starting, and place or correct missing or non-compliant signalling within the set terms after notice.","evidenceIds":["e1","e7","e8"]},"conditions":[{"text":"Works may start only after the necessary signalling has been placed according to an approved signalling plan and after the other approvals and notifications.","evidenceIds":["e7"]},{"text":"The City may always require that certain category 3 works be carried out only with a signalling permit.","evidenceIds":["e6"]},{"text":"If the signalling is not put right within 1 hour or 24 hours, the City or police may place or remove it ex officio and the City may recover the costs, including administrative and staff costs.","evidenceIds":["e10","e11"]},{"text":"During the works the utility company or client has the site-signalling contact's name and phone number shown past the works, in yellow on a board with a black background, as the ministerial decree of 7 May 1999 requires; that decree has the contractor place the board between 50 m and 100 m past the work for its second-category works (roads above 50 km/h up to 90 km/h) and at most 30 m past it for third-category works (roads up to 50 km/h).","evidenceIds":["e13","e14","e15","e16"]},{"text":"Under the general road traffic regulation (art. 78.1.1), signalling works on the public road is the duty of whoever carries out the works, and priority, prohibition, mandatory, stopping and parking signs or temporary lane markings may be placed only with the authorisation of the mayor or the mayor's delegate (on roads other than motorways); in the Flemish Region the Flemish traffic regulation of 19 July 2024 repeats this in art. 55 and repeals the 1975 regulation (art. 61), both from 1 June 2027 (art. 62).","evidenceIds":["e17","e18","e19","e20","e21","e22"]}],"timing":[{"text":"The City or police answer a signalling request within one month for category 1 and 2 works and specific works (except customer connections), and within five working days for category 3 works with traffic hindrance and customer connections; Ghent does not guarantee that five-day standard term.","evidenceIds":["e2","e3","e4","e5"]},{"text":"After notice, signalling is placed or corrected as soon as possible and at the latest within 1 hour if safety is at stake, otherwise within 24 hours.","evidenceIds":["e8","e9","e10"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e12"]}],"quantities":[{"text":"One month; five working days; 1 hour; 24 hours.","evidenceIds":["e3","e4","e8","e9"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Ghent calls the signalling permit also an 'execution permit' (uitvoeringsvergunning) because it also governs occupation of the public domain and execution conditions.","For Flie: a site record could hold the approved signalling plan and permit dates entered by the office; a correction notice could be logged as a dated task. Flie does not apply for signalling permits.","Follow-up 2026-12-10: the ministerial decree of 7 May 1999 (`road-works-signalling-ministerial-decree-1999`, Justel consolidation; repealed for the Walloon Region from 1 March 2021), art. 78 of the Road Code of 1975 (`road-code-1975`) and the Flemish traffic regulation of 19 July 2024 (`flemish-traffic-regulation-government-decree-2024-07-19`, start moved to 1 June 2027) are now cited. Whether the ministerial decree of 1999 stays in force in Flanders once the 1975 regulation is repealed there, and whether a Flemish implementing decree replaces it, was not verified (Justel lists no implementing decree of the Flemish regulation). The SB 250 provision behind the 1-hour term is still not archived.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-56462e53-31b0-4239-975c-26c9e2bcf5c9

- inputSha256: `14ff753fcf925cd75ba07011db075e12cb1c2625ab6d7a94476e13ca4fd30ac2`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-50ecfa17794aec7337e7f871 (context), ghent-infrastructure-works-regulation-2021/p-58061a16b7c2c842845af468 (cited), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-56462e53-31b0-4239-975c-26c9e2bcf5c9","kind":"obligation","title":"Ghent NINF regulation, art. 67 (chapter III): the college may amend an annual authorisation by reasoned decision when it does not fit certain works or signalling, and may amend, suspend or revoke it for repeated breaches of chapter III or other provisions of the regulation; suspension or revocation only after a notice of default by registered letter with e-mail copy and consideration of the holder's defence, which must reach the IPR in writing or electronically at the latest 30 calendar days after the (postal) date of the notice, the holder bearing the burden of proving timely filing","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester en schepenen kan een jaartoelating op basis van een\ngemotiveerd besluit wijzigen wanneer deze jaartoelating niet of onvoldoende op maat is voor\nbepaalde werken en/of signalisatie.\nOnverminderd de toepassing van andere maatregelen of sancties binnen de bevoegdheden\nvan de Stad Gent, kunnen herhaalde inbreuken op onderhavig hoofdstuk aanleiding geven\ntot een wijziging, schorsing of opheffing van de jaartoelating op basis van een gemotiveerd\nbesluit van het college van burgemeester en schepenen.\nDe wijziging, schorsing of opheffing van de jaartoelating kan op basis van een gemotiveerd\nbesluit van het college van burgemeester en schepenen ook toegepast worden in geval van\nherhaalde inbreuken op andere bepalingen van dit reglement."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-58061a16b7c2c842845af468","quote":"Het college van burgemeester van schepenen kan enkel beslissen over de schorsing of\nopheffing van een jaartoelating na ingebrekestelling van de houder van de jaartoelating en\nkennisname van diens verweer, voor zover dit tijdig is ingediend. De ingebrekestelling gebeurt\nper aangetekend schrijven met e-mail kopie. Het verweer moet uiterlijk 30 kalenderdagen na\n(post)datum van de ingebrekestelling via schriftelijke of elektronische weg overgemaakt\nworden aan de bevoegde dienst (IPR). De bewijslast voor de tijdige indiening van het verweer\nna ingebrekestelling ligt bij de houder van de jaartoelating."}],"actor":{"text":"The holder of an annual authorisation facing amendment, suspension or revocation.","evidenceIds":["e2"]},"action":{"text":"May file a defence, in writing or electronically, with the competent IPR service after a notice of default, and bears the burden of proving that it was filed in time.","evidenceIds":["e2"]},"conditions":[{"text":"The college may amend the authorisation by reasoned decision when it is not or insufficiently tailored to certain works or signalling, and may amend, suspend or revoke it for repeated breaches of chapter III or of other provisions of the regulation.","evidenceIds":["e1"]},{"text":"Suspension or revocation only after a notice of default sent by registered letter with an e-mail copy, and after taking note of the holder's defence if filed in time.","evidenceIds":["e2"]}],"timing":[{"text":"Defence at the latest 30 calendar days after the (postal) date of the notice of default.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records."]}
```

## lk-5e377930-6684-40f9-baff-e1dc453e9cbb

- inputSha256: `3c792e1bbcca2dce71550e174e75f1b51ba51de1e78b9d7a771bb5a5b06c17ef`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-f76a9bcdf6b63d95926d69d0 (context), ghent-infrastructure-works-regulation-2021/p-1bd6e7be8caecfab79431f39 (cited), ghent-infrastructure-works-regulation-2021/p-4976ed2df784129f371f56a6 (cited), ghent-infrastructure-works-regulation-2021/p-b7a89f0c957dd015d5487809 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-5e377930-6684-40f9-baff-e1dc453e9cbb","kind":"obligation","title":"Ghent NINF regulation, art. 26.3 (category 3 and urgent works, Ghent partly derogating provision): urgent works are reported immediately, before execution starts, by phone and e-mail to the City's public-space occupation section (and to the police if traffic hindrance is serious); every category 3 and urgent work has a site board with the client's name and phone number, the start date and the expected end date or execution term, from the start until (provisional) repair; at the latest on the day the work starts the contractor puts a card in the letterboxes of nearby premises with the client, a description of the work, the execution term and a contact number; operators of shops, businesses and similar are contacted at least 5 calendar days before where access or utility supply is affected; for works under an annual authorisation that authorisation governs the information duty","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"opdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Hoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating."},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"werken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken."},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-1bd6e7be8caecfab79431f39","quote":"Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk."},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• de uitvoeringstermijn"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4976ed2df784129f371f56a6","quote":"• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of category 3 and urgent works in Ghent and its contractor.","evidenceIds":["e2","e9"]},"action":{"text":"Report urgent works before starting, mark every category 3 and urgent work with a site board, and inform nearby residents by a letterbox card.","evidenceIds":["e1","e2","e9"]},"conditions":[{"text":"Urgent works are reported immediately, before execution starts, by phone and e-mail to the City's contact person (roads department, public-space occupation section); with serious traffic hindrance the police are informed immediately too.","evidenceIds":["e1"]},{"text":"The site board shows the client's name and phone number, the start date and the expected end date or execution term, from the start until (provisional) repair.","evidenceIds":["e2","e3","e8"]},{"text":"The card states the client, a description of the work, the execution term and a contact of the client (at least a phone number).","evidenceIds":["e9","e10","e11"]},{"text":"For category 3 works without an annual authorisation that affect access to shops, catering, businesses, community facilities or permitted terraces, or interrupt utility supply, operators are contacted directly at least 5 calendar days before the start.","evidenceIds":["e7","e6"]}],"exceptions":[{"text":"For category 3 and urgent works carried out under an annual authorisation (chapter III), the information duty is governed by that authorisation.","evidenceIds":["e4","e5"]}],"timing":[{"text":"The letterbox card is delivered at the latest on the day the work starts; the board stays from the start to (provisional) repair.","evidenceIds":["e8","e9"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e12"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a work order photo of the site board and a checkbox for the card could document compliance, if the company switches such a step on; nothing is added to the worker's screen by default.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-6095ba47-8604-4349-88d0-4bab55e9ce40

- inputSha256: `b4943926a4fb637be3e620040b9f3773b91d65a1c2fbb853a88c27c9084be0dc`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-1f15bd5ebbd1be7af7dfe25e (context), ghent-infrastructure-works-regulation-2021/p-8a6e7707ab7cc4c4298a5711 (cited), ghent-infrastructure-works-regulation-2021/p-a40fdfe94250776da4819ed5 (cited), ghent-infrastructure-works-regulation-2021/p-091a92886ab9536122b2c69e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6095ba47-8604-4349-88d0-4bab55e9ce40","kind":"deadline","title":"Ghent NINF regulation, art. 66, §§ 1-2 (chapter III): the annual authorisation is used only for the permitted works or signalling within the holder's own activities, the holder staying directly liable for subcontractors, and is shown on site with the proof of notification; unless notification can go through GIPOD, each use is notified through the city's digital portal within the term the college sets in the authorisation, and urgent works are registered via GIPOD or the portal at the latest the day after the works; a late occupation needs the IPR's prior e-mail consent; the authorisation gives no priority, and the IPR may refuse a use for conflicts or hindrance risks and require immediate removal of placed signalling","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8a6e7707ab7cc4c4298a5711","quote":"§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader\nvan de eigen activiteiten van de onderneming die er de houder van is. Indien de houder van de\njaartoelating beroep doet op onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks\naansprakelijk voor de naleving van dit reglement.\nDe jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van melding\novereenkomstig artikel 66 §2."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"§2. Tenzij de melding via GIPOD kan verlopen, moet elk gebruik van de jaartoelating via het digitaal\nportaal van de Stad Gent gemeld worden binnen de termijn die het college van burgemeester en\nschepenen bij de toekenning van de jaartoelating vaststelt. De registratie van dringende werken via\nGIPOD of het portaal van de Stad Gent gebeurt ten laatste de dag na de werken, onverminderd de\nnaleving van de deels afwijkende bepaling bij artikelen 26.2 en 26.3."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Indien de houder van de jaartoelating voormelde termijnen om welke reden dan ook niet kan\nnaleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van de\nbevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem met het\ndigitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst (IPR)."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a40fdfe94250776da4819ed5","quote":"Via GIPOD, het digitaal portaal van de Stad Gent of rechtstreekse contactname met de bevoegde\ndienst (IPR) kan de houder van de jaartoelating nagaan of de geplande inname al dan niet conflicteert\nmet andere innames. De jaartoelating verleent als zodanig geen prioriteit ten opzichte van andere\ninnames van publieke ruimte.\nDe bevoegde dienst (IPR) kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum\nsteeds weigeren wegens conflict met andere innames of andere hinderrisico’s, en de houder van de\njaartoelating verzoeken om reeds geplaatste signalisatie onmiddellijk te verwijderen."}],"actor":{"text":"The holder of an annual authorisation (directly liable for its subcontractors).","evidenceIds":["e1"]},"action":{"text":"Uses the authorisation only for the permitted works/signalling within its own activities, can show it on site with the proof of notification, and notifies each use through GIPOD or the city's digital portal.","evidenceIds":["e1","e2"]},"conditions":[{"text":"If the terms cannot be met, the planned occupation goes ahead only with the competent service's prior consent by e-mail; a portal failure preventing timely notification is reported to the IPR without delay.","evidenceIds":["e3"]}],"exceptions":[{"text":"The authorisation gives no priority over other occupations of public space; the IPR may refuse a use at a place or date because of conflicts with other occupations or other hindrance risks and ask for immediate removal of signalling already placed.","evidenceIds":["e4"]}],"timing":[{"text":"Planned use: within the term the college sets when granting the authorisation; urgent works: registration at the latest the day after the works, without prejudice to arts. 26.2 and 26.3.","evidenceIds":["e2"]}],"limitations":["Source: City of Ghent, 'Reglement over nuts- en infrastructuurwerken in Gent (NINF-reglement)' (council 25 January 2021, published 28 January 2021), 56-page PDF archived with SHA-256 907f63f1…21d2, no version IDs. Art. 69: in force 1 April 2021 except chapter III (annual authorisation, arts. 62-67), which enters into force on a date set by the college of mayor and aldermen; that decision is not in the copy, so whether chapter III applies on any given date is unknown.","Research only, not legal advice. Chapter III concerns network operators, utility companies, public services and their contractors; Flie builds no rule from it, and dates the office types stay the company's own records.","The notification term for planned works is set in each authorisation and is not in the regulation."]}
```

## lk-65b93859-8a85-4a37-b0c0-25dec156da2b

- inputSha256: `f5c64d1c18cca5b5d25ce4fc2fb5ecc370af90a2cb101fb1ccccc4fbbbc537ea`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-62f487df23fefa1bfcb408c2 (context), ghent-infrastructure-works-regulation-2021/p-b285d69e351670c4c9e74b50 (cited), ghent-infrastructure-works-regulation-2021/p-f30c9f7623d98a431c8ad1e4 (context), ghent-infrastructure-works-regulation-2021/p-80555a0ddae329c320c2d636 (context), ghent-infrastructure-works-regulation-2021/p-7ef260ef3c287ae5df51e714 (cited), ghent-infrastructure-works-regulation-2021/p-6d7c6a72b01f5aaf54291b50 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-65b93859-8a85-4a37-b0c0-25dec156da2b","kind":"obligation","title":"Ghent NINF regulation, arts. 28 and 29 (Ghent supplementary provisions): works, including placing signalling, start outside the morning and evening peak (usually 7:00-9:00 and 16:30-18:30) unless the start causes no traffic disruption; site transport avoids school environments and major school cycle routes at school start and end times (school days 7:30-8:30 and 15:30-16:30, Wednesday 11:30-12:30) unless the City agrees with flanking safety measures; no site transport by tractor inside built-up areas, school environments and school cycle routes; site transport uses the higher road network, transport by water must be considered for large logistics, and dusty loads are covered","jurisdiction":"BE-VLG","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc","REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"Het opstarten van werken (inclusief het plaatsen van de nodige signalisatie) gebeurt buiten de spitsuren, tenzij"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"redelijkerwijze te verwachten ochtend- en avondspitsuren (doorgaans tussen 7u00 – 9u00 en 16u30 – 18u30)."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"einduren van de scholen (d.i. op schooldagen tussen 7u30 en 8u30, tussen 15u30 en 16u30 uur en op woensdag"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b285d69e351670c4c9e74b50","quote":"tussen 11u30 en 12u30). Uitzonderlijk kan hiervan afgeweken worden mits akkoord van de Stad Gent na"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Er gebeurt geen werftransport met tractoren binnen de bebouwde kom, in schoolomgevingen en op"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"van het hoger wegennet. Bij projecten die grote logistieke bewegingen vereisen, moet steeds de mogelijkheid"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"van transport over water overwogen worden. Als het om een watergebonden werf gaat, toont de opdrachtgever"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Werfroutes worden zo proper mogelijk gehouden, o.m. door afdekking van ladingen die veel stofhinder kunnen"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-7ef260ef3c287ae5df51e714","quote":"Voor het verkeer van en naar werven (werftransport), moeten in Gent de volgende principes nageleefd worden."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client of utility or infrastructure works in Ghent and its contractor, for site start-up and site transport.","evidenceIds":["e1","e9"]},"action":{"text":"Start works outside peak hours and organise site transport according to the Ghent principles.","evidenceIds":["e1","e9"]},"conditions":[{"text":"Start-up (including placing signalling) outside the reasonably expected morning and evening peak, usually 7:00-9:00 and 16:30-18:30, unless the start causes no traffic disruption at that location.","evidenceIds":["e1","e2"]},{"text":"In school environments and on major school cycle routes, site transport is avoided on school days 7:30-8:30 and 15:30-16:30 and on Wednesday 11:30-12:30.","evidenceIds":["e3"]},{"text":"No site transport by tractor inside built-up areas, in school environments and on school cycle routes; transport uses the higher road network as far as possible.","evidenceIds":["e5","e6"]},{"text":"For projects with large logistic movements, transport over water must be considered; for a water-bound site the client shows that water transport is in fact impossible.","evidenceIds":["e6","e7"]},{"text":"Site routes are kept clean, among other things by covering loads that can cause much dust.","evidenceIds":["e8"]}],"exceptions":[{"text":"The school-time rule may exceptionally be departed from with the City's agreement after prior discussion and with flanking measures for pedestrian and cyclist safety.","evidenceIds":["e4"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e10"]}],"quantities":[{"text":"Peak hours usually 7:00-9:00 and 16:30-18:30; school times 7:30-8:30, 15:30-16:30 and Wednesday 11:30-12:30.","evidenceIds":["e2","e3"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner could see the company's own note of these windows on a Ghent site, for example to plan deliveries; no automatic routing, tracking or block is implied.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-678f460d-4a87-4236-9834-1980e42b62f7

- inputSha256: `9dcdded6c505d4316f9b633f7eb272d68953655f76f34dfb7ed3ea32e6eda27c`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-171393f550d1f238da220974 (context), ghent-infrastructure-works-regulation-2021/p-b1791cc18234c0bde984bcc9 (cited), ghent-infrastructure-works-regulation-2021/p-7dc7c2dcf124da8d3150385f (context), ghent-infrastructure-works-regulation-2021/p-40ebc12a29a94fcbca3a6684 (context), ghent-infrastructure-works-regulation-2021/p-b8cc7d3dc0d64284db57099c (cited), ghent-infrastructure-works-regulation-2021/p-62a490f95b10d816b2de4e54 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-678f460d-4a87-4236-9834-1980e42b62f7","kind":"prohibition","title":"Ghent NINF regulation, arts. 32 and 39.1: pneumatic borings are always prohibited for works in the public domain except in exceptional circumstances, after consultation and with the client's risk analysis; longitudinal borings need the City's permission; underground cables and pipes are laid with a cover of at least 60 cm unless legislation provides an explicit exception or the City allows one on request; around covers in unpaved or semi-paved verges a founded edge strip at least 30 cm wide is laid; the contractor takes appropriate measures to prevent damage, including to trees, greenery, sewer house connections and traffic loops","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b1791cc18234c0bde984bcc9","quote":"Boringen in langsrichting kunnen enkel worden toegestaan mits de Stad Gent toestemming geeft."},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b1791cc18234c0bde984bcc9","quote":"Pneumatische boringen zijn ten allen tijde verboden voor werken in het openbaar domein, tenzij in"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b1791cc18234c0bde984bcc9","quote":"uitzonderlijke omstandigheden, na onderling overleg en mits risico-analyse van de bouwheer."},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"Bij aanleg van ondergrondse kabels en leidingen wordt een dekking voorzien van minimaal 60 cm,"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"tenzij expliciete uitzondering voorzien is in de wetgeving of tenzij de Stad Gent na vraag* van de"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"In onverharde of halfverharde bermen wordt rond het deksel een gefundeerde randstrook van"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"minimaal 30 cm breed, gestut aan de buitenrand, en op hetzelfde niveau van de berm aangebracht."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"De aannemer neemt gepaste maatregelen om schade te voorkomen. Hierbij wordt o.a. ook aandacht"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8cc7d3dc0d64284db57099c","quote":"besteed aan bomen, groenvoorzieningen en andere beplantingen, huisaansluitingen van de riolering,"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The client (bouwheer/opdrachtgever) of works in the Ghent public domain and its contractor.","evidenceIds":["e3","e8"]},"action":{"text":"Do not use pneumatic borings in the public domain, and lay underground lines with the minimum cover.","evidenceIds":["e2","e4"]},"conditions":[{"text":"Longitudinal borings can only be allowed with the City's permission.","evidenceIds":["e1"]},{"text":"Underground cables and pipes get a cover of at least 60 cm.","evidenceIds":["e4"]},{"text":"In unpaved or semi-paved verges a founded edge strip of at least 30 cm wide, supported at the outer edge and level with the verge, is laid around the cover.","evidenceIds":["e6","e7"]},{"text":"The contractor takes appropriate measures to prevent damage, paying attention among other things to trees, greenery and plantings and sewer house connections.","evidenceIds":["e8","e9"]}],"exceptions":[{"text":"Pneumatic borings are possible only in exceptional circumstances, after mutual consultation and with a risk analysis by the client.","evidenceIds":["e2","e3"]},{"text":"The 60 cm cover does not apply where legislation provides an explicit exception or the City allows one at the client's request.","evidenceIds":["e5"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e10"]}],"quantities":[{"text":"Cover at least 60 cm; edge strip at least 30 cm wide.","evidenceIds":["e4","e7"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","The interpretative note to art. 39.1 defines 'rules of the art' broadly (European and Belgian law, standards, technical specifications, reference specifications and craft customs).","For Flie: documentation for work-order notes; Flie checks no depths or boring methods.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-78b628dd-8992-4475-9c69-3af805912635

- inputSha256: `ffd752ad5c1004438165d0696c8edf5a3c6f708027fd0c830871926b19e403cf`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-a82c3bf9e1480eeaedcb3d04 (cited), ghent-infrastructure-works-regulation-2021/p-658c9df2648bbe28862d33cc (cited), ghent-infrastructure-works-regulation-2021/p-2c80f4f87d67fad0f638b61c (cited), ghent-infrastructure-works-regulation-2021/p-64a74abaa1357db01a8d1188 (context), ghent-infrastructure-works-regulation-2021/p-4109fff44837f8ca864f4dcd (cited), ghent-infrastructure-works-regulation-2021/p-b8372c142e7e0d48167e6889 (cited), ghent-infrastructure-works-regulation-2021/p-95bfec469df38ba967146870 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-78b628dd-8992-4475-9c69-3af805912635","kind":"deadline","title":"Ghent NINF regulation, art. 17 (works request, domain permit): before category 1 or 2 works (including connections) or specific works on public domain or municipal infrastructure, the utility company submits the works to the City; Ghent uses the bundled digital request, filed at the earliest after the ten-working-day answer period of the GIPOD synergy request, and answers within 6 weeks (2 months under the individual-request system), extendable with notice within 6 weeks where a council decision is needed; for incomplete requests the City reports this (target 2 weeks) and the term starts only when complete; without an answer in time the applicant contacts the City to agree the start date; works must start within one year of a positive answer, or an extension or new request is needed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"Vooraleer onderstaande werken uit te voeren op het openbaar domein of aan gemeentelijke"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"infrastructuur legt het nutsbedrijf de uitvoering van de werken voor aan de Stad Gent:"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"De opdrachtgever dient de vraag* digitaal (bijvoorbeeld per mail) in ten vroegste na het verstrijken"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"De Stad Gent antwoordt*** ten laatste binnen 6 weken vanaf de dag waarop de vraag* werd"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-658c9df2648bbe28862d33cc","quote":"ingediend. Als de Stad Gent mee investeert en budgetten moet voorzien of de Stad Gent moet om"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-a82c3bf9e1480eeaedcb3d04","quote":"De Stad Gent past het systeem van de gebundelde digitale aanvraag toe. Hierbij dient maximaal gestreefd te"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"De Stad Gent antwoordt*** ten laatste binnen 2 maanden vanaf de dag waarop de vraag* werd"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"Als na het verstrijken van die termijn geen antwoord*** gegeven is, dan neemt de aanvrager contact"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-2c80f4f87d67fad0f638b61c","quote":"termijnen en ze meldt dit binnen de 6 weken."},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4109fff44837f8ca864f4dcd","quote":"Bij onvolledige vragen* (niet alles is ingediend zoals beschreven in art. 19) meldt de Stad Gent dit zo"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-4109fff44837f8ca864f4dcd","quote":"snel mogelijk (streeftermijn is 2 weken). De beoordelingstermijn start pas als de vraag* vervolledigd"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8372c142e7e0d48167e6889","quote":"De werken moeten starten binnen een jaar na een positief antwoord***. Zo niet moet het nutsbedrijf"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8372c142e7e0d48167e6889","quote":"binnen het eerste jaar een verlenging vragen* of een nieuwe vraag* indienen."},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-b8372c142e7e0d48167e6889","quote":"Het nutsbedrijf meldt iedere wijziging t.o.v. de oorspronkelijke vraag* aan de Stad Gent. De Stad Gent"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The utility company or client of category 1, 2 or specific works; the City of Ghent answering.","evidenceIds":["e2","e4"]},"action":{"text":"Submit the works to the City before carrying them out and start them within the validity of the positive answer.","evidenceIds":["e1","e2","e12"]},"conditions":[{"text":"Ghent applies the bundled digital request system; the request is filed digitally at the earliest after the ten-working-day answer period of the GIPOD synergy request.","evidenceIds":["e6","e3"]},{"text":"If the City co-invests or needs a council decision it may extend its answer term, notifying this within 6 weeks.","evidenceIds":["e5","e9"]},{"text":"If no answer is given in time, the applicant contacts the City to agree the start date.","evidenceIds":["e8"]},{"text":"Every change from the original request is reported to the City, which may require a new request.","evidenceIds":["e14"]}],"timing":[{"text":"The City answers within 6 weeks from filing (bundled system), or within 2 months under the individual system.","evidenceIds":["e4","e7"]},{"text":"For an incomplete request the City reports this as soon as possible (target 2 weeks) and the assessment term starts only when the request is complete.","evidenceIds":["e10","e11"]},{"text":"Works start within one year of a positive answer; otherwise an extension or new request is filed within that year.","evidenceIds":["e12","e13"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e15"]}],"quantities":[{"text":"6 weeks; 2 months; 2 weeks target; one year.","evidenceIds":["e4","e7","e11","e12"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Ghent also calls the answer a 'reservatievergunning' or 'domeintoelating' (art. 17 interpretative note).","For Flie: mainly the utility company's or client's procedure; a contractor's work order could hold the domain-permit reference and validity end date entered by the office.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-80e62468-8e05-4810-8074-4283fe193b6b

- inputSha256: `b9c957caf07845e8fa5dfaf002e4ea2b819d40f192dd2ff10387f67b921ad49f`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-f8fd940861d7d4415d66c64d (context), ghent-infrastructure-works-regulation-2021/p-6c1e0f77a7e8085b245b8288 (cited), ghent-infrastructure-works-regulation-2021/p-011d392986bdc83267611a47 (cited), ghent-infrastructure-works-regulation-2021/p-11fb3f72bd9ff76763bc360c (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-80e62468-8e05-4810-8074-4283fe193b6b","kind":"obligation","title":"Ghent NINF regulation, art. 34.1 (Ghent supplementary provision on signalling): permitted signalling is fully placed in line with the traffic rules before the occupation starts and removed immediately after; parking-ban signs are placed at the latest 48 hours before the occupation, the deadline for reporting the number plates of vehicles parked between the signs through the City's e-form; dates and hours on the blue sub-sign keep parking places out of use no longer than needed; signs stand on or against the parking strip or verge, not on the footpath or cycle path, unless there is in fact no other option; 'cyclists dismount' signs are in principle not allowed","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"De signalisatie moet vóór de aanvang van de inname volledig conform de verkeersreglementering geplaatst"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"worden en is onmiddellijk erna te verwijderen."},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"Parkeer(verbods)borden moeten ten laatste 48u vóór de aanvang van de inname geplaatst worden, d.i. de"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op dat moment tussen de borden"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"geparkeerd staan. Deze kennisgeving moet steeds gebeuren via het daartoe bestemde e-formulier op de website"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"De data en uren op het blauwe onderbord van parkeer(verbods)borden zijn zodanig in te vullen dat"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-6c1e0f77a7e8085b245b8288","quote":"Bij het plaatsen van vergunde signalisatie zijn de volgende principes strikt na te leven."},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"De borden worden op of tegen de parkeerstrook of op de berm geplaatst, niet op het voet- of fietspad. De"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"enkel worden afgeweken als er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het vlot"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"Borden ‘fietsers afstappen’ zijn in principe niet toegestaan."},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-011d392986bdc83267611a47","quote":"De vergunde signalisatie wordt tijdig, duidelijk zichtbaar maar ook steeds op de minst hinderlijke wijze"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"The holder of the signalling permit for works in Ghent (the client or its contractor).","evidenceIds":["e7"]},"action":{"text":"Place, maintain and remove permitted signalling according to the Ghent principles.","evidenceIds":["e7","e1","e11"]},"conditions":[{"text":"Signalling is fully placed in line with the traffic rules before the occupation starts and removed immediately after it.","evidenceIds":["e1","e2"]},{"text":"Number plates of vehicles parked between the signs at that moment are reported through the City's e-form; the regulation makes the 48-hour mark before the occupation starts the final deadline for that report.","evidenceIds":["e3","e4","e5"]},{"text":"Dates and hours on the blue sub-sign keep parking places out of public use no longer than necessary.","evidenceIds":["e6"]},{"text":"Signs are placed on or against the parking strip or on the verge, not on the footpath or cycle path; 'cyclists dismount' signs are in principle not allowed.","evidenceIds":["e8","e10"]}],"exceptions":[{"text":"Signs may be placed elsewhere only if there is in fact no other possibility and pedestrian and cyclist flow is hindered as little as possible.","evidenceIds":["e9"]}],"timing":[{"text":"Parking-ban signs at the latest 48 hours before the occupation starts.","evidenceIds":["e3"]},{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e12"]}],"quantities":[{"text":"48 hours.","evidenceIds":["e3"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","For Flie: a planner reminder 48 hours before a Ghent occupation, entered by the office, could prompt placing parking-ban signs; a dated photo could document placement if the company switches such a step on.","Follow-up 2026-12-10: 'the traffic rules' are, for works signalling, art. 78 of the Road Code of 1975 (`road-code-1975`; in Flanders replaced by arts. 55-57 of the Flemish traffic regulation of 19 July 2024 from 1 June 2027) and the ministerial decree of 7 May 1999 (`road-works-signalling-ministerial-decree-1999`); see lk-4decdd2d-ec7a-4049-b184-138f9d1678ab for the duty to signal and the mayor's authorisation. The rule on placing parking-ban signs 48 hours ahead is Ghent's own; the federal or Flemish rules on advance notice of temporary parking bans were not checked.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-8b58749c-7629-4e66-9b84-b9833325cadf

- inputSha256: `6b8e624e2c095f79ca92bccb6a8977739c5bc0987f826410b458f0ed04cea002`
- dependencyDigests: `{}`
- passages: ghent-infrastructure-works-regulation-2021/p-c55944d99c0b7c38eedc2d60 (context), ghent-infrastructure-works-regulation-2021/p-8d2ee2828bee1ad8d386320a (cited), ghent-infrastructure-works-regulation-2021/p-e99c37bf6ca6f947fc35e56d (cited), ghent-infrastructure-works-regulation-2021/p-ce03bf0d03afec3152332bd0 (cited), ghent-infrastructure-works-regulation-2021/p-8c323228a836aad47274a244 (context), ghent-infrastructure-works-regulation-2021/p-447b5c75683b8eba0eaa4672 (context), ghent-infrastructure-works-regulation-2021/p-71377f919189b37521664418 (cited), ghent-infrastructure-works-regulation-2021/p-23ee74bdfa03b522e12998a0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8b58749c-7629-4e66-9b84-b9833325cadf","kind":"definition","title":"Ghent NINF regulation, art. 50 (Code Nutswerken categories): category 1 (large work) opens more than 50 m² or more than 100 running metres, or bores more than 50 m; category 2 (small work) is not category 1 and opens more than 3 m² or more than 10 m, or bores more than 10 m up to 50 m; category 3 (point work) opens at most 3 m² and at most 10 m, or bores at most 10 m; a combination of boring and opening takes the higher category; an urgent work is any work that must be done immediately for safety, continuity of the utility service or to prevent further damage; specific works include serial renewal of customer connections from 5 buildings over more than 100 m","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"• een werk waarbij een oppervlak (al dan niet een sleuf) van meer dan 50m² of een lengte van meer"},{"id":"e2","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"dan 100 lopende meter wordt opengebroken of"},{"id":"e3","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"• een boring van meer dan 50 lopende meter wordt uitgevoerd"},{"id":"e4","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-8d2ee2828bee1ad8d386320a","quote":"Deze code deelt werken op in de combinaties van de categorieën, met de mate van verkeershinder"},{"id":"e5","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"• een werk dat geen categorie 1 is en waarbij een oppervlak (al dan niet een sleuf) van meer dan"},{"id":"e6","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"3m² of een lengte van meer dan 10 lopende meter wordt opengebroken of"},{"id":"e7","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"• een boring van meer dan 10 lopende meter en minder dan of gelijk aan 50 lopende meter wordt"},{"id":"e8","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-e99c37bf6ca6f947fc35e56d","quote":"sleuf), is de categorie van dit gecombineerde werk gelijk aan de categorie van het type werk (boring"},{"id":"e9","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"• een werk waarbij een oppervlak (al dan niet een sleuf) van minder dan of gelijk aan 3m² en een"},{"id":"e10","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"lengte van minder dan of gelijk aan 10 lopende meter wordt opengebroken of"},{"id":"e11","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"• een boring van minder dan of gelijk aan 10 lopende meter wordt uitgevoerd"},{"id":"e12","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"Elk werk, onafhankelijk van de grootte, dat onmiddellijk moet uitgevoerd worden voor de veiligheid"},{"id":"e13","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"of voor de continuïteit van de nutsfunctie of dienstverlening of om verdere schade te voorkomen."},{"id":"e14","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-ce03bf0d03afec3152332bd0","quote":"• systematische of seriële vernieuwing of aanpassing van klantaansluitingen vanaf 5 gebouwen en"},{"id":"e15","sourceId":"ghent-infrastructure-works-regulation-2021","passageId":"p-71377f919189b37521664418","quote":"Dit reglement treedt in werking op 1 april 2021, met uitzondering van Hoofdstuk III (Jaartoelating"}],"actor":{"text":"Clients and contractors of utility and infrastructure works in Ghent, and the City, when classing a work.","evidenceIds":["e4"]},"action":{"text":"Class each work into a category, each with or without traffic hindrance; the category decides which request, notification, information and repair rules apply.","evidenceIds":["e4"]},"conditions":[{"text":"Category 1: an opened surface (trench or not) of more than 50 m² or a length of more than 100 running metres, or a boring of more than 50 running metres.","evidenceIds":["e1","e2","e3"]},{"text":"Category 2: not category 1, and an opened surface of more than 3 m² or a length of more than 10 running metres, or a boring of more than 10 and at most 50 running metres.","evidenceIds":["e5","e6","e7"]},{"text":"Category 3 (point work): an opened surface of at most 3 m² and a length of at most 10 running metres, or a boring of at most 10 running metres.","evidenceIds":["e9","e10","e11"]},{"text":"A work combining a boring and an opened surface takes the higher of the two categories.","evidenceIds":["e8"]},{"text":"Urgent work: any work, whatever its size, that must be carried out immediately for safety, for continuity of the utility function or service, or to prevent further damage.","evidenceIds":["e12","e13"]},{"text":"Specific works include systematic or serial renewal or adaptation of customer connections from 5 buildings over a length of more than 100 m.","evidenceIds":["e14"]}],"timing":[{"text":"The regulation is in force from 1 April 2021, except chapter III (art. 69).","evidenceIds":["e15"]}],"quantities":[{"text":"Thresholds: 50 m², 100 m and 50 m boring (category 1); 3 m², 10 m and 10 m boring (category 2/3 boundary); 5 buildings over 100 m (serial connections).","evidenceIds":["e1","e2","e6","e9","e14"]}],"limitations":["Source: Ghent regulation on infrastructure and utility works (NINF-reglement), approved by the city council on 25 January 2021, archived PDF of 56 pages. Art. 69 puts it into force on 1 April 2021 except chapter III (annual authorisation), whose date the college of mayor and aldermen sets; that date and any later amendment were not checked, and force on 9 December 2026 was not verified.","The regulation reproduces the VVSG Code for infrastructure and utility works along municipal roads (2016) and adds Ghent interpretative notes and supplementary or derogating provisions; Ghent says these additions bind in Ghent. It governs utility and infrastructure works on Ghent public domain by utility companies and other clients (opdrachtgevers) and their contractors; whether a given contractor's job (for example a private building site using the street) falls under it, rather than the separate Ghent rules on occupying the public road, was not verified.","Traffic hindrance (art. 57) is defined separately (see the corridor and traffic-hindrance proposition).","For Flie: a Ghent work order on public domain could store the company-entered category (1, 2, 3, urgent, specific) to drive reminders the office chooses; Flie would not compute the category itself.","Unreviewed research proposition; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### ghent-infrastructure-works-regulation-2021 p-a40fdfe94250776da4819ed5 (cited by lk-43f2f1b0-24a0-4b20-983a-9f331671229f, lk-6095ba47-8604-4349-88d0-4bab55e9ce40)

```text
§2. Tenzij de melding via GIPOD kan verlopen, moet elk gebruik van de jaartoelating via het digitaal
portaal van de Stad Gent gemeld worden binnen de termijn die het college van burgemeester en
schepenen bij de toekenning van de jaartoelating vaststelt. De registratie van dringende werken via
GIPOD of het portaal van de Stad Gent gebeurt ten laatste de dag na de werken, onverminderd de
naleving van de deels afwijkende bepaling bij artikelen 26.2 en 26.3.
Indien de houder van de jaartoelating voormelde termijnen om welke reden dan ook niet kan
naleven, kan de geplande inname enkel doorgaan met voorafgaande toestemming per mail van de
bevoegde dienst. Indien de tijdige melding verhinderd wordt door een technisch probleem met het
digitaal portaal, moet dit onverwijld gemeld worden aan de bevoegde dienst (IPR).
Via GIPOD, het digitaal portaal van de Stad Gent of rechtstreekse contactname met de bevoegde
dienst (IPR) kan de houder van de jaartoelating nagaan of de geplande inname al dan niet conflicteert
met andere innames. De jaartoelating verleent als zodanig geen prioriteit ten opzichte van andere
innames van publieke ruimte.
De bevoegde dienst (IPR) kan het gebruik van de jaartoelating op een bepaalde plaats en/of datum
steeds weigeren wegens conflict met andere innames of andere hinderrisico’s, en de houder van de
jaartoelating verzoeken om reeds geplaatste signalisatie onmiddellijk te verwijderen.
```

### ghent-infrastructure-works-regulation-2021 p-091a92886ab9536122b2c69e (cited by lk-43f2f1b0-24a0-4b20-983a-9f331671229f, lk-6095ba47-8604-4349-88d0-4bab55e9ce40)

```text
§3. De informatieplicht van artikelen 26.2 en 26.3 zijn van toepassing, tenzij het college van
burgemeester en schepenen bij de toekenning van de jaartoelating andere voorwaarden vaststelt.
```

### ghent-infrastructure-works-regulation-2021 p-50ecfa17794aec7337e7f871 (cited by lk-43f2f1b0-24a0-4b20-983a-9f331671229f, lk-56462e53-31b0-4239-975c-26c9e2bcf5c9)

```text
§4. De algemene bepalingen inzake de uitvoering van werken (artikel 28), de uren voor uitvoering
van de werken (artikel 29) en op het vlak van veiligheid van de werf, minderhinder-maatregelen en
toegankelijkheid (artikel 34) moeten ook in het kader van werken onder jaartoelating strikt nageleefd
worden.
Reglement over infrastructuur- en nutswerken in Gent - pag 51 van 56
```

### ghent-infrastructure-works-regulation-2021 p-58061a16b7c2c842845af468 (cited by lk-43f2f1b0-24a0-4b20-983a-9f331671229f, lk-56462e53-31b0-4239-975c-26c9e2bcf5c9)

```text
Artikel 67. Maatregelen en sancties
Het college van burgemeester en schepenen kan een jaartoelating op basis van een
gemotiveerd besluit wijzigen wanneer deze jaartoelating niet of onvoldoende op maat is voor
bepaalde werken en/of signalisatie.
Onverminderd de toepassing van andere maatregelen of sancties binnen de bevoegdheden
van de Stad Gent, kunnen herhaalde inbreuken op onderhavig hoofdstuk aanleiding geven
tot een wijziging, schorsing of opheffing van de jaartoelating op basis van een gemotiveerd
besluit van het college van burgemeester en schepenen.
De wijziging, schorsing of opheffing van de jaartoelating kan op basis van een gemotiveerd
besluit van het college van burgemeester en schepenen ook toegepast worden in geval van
herhaalde inbreuken op andere bepalingen van dit reglement.
Het college van burgemeester van schepenen kan enkel beslissen over de schorsing of
opheffing van een jaartoelating na ingebrekestelling van de houder van de jaartoelating en
kennisname van diens verweer, voor zover dit tijdig is ingediend. De ingebrekestelling gebeurt
per aangetekend schrijven met e-mail kopie. Het verweer moet uiterlijk 30 kalenderdagen na
(post)datum van de ingebrekestelling via schriftelijke of elektronische weg overgemaakt
worden aan de bevoegde dienst (IPR). De bewijslast voor de tijdige indiening van het verweer
na ingebrekestelling ligt bij de houder van de jaartoelating.
HOOFDSTUK IV. SLOTBEPALINGEN
```

### ghent-infrastructure-works-regulation-2021 p-35276fd92f53ec7f2720727f (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
termijn;
c. Als de opdrachtgever niet herstelde binnen de opgelegde termijn of als de opdrachtgever
slecht herstelde, dan laat de Stad Gent ambtshalve het herstel uitvoeren door een aannemer
aangesteld door de Stad Gent.
3. In beide gevallen van ambtshalve herstel:
• meldt de Stad Gent dit aan de opdrachtgever en stuurt bewijsmateriaal mee met duidelijke
foto’s;
• kan de Stad Gent haar gemaakte kosten (inclusief administratieve en personeelskosten)
verhalen op de opdrachtgever.
Afdeling 4. Begin en uitvoering van de werken
Interpretatieve nota Stad Gent
De Stad Gent kan binnen haar bevoegdheden, in het kader van het NINF-reglement en het minderhinder-beleid,
steeds voorwaarden opleggen of maatregelen/sancties toepassen die niet uitdrukkelijk voorzien zijn in de Code.
```

### ghent-infrastructure-works-regulation-2021 p-89a183b981e86cae49c23ccf (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Artikel 21. (Aanvraag) Signalisatie van werken
Interpretatieve nota Stad Gent
De ‘signalisatievergunning’ wordt door de Stad Gent ook aangeduid als ‘uitvoeringsvergunning’, omdat deze
vergunning naast de vereiste toelating voor tijdelijke signalisatie ook de toegestane inname van het openbaar
domein, minderhinder-maatregelen en andere uitvoeringsvoorwaarden regelt.
De bevoegde dienst is de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte (IPR).
Deels afwijkende bepaling Stad Gent
Voor categorie 3 werken met verkeershinder en klantaansluitingen garandeert de Stad Gent geen standaard
antwoordtermijn van 5 werkdagen. De snelle behandeling van signalisatieaanvragen voor dergelijke werken is
mede afhankelijk van verwachte hinder en de mate waarin nutsmaatschappijen en hun aannemers het NINF-
reglement en het minderhinder-beleid naleven. Er kunnen hieromtrent bilaterale afspraken gemaakt worden
met de bevoegde dienst. De Stad Gent kan steeds opleggen dat bepaalde werken categorie 3 enkel uitgevoerd
mogen worden met een signalisatievergunning.
De aannemer van het nutsbedrijf / de opdrachtgever legt zijn signalisatieplan (met omleidingen
indien van toepassing) ter goedkeuring voor bij de politie van de Stad Gent of de Stad Gent. De Stad
Gent/politie antwoordt binnen de maand nadat de signalisatie-aanvraag werd ingediend in het geval
van werken van categorie 1 en 2 en specifieke werken (met uitzondering van klantaansluitingen). In
Reglement over infrastructuur- en nutswerken in Gent - pag 22 van 56
het geval van categorie 3 werken met verkeershinder en in het geval van klantaansluitingen
antwoordt de Stad Gent binnen de vijf werkdagen nadat de signalisatie-aanvraag werd ingediend.
```

### ghent-infrastructure-works-regulation-2021 p-111b3a0fdf9df016201d9485 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
De signalisatie aanvraag mag parallel ingediend worden met de vraag* voor het werk. Voor
signalisatieaanvragen waarvoor de urgentie wordt vermeld in de vraag*, houdt de Stad Gent de
beoordelingsperiode zo kort mogelijk.
De aanvraag vermeldt o.a. ook:
• De naam van de opdrachtgever
• Het dossiernummer van de opdrachtgever
• de naam van de verantwoordelijke voor de aangebrachte signalisatie; een telefoonnummer dat
24 uur op 24 en 7 dagen op 7 bereikbaar is
• De aannemer en zijn/haar werfleider en hun coördinaten (naam, adres, telefoonnummer en/of
GSM nummer).
• de werfzone op plan met aanduiding van de laad- en loszones (in het geval van werken van
categorie 1 en 2 en specifieke werken)
• de aanduiding van de stapelruimte op plan (in het geval van werken van categorie 1 en 2 en
specifieke werken)
• voorstel van afspraken met de relevante diensten als de huisvuilophaling, het openbaar vervoer
of de noodhulp niet meer kan verzekerd worden door de omvang of door de aard van de werken
• hoe de signalisatie rekening houdt met het STOP-beginsel (art. 4, al. 2, 1° Mobiliteitsdecreet) en
voldoende duidelijk is voor de zwakke weggebruikers
• omleidingssignalisatie indien van toepassing. De aanvraag doet hiervoor een voorstel.
• Voorstel van startdatum en duur van de werken
```

### ghent-infrastructure-works-regulation-2021 p-e0ec7cd47883800fdc3d6590 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
In de signalisatievergunning voor werken kan de Stad Gent onder meer opnemen:
• specifieke 'minder hinder' voorwaarden en voorwaarden inzake toegankelijkheid, voor zover
gemotiveerd door specifieke omstandigheden,
• Een tijdsvenster voor de uitvoering van werken. Dit tijdsvenster en het tijdsvenster in het
antwoord*** op de vraag* (van zodra gekend) worden op elkaar afgestemd.
• Bijzondere voorwaarden voor de uitvoering van de werken.
De werken mogen pas starten nadat de nodige signalisatie is aangebracht volgens een goedgekeurd
signalisatieplan en nadat andere vereiste goedkeuringen (antwoord*** op vraag* voor werken
(art.17), …) en meldingen zijn gebeurd.
De signalisatievergunningverlener (of de contactpersoon van de Stad Gent na overleg met de
vergunningverlener) kan bijkomende richtlijnen geven omwille van de veiligheid of mobiliteit. Zij
bezorgt deze schriftelijk aan de aannemer (en in voorkomend geval aan de vergunningverlener) en
de aannemer past de signalisatie onmiddellijk aan.
Tijdens de duur van de werken zorgt het nutsbedrijf / de opdrachtgever ervoor dat het aanspreekpunt
werfsignalisatie, met naam en telefoonnummer, als “verantwoordelijke werfsignalisatie” voorbij het
werk vermeld wordt in het geel op een bord met zwarte achtergrond (M.B. 07.05.1999 betreffende
het signaleren van werken en verkeersbelemmeringen op de openbare weg).
Als deze signalisatie ontbreekt of niet conform de signalisatievergunning of bijkomende richtlijnen
werd aangebracht, dan meldt de Stad Gent of de politie dit aan de verantwoordelijke voor de
Reglement over infrastructuur- en nutswerken in Gent - pag 23 van 56
```

### ghent-infrastructure-works-regulation-2021 p-28039aa2de438ee5a6885df8 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
signalisatie. Deze plaats of corrigeert de signalisatie zo spoedig mogelijk, en uiterlijk binnen 1 u (zoals
bepaald in het SB 250) als de veiligheid in het gedrang is, of binnen 24 u in andere gevallen na de
melding door de Stad Gent of de politie. Als dit na 1 uur, respectievelijk 24 uur niet in orde werd
gebracht, dan kan de Stad Gent of de politie de ontbrekende signalisatie ambtshalve
plaatsen/verwijderen (eventueel door een gespecialiseerd bedrijf). Bij acute veiligheidsproblemen
kan de Stad Gent ook onmiddellijk ambtshalve optreden.
Als de Stad Gent ambtshalve optreedt, dan zorgt ze voor duidelijk beeldmateriaal (foto’s) als bewijs
en kan ze de kosten (inclusief administratieve en personeelskosten) verhalen op het nutsbedrijf of de
opdrachtgever.
```

### ghent-infrastructure-works-regulation-2021 p-42ddf2911ac1140e0c8f1c06 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Artikel 22. Jaarvergunning voor signalisatie
Afwijkende bepaling Stad Gent
Dit artikel is niet van toepassing in de Stad Gent. De jaarvergunning voor signalisatie wordt geregeld in
Hoofdstuk III van dit reglement(Jaartoelating voor bepaalde nuts- en infrastructuurswerken en signalisatie).
(…)
```

### ghent-infrastructure-works-regulation-2021 p-447b5c75683b8eba0eaa4672 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab, lk-56462e53-31b0-4239-975c-26c9e2bcf5c9, lk-5e377930-6684-40f9-baff-e1dc453e9cbb, lk-65b93859-8a85-4a37-b0c0-25dec156da2b, lk-678f460d-4a87-4236-9834-1980e42b62f7, lk-78b628dd-8992-4475-9c69-3af805912635, lk-80e62468-8e05-4810-8074-4283fe193b6b, lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
Artikel 68. Opheffingsbepaling
Het reglement op werken aan nutsvoorzieningen op het gemeentelijk openbaar domein,
goedgekeurd door de gemeenteraad op 24 juni 2003, wordt opgeheven door de inwerkingtreding
van onderhavig reglement.
```

### ghent-infrastructure-works-regulation-2021 p-71377f919189b37521664418 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab, lk-5e377930-6684-40f9-baff-e1dc453e9cbb, lk-65b93859-8a85-4a37-b0c0-25dec156da2b, lk-678f460d-4a87-4236-9834-1980e42b62f7, lk-78b628dd-8992-4475-9c69-3af805912635, lk-80e62468-8e05-4810-8074-4283fe193b6b, lk-8b58749c-7629-4e66-9b84-b9833325cadf)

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

### ghent-infrastructure-works-regulation-2021 p-23ee74bdfa03b522e12998a0 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab, lk-5e377930-6684-40f9-baff-e1dc453e9cbb, lk-65b93859-8a85-4a37-b0c0-25dec156da2b, lk-678f460d-4a87-4236-9834-1980e42b62f7, lk-78b628dd-8992-4475-9c69-3af805912635, lk-80e62468-8e05-4810-8074-4283fe193b6b, lk-8b58749c-7629-4e66-9b84-b9833325cadf)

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

### road-works-signalling-ministerial-decree-1999 p-531bee79f0e545f0f4cac297 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in ��n richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de inplanting van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER", van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.1.3� Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
3.1.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
3.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan be�nvloeden.
3.2.1� Signalisatie op afstand :
a) De hierna vermelde afstanden zijn benaderend en worden gemeten vanaf de inrichting geplaatst op de plaats waar het werk begint; zij mogen aangepast worden aan de plaatsgesteldheid.
b) Het verkeersbord A31 wordt geplaatst op 300 m en aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
c) Het verkeersbord A31 of een beter aangepast gevaarsbord wordt geplaatst op 150 m. Een verkeersbord C43 dat de snelheid tot 50 km/h beperkt, mag onder het gevaarsbord aangebracht worden indien tenminste de plaatsgesteldheid niet voordien reeds een lagere snelheid vereiste.
Dit verkeersbord C43 dat de snelheid tot 50 km/h beperkt, wordt op 200 m aangekondigd door een identiek verkeersbord, aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31, of een beter aangepast gevaarsbord, en C43 opgenomen in de inrichting.
3.2.2� Signalisatie ter plaatse aan het begin van het werk :
```

### road-works-signalling-ministerial-decree-1999 p-f700156632f75ea2e42c9cdd (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45� naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag worden vervangen door of aangevuld met de inrichting van type II van bijlage 3 bij dit besluit.
3.2.3� Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt langsheen het werk een gang aangebracht van :
- ten minste 1,50 m wanneer slechts ��n van de categorie�n van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
3.2.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden worden geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Tussen 50 m en 100 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,12 m.
```

### road-works-signalling-ministerial-decree-1999 p-b9f54714fe083f514e858f07 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 4. Werken van 3e categorie.
4.1. Werken die het verkeer sterk hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat ten minste een rijstrook of de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan.
4.1.1� Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dat geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h, geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.1.2� Signalisatie ter plaatse aan het begin van het werk :
a) Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45� naar beneden gericht is, wordt geplaatst boven het hek; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1 m. Het aantal lichten mag niet kleiner zijn dan drie.
b) Indien om een of andere reden het hek niet helemaal de toegang verhindert tot de rijbaan of tot het gedeelte van de rijbaan dat aan het verkeer onttrokken is, worden tijdens de dag verkeerskegels geplaatst in het verlengde van het hek, ten einde gans het gedeelte van de openbare weg dat voor de weggebruikers ontoegankelijk gemaakt is, afdoende aan te duiden.
c) Indien op het gedeelte van de rijbaan dat nog toegankelijk is voor het verkeer, dat verkeer slechts toegelaten wordt in ��n richting, wordt boven het hek, geplaatst aan het tegenovergestelde uiteinde van het werk en dat het verkeer op dit gedeelte van de rijbaan verhindert, in het midden een verkeersbord C1 aangebracht, waarvan de onderrand zich op ten minste 1,50 m boven de grond bevindt. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
d) Indien de opstelling van het werk zo is dat het verkeer op de rijbaan in de twee richtingen verboden is, wordt boven het hek, geplaatst aan elk van de uiteinden van het werk, in het midden een verkeersbord C3 aangebracht, eventueel aangevuld met een onderbord "UITGEZONDERD PLAATSELIJK VERKEER" van het type II van bijlage 1 bij dit besluit; de onderrand van dit verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven het verkeersbord geplaatst.
e) De inrichting bedoeld onder a) mag vervangen worden door of aangevuld met de inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.1.3� Zijdelingse signalisatie :
De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
```

### road-works-signalling-ministerial-decree-1999 p-09163eaf5d12d26e7e46c833 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
4.1.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk, of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 50 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
4.2. Werken die het verkeer weinig hinderen.
Het betreft de werken die op welke plaats ook, zo breed zijn dat minder dan een rijstrook of minder dan de breedte van een rijstrook onttrokken wordt aan het verkeer op de rijbaan, alsook deze die ingeplant zijn buiten de rijbaan maar die het verkeer op die rijbaan be�nvloeden.
4.2.1� Signalisatie op afstand :
a) Het verkeersbord A31 wordt geplaatst op ongeveer 150 m van de inrichting, aangebracht op de plaats waar het werk begint.
Deze afstand mag aangepast worden aan de plaatsgesteldheid; in dit geval wordt dit verkeersbord aangevuld met een onderbord van het type I van bijlage 1 bij dit besluit.
b) Verkeersborden van het model F79 tot F85 mogen gebruikt worden.
c) Indien de plaatsgesteldheid het vereist, mag een verkeersbord C43 dat de snelheid beperkt tot 30 km/h geplaatst worden.
d) De inrichting van type I van bijlage 3 bij dit besluit mag worden geplaatst. In dit geval, worden de verkeersborden A31 en C43 opgenomen in de inrichting.
4.2.2� Signalisatie ter plaatse aan het begin van het werk :
Een inrichting van bijlage 4 bij dit besluit wordt geplaatst aan het begin van het werk.
Indien minstens een gedeelte van het werk op de rijbaan ligt, wordt een verkeersbord D1 waarvan de pijl onder een hoek van ongeveer 45� naar beneden gericht is, geplaatst boven de inrichting; de onderrand van het verkeersbord bevindt zich op ten minste 1,50 m boven de grond. Een oranjegeel knipperlicht wordt boven dit verkeersbord geplaatst.
Over de ganse breedte van het hek worden oranjegele knipperlichten vastgemaakt met een tussenafstand van ten hoogste 1,00 m. Het aantal lichten mag niet kleiner zijn dan drie.
Deze inrichting mag vervangen worden door of aangevuld met een inrichting van type I van bijlage 3 bij dit besluit waarop het verkeersbord D1 is aangebracht.
4.2.3� Zijdelingse signalisatie :
a) De zijdelingse afbakening wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit.
```

### road-works-signalling-ministerial-decree-1999 p-395ec86b3b08b527bf0b65e8 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Wanneer verkeerskegels worden gebruikt, hebben zij een hoogte van ten minste 0,40 m.
Deze afbakeningsmiddelen zijn ten hoogste 30 m van elkaar verwijderd; zij zijn voorzien van een verlichting met witte of geelachtige lampen.
b) Indien de inplanting van het werk de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen noodzaakt om het trottoir of het fietspad te verlaten en de rijbaan te volgen, wordt een gang aangebracht langsheen het volledige werk van :
- ten minste 1,50 m wanneer slechts ��n van de categorie�n van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
In dit geval wordt :
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van dat van de andere weggebruikers, aangebracht en verlicht, overeenkomstig de bepalingen van a) hierboven;
- de afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen scheidt van het werk zelf, aangebracht over de volledige lengte, hetzij door een voldoende stevige inrichting, hetzij door een beschermnet, en op gepaste manier verlicht.
4.2.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 en de verkeersborden die het einde van een verbod aanduiden, worden geplaatst op ten hoogste 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Op ten hoogste 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
De letters en cijfers op dit bord hebben een hoogte van ten minste 0,06 m.
```

### road-works-signalling-ministerial-decree-1999 p-60f4bf01e0b014bb43515700 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 5. Werken van 4e categorie.
5.1. De ligging van het werk noodzaakt de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen om het trottoir of fietspad te verlaten, zonder op de rijbaan te komen.
5.1.1� signalisatie op afstand :
een verkeersbord A31 aangevuld met een onderbord van type I van bijlage 1 bij dit besluit, wordt geplaatst op 50 m v��r het begin van het werk.
5.1.2� signalisatie ter plaatse aan het begin van het werk :
een inrichting van bijlage 4 bij dit besluit moet aan het begin van het werk geplaatst worden. Er moet ten minste ��n oranjegeel knipperlicht op de inrichting geplaatst worden.
5.1.3� zijdelingse signalisatie :
a) Langsheen het werk wordt een gang aangebracht van :
- ten minste 1,50 m wanneer slechts ��n van de categorie�n van weggebruikers er moet gebruik van maken;
- ten minste 2 m wanneer zowel voetgangers, fietsers als bestuurders van tweewielige bromfietsen er samen moeten gebruik van maken. Wanneer in uitzonderlijke omstandigheden de plaatsgesteldheid dit niet toelaat, mag de breedte van de gang teruggebracht worden tot 1 m.
b) De zijdelingse afbakening die het verkeer van de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen van dat van de andere weggebruikers scheidt, wordt aangebracht door een van de middelen van type II van bijlage 2 bij dit besluit en op gepaste manier verlicht.
Wanneer verkeerskegels worden gebruikt, hebben zij een minimale hoogte van 0,40 m.
c) Wanneer het niveauverschil tussen het werk en de plaats waar de voetgangers, de fietsers en de bestuurders van tweewielige bromfietsen zich bevinden meer dan 0,20 m bedraagt, wordt over de volledige lengte hetzij een voldoende stevige inrichting, hetzij een beschermnet aangebracht.
Indien dit niveauverschil minder dan 0,20 m bedraagt, worden de verkeerskegels van type II van bijlage 2 bij dit besluit gebruikt.
Zij worden ten hoogste op 5 m van elkaar geplaatst.
Zij hebben een minimale hoogte van 0,40 m.
d) De zijdelingse signalisatie wordt op gepaste manier verlicht met witte of gele lampen.
5.1.4� Signalisatie van het einde van het werk :
a) Het verkeersbord F47 wordt geplaatst op ongeveer 25 m voorbij het einde van het werk of voorbij het laatste afbakeningsmiddel.
b) Ongeveer 30 m voorbij het werk plaatst de aannemer een bord waarop in het geel, op een zwarte achtergrond, de naam staat van de verantwoordelijke voor de signalisatie en diens telefoonnummer.
```

### road-code-1975 p-b3f415516615927788474732 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
77.8. <Ingevoegd bij KB 1997-07-16/32, art. 14, 2�; Inwerkingtreding : 01-10-1997> Een dambordmarkering die bestaat uit witte vierkanten, mag op de grond worden aangebracht.
[3 Zij bakent af:
- de bijzonder overrijdbare bedding voorbehouden aan voertuigen van geregelde diensten voor gemeenschappelijk vervoer,
- de plaats die deze beddingen met elkaar verbindt of het begin of einde aankondigt van die bedding,
- een overweg.]3
Stilstaan en parkeren op deze markering is verboden.
----------
(1)<W 2022-05-15/07, art. 12, 099; Inwerkingtreding : 01-07-2022>
(2)<KB 2022-07-30/21, art. 26, 100; Inwerkingtreding : 01-10-2022>
(3)<KB 2022-07-30/21, art. 27, 100; Inwerkingtreding : 01-10-2022>
HOOFDSTUK IV. - ALLERHANDE BEPALINGEN.
```

### road-code-1975 p-2b1dedac0bcd49515cca219d (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 78. SIGNALEREN VAN WERKEN EN VERKEERSBELEMMERINGEN.
78.1.1. Het signaleren van de op de openbare weg aangebrachte werken valt ten laste van diegene die de werken uitvoert.
Wanneer verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden moeten worden aangewend, mag deze signalisatie slechts worden aangebracht op voorwaarde dat daartoe toelating is gegeven :
- door de Minister tot wiens bevoegdheid het beheer van de autosnelwegen behoort of door zijn gemachtigde, zo het een autosnelweg betreft;
- door de burgemeester of zijn gemachtigde zo het een andere openbare weg betreft.
De toelating bepaalt in elk geval de verkeerstekens die zullen gebruikt worden.
78.1.2. De verkeerstekens moeten weggenomen worden door diegene die de werken uitvoert zodra deze be�indigd zijn.
78.2. De verkeersbelemmeringen moeten worden gesignaleerd :
- hetzij door de overheid die het beheer van de openbare weg heeft, wanneer het een belemmering betreft die niet te wijten is aan de daad van een derde;
- hetzij door hem die de belemmering in het leven geroepen heeft.
Ingeval deze laatste in gebreke blijft, neemt de overheid die het beheer van de openbare weg heeft, deze verplichting op zich; de kosten die hieruit voortvloeien kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
Art. 78_WAALS_GEWEST.
<Opgeheven bij DWG 2018-07-17/04, art. 89, 079; Inwerkingtreding : 01-01-2019>
```

### road-code-1975 p-51edaa91f897d024451bb8b5 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 79. AFBAKENING VAN DE OPENBARE WEG.
De randen van de openbare weg of van de rijbaan mogen gesignaleerd worden door reflectoren.
Deze reflectoren moeten zodanig aangebracht zijn dat de weggebruikers aan hun rechterzijde slechts de rode of oranje en aan hun linkerzijde slechts de witte reflectoren zien.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-c6811e36d20ff58989a2dc30 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 54. Het is verboden op de openbare weg reclameborden, uithangborden of andere inrichtingen aan te brengen die voldoen aan een van de volgende voorwaarden:
1� ze kunnen de bestuurders verblinden;
2� ze kunnen de bestuurders in dwaling brengen;
3� ze stellen verkeersborden voor of bootsen ze na, ook al is het maar gedeeltelijk;
4� ze kunnen van ver met verkeersborden worden verward;
5� ze verminderen op enige andere wijze, dan de wijze, vermeld in punt 1� tot en met 4�, de doelmatigheid van de verkeersborden.
Het is verboden een luminositeit met een rode of groene tint te geven aan alle reclameborden, uithangborden of inrichtingen die zich, binnen een afstand van 75 meter van een verkeerslicht, op minder dan zeven meter boven de grond bevinden.
Afdeling 2. - Signalisatie van werken en verkeersbelemmeringen
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-07eb2ebb82cb67391885fc34 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 55. Het signaleren van werken op de openbare weg valt ten laste van diegene die de werken uitvoert.
Als verkeersborden betreffende de voorrang, verbodsborden, gebodsborden, verkeersborden betreffende het stilstaan en parkeren of voorlopige markeringen die de rijstroken aanduiden, moeten worden gebruikt, mogen die verkeerstekens alleen worden aangebracht op voorwaarde dat daarvoor toelating is gegeven door een van de volgende personen:
1� de Vlaamse minister, bevoegd voor weggebonden mobiliteit en transport, of de gemachtigde van de minister, als het een autosnelweg betreft;
2� de burgemeester of de gemachtigde van de burgemeester, als het een andere openbare weg betreft dan de openbare weg, vermeld in punt 1�.
De toelating, vermeld in het tweede lid, bepaalt altijd de verkeerstekens die zullen worden gebruikt.
Diegene die de werken uitvoert neemt de verkeerstekens, vermeld in het tweede lid, weg, zodra de werken zijn be�indigd.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-ee1947cf76b3130ca81e50d7 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 56. Verkeersbelemmeringen worden gesignaleerd door een van de volgende instanties of personen:
1� de overheid die het beheer van de openbare weg heeft, als het een belemmering betreft die niet te wijten is aan de daad van een derde;
2� diegene die de belemmering in het leven geroepen heeft.
Als diegene die de belemmering in het leven geroepen heeft, in gebreke blijft, signaleert de overheid die verantwoordelijk is voor het beheer van de openbare weg de verkeersbelemmeringen.
De kosten die voortvloeien uit de toepassing van het tweede lid, kunnen door die overheid teruggevorderd worden van de in gebreke gebleven persoon.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-b5f39022c3539bebdd0f242a (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 61. Het koninklijk besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg wordt opgeheven.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-da66ec27b48244ef0bde6917 (cited by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 62.Dit besluit treedt in werking op [1 1 juni 2027]1.
----------
(1)<BVR 2026-06-26/11, art. 1, 002; Inwerkingtreding : 20-07-2026>
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-5266f9d7f33372debb099edc (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 63. De Vlaamse minister, bevoegd voor het gemeenschappelijk vervoer, de Vlaamse minister, bevoegd voor het algemeen mobiliteitsbeleid, en de Vlaamse minister bevoegd voor weggebonden mobiliteit en transport, zijn, ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-traffic-regulation-government-decree-2024-07-19 p-50ca62741d7cd66cc20924e6 (context by lk-4decdd2d-ec7a-4049-b184-138f9d1678ab)

```text
Art. 60. Het is verboden:
1� de grenswaarden voor het geluidsniveau te overschrijden die zijn vastgesteld in het koninklijk besluit van 15 maart 1968 of het koninklijk besluit van 10 oktober 1974;
2� luchtbezoedelende gassen te verspreiden die de grenswaarden overschrijden die vastgesteld zijn door het koninklijk besluit van 15 maart 1968.
HOOFDSTUK 9. - Slotbepalingen
```

### ghent-infrastructure-works-regulation-2021 p-f76a9bcdf6b63d95926d69d0 (context by lk-5e377930-6684-40f9-baff-e1dc453e9cbb)

```text
• Vermoedelijke startdatum
• Uitvoeringstermijn
• Vermoedelijke hinder – standaard beschrijving mag
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Contact van de werfverantwoordelijke (minstens een telefoonnummer)
• Melding dat het telefoonnummer voor vragen over de werfsignalisatie terug te vinden is op een
bord langs de werf
• Fasering van de werken (standaard beschrijving mag)
• De specifieke afspraken met de diensten voor afvalinzameling (indien dit nodig is door de omvang
of door de aard van de werken)
Voor aanvang van de werken bezorgt het nutsbedrijf / de opdrachtgever aan de Stad Gent digitaal
een kopie van deze brief .
Een bord aan de werf vermeldt de naam van de opdrachtgever, een telefoonnummer van de
opdrachtgever de startdatum, de vermoedelijke einddatum of de uitvoeringstermijn.
Elke opdrachtgever neemt het initiatief voor de informatieverstrekking over haar eigen werken,
behalve als tijdens het voorafgaandelijk overleg de Stad Gent hierover anders oordeelt. Als de Stad
Gent meer uitgebreide communicatie-initiatieven wenst te nemen, dan gebeurt dit in samenwerking
met de nutsbedrijven/ andere opdrachtgevers.
Aanzienlijke verlenging van de duurtijd van de werken of veranderingen in de fasering worden met
de Stad Gent besproken (volgens art. 41) en worden in overleg met de Stad Gent gemeld aan de
```

### ghent-infrastructure-works-regulation-2021 p-1bd6e7be8caecfab79431f39 (cited by lk-5e377930-6684-40f9-baff-e1dc453e9cbb)

```text
inwoners.
26.3. Werken van categorie 3 en dringende werken
Deels afwijkende bepaling Stad Gent
Voor werken van categorie 3 en dringende werken die uitvoerbaar zijn met een jaartoelating, zoals voorzien in
Hoofdstuk III van dit reglement, wordt de informatieplicht nader geregeld door de jaartoelating.
Voor werken van categorie 3 die niet uitvoerbaar zijn met een jaartoelating en die impact hebben op de toegang
tot handels- en horecazaken, bedrijven of gemeenschapsvoorzieningen, dan wel het vergund gebruik van
aanpalend openbaar domein voor terrassen, uitstallingen e.d. of bij werken die gepaard gaan met een
onderbreking van de toelevering van nutsvoorzieningen, moet ten laatste 5 kalenderdagen vóór de start van de
werken rechtstreeks contact opgenomen worden met de uitbaters om de best mogelijke aanpak te bespreken.
Reglement over infrastructuur- en nutswerken in Gent - pag 27 van 56
Andere of bijkomende voorwaarden inzake informatie en communicatie kunnen via de vereiste vergunning(en)
opgelegd worden of van toepassing zijn op basis van afspraken tussen de Stad Gent en de opdrachtgever van
de werken.
Dringende werken moeten onmiddellijk, vóór de start van de uitvoering, telefonisch en per e-mail gemeld
worden aan de contactpersoon bij de dienst Wegen, Bruggen en Waterlopen, afdeling Innames Publieke Ruimte
(IPR). Bij dringende werken met ernstige verkeershinder moet ook de politie onmiddellijk op de hoogte worden
gebracht.
Bij elk werk van categorie 3 en dringend werk vermeldt een bord aan de werf de naam van de
opdrachtgever, een telefoonnummer van de opdrachtgever, de startdatum, de vermoedelijke
```

### ghent-infrastructure-works-regulation-2021 p-4976ed2df784129f371f56a6 (cited by lk-5e377930-6684-40f9-baff-e1dc453e9cbb)

```text
einddatum / de uitvoeringstermijn, en dit van bij de start tot en met (voorlopig) herstel van het werk.
Ook moet de aannemer ten laatste de dag dat het werk start een kaart bussen bij de bewoners van
de panden in de directe omgeving van het werk met:
• Naam van de opdrachtgever
• Beschrijving van het werk (inclusief indien van toepassing: informatie (dit mag algemeen zijn) over
tijdelijk en definitief herstel)
• de uitvoeringstermijn
• Contact van het nutsbedrijf / de opdrachtgever (minstens een telefoonnummer)
• Indien van toepassing: melding dat het telefoonnummer voor vragen over de werfsignalisatie
terug te vinden is op een bord langs de werf
26.4. Niet naleving informatieplicht
Als de Stad Gent vaststelt dat de melding van de start van de werken of de schriftelijke informatie
aan de bewoners niet gebeurd is of niet tijdig bezorgd is, dan kan ze de start van de werken uitstellen
of de werken stilleggen tot de noodzakelijke informatie bezorgd is plus de minimale termijn voor de
start van het werk dat de info geleverd moest worden volgens art. 24-26.
Tijdens de stilstand van de werken kan de Stad Gent minder hinder maatregelen opleggen of deze
ambtshalve treffen en de kosten (inclusief administratieve en personeelskosten) verhalen op de
opdrachtgever.
De Stad Gent kan tevens de opdrachtgever aanmanen om de infoborden langs de werf te plaatsen of
om de noodzakelijke informatie/melding van de start alsnog te bezorgen.
```

### ghent-infrastructure-works-regulation-2021 p-b7a89f0c957dd015d5487809 (context by lk-5e377930-6684-40f9-baff-e1dc453e9cbb)

```text
Als het informeren niet volgens art. 24-26 werd uitgevoerd, dan kan de Stad Gent deze informatie
ambtshalve verstrekken en de kosten (inclusief administratieve en personeelskosten) doorrekenen
aan de opdrachtgever.
De opdrachtgever neemt geldstraffen per dag van het niet naleven van de informatieplichten op in
haar contracten met de uitvoerders. De opdrachtgever engageert zich om deze geldstraffen toe te
passen bij effectieve overtredingen. Op vraag van de Stad Gent moet de opdrachtgever aantonen dat
de geldstraffen zijn toegepast bij effectieve overtredingen.
```

### ghent-infrastructure-works-regulation-2021 p-1f15bd5ebbd1be7af7dfe25e (context by lk-6095ba47-8604-4349-88d0-4bab55e9ce40)

```text
Artikel 66. Voorwaarden voor het gebruik van de jaartoelating
```

### ghent-infrastructure-works-regulation-2021 p-8a6e7707ab7cc4c4298a5711 (cited by lk-6095ba47-8604-4349-88d0-4bab55e9ce40)

```text
§1. De jaartoelating mag enkel gebruikt worden voor de toegestane werken/signalisatie, in het kader
van de eigen activiteiten van de onderneming die er de houder van is. Indien de houder van de
jaartoelating beroep doet op onderaannemers, blijft hij ten aanzien van de Stad Gent rechtstreeks
aansprakelijk voor de naleving van dit reglement.
De jaartoelating moet steeds ter plaatse voorgelegd kunnen worden, evenals het bewijs van melding
overeenkomstig artikel 66 §2.
```

### ghent-infrastructure-works-regulation-2021 p-62f487df23fefa1bfcb408c2 (context by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

```text
andere onderdelen van de infrastructuur, dan neemt hij onmiddellijk contact op met het betreffende
nutsbedrijf.
Afwatering wordt te allen tijde gevrijwaard. Waterslikkers moeten hiertoe te allen tijde vrij blijven.
Hieraan moet specifieke aandacht besteed worden bij het reinigen van de weg, bij stockage, bij
bemalingen, bij uitvoering en bij het beëindigen van de werken.
```

### ghent-infrastructure-works-regulation-2021 p-b285d69e351670c4c9e74b50 (cited by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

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

### ghent-infrastructure-works-regulation-2021 p-f30c9f7623d98a431c8ad1e4 (context by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

```text
De Stad Gent kan voor specifieke situaties ook specifieke uren voor uitvoering van de werken
opleggen.
Reglement over infrastructuur- en nutswerken in Gent - pag 30 van 56
```

### ghent-infrastructure-works-regulation-2021 p-80555a0ddae329c320c2d636 (context by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

```text
aanvaard wordt als afdoende bewijs, dan wordt ervan uitgegaan dat de werfzone in goede staat
verkeerde voor de werken. Voor werken van categorie 3 wordt er in dat geval vanuit gegaan dat de
werfzone in dezelfde staat verkeert als het omliggende domein.
```

### ghent-infrastructure-works-regulation-2021 p-7ef260ef3c287ae5df51e714 (cited by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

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

### ghent-infrastructure-works-regulation-2021 p-6d7c6a72b01f5aaf54291b50 (context by lk-65b93859-8a85-4a37-b0c0-25dec156da2b)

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

### ghent-infrastructure-works-regulation-2021 p-171393f550d1f238da220974 (context by lk-678f460d-4a87-4236-9834-1980e42b62f7)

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

### ghent-infrastructure-works-regulation-2021 p-b1791cc18234c0bde984bcc9 (cited by lk-678f460d-4a87-4236-9834-1980e42b62f7)

```text
Artikel 32. Boringen
Boringen in langsrichting kunnen enkel worden toegestaan mits de Stad Gent toestemming geeft.
Pneumatische boringen zijn ten allen tijde verboden voor werken in het openbaar domein, tenzij in
uitzonderlijke omstandigheden, na onderling overleg en mits risico-analyse van de bouwheer.
```

### ghent-infrastructure-works-regulation-2021 p-7dc7c2dcf124da8d3150385f (context by lk-678f460d-4a87-4236-9834-1980e42b62f7)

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

### ghent-infrastructure-works-regulation-2021 p-40ebc12a29a94fcbca3a6684 (context by lk-678f460d-4a87-4236-9834-1980e42b62f7)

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

### ghent-infrastructure-works-regulation-2021 p-b8cc7d3dc0d64284db57099c (cited by lk-678f460d-4a87-4236-9834-1980e42b62f7)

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

### ghent-infrastructure-works-regulation-2021 p-62a490f95b10d816b2de4e54 (context by lk-678f460d-4a87-4236-9834-1980e42b62f7)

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

### ghent-infrastructure-works-regulation-2021 p-a82c3bf9e1480eeaedcb3d04 (cited by lk-78b628dd-8992-4475-9c69-3af805912635)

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

### ghent-infrastructure-works-regulation-2021 p-658c9df2648bbe28862d33cc (cited by lk-78b628dd-8992-4475-9c69-3af805912635)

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

### ghent-infrastructure-works-regulation-2021 p-2c80f4f87d67fad0f638b61c (cited by lk-78b628dd-8992-4475-9c69-3af805912635)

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

### ghent-infrastructure-works-regulation-2021 p-64a74abaa1357db01a8d1188 (context by lk-78b628dd-8992-4475-9c69-3af805912635)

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

### ghent-infrastructure-works-regulation-2021 p-4109fff44837f8ca864f4dcd (cited by lk-78b628dd-8992-4475-9c69-3af805912635)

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

### ghent-infrastructure-works-regulation-2021 p-b8372c142e7e0d48167e6889 (cited by lk-78b628dd-8992-4475-9c69-3af805912635)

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

### ghent-infrastructure-works-regulation-2021 p-95bfec469df38ba967146870 (context by lk-78b628dd-8992-4475-9c69-3af805912635)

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

### ghent-infrastructure-works-regulation-2021 p-f8fd940861d7d4415d66c64d (context by lk-80e62468-8e05-4810-8074-4283fe193b6b)

```text
op de eerstvolgende werkdag na verwittiging ter plaatse te komen om de leiding te identificeren in
aanwezigheid van de opdrachtgever van het werk. Alle kabel- en leidingbeheerders delen ten laatste
op het einde van die werkdag schriftelijk of op mail (om de verantwoordelijkheid duidelijk vast te
leggen) mee of ze eigenaar of beheerder zijn van de onbekende leiding of niet.
Als een kabel- en leidingbeheerder pas later een beslissing neemt of niet uitgenodigd werd omdat hij
niet correct geregistreerd was in KLIP/KLIM, dan zijn de stilstandskosten van de (wegenis)aannemer
te zijner laste. Als geen van de kabel en leidingbeheerders acht eigenaar of beheerder te zijn van de
nutsleiding die hinder oplevert voor de werken, dan beslist de opdrachtgever van het werk om de
leiding te laten identificeren door deze te laten knippen. In opdracht van de opdrachtgever van het
werk wordt de leiding op een veilige manier geknipt door een leidingenbedrijf of een ander bedrijf
die over de nodige expertise beschikt. Noch de opdrachtgever van het werk, noch de uitvoerder van
het knippen van de leiding zijn aansprakelijk voor eventuele schade die het gevolg kan zijn van het
knippen ervan. Het leidingenbedrijf dat eigenaar van die leiding is, is hiervoor wel aansprakelijk. Na
dit knippen is het type leiding gekend en in regel ook de eigenaar of beheerder van de leiding.
```

### ghent-infrastructure-works-regulation-2021 p-6c1e0f77a7e8085b245b8288 (cited by lk-80e62468-8e05-4810-8074-4283fe193b6b)

```text
Artikel 34. Veiligheid van de werf, minderhinder maatregelen en toegankelijkheid
34.1. Minderhindermaatregelen en toegankelijkheid
Aanvullende bepaling Stad Gent
De Stad Gent kan in het kader van haar minderhinder-beleid steeds voorwaarden opleggen die niet uitdrukkelijk
voorzien zijn in de Code of die hiervan afwijken.
Terzake wordt o.m. ook verwezen naar de aanvullende en afwijkende bepalingen bij artikel 26 (Informatieplicht
naar de bewoners), artikel 28 (Algemene bepalingen bij de uitvoering van de werken) en artikel 29 (Uren voor
de uitvoering van de werken).
Bij het plaatsen van vergunde signalisatie zijn de volgende principes strikt na te leven.
De signalisatie moet vóór de aanvang van de inname volledig conform de verkeersreglementering geplaatst
worden en is onmiddellijk erna te verwijderen.
Parkeer(verbods)borden moeten ten laatste 48u vóór de aanvang van de inname geplaatst worden, d.i. de
uiterste termijn voor de kennisgeving van de nummerplaten van voertuigen die op dat moment tussen de borden
geparkeerd staan. Deze kennisgeving moet steeds gebeuren via het daartoe bestemde e-formulier op de website
van de Stad Gent.
Reglement over infrastructuur- en nutswerken in Gent - pag 32 van 56
De data en uren op het blauwe onderbord van parkeer(verbods)borden zijn zodanig in te vullen dat
parkeerplaatsen niet langer dan noodzakelijk onttrokken worden aan het publiek gebruik, desgevallend
overeenkomstig de vergunning
De vergunninghouder neemt alle redelijke maatregelen ter voorkoming van misbruiken, ongevallen of hinder
```

### ghent-infrastructure-works-regulation-2021 p-011d392986bdc83267611a47 (cited by lk-80e62468-8e05-4810-8074-4283fe193b6b)

```text
(zoals het degelijk vastmaken van verkeersborden, palen en voeten).
De vergunde signalisatie wordt tijdig, duidelijk zichtbaar maar ook steeds op de minst hinderlijke wijze
opgesteld, en mag geen belemmering vormen voor het veilig en vlot verkeer op de rijweg, voet- en fietspaden.
De borden worden op of tegen de parkeerstrook of op de berm geplaatst, niet op het voet- of fietspad. De
veiligheid voor voetgangers en fietsers moet altijd worden gegarandeerd. Voor de plaatsing van de borden kan
enkel worden afgeweken als er feitelijk geen enkele andere mogelijkheid is en op voorwaarde dat het vlot
verkeer van voetgangers en fietsers zo min mogelijk in het gedrag komt.
Borden ‘fietsers afstappen’ zijn in principe niet toegestaan.
Zowel de Stad Gent als de nutsbedrijven / andere opdrachtgevers engageren zich om bij de uitvoering
van hun werken maximaal de hinder voor de burger te beperken en minderhindermaatregelen te
voorzien.
Hierbij moet rekening gehouden worden met o.a. volgende maatregelen :
• de openbare veiligheid garanderen (onder meer signalisatie);
• ervoor zorgen dat de verkeersafwikkeling gebeurt door toepassen van het STOP-beginsel (art. 4,
al. 2, 1° Mobiliteitsdecreet) met specifieke aandacht voor de zwakke weggebruiker en onder meer
door uitvoering in verschillende fasen
• de toegankelijkheid van privé-eigendom garanderen : woningen en handelspanden moeten
permanent toegankelijk zijn voor voetgangers; hiervoor wordt de sleuf aangevuld of overbrugd
met een personenbruggetje voorzien van zijdelingse steunen;
• Langs het wegtracé is er steeds een intact en beveiligd voetpad beschikbaar voor de voetgangers
```

### ghent-infrastructure-works-regulation-2021 p-11fb3f72bd9ff76763bc360c (context by lk-80e62468-8e05-4810-8074-4283fe193b6b)

```text
(M.B. 07.05.1999 betreffende het signaleren van werken en verkeersbelemmeringen op de
openbare weg), met speciale aandacht voor blinden, slechtzienden en andersvalide personen. Als
het voetpad langs de werken ligt, dan wordt een afdoende bescherming geplaatst tussen het
voetpad en de werf enerzijds en tussen het voetpad en de straat anderzijds.
• De inritten of doorgangen naar garages zo kort mogelijk onderbreken tenzij technisch
onvermijdbaar. Tenzij anders werd overeengekomen met de Stad Gent en gecommuniceerd aan
de betrokkenen, wordt op het einde van elke dag de toegang mogelijk gemaakt. Er kunnen
specifieke afspraken gemaakt worden over deze termijnen.
• Na het opbreken van de verharding en de aanleg van de nutsleidingen, volgen de aanvulling van
de sleuf en de heraanleg van de verharding steeds zo kort mogelijk op elkaar. De maximaal
openliggende sleuf mag nooit meer dan 250m bedragen, tenzij de Stad Gent hier uitdrukkelijk
toelating voor heeft gegeven.
• Voor het begin van het weekend of een vakantieperiode van minstens twee kalenderdagen,
gelden volgende regels:
(1) alle sleuven en putten in het publiek domein aanvullen (zelfs indien voorlopig) tot op het
niveau van de bestrating en
(2) het nog te herbestraten gedeelte in de bebouwde kom moet minder dan 50 meter van de
sleuflengte bedragen. Bij het nog te herbestraten gedeelte brengt het (nuts)bedrijf / de
opdrachtgever signalisatie aan. De bepaling over herbestrating geldt niet bij dringende werken.
Reglement over infrastructuur- en nutswerken in Gent - pag 33 van 56
```

### ghent-infrastructure-works-regulation-2021 p-c55944d99c0b7c38eedc2d60 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
overeenkomstig het STOP-principe enkel als er geen andere oplossing is en enkel met de nodige vergunning.
```

### ghent-infrastructure-works-regulation-2021 p-8d2ee2828bee1ad8d386320a (cited by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
Artikel 50. Categorieën van werken
Deze code deelt werken op in de combinaties van de categorieën, met de mate van verkeershinder
(art. 57):
1. Categorie 1 (grote werken) met of zonder verkeershinder;
2. Categorie 2 (kleine werken) met of zonder verkeershinder;
3. Categorie 3 (puntwerken) met of zonder verkeershinder;
4. Boringen met of zonder verkeershinder;
5. Dringende werken met of zonder verkeershinder;
6. Specifieke werken met of zonder verkeershinder.
50.1. Categorie 1 of groot werk
Is een werk van categorie 1:
• een werk waarbij een oppervlak (al dan niet een sleuf) van meer dan 50m² of een lengte van meer
dan 100 lopende meter wordt opengebroken of
• een boring van meer dan 50 lopende meter wordt uitgevoerd
Hieronder vallen bijvoorbeeld ook overkoppelingen i.k.v. sleufwerken van categorie 1
Hieronder vallen bijvoorbeeld ook uitbreidingswerken of verzwaringswerken als gevolg van nieuwe
klantaanvragen waarbij een oppervlak (al dan niet een sleuf) met een oppervlakte van meer dan 50m²
of een lengte van meer dan 100 lopende meter wordt opengebroken of waarbij een boring van meer
dan 50 lopende meter wordt uitgevoerd.
Voor elk werk dat een combinatie is van een boring en een opengebroken oppervlak (al dan niet een
```

### ghent-infrastructure-works-regulation-2021 p-e99c37bf6ca6f947fc35e56d (cited by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
sleuf), is de categorie van dit gecombineerde werk gelijk aan de categorie van het type werk (boring
of opbraak) met de hoogste categorie.
50.2. Categorie 2 of klein werk
Is een werk van categorie 2:
• een werk dat geen categorie 1 is en waarbij een oppervlak (al dan niet een sleuf) van meer dan
3m² of een lengte van meer dan 10 lopende meter wordt opengebroken of
• een boring van meer dan 10 lopende meter en minder dan of gelijk aan 50 lopende meter wordt
uitgevoerd.
Hieronder vallen bijvoorbeeld ook overkoppelingen i.k.v. sleufwerken van categorie 2
Reglement over infrastructuur- en nutswerken in Gent - pag 43 van 56
Hieronder vallen bijvoorbeeld ook uitbreidingswerken of verzwaringswerken als gevolg van nieuwe
klantaanvragen die geen categorie 1 zijn en waarbij een oppervlak (al dan niet een sleuf) met een
oppervlakte van meer dan 3m² of een lengte van meer dan 10 lopende meter wordt opengebroken
of waarbij een boring van meer dan 10 lopende meter en minder dan of gelijk aan 50 lopende meter
wordt uitgevoerd.
Voor elk werk dat een combinatie is van een boring en een opengebroken oppervlak (al dan niet een
sleuf), is de categorie van dit gecombineerde werk gelijk aan de categorie van het type werk (boring
of opbraak) met de hoogste categorie.
50.3. Categorie 3 of puntwerk
Is een werk van categorie 3:
```

### ghent-infrastructure-works-regulation-2021 p-ce03bf0d03afec3152332bd0 (cited by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
• een werk waarbij een oppervlak (al dan niet een sleuf) van minder dan of gelijk aan 3m² en een
lengte van minder dan of gelijk aan 10 lopende meter wordt opengebroken of
• een boring van minder dan of gelijk aan 10 lopende meter wordt uitgevoerd
Hieronder valt bijvoorbeeld ook een werk noodzakelijk voor de aansluiting voor één individuele klant
als deze niet tot categorie 2 of categorie 1 behoort.
50.4. Boringen
Een boring is een werkwijze, anders dan sleufwerken, om te komen tot de installatie van een of meer
ondergrondse leiding(en). Deze techniek vermijdt het opbreken van het wegdek grotendeels. Er
wordt slechts een beperkte oppervlakte opengebroken aan het intrede en uittredepunt.
50.5. Dringend werk
Elk werk, onafhankelijk van de grootte, dat onmiddellijk moet uitgevoerd worden voor de veiligheid
of voor de continuïteit van de nutsfunctie of dienstverlening of om verdere schade te voorkomen.
50.6. Specifiek werk
Een specifiek werk dat moeilijk onder de hier vooraf gedefinieerde categorieën in te delen is en/of
waarvoor specifieke afspraken met de gemeenten moeten gemaakt worden (zie art. 17).
Hieronder vallen o.a.:
• systematische of seriële vernieuwing of aanpassing van klantaansluitingen vanaf 5 gebouwen en
over een lengte van meer dan 100 m (de lengte = volledige lengte tussen de twee
klantaansluitingen die het verste uit elkaar liggen)
• systematische of seriële overkoppelingen die geen onderdeel uitmaken van een werk van
```

### ghent-infrastructure-works-regulation-2021 p-8c323228a836aad47274a244 (context by lk-8b58749c-7629-4e66-9b84-b9833325cadf)

```text
categorie 1 of 2
• Verzwaring van het net omwille van niet voorzienbare toekomstige exploitatienoden
Als het werk een combinatie is van een boring en een opgebroken oppervlak (al dan niet een sleuf),
dan is de categorie van dit gecombineerde werk gelijk aan de categorie van het type werk (boring of
opbraak) met de hoogste categorie.
```

