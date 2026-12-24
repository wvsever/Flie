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
  "seconds": 12.1,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.3,
  "detail": "run by the remote factory executor at f169a6b89814efe926e0ae983d75e3502ab23c10"
 }
]
```

## lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15

- inputSha256: `425ef922b222f60bc4e9613fddef89d58865608dcb737bef3d601f43ffa1a537`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-759878b865dc8db7c23eb41e (context), flemish-energy-decree-2010/p-3ab20cb64e178140d6501f0e (cited), flemish-energy-decree-2010/p-fe5d4c2cb27a1f6bc739f5f5 (context), flemish-energy-decree-2010/p-2c34c1107deda2d4019298fd (context), flemish-energy-decree-2010/p-4f5d12cb0ebcc567d76c57fd (cited), flemish-energy-decree-2010/p-22e5af234a0b1f734dda6c24 (context), flemish-energy-decree-2010/p-df53b8c1acd97f139a5681ba (cited), flemish-energy-decree-2010/p-03ce4666a49d29792e47c1ce (cited), flemish-energy-decree-2010/p-ce9a54e24c1be932952c65ee (context), flemish-energy-decree-2010/p-7ca86064c1f1894df95b0f9f (context), flemish-energy-climate-amending-decree-2026-05-29/p-0b385d2b7baf8dd03a721d51 (context), flemish-energy-climate-amending-decree-2026-05-29/p-84c0c8df94feb002366c5fcb (cited), flemish-energy-climate-amending-decree-2026-05-29/p-a4529898c87015a2a9cd38a4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15","kind":"deadline","title":"Biomethane support: permit and commissioning milestones","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-3ab20cb64e178140d6501f0e","versionId":"1430278","versionStart":"2021-08-13","quote":"§ 4. Projecten die na het toekennen van de principebeslissing, vermeld in § 3, achtste lid, niet aan de volgende voorwaarden voldoen verliezen hun recht op steun :"},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-3ab20cb64e178140d6501f0e","versionId":"1430278","versionStart":"2021-08-13","quote":"1° uiterlijk binnen een jaar na de datum van de principebeslissing een bewijs van de start van de procedure tot het bekomen van een milieueffectrapport, als vermeld in titel IV van het DABM, of een aanvraag tot het bekomen van een milieuvergunning, een stedenbouwkundige vergunning of een omgevingsvergunning kunnen voorleggen;"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-3ab20cb64e178140d6501f0e","versionId":"1430278","versionStart":"2021-08-13","quote":"2° uiterlijk binnen twee jaar na de datum van de principebeslissingen gedurende 10 jaar na de datum van ingebruikname beschikken over de vereiste milieuvergunningen, stedenbouwkundige vergunningen of omgevingsvergunningen;"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-3ab20cb64e178140d6501f0e","versionId":"1430278","versionStart":"2021-08-13","quote":"3° uiterlijk binnen de vier jaar na de datum van de principebeslissing in gebruik genomen zijn. Een beroep bij een administratief rechtscollege schorst de termijnen, vermeld in het eerste lid, 1°, 2° en 3°."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-3ab20cb64e178140d6501f0e","versionId":"1430278","versionStart":"2021-08-13","quote":"De minister kan de termijn, vermeld in 1°, op gemotiveerd verzoek verlengen."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-3ab20cb64e178140d6501f0e","versionId":"1430278","versionStart":"2021-08-13","quote":"Projecten die later dan de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° verliezen hun recht op steun volledig."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-3ab20cb64e178140d6501f0e","versionId":"1430278","versionStart":"2021-08-13","quote":"In afwijking daarvan, geldt voor steunaanvragen die vanaf 1 september 2022 worden ingediend, dat als het project later dan de termijn in 3° in gebruik is genomen, het steunbedrag dat is opgenomen in de beslissing vermeld in paragraaf 3, zevende lid, met 1% per maand wordt verminderd."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-3ab20cb64e178140d6501f0e","versionId":"1430278","versionStart":"2021-08-13","quote":"Bij steunaanvragen die vanaf 1 september 2022 worden ingediend, verliezen projecten die later dan drie jaar na de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° hun recht op steun volledig."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-3ab20cb64e178140d6501f0e","versionId":"1430278","versionStart":"2021-08-13","quote":"Indien aan bovenstaande voorwaarden niet wordt voldaan, zal reeds toegekende steun worden teruggevorderd en kan steeds een nieuwe principe-aanvraag, vermeld in paragraaf 1, ingediend worden."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-4f5d12cb0ebcc567d76c57fd","versionId":"1546012","versionStart":"2026-07-20","quote":"Voor projecten met betrekking tot de ondersteuning van de productie en injectie van biomethaan waarvoor op 20 maart 2020 de termijnen, vermeld in artikel 7.6.3, § 4, nog niet verstreken zijn en waarvan de ingebruikname conform artikel 7.6.3, § 4, eerste lid, 3° in het jaar 2020 of 2021 moet plaatsvinden, worden die termijnen geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De minister kan die schorsing echter driemaal met een maand verlengen."},{"id":"e11","sourceId":"flemish-energy-decree-2010","passageId":"p-03ce4666a49d29792e47c1ce","versionId":"1404125","versionStart":"2020-08-31","quote":"De steun wordt toegekend in de vorm van een investeringssubsidie en toegewezen via een call-systeem."},{"id":"e12","sourceId":"flemish-energy-decree-2010","passageId":"p-df53b8c1acd97f139a5681ba","versionId":"1404125","versionStart":"2020-08-31","quote":"1° installaties gelegen in het Vlaamse Gewest voor de productie en de injectie van biomethaan in het aardgasdistributienet of het vervoernet;"},{"id":"e13","sourceId":"flemish-energy-decree-2010","passageId":"p-df53b8c1acd97f139a5681ba","versionId":"1404125","versionStart":"2020-08-31","quote":"2° installaties gelegen in het Vlaamse Gewest voor de productie van biomethaan voor de toepassing als biobrandstof."},{"id":"e14","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-84c0c8df94feb002366c5fcb","quote":"3° in paragraaf 3 worden het tweede en het derde lid opgeheven;"}],"actor":{"text":"Biomethane production project (Chapter VI, art. 7.6.1: installations in the Flemish Region producing biomethane for injection into the gas distribution or transport network or for use as biofuel) that was awarded a principle decision on support","evidenceIds":["e1","e12","e13"]},"action":{"text":"Meet the milestones of art. 7.6.3, § 4, first paragraph, 1° to 3°; otherwise the right to support is lost or, for late commissioning on support applications filed from 1 September 2022, reduced; if the conditions are not met, support already granted is recovered.","evidenceIds":["e1","e2","e3","e4","e6","e7","e8","e9"]},"conditions":[{"text":"Support is an investment subsidy allocated through a call system (art. 7.6.1, § 2).","evidenceIds":["e11"]}],"exceptions":[{"text":"An appeal to an administrative court suspends the terms of 1°, 2° and 3°.","evidenceIds":["e4"]},{"text":"The minister may extend the term of 1° on a reasoned request.","evidenceIds":["e5"]},{"text":"For support applications filed from 1 September 2022, commissioning after the term of 3° reduces the support amount in the decision by 1 % per month; the right to support is lost entirely only if commissioning is more than three years after the term of 3° or if 1° or 2° is not met. For earlier applications, commissioning after the term of 3° or failure to meet 1° or 2° loses the right to support entirely.","evidenceIds":["e6","e7","e8"]},{"text":"Art. 12.3.19, § 3: for biomethane projects whose § 4 terms had not expired on 20 March 2020 and whose commissioning under § 4, first paragraph, 3° had to take place in 2020 or 2021, the terms were suspended from 20 March 2020 to 17 July 2020; the minister could extend that suspension three times by one month.","evidenceIds":["e10"]}],"timing":[{"text":"Within one year after the principle decision: proof of the start of the environmental impact assessment procedure (DABM Title IV) or of an application for an environmental, planning or environmental-permit licence; within two years after the principle decision: hold the required permits, for ten years after commissioning; within four years after the principle decision: commissioning.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived article 7.6.3., publisher version 1430278; start metadata 2021-08-13T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","LR5 improvement 2026-12-17: added the ministerial extension of the 1° term, the regime for support applications filed from 1 September 2022 (1 % monthly reduction, full loss after three years), the full-loss rule for earlier applications, the recovery of support already granted and the possibility of a new principle application (§ 4, second and third paragraphs), the 2020 suspension of art. 12.3.19, § 3 (art. 52 of the Government decree of 29 May 2026 repealed the second and third paragraphs of each paragraph of art. 12.3.19; the archived version 1546012 from 20 July 2026 no longer contains them) and the Chapter VI scope. Art. 7.6.3 (version 1430278 from 13 August 2021) has no future version and is not amended by the decree of 29 May 2026. UNKNOWN: support is allocated through ministerial calls (art. 7.6.1, § 2); no call decision is archived, so whether new applications are possible is not known. The e3 quotation reproduces the archived wording, which appears garbled ('principebeslissingen gedurende'); this record reads 2° as holding the permits within two years and for ten years after commissioning."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-08-13","evidenceIds":["e1","e10","e14"],"note":"Start of the archived version of art. 7.6.3, which holds the milestones. The 2020 suspension (art. 12.3.19, § 3) is quoted from the version of 20 July 2026; the decree of 29 May 2026 (art. 52) only repealed the second and third paragraphs of § 3, not the quoted first paragraph. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f112daa3-6960-4f39-b9fb-e7633de6eef8

- inputSha256: `ae8a85762cf41625c5ed1b7d4da870f081c951d8987b67596108aa918256eba9`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-577e1d4283865f6b31f4876b (context), flemish-energy-decree-2010/p-a102b19557759d714702e491 (cited), flemish-energy-decree-2010/p-a4108ae0f699d92ff5f38e00 (context), flemish-energy-decree-2010/p-a2e303788f2ecbb89c7511e8 (context), flemish-energy-decree-2010/p-c6644f6b45226971b393eb41 (cited), flemish-energy-decree-2010/p-609e4169c01eeba81c9fb795 (context), flemish-energy-decree-2010/p-0dc85c96ccc8a6c72a19d08c (context), flemish-energy-decree-2010/p-020248adadf2388664566010 (cited), flemish-energy-decree-2010/p-624b68c3e54b32e74c07441f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f112daa3-6960-4f39-b9fb-e7633de6eef8","kind":"obligation","title":"Energiebesluit art. 3/1.5.1, § 4, fifth paragraph: in apartment and multifunctional buildings with a central cooling source (or cold network supply) without individual cooling consumption meters, the energy costs for cooling are treated entirely as a fixed cost","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-a102b19557759d714702e491","versionId":"1407443","versionStart":"2020-11-07","quote":"Indien er geen individuele verbruiksmeters voor koeling zijn geïnstalleerd, worden de energiekosten voor koeling volledig beschouwd als een vaste kost."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c6644f6b45226971b393eb41","versionId":"1407443","versionStart":"2020-11-07","quote":"§ 1. De verdeling van de kosten van het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, gebeurt op basis van de in dit artikel bepaalde wijze."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-020248adadf2388664566010","versionId":"1512708","versionStart":"2025-01-01","quote":"Voor de toepassing van dit artikel wordt een beheerder van een centrale bron, die een natuurlijke of rechtspersoon kan zijn, en die warmte, koude of warm water binnen een appartementengebouw of multifunctioneel gebouw verder verdeelt bij verschillende eindgebruikers van thermische energie, beschouwd als een warmte- of koudeleverancier, vermeld in artikel 1.1.3, 133° /1 van het Energiedecreet van 8 mei 2009."}],"actor":{"text":"Not named in the article: § 4 is impersonal. Whoever carries out the cost allocation (for example the manager of the central source or the building's syndic) is an inference. Art. 3/1.4.1 treats a manager of a central source who redistributes heat, cold or hot water to several end users within an apartment or multifunctional building as a heat or cold supplier for that article's billing duties.","evidenceIds":["e1","e3"]},"action":{"text":"Treat the energy costs for cooling entirely as a fixed cost (so they are divided as the fixed share)","evidenceIds":["e1"]},"conditions":[{"text":"Scope of the whole article (art. 3/1.5.1, § 1): cost allocation of thermal or hot-water consumption in apartment buildings and multifunctional buildings with a central source for heating, cooling or hot water serving several consumers within one building, or supplied from a heating or cooling network or a central source serving several buildings. Other buildings are not covered.","evidenceIds":["e2"]},{"text":"No individual consumption meters for cooling are installed.","evidenceIds":["e1"]}],"limitations":["Archived article 3/1.5.1., publisher version 1407443; start metadata 2020-11-07T00:00:00, end metadata unknown, no future version archived and not amended by the government decree of 29 May 2026. Dates are not a current applicability conclusion.","Cooling only. When no individual cooling meter has to be installed is set by art. 3/1.1.1, § 3 (not restated).","LR5 improvement 2026-12-17: split from the compound record lk-a102b195-5775-4d71-a702-e491c3d4e5f6 after package lp-1b65025d4d4b5c09c97f4087, blind Opus initial reviews run-lr5-opus-w23-1b65-a and -b (MAJOR SCOPE: § 1 scope missing; MAJOR ATOMICITY: five rules of § 4 in one record); this record states only the cooling without meters entirely fixed (§ 4, fifth paragraph). Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a102b195-5775-4d71-a702-e491c3d4e5f6","evidenceIds":["e1"],"note":"Atomic successor: art. 3/1.5.1, § 4, cooling without meters entirely fixed (§ 4, fifth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-07","evidenceIds":["e1","e2","e3"],"note":"Start of the archived version of art. 3/1.5.1, which holds the allocation rule. Art. 3/1.4.1, quoted only as context for the actor, is quoted from the version of 1 January 2025. The Codex Vlaanderen open data, read on 24 December 2026, show the same sentence in its version from 7 November 2020; that version is not archived. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b

- inputSha256: `0f2860c387e17d7a56351c3e26d85ec8750f9f699945a17b054946632f2cbb69`
- dependencyDigests: `{"lk-f4973d45-4205-449f-89b7-24f68ba81717": "3cf3ad5643e5f99cf64261f513aa63a46c392aa2a2b220cac2a26e79c528cb5c"}`
- passages: flemish-energy-decree-2010/p-b86ba39bec7667f1b17f483d (context), flemish-energy-decree-2010/p-73851119b8901827a81f2cb6 (cited), flemish-energy-decree-2010/p-237b3b389fd04c82cfec5ed2 (context), flemish-energy-decree-2010/p-22820a3f3b1e94d20399225b (context), flemish-energy-decree-2010/p-55c8933a5bc2911c750ed602 (cited), flemish-energy-decree-2010/p-057c0ef4ec012298d977a8dd (context), flemish-energy-decree-2009/p-fec35aa385277d88b870c83e (context), flemish-energy-decree-2009/p-ee9fc4812325e08dc7241f7a (cited), flemish-energy-decree-2009/p-3d8f30a5d798ef5271921ad0 (context), flemish-energy-decree-2010/p-82fbaa70c051f493d2013bc0 (context), flemish-energy-decree-2010/p-16488804c1df152158ee3dab (cited), flemish-energy-decree-2010/p-c3c4d3cf7f8877ba29ba2831 (context), flemish-energy-climate-amending-decree-2026-05-29/p-0428e1a663daad82eb7d1c1c (context), flemish-energy-climate-amending-decree-2026-05-29/p-0b9a46dacf78450af1bf749a (cited), flemish-energy-climate-amending-decree-2026-05-29/p-50f1d13f5c564a434a8186e8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b","kind":"obligation","title":"Energiebesluit art. 9.1.11, § 6: E-level calculation scope for building extensions (added part only; whole dwelling in the single-dwelling major-renovation case)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-73851119b8901827a81f2cb6","versionId":"1465049","versionStart":"2023-02-06","quote":"§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-73851119b8901827a81f2cb6","versionId":"1465049","versionStart":"2023-02-06","quote":"In afwijking van het eerste lid wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3 en dat in totaal slechts 1 wooneenheid bevat, het E-peil enkel berekend voor de volledige wooneenheid."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-55c8933a5bc2911c750ed602","versionId":"1545995","versionStart":"2026-07-20","quote":"In dat geval dient het gezamenlijk E-peil te voldoen aan de eis die in § 1 wordt opgelegd."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-55c8933a5bc2911c750ed602","versionId":"1545995","versionStart":"2026-07-20","quote":"§3. In afwijking van § 1 wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3, en dat in totaal slechts 1 wooneenheid bevat, het E-peil berekend voor de volledige wooneenheid."},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-ee9fc4812325e08dc7241f7a","versionId":"1462758","versionStart":"2023-04-01","quote":"§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend."},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-16488804c1df152158ee3dab","versionId":"1285873","versionStart":"2017-02-23","quote":"Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding."},{"id":"e8","sourceId":"flemish-energy-climate-amending-decree-2026-05-29","passageId":"p-0b9a46dacf78450af1bf749a","quote":"In artikel 9.1.17, § 6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 13 januari 2017, wordt de zinsnede \", met uitzondering van het laatste lid van paragraaf 12.1.1 van bijlage V\" opgeheven."}],"actor":{"text":"The article is impersonal: it sets how the E-level is calculated. Under Energy Decree art. 11.1.9, § 1 the EPB declarant (aangifteplichtige) for a building subject to EPB requirements is the holder of the environmental permit for urban planning acts or the person who made the notification; neither article names the contractor as addressee.","evidenceIds":["e1","e5"]},"action":{"text":"Calculate the E-level only for the part of the building added by the extension when a qualifying extension occurs.","evidenceIds":["e1"]},"conditions":[{"text":"Chapter scope (art. 9.1.1, first paragraph, version from 23 February 2017): the EPB chapter applies to buildings in which energy is used to reach a specific indoor temperature and for which an environmental permit for urban planning acts is applied for, or for which that permit obligation was replaced by a notification.","evidenceIds":["e6","e7"]},{"text":"Extension, with or without prior demolition, adds one or more dwellings OR additional protected volume strictly above 800 m³.","evidenceIds":["e1"]}],"exceptions":[{"text":"Major energy renovation of a building that is also extended, with or without prior demolition, by additional protected volume above 800 m³ and that contains only one dwelling in total: the E-level is calculated only for the entire dwelling (art. 9.1.11, § 6, second paragraph; repeated in art. 9.1.17, § 3, first sentence, version from 20 July 2026). In that case, and only in that case, the joint E-level must meet the major-renovation requirement of art. 9.1.17, § 1 for the applicable notification or permit-application date.","evidenceIds":["e2","e3","e4"]}],"limitations":["Archived article 9.1.11., publisher version 1465049; start metadata 2023-02-06T00:00:00, end metadata unknown. Dates are not a current applicability conclusion.","Proposed reading only. Independent review, operative dates, cross-references, implementing instruments and authentic publication must be checked before use as a rule.","The 800 m³ boundary is strict; an extension of exactly 800 m³ without an additional dwelling does not meet the volume trigger. The art. 9.1.17 evidence is the version from 20 July 2026 (the decree of 29 May 2026 changes only art. 9.1.17, § 6, by its art. 35); verify earlier permit cohorts separately. Other EPB scope exclusions (arts. 9.1.20 to 9.1.22) and the calculation annexes still require project-specific verification.","LR5 improvement 2026-12-17: after two blind reviews (package lp-18f1139a80cea46c120a1e91) and a GPT-6.2 review (package lp-112cd7a383f13c4a67ea71a3), the separate art. 9.1.17, § 3 'exception' was merged into the single-dwelling major-renovation exception so that the joint E-level target is tied to that case only, the actor was recast as an impersonal calculation rule with the EPB declarant identified under Energy Decree art. 11.1.9, § 1, and the art. 9.1.1 chapter scope was added."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Energiebesluit art. 9.1.17 §1 and §3","sourceId":"flemish-energy-decree-2010","evidenceIds":["e3"],"note":"Select the applicable dated IER E-level target; no numerical target asserted."}],"relationships":[{"type":"DEPENDS_ON","target":"lk-f4973d45-4205-449f-89b7-24f68ba81717","evidenceIds":["e5"],"note":"The EPB declarant who answers for EPB compliance of the building is identified by Energy Decree art. 11.1.9, § 1, stated in the target."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-04-01","evidenceIds":["e5","e1","e3","e4","e8"],"note":"Latest start among the quoted texts that hold the rule: Energy Decree art. 11.1.9 (EPB declarant) from 1 April 2023; art. 9.1.11, § 6, from 6 February 2023. Art. 9.1.17, § 3, is quoted from the version of 20 July 2026; the decree of 29 May 2026 (art. 35) changed only § 6 of that article. The Codex Vlaanderen open data, read on 24 December 2026, show the same words of § 3 in the version that applied on 1 April 2023; that version is not archived. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f8341874-3137-4373-92da-ac55e889f9dc

- inputSha256: `baea4fff62b3b7e43fa48ccb4cafa32d29c205fdfef11528d1868a6c30a5fcc2`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-577e1d4283865f6b31f4876b (context), flemish-energy-decree-2010/p-a102b19557759d714702e491 (cited), flemish-energy-decree-2010/p-a4108ae0f699d92ff5f38e00 (context), flemish-energy-decree-2010/p-a2e303788f2ecbb89c7511e8 (context), flemish-energy-decree-2010/p-c6644f6b45226971b393eb41 (cited), flemish-energy-decree-2010/p-609e4169c01eeba81c9fb795 (context), flemish-energy-decree-2010/p-0dc85c96ccc8a6c72a19d08c (context), flemish-energy-decree-2010/p-020248adadf2388664566010 (cited), flemish-energy-decree-2010/p-624b68c3e54b32e74c07441f (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f8341874-3137-4373-92da-ac55e889f9dc","kind":"obligation","title":"Energiebesluit art. 3/1.5.1, § 4, fourth paragraph: in apartment and multifunctional buildings with a central heating source (or heat network supply) without individual heating consumption meters, the variable share of the heating energy costs is divided by the readings of the heat cost allocators, taking account of each radiator's output","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-a102b19557759d714702e491","versionId":"1407443","versionStart":"2020-11-07","quote":"Indien er geen individuele verbruiksmeters voor verwarming zijn geïnstalleerd, wordt het gedeelte van de energiekosten voor verwarming dat als variabele kost beschouwd wordt, verdeeld volgens de aangegeven waarden op de warmtekostenverdelers. De eindgebruiker draagt bij in het variabele deel van de energiekosten in verhouding tot de som van de afgelezen waarden van de warmtekostenverdelers in zijn eigendom, rekening houdend met het afgiftevermogen van iedere radiator, in vergelijking met de som van de metingen van alle warmtekostenverdelers in het gebouw. Het afgiftevermogen van de radiator kan in rekening gebracht worden door een aangepaste schaal per warmtekostenverdeler, of via een evenredigheidsfactor in functie van het afgiftevermogen van de radiator."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-c6644f6b45226971b393eb41","versionId":"1407443","versionStart":"2020-11-07","quote":"§ 1. De verdeling van de kosten van het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, gebeurt op basis van de in dit artikel bepaalde wijze."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-020248adadf2388664566010","versionId":"1512708","versionStart":"2025-01-01","quote":"Voor de toepassing van dit artikel wordt een beheerder van een centrale bron, die een natuurlijke of rechtspersoon kan zijn, en die warmte, koude of warm water binnen een appartementengebouw of multifunctioneel gebouw verder verdeelt bij verschillende eindgebruikers van thermische energie, beschouwd als een warmte- of koudeleverancier, vermeld in artikel 1.1.3, 133° /1 van het Energiedecreet van 8 mei 2009."}],"actor":{"text":"Not named in the article: § 4 is impersonal. Whoever carries out the cost allocation (for example the manager of the central source or the building's syndic) is an inference. Art. 3/1.4.1 treats a manager of a central source who redistributes heat, cold or hot water to several end users within an apartment or multifunctional building as a heat or cold supplier for that article's billing duties.","evidenceIds":["e1","e3"]},"action":{"text":"Divide the variable share of the heating energy costs according to the values shown on the heat cost allocators: each end user contributes in proportion to the sum of the readings of the allocators in his property, taking account of each radiator's output, compared with the sum of all allocator readings in the building; radiator output may be reflected by an adjusted scale per allocator or by a proportionality factor","evidenceIds":["e1"]},"conditions":[{"text":"Scope of the whole article (art. 3/1.5.1, § 1): cost allocation of thermal or hot-water consumption in apartment buildings and multifunctional buildings with a central source for heating, cooling or hot water serving several consumers within one building, or supplied from a heating or cooling network or a central source serving several buildings. Other buildings are not covered.","evidenceIds":["e2"]},{"text":"No individual consumption meters for heating are installed.","evidenceIds":["e1"]}],"limitations":["Archived article 3/1.5.1., publisher version 1407443; start metadata 2020-11-07T00:00:00, end metadata unknown, no future version archived and not amended by the government decree of 29 May 2026. Dates are not a current applicability conclusion.","Heating only. The text does not say how the variable share is divided where neither individual meters nor heat cost allocators are installed; that stays unknown. When heat cost allocators may replace individual meters is set by art. 3/1.1.1, § 2 (not restated).","LR5 improvement 2026-12-17: split from the compound record lk-a102b195-5775-4d71-a702-e491c3d4e5f6 after package lp-1b65025d4d4b5c09c97f4087, blind Opus initial reviews run-lr5-opus-w23-1b65-a and -b (MAJOR SCOPE: § 1 scope missing; MAJOR ATOMICITY: five rules of § 4 in one record); this record states only the heating fallback to heat cost allocators (§ 4, fourth paragraph). Quotations re-checked against the archived text.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-a102b195-5775-4d71-a702-e491c3d4e5f6","evidenceIds":["e1"],"note":"Atomic successor: art. 3/1.5.1, § 4, heating fallback to heat cost allocators (§ 4, fourth paragraph)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2020-11-07","evidenceIds":["e1","e2","e3"],"note":"Start of the archived version of art. 3/1.5.1, which holds the allocation rule. Art. 3/1.4.1, quoted only as context for the actor, is quoted from the version of 1 January 2025. The Codex Vlaanderen open data, read on 24 December 2026, show the same sentence in its version from 7 November 2020; that version is not archived. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b35272e3-2f28-42e6-9992-e1d41796d4b3

- inputSha256: `b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b`
- dependencyDigests: `{}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-61aac7361927a334ecbfbb49 (cited), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (cited), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fbd49334d5f470d2e608348d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ebe74952adfbc4561d38629c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c1992596fd3afdf4ef136c4a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-719608b09d9c15d0d8e33506 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-7a3b7d9c4ceabaf187d71e15 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-4c9897f575ba170c8670cff4 (context), flemish-dabm-decree-1995/p-6130cb0bf16b3b3756a8c3b8 (context), flemish-dabm-decree-1995/p-e741039a1f63c29dcdcc0749 (cited), flemish-dabm-decree-1995/p-e3e5e6dcfd1712c26cac941f (context), flemish-dabm-decree-1995/p-398a6f479c714e7d4c575513 (context), flemish-dabm-decree-1995/p-102d255d77c45089769cc6e7 (context), flemish-dabm-decree-1995/p-1753516f9f93882a6a5cd4fb (cited), flemish-dabm-decree-1995/p-f970faef251ef533097bc7bd (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-3e637ec2ddb4496265114ec9 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-473a07fe15fa01b232736ee4 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-eee3b317c762e584594df7e5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","kind":"financial","title":"Omgevingshandhavingsbesluit art. 5 with art. 16.6.6 DABM: the list of environmental infringements (inbreuken) is annex 1 to the decree; a breach of a listed obligation is an infringement fined administratively with EUR 50 to 400,000, and the list may not contain emissions, abandoning or handling of waste, conduct causing health damage or death, operating without a permit or recognition, or failing to make a safety or environmental impact report","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e2","sourceId":"flemish-dabm-decree-1995","passageId":"p-e928c9f19b3a897496966bce","versionStart":"2026-04-01","quote":"De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:"},{"id":"e3","sourceId":"flemish-dabm-decree-1995","passageId":"p-e928c9f19b3a897496966bce","versionStart":"2026-04-01","quote":"1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;\n2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;\n3° de gedraging veroorzaakt geen gezondheidsschade of de dood;\n4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;\n5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken."},{"id":"e4","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e5","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:"},{"id":"e6","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad."},{"id":"e7","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"De volgende regelgevende teksten treden in werking op 1 april 2026:"},{"id":"e8","sourceId":"flemish-dabm-decree-1995","passageId":"p-e741039a1f63c29dcdcc0749","versionStart":"2026-04-01","quote":"In afwijking van artikel 16.6.6, §1, wordt het niet voldoen aan de milieuvoor-schriften, vermeld in artikel 16.1.1, §1, eerste lid, 5°/2 en 20°, gelijkgesteld met een inbreuk."},{"id":"e9","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"ART 12. (vanaf 2026-11-03)"},{"id":"e10","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"ART 5. (vanaf 2026-04-01)"},{"id":"e11","sourceId":"flemish-dabm-decree-1995","passageId":"p-61aac7361927a334ecbfbb49","versionStart":"2026-04-01","quote":"ART. 16.6.6. (vanaf 2026-04-01)"},{"id":"e12","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-7a3b7d9c4ceabaf187d71e15","versionStart":"2026-04-01","quote":"ART 25. (vanaf 2026-04-01)"},{"id":"e13","sourceId":"flemish-dabm-decree-1995","passageId":"p-1753516f9f93882a6a5cd4fb","versionStart":"2026-04-01","quote":"ART. 16.1.3. (vanaf 2026-04-01)"},{"id":"e14","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-473a07fe15fa01b232736ee4","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:"}],"actor":{"text":"The Flemish Government, which lists the infringements in annex 1; the fining authority imposes the fine on whoever breaches a listed obligation.","evidenceIds":["e1","e4"]},"action":{"text":"Annex 1 lists, per regulation (for example VLAREM II, VLAREMA, the Soil Decree and VLAREBO), the provisions whose breach is an infringement; such an infringement is sanctioned with an administrative fine.","evidenceIds":["e1","e4","e5"]},"conditions":[{"text":"Limit on the content of the list, addressed to the Government: only conduct contrary to an environmental rule that meets all of the following can be listed: it does not concern emissions as referred to in art. 16.6.2 DABM; it does not concern abandoning, managing or shipping waste as referred to in art. 16.6.3 DABM; it causes no health damage or death; it does not breach the duty to hold an environmental permit, an environmental permit for operating a classified installation or activity, or a recognition; and it does not breach the duty to draw up a safety report or an environmental impact report.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"By derogation from art. 16.6.6 § 1 DABM, failure to comply with the environmental rules of art. 16.1.1 § 1, first paragraph, 5°/2 (Act of 24 December 1970 on safety measures for gas-distribution installations) and 20° (Energy Decree of 8 May 2009, art. 4.1.11/8) is equated with an infringement (art. 16.1.3 § 4 DABM); the Government may end this. So not every infringement comes from the annex 1 list.","evidenceIds":["e8"]}],"timing":[{"text":"The decree, including annex 1, applies from 1 April 2026 (art. 25, 3°); annex rows amended later carry their own start date.","evidenceIds":["e7","e6"]}],"quantities":[{"text":"Administrative fine of EUR 50 to EUR 400,000 per art. 16.6.6, § 2 DABM.","evidenceIds":["e4"]}],"limitations":["Annex 1 lists provisions whose breach 'wordt beschouwd als een inbreuk' (an administrative infringement under art. 16.6.6 DABM, fined EUR 50 to 400,000 according to art. 16.6.6, § 2 DABM). The annex sets no fine amount, category or tariff per breach. A provision that is not on the list is not thereby lawful or unpunished: other breaches of environmental rules can be offences (misdrijven) under title XVI DABM, which were not researched here.","The DABM text is the consolidated copy archived as flemish-dabm-decree-1995 (articles in force from 1 April 2026); arts. 16.6.2 and 16.6.3 (emission and waste offences) and the fining procedure in the Kaderdecreet Vlaamse Handhaving were not restated here.","No fine amount, category, tariff or reduction is set by the Omgevingshandhavingsbesluit; how a fining authority sets the amount within the range was not researched.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side (unheaded, '(vanaf )', '(vanaf 2026-04-01)', '(vanaf 2026-07-23)', '(vanaf 2026-11-03)', '(vanaf 2026-12-11)'); this proposition cites annex 1, art. 12, in the version headed '(vanaf 2026-11-03)' (as amended by the decree of 1 October 2026 on industrial emissions), which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","DABM art. 16.1.3 § 4 read in the archived consolidation (version from 1 April 2026); art. 16.1.1 § 1 (version from 3 December 2026) lists 5°/2 as the Act of 24 December 1970 on gas-distribution installations and 20° as the Energy Decree of 8 May 2009 as regards art. 4.1.11/8. Whether the fine range of art. 16.6.6 § 2 applies to these equated breaches is not stated in art. 16.1.3 § 4 and was not examined.","LR5 improvement 2026-12-23: the listing limits now keep the statutory references to arts. 16.6.2 and 16.6.3 DABM and are described as limits addressed to the Government; the derogation of art. 16.1.3 § 4 DABM was added as an exception (evidence e8).","Research proposition only, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e10","e12","e7","e11","e13","e9","e14"],"note":"Art. 5 of the decree of 23 May 2025, including annex 1, and DABM arts. 16.6.6 and 16.1.3 apply from this date (art. 25 for the decree). Annex 1, art. 12, is quoted as an example from the version of 3 November 2026; the archived version of 1 April 2026 has the same opening sentence. Rows of the annex that were amended later have their own start dates."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-21b7f3cc-fb84-4353-8755-f368fdf153d8

- inputSha256: `dfe42a4350d8bff60fc9348964b03f3e4fefc064b0691948649dc261bdcdc8f7`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-3af2591d9175b9e3374a1020 (context), flemish-heritage-government-decree-2014/p-22ab96f8afee967a364b0a6e (cited), flemish-heritage-government-decree-2014/p-d5d00cf930189d65e9caa435 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-bdbe356b44407963acd9f30f (context), flemish-heritage-local-policy-amendment-2022-09-02/p-284a9ee9c85c3008243148f7 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-9d7aacdbd735986c7ca7e61e (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-21b7f3cc-fb84-4353-8755-f368fdf153d8","kind":"threshold","title":"One human remains archaeology premium per mandatory investigation","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-22ab96f8afee967a364b0a6e","versionId":"1456029","versionStart":"2023-01-01","quote":"In het kader van een verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten kan hoogstens één premie voor archeologisch onderzoek van menselijke inhumatieresten toegekend worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-22ab96f8afee967a364b0a6e","versionId":"1456029","versionStart":"2023-01-01","quote":"In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten: alle methodes van archeologisch onderzoek van menselijke inhumatieresten die de erkende archeoloog overeenkomstig de code van goede praktijk, de archeologienota of de nota moet uitvoeren."},{"id":"e3","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-284a9ee9c85c3008243148f7","quote":"wordt een afdeling 11, die bestaat uit artikel 11.11.1 tot en met 11.11.9, toegevoegd, die luidt als volgt:"},{"id":"e4","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:"}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2"]},"action":{"text":"At most one premium for all required human inhumation remains research methods under applicable code, archaeology note or note.","evidenceIds":["e1","e2"]},"limitations":["Draft reading of archived Article 11.11.5. (Codex version 1456029; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5"],"note":"The premium was introduced on this date (Flemish Government decree of 2 September 2022, arts. 78 and 94). It covers only research whose fieldwork starts after 1 January 2023 (art. 88)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4

- inputSha256: `dc0e4bd5de4ef9282a0648d70dff2005ff53c99394dbe7aac86265562efdfddb`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-e0b4caf58b19318f49cd0a8f (cited), flemish-heritage-government-decree-2014/p-2c0791efe746f563b79f3956 (cited), flemish-heritage-government-decree-2014/p-1b79164b2e0f0b9cb1c61595 (context), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-bdbe356b44407963acd9f30f (context), flemish-heritage-local-policy-amendment-2022-09-02/p-284a9ee9c85c3008243148f7 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-9d7aacdbd735986c7ca7e61e (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4","kind":"financial","title":"Premium for archaeological research of human inhumation remains (Government decree Article 11.11.9, first paragraph): commitment or payment is suspended when the premium taker is accused of taking part in a heritage infringement or offence","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-2c0791efe746f563b79f3956","versionId":"1456033","versionStart":"2023-01-01","quote":"De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e0b4caf58b19318f49cd0a8f","versionId":"1456032","versionStart":"2023-01-01","quote":"In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie."},{"id":"e4","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-284a9ee9c85c3008243148f7","quote":"wordt een afdeling 11, die bestaat uit artikel 11.11.1 tot en met 11.11.9, toegevoegd"},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."},{"id":"e6","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023"}],"actor":{"text":"The heritage agency, which decides on the application, commits the premium and pays it (Article 11.11.8). Article 11.11.9 itself is in the passive voice.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Suspends the commitment or the payment of a requested premium for archaeological research of human inhumation remains.","evidenceIds":["e1"]},"conditions":[{"text":"The premium taker is accused of taking part in an infringement (inbreuk) or an offence (misdrijf) as mentioned in Articles 11.2.2 and 11.2.4, § 1, of the Immovable Heritage Decree of 12 July 2013.","evidenceIds":["e1"]}],"timing":[{"text":"The accusation comes during the archaeological research or after it. The article does not say how long the suspension lasts.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 11.11.9, version 1456033, and Article 11.11.8, version 1456032 (publisher start 1 January 2023, no end date). The publisher dates are not a verified effective period.","The article does not define \"accused\" (beschuldigd): which act, by which authority, is enough is UNKNOWN. It also does not say what ends the suspension if there is no final decision of guilt.","The suspension is provisional. The definitive lapse of the right and the recovery need a final decision of guilt (lk-a95cbf8b-b6fa-4199-982f-5b63e1e225cf).","Negative scenario: an accusation about an infringement outside Articles 11.2.2 and 11.2.4, § 1, of the decree does not lead to suspension under this rule.","LR5 improvement 2026-12-23: split from lk-0b160003-a110-4e16-8016-00000000c8c9 (review claude-20261223-rv2d, package lp-28bb47730e0eca583acd6d39); the infringements and offences are named as in the text.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-0b160003-a110-4e16-8016-00000000c8c9","evidenceIds":["e1"],"note":"Suspension part of the compound record; the quotation repeats its e1."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of Arts. 11.11.8 and 11.11.9. The decree of 2 September 2022 added the whole section on this premium (Arts. 11.11.1 to 11.11.9) from 1 January 2023 (arts. 78 and 94), so there was no earlier version. Transitional limit (art. 88): research qualifies for this premium only if its fieldwork starts after 1 January 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-65a31ef4-9b05-4f81-87c5-4d726f133490

- inputSha256: `3cdc52f3fbecc9b427fce1af844c49663eb82de3d6b0750726a7ec6064d301d7`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-22ab96f8afee967a364b0a6e (context), flemish-heritage-government-decree-2014/p-d5d00cf930189d65e9caa435 (cited), flemish-heritage-government-decree-2014/p-3ff5b0d8b5b23158c49edce9 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-bdbe356b44407963acd9f30f (context), flemish-heritage-local-policy-amendment-2022-09-02/p-284a9ee9c85c3008243148f7 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-9d7aacdbd735986c7ca7e61e (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ce46be4facd1c609f4b68412 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-60af0d4f696b2d05997e535a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-8d3fc0bc3a7ad6aa5254d4c0 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-d4e0a5aac38050c91ea89027 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-65a31ef4-9b05-4f81-87c5-4d726f133490","kind":"obligation","title":"Human remains archaeology premium application form","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d5d00cf930189d65e9caa435","versionId":"1456030","versionStart":"2023-01-01","quote":"Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d5d00cf930189d65e9caa435","versionId":"1456030","versionStart":"2023-01-01","quote":"Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-d5d00cf930189d65e9caa435","versionId":"1456030","versionStart":"2023-01-01","quote":"De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen."},{"id":"e4","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-284a9ee9c85c3008243148f7","quote":"wordt een afdeling 11, die bestaat uit artikel 11.11.1 tot en met 11.11.9, toegevoegd"},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-60af0d4f696b2d05997e535a","quote":"Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023."},{"id":"e6","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-4307bba4e6b3180e441d2cee","quote":"Dit besluit treedt in werking op 1 januari 2023"}],"actor":{"text":"Premium applicant","evidenceIds":["e1","e2","e3"]},"action":{"text":"Submit application to agency with completed signed form; minister may prescribe further dossier rules.","evidenceIds":["e1","e2","e3"]},"limitations":["Draft reading of archived Article 11.11.6. (Codex version 1456030; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Start of Art. 11.11.6. The decree of 2 September 2022 added the whole section on this premium (Arts. 11.11.1 to 11.11.9) from 1 January 2023 (arts. 78 and 94), so there was no earlier version. Transitional limit (art. 88): research qualifies for this premium only if its fieldwork starts after 1 January 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-72eadc8c-4ea3-422e-9e27-56a10b168c76

- inputSha256: `edc0a213874960f614bcb2405d36fecf740c09280915311e82642d13e3880d89`
- dependencyDigests: `{"lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd": "14a839beaed7e2e52cbf47288c3a90a995c0be81357497936fe2343cd85c2a65"}`
- passages: flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (context), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (cited), flemish-heritage-government-decree-2014/p-f111b6cde5f7ee1fe48ea4be (context), flemish-heritage-government-decree-2014/p-c287c84370d725990e92141d (context), flemish-heritage-government-decree-2014/p-b31cb4cab469d51deb5f5793 (cited), flemish-heritage-government-decree-2014/p-9c82bf749c3857115034677b (context), flemish-heritage-decree-2013/p-7e283504d6da9fccb48f70a7 (context), flemish-heritage-decree-2013/p-c8a4a3d264a87226098f1907 (cited), flemish-heritage-decree-2013/p-17d70a887ea9bba5ba202708 (context), flemish-heritage-decree-2013/p-42aa173faa968871440d7e45 (context), flemish-heritage-decree-2013/p-22bf7b174dcee510fb97a0a9 (cited), flemish-heritage-decree-2013/p-1b566d6c40db3b1ec5fca8f6 (context), flemish-heritage-government-decree-2014/p-5d959453f7cab7b537f9c2e0 (context), flemish-heritage-government-decree-2014/p-b0cdeb3df3fe6aa0e2e4f79a (cited), flemish-heritage-government-decree-2014/p-f3352869d63c2d2c14d08e2f (cited), flemish-heritage-government-decree-2014/p-0e5a990d3a474372ddb8b232 (context), flemish-heritage-government-decree-2014/p-366c27092409ec55fde17112 (cited), flemish-heritage-government-decree-2014/p-82868714a79eab6b3db037b4 (context), flemish-heritage-government-decree-2014/p-7a567f1665d31aca195f80cb (context), klip-gigabit-decree-2026/p-e2c4c38664bfc0d70bee3723 (context), klip-gigabit-decree-2026/p-cb4820bfce490430577c17b2 (cited), klip-gigabit-decree-2026/p-2ae59d89dfe9c12d33e81543 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-3cf81165dfd58070517cc72a (context), flemish-heritage-local-policy-amendment-2022-09-02/p-ef22941f26e87e0ccd86ac9a (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-4307bba4e6b3180e441d2cee (context)

```json
{"schemaVersion":"1.2.0","id":"lk-72eadc8c-4ea3-422e-9e27-56a10b168c76","kind":"deadline","title":"Protected townscape notification and conditional waiting period","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend."},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b31cb4cab469d51deb5f5793","versionId":"1455974","versionStart":"2023-01-01","quote":"Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet."},{"id":"e5","sourceId":"flemish-heritage-decree-2013","passageId":"p-c8a4a3d264a87226098f1907","versionId":"1546587","versionStart":"2026-07-23","quote":"Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:"},{"id":"e6","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-e4e7c7b945e986d367a33cf4","versionId":"1455978","versionStart":"2023-01-01","quote":"Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11."},{"id":"e7","sourceId":"flemish-heritage-decree-2013","passageId":"p-22bf7b174dcee510fb97a0a9","versionId":"1349502","versionStart":"2018-09-06","quote":"De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast."},{"id":"e8","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-b0cdeb3df3fe6aa0e2e4f79a","versionId":"1278832","versionStart":"2016-01-01","quote":"Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd."},{"id":"e9","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-366c27092409ec55fde17112","versionId":"1361346","versionStart":"2019-01-01","quote":"De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14."},{"id":"e10","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-f3352869d63c2d2c14d08e2f","versionId":"1278834","versionStart":"2016-01-01","quote":"Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:"},{"id":"e11","sourceId":"klip-gigabit-decree-2026","passageId":"p-cb4820bfce490430577c17b2","versionId":"1546562","versionStart":"2026-07-23","quote":"In artikel 6.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, gewijzigd bij de decreten van 25 april 2014, 10 november 2017 en 10 juni 2022, wordt paragraaf 4 opgeheven."},{"id":"e12","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-ef22941f26e87e0ccd86ac9a","quote":"Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023"}],"actor":{"text":"Person planning listed publicly visible works in a protected townscape or village view","evidenceIds":["e1"]},"action":{"text":"Submit written or digital notification to the municipal executive. If the executive timely notifies the applicant of interference with essential properties, the notification becomes an authorization procedure and work requires authorization.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"The works are listed in Article 6.2.5 or the protection decision and visible from the public road.","evidenceIds":["e1"]},{"text":"No other permit or authorization listed in Heritage Decree Article 6.4.4 paragraph 1 is required.","evidenceIds":["e5"]}],"exceptions":[{"text":"Approved management plan expressly exempts the intervention from authorization or notification.","evidenceIds":["e1"]},{"text":"Notification procedure does not apply if overlapping monument, cultural-historical landscape or archaeological-site protection also requires authorization.","evidenceIds":["e4"]},{"text":"Full or partial demolition, erection, placement or rebuilding of a building or construction in the protected townscape or village view is subject to the separate authorization procedure under Article 6.3.12, last paragraph, rather than notification alone; Article 6.4.7 additionally requires that heritage value not be substantially impaired.","evidenceIds":["e6","e7"]}],"timing":[{"text":"For works actually within the notification route, and absent earlier adverse notification, commencement is permitted from the thirtieth day after notification; this waiting period is not sufficient for the separately authorized acts.","evidenceIds":["e2","e6"]},{"text":"After timely adverse notification, commencement requires authorization under Articles 6.3.2–6.3.11, including the deemed approval rule in Article 6.3.5; the authorization decision period begins on referral to the agency or, in a recognized heritage municipality, dispatch of the adverse notification to the notifier. Expiry of the original notification period alone does not grant authorization.","evidenceIds":["e3","e8"]},{"text":"An express or deemed authorization may not be used at once. The applicant must first post the grant at the site or notify the interested parties (Article 6.3.7). Work may start only if the applicant was not informed of a suspensive administrative appeal within thirty days. That term starts on the day after posting, or on the day after the last interested party received the notice.","evidenceIds":["e3","e9","e10"]}],"limitations":["Draft reading of archived Article 6.3.12. (Codex version 1455978; publisher start 2023-01-01T00:00:00, end unspecified). The publisher dates are not a verified effective period.","Read the entire article, cited provisions, implementing measures, authentic publication and later amendments before deciding applicability. Empty claim arrays do not establish absence of conditions, exceptions or thresholds. No executable rule; independent review required.","The notification file contents, referral procedure and separate authorization for demolition, erection, placement or rebuilding are separate requirements under Article 6.3.12; the waiting period is not a general permission to commence.","The thirty days after posting or notice (Article 6.3.8) are separate from the thirty days after the notification (Article 6.3.12). The effect of a suspensive appeal and its outcome (Article 6.3.14 and following) are not stated in this record.","LR5 improvement 2026-12-23: after the Opus review claude-20261223-rv2c, the waiting term of Article 6.3.8 after an express or deemed authorization was added to the timing, with a link to the notice duty of Article 6.3.7."],"relationships":[{"type":"DEPENDS_ON","target":"lk-296adfe5-9744-4dbf-a4ac-9b82e7d897bd","evidenceIds":["e9","e10"],"note":"The thirty-day appeal term of Article 6.3.8 starts from the posting or notice of the grant that this target describes."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-01-01","evidenceIds":["e1","e11","e12"],"note":"Start of the archived Codex Vlaanderen version of Art. 6.3.12, the notification rule stated here. Art. 6.4.4 of the Heritage Decree is quoted in its version of 23 July 2026, but the decree of 3 July 2026 (art. 8) only repealed § 4. The quoted § 1 was last changed by the decree of 10 June 2022, in force since 1 January 2023. An earlier version may have applied before 1 January 2023."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b4be44ff-5fe0-43d1-a914-5244c907a717

- inputSha256: `0d0be6d8d1f55bc87789e9fabf740a98c0f7516996773b9fc820f6bb32d22fd6`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-ad4bc4e97ba54c7fbfa8d03f (context), flemish-heritage-government-decree-2014/p-56ef9772534674be67adca13 (cited), flemish-heritage-government-decree-2014/p-f9373afb163cae12bef081ee (context), flemish-heritage-government-decree-2014/p-35bf5c0cb421b99248dfff61 (context), flemish-heritage-government-decree-2014/p-77f01e3be6e73ec8d363d6ec (cited), flemish-heritage-government-decree-2014/p-e4e7c7b945e986d367a33cf4 (context), flemish-heritage-government-decree-2014/p-e90ac51bc163a489ac056455 (context), flemish-heritage-government-decree-2014/p-804b2ba315f47e59f23c364e (cited), flemish-heritage-government-decree-2014/p-e49f7b2c659dd07ebfb18f95 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-9518b6b2acb12631b7fbf015 (context), flemish-heritage-local-policy-amendment-2022-09-02/p-d0d2a8e6274ed0327fb250c6 (cited), flemish-heritage-local-policy-amendment-2022-09-02/p-bf64ca383fb0baaa75e5b77d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b4be44ff-5fe0-43d1-a914-5244c907a717","kind":"deadline","title":"Heritage authorisation granted on administrative appeal (Government decree Article 6.3.26): it lapses if the works have not started after two years or are interrupted for more than three consecutive years","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-56ef9772534674be67adca13","versionId":"1361024","versionStart":"2019-01-01","quote":"De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-56ef9772534674be67adca13","versionId":"1361024","versionStart":"2019-01-01","quote":"De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.21."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-77f01e3be6e73ec8d363d6ec","versionId":"1455977","versionStart":"2023-01-01","quote":"bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld"},{"id":"e4","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-804b2ba315f47e59f23c364e","versionId":"1361351","versionStart":"2019-01-01","quote":"Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, herleeft de beslissing die in eerste aanleg genomen is."},{"id":"e5","sourceId":"flemish-heritage-local-policy-amendment-2022-09-02","passageId":"p-d0d2a8e6274ed0327fb250c6","quote":"In artikel 6.3.6 en artikel 6.3.21 worden de woorden \"het register\" telkens vervangen door de woorden \"de databank\"."}],"actor":{"text":"Holder of a heritage authorisation granted by the minister on administrative appeal.","evidenceIds":["e1","e2","e3"]},"action":{"text":"The authorisation lapses if the works have not started two years after it was granted, or if they are interrupted for more than three consecutive years.","evidenceIds":["e1"]},"conditions":[{"text":"The authorisation was granted by the decision on appeal that the minister notifies under Article 6.3.21.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"If the minister does not decide on the appeal in time, the first-instance decision revives, so there is no authorisation granted on appeal.","evidenceIds":["e4"]}],"timing":[{"text":"The two-year period starts on the day after the date of the notification of the decision on appeal (Article 6.3.21).","evidenceIds":["e2"]}],"quantities":[{"text":"Two years without a start; more than three consecutive years of interruption.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 6.3.26, version 1361024 (publisher start 1 January 2019, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared.","Unlike Article 6.3.11 (lk-b0afb526-f05b-4f88-8345-008994c2bdb5), this article contains no suspension while a premium request is pending. Whether the suspension of Article 6.3.11 can nevertheless apply is UNKNOWN; do not assume it.","If the minister does not decide in time, the first-instance decision revives (Article 6.3.20). The text does not say when the two-year period of a revived authorisation starts: UNKNOWN. The amending decree behind the 2019 version, with any transitional article, is not archived; whether older authorisations follow an earlier rule is UNKNOWN.","Negative scenario: an authorisation granted in first instance against which no appeal was lodged does not fall under this article.","LR5 improvement 2026-12-23: recorded as a successor of lk-b388b265-a2f5-4add-a6f2-dd11d49f546d (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415), which stated the first-instance starting point and the premium suspension for every heritage authorisation.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b388b265-a2f5-4add-a6f2-dd11d49f546d","evidenceIds":["e1","e2"],"note":"Appeal rule, which the parent record covered by speaking of every heritage authorisation without this article."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e1","e2","e4","e5"],"note":"Start of the archived Codex Vlaanderen versions of Arts. 6.3.26 and 6.3.20. Art. 6.3.21 is quoted in its version of 1 January 2023, but the decree of 2 September 2022 (art. 42) only replaced the words \"het register\" by \"de databank\" there; the quoted notification rule did not change. An earlier version may have applied before 1 January 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c796cf69-0daa-4797-a024-622f8e498c98

- inputSha256: `77baba8604f0419aed4c37cc00121f9132e4079e794ad0bd3d3d36d170381278`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2cfd0e8b0c92fd3ee7f5a1f6 (context), flemish-heritage-government-decree-2014/p-3c0796130eaae9329b26b044 (cited), flemish-heritage-government-decree-2014/p-87004910a82fcf2a1e863270 (context), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (context), flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (cited), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (context), flemish-heritage-government-decree-2014/p-f711f36dd8a991feffb13f01 (context), flemish-heritage-government-decree-2014/p-6494cb0507b74b5a1c9b1320 (cited), flemish-heritage-government-decree-2014/p-e4739f06d7c97adcce7f7b7f (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c796cf69-0daa-4797-a024-622f8e498c98","kind":"obligation","title":"Subsidised heritage project (Government decree Article 10.3.18, second sentence): the logo \"Met steun van de Vlaamse overheid\" is placed on every publication distributed for the project","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3c0796130eaae9329b26b044","versionId":"1255596","versionStart":"2015-01-01","quote":"Op elke publicatie die in het kader van het project wordt verspreid, moet ook het logo `Met steun van de Vlaamse overheid' duidelijk en in redelijke verhouding tot de logo's van eventuele andere ondersteunende instanties worden aangebracht."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6aba67d1b6b25826325e8b74","versionId":"1542462","versionStart":"2026-04-15","quote":"Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6494cb0507b74b5a1c9b1320","versionId":"1542442","versionStart":"2026-04-15","quote":"De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e5","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"Beneficiary of a heritage project subsidy. This is inferred: the article is written in the passive, names no debtor and stands among the rules on project subsidies.","evidenceIds":["e1","e2"]},"action":{"text":"Place the logo \"Met steun van de Vlaamse overheid\" on every publication distributed in the context of the project, clearly and in reasonable proportion to the logos of any other supporting bodies.","evidenceIds":["e1"]},"conditions":[{"text":"The project receives a project subsidy after a call (Article 10.3.2) or a project subsidy for an exceptional, unforeseen or urgent project (Article 10.3.19, whose § 7 applies this article by analogy).","evidenceIds":["e2","e3"]},{"text":"A publication is distributed in the context of the project.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.3.18, version 1255596 (publisher start 1 January 2015, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared. Article 10.3.19 was read in version 1542462 (publisher start 15 April 2026).","The logo comes in addition (\"ook\") to the mention of support at activities: lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da. The article does not define \"publication\" (for example whether a website counts) or give a size for the logo. The article states no sanction of its own; whether a breach affects the subsidy was not determined.","Negative scenario: a publication that is not distributed in the context of the subsidised project does not need the logo under this article.","LR5 improvement 2026-12-23: split from lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95 (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415); exact logo wording, inferred actor and both kinds of project subsidy stated.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95","evidenceIds":["e1"],"note":"Logo on publications; e1 repeats e2 of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e2","e3","e1","e4","e5"],"note":"Start of the archived versions of Art. 10.3.2 (subsidy after a call) and Art. 10.3.19 (exceptional, unforeseen or urgent projects). Transitional rule: project calls launched before 15 April 2026 keep the rules that applied before that date (decree of 3 April 2026, arts. 30 and 32). The duty in Art. 10.3.18 itself has had this wording since 1 January 2015, so for subsidies after a call it is older than 15 April 2026; the earlier text of Art. 10.3.2 is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da

- inputSha256: `d248b164ef8de8cbd2dc84e2f192c293a19bff6abc6103b0271bfd48fea596a7`
- dependencyDigests: `{}`
- passages: flemish-heritage-government-decree-2014/p-2cfd0e8b0c92fd3ee7f5a1f6 (context), flemish-heritage-government-decree-2014/p-3c0796130eaae9329b26b044 (cited), flemish-heritage-government-decree-2014/p-87004910a82fcf2a1e863270 (context), flemish-heritage-government-decree-2014/p-e72595d9cb3b4855121149cf (context), flemish-heritage-government-decree-2014/p-6aba67d1b6b25826325e8b74 (cited), flemish-heritage-government-decree-2014/p-467b84663d4bffd011691638 (context), flemish-heritage-government-decree-2014/p-f711f36dd8a991feffb13f01 (context), flemish-heritage-government-decree-2014/p-6494cb0507b74b5a1c9b1320 (cited), flemish-heritage-government-decree-2014/p-e4739f06d7c97adcce7f7b7f (context), flemish-heritage-subsidy-amendment-2026-04-03/p-576f7b8ec00a882e8d499a04 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-7dd6385670316275e32659bc (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-c21912fa6039338795468ed4 (context), flemish-heritage-subsidy-amendment-2026-04-03/p-d371d3dc3db90efbb37f2f9c (cited), flemish-heritage-subsidy-amendment-2026-04-03/p-5227b720824589aaaee1f0bc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da","kind":"obligation","title":"Subsidised heritage project (Government decree Article 10.3.18, first sentence): the support of the Flemish authorities is clearly mentioned at every activity linked to the project","jurisdiction":"BE-VLG","regulatoryIds":["REG-7fa5f48d-be81-400a-8c53-247abdcbb326"],"evidence":[{"id":"e1","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-3c0796130eaae9329b26b044","versionId":"1255596","versionStart":"2015-01-01","quote":"Bij de uitvoering van elke activiteit die aansluit bij het project, moet de steun van de Vlaamse overheid duidelijk worden vermeld."},{"id":"e2","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6aba67d1b6b25826325e8b74","versionId":"1542462","versionStart":"2026-04-15","quote":"Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing."},{"id":"e3","sourceId":"flemish-heritage-government-decree-2014","passageId":"p-6494cb0507b74b5a1c9b1320","versionId":"1542442","versionStart":"2026-04-15","quote":"De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed."},{"id":"e4","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-7dd6385670316275e32659bc","quote":"Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing."},{"id":"e5","sourceId":"flemish-heritage-subsidy-amendment-2026-04-03","passageId":"p-d371d3dc3db90efbb37f2f9c","quote":"Dit besluit treedt in werking op 15 april 2026."}],"actor":{"text":"Beneficiary of a heritage project subsidy. This is inferred: the article is written in the passive, names no debtor and stands among the rules on project subsidies.","evidenceIds":["e1","e2"]},"action":{"text":"Clearly mention the support of the Flemish authorities when carrying out every activity that is linked to the project.","evidenceIds":["e1"]},"conditions":[{"text":"The project receives a project subsidy after a call (Article 10.3.2) or a project subsidy for an exceptional, unforeseen or urgent project (Article 10.3.19, whose § 7 applies this article by analogy).","evidenceIds":["e2","e3"]}],"timing":[{"text":"When each activity linked to the project is carried out.","evidenceIds":["e1"]}],"limitations":["Read in the archived Codex Vlaanderen consolidation: Article 10.3.18, version 1255596 (publisher start 1 January 2015, no end date). The publisher dates are not a verified effective period; the Official Gazette text was not compared. Article 10.3.19 was read in version 1542462 (publisher start 15 April 2026).","The article does not prescribe a form or wording for this mention. Publications also carry a logo: lk-c796cf69-0daa-4797-a024-622f8e498c98. The article states no sanction of its own; whether a breach affects the subsidy was not determined.","Negative scenario: this sentence does not require the logo at an activity that involves no publication.","LR5 improvement 2026-12-23: split from lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95 (review claude-20261223-rv2b, package lp-3def5074889707b34fdc1415); inferred actor and both kinds of project subsidy stated.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-b9860b27-f1e4-4416-8fd2-b0bdcedacb95","evidenceIds":["e1"],"note":"Mention at activities; e1 repeats e1 of the compound record."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-15","evidenceIds":["e2","e3","e1","e4","e5"],"note":"Start of the archived versions of Art. 10.3.2 (subsidy after a call) and Art. 10.3.19 (exceptional, unforeseen or urgent projects). Transitional rule: project calls launched before 15 April 2026 keep the rules that applied before that date (decree of 3 April 2026, arts. 30 and 32). The duty in Art. 10.3.18 itself has had this wording since 1 January 2015, so for subsidies after a call it is older than 15 April 2026; the earlier text of Art. 10.3.2 is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0599a99c-3242-4017-9e2b-65fce119e045

- inputSha256: `6b88bad542d9986de772305ad1735ba1f98f04587dff10a2a74033c4751e06d6`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-ffcb4c20684b0f80da055998 (context), flemish-materials-decree-2011/p-3afe76ecf447ffae6b41cc0b (cited), flemish-materials-decree-2011/p-1b1732a9c5966f94c7547bf9 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (context), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (cited), flemish-materials-decree-2011/p-3a06740228cef90a730b76c8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0599a99c-3242-4017-9e2b-65fce119e045","kind":"obligation","title":"Materials Decree art. 30 § 1 (version from 11 April 2021): hazardous waste that is disposed of must be registered and identified","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-3afe76ecf447ffae6b41cc0b","versionId":"1422349","versionStart":"2021-04-11","quote":"§ 1. Gevaarlijke afvalstoffen die worden verwijderd, moeten worden geregistreerd en geïdentificeerd."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-32df2c1b2328b7b230b4999b","versionId":"1548713","versionStart":"2026-08-20","quote":"26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;"}],"actor":{"text":"The paragraph names no actor; it states the duty for the waste itself, so who must comply follows from the implementing rules (not read for this record).","evidenceIds":["e1"]},"action":{"text":"Ensures that hazardous waste that is disposed of is registered and identified.","evidenceIds":["e1"]},"conditions":[{"text":"Hazardous waste is waste that presents or may present a particular danger to human health or the environment or must be processed in special installations; the Flemish Government determines which waste is hazardous in line with the applicable European rules.","evidenceIds":["e2"]},{"text":"The duty attaches to disposal: any operation that is not recovery, even if it secondarily recovers substances or energy, and operations the Flemish Government designates as disposal.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (flemish-materials-decree-2011, SHA-256 5775fd24…); art. 30 is shown in its version from 11 April 2021 (version ID 1422349) and art. 3 § 1 in its version from 20 August 2026 (version ID 1548713), each with no end date and no later or future version in the archive. Whether those versions are still in force on 17 December 2026 was not verified against the Belgian Official Gazette.","The article does not say how, by whom or in which register the waste is registered and identified; the Flemish Government may set further rules on identification (art. 30 § 2, last subparagraph), and those VLAREMA rules were not read. Whether recovered hazardous waste must also be registered under other provisions is not determined here.","LR5 improvement 2026-12-17: split from the compound record lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986, which two blind Opus initial reviews (run-lr5-opus-w24-1ca0-a and -b, package lp-1ca0a11c5ad12b1e39344055) found to join three separately amendable duties of art. 30 §§ 1 and 2 with different triggers (registration and identification on disposal; packaging, storage and labelling during collection, transport and temporary storage; an identification form with every transport). This successor states the § 1 registration and identification duty only; the government's power to set further rules is no longer stated as a condition. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986","evidenceIds":["e1"],"note":"Atomic successor: art. 30 § 1 (registration and identification of hazardous waste that is disposed of)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e2","e3"],"note":"Start of the archived Codex Vlaanderen version of Art. 3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date. According to the Codex Vlaanderen website (read on 24 December 2026, not archived), the decree of 13 November 2026 gave Arts. 3 and 30 a new version from 24 December 2026; the sentences quoted here are the same in it."},"verifiedOn":"2026-12-24"}}
```

## lk-105f0326-83fb-4abe-afab-f2b0afa617f0

- inputSha256: `f3fd62ee343178378fef6cf06899232da236e5cc317fab7a0f457b136fe5b457`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-3302813bbd68667fa051c72e (context), flemish-materials-decree-2011/p-1c585c82f5ca5c676ca1f54c (cited), flemish-materials-decree-2011/p-fdb7bda90f0afd18a1d9ff4b (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (context), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context), flemish-materials-decree-2011/p-2cff61cd6d5fdbc6020fae75 (context), flemish-materials-decree-2011/p-82543601aa65f752face80d2 (cited), flemish-materials-decree-2011/p-02b9d4082f778e414e0f21c1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-105f0326-83fb-4abe-afab-f2b0afa617f0","kind":"prohibition","title":"Materials Decree art. 12 § 2 (version from 18 July 2022): it is prohibited to use or consume materials in breach of the provisions of the decree or its implementing orders","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-1c585c82f5ca5c676ca1f54c","versionId":"1451116","versionStart":"2022-07-18","quote":"§ 2. Het is verboden materialen te gebruiken of te verbruiken in strijd met de voorschriften van dit decreet of de uitvoeringsbesluiten ervan."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-82543601aa65f752face80d2","versionId":"1185444","versionStart":"2012-06-01","quote":"De Vlaamse Regering kan met het oog op het bereiken van de doelstellingen, vermeld in artikel 4, materialen aanduiden en voorwaarden bepalen voor het gebruik of verbruik ervan."}],"actor":{"text":"Anyone: the paragraph names no actor, so the ban reaches any natural or legal person who uses or consumes materials.","evidenceIds":["e1"]},"action":{"text":"Does not use or consume materials in breach of the decree or its implementing orders.","evidenceIds":["e1"]},"conditions":[{"text":"Material covers any substance extracted, grown, processed, produced, distributed, put into use, discarded or reprocessed, and any object produced, distributed, put into use, discarded or reused, including the waste arising from them.","evidenceIds":["e2"]},{"text":"The ban has content only through the rules of the decree and its implementing orders; art. 5 lets the Flemish Government designate materials and set conditions for their use or consumption.","evidenceIds":["e1","e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (flemish-materials-decree-2011, SHA-256 5775fd24…); art. 12 is shown in its version from 18 July 2022 (version ID 1451116), art. 5 in its version from 1 June 2012 (version ID 1185444) and art. 3 § 1 in its version from 20 August 2026 (version ID 1548713), each with no end date and no later or future version in the archive. Whether those versions are still in force on 17 December 2026 was not verified against the Belgian Official Gazette.","Which implementing rules set conditions for the use of materials (for example VLAREMA rules on secondary raw materials or the use of recycled granulates in construction) was not read for this record; it states only the general ban.","LR5 improvement 2026-12-17: split from the compound record lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a, which two blind Opus initial reviews (run-lr5-opus-w24-1ca0-a and -b, package lp-1ca0a11c5ad12b1e39344055) found to join three separately amendable rules of art. 12 (§ 1 ban on abandoning or mismanaging waste, § 2 ban on using or consuming materials in breach of the decree, § 3 duty of care of whoever manages waste) with different actors and triggers; the original also limited all three to whoever manages waste. This successor states the § 2 prohibition only. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-1dd0b4f8-6a69-4e02-8ac4-e18303ef1d0a","evidenceIds":["e1"],"note":"Atomic successor: art. 12 § 2 (ban on using or consuming materials in breach of the decree)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date. According to the Codex Vlaanderen website (read on 24 December 2026, not archived), the decree of 13 November 2026 gave Art. 3 a new version from 24 December 2026; the sentences quoted here are the same in it."},"verifiedOn":"2026-12-24"}}
```

## lk-71cf823e-481f-4013-96e3-039e73d4be4b

- inputSha256: `4a150f167a613c8e87bef72ba7395bae6bce601c9f0a4b64dece3455a78ef36d`
- dependencyDigests: `{}`
- passages: flemish-materials-decree-2011/p-3afe76ecf447ffae6b41cc0b (context), flemish-materials-decree-2011/p-1b1732a9c5966f94c7547bf9 (cited), flemish-materials-decree-2011/p-79677c135239e8690c883fb3 (context), flemish-materials-decree-2011/p-ad1f9981b8ee2565b67030a9 (context), flemish-materials-decree-2011/p-38fbca2c18b9de426f196c14 (cited), flemish-materials-decree-2011/p-32df2c1b2328b7b230b4999b (context)

```json
{"schemaVersion":"1.2.0","id":"lk-71cf823e-481f-4013-96e3-039e73d4be4b","kind":"obligation","title":"Materials Decree art. 30 § 2, first sentence (version from 11 April 2021): during collection, transport and temporary storage, hazardous waste must be properly packaged or stored and labelled in accordance with the applicable international and European rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"flemish-materials-decree-2011","passageId":"p-1b1732a9c5966f94c7547bf9","versionId":"1422349","versionStart":"2021-04-11","quote":"§ 2. Gevaarlijke afvalstoffen moeten bij de inzameling, het vervoer en de tijdelijke opslag deugdelijk zijn verpakt of opgeslagen en voorzien worden van een etiket, overeenkomstig de geldende internationale en Europese voorschriften."},{"id":"e2","sourceId":"flemish-materials-decree-2011","passageId":"p-38fbca2c18b9de426f196c14","versionId":"1548713","versionStart":"2026-08-20","quote":"13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;"},{"id":"e3","sourceId":"flemish-materials-decree-2011","passageId":"p-1b1732a9c5966f94c7547bf9","versionId":"1422349","versionStart":"2021-04-11","quote":"De Vlaamse Regering kan nadere regels vaststellen voor de verpakking, opslag en identificatie van gevaarlijke afvalstoffen."}],"actor":{"text":"The paragraph names no actor; it states the duty for the waste itself, so who must comply follows from the implementing rules (not read for this record).","evidenceIds":["e1"]},"action":{"text":"Ensures that hazardous waste is properly packaged or stored and carries a label, in accordance with the applicable international and European rules.","evidenceIds":["e1"]},"conditions":[{"text":"The duty applies during collection, transport and temporary storage of the hazardous waste.","evidenceIds":["e1"]},{"text":"Hazardous waste is waste that presents or may present a particular danger to human health or the environment or must be processed in special installations; the Flemish Government determines which waste is hazardous in line with the applicable European rules.","evidenceIds":["e2"]},{"text":"The Flemish Government may set further rules on packaging and storage of hazardous waste; this is a delegation, not a condition for the duty to apply.","evidenceIds":["e3"]}],"limitations":["Archived Codex Vlaanderen open-data consolidation of the Materials Decree of 23 December 2011 (flemish-materials-decree-2011, SHA-256 5775fd24…); art. 30 is shown in its version from 11 April 2021 (version ID 1422349) and art. 3 § 1 in its version from 20 August 2026 (version ID 1548713), each with no end date and no later or future version in the archive. Whether those versions are still in force on 17 December 2026 was not verified against the Belgian Official Gazette.","The article does not name the international and European rules meant; which packaging, storage and labelling rules apply was not researched. The Flemish Government may set further rules on packaging and storage of hazardous waste (art. 30 § 2, last subparagraph); those VLAREMA rules were not read.","LR5 improvement 2026-12-17: split from the compound record lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986, which two blind Opus initial reviews (run-lr5-opus-w24-1ca0-a and -b, package lp-1ca0a11c5ad12b1e39344055) found to join three separately amendable duties of art. 30 §§ 1 and 2 with different triggers (registration and identification on disposal; packaging, storage and labelling during collection, transport and temporary storage; an identification form with every transport). This successor states the § 2, first sentence, packaging, storage and labelling duty only; the government's power to set further rules is no longer stated as a condition. Quotations re-checked against the archived text; the original keeps its text and history.","Research proposition, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-4792c5ea-3a98-491c-81e0-8eb7fffd0986","evidenceIds":["e1"],"note":"Atomic successor: art. 30 § 2, first sentence (packaging or storage and labelling of hazardous waste)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-20","evidenceIds":["e2"],"note":"Start of the archived Codex Vlaanderen version of Art. 3, the latest version start among the quoted passages. An earlier version may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived Codex version shows no end date. According to the Codex Vlaanderen website (read on 24 December 2026, not archived), the decree of 13 November 2026 gave Arts. 3 and 30 a new version from 24 December 2026; the sentences quoted here are the same in it."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2010 p-759878b865dc8db7c23eb41e (context by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
§ 3. Het VEKA rangschikt de ingediende projecten. Elk project krijgt een score op 100 punten, waarvan 50 punten afhankelijk zijn van de kostenefficiëntie en 50 punten van de CO2-efficiëntie. De punten voor kostenefficiëntie worden berekend naargelang het gevraagde steunpercentage. Voor die berekening wordt de aangevraagde steun, vermeld in paragraaf 1, tweede lid, 3°, samen met andere financiële steun als vermeld in paragraaf 1, tweede lid, 2°, uitgedrukt in een totaal steunpercentage van de in aanmerking komende kosten. Daarbij wordt ervan uitgegaan dat andere ondersteuningsmaatregelen volledig benut worden. De punten voor kostenefficiëntie worden berekend als 50 keer het laagste berekende steunpercentage van alle projecten, gedeeld door het berekende steunpercentage voor het project. De CO2-efficiëntie wordt berekend op basis van de te realiseren CO2-besparing uit de besparing, vermeld in paragraaf 1, tweede lid, 9° gedeeld door de in aanmerking komende kosten. De punten voor CO2-efficiëntie worden berekend als 50 keer de berekende CO2-efficiëntie voor het project, gedeeld door de hoogste CO2-efficiëntie van alle projecten. Projecten met eenzelfde puntentotaal worden gerangschikt op indientijdstip, waarbij een vroeger indientijdstip beter gerangschikt wordt. Als er meer dan één ontvankelijk project is ingediend, komen van alle ontvankelijke projecten de 10% projecten met het laagste puntentotaal en in ieder geval het project met het laagste puntentotaal niet in aanmerking voor steun. De projecten die wel in aanmerking komen voor steun met het hoogste puntentotaal, worden gesteund tot het budget, vermeld in artikel 7.6.1, § 2, tweede lid, is opgebruikt.
De minister kan op voorstel van het VEKA nadere regels vastleggen om het totale steunpercentage en de te realiseren CO2-besparing te berekenen.
Het totaal van de uit te betalen steun voor een installatie, inclusief andere financiële ondersteuningsmaatregelen, zal niet hoger zijn dan
1° 65 % van de in aanmerking komende kosten voor kleine ondernemingen;
2° 55 % van de in aanmerking komende kosten voor middelgrote ondernemingen;
3° 45 % van de in aanmerking komende kosten voor grote ondernemingen;
4° 65 % van de in aanmerking komende kosten voor andere aanvragers.
Projecten waarbij de aangevraagde steun hoger ligt, komen echter niet in aanmerking voor ondersteuning.
De in aanmerking komende kosten zijn de extra investeringskosten van de installatie ten opzichte van de investeringskosten van een referentieinstallatie zonder de exploitatiekosten en -baten in rekening te nemen. De minister kan op voorstel van het VEKA nadere regels vastleggen om deze extra investeringskosten te berekenen en kan op voorstel van het VEKA vastleggen wat de referentieinstallatie is. De minister kan op voorstel van het VEKA ook verder verduidelijken voor welke delen van een installatie of van projecten conform het Energiebesluit geen groenestroomcertificaten of warmtekrachtcertificaten werden toegekend of kunnen worden toegekend, en die dus kunnen beschouwd worden voor het bepalen van de in aanmerking komende kosten.
Investeringen die in aanmerking komen voor ondersteuning in het kader van het besluit van de Vlaamse Regering van 17 december 2010 tot toekenning van steun aan ondernemingen voor ecologie-investeringen in het Vlaamse Gewest, of het besluit van de Vlaamse Regering van 16 november 2012 tot toekenning van steun aan ondernemingen voor strategische ecologie-investeringen in het Vlaamse Gewest, eveneens rekening houdend met de verdere uitvoeringsbepalingen bij deze besluiten, komen niet in aanmerking voor de steun volgens artikel 7.6.1, § 1.
Het VEKA betekent aan de aanvrager zijn principebeslissing betreffende de al dan niet toekenning van de steun.
Het VEKA houdt een databank bij van alle voor ondersteuning goedgekeurde projecten met de maximaal toe te kennen steun.
Het uit te betalen steunbedrag wordt bepaald door toepassing van het steunpercentage, aangevraagd in het kader van dit besluit, zoals vermeld in § 1, tweede lid, 3°, op de werkelijke in aanmerking komende kosten gestaafd door facturen. Indien de werkelijk bekomen steun uit andere ondersteuningsmaatregelen hoger ligt dan opgegeven in de aanvraag volgens § 1, tweede lid, 2°, wordt de uit te betalen steun in dezelfde mate verminderd, of wordt de reeds uitbetaalde steun in dezelfde mate teruggevorderd. De aanvrager deelt elk verschil tussen de financiële steun waarop beroep wordt gedaan zoals opgegeven in de aanvraag volgens § 1, tweede lid, 2°, en de werkelijk bekomen steun onmiddellijk mee aan het VEKA.
Voor alle geselecteerde projecten wordt een bankwaarborg gesteld ten gunste van het Vlaamse Gewest. De bankwaarborg bedraagt 7,5% van het steunbedrag dat is opgenomen in de beslissing, vermeld in het zevende lid, en bedraagt minstens 2000 euro. Uiterlijk negentig dagen na de betekening van de beslissing, vermeld in het zevende lid, bezorgt de begunstigde de bankwaarborg aan het VEKA. Als de aanvrager het gevraagde bewijs niet bezorgt binnen de voormelde termijn, wordt het bedrag van de bankwaarborg verhoogd tot 15% van het steunbedrag dat is opgenomen in de beslissing, vermeld in het zevende lid, en bedraagt de bankwaarborg minstens 4000 euro. Uiterlijk honderdvijftig dagen na de betekening van de beslissing, vermeld in het zevende lid, bezorgt de begunstigde een bewijs van de verhoogd bankwaarborg aan het VEKA. Als de aanvrager het gevraagde bewijs van de verhoogde bankwaarborg niet bezorgt binnen de voormelde termijn wordt hij uitgesloten van deelname aan de volgende vijf calls voor de ondersteuning van biomethaan.
```

### flemish-energy-decree-2010 p-3ab20cb64e178140d6501f0e (cited by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
§ 4. Projecten die na het toekennen van de principebeslissing, vermeld in § 3, achtste lid, niet aan de volgende voorwaarden voldoen verliezen hun recht op steun :
1° uiterlijk binnen een jaar na de datum van de principebeslissing een bewijs van de start van de procedure tot het bekomen van een milieueffectrapport, als vermeld in titel IV van het DABM, of een aanvraag tot het bekomen van een milieuvergunning, een stedenbouwkundige vergunning of een omgevingsvergunning kunnen voorleggen;
2° uiterlijk binnen twee jaar na de datum van de principebeslissingen gedurende 10 jaar na de datum van ingebruikname beschikken over de vereiste milieuvergunningen, stedenbouwkundige vergunningen of omgevingsvergunningen;
3° uiterlijk binnen de vier jaar na de datum van de principebeslissing in gebruik genomen zijn. Een beroep bij een administratief rechtscollege schorst de termijnen, vermeld in het eerste lid, 1°, 2° en 3°.
De minister kan de termijn, vermeld in 1°, op gemotiveerd verzoek verlengen. Projecten die later dan de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° verliezen hun recht op steun volledig. In afwijking daarvan, geldt voor steunaanvragen die vanaf 1 september 2022 worden ingediend, dat als het project later dan de termijn in 3° in gebruik is genomen, het steunbedrag dat is opgenomen in de beslissing vermeld in paragraaf 3, zevende lid, met 1% per maand wordt verminderd. Bij steunaanvragen die vanaf 1 september 2022 worden ingediend, verliezen projecten die later dan drie jaar na de termijn uit 3° in gebruik worden genomen of die niet voldoen aan de voorwaarden in 1° en 2° hun recht op steun volledig.
Indien aan bovenstaande voorwaarden niet wordt voldaan, zal reeds toegekende steun worden teruggevorderd en kan steeds een nieuwe principe-aanvraag, vermeld in paragraaf 1, ingediend worden.
```

### flemish-energy-decree-2010 p-fe5d4c2cb27a1f6bc739f5f5 (context by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
§ 5. Nadat een volledig keuringsverslag zoals vermeld in artikel 7.6.4, § 1 werd opgesteld, dient de aanvrager een definitieve steunaanvraag in bij het VEKA. De definitieve steunaanvraag wordt ingediend aan de hand van een op de website van het VEKA ter beschikking gesteld elektronisch formulier en omvat minstens volgende informatie :
1° het volledige keuringsverslag, vermeld in artikel 7.6.4, § 1;
2° een technische beschrijving van de installatie as built;
3° een energiestroomschema van de installatie as built, met minstens de aanduiding van alle meetinstrumenten en eventuele aanwezige warmtekracht- of groenestroominstallaties;
4° een beschrijving van de energiebronnen die aangewend zullen worden;
5° een verwijzing naar de verleende milieuvergunningen, stedenbouwkundige vergunningen en omgevingsvergunningen.
Als uit de definitieve steunaanvraag blijkt dat de installatie as built afwijkt ten opzichte van het door de principebeslissing gevatte dossier, kan het VEKA in zijn definitieve beslissing tot toekenning van steun afwijken van de principebeslissing met uitzondering van het maximaal toegekende steunbedrag uit de principebeslissing.
Het VEKA betekent zijn definitieve beslissing tot toekenning van de steun aan de aanvrager.
Het VEKA houdt in een databank de definitieve beslissing tot toekenning van de steun bij.
```

### flemish-energy-decree-2010 p-2c34c1107deda2d4019298fd (context by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
§ 2. Voor projecten met betrekking tot de ondersteuning van restwarmte waarvoor op 20 maart 2020 de termijnen, vermeld in artikel 7.5.3, § 4, nog niet verstreken zijn en waarvan de ingebruikname conform artikel 7.5.3, § 4, eerste lid, 3° in het jaar 2020 of 2021 moet plaatsvinden, worden die termijnen geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De minister kan die schorsing echter driemaal met een maand verlengen.
```

### flemish-energy-decree-2010 p-4f5d12cb0ebcc567d76c57fd (cited by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
§ 3. Voor projecten met betrekking tot de ondersteuning van de productie en injectie van biomethaan waarvoor op 20 maart 2020 de termijnen, vermeld in artikel 7.6.3, § 4, nog niet verstreken zijn en waarvan de ingebruikname conform artikel 7.6.3, § 4, eerste lid, 3° in het jaar 2020 of 2021 moet plaatsvinden, worden die termijnen geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De minister kan die schorsing echter driemaal met een maand verlengen.
```

### flemish-energy-decree-2010 p-22e5af234a0b1f734dda6c24 (context by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
§ 4. Voor projecten met betrekking tot de ondersteuning van kleine en middelgrote windturbines waarvoor op 20 maart 2020 de termijnen, vermeld in artikel 7.11.3, § 5, nog niet verstreken zijn en waarvan de ingebruikname conform artikel 7.11.3, § 5, eerste lid, 2° of 3° in het jaar 2020 of 2021 moet plaatsvinden, worden die termijnen geschorst voor de periode van 20 maart 2020 tot en met 17 juli 2020. De minister kan die schorsing echter driemaal met een maand verlengen.
```

### flemish-energy-decree-2010 p-df53b8c1acd97f139a5681ba (cited by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
§ 1. Onder de voorwaarden, vermeld in artikelen 1 tot en met 12 en artikel 41 van de Algemene Groepsvrijstellingsverordening en in dit besluit kan steun toegekend worden aan
1° installaties gelegen in het Vlaamse Gewest voor de productie en de injectie van biomethaan in het aardgasdistributienet of het vervoernet;
2° installaties gelegen in het Vlaamse Gewest voor de productie van biomethaan voor de toepassing als biobrandstof.
Aan de installatie mogen geen groenestroomcertificaten of warmte-krachtcertificaten zijn toegekend of kunnen worden toegekend.
De steun bedraagt maximaal 1 miljoen EUR per investeringsproject. De Vlaamse Regering kan van het maximale steunbedrag afwijken en beslissen over een steuntoekenning als het gevraagde steunbedrag hoger is dan 1 miljoen EUR.
De minister bepaalt het maximale bedrag van de totale steun op basis van de daarvoor op de algemene uitgavenbegroting voor dat jaar ingeschreven middelen en van de middelen van het Energiefonds.
```

### flemish-energy-decree-2010 p-03ce4666a49d29792e47c1ce (cited by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
§ 2. De steun wordt toegekend in de vorm van een investeringssubsidie en toegewezen via een call-systeem.
De minister bepaalt per call het maximale steunbedrag waarvoor projecten kunnen geselecteerd worden.
```

### flemish-energy-decree-2010 p-ce9a54e24c1be932952c65ee (context by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
§ 3. Per call kan hoogstens één steunaanvraag per installatie worden ingediend.
```

### flemish-energy-decree-2010 p-7ca86064c1f1894df95b0f9f (context by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
§ 4. De aanvrager leeft de voorwaarden, vermeld in de Algemene Groepsvrijstellingsverordening, na.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0b385d2b7baf8dd03a721d51 (context by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
Art. 51. In artikel 11.2.8, tweede lid van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 4 april 2014 en gewijzigd bij de besluiten van de Vlaamse Regering van 13 januari 2017, 8 september 2017 en 11 december 2020 wordt de zinsnede "als hij na het uitzitten van de schorsing slaagt voor een door of namens het VEKA georganiseerd examen." vervangen door de zinsnede "na het uitzitten van de schorsing en als hij slaagt voor een door of namens het VEKA georganiseerd examen.".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-84c0c8df94feb002366c5fcb (cited by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
Art. 52. In artikel 12.3.19 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 30 april 2020 en gewijzigd bij het besluit van de Vlaamse Regering van 10 december 2021, worden de volgende wijzigingen aangebracht:
1° in paragraaf 1 worden het tweede en het derde lid opgeheven;
2° in paragraaf 2 worden het tweede en het derde lid opgeheven;
3° in paragraaf 3 worden het tweede en het derde lid opgeheven;
4° in paragraaf 4 worden het tweede en derde lid opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-a4529898c87015a2a9cd38a4 (context by lk-e4a95c32-2f9e-4b31-9c70-4ea6b823fd15)

```text
Art. 53. In bijlage V van hetzelfde besluit, vervangen bij het besluit van de Vlaamse Regering van 2 december 2022 en gewijzigd bij de besluiten van de Vlaamse Regering van 16 juni 2023 en 3 mei 2024, worden volgende wijzigingen aangebracht:
1° in paragraaf 12.1.1 wordt aan het derde lid de zin "Enkel het deel van het fotovoltaïsch zonne-energiesysteem dat nog niet aan een andere EPB-eenheid in de huidige of een eerdere EPB-aangifte werd toegekend, kan worden beschouwd." toegevoegd;
2° in paragraaf 12.1.1 wordt het vijfde lid opgeheven.
```

### flemish-energy-decree-2010 p-577e1d4283865f6b31f4876b (context by lk-f112daa3-6960-4f39-b9fb-e7633de6eef8, lk-f8341874-3137-4373-92da-ac55e889f9dc)

```text
§ 3. Indien verwarming, koeling en/of warmwatervoorziening door dezelfde installatie worden verzorgd, moeten de energiekosten voor die installatie worden verdeeld in energiekosten voor verwarming, energiekosten voor koeling en energiekosten voor warmwatervoorziening. Afhankelijk van de beschikbare meetapparaten moet deze verdeling gebeuren op één van volgende manieren:
1° Indien er afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van deze gemeenschappelijke installatie, die toelaten de geleverde hoeveelheid thermische energie per voorziening te kennen, namelijk voor verwarming, koeling en/of warmwatervoorziening, worden de energiekosten per voorziening verdeeld in verhouding met deze geleverde hoeveelheden thermische energie.
2° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, maar er wel individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen geïnstalleerd zijn, dan worden de energiekosten per voorziening verdeeld in verhouding tot de som van de individuele energiemetingen per voorziening, namelijk verwarming, koeling en/of warm water.
3° Indien er geen afzonderlijke verbruiksmeters geplaatst zijn ter hoogte van de gemeenschappelijke installatie, en er geen individuele verbruiksmeters van het integrale type voor alle geleverde voorzieningen beschikbaar zijn, dan moet er op een andere, voor de eindgebruikers van thermische energie transparante manier een schatting gemaakt worden van de verdeling van de energiekosten over de verschillende voorzieningen, namelijk verwarming, koeling en/of warm water. Waar mogelijk wordt wel gebruik gemaakt van de som van eventuele individuele verbruiksmeters van het integrale type, of een inschatting van de benodigde thermische energie voor warmwatervoorziening op basis van het geleverde volume aan warm water en de temperatuur van het water. De minister kan bijkomende voorwaarden bepalen voor de schatting van de verdeling van de energiekosten over de verschillende voorzieningen.
```

### flemish-energy-decree-2010 p-a102b19557759d714702e491 (cited by lk-f112daa3-6960-4f39-b9fb-e7633de6eef8, lk-f8341874-3137-4373-92da-ac55e889f9dc)

```text
§ 4. De energiekosten voor verwarming of koeling worden opgedeeld in een deel variabele kost, en een deel vaste kost. Het deel van de energiekosten dat als variabele kost beschouwd wordt, is minstens 40% van deze kosten en ten hoogste 90%. Het overige deel is de vaste kost.
Het gedeelte dat als variabele kost beschouwd wordt, wordt verdeeld over de eindgebruikers van thermische energie in verhouding tot het verbruik, dat door de individuele verbruiksmeters voor het warmte- of koelingsverbruik, zoals bedoeld in artikel 1.1.1, § 2, 48/1°, gemeten wordt.
Het gedeelte dat als vaste kost beschouwd wordt, wordt verdeeld over de eindgebruikers van thermische energie zoals bepaald in het Burgerlijk Wetboek wat betreft mede-eigendom, of indien van toepassing zoals bepaald in de basisakte van de mede-eigendom, namelijk het aandeel in de mede-eigendom.
Indien er geen individuele verbruiksmeters voor verwarming zijn geïnstalleerd, wordt het gedeelte van de energiekosten voor verwarming dat als variabele kost beschouwd wordt, verdeeld volgens de aangegeven waarden op de warmtekostenverdelers. De eindgebruiker draagt bij in het variabele deel van de energiekosten in verhouding tot de som van de afgelezen waarden van de warmtekostenverdelers in zijn eigendom, rekening houdend met het afgiftevermogen van iedere radiator, in vergelijking met de som van de metingen van alle warmtekostenverdelers in het gebouw. Het afgiftevermogen van de radiator kan in rekening gebracht worden door een aangepaste schaal per warmtekostenverdeler, of via een evenredigheidsfactor in functie van het afgiftevermogen van de radiator.
Indien er geen individuele verbruiksmeters voor koeling zijn geïnstalleerd, worden de energiekosten voor koeling volledig beschouwd als een vaste kost.
```

### flemish-energy-decree-2010 p-a4108ae0f699d92ff5f38e00 (context by lk-f112daa3-6960-4f39-b9fb-e7633de6eef8, lk-f8341874-3137-4373-92da-ac55e889f9dc)

```text
§ 5. De energiekosten voor de warmwatervoorziening worden volledig verdeeld in verhouding met het gemeten warmwaterverbruik dat ofwel gebaseerd is op de meetgegevens van individuele verbruiksmeters voor het warmwaterverbruik ofwel op basis van de meetgegevens van individuele watermeters, zoals vermeld in artikel 3/1.2.1, § 1, vierde lid. Indien er geen individuele verbruiksmeters of watermeters voor de warmwatervoorziening zijn geïnstalleerd, worden de energiekosten voor warmwatervoorziening volledig beschouwd als een vaste kost.
```

### flemish-energy-decree-2010 p-a2e303788f2ecbb89c7511e8 (context by lk-f112daa3-6960-4f39-b9fb-e7633de6eef8, lk-f8341874-3137-4373-92da-ac55e889f9dc)

```text
§ 3. De minister kan nadere regels voor de verificatie van de nauwkeurigheid van verbruiksmeters en warmtekostenverdelers vastleggen. De minister kan bijkomende regels vaststellen voor de minimumvereisten waaraan een op afstand uitleesbare verbruiksmeter of warmtekostenverdeler moet voldoen.
```

### flemish-energy-decree-2010 p-c6644f6b45226971b393eb41 (cited by lk-f112daa3-6960-4f39-b9fb-e7633de6eef8, lk-f8341874-3137-4373-92da-ac55e889f9dc)

```text
§ 1. De verdeling van de kosten van het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, gebeurt op basis van de in dit artikel bepaalde wijze.
```

### flemish-energy-decree-2010 p-609e4169c01eeba81c9fb795 (context by lk-f112daa3-6960-4f39-b9fb-e7633de6eef8, lk-f8341874-3137-4373-92da-ac55e889f9dc)

```text
§ 2. De kosten voor het thermische of warmwaterverbruik bij appartementengebouwen en multifunctionele gebouwen met een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of met levering vanuit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, worden onderverdeeld in energiekosten, onderhoudskosten, kosten voor hulpverbruik gerelateerd aan de geleverde verwarming, koeling of warmwatervoorziening en overige vaste kosten:
1° Onder energiekosten worden de kosten voor de afname van thermische energie uit een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, de brandstofkosten voor een centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers binnen één gebouw bedient of de kosten voor elektriciteit voor een centrale bron voor verwarming, koeling of warmwatervoorziening die elektriciteit verbruikt en waarbij water of koelmiddel gebruikt wordt voor het transporteren van de thermische energie naar de individuele eenheden in appartementengebouwen en multifunctionele gebouwen, verstaan. Deze energiekosten worden onderverdeeld in een deel voor verwarming, een deel voor koeling en een deel voor warmwatervoorziening, voor zover van toepassing.
2° Onder onderhoudskosten worden de kosten voor het onderhouden en keuren van de benodigde installaties verstaan, voor zover deze enkel bedoeld zijn voor de verwarming, koeling of warm watervoorziening in het appartementengebouw of multifunctioneel gebouw waarvoor de kosten verdeeld worden.
3° Onder kosten voor hulpverbruik worden kosten verstaan voor het energieverbruik dat nodig is voor de werking van de centrale bron voor verwarming, koeling of warmwatervoorziening die verschillende verbruikers bedient, of de warmtewisselaar of het leveringspunt in geval thermische energie geleverd wordt door een warmte- of koudenet of een centrale bron die verschillende gebouwen bedient, maar dat niet in hoofdzaak bijdraagt tot de geleverde energiedienst. Het energieverbruik nodig voor het transporteren van de thermische energie van de centrale bron voor verwarming en koeling of van de warmtewisselaar of het leveringspunt naar de individuele eenheden in appartementengebouwen en multifunctionele gebouwen wordt ook beschouwd als hulpverbruik.
4° Onder overige vaste kosten worden alle andere kosten, die niet onder de energiekosten, de onderhoudskosten of de kosten voor hulpverbruik gerekend kunnen worden, verstaan, maar die wel noodzakelijk zijn voor de verwarming, koeling of warmwatervoorziening en die betrekking hebben op het gebouw waarvoor de kosten verdeeld worden.
```

### flemish-energy-decree-2010 p-0dc85c96ccc8a6c72a19d08c (context by lk-f112daa3-6960-4f39-b9fb-e7633de6eef8, lk-f8341874-3137-4373-92da-ac55e889f9dc)

```text
De warmte- of koudenetbeheerder meldt binnen dertig dagen na de indienstneming of uitbreiding van een warmte- of koudenet, de volgende gegevens aan de Vlaamse Nutsregulator:
1° de identiteit en het adres van de warmte- of koudenetbeheerder;
2° de locatie of ligging van het warmte- of koudenet dat de warmte- of koudenetbeheerder beheert;
3° wijzigingen van of uitbreidingen aan het warmte- of koudenet dat de warmte- of koudenetbeheerder beheert;
4° de identiteit en het adres van de warmte- of koudeleveranciers die thermische energie leveren vanuit het warmte- of koudenet dat de warmte- of koudenetbeheerder beheert.
De minister kan de lijst van te melden gegevens, vermeld in het eerste lid, verder specificeren en aanvullen.
```

### flemish-energy-decree-2010 p-020248adadf2388664566010 (cited by lk-f112daa3-6960-4f39-b9fb-e7633de6eef8, lk-f8341874-3137-4373-92da-ac55e889f9dc)

```text
Voor de toepassing van dit artikel wordt een beheerder van een centrale bron, die een natuurlijke of rechtspersoon kan zijn, en die warmte, koude of warm water binnen een appartementengebouw of multifunctioneel gebouw verder verdeelt bij verschillende eindgebruikers van thermische energie, beschouwd als een warmte- of koudeleverancier, vermeld in artikel 1.1.3, 133° /1 van het Energiedecreet van 8 mei 2009.
Elke warmte- of koudeleverancier:
1° bezorgt aan alle eindgebruikers van thermische energie, op basis van het werkelijke verbruik of de totale warmtekosten en meetgegevens van de warmtekostenverdelers minstens jaarlijks een totale afrekeningsfactuur voor de verkoop en het vervoer van thermische energie, op voorwaarde dat de warmte- of koudeleverancier over de nodige meetgegevens beschikt;
1/1° bezorgt aan alle eindgebruikers van thermische energie, minstens jaarlijks een factuur indien deze niet gebaseerd is op het werkelijke verbruik of op meetgegevens van warmtekostenverdelers. De factuur bevat duidelijke en begrijpbare uitleg over de wijze waarop het in de factuur genoemde bedrag is berekend;
2° stuurt aan alle eindgebruikers van thermische energie in een warmte- of koudenet duidelijke en begrijpbare facturen, en herinneringsbrieven en ingebrekestellingen, als vermeld in artikel 5/1.2.3 en artikel 5/1.2.4;
3° biedt de afnemers van thermische energie flexibele betalingsmogelijkheden, waaronder voor huishoudelijke afnemers van thermische energie in ieder geval:
a) betalingen per maand of per kwartaal;
b) betalingen via overschrijving en domiciliëring;
4/1° zorgt ervoor dat de afnemers van thermische energie kunnen kiezen voor elektronische factureringsinformatie en facturering;
4/2° stuurt, voor zover er gegevens over de energiefacturering en het verbruiksverleden van de afnemer van thermische energie beschikbaar zijn, op verzoek van de afnemer van thermische energie die gegevens door naar een door hem aangewezen aanbieder van energiediensten van thermische energie;
5° biedt alle eindgebruikers van thermische energie de mogelijkheid om telefonisch of via een ander communicatiemiddel uitleg te vragen over de factuur;
6° geeft alle eindgebruikers van thermische energie in een warmte- of koudenet de mogelijkheid om inlichtingen te vragen en klachten in te dienen over de levering en facturatie van thermische energie en die te registreren en daarover te rapporteren aan de Vlaamse Nutsregulator conform de methode, bepaald door de Vlaamse Nutsregulator, in het kader van de uitvoering van zijn opdracht, vermeld in artikel 9, 1°, k), van het decreet van 19 april 2024 houdende de operationalisering van een Vlaamse Nutsregulator;
7° bezorgt aan alle afnemers van thermische energie in een warmte- of koudenet een leveringscontract waarin minstens de volgende gegevens zijn opgenomen:
a) de identiteit en het adres van de warmte- of koudeleverancier en de warmte- of koudenetbeheerder;
b) de geleverde diensten en de bijbehorende prijs;
c) de duur van het contract;
d) voor afnemers van thermische energie, de voorwaarden voor de verlenging en de beëindiging van het contract;
e) voor afnemers van thermische energie, het bestaan van het recht op opzegging;
f) de methode om een klacht in te dienen bij de warmte- of koudeleverancier,;
g) de methode om procedures voor de beslechting van geschillen met de warmte- of koudeleverancier in te leiden;
```

### flemish-energy-decree-2010 p-624b68c3e54b32e74c07441f (context by lk-f112daa3-6960-4f39-b9fb-e7633de6eef8, lk-f8341874-3137-4373-92da-ac55e889f9dc)

```text
h) alle vergoedingen en terugbetalingsregelingen die gelden als de contractuele kwaliteitsniveaus van de diensten niet worden gehaald, met inbegrip van onnauwkeurige en te late facturering;
8° voorziet in een telefoonnummer dat tijdens de kantooruren bereikbaar is voor eindgebruikers van thermische energie, en in een e-mailadres;
9° zorgt ervoor dat hetzij minstens tweemaal per jaar, hetzij wanneer de afnemer van thermische energie gekozen heeft voor elektronische facturering en op zijn vraag minstens elk kwartaal, betrouwbare en nauwkeurige informatie over de facturering of het verbruik kosteloos aan de eindgebruikers van thermische energie wordt verstrekt op basis van het werkelijke verbruik of de meetgegevens van warmtekostenverdelers van alle eindgebruikers van thermische energie.
Vanaf 1 januari 2022 moet deze informatie minstens maandelijks kosteloos worden verstrekt aan de eindgebruikers van thermische energie wanneer op afstand uitleesbare meters of warmtekostenverdelers zijn geïnstalleerd. De informatie wordt op een overzichtelijke en gemakkelijk begrijpbare manier beschikbaar gesteld via een voor de eindgebruiker van thermische energie gepast communicatiekanaal. De warmte- of koudeleverancier vermeldt de mogelijkheid op zijn website.
10° brengt bij het versturen en wijzigen van overeenkomsten, en in de facturen die eindgebruikers van thermische energie ontvangen, of op websites voor individuele klanten zijn eindgebruikers van thermische energie op een duidelijke en begrijpelijke manier op de hoogte van de contactinformatie van onafhankelijke consumentenadviescentra, de Vlaamse Nutsregulator en het VEKA, met inbegrip van hun internetadressen, waar de klanten advies over de beschikbare energie-efficiëntiemaatregelen, benchmarkprofielen van hun energieverbruik en technische details van energieverbruikende apparaten kunnen krijgen om het verbruik van die apparaten te helpen verminderen;
11° zorgt ervoor dat eindgebruikers van thermische energie in of bij elke factuur die is gebaseerd op het werkelijk verbruik of de meetgegevens van de warmtekostenverdelers de huidige actuele prijzen en het werkelijke verbruik van energie of de totale warmtekosten en meetgegevens van de warmtekostenverdelers weergeeft, samen met informatie over de gebruikte brandstofmix en de bijhorende jaarlijkse uitstoot van broeikasgassen, een beschrijving van de verschillende belastingen, heffingen en tarieven, vergelijkingen van het huidige energieverbruik van de eindgebruikers van thermische energie met hun verbruik over dezelfde periode van het voorgaande jaar, in grafiekvorm met een klimaatcorrectie voor verwarming en koeling, en vergelijkingen met benchmarkprofielen van dezelfde verbruikerscategorie;
12° stelt in of bij de factuur informatie ter beschikking aan alle eindgebruikers van thermische energie over relevante klachtenprocedures, ombudsdiensten of alternatieve geschillenbeslechtingsmechanismen.
Aan de verplichting, vermeld in het tweede lid, 9°, kan, behalve in het geval van verbruik vastgesteld via individuele bemetering op basis van warmtekostenverdelers, worden voldaan met een systeem van zelf uitlezen door de afnemer van thermische energie of de eindgebruiker van thermische energie, die de uitgelezen metergegevens meedeelt aan de warmte- of koudeleverancier. Alleen indien de afnemer van thermische energie of de eindgebruiker van thermische energie voor een bepaalde factureringsperiode geen metergegevens heeft verstrekt, wordt de facturering gebaseerd op het geschatte verbruik of op een vast tarief.
De beheerder van een centrale bron kan de in het tweede lid bedoelde verplichtingen ook delegeren aan een derde partij. In geval van uitbesteding aan een derde partij blijft de beheerder van een centrale bron de eindverantwoordelijke voor die verplichtingen. De kosten in verband met de factureringsinformatie betreffende het individuele verbruik van verwarming, koeling en warm water voor huishoudelijk gebruik in appartementsgebouwen en multifunctionele gebouwen mogen, voor zover redelijk, worden doorberekend aan de eindgebruikers van thermische energie ingeval het meten, verdelen en berekenen van het werkelijke individuele verbruik van verwarming, koeling en warm water in appartementengebouwen of multifunctionele gebouwen, wordt uitbesteed aan een derde partij, bijvoorbeeld een dienstenverlener of de lokale energieleverancier.
```

### flemish-energy-decree-2010 p-b86ba39bec7667f1b17f483d (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
§ 4. Als niet voldaan wordt aan de verplichting, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuw op te richten kantoor-, school- en woongebouwen waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2014, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPW-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2015, het E-peil, vermeld in paragraaf 1, verstrengd met 10 percent.
Als niet voldaan wordt aan de verplichtingen, vermeld in artikel 9.1.12/2 en 9.1.12/3, wordt voor nieuwe EPN-eenheden waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017, het E-peil, vermeld in paragraaf 2/1, verstrengd met 10 percent.
Voor nieuwe EPW-eenheden of nieuwe EPN-eenheden waarvoor de melding gedaan wordt vanaf 1 januari 2023, of waarvoor de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2023, geldt het volgende:
1° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als de voorwaarden, vermeld in artikel 9.1.12/2 en 9.1.12/3, niet zijn vervuld;
2° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 15% als niet wordt voldaan aan de verplichting, vermeld in artikel 9.1.12/4, tweede lid;
3° het E-peil, vermeld in paragraaf 1 en paragraaf 2/1, wordt verstrengd met 30% als de voorwaarden vermeld in artikel 9.1.12/2 en 9.1.12/3 niet zijn vervuld en de verplichting, vermeld in artikel 9.1.12/4, tweede lid, niet is nageleefd.
Het aldus te behalen E-peil wordt naar boven afgerond op de eenheid.
In afwijking van het eerste lid geldt die verstrenging voor nieuw op te richten kantoor- en schoolgebouwen van publieke organisaties waarvoor de melding gedaan wordt of de stedenbouwkundige vergunning of de omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2013.
```

### flemish-energy-decree-2010 p-73851119b8901827a81f2cb6 (cited by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
§ 6. Als een gebouw uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een of meer wooneenheden of met een bijkomend beschermd volume dat groter is dan 800 m3, wordt het E-peil alleen berekend voor het door de uitbreiding toegevoegde deel van het gebouw.
In afwijking van het eerste lid wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3 en dat in totaal slechts 1 wooneenheid bevat, het E-peil enkel berekend voor de volledige wooneenheid.
```

### flemish-energy-decree-2010 p-237b3b389fd04c82cfec5ed2 (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
De databank voor energiegebruik en energieproductie kan de volgende gegevens of categorieën van gegevens bevatten:
1° ligging van gebouwen;
2° de jaarlijkse aardgas- en elektriciteitsafname in gebouwen, afgenomen van het distributienet;
3° de jaarlijkse elektriciteits- en warmteproductie ten gevolge van verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
4° de jaarlijkse elektriciteitsinjectie in het distributienet door verwarmingsinstallaties en energieopwekkingsinstallaties die horen bij gebouwen;
5° de jaarlijkse energieconsumptie in gebouwen;
6° de jaarlijkse emissies ten gevolge van het energiegebruik in gebouwen;
7° de energieprestatiegegevens van een gebouw;
8° het bouwjaar van een gebouw;
9° de beschermde volumes en de bruikbare vloeroppervlakte van een gebouw;
10° de aanwezige verwarmingsinstallatie(s) en energieopwekkingsinstallatie(s) in een gebouw;
11° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties, waaronder type installatie en energiedrager;
12° de technische kenmerken van verwarmingsinstallaties of energieopwekkingsinstallaties uit toegekende premies;
13° de attesten en meldingen van de plaatsing, de keuring en het onderhoud van verwarmingsinstallaties of energieopwekkingsinstallaties;
14° het vestigingsnummer van ondernemingen;
15° het ondernemingsnummer van ondernemingen;
16° de naam van ondernemingen;
17° de sectorgegevens en NACE-code van ondernemingen.
```

### flemish-energy-decree-2010 p-22820a3f3b1e94d20399225b (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
Sport: sauna, zwembad 115 95 75 60
Technische ruimten 90 70 50 45
Gemeenschappelijk 90 90 90 60
Andere 130 120 110 80
Onbekend 130 110 90 80
Voor EPN-eenheden waarvan de melding gedaan wordt of de stedenbouwkundige vergunning of omgevingsvergunning voor stedenbouwkundige handelingen aangevraagd wordt vanaf 1 januari 2017 en die verschillende functionele delen bevatten, wordt de eis voor de EPN-eenheid bepaald als weging van de bruikbare vloeroppervlakte en de eis van elk functioneel deel ten opzichte van de volledige bruikbare vloeroppervlakte van de EPN-eenheid, conform de volgende formule, :
Eeis =
∑
Agross, fct f . Eeis, fcf f
f
Agross
waarin :
Eeis de E-peil eis voor de EPN-eenheid, (-);
Agross, fct f de bruikbare vloeroppervlakte van het functionele deel f, in m²;
Eeis, fcf f de E-peil eis voor het functionele deel f, zoals in onderstaande tabel weergegeven, (-);
Agross de totale bruikbare vloeroppervlakte van de EPN-eenheid, in m².
Er moet gesommeerd worden over alle functionele delen f van de EPN-eenheid.
2° de ventilatie-eisen voor nieuwe EPN-eenheden, vermeld in artikel 9.1.7, worden nageleefd;
3° de nieuwe, vernieuwde en na-geïsoleerde constructieonderdelen voldoen aan de maximale warmtedoorgangscoëfficiënt, vermeld in bijlage VII.
```

### flemish-energy-decree-2010 p-55c8933a5bc2911c750ed602 (cited by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
§3. In afwijking van § 1 wordt bij de ingrijpende energetische renovatie van een gebouw dat eveneens uitgebreid wordt, al dan niet voorafgegaan door sloopwerken, met een bijkomend beschermd volume dat groter is dan 800 m3, en dat in totaal slechts 1 wooneenheid bevat, het E-peil berekend voor de volledige wooneenheid. In dat geval dient het gezamenlijk E-peil te voldoen aan de eis die in § 1 wordt opgelegd.
```

### flemish-energy-decree-2010 p-057c0ef4ec012298d977a8dd (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
§4. Indien de karakteristieken van bestaande constructies of installaties, nodig voor het bepalen van het E-peil, niet gekend zijn of niet kunnen worden vastgesteld, dan wordt gerekend met een waarde bij ontstentenis bepaald volgens nadere specificaties van de minister.
De minister kan nadere specificaties vastleggen voor de wijze waarop de karakteristieken van bestaande constructiedelen worden gestaafd.
```

### flemish-energy-decree-2009 p-fec35aa385277d88b870c83e (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
De Vlaamse Regering bepaalt de voorwaarden waaraan de energiehuizen moeten voldoen om in het kader van de taken, vermeld in artikel 9.1.1, door het Vlaamse Gewest te worden aanvaard.
Onverminderd het eerste lid voldoet elk energiehuis om als kredietbemiddelaar of kredietgever als vermeld in artikel 9.1.1, 1°, op te treden minstens aan de volgende voorwaarden:
1° het beschikt over rechtspersoonlijkheid;
2° het beschikt over de nodige expertise en kritische capaciteit op technisch, juridisch, financieel en boekhoudkundig vlak;
3° het kan werken volgens het derde-investeerderprincipe en fungeren als lokale ESCO in het kader van de financiering van tussenkomsten voor de door de Vlaamse Regering vastgestelde doelgroep;
4° het kan de sociale begeleiding van de door de Vlaamse Regering vastgestelde doelgroep garanderen.
```

### flemish-energy-decree-2009 p-ee9fc4812325e08dc7241f7a (cited by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
§ 1. Als er voor een gebouw EPB-eisen gelden volgens artikel 11.1.1, § 1, is de houder van de omgevingsvergunning voor stedenbouwkundige handelingen of de meldingsplichtige de aangifteplichtige.
Als een gebouw dat gebouwd moet worden of in aanbouw is, door de aangifteplichtige wordt vervreemd voor een EPB-aangifte is ingediend, of als de omgevingsvergunning voor stedenbouwkundige handelingen door de aangifte- plichtige wordt overgedragen voor een EPB-aangifte is ingediend, wordt respectievelijk de nieuwe eigenaar of de nieuwe houder van de omgevingsvergunning voor stedenbouwkundige handelingen de nieuwe aangifteplichtige als aan de volgende voorwaarden is voldaan:
1° op het moment van de vervreemding of overdacht van de omgevingsvergunning voor stedenbouwkundige handelingen is het gebouw nog niet voorlopig opgeleverd;
2° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
3° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de oorspronkelijke aangifteplichtige is aangesteld, en dat is ondertekend door de verslaggever, de oorspronkelijke aangifteplichtige en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen instaat;
4° de oorspronkelijke aangifteplichtige stelt de nodige gegevens van werken die door hem of in zijn opdracht zijn uitgevoerd, ter beschikking van de nieuwe aangifteplichtige om de definitieve EPB-aangifte op te stellen.
De Vlaamse Regering kan nadere regels bepalen voor de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het tweede lid, 3°.
```

### flemish-energy-decree-2009 p-3d8f30a5d798ef5271921ad0 (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
§ 2. In afwijking van paragraaf 1 is bij een overeenkomst tussen een promotor-bouwheer en een natuurlijke persoon of een rechtspersoon, en die tot doel heeft een gebouw te verkopen, te bouwen of te verbouwen, de promotor-bouwheer altijd de aangifteplichtige, tenzij aan de volgende drie voorwaarden is voldaan:
1° in de authentieke akte wordt vermeld dat de aangifteplicht wordt overgedragen en aan wie;
2° bij de authentieke akte wordt een tussentijds verslag overgedragen dat opgemaakt is door de verslaggever die door de promotor-bouwheer is aangesteld, en dat is ondertekend door de verslaggever, de promotor-bouwheer en de nieuwe aangifteplichtige. In het tussentijdse verslag worden alle maatregelen die uitgevoerd zijn of die uitgevoerd moeten worden om aan de EPB-eisen te voldoen, opgesomd en wordt vermeld wie voor de uitvoering van de verschillende maatregelen zal instaan;
3° de promotor-bouwheer stelt na de beëindiging van de werken de nodige gegevens van de door hem of in zijn opdracht uitgevoerde werken, ter beschikking van de aangifteplichtige met het oog op het opstellen van de definitieve EPB-aangifte.
Het eerste lid is ook van toepassing op elke overeenkomst waarbij de Woningbouwwet van toepassing is of contractueel van toepassing is gemaakt.
De Vlaamse Regering kan nadere regels bepalen met betrekking tot de vaststelling van de vorm en de inhoud van het tussentijdse verslag, vermeld in het eerste lid, 2°.
```

### flemish-energy-decree-2010 p-82fbaa70c051f493d2013bc0 (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
3) nieuwe installaties met een maximaal AC-vermogen van de omvormer(s) groter dan 250 kW tot en met 750 kW;
is de maximaal toegelaten bandingfactor: 0,870;
b) voor installaties met betrekking tot windenergie op land, met een maximaal vermogen per turbine tot en met 4 MWe is de maximaal toegelaten bandingfactor: 0,857;
c) voor groenestroominstallaties, voor zover ze niet tot 1° en 2° of tot de vastgelegde representatieve projectcategorieën, vermeld in artikel 6.2/1.2, behoren en een minimaal vermogen hebben van meer dan 20 MWe is de maximaal toegelaten bandingfactor: 0,940.
```

### flemish-energy-decree-2010 p-16488804c1df152158ee3dab (cited by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
Dit hoofdstuk van toepassing op gebouwen waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te bereiken, en waarvoor een aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen wordt ingediend. Dit hoofdstuk is ook van toepassing op de gebouwen waarvoor de verplichting tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen vervangen werd door de melding.
Indien gedurende of voor de start van de werken een wijziging van een bestaande omgevingsvergunning voor stedenbouwkundige handelingen wordt gevraagd en het voorwerp van deze aanvraag betreft een uitbreiding van het gebouw met een of meer EPB-eenheden, dan zijn op die een of meer EPB-eenheden de EPB-eisen van toepassing die gelden op het moment van de aanvraag tot het verkrijgen van de wijzigende omgevingsvergunning voor stedenbouwkundige handelingen. Indien echter voor het hele gebouw, inclusief de aangevraagde wijzigingen, een volledig nieuwe omgevingsvergunning voor stedenbouwkundige handelingen wordt verleend, dan zijn de EPB-eisen die gelden op het moment van deze laatste aanvraag van toepassing.
In afwijking van het tweede lid gelden de EPB-eisen die van toepassing waren op het moment van de oorspronkelijke aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen indien de aangevraagde wijziging van de bestaande omgevingsvergunning voor stedenbouwkundige handelingen geen uitbreiding van het gebouw met een of meer EPB-eenheden bevat.
In afwijking van het eerste lid, het tweede en het derde lid, worden gebouwen waarvoor de aanvraag tot het verkrijgen van een omgevingsvergunning voor stedenbouwkundige handelingen een regularisatie van een bouwmisdrijf betreft, onderworpen aan de EPB-eisen die van toepassing waren op het moment dat de werken, die het voorwerp uitmaken van de aanvraag, gestart werden.
Elk gebouw dat geen industrieel gebouw en geen niet voor bewoning bestemd gebouw in een landbouwbedrijf is, en waarin mensen wonen, werken, logeren, sporten, verzorgd worden, inkopen doen, hun vrije tijd doorbrengen, enzovoort wordt altijd beschouwd als geklimatiseerd.
Als bij de melding of bij de aanvraag van de omgevingsvergunning voor stedenbouwkundige handelingen, nog niet bekend is of het gebouw na ingebruikname zal worden geklimatiseerd, wordt het gebouw beschouwd als een geklimatiseerd gebouw.
```

### flemish-energy-decree-2010 p-c3c4d3cf7f8877ba29ba2831 (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
De EPB-eisen zijn niet van toepassing voor gebouwen waarvoor een omgevingsvergunning voor stedenbouwkundige handelingen voor bepaalde duur, met toepassing van artikel 68, tweede lid, van het decreet van 25 april 2014 betreffende de omgevingsvergunning verleend wordt en voor zover de totale duur van die omgevingsvergunning van bepaalde duur twee jaar niet overschrijdt.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0428e1a663daad82eb7d1c1c (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
Art. 34. In artikel 9.1.12/5 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 27 oktober 2017 en gewijzigd bij de besluiten van de Vlaamse Regering van 9 oktober 2020, 10 december 2021 en 2 december 2022, worden de volgende wijzigingen aangebracht:
1° het tweede lid wordt opgeheven;
2° in het bestaande vierde lid, dat het derde lid wordt, worden de woorden "derde lid" telkens vervangen door de woorden "tweede lid".
```

### flemish-energy-climate-amending-decree-2026-05-29 p-0b9a46dacf78450af1bf749a (cited by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
Art. 35. In artikel 9.1.17, § 6 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 13 januari 2017, wordt de zinsnede ", met uitzondering van het laatste lid van paragraaf 12.1.1 van bijlage V" opgeheven.
```

### flemish-energy-climate-amending-decree-2026-05-29 p-50f1d13f5c564a434a8186e8 (context by lk-f2b89e3c-a8fe-4b16-8a27-dc5e371f209b)

```text
Art. 36. In artikel 9.1.20 van hetzelfde besluit, gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 10 december 2021, wordt het tweede lid opgeheven.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-61aac7361927a334ecbfbb49 (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART. 16.6.6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fbd49334d5f470d2e608348d (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 10. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1, §4, tweede lid | Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ebe74952adfbc4561d38629c (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; excerpt; retrieve the complete passage with source.passages)

```text
ART 12. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
1.5.2.1, vierde lid, eerste zin | Bij elk volgend ingeperkt gebruik van risiconiveau 1 stuurt de gebruiker de risicoanalyse aan de technisch deskundige.
1.5.2.1, vierde lid, tweede zin | De technisch deskundige brengt de bevoegde instantie op de hoogte van de ontvangst van de risicoanalyse van het volgende gebruik van risiconiveau 1.
1.5.2.1, vierde lid, derde zin | De gebruiker kan de activiteit van risiconiveau 1 aanvangen de dag na de verzending van de risicoanalyse.
1.5.2.1, vierde lid, vierde zin | Zodra de technisch deskundige een probleem vaststelt met betrekking tot de risicoanalyse, informeert hij de bevoegde instantie daarover.
4.1.4.2 | De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
4.1.5.2 | Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherm
[... 5198 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c1992596fd3afdf4ef136c4a (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; excerpt; retrieve the complete passage with source.passages)

```text
4.1.9.2.3, §3, eerste en laatste lid | De milieucoördinator stelt jaarlijks een verslag op over de wijze waarop de opdracht, vermeld in paragraaf 1, is vervuld. Dat verslag is bestemd voor de bedrijfsleiding en, in voorkomend geval, voor de ondernemingsraad en het comité voor preventie en bescherming op het werk, of, bij afwezigheid van die organen, voor de vakbondsafvaardiging. Het verslag bevat onder meer een overzicht van de uitgebrachte adviezen en het gevolg dat daaraan is gegeven. (…) Het verslag wordt ten minste gedurende vijf jaar die volgen op het jaar waarop de gegevens betrekking hebben, ter inzage gehouden van de toezichthouder.
4.1.9.2.3, §3, tweede lid | De milieucoördinator bezorgt het verslag vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft aan (…) het comité voor preventie en bescherming op het werk,(…)
4.1.9.2.4, §1 | De aanstelling en de vervanging van een milieucoördinator die werknemer is van de exploitant, de verwijdering uit de functie en de aanstelling van een tijdelijke plaatsvervanger worden door de exploitant, met behoud van de toepassing van paragraaf 2, uitgevoerd na voorafgaand akkoord van het comité voor preventie en bescherming op het werk of, bij afwezigheid ervan, van de vakbondsafvaardiging.
4.1.9.2.4, §2, eerste lid | De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de toezichthouder.
4.1.9.2.4, §2, tweede lid | Als de milieucoördinator niet voldoet aan de voorwaarden, vermeld in artikel 4.1.9.2.2, of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de toezichthouder eisen dat de exploitant binnen een termijn die de toezichthouder bepaalt, een andere persoon aanstelt.
4.1.9.5.1, §1, 1° en 2° | De exploitant heeft ten aanzien van het comité voor preventie en bescherming op het werk de volgende verplichtingen: 1° de volgende documenten bezorgen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, een afschrift van het milieujaarverslag, vermeld in artikel 4.1.8.2; b) in voorkomend geval, een afschrift van de gevalideerde milieuverklaring; c) alle relevante documenten die verband houden met het milieu of de externe veiligheid en die door de milieureglementering opgelegd zijn; 2° de volgende documenten ter beschikking stellen: a) vóór 1 april van het jaar dat volgt op het jaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag, vermeld in artikel 4.1.8.2; b) alle al dan niet door de milieureglementering opgelegde relevante documenten die verband houden met het milieu en/of de externe veiligheid; inzonderheid de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming met toepassing van de milieureglementering aan de overheid moet verschaffen of ter inzage moet houden;
4.2.5.2.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.3.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.4.2, § 2 | De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthouders ligt.
4.3.2.2, § 3, derde lid, eerste zin | De afdeling, bevoegd voor milieuhandhaving dient tenminste 10 dagen vóór de aanvang van de werken in kennis gesteld van de aanleg van de in het eerste lid bedoelde meetputten.
4.3.2.2, § 3, derde lid, laatste zin | De exploitant moet een technische steekkaart, opgemaakt of geattesteerd door de aannemer die de meetputten heeft aangelegd, en die alle technische gegevens in verband met de constructie en de uitgevoerde testpomping bevat, ter beschikking houden van de toezichthouder.
4.3.2.3, § 3 | In het geval, vermeld in paragraaf 1, meldt de exploitant aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in paragraaf 2, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.
4.4.2.4, eerste volzin | De exploitant houdt de schoorsteenhoogteberekening, vermeld in artikel 4.4.2.3, ter beschikking van de toezichthouder.
4.4.5.3, § 1 | De in artikel 4.4.5.2. bedoelde exploitant dient zich in staat van paraatheid te houden voor het treffen van de in artikel 4.4.5.2. bedoelde maatregelen zodra: 1° ofwel het gemeten glijdend 24-uurgemiddelde (over een periode van 24 opeenvolgende uren) van zwaveldioxyde in de omgevingslucht hoger is dan 190 μg/m3; 2° ofwel gedurende drie opeenvolgende uren het gemeten uurgemiddelde van stikstofdioxide in de omgevingslucht hoger is dan 150 μg/m3.
4.4.6.2.1, § 4 | Het programma, vermeld in paragraaf 1, bestaat uit de volgende onderdelen : 1° een opdeling van de inrichting in productie-eenheden, als dat van toepassing is; 2° een inventaris van alle apparaten die het registratiecriterium overschrijden; 3° een meet- en herstelprogramma; 4° een berekening van de emissies; 5° een rapportering.
4.4.6.2.2,§ 2 | Als de meetwaarde van een gemeten apparaat het registratiecriterium overschrijdt, of als er bij een apparaat met een IR-camera een lek gedetecteerd wordt, worden binnen een termijn van twee maanden na de meting de volgende gegevens in een inventaris opgenomen of geactualiseerd: 1° identificatie van het apparaat : type, locatie, identificatienummer; 2° naam product; 3° beschrijving van de productstroom : a) gas of vloeibaar; b) gew% organische stoffen (exclusief methaan; vol% bij gassen), met een dampdruk groter dan 0,3 kPa bij 20 °C; 4° datum en resultaten van de uitgevoerde metingen; 5° de uitgevoerde herstelling en de datum van 
[... 1688 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-719608b09d9c15d0d8e33506 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
- De Vereniging van Vlaamse Provincies heeft een advies gegeven op 1 juli 2024.
- De Vereniging van Vlaamse Steden en Gemeenten heeft advies gegeven op 3 juli 2024.
- De Raad van State heeft advies nr. 77.080/16 gegeven op 25 november 2024.
Initiatiefnemer
Dit besluit wordt voorgesteld door de Vlaamse minister van Onderwijs, Justitie en Werk en de Vlaamse minister van Omgeving en Landbouw.
Na beraadslaging,
DE VLAAMSE REGERING BESLUIT:
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-7a3b7d9c4ceabaf187d71e15 (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 25. (vanaf 2026-04-01)
De volgende regelgevende teksten treden in werking op 1 april 2026:
1° hoofdstuk 2 tot en met 10, 12 tot en met 14, 16 tot en met 22, 24, 28 en 29 van het decreet van 26 april 2024 tot wijziging van diverse decreten, wat betreft de implementatie van het kaderdecreet Vlaamse Handhaving van 14 juli 2023;
2° artikel 57ter van het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, ingevoegd bij decreet van 26 april 2019;
3° dit besluit, met uitzondering van artikel 18, dat in werking treedt op de dag die volgt op de bekendmaking ervan in het Belgisch Staatsblad.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-4c9897f575ba170c8670cff4 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 20. (vanaf 2026-04-01)
De volgende regelingen worden opgeheven:
1° het besluit van de Vlaamse regering van 28 april 2000 betreffende de administratieve geldboete voor het overtreden van een stakingsbevel, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 7 juli 2023;
2° het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het laatst gewijzigd bij besluit van de Vlaamse Regering van 31 januari 2025;
3° het besluit van de Vlaamse Regering van 4 september 2009 betreffende de selectiecriteria en de vergoedings-, presentie- en reiskostenregeling van de leden van de Hoge Raad voor de Handhavingsuitvoering, gewijzigd bij het besluit van de Vlaamse Regering van 9 februari 2018;
4° het Handhavingsbesluit Ruimtelijke Ordening van 9 februari 2018, gewijzigd bij het besluit van 7 juli 2023;
5° het ministerieel besluit van 23 juli 2020 over het model tot aanvraag van een minnelijke schikking inzake ruimtelijke ordening;
6° het ministerieel besluit van 11 februari 2022 over het model tot aanvraagformulier en herstelattest inzake ruimtelijke ordening.
```

### flemish-dabm-decree-1995 p-6130cb0bf16b3b3756a8c3b8 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
§3. De personeelsleden die de Vlaamse Regering of haar gemachtigde aanwijst, zijn bevoegd voor de handhaving van de milieuvoorschriften, vermeld in artikel 16.1.1, §1, eerste lid, 5°/2 en 20°.
Het eerste lid wordt opgeheven op de datum die de Vlaamse Regering vast-stelt.
```

### flemish-dabm-decree-1995 p-e741039a1f63c29dcdcc0749 (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
§4. In afwijking van artikel 16.6.6, §1, wordt het niet voldoen aan de milieuvoor-schriften, vermeld in artikel 16.1.1, §1, eerste lid, 5°/2 en 20°, gelijkgesteld met een inbreuk.
De Vlaamse Regering wordt ertoe gemachtigd om de buitenwerkingtreding van het eerste lid te regelen.
```

### flemish-dabm-decree-1995 p-e3e5e6dcfd1712c26cac941f (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART 16.1.4. (vanaf 2026-04-01)
Naast de doeleinden, vermeld in artikel 63, §1, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023, kunnen beveiligingsmaatregelen ook worden opgelegd voor het beheersen van een aanzienlijk risico voor mens of milieu, ongeacht of er een misdrijf, inbreuk of een normschending bestaat of dreigt voor te komen.
Toezichthouders die gemachtigd zijn om wapens te dragen bij de uitvoering van hun ambtsverrichtingen, beschikken over de bevoegdheden, vermeld in artikel 28 en 37bis van de wet op het politieambt van 5 augustus 1992, als het veiligstellen van hun fysieke integriteit of de uitvoering van hun opdrachten als officier van gerechtelijke politie dat vereist.
```

### flemish-dabm-decree-1995 p-398a6f479c714e7d4c575513 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART. 16.6.5. (vanaf 2026-04-01)
De misdrijven, vermeld in deze afdeling, die bestuurlijk worden vervolgd, worden gesanctioneerd met een alternatieve bestuurlijke geldboete van 50 euro tot 2.000.000 euro.
```

### flemish-dabm-decree-1995 p-102d255d77c45089769cc6e7 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART. 16.1.2. (vanaf 2026-04-01)
Tenzij het uitdrukkelijk anders bepaald is, wordt, voor de toepassing van deze titel, verstaan onder :
1° ...;
2° ...;
3° ...;
3° bis ...;
4° ...;
5° ...;
6° ...;
7° milieuvoorschrift: alle bepalingen die een verplichting inhouden, ongeacht of het gaat om een algemeen of individueel geldende regeling, op voorwaarde dat de bepaling onder het toepassingsgebied, vermeld in artikel 16.1.1, valt.
```

### flemish-dabm-decree-1995 p-1753516f9f93882a6a5cd4fb (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
ART. 16.1.3. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-f970faef251ef533097bc7bd (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
§1. De volgende personen zijn een herstelinstantie als vermeld in artikel 2, 15°, van het Kaderdecreet Vlaamse Handhaving van 14 juli 2023:
1° de personeelsleden van de departementen en de agentschappen, vermeld in artikel I.3, 2°, a) tot en met d), van het Bestuursdecreet van 7 december 2018, die de Vlaamse Regering of haar gemachtigde daarvoor aanwijst;
2° de gemeentelijke personeelsleden die het college van burgemeester en schepenen daarvoor aanwijst, zelfs al zijn ze personeelslid van een andere gemeente;
3° de personeelsleden van een intergemeentelijk samenwerkingsverband die het intergemeentelijk samenwerkingsverband daarvoor aanwijst;
4° de burgemeester of zijn plaatsvervanger.
De Vlaamse Regering kan opleidings- en ervaringsvereisten en andere voor-waarden bepalen waaraan categorieën van herstelinstanties moeten voldoen, en hun bevoegdheden inhoudelijk, geografisch of temporeel beperken.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3e637ec2ddb4496265114ec9 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3)

```text
Art. 11. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
4.2.9, §3, eerste lid | Tijdens het opstellen van het plan-MER is de erkende MER-coördinator gehouden tot overleg met de administratie. De MER-coördinator moet in voorkomend geval de aanvullende bijzondere schriftelijke richtlijnen van de administratie, als aanvulling op de afgebakende inhoud en de bijzondere richtlijnen, vermeld in artikel 4.2.8, §6, in acht nemen.
4.3.6, §3 | Tijdens het opstellen van het project-MER zijn de erkende MER-coördinator en in voorkomend geval de erkende MER-deskundigen gehouden tot overleg met de administratie.
4.4.2, §1 | Het ruimtelijk veiligheidsrapport wordt opgesteld onder de verantwoordelijkheid en op kosten van de initiatiefnemer. De initiatiefnemer moet hiervoor een beroep doen op een erkende VR-deskundige. Hij stelt aan de erkende deskundige alle relevante informatie die voorhanden is ter beschikking. Hij verleent alle medewerking opdat de erkende deskundige zijn taak naar behoren kan vervullen.
4.4.2, §3 | Tijdens het opstellen van het ruimtelijk veiligheidsrapport is de erkende deskundige gehouden tot overleg met de administratie. De erkende deskundige moet in voorkomend geval de schriftelijke richtlijnen zoals geïntegreerd in de scopingnota vermeld in artikel 2.2.4, §3, van de Vlaamse Codex Ruimtelijke Ordening, van de administratie in acht nemen.
4.5.5, §3 | Tijdens het opstellen van het omgevingsveiligheidsrapport is de erkende deskundige gehouden tot overleg met de administratie. De erkende deskundige moet in voorkomend geval het advies, vermeld in artikel 4.5.2, §4, in acht nemen.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-473a07fe15fa01b232736ee4 (cited by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; excerpt; retrieve the complete passage with source.passages)

```text
Art. 12. Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
1.5.2.1, vierde lid, eerste zin | Bij elk volgend ingeperkt gebruik van risiconiveau 1 stuurt de gebruiker de risicoanalyse aan de technisch deskundige.
1.5.2.1, vierde lid, tweede zin | De technisch deskundige brengt de bevoegde instantie op de hoogte van de ontvangst van de risicoanalyse van het volgende gebruik van risiconiveau 1.
1.5.2.1, vierde lid, derde zin | De gebruiker kan de activiteit van risiconiveau 1 aanvangen de dag na de verzending van de risicoanalyse.
1.5.2.1, vierde lid, vierde zin | Zodra de technisch deskundige een probleem vaststelt met betrekking tot de risicoanalyse, informeert hij de bevoegde instantie daarover.
4.1.4.2 | De exploitant houdt de gegevens met betrekking tot de door dit reglement of de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit opgelegde meet- en registratieverplichtingen, met inbegrip van de registers en balansen, ter beschikking van de toezichthouder en bewaart ze gedurende ten minste 5 jaar.
4.1.5.2 | Alle documenten en gegevens die in toepassing van dit besluit en van het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning wat betreft de exploitatie van ingedeelde inrichtingen en activiteiten moeten bezorgd worden aan de overheid moeten tevens ter beschikking worden gesteld van de werknemersvertegenwoordiging in de ondernemingsraad en van het comité voor preventie en bescherm
[... 6731 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-eee3b317c762e584594df7e5 (context by lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; excerpt; retrieve the complete passage with source.passages)

```text
4.1.9.1.4, § 2, eerste lid | De exploitant houdt het aanstellingsdossier op de exploitatiezetel ter beschikking van de afdeling Milieu, bevoegd voor de omgevingsvergunning, en de afdeling, bevoegd voor milieuhandhaving.
4.1.9.1.4, § 2, tweede lid | Wanneer de milieucoördinator niet voldoet aan de in artikel 4.1.9.1.2 bedoelde voorwaarden of als de milieucoördinator de taken, vermeld in dit besluit, niet naar behoren uitvoert, kan de afdeling Milieu, bevoegd voor de omgevingsvergunning eisen dat de exploitant binnen een termijn die deze afdeling bepaalt, een andere persoon aanstelt.
4.1.9.2.6, § 1 | De volgende elementen van de in artikel 4.1.9.2.4. bedoelde milieuaudit moeten, binnen een termijn van 30 kalenderdagen na de validatie van de milieuaudit, worden meegedeeld: 1° aan de afdeling Milieu, bevoegd voor de omgevingsvergunning: de elementen bedoeld sub 1° tot en met sub 8° van artikel 4.1.9.2.5, § 2; 2° aan de Vlaamse Milieumaatschappij: de elementen bedoeld sub 1° tot en met sub 4° van artikel 4.1.9.2.5, § 2.
4.1.9.2.6, § 2 | De gevalideerde milieuaudit moet door de exploitant gedurende ten minste 5 jaar bewaard worden en ter beschikking gehouden van de toezichthouder.
4.1.9.3.1, § 1, 1° en 2° | De exploitant moet inzonderheid: 1° aan de leden van het comité voor preventie en bescherming op het werk bezorgen: a) vóór 1 april van het jaar volgend op het kalenderjaar waarop het betrekking heeft, afschrift van het milieujaarverslag bedoeld in artikel 4.1.8.2 van dit reglement; b) in voorkomend geval, een afschrift van de gevalideerde milieuverklaring als bedoeld in artikel 4.1.9.2.3 van dit reglement; c) in voorkomend geval, een afschrift van de gevalideerde milieuaudit als bedoeld in artikel 4.1.9.2.5 van dit reglement; 2° ter beschikking stellen van het comité voor preventie en bescherming op het werk: a) vóór 1 april van het jaar volgend op het kalenderjaar waarop het betrekking heeft, het afschrift van de bijlagen bij het milieujaarverslag bedoeld in artikel 4.1.8.2 van dit reglement; b) alle al dan niet door de milieureglementering opgelegde inlichtingen, verslagen, adviezen en documenten die verband houden met het milieu en/of de externe veiligheid; inzonderheid geldt dit voor de inlichtingen, verslagen, adviezen en documenten die de eigen onderneming met toepassing van de milieureglementering aan de overheid dient te verschaffen of ter inzage dient te houden;
4.1.9.3.1, § 2 | De milieucoördinator bezorgt aan het comité voor preventie en bescherming op het werk: 1° vóór 1 april van het jaar volgend op het kalenderjaar waarop het betrekking heeft, het jaarverslag over de wijze waarop hij zijn opdracht heeft vervuld, dit overeenkomstig artikel 4.1.9.1.3, § 3 van dit reglement; 2° een afschrift van zijn adviezen bedoeld in § 2 van artikel 4.1.9.1.3 van dit reglement.
4.2.5.2.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.3.1, § 4, laatste zin | De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat steeds ter inzage van de toezichthouder ligt.
4.2.5.4.2, § 2 | De exploitant moet de resultaten van de uitgevoerde metingen bijhouden in een meetdossier dat steeds ter inzage van de toezichthouders ligt.
4.3.2.2, § 3, derde lid, eerste zin | De afdeling, bevoegd voor milieuhandhaving dient tenminste 10 dagen vóór de aanvang van de werken in kennis gesteld van de aanleg van de in het eerste lid bedoelde meetputten.
4.3.2.2, § 3, derde lid, laatste zin | De exploitant moet een technische steekkaart, opgemaakt of geattesteerd door de aannemer die de meetputten heeft aangelegd, en die alle technische gegevens in verband met de constructie en de uitgevoerde testpomping bevat, ter beschikking houden van de toezichthouder.
4.3.2.3, § 3 | In het geval, vermeld in paragraaf 1, meldt de exploitant aan de afdeling Milieu, bevoegd voor de omgevingsvergunning, de monsternames, metingen of analyses die hij zelf uitvoert en het laboratorium dat de goedkeuring van de methode, vermeld in paragraaf 2, verleend heeft. De exploitant houdt die goedkeuring en de resultaten van de uitgevoerde monsternames, metingen of analyses bij in een dossier dat voor de toezichthouder altijd ter inzage ligt.
4.4.2.4, eerste volzin | De exploitant houdt de schoorsteenhoogteberekening, vermeld in artikel 4.4.2.3, ter beschikking van de toezichthouder.
4.4.5.3, § 1 | De in artikel 4.4.5.2. bedoelde exploitant dient zich in staat van paraatheid te houden voor het treffen van de in artikel 4.4.5.2. bedoelde maatregelen zodra: 1° ofwel het gemeten glijdend 24-uurgemiddelde (over een periode van 24 opeenvolgende uren) van zwaveldioxyde in de omgevingslucht hoger is dan 190 μg/m3; 2° ofwel gedurende drie opeenvolgende uren het gemeten uurgemiddelde van stikstofdioxide in de omgevingslucht hoger is dan 150 μg/m3.
4.4.6.2.1, § 4 | Het programma, vermeld in paragraaf 1, bestaat uit de volgende onderdelen : 1° een opdeling van de inrichting in productie-eenheden, als dat van toepassing is; 2° een inventaris van alle apparaten die het registratiecriterium overschrijden; 3° een meet- en herstelprogramma; 4° een berekening van de emissies; 5° een rapportering.
4.4.6.2.2,§ 2 | Als de meetwaarde van een gemeten apparaat het registratiecriterium overschrijdt, of als er bij een apparaat met een IR-camera een lek gedetecteerd wordt, worden binnen een termijn van twee maanden na de meting de volgende gegevens in een inventaris opgenomen of geactualiseerd: 1° identificatie van het apparaat : type, locatie, identificatienummer; 2° naam product; 3° beschrijving van de productstroom : a) gas of vloeibaar; b) gew% organische stoffen (exclusief methaan; vol% bij gassen), met een dampdruk groter dan 0,3 kPa bij 20 °C; 4° datum en resultaten van de uitgevoerde metingen; 5° de uitgevoerde herstelling en de datum van de contr
[... 1680 more characters]
```

### flemish-heritage-government-decree-2014 p-3af2591d9175b9e3374a1020 (context by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8)

```text
Het archeologisch onderzoek van menselijke inhumatieresten mag ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van het archeologisch onderzoek.
```

### flemish-heritage-government-decree-2014 p-22ab96f8afee967a364b0a6e (cited by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
In het kader van een verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten kan hoogstens één premie voor archeologisch onderzoek van menselijke inhumatieresten toegekend worden.
In het eerste lid wordt verstaan onder verplicht uit te voeren archeologisch onderzoek van menselijke inhumatieresten: alle methodes van archeologisch onderzoek van menselijke inhumatieresten die de erkende archeoloog overeenkomstig de code van goede praktijk, de archeologienota of de nota moet uitvoeren.
```

### flemish-heritage-government-decree-2014 p-d5d00cf930189d65e9caa435 (cited by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
Een premienemer dient de aanvraag voor een premie voor archeologisch onderzoek van menselijke inhumatieresten in bij het agentschap.
Het aanvraagdossier bevat een volledig ingevuld en ondertekend aanvraagformulier. Het agentschap stelt hiervoor een modelformulier ter beschikking op zijn website.
De minister kan de nadere regels voor de inhoud van het aanvraagdossier bepalen.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-bdbe356b44407963acd9f30f (context by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
Artikel 77. ( 01/01/2023 - ... )
In artikel 11.10.3 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 15 maart 2019, worden de volgende wijzigingen aangebracht:
1° in het eerste lid wordt de zinsnede ", van natuurlijke personen en van kleinschalige ondernemingen of kleinschalige verenigingen" opgeheven;
2° in het tweede lid, 2°, wordt de zinsnede "mogen de premienemer en de natuurlijke persoon, kleinschalige onderneming of kleinschalige vereniging, vermeld in het eerste lid," vervangen door de woorden "mag de premienemer".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-284a9ee9c85c3008243148f7 (cited by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
Artikel 78. ( 01/01/2023 - ... )
Aan hoofdstuk 11 van hetzelfde besluit, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 11 december 2020, wordt een afdeling 11, die bestaat uit artikel 11.11.1 tot en met 11.11.9, toegevoegd, die luidt als volgt:
"Afdeling 11. Premie voor archeologisch onderzoek van menselijke inhumatieresten
Onderafdeling 1. - Archeologisch onderzoek waarvoor een premie voor archeologisch onderzoek van menselijke inhumatieresten kan worden aangevraagd
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-9d7aacdbd735986c7ca7e61e (context by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
Art. 11.11.1. Binnen de perken van de daarvoor op de begroting van de Vlaamse Gemeenschap beschikbare kredieten kan een premie voor archeologisch onderzoek van menselijke inhumatieresten worden toegekend.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ce46be4facd1c609f4b68412 (context by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
Artikel 87. ( 01/01/2023 - ... )
Als de archeologienota of de nota vóór 1 januari 2023 werd gemeld voor aktename, wordt de aanvraag voor een premie voor archeologisch vooronderzoek met ingreep in de bodem vermeld in artikel 11.10.2 van het Onroerenderfgoedbesluit van 16 mei 2014 behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-60af0d4f696b2d05997e535a (cited by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
Artikel 88. ( 01/01/2023 - ... )
Archeologisch onderzoek van menselijke inhumatieresten komt alleen in aanmerking voor de premie vermeld in artikel 11.11.1 van het Onroerenderfgoedbesluit van 16 mei 2014 als het veldwerk van dat onderzoek aanvangt na 1 januari 2023.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-8d3fc0bc3a7ad6aa5254d4c0 (context by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
Artikel 89. ( 01/01/2023 - ... )
Onroerenderfgoedgemeenten die erkend zijn voor de inwerkingtreding van dit besluit of een erkenning aanvragen in 2023, stellen in afwijking van artikel 3.2.1, eerste lid, 10° binnen een jaar na de inwerkingtreding van dit besluit een gemeentelijke verbalisant onroerend erfgoed aan.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-ef22941f26e87e0ccd86ac9a (cited by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-65a31ef4-9b05-4f81-87c5-4d726f133490, lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Artikel 93. ( 01/01/2023 - ... )
Het decreet van 10 juni 2022 tot wijziging van het Onroerenderfgoeddecreet van 12 juli 2013, wat betreft de uitvoering van de visienota lokaal erfgoedbeleid en de toekenning van beboetingsbevoegdheid aan de gewestelijke beboetingsentiteit treedt in werking op 1 januari 2023, met uitzondering van artikel 2, 2°, artikel 41, 42, 44, 2°, artikel 45, 46, 2°, 47, 48, 49, 50, 51 en 52 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-4307bba4e6b3180e441d2cee (cited by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-65a31ef4-9b05-4f81-87c5-4d726f133490, lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Artikel 94. ( 01/01/2023 - ... )
Dit besluit treedt in werking op 1 januari 2023, met uitzondering van:
a) artikel 11 tot en met 18 en artikel 46 tot en met 54 die in werking treden op 1 januari 2026;
b) artikel 80 tot en met 84 die in werking treden tien dagen na de dag van de bekendmaking van dit besluit in het Belgisch Staatsblad.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d4e0a5aac38050c91ea89027 (context by lk-21b7f3cc-fb84-4353-8755-f368fdf153d8, lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
Artikel 95. ( 01/01/2023 - ... )
```

### flemish-heritage-government-decree-2014 p-e0b4caf58b19318f49cd0a8f (cited by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4)

```text
Het agentschap gaat na of de aanvraag voldoet aan de voorwaarden, vermeld in artikel 11.11.6. Als de aanvraag onvolledig is, kan het agentschap binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de aanvraag is ingediend, de aanvrager schriftelijk vragen om de ontbrekende gegevens of documenten bij de aanvraag te voegen, en de termijn bepalen waarin dat moet gebeuren. Als de aanvrager nalaat binnen deze termijn de ontbrekende gegevens of documenten bij te voegen, wordt de aanvraag geacht te zijn geweigerd. Het agentschap brengt de aanvrager hiervan schriftelijk op de hoogte.
Het agentschap beslist over de aanvraag binnen een termijn van negentig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ontvangen. De aanvrager wordt van de beslissing schriftelijk op de hoogte gesteld.
In geval van akkoord wordt de premie voor archeologisch onderzoek van menselijke inhumatieresten vastgelegd, waarna een afschrift van dit besluit schriftelijk aan de aanvrager wordt bezorgd en het agentschap overgaat tot de uitbetaling van de premie.
```

### flemish-heritage-government-decree-2014 p-2c0791efe746f563b79f3956 (cited by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4)

```text
De vastlegging of de uitbetaling van een aangevraagde premie voor archeologisch onderzoek van menselijke inhumatieresten zal worden opgeschort als de premienemer tijdens het archeologisch onderzoek of na afloop ervan beschuldigd wordt van deelname aan een inbreuk of een misdrijf als vermeld in artikel 11.2.2 en 11.2.4, § 1, van het Onroerenderfgoeddecreet van 12 juli 2013.
Het recht op een premie voor archeologisch onderzoek van menselijke inhumatieresten vervalt definitief als de premienemer bij definitieve gerechtelijke of bestuurlijke beslissing schuldig bevonden wordt aan een deelname aan de inbreuk of het misdrijf, vermeld in het eerste lid. Ten onrechte uitgekeerde bedragen zullen in dat geval ook teruggevorderd worden.
```

### flemish-heritage-government-decree-2014 p-1b79164b2e0f0b9cb1c61595 (context by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4)

```text
...
```

### flemish-heritage-government-decree-2014 p-3ff5b0d8b5b23158c49edce9 (context by lk-434a3efd-e5b0-4229-b3f0-87da9d16c8e4, lk-65a31ef4-9b05-4f81-87c5-4d726f133490)

```text
De premie voor archeologisch onderzoek van menselijke inhumatieresten kan aangevraagd worden vanaf de indiening van het eindverslag tot 120 dagen erna.
```

### flemish-heritage-government-decree-2014 p-77f01e3be6e73ec8d363d6ec (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76, lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.20, bezorgt de minister een afschrift van de beslissing per beveiligde zending aan de indiener van het beroep en aan de aanvrager, als het beroep niet door hem is ingesteld, en neemt die beslissing op in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-e4e7c7b945e986d367a33cf4 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76, lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Voor handelingen aan of in beschermde stads- of dorpsgezichten, als vermeld in artikel 6.2.5 of het beschermingsbesluit die zichtbaar zijn vanaf de openbare weg en niet zijn vrijgesteld van toelating of melding in een goedgekeurd beheersplan als vermeld in artikel 8.1.4, § 1, eerste lid, 9° wordt schriftelijk of via het daartoe voorziene digitale platform een melding ingediend bij het college van burgemeester en schepenen.
Die handelingen mogen worden aangevat vanaf de dertigste dag na de datum van de melding in het eerste lid, behalve als het college van burgemeester en schepenen de aanmelder voordien per beveiligde zending of via het daartoe voorziene digitale platform op de hoogte brengt dat de aangemelde handelingen van die aard zijn dat ze de wezenlijke eigenschappen van het beschermde stads- of dorpsgezicht verstoren.
Tenzij het gaat om een erkende onroerenderfgoedgemeente, bezorgt het college van burgemeester en schepenen onverwijld na de kennisgeving vermeld in het tweede lid de melding aan het agentschap. Het agentschap of de erkende onroerenderfgoedgemeente behandelt de melding als een toelating overeenkomstig artikel 6.3.2 tot en met 6.3.11. De termijn van behandeling vermeld in artikel 6.3.5, eerste lid gaat in op de dag waarop de melding, vermeld in het eerste lid, is doorgestuurd naar het agentschap, of in voorkomend geval, vanaf de dag waarop het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente de kennisgeving vermeld in het tweede lid heeft verstuurd aan de aanmelder. De handelingen kunnen slechts worden aangevat nadat het agentschap of in voorkomend geval de erkende onroerenderfgoedgemeente een toelating heeft verleend.
De melding, vermeld in het eerste lid, bestaat minstens uit al de volgende elementen:
1° een volledig ingevuld en ondertekend meldingsformulier dat ter beschikking wordt gesteld op de website van het agentschap of via het daartoe voorziene digitale platform;
2° een beschrijving van de huidige staat van het goed;
3° een beschrijving van de geplande handelingen;
4° een motivering van de geplande handelingen, die in voorkomend geval uitlegt hoe die handelingen voortbouwen op het goedgekeurde beheersplan;
5° de vermelding van de vermoedelijke datum van het begin en het einde van de handelingen.
De melding, vermeld in het eerste lid, wordt in voorkomend geval geïntegreerd in de stedenbouwkundige melding, vermeld in artikel 4.2.2 van de VCRO.
Om een gebouw of een constructie in een beschermd stads- of dorpsgezicht volledig of gedeeltelijk te slopen, op te trekken, te plaatsen of te herbouwen wordt een toelating gevraagd conform artikel 6.3.2 tot en met 6.3.11.
```

### flemish-heritage-government-decree-2014 p-f111b6cde5f7ee1fe48ea4be (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het agentschap stelt een databank van adviezen en beslissingen over aanvragen tot het verkrijgen van een toelating digitaal beschikbaar. Die databank bevat:
1° de adviezen van het agentschap over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, verleend in eerste administratieve aanleg;
2° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
3° de adviezen van de Commissie over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen, waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu ook een vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd, in voorkomend geval verleend in beroep;
4° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
5° de in beroep genomen beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan of in beschermde goederen waarvoor met toepassing van de VCRO, het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu geen vergunning, toelating, machtiging, ontheffing of afwijking hoeft te worden aangevraagd;
6° de beslissingen over aanvragen tot het verkrijgen van een toelating voor handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013;
7° de adviezen vermeld in artikel 4.2.14 van dit besluit over handelingen aan een onroerend goed dat is opgenomen in een vastgestelde inventaris als vermeld in artikel 4.1.1, eerste lid, 3° of 4°, van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-c287c84370d725990e92141d (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Voor de volgende handelingen aan of in beschermde stads- en dorpsgezichten geldt de procedure van artikel 6.3.12 van dit besluit:
1° ...;
2° het verwijderen, vervangen, wijzigen of verstevigen van constructieve elementen;
3° het uitvoeren van de volgende werken aan het dak en de buitenmuren van constructies:
a) het verwijderen, vervangen of wijzigen van dakbedekking en gootconstructies;
b) het aanbrengen, verwijderen, vervangen of wijzigen van de kleur, textuur of samenstelling van de afwerkingslagen;
c) het aanbrengen, verwijderen, vervangen of wijzigen van buitenschrijnwerken, deuren, ramen, luiken, poorten, inclusief de al dan niet figuratieve beglazing, beslag, hang- en sluitwerk;
d) het aanbrengen, verwijderen, vervangen of wijzigen van aard- en nagelvaste elementen, smeedijzer en beeldhouwwerk, inclusief nieuwe toevoegingen;
e) het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het uitvoeren van de volgende omgevingswerken:
a) het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
b) het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
c) het aanleggen, wijzigen of verwijderen van wegen en paden;
d) het vellen of beschadigen van bomen en struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
e) het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m², met uitzondering van verhardingen geplaatst binnen een straal van 30 meter rond een vergund of een vergund geacht gebouw;
f) het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
g) het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
h) het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
5° de aanmerkelijke reliëfwijziging van de bodem;
6° elke handeling die een aanzienlijke wijziging van de landschapskenmerken tot gevolg heeft, met uitzondering van cultuurgewassen, onder meer voor de landbouw, en tuinbeplanting.
```

### flemish-heritage-government-decree-2014 p-b31cb4cab469d51deb5f5793 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
In het eerste lid wordt verstaan onder aard- en nagelvast: duurzaam met de grond of met gebouwen of constructies verenigd.
Als voor de handelingen, vermeld in het eerste lid, ook een toelating vereist is omwille van een bescherming als monument, cultuurhistorisch landschap of archeologische site, geldt de meldingsprocedure, vermeld in artikel 6.3.12, niet.
```

### flemish-heritage-government-decree-2014 p-9c82bf749c3857115034677b (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De volgende handelingen aan of in beschermde cultuurhistorische landschappen kunnen niet worden aangevat zonder toelating van het agentschap of, zoals vermeld in artikel 6.4.4, § 1, eerste lid, van het Onroerenderfgoeddecreet van 12 juli 2013, van de erkende onroerenderfgoedgemeente:
1° het plaatsen van constructies met een minimale grondoppervlakte van 6 m² en een minimale hoogte van 4 meter, met uitzondering van niet-permanente en verplaatsbare constructies binnen een straal van 30 meter rond een vergund of vergund geacht gebouw;
2° het slopen, verbouwen of heropbouwen van constructies die als erfgoedelement zijn opgenomen of als karakteristiek gebouw zijn aangegeven in beschermingsbesluit;
3° het aanbrengen, vervangen of wijzigen van opschriften, publiciteitsinrichtingen of uithangborden, met uitzondering van verkiezingspubliciteit en met uitzondering van publiciteitsinrichtingen, waarbij wordt bekendgemaakt dat het goed te koop of te huur is, op voorwaarde dat de totale maximale oppervlakte niet meer bedraagt dan 4 m²;
4° het plaatsen of wijzigen van bovengrondse nutsvoorzieningen en leidingen;
5° het plaatsen of wijzigen van afsluitingen, met uitzondering van gladde schrikdraad en prikkeldraad ten behoeve van veekering;
6° het aanleggen, structureel en fundamenteel wijzigen of verwijderen van wegen en paden;
7° het vellen of beschadigen van bomen en struiken of kleine landschapselementen die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan, en elke handeling die een wijziging van de groeiplaats en groeivorm van de bomen en de struiken die opgenomen zijn in het beschermingsbesluit of in een goedgekeurd beheersplan tot gevolg kan hebben;
8° het aanleggen of wijzigen van verharding met een minimale gezamenlijke grondoppervlakte van 30 m² of het uitbreiden van bestaande verhardingen met minimaal 30 m²;
9° het plaatsen of wijzigen van straatmeubilair, met uitzondering van niet-aard- en niet-nagelvaste elementen en verkeersborden vermeld in artikel 65 van het Koninklijk Besluit van 1 december 1975 houdende algemeen reglement op de politie van het wegverkeer en van het gebruik van de openbare weg;
10° het aanleggen van sport- en spelinfrastructuur of parkeerplaatsen;
11° het fundamenteel en structureel wijzigen van de aanleg van tuinen of parken met erfgoedwaarde en begraafplaatsen;
12° het organiseren van grote evenementen, die het normaal gebruik van het beschermd cultuurhistorisch landschap overstijgen;
13° het scheuren van grasland of het omzetten van grasland in akkerland van:
1) historisch permanent grasland: een halfnatuurlijke vegetatie die bestaat uit grasland dat gekenmerkt wordt door het langdurig grondgebruik als graasweide, hooiland of wisselweide met cultuurhistorische waarde of met een soortenrijke vegetatie van kruiden en grassoorten waarbij het milieu meestal wordt gekenmerkt door de aanwezigheid van sloten, greppels, poelen, uitgesproken microreliëf, bronnen of kwelzones;
2) overig grasland in de groengebieden, parkgebieden, buffergebieden, bosgebieden, valleigebieden, brongebieden, agrarische gebieden met ecologisch belang, agrarische gebieden met bijzondere waarde, natuurontwikkelingsgebieden, gebieden voor gemeenschapsvoorzieningen en openbare nutsvoorzieningen met als overdruk overstromingsgebied, wachtbekkens en militaire domeinen, ontginningsgebieden die een van de bestemmingen, vermeld in dit artikel, als nabestemming hebben, op de plannen van aanleg en de ruimtelijke uitvoeringsplannen met toepassing van de VCRO;
3) overig grasland in de beschermde duingebieden, aangewezen met toepassing van het decreet van 14 juli 1993 houdende maatregelen tot bescherming van de kustduinen;
14° het plaatsen of wijzigen van oeverbeschoeiing.
```

### flemish-heritage-decree-2013 p-7e283504d6da9fccb48f70a7 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De Vlaamse Regering kan binnen de perken van de daartoe op de begroting van de Vlaamse Gemeenschap beschikbare kredieten :
1° subsidies toekennen aan erkende onroerenderfgoedgemeenten, erkende intergemeentelijke onroerenderfgoeddiensten, erkende onroerenderfgoeddepots en andere actoren die bijdragen aan het onroerenderfgoedbeleid;
2° beheersovereenkomsten sluiten met de zakelijkrechthouder of de beheerder van een archeologische site, monument, een of meer percelen in een cultuurhistorisch landschap, stads- of dorpsgezicht of erfgoedlandschap en in het kader van de beheersovereenkomst subsidies toekennen;
3° projectsubsidies toekennen.
De Vlaamse Regering bepaalt de nadere regels daarvoor.
```

### flemish-heritage-decree-2013 p-c8a4a3d264a87226098f1907 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 1. Handelingen aan of in beschermde goederen die door de Vlaamse Regering opgelijst zijn of die zijn opgenomen in het beschermingsbesluit waarvoor geen omgevingsvergunning of geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking is vereist overeenkomstig het Bosdecreet van 13 juni 1990 of het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu, kunnen niet worden aangevat:
1° zonder toelating van het agentschap of, in voorkomend geval, van de erkende onroerenderfgoedgemeente waar het beschermde goed ligt, tenzij ze zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd;
2° in geval van handelingen aan of in beschermde stads- of dorpsgezichten, zonder een voorafgaande melding bij het college van burgemeester en schepenen van de gemeente waar het beschermde goed ligt tenzij zij zijn vrijgesteld in een beheersplan dat overeenkomstig artikel 8.1.1 van dit decreet is goedgekeurd.
De Vlaamse Regering bepaalt de nadere regels voor het aanvragen en afleveren van de toelating en melding.
```

### flemish-heritage-decree-2013 p-17d70a887ea9bba5ba202708 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 2. Als voor handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden vereist is, wint de vergunningverlenende overheid in eerste aanleg advies in bij het agentschap overeenkomstig de procedurebepalingen van het decreet van 25 april 2014 betreffende de omgevingsvergunning. Dit advies heeft de gevolgen als omschreven in artikel 4.3.3 en 4.3.4 van de VCRO. Het advies toetst de voorliggende handelingen aan het actief- en passiefbehoudsbeginsel alsook aan de bepalingen van het individuele beschermingsbesluit van het betrokken onroerend erfgoed en in voorkomend geval aan de beheersdoelstellingen die zijn opgenomen in het goedgekeurde beheersplan van het onroerend erfgoed in kwestie.
```

### flemish-heritage-decree-2013 p-42aa173faa968871440d7e45 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
§ 2. Het besluit tot voorlopige wijziging vervalt van rechtswege als:
1° er geen toelating of vergunning voor de ontmanteling, de verplaatsing en de heroprichting van het onroerend goed verleend is binnen de termijn, vermeld in artikel 6.1.9 en eventueel verlengd overeenkomstig paragraaf 1, tweede lid;
2° de verwezenlijking van de toegelaten of vergunde handelingen niet wordt gestart binnen de twee jaar na het verlenen van de toelating of vergunning.
De termijn van twee jaar, vermeld in het eerste lid, 2°, wordt geschorst in de gevallen, vermeld in artikel 101 van het decreet van 25 april 2014 betreffende de omgevingsvergunning.
```

### flemish-heritage-decree-2013 p-22bf7b174dcee510fb97a0a9 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De sloop van een beschermd monument is verboden.
De Vlaamse Regering kan een toelating verlenen voor de gedeeltelijke sloop van een beschermd monument en voor de gehele of gedeeltelijke sloop of voor het optrekken, plaatsen of herbouwen van een gebouw of constructie in een beschermd stads- en dorpsgezicht als dat de erfgoedwaarde ervan niet wezenlijk aantast. De toelating vermeldt de voorwaarden waaronder de sloop en het optrekken, plaatsen of herbouwen van het gebouw of de constructie worden toegelaten.
De Vlaamse Regering kan bij een wijziging van het besluit tot definitieve bescherming wegens een verplaatsing als vermeld in artikel 6.2.1, 2°, na de vaststelling van het besluit tot voorlopige wijziging een toelating verlenen voor de gehele sloop van een beschermd goed. De toelating vermeldt de voorwaarden waaronder de ontmanteling, de verplaatsing en de heroprichting worden toegelaten.
De Vlaamse Regering kan de nadere regels daarvoor bepalen.
```

### flemish-heritage-decree-2013 p-1b566d6c40db3b1ec5fca8f6 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Iedereen die voor eigen rekening of als tussenpersoon een beschermd goed verkoopt, verhuurt voor meer dan negen jaar, inbrengt in een vennootschap, een erfpacht of een opstalrecht vestigt of overdraagt of op andere wijze de eigendomsoverdracht met een vergeldend karakter van het goed bewerkstelligt, vermeldt in de hieraan verbonden publiciteit dat het onroerend goed beschermd is en de rechtsgevolgen die aan de bescherming verbonden zijn.
De Vlaamse Regering kan de nadere regels vaststellen voor de vorm en de modaliteiten van de vermeldingen in de publiciteit en voor de vrijstelling van deze bepalingen voor bepaalde vormen van publiciteit.
```

### flemish-heritage-government-decree-2014 p-5d959453f7cab7b537f9c2e0 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De minister stelt een code van goede praktijk vast voor de uitvoering van en de rapportering over archeologisch vooronderzoek en archeologische opgravingen en voor het gebruik van metaaldetectoren als vermeld in artikel 5.3.1 van het Onroerenderfgoeddecreet van 12 juli 2013.
```

### flemish-heritage-government-decree-2014 p-b0cdeb3df3fe6aa0e2e4f79a (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente neemt een beslissing over de aanvraag binnen een termijn van dertig dagen, die ingaat op de dag na de dag waarop de volledige aanvraag is ingediend.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, wordt de toelating geacht te zijn goedgekeurd.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-f3352869d63c2d2c14d08e2f (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Als een uitdrukkelijke of stilzwijgende toelating wordt verleend, moet de aanvrager:
1 een mededeling die te kennen geeft dat de toelating is verleend gedurende tien dagen op een goed zichtbare plek op de plaats waarop de toelating betrekking heeft, aanplakken;
2° ofwel aan de belanghebbenden vermeld in artikel 2, 4°, per beveiligde zending de mededeling die te kennen geeft dat de toelating is verleend bezorgen.
De aanvrager houdt de stavingsstukken hiervan ter beschikking van de instanties die, in voorkomend geval, het beroep behandelen.
```

### flemish-heritage-government-decree-2014 p-0e5a990d3a474372ddb8b232 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Als voor de handelingen aan of in beschermde goederen een omgevingsvergunning voor stedenbouwkundige handelingen of voor het verkavelen van gronden, een omgevingsvergunning voor de exploitatie van een gedeelde inrichting of activiteit, een vergunning, toelating, machtiging, ontheffing of afwijking overeenkomstig de bepalingen van het Bosdecreet van 13 juni 1990, het decreet van 21 oktober 1997 betreffende het natuurbehoud en het natuurlijk milieu of het decreet van 25 april 2014 betreffende de omgevingsvergunning vereist is, wordt de aanvraag van een toelating ingediend en behandeld volgens de procedure vermeld in artikel 6.4.4, § 2 en § 3, van het Onroerenderfgoeddecreet van 12 juli 2013.
Als voor de handelingen aan of in beschermde goederen geen omgevingsvergunning, geen vergunning, geen toelating, geen machtiging, geen ontheffing of geen afwijking zoals vermeld in het eerste lid vereist is, wordt de aanvraag van een toelating voor handelingen aan of in beschermde monumenten, beschermde cultuurhistorische landschappen of beschermde archeologische sites ingediend en behandeld volgens de procedure vermeld in artikel 6.3.2 tot en met 6.3.11 van dit besluit.
```

### flemish-heritage-government-decree-2014 p-366c27092409ec55fde17112 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
De aanvrager mag alleen gebruik maken van de toelating, als hij niet binnen een termijn van dertig dagen, die ingaat op de dag na de dag van aanplakking of op de dag na de dag waarop de laatste belanghebbende de mededeling, vermeld in artikel 6.3.7, 2°, heeft ontvangen, op de hoogte is gebracht van de instelling van een schorsend administratief beroep, als vermeld in artikel 6.3.14.
```

### flemish-heritage-government-decree-2014 p-82868714a79eab6b3db037b4 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Het beroep wordt op straffe van onontvankelijkheid ingesteld binnen een termijn van dertig dagen, ingaand:
1° de dag na de datum waarop de personen of instanties, vermeld in artikel 6.3.6 en 6.3.7, eerste lid, 2°, het afschrift van de bestreden beslissing of de mededeling ontvangen;
2° de dag na de eerste dag van de aanplakking van de bestreden beslissing overeenkomstig artikel 6.3.7, eerste lid, 1°, in de overige gevallen.
```

### flemish-heritage-government-decree-2014 p-7a567f1665d31aca195f80cb (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Als de toelating in beroep verleend wordt nadat ze in eerste aanleg is geweigerd, plakt de aanvrager gedurende tien dagen een mededeling die te kennen geeft dat de toelating is verleend op een goed zichtbare plek aan op de plaats waarop de toelating betrekking heeft.
```

### klip-gigabit-decree-2026 p-e2c4c38664bfc0d70bee3723 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
In artikel 20 van hetzelfde decreet, gewijzigd bij de decreten van 17 januari 2014 en 10 november 2017, wordt het tweede lid opgeheven.
```

### klip-gigabit-decree-2026 p-cb4820bfce490430577c17b2 (cited by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
In artikel 6.4.4 van het Onroerenderfgoeddecreet van 12 juli 2013, gewijzigd bij de decreten van 25 april 2014, 10 november 2017 en 10 juni 2022, wordt paragraaf 4 opgeheven.
```

### klip-gigabit-decree-2026 p-2ae59d89dfe9c12d33e81543 (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
In artikel 2 van het GIPOD-decreet van 4 april 2014, gewijzigd bij het decreet van 10 november 2017, wordt het tweede lid opgeheven.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-3cf81165dfd58070517cc72a (context by lk-72eadc8c-4ea3-422e-9e27-56a10b168c76)

```text
Artikel 92. ( 01/01/2023 - ... )
Tot 1 januari 2027 zijn op erkende intergemeentelijke onroerenderfgoeddiensten die zijn erkend vóór 1 januari 2026 of een lopende samenwerkingsovereenkomst hebben afgesloten vóór 1 januari 2026, de bepalingen met betrekking tot de erkenning en subsidiëring van intergemeentelijke onroerenderfgoeddiensten van toepassing zoals die golden op het moment van de erkenning of het afsluiten van de samenwerkingsovereenkomst.
```

### flemish-heritage-government-decree-2014 p-ad4bc4e97ba54c7fbfa8d03f (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Het beroep schorst de uitvoering van de bestreden beslissing tot de dag na de datum van de kennisgeving van de beslissing in beroep aan de aanvrager.
```

### flemish-heritage-government-decree-2014 p-56ef9772534674be67adca13 (cited by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
De toelating vervalt als de werken twee jaar na het verlenen van de toelating niet gestart zijn of gedurende meer dan drie opeenvolgende jaren onderbroken worden. De termijn van twee jaar vangt aan op de dag na de datum van de kennisgeving van de beslissing vermeld in artikel 6.3.21.
```

### flemish-heritage-government-decree-2014 p-f9373afb163cae12bef081ee (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Als een erkende onroerenderfgoedgemeente fuseert met een of meer gemeenten, wordt de bestaande erkenning als onroerenderfgoedgemeente automatisch overgedragen naar de nieuw gevormde gemeente.
Als de nieuwe gemeente haar erkenning als onroerenderfgoedgemeente wil behouden, neemt ze overeenkomstig artikel 3.2.2 in de nieuwe meerjarenplanning op hoe ze uitwerking zal geven aan de Vlaamse beleidsprioriteiten voor het onroerenderfgoedbeleid.
Als de nieuwe gemeente haar erkenning als onroerenderfgoedgemeente niet wil behouden, vraagt ze een intrekking overeenkomstig artikel 3.2.13.
```

### flemish-heritage-government-decree-2014 p-35bf5c0cb421b99248dfff61 (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente maakt de beslissing binnen een ordetermijn van tien dagen, die ingaat op de dag na de datum van de beslissing of de dag na het verstrijken van de termijn, vermeld in artikel 6.3.5, eerste lid, als volgt bekend:
1° het agentschap of, in voorkomend geval, het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente brengt de aanvrager schriftelijk of via het daarvoor voorziene digitale platform op de hoogte van de uitdrukkelijke of stilzwijgende beslissing;
2° als het gaat om een beslissing van het agentschap wordt een afschrift van die uitdrukkelijke beslissing of een kennisgeving van de stilzwijgende beslissing gelijktijdig en schriftelijk aan de gemeente bezorgd, en wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1;
3° als het gaat om een beslissing van het college van burgemeester en schepenen van de erkende onroerenderfgoedgemeente wordt die beslissing ingeschreven in de databank van toelatingen en adviezen, vermeld in artikel 6.5.1.
```

### flemish-heritage-government-decree-2014 p-e90ac51bc163a489ac056455 (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Het beroepschrift wordt schriftelijk ingediend bij de minister.
Het beroepschrift bestaat minstens uit een gemotiveerd verzoekschrift en bevat de volgende gegevens:
1° de datum en het referentienummer van de bestreden beslissing;
2° de datum van aanplakking of de datum van ontvangst van het afschrift van de bestreden beslissing of de mededeling zoals vermeld in artikel 6.3.14.
Het beroepschrift wordt gedagtekend en ondertekend door de indiener van het beroep of door zijn raadsman. Als de woonplaatskeuze wordt gedaan bij de raadsman van de indiener van het beroep, wordt dat ook in het beroepschrift aangegeven.
De indiener van het beroep kan bij het beroepschrift de stavingsstukken voegen die hij nodig acht. De stavingsstukken worden door de indiener van het beroep gebundeld en op een inventaris ingeschreven.
```

### flemish-heritage-government-decree-2014 p-804b2ba315f47e59f23c364e (cited by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
De minister beslist over het beroep binnen een termijn van dertig dagen, die ingaat op de dag na de ontvangst van het beroep.
In het geval het advies van de Commissie wordt ingewonnen, wordt de termijn in het eerste lid geschorst gedurende de termijn bepaald in artikel 6.3.19.
In voorkomend geval, wordt de termijn vermeld in het eerste lid geschorst gedurende de termijn bepaald in artikel 6.3.18, tweede lid waarbinnen de beroepsindiener ontbrekende gegevens of documenten moet indienen.
Als geen beslissing is genomen binnen de termijn, vermeld in het eerste lid, herleeft de beslissing die in eerste aanleg genomen is.
De beslissing vermeldt de voorwaarden die van toepassing zijn.
Als de toelating voor een bepaalde duur wordt verleend, vermeldt de beslissing de duur van de toelating en de reden daarvoor.
```

### flemish-heritage-government-decree-2014 p-e49f7b2c659dd07ebfb18f95 (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
De zakelijkrechthouder of gebruiker van een beschermd goed doet onverwijld en schriftelijk melding van elk schadegeval en in voorkomend geval, van de in nood getroffen maatregelen bij de decentrale diensten van het agentschap.
Een melding bestaat minstens uit de volgende elementen:
1° een beschrijving van het schadegeval;
2° in voorkomend geval, een beschrijving van de genomen consolidatie- en beveiligingsmaatregelen waaruit blijkt dat de aangemelde handelingen tijdelijk en omkeerbaar zijn;
3° de aanwijzing van de precieze plaats van het schadegeval.
Het agentschap stelt een modelformulier ter beschikking op zijn website.
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-9518b6b2acb12631b7fbf015 (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Artikel 41. ( 01/01/2023 - ... )
In artikel 6.2.6, 11°, van hetzelfde besluit, worden de woorden "historische tuinen en parken" vervangen door de woorden "tuinen of parken met erfgoedwaarde".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-d0d2a8e6274ed0327fb250c6 (cited by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Artikel 42. ( 01/01/2023 - ... )
In artikel 6.3.6 en artikel 6.3.21 worden de woorden "het register" telkens vervangen door de woorden "de databank".
```

### flemish-heritage-local-policy-amendment-2022-09-02 p-bf64ca383fb0baaa75e5b77d (context by lk-b4be44ff-5fe0-43d1-a914-5244c907a717)

```text
Artikel 43. ( 01/01/2023 - ... )
```

### flemish-heritage-government-decree-2014 p-2cfd0e8b0c92fd3ee7f5a1f6 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Met behoud van de toepassing van de bevoegdheden van de Inspectie van Financiën en het Rekenhof is het agentschap belast met het toezicht op de aanwending door de begunstigde van de subsidie die krachtens dit besluit wordt toegekend.
Gemachtigde personeelsleden van de Vlaamse overheid of van het Rekenhof kunnen een controle ter plaatse uitvoeren.
```

### flemish-heritage-government-decree-2014 p-3c0796130eaae9329b26b044 (cited by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Bij de uitvoering van elke activiteit die aansluit bij het project, moet de steun van de Vlaamse overheid duidelijk worden vermeld. Op elke publicatie die in het kader van het project wordt verspreid, moet ook het logo `Met steun van de Vlaamse overheid' duidelijk en in redelijke verhouding tot de logo's van eventuele andere ondersteunende instanties worden aangebracht.
```

### flemish-heritage-government-decree-2014 p-87004910a82fcf2a1e863270 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Er kan voor cultuurgoederen alleen een erfgoedpremie worden toegekend voor het behoud en het beheer ervan en voor werkzaamheden eraan als ze integrerend deel uitmaken van een beschermd monument en uitdrukkelijk zijn opgenomen in een besluit tot definitieve bescherming of in een goedgekeurd beheersplan.
```

### flemish-heritage-government-decree-2014 p-e72595d9cb3b4855121149cf (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
§6. Een voorschot van 70% van het maximaal toegekende bedrag van de projectsubsidie wordt uitbetaald bij de start van het project.
In functie van de uitbetaling van het saldo, bezorgt de begunstigde binnen de termijn bepaald in het besluit tot toekenning van de subsidie, die ingaat op de dag na de afloop van het project, een inhoudelijk eindrapport aan het agentschap, dat al de volgende gegevens bevat:
1° een beschrijving van het verloop van het project;
2° een weergave van de beoogde en de bereikte resultaten van het project;
3° een beknopte beschrijving van de activiteiten in het kader van het project en de prestaties die zijn geleverd.
Bij het inhoudelijke eindrapport wordt een financieel eindrapport gevoegd, dat al de volgende gegevens bevat:
1° een gedetailleerde financiële eindafrekening waaruit blijkt waarvoor de kosten werden aangewend;
2° een aanvraag tot uitbetaling van het saldo van de projectsubsidie;
3° een staat van de werkelijke inkomsten die betrekking hebben op het project;
4° een afrekening van de bedragen die ontvangen zijn op grond van andere wetgeving of reglementering dan dit besluit.
Het agentschap kan aan de begunstigde schriftelijk of via het daarvoor voorziene digitale platform op elk moment bijkomende verduidelijkingen of bewijsstukken van de gemaakte kosten vragen met betrekking tot het inhoudelijke en financiële eindrapport, vermeld in het tweede en derde lid, en de documenten die daarbij zijn gevoegd. In dat verzoek bepaalt het agentschap de termijn waarin dat moet gebeuren. Als de aanvrager nalaat de gevraagde verduidelijkingen of stukken te verstrekken binnen de termijn vermeld in het verzoek kan de subsidie met betrekking voor de niet-verantwoorde kosten verminderd worden.
De minister kan in het besluit tot toekenning de nadere regels bepalen over de uitbetaling van de subsidie en de berekening van het saldo, en de verplichte vermeldingen en documenten in het inhoudelijke eindverslag en het financiële eindrapport, vermeld in het tweede en derde lid.
```

### flemish-heritage-government-decree-2014 p-6aba67d1b6b25826325e8b74 (cited by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
§7. Teveel uitbetaalde bedragen worden teruggevorderd.
Op de projectsubsidie, vermeld in dit artikel, zijn artikel 10.3.17 en 10.3.18 van overeenkomstige toepassing.
```

### flemish-heritage-government-decree-2014 p-467b84663d4bffd011691638 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
De werken en diensten kunnen ook gefinancierd worden met andere overheidsbijdragen. De gezamenlijke overheidsbijdragen, met inbegrip van eventuele Europese middelen, kunnen evenwel niet meer bedragen dan de totale en aangetoonde kostprijs van de uitgevoerde werken en diensten.
Als andere overheidsbijdragen aangevraagd worden, voegt de premienemer bij het verzoek tot uitbetaling van het saldo van de erfgoedpremie of onderzoekspremie een volledig overzicht van die andere overheidsbijdragen. Als blijkt dat de gezamenlijke overheidsbijdragen 100% overschrijden, wordt de premie verminderd tot de gezamenlijke overheidsbijdrage gelijk is aan 100% van de totale en aangetoonde kostprijs. Het agentschap brengt de aanvrager onverwijld op de hoogte van de beslissing om die voormelde vermindering toe te passen.
Voor hetzelfde werk of dezelfde dienst is een cumulatie tussen de volgende premies, subsidies en fiscale voordelen uitgesloten:
1° een erfgoedpremie volgens de standaardprocedure:
2° een erfgoedpremie via oproep;
3° een onderzoekspremie;
4° een premie voor archeologisch vooronderzoek met ingreep in de bodem;
5° een premie voor buitensporige opgravingskosten;
6° een projectsubsidie als vermeld in artikel 10.3.2;
7° een verlaging van de schenkbelasting, als vermeld in artikel 2.8.4.4.1 Vlaamse Codex Fiscaliteit van 13 december 2013;
8° een verlaging van de verkooprechten, als vermeld in artikel 2.9.4.2.10 Vlaamse Codex Fiscaliteit van 13 december 2013;
9° een erfgoedpremie volgens de bijzondere procedure;
10° een restauratiepremie op basis van het besluit van de Vlaamse Regering van 14 december 2001 houdende vaststelling van het premiestelsel voor restauratiewerkzaamheden aan beschermde monumenten;
11° een premie voor archeologisch onderzoek van menselijke inhumatieresten;
12° een premie in het kader van een meerjarenpremieovereenkomst, als vermeld 11.4.1;
13° een beheerssubsidie, als vermeld in artikel 9 van het besluit van de Vlaamse regering van 2 februari 2024 over Vlaamse erfgoednetwerken
Een beheersvergoeding op basis van een beheersovereenkomst als vermeld in artikel 10.2.1 kan niet gecumuleerd worden met de premies, subsidies en fiscale voordelen, vermeld in het derde lid
```

### flemish-heritage-government-decree-2014 p-f711f36dd8a991feffb13f01 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
De minister kan overeenkomstig de bepalingen van dit besluit en binnen de perken van de daarvoor bestemde kredieten op de begroting van de Vlaamse Gemeenschap een projectsubsidie na een oproep toekennen.
De Belgische staat, federale instellingen, deelstaten en de Vlaamse Overheid, met uitzondering van de onderwijsinstellingen, komen niet aanmerking voor een projectsubsidie.
```

### flemish-heritage-government-decree-2014 p-6494cb0507b74b5a1c9b1320 (cited by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
De minister kan na een projectoproep een projectsubsidie toekennen voor participatieve of sensibiliserende projecten, onderzoeksprojecten of projecten die passen binnen de beleidsdoelstellingen, vermeld in de beleidsnota Onroerend Erfgoed.
Een project heeft het Vlaamse Gewest als toepassingsgebied en heeft betrekking op het beleidsveld Onroerend Erfgoed.
Een subsidieaanvraag wordt ingediend bij het agentschap.
```

### flemish-heritage-government-decree-2014 p-e4739f06d7c97adcce7f7b7f (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
...
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-576f7b8ec00a882e8d499a04 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Art. 29. Aan artikel 9 van hetzelfde besluit wordt een zesde lid toegevoegd, dat luidt als volgt:
"In afwijking van het eerste en tweede lid kan de samenwerkingsovereenkomst voor bijzondere opdrachten als vermeld in artikel 6, tweede lid van het decreet van 23 november 2023 specifieke subsidiepercentages en subsidiabele en niet-subsidiabele kosten bepalen.".
HOOFDSTUK 4. - Slotbepalingen
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-7dd6385670316275e32659bc (cited by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Art. 30. Op projectoproepen voor een projectsubsidie als vermeld in artikel 10.3.6 van het Onroerenderfgoedbesluit van 16 mei 2014, die gelanceerd zijn vóór de datum van inwerkingtreding van dit besluit, zijn de regels die golden voorafgaand aan die datum van toepassing.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-c21912fa6039338795468ed4 (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Art. 31. Ontvankelijke premieaanvragen op basis van het Varenderfgoedbesluit van 27 november 2015, ingediend vóór de datum van inwerkingtreding van dit besluit, worden behandeld conform de regels die golden voorafgaand aan die datum.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-d371d3dc3db90efbb37f2f9c (cited by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Art. 32. Dit besluit treedt in werking op 15 april 2026.
```

### flemish-heritage-subsidy-amendment-2026-04-03 p-5227b720824589aaaee1f0bc (context by lk-c796cf69-0daa-4797-a024-622f8e498c98, lk-c7a67c1c-11fe-4994-ba95-5e2fb90d53da)

```text
Art. 33. De Vlaamse minister, bevoegd voor het onroerend erfgoed, is belast met de uitvoering van dit besluit.
```

### flemish-materials-decree-2011 p-ffcb4c20684b0f80da055998 (context by lk-0599a99c-3242-4017-9e2b-65fce119e045)

```text
§ 3. Het afgiftebewijs vermeldt :
1° datum van afgifte;
2° naam en woonplaats van de producent of de inrichting waarvan de afvalstoffen in ontvangst worden genomen;
3° naam en woonplaats van de natuurlijke persoon of rechtspersoon, vermeld in paragraaf 1, 2° en 3°, aan wie de afvalstoffen worden afgegeven;
4° aard, herkomst, samenstelling en hoeveelheid van de afgegeven afvalstoffen;
5° beoogde wijze van verwerking.
De Vlaamse Regering kan nadere regels vaststellen voor het afgiftebewijs, vermeld in paragraaf 2 en 3.
```

### flemish-materials-decree-2011 p-3afe76ecf447ffae6b41cc0b (cited by lk-0599a99c-3242-4017-9e2b-65fce119e045, lk-71cf823e-481f-4013-96e3-039e73d4be4b)

```text
§ 1. Gevaarlijke afvalstoffen die worden verwijderd, moeten worden geregistreerd en geïdentificeerd.
```

### flemish-materials-decree-2011 p-1b1732a9c5966f94c7547bf9 (cited by lk-0599a99c-3242-4017-9e2b-65fce119e045, lk-71cf823e-481f-4013-96e3-039e73d4be4b)

```text
§ 2. Gevaarlijke afvalstoffen moeten bij de inzameling, het vervoer en de tijdelijke opslag deugdelijk zijn verpakt of opgeslagen en voorzien worden van een etiket, overeenkomstig de geldende internationale en Europese voorschriften. Telkens als gevaarlijke afvalstoffen worden vervoerd, moet er een identificatieformulier bijgevoegd zijn, al dan niet in elektronische vorm, met de toepasselijke gegevens, vermeld in bijlage I B van verordening (EG) nr. 1013/2006 van het Europees Parlement en de Raad van 14 juni 2006 betreffende de overbrenging van afvalstoffen.
De Vlaamse Regering kan nadere regels vaststellen voor de verpakking, opslag en identificatie van gevaarlijke afvalstoffen.
```

### flemish-materials-decree-2011 p-ad1f9981b8ee2565b67030a9 (context by lk-0599a99c-3242-4017-9e2b-65fce119e045, lk-105f0326-83fb-4abe-afab-f2b0afa617f0, lk-71cf823e-481f-4013-96e3-039e73d4be4b)

```text
§ 1. In dit decreet wordt verstaan onder :
1° afvalstof : elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen. Worden niet als afvalstoffen beschouwd :
a) gasvormige effluenten die in de atmosfeer worden uitgestoten, en koolstofdioxide dat wordt afgevangen en getransporteerd met het oog op geologische opslag, en dat geologisch is opgeslagen overeenkomstig het decreet van 8 mei 2009 betreffende de diepe ondergrond, dan wel op grond van artikel 37, tweede lid, van het decreet van 8 mei 2009 betreffende de diepe ondergrond buiten het toepassingsgebied van dit laatstgenoemde decreet valt;
b) dierlijke mest als vermeld in het decreet van 22 december 2006 houdende de bescherming van water tegen de verontreiniging door nitraten uit agrarische bronnen;
c) afvalwater dat voldoet aan de geldende lozingsvoorwaarden zoals opgenomen in, hetzij de omgevingsvergunning van de producent van het afvalwater, hetzij in de van toepassing zijnde algemene of sectorale voorwaarden inzake lozing van dat afvalwater in oppervlaktewater, zoals vermeld in het besluit van de Vlaamse regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, en dat nuttig wordt gebruikt in een productieproces;
d) huishoudelijk en bedrijfsafvalwater dat overeenkomstig de bepalingen van het decreet van 24 januari 1984 inzake het grondwaterbeheer en van het decreet van 25 april 2014 betreffende de omgevingsvergunning indirect wordt geloosd in het grondwater;
e) onuitgegraven bodem, met inbegrip van duurzaam met de bodem verbonden gebouwen;
f) radioactieve afvalstoffen, voor zover ze niet als vrijgegeven afvalstoffen worden beschouwd als vermeld in het samenwerkingsakkoord tussen de federale Staat en de Gewesten van 17 oktober 2002 met betrekking tot het beheer van vrijgegeven afvalstoffen;
g) stoffen die bestemd zijn voor gebruik als voedermiddelen als vermeld in artikel 3, lid 2, g), van verordening (EG) nr. 767/2009 van het Europees Parlement en de Raad van 13 juli 2009 betreffende het in de handel brengen en het gebruik van diervoeders, tot wijziging van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad en tot intrekking van Richtlijn 79/373/EEG van de Raad, Richtlijn 80/511/EEG van de Commissie, Richtlijnen 82/471/EEG, 83/228/EEG, 93/74/EEG, 93/113/EG en 96/25/EG van de Raad en Beschikking 2004/217/EG van de Commissie, en die geen dierlijke bijproducten bevatten of daaruit bestaan;
h) het gebruik van teruggewonnen water waarvoor een toelating voor gebruik werd afgeleverd of waarvoor een melding met aktename gebeurde overeenkomstig het besluit van de Vlaamse regering van 14 juli 2023 houdende reglementering inzake de kwaliteit en de productie, de levering en het gebruik van teruggewonnen water;
i) ongezuiverd afvalwater, uitgezonderd afvalwater van afvalverwerkende activiteiten, dat met het oog op de zuivering en lozing ervan, vervoerd wordt tussen twee bedrijven die behoren tot dezelfde vennootschapsgroep;
j) het al dan niet verontreinigde water dat wordt geloosd in een oppervlaktewater of in de openbare waterzuiveringsstructuur. In deze context wordt de in-situbehandeling, met inbegrip van de ontwatering van het ter plaatse geproduceerde slib, die bedoeld is om dat water in overeenstemming te brengen met de milieuvoorwaarden die gelden voor de lozing, niet als een afvalstoffenverwerking aanzien;
k) bemalingswater zoals gedefinieerd in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne dat terug in de ondergrond gebracht of nuttig gebruikt wordt overeenkomstig de bepalingen van titel II van VLAREM;
2° afvalstoffenhandelaar : iedere onderneming die als verantwoordelijke optreedt bij het aankopen en vervolgens verkopen van afval, met inbegrip van handelaars die de afvalstoffen niet fysiek in hun bezit hebben;
3° afvalstoffenmakelaar : iedere onderneming die ten behoeve van anderen de verwijdering of de nuttige toepassing van afvalstoffen organiseert, met inbegrip van makelaars die de afvalstoffen niet fysiek in hun bezit hebben;
4° afvalstoffenproducent : elke natuurlijke persoon of rechtspersoon wiens activiteiten afvalstoffen voortbrengen, zijnde de eerste afvalproducent, of eenieder die voorbehandelingen, vermengingen of andere bewerkingen verricht die leiden tot een wijziging in de aard of de samenstelling van die afvalstoffen;
5° afvalstoffenverwerking : nuttige toepassing of verwijdering, met inbegrip van voorbereidende handelingen die aan nuttige toepassing of verwijdering voorafgaan;
5° /1 asbesthoudende materialen:
a) materialen die op basis van voorkennis en een beoordeling met het blote oog of op basis van een geldige monstername en analyse asbest bevatten;
b) asbestverdachte materialen tenzij de afwezigheid van asbest met zekerheid kan worden aangetoond op basis van een geldige monstername en analyse;
```

### flemish-materials-decree-2011 p-38fbca2c18b9de426f196c14 (cited by lk-0599a99c-3242-4017-9e2b-65fce119e045, lk-105f0326-83fb-4abe-afab-f2b0afa617f0, lk-71cf823e-481f-4013-96e3-039e73d4be4b)

```text
5° /2 asbestverdachte materialen: materialen die op basis van voorkennis en een beoordeling met het blote oog mogelijk asbest bevatten;
6° bedrijfsafvalstoffen : afvalstoffen die ontstaan ten gevolge van een industriële, ambachtelijke of wetenschappelijke activiteit, en de afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
7° beheren van afvalstoffen : het inzamelen, het tussentijds opslaan en overslaan, het vervoeren, het nuttig toepassen, met inbegrip van sortering, en het verwijderen van afvalstoffen, met inbegrip van het houden van toezicht op die handelingen en het uitvoeren van de nazorg voor de stortplaatsen na sluiting, en met inbegrip van activiteiten van afvalstoffenhandelaars of -makelaars;
8° beste beschikbare technieken: beste beschikbare technieken als vermeld bij of krachtens titel V van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid en het decreet van 25 april 2014 betreffende de omgevingsvergunning;
9° bijzondere afvalstoffen : huishoudelijke, gevaarlijke, bedrijfsafvalstoffen of andere afvalstoffen die wegens hun aard, samenstelling, herkomst of verwerking een bijzondere regeling behoeven. De Vlaamse Regering kan bepalen welke afvalstoffen als bijzondere afvalstoffen worden beschouwd;
9° /1 bioafval: biologisch afbreekbaar tuin-en plantsoenafval, levensmiddelen-en keukenafval van huishoudens, kantoren, restaurants en andere voedingsdiensten, groothandels, kantines, cateringfaciliteiten en winkels, en vergelijkbare afvalstoffen van de levensmiddelenindustrie;
10° de OVAM : de Openbare Vlaamse Afvalstoffenmaatschappij, vermeld in artikel 10.3.1, § 1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid;
11° gemengd stedelijk afval : huishoudelijk afval, alsmede bedrijfs-, industrieel en institutioneel afval dat qua aard en samenstelling te vergelijken is met huishoudelijk afval, behoudens de in bijlage van beschikking 2000/532/EG onder 20 01 genoemde fracties die afzonderlijk aan de bron worden ingezameld, en de onder 20 02 van die bijlage genoemde andere afvalstoffen;
12° gescheiden inzameling : de inzameling waarbij een afvalstroom gescheiden wordt naar soort en aard van het afval om een specifieke behandeling te vergemakkelijken;
13° gevaarlijke afvalstoffen : afvalstoffen die een bijzonder gevaar voor de gezondheid van de mens of voor het milieu opleveren of kunnen opleveren of die in speciale inrichtingen verwerkt moeten worden. De Vlaamse Regering bepaalt welke afvalstoffen als gevaarlijke afvalstoffen worden beschouwd overeenkomstig de geldende Europese voorschriften;
14° grondstofverklaring : een verklaring afgeleverd door de Vlaamse overheid waarin wordt gesteld dat een bepaald materiaal niet of niet meer als een afvalstof moet worden beschouwd, eventueel gekoppeld aan een aantal randvoorwaarden;
15° hergebruik : elke handeling waarbij voorwerpen of componenten van voorwerpen die geen afvalstoffen zijn, opnieuw worden gebruikt voor hetzelfde doel als dat waarvoor zij waren bedoeld;
16° houder van afvalstoffen : de afvalstoffenproducent of de natuurlijke persoon of rechtspersoon die de afvalstoffen in zijn bezit heeft;
17° huishoudelijke afvalstoffen : afvalstoffen die ontstaan door de normale werking van een particuliere huishouding en afvalstoffen die daarmee gelijkgesteld worden bij een besluit van de Vlaamse Regering;
18° inzameling : het verzamelen van afvalstoffen, inclusief de voorlopige sortering en de voorlopige opslag van afvalstoffen, om deze daarna te vervoeren naar een afvalverwerkingsinstallatie;
19° levenscyclusdenken : een benadering waarbij wordt gekeken naar de effecten die optreden tijdens de hele levenscyclus van een materiaal;
19° /1 levensmiddelenafval: alle levensmiddelen als vermeld in artikel 2 van verordening (EG) nr. 178/2002 van het Europees Parlement en de Raad van 28 januari 2002 tot vaststelling van de algemene beginselen en voorschriften van de levensmiddelenwetgeving, tot oprichting van een Europese Autoriteit voor voedselveiligheid en tot vaststelling van procedures voor voedselveiligheidsaangelegenheden, die afvalstoffen zijn geworden;
20° lokale besturen : provincies, provinciebedrijven, gemeenten, gemeentebedrijven en intergemeentelijke samenwerkingsverbanden;
21° materiaal : elke stof die wordt of is ontgonnen, gewonnen, geteeld, verwerkt, geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw verwerkt, of elk voorwerp dat wordt geproduceerd, verdeeld, in gebruik genomen, afgedankt of opnieuw gebruikt, inclusief de daaruit ontstane afvalstoffen;
22° materiaalkringloop : het geheel van opeenvolgende handelingen in een levenscyclus of stofstroom, gaande van de ontginning of winning en teelt, over de verwerking, de productie, de distributie, de opslag of overslag, het transport, het gebruik en hergebruik, de afdanking, de verwijdering en het eventueel opnieuw inzetten waarbij een of meer materialen, bedoeld of onbedoeld, worden doorgegeven van de ene fase in de levenscyclus naar een andere;
```

### flemish-materials-decree-2011 p-32df2c1b2328b7b230b4999b (cited by lk-0599a99c-3242-4017-9e2b-65fce119e045, lk-105f0326-83fb-4abe-afab-f2b0afa617f0, lk-71cf823e-481f-4013-96e3-039e73d4be4b)

```text
22° /1 niet-gevaarlijke afvalstof: een afvalstof die geen gevaarlijke afvalstof is;
23° nuttige toepassing : elke handeling met als voornaamste resultaat dat afvalstoffen een nuttig doel dienen door hetzij in de betrokken installatie, hetzij in de ruimere economie andere materialen te vervangen die anders voor een specifieke functie zouden zijn gebruikt, of waardoor de afvalstof voor die functie wordt klaargemaakt, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
24° preventie : maatregelen die worden genomen voordat een stof of voorwerp afvalstof is geworden, ter vermindering van :
a) de hoeveelheid afvalstoffen, inclusief via het hergebruik van voorwerpen of de verlenging van de levensduur van voorwerpen;
b) de negatieve gevolgen van de geproduceerde afvalstoffen voor het milieu en de menselijke gezondheid;
c) het gehalte aan schadelijke stoffen in materialen;
25° recyclage : elke nuttige toepassing waardoor afvalstoffen opnieuw worden bewerkt tot producten of stoffen, voor het oorspronkelijke doel of voor een ander doel. Dat omvat het opnieuw bewerken van organisch afval, maar het omvat niet energieterugwinning, noch het opnieuw bewerken tot materialen die bestemd zijn om te worden gebruikt als brandstof of als opvulmateriaal;
25° /1 regeling voor uitgebreide producentenverantwoordelijkheid: een reeks maatregelen die de Vlaamse Regering conform artikel 21 vaststelt om ervoor te zorgen dat producenten van producten de financiële of financiële en organisatorische verantwoordelijkheid dragen voor het beheer van de afvalfase in de levenscyclus van een product;
25° /2 stedelijk afval: gemengd afval en gescheiden ingezameld afval van huishoudens, met inbegrip van papier en karton, glas, metaal, plastic, bioafval, hout, textiel, verpakkingen, afgedankte elektrische en elektronische apparatuur, afgedankte batterijen en accu's, grofvuil, met inbegrip van matrassen en meubels, en gemengd afval en gescheiden ingezameld afval uit andere bronnen dan de voormelde bronnen als de aard en samenstelling van dat afval vergelijkbaar zijn met de aard en samenstelling van afval van huishoudens. Stedelijk afval omvat geen afval van productie, landbouw, bosbouw, visserij, septische tanks en het riolerings- en zuiveringsstelsel, met inbegrip van zuiveringsslib, afgedankte voertuigen of bouw- en sloopafval;
26° verwijdering : iedere handeling die geen nuttige toepassing is, zelfs indien de handeling er in tweede instantie toe leidt dat stoffen of energie worden teruggewonnen, alsook de handelingen die als dusdanig worden bepaald door de Vlaamse Regering;
27° voorbereiding voor hergebruik : elke nuttige toepassing die bestaat uit het controleren, schoonmaken of repareren, waarbij voorwerpen of componenten van voorwerpen die afvalstoffen zijn geworden, worden klaargemaakt zodat ze kunnen worden hergebruikt zonder dat verdere voorbehandeling nodig is.
De definitie, vermeld in het eerste lid, 25° /2, doet geen afbreuk aan de toewijzing van verantwoordelijkheden voor afvalbeheer aan publieke of private actoren.
```

### flemish-materials-decree-2011 p-3a06740228cef90a730b76c8 (context by lk-0599a99c-3242-4017-9e2b-65fce119e045)

```text
§ 2. Voor de toepassing van afdeling 6 van hoofdstuk 3 wordt verstaan onder:
1° asbest: de vezelachtige silicaten actinoliet, amosiet, anthofylliet, chrysotiel, crocidoliet en tremoliet;
1° /1 asbestveilig: een toestand waarin bij normaal gebruik van de constructie geen blootstellingsrisico's kunnen ontstaan voor mens en milieu doordat:
a) men zich heeft ontdaan van:
1) alle eenvoudig bereikbare hechtgebonden asbesthoudende materialen met niet-laag risico;
2) alle eenvoudig bereikbare niet-hechtgebonden asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister met een laag risico;
3) alle dak- en gevelbekledingen, dakgoten, rookgaskanalen en hemelwaterafvoerkanalen bestaande uit asbestcement als ze zich aan de buitenzijde bevinden;
4) alle eenvoudig bereikbare asbesthoudende materialen die een afvalstof zijn, met uitzondering van uitgegraven of onuitgegraven steenslag, bodemen puinlagen;
5) alle eenvoudig bereikbare asbesthoudende materialen, met uitzondering van asbesthoudende wandpleister, die werden ingesloten of bedekt als risicobeheersmaatregel als vermeld in artikel 33/1, § 2;
b) de resterende asbesthoudende materialen veilig worden beheerd;
1°/3 asbestinventarisattest: attest afgeleverd door de OVAM voor een toegankelijke constructie met risicobouwjaar na het uitvoeren van de asbestinventaris, vermeld in artikel 33/10;
1°/4 asbestinventarisattest gemene delen: afzonderlijk asbestinventarisattest voor de gemene delen bij mede-eigendom van een toegankelijke constructie met risicobouwjaar;
1°/5 asbestinventarisattest gemeenschappelijk gebruikte delen: afzonderlijk asbestinventarisattest bij splitsing van het attest van een toegankelijke constructie met risicobouwjaar die toebehoort aan één eigenaar voor de delen, die gemeenschappelijk gebruikt worden door verschillende gebruikers in de constructie;
2° constructie met risicobouwjaar: de constructie met inbegrip van al wat onroerend is geworden door bestemming of incorporatie, met bouwjaar 2000 of ouder, met uitsluiting van de openbare ondergrondse infrastructuur die bestemd is voor de transit, het transport, de transmissie of de distributie van vaste, vloeibare of gasvormige stoffen, energie of informatie. Een constructie is een gebouw, een bouwwerk, een vaste inrichting, een verharding met uitzondering van steenslag, al dan niet bestaande uit duurzame materialen, in de grond ingebouwd, aan de grond bevestigd of op de grond steunend omwille van de stabiliteit, en bestemd om ter plaatse te blijven staan of liggen, ook al kan het goed uit elkaar genomen worden, verplaatst worden, of is het goed volledig ondergronds;
3° eenvoudig bereikbare asbesthoudende materialen: de asbesthoudende materialen die waar te nemen en weg te nemen zijn zonder de bouwkundige integriteit van een constructie of erfgoedkenmerken van een beschermd onroerend erfgoed aan te tasten binnen de normale beheers- en onderhoudscycli of een vergelijkbare stilstand bij industriële installaties. Asbesthoudende materialen die bedekt zijn door een ander materiaal, met uitzondering van een laag verf, coating, behang, kunststof of textiel, zijn niet eenvoudig bereikbaar, tenzij het bedekkend materiaal kan worden weggenomen zonder het bedekkende materiaal te beschadigen;
4° eigenaar: de volle of blote eigenaar. Wanneer het eigendomsrecht in onverdeeldheid is, wordt elk van de onverdeelde houders van dat recht hoofdelijk en ondeelbaar beschouwd als eigenaar;
4° /1 gebouweenheid: een in functioneel opzicht zelfstandige eenheid binnen een gebouw;
5° hechtgebonden asbesthoudende materialen: asbesthoudende materialen waarin de asbestvezels in oorsprong sterk gebonden zijn door een bindmiddel dat hoofdzakelijk bestaat uit cement, bitumen, mastiek, kunststof of lijm;
5° /1 laag risico: als op basis van de aard, de staat en het voorkomen van de asbesthoudende materialen het weinig waarschijnlijk is dat asbestvezels kunnen vrijkomen;
6° niet-hechtgebonden asbesthoudende materialen: alle asbesthoudende materialen die niet hechtgebonden zijn;
```

### flemish-materials-decree-2011 p-3302813bbd68667fa051c72e (context by lk-105f0326-83fb-4abe-afab-f2b0afa617f0)

```text
§ 1. Het is verboden afvalstoffen achter te laten of te beheren in strijd met de voorschriften van dit decreet of de uitvoeringsbesluiten ervan.
```

### flemish-materials-decree-2011 p-1c585c82f5ca5c676ca1f54c (cited by lk-105f0326-83fb-4abe-afab-f2b0afa617f0)

```text
§ 2. Het is verboden materialen te gebruiken of te verbruiken in strijd met de voorschriften van dit decreet of de uitvoeringsbesluiten ervan.
```

### flemish-materials-decree-2011 p-fdb7bda90f0afd18a1d9ff4b (context by lk-105f0326-83fb-4abe-afab-f2b0afa617f0)

```text
§ 3. De natuurlijke persoon of rechtspersoon die afvalstoffen beheert, is verplicht alle maatregelen te nemen die redelijkerwijs kunnen worden genomen om gevaar voor de gezondheid van de mens of voor het milieu, meer bepaald risico voor water, lucht, bodem, fauna en flora, geluids- of geurhinder, schade aan natuur- en landschapsschoon te voorkomen of zoveel mogelijk te beperken.
De Vlaamse Regering kan die maatregelen nader omschrijven.
```

### flemish-materials-decree-2011 p-2cff61cd6d5fdbc6020fae75 (context by lk-105f0326-83fb-4abe-afab-f2b0afa617f0)

```text
Dit decreet regelt een gewestaangelegenheid.
```

### flemish-materials-decree-2011 p-82543601aa65f752face80d2 (cited by lk-105f0326-83fb-4abe-afab-f2b0afa617f0)

```text
De Vlaamse Regering kan met het oog op het bereiken van de doelstellingen, vermeld in artikel 4, materialen aanduiden en voorwaarden bepalen voor het gebruik of verbruik ervan.
De Vlaamse Regering kan overeenkomstig de doelstellingen, vermeld in artikel 4, voor bepaalde materialen nadere regels vaststellen ter waarborging van hun traceerbaarheid, hun verwerking overeenkomstig artikel 9, § 1, en hun rechtmatig gebruik.
```

### flemish-materials-decree-2011 p-02b9d4082f778e414e0f21c1 (context by lk-105f0326-83fb-4abe-afab-f2b0afa617f0)

```text
§ 1. De maatregelen, vermeld in artikel 4, § 3, moeten de opties stimuleren die over het geheel genomen het beste resultaat opleveren voor milieu en gezondheid. Dat kan betekenen dat bij het vaststellen van maatregelen voor bepaalde materialen moet worden afgeweken van de hiërarchie, vermeld in artikel 4, § 3, als dat op grond van het levenscyclusdenken gerechtvaardigd is.
```

### flemish-materials-decree-2011 p-79677c135239e8690c883fb3 (context by lk-71cf823e-481f-4013-96e3-039e73d4be4b)

```text
§ 3. De natuurlijke personen of rechtspersonen die aan afvalstoffenverwerking doen, mogen gevaarlijke afvalstoffen niet mengen met andere categorieën gevaarlijke afvalstoffen, noch met andere afvalstoffen, stoffen of materialen. Onder mengen wordt ook het verdunnen van gevaarlijke stoffen verstaan.
Van de verbodsbepaling, vermeld in het eerste lid, kan worden afgeweken, indien de Vlaamse Regering andere maatregelen voorziet om ervoor te zorgen dat gevaarlijke afvalstoffen niet worden gemengd met andere categorieën gevaarlijke afvalstoffen, noch met andere afvalstoffen, stoffen of materialen.
```

