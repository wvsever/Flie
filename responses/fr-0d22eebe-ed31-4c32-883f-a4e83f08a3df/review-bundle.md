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
  "seconds": 14.3,
  "detail": "run by the remote factory executor at 4df862de4c3eb383058526999d55a375ffe99871"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.2,
  "detail": "run by the remote factory executor at 4df862de4c3eb383058526999d55a375ffe99871"
 }
]
```

## lk-19c39814-32b2-4903-ae32-1ca1c165b900

- inputSha256: `f266d369e4713b2b22846f2e043dd8f2133c2fa8a9fa4ff1598433215b27ec1e`
- dependencyDigests: `{}`
- passages: eu-reach-regulation-1907-2006/p-c939ee6f4edc8b3a02b1ec53 (cited), eu-reach-regulation-1907-2006/p-a25f947f21e858f15809e8e1 (cited), eu-reach-regulation-1907-2006/p-9c882505038fc60521b4c28c (cited), eu-reach-regulation-1907-2006/p-d3577b4ca0b9a45932bc6a66 (cited), eu-reach-regulation-1907-2006/p-cba08d1badd0503cace5f551 (context), eu-reach-regulation-1907-2006/p-512d94607573df79108bb092 (context), eu-reach-regulation-1907-2006/p-ed4bf9216d9c5365b9f37521 (cited), eu-reach-regulation-1907-2006/p-8703571373963c5e50a73403 (cited), eu-reach-regulation-1907-2006/p-6f06b49443e3e56821b12955 (context), eu-reach-regulation-1907-2006/p-2e4a24c202e00d56f870bdd5 (cited), eu-reach-regulation-1907-2006/p-676667944185de7107e5e85a (context), eu-reach-regulation-1907-2006/p-847365c0b6b7cf4bcbbe2c88 (context), eu-reach-regulation-1907-2006/p-6ad8524fd6d2f9c172137e73 (context), eu-reach-regulation-1907-2006/p-2c07e7517fbd8b506c025bb2 (context), eu-reach-regulation-1907-2006/p-a3c7d6537782822f2fabb8b0 (cited), eu-reach-regulation-1907-2006/p-e5d0a9e4b11877d83c9fb178 (context), eu-reach-regulation-1907-2006/p-a07f77b8a62028b95d18ec41 (context), eu-reach-regulation-1907-2006/p-a7ea385996f766e3e8ff88ef (cited), eu-reach-regulation-1907-2006/p-21c708815638de2519f21b00 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-19c39814-32b2-4903-ae32-1ca1c165b900","kind":"obligation","title":"REACH Annex II point 7.2: the supplier's safety data sheet gives, where appropriate, advice on specific storage requirements, consistent with the physical and chemical properties in section 9 of the sheet","jurisdiction":"EU","regulatoryIds":["REG-ebc416c7-5bc0-4d26-bd8d-a5cd3e2c12e8"],"evidence":[{"id":"e1","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a25f947f21e858f15809e8e1","quote":"7.2. Voorwaarden voor een veilige opslag, met inbegrip van incompatibele producten"},{"id":"e2","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a25f947f21e858f15809e8e1","quote":"Het verstrekte advies moet in overeenstemming zijn met de in rubriek 9 van het veiligheidsinformatieblad beschreven fysische en chemische eigenschappen. Verstrek in voorkomend geval advies over specifieke eisen voor de opslag, zoals:"},{"id":"e3","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a25f947f21e858f15809e8e1","quote":"Maatregelen voor het risicobeheer in verband met:\ni)\nexplosieve atmosferen;\nii)\ncorrosieve omstandigheden;\niii)\nontvlammingsgevaar;\niv)\nincompatibele stoffen of mengsels;\nv)\nomstandigheden waarin verdamping optreedt, en\nvi)\nmogelijke ontstekingsbronnen (waaronder elektrische apparatuur);"},{"id":"e4","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9c882505038fc60521b4c28c","quote":"Maatregelen voor het beheersen van de gevolgen van:\ni)\nweersomstandigheden;\nii)\nomgevingsdruk;\niii)\ntemperatuur;\niv)\nzonlicht;\nv)\nvochtgehalte, en\nvi)\ntrillingen;"},{"id":"e5","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-9c882505038fc60521b4c28c","quote":"Hoe de stof of het mengsel intact te houden door gebruik te maken van:\ni)\nstabilisatoren, en\nii)\nantioxidanten;"},{"id":"e6","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-d3577b4ca0b9a45932bc6a66","quote":"Ander advies zoals:\ni)\nventilatievereisten;\nii)\nspecifieke ontwerpen voor opslagruimten of -vaten (inclusief tussenschotten en ventilatie);\niii)\nindien relevant, maximale hoeveelheid die in bepaalde omstandigheden mag worden opgeslagen, en\niv)\ncompatibele verpakkingen."},{"id":"e7","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-ed4bf9216d9c5365b9f37521","quote":"0.1.1. Deze bijlage bevat de voorschriften die de leverancier moet naleven bij de samenstelling van een veiligheidsinformatieblad dat overeenkomstig artikel 31 voor een stof of een mengsel wordt verstrekt."},{"id":"e8","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-2e4a24c202e00d56f870bdd5","quote":"fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;"},{"id":"e9","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-8703571373963c5e50a73403","quote":"De informatie die overeenkomstig deze bijlage vereist is moet, indien van toepassing en beschikbaar, op het veiligheidsinformatieblad worden opgenomen in de desbetreffende punten die in deel B worden gespecificeerd. Het veiligheidsinformatieblad mag geen blanco punten bevatten."},{"id":"e10","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c939ee6f4edc8b3a02b1ec53","quote":"De informatie in deze rubriek van het veiligheidsinformatieblad moet betrekking hebben op de bescherming van de gezondheid, de veiligheid en het milieu. De werkgever moet aan de hand daarvan geschikte werkmethoden en organisatiemaatregelen overeenkomstig artikel 5 van Richtlijn 98/24/EG en artikel 5 van Richtlijn 2004/37/EG kunnen opstellen."},{"id":"e11","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-c939ee6f4edc8b3a02b1ec53","quote":"Indien een chemischeveiligheidsrapport vereist is, moet de informatie in deze rubriek van het veiligheidsinformatieblad overeenstemmen met de informatie die in het chemischeveiligheidsrapport voor het geïdentificeerde gebruik is gegeven en met de blootstellingsscenario’s met de beschrijving van de risicobeheersing van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad."},{"id":"e12","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a3c7d6537782822f2fabb8b0","quote":"Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt."},{"id":"e13","sourceId":"eu-reach-regulation-1907-2006","passageId":"p-a7ea385996f766e3e8ff88ef","quote":"Het bepaalde in titel IV is niet van toepassing op de volgende voor de eindgebruiker bestemde ►M3 mengsels ◄ in afgewerkte vorm:"}],"actor":{"text":"The supplier that compiles the safety data sheet provided under Article 31. Supplier (Article 3(32)): the manufacturer, importer, downstream user or distributor that places a substance, on its own or in a mixture, or a mixture on the market.","evidenceIds":["e7","e8"]},"action":{"text":"Must give in point 7.2 of the sheet, where appropriate, advice on specific storage requirements, and must make the advice consistent with the physical and chemical properties described in section 9. The text gives these examples: (a) managing risks from explosive atmospheres, corrosive conditions, flammability hazards, incompatible substances or mixtures, evaporative conditions and potential ignition sources, including electrical equipment; (b) controlling the effects of weather conditions, ambient pressure, temperature, sunlight, humidity and vibration; (c) keeping the substance or mixture intact by using stabilisers and antioxidants; (d) other advice, such as ventilation requirements, specific designs for storage rooms or vessels (including partitions and ventilation), quantity limits under storage conditions if relevant, and packaging compatibilities.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"A safety data sheet for a substance or mixture is provided under Article 31.","evidenceIds":["e7"]},{"text":"Advice on specific storage requirements is given where appropriate (\"in voorkomend geval\"). In general the information required by Annex II is included where it applies and is available; the sheet may not contain blank points.","evidenceIds":["e2","e9"]},{"text":"The information in section 7 concerns the protection of health, safety and the environment and must enable the employer to set suitable working procedures and organisational measures under Article 5 of Directive 98/24/EC and Article 5 of Directive 2004/37/EC.","evidenceIds":["e10"]},{"text":"If a chemical safety report is required, the information in section 7 is consistent with the information for the identified uses in that report and with the exposure scenarios annexed to the sheet.","evidenceIds":["e11"]}],"exceptions":[{"text":"No safety data sheet need be provided for hazardous substances or mixtures offered or sold to the general public with enough information for users to take the necessary protective measures, unless a downstream user or distributor asks for it (Article 31(4)).","evidenceIds":["e12"]},{"text":"Title IV, which contains Article 31, does not apply to the finished mixtures for the final user that are listed in Article 2(6).","evidenceIds":["e13"]}],"limitations":["The duty in this record is the supplier's. A company that stores a product on site reads the advice; point 7.2 itself puts no storage duty on that company. What the employer must do with the advice follows from other rules, which are not restated here. Directives 98/24/EC and 2004/37/EC were not read for this record.","The examples do not set any distance, temperature, quantity or storage category. The advice for a given product is only in its own safety data sheet. \"In voorkomend geval\" (where appropriate) is not defined.","Points 7.1 (handling) and 7.3 (specific end uses) are separate; lk-7b7da24e-a0aa-4ca2-8b09-871bf1873caf records point 7.1.1. Under point 7.3 the information of points 7.1 and 7.2 is provided for products designed for specific end uses if no exposure scenario is attached. When a sheet must be provided is recorded separately, among others in lk-a6b0f73e-d5a8-4efb-9480-5b271b139872 (Article 31(1)(a)). The list in Article 2(6) and the other exclusions of Article 2 are not restated.","Actual locator: Annex II, not the mechanical Art. 135 index label. Read in the archived Dutch consolidation of 22 June 2026, which is not the authentic text and marks this version of Annex II as replaced by Regulation (EU) 2020/878. That regulation was not read, so the date from which this wording applies is not stated here (UNKNOWN).","Research proposition, not validated; no executable compliance rule. Empty arrays do not establish absence of other conditions or exceptions."]}
```

## lk-365466c1-95d4-4fc3-b767-308cda1cfd43

- inputSha256: `fe256c058817358a1855f4a6ebf81d4ba436b3035e070428d2e675ae20d959e1`
- dependencyDigests: `{"lk-4314e1fc-2020-46c9-9843-733b425552a1": "b7d636f72e0a553a0181c296aaaf52d47928b98911ebd61e7e7c119b262ab3da"}`
- passages: eu-ai-act-regulation-2024-1689/p-9b59b5ae4aa3e7fd1008be8b (context), eu-ai-act-regulation-2024-1689/p-3b2bebd45945da8dae562102 (cited), eu-ai-act-regulation-2024-1689/p-bb8583163ef2acc583676323 (context), eu-ai-act-regulation-2024-1689/p-c5514d32db427c235288039b (cited), eu-ai-act-regulation-2024-1689/p-c6cc145a980745bb25482c9a (cited), eu-ai-act-regulation-2024-1689/p-83059fe26d5bf1956c357bfb (context), eu-ai-act-regulation-2024-1689/p-8660edbeede467a5e77d6976 (context), eu-ai-act-regulation-2024-1689/p-f13b26f15106802ae28a0e06 (cited), eu-ai-act-regulation-2024-1689/p-da6d3126aefcda871d6a0d93 (context), eu-ai-act-regulation-2024-1689/p-05c4f8219beb25e4e766c489 (context), eu-ai-act-regulation-2024-1689/p-719d45e30cefe37736a8ab6f (cited), eu-ai-act-regulation-2024-1689/p-258688cd1d4c680f9b26d004 (context), eu-ai-act-regulation-2024-1689/p-c974e5fde47e9bc3520e1887 (context), eu-ai-act-regulation-2024-1689/p-a531c8f2edf4c8d07fe9dfdb (cited), eu-ai-act-regulation-2024-1689/p-832a64cb73d3a07d36f3c601 (context), eu-ai-act-regulation-2024-1689/p-7e5599173ccdfa0a72c39cdf (cited), eu-ai-act-regulation-2024-1689/p-d74437c90f0ce84590a81d82 (context), eu-ai-act-regulation-2024-1689/p-4e428ce07092f67101cb9e4e (context), eu-ai-act-regulation-2024-1689/p-6abc0547ec41fe9c00919b55 (cited), eu-ai-act-regulation-2024-1689/p-222f08e18c23360bf25d3be9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-365466c1-95d4-4fc3-b767-308cda1cfd43","kind":"obligation","title":"AI Act Article 79(2): when a market surveillance authority evaluates an AI system because it has sufficient reason to consider that the system presents a risk to health, safety or fundamental rights, the relevant deployers cooperate as necessary with that authority and with the national fundamental-rights authorities of Article 77(1)","jurisdiction":"EU","regulatoryIds":["REG-e969177c-6815-4727-8dd5-6e1d6b6f2274"],"evidence":[{"id":"e1","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3b2bebd45945da8dae562102","quote":"De relevante gebruiksverantwoordelijken werken voor zover noodzakelijk samen met de markttoezichtautoriteit en met de andere in artikel 77, lid 1, bedoelde nationale overheidsinstanties of -organen."},{"id":"e2","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3b2bebd45945da8dae562102","quote":"Indien de markttoezichtautoriteit van een lidstaat voldoende reden heeft om van mening te zijn dat een AI-systeem een risico vormt, zoals bedoeld in lid 1 van dit artikel, verricht zij een evaluatie van het betrokken AI-systeem ten aanzien van de overeenstemming ervan met alle eisen en verplichtingen van deze verordening."},{"id":"e3","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3b2bebd45945da8dae562102","quote":"Onder AI-systemen die een risico inhouden, worden verstaan „producten die een risico vormen”, zoals gedefinieerd in artikel 3, punt 19, van Verordening (EU) 2019/1020, voor zover die een risico vormen voor de gezondheid, de veiligheid of de grondrechten van personen."},{"id":"e4","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-3b2bebd45945da8dae562102","quote":"Indien er risico’s voor de grondrechten worden vastgesteld, stelt de markttoezichtautoriteit tevens de in artikel 77, lid 1, bedoelde relevante nationale overheidsinstanties of -organen in kennis en verleent zij hun haar volledige medewerking."},{"id":"e5","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c6cc145a980745bb25482c9a","quote":"„gebruiksverantwoordelijke”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem onder eigen verantwoordelijkheid gebruikt, tenzij het AI-systeem wordt gebruikt in het kader van een persoonlijke niet-beroepsactiviteit;"},{"id":"e6","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-f13b26f15106802ae28a0e06","quote":"Nationale overheidsinstanties of -organen die de nakoming van verplichtingen krachtens het Unierecht ter bescherming van de grondrechten, waaronder het recht op non-discriminatie, controleren of handhaven"},{"id":"e7","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-719d45e30cefe37736a8ab6f","quote":"De in de artikelen 79 tot en met 83 van deze verordening bedoelde procedures zijn niet van toepassing op AI-systemen die verband houden met producten waarop in de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, indien de betrokken rechtshandelingen reeds voorzien in procedures die een gelijkwaardig niveau van bescherming waarborgen en hetzelfde doel hebben. In dergelijke gevallen zijn in plaats daarvan de betrokken sectorale procedures van toepassing."},{"id":"e8","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing."},{"id":"e9","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Deze verordening is niet van toepassing op AI-systemen wanneer en in zover die uitsluitend in de handel worden gebracht, in gebruik worden gesteld of, al dan niet gewijzigd, worden gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert."},{"id":"e10","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-a531c8f2edf4c8d07fe9dfdb","quote":"Deze verordening is niet van toepassing op AI-systemen of AI-modellen, met inbegrip van hun output, die specifiek zijn ontwikkeld en in gebruik gesteld met wetenschappelijk onderzoek en wetenschappelijke ontwikkeling als enig doel."},{"id":"e11","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-c5514d32db427c235288039b","quote":"Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt."},{"id":"e12","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-7e5599173ccdfa0a72c39cdf","quote":"is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan."},{"id":"e13","sourceId":"eu-ai-act-regulation-2024-1689","passageId":"p-6abc0547ec41fe9c00919b55","quote":"Zij is van toepassing met ingang van 2 augustus 2026."}],"actor":{"text":"The relevant deployers of the AI system concerned. Deployer: a person or body that uses an AI system under its own responsibility, other than in a personal non-professional activity.","evidenceIds":["e1","e5"]},"action":{"text":"Cooperate, as far as necessary, with the market surveillance authority and with the national public authorities or bodies referred to in Article 77(1), which supervise or enforce Union-law obligations protecting fundamental rights.","evidenceIds":["e1","e6"]},"conditions":[{"text":"The market surveillance authority of a Member State has sufficient reason to consider that an AI system presents a risk within the meaning of Article 79(1), and evaluates whether the system complies with the Regulation.","evidenceIds":["e2"]},{"text":"Presenting a risk (Article 79(1)): a \"product presenting a risk\" as defined in Article 3, point 19, of Regulation (EU) 2019/1020, in so far as it presents a risk to the health, safety or fundamental rights of persons. The text does not require the system to be high-risk.","evidenceIds":["e3"]},{"text":"Where risks to fundamental rights are identified, the market surveillance authority also informs the authorities of Article 77(1) and cooperates fully with them.","evidenceIds":["e4"]}],"exceptions":[{"text":"Article 74(4): the procedures of Articles 79 to 83 do not apply to AI systems related to products under the Union harmonisation legislation in Annex I, section A, where that legislation already provides procedures with an equivalent level of protection and the same objective; the sectoral procedures apply instead.","evidenceIds":["e7"]},{"text":"Article 2(2): Article 79 is not among the provisions that apply to high-risk systems under Article 6(1) related to products under Annex I, section B.","evidenceIds":["e8"]},{"text":"The Regulation does not apply to AI systems used exclusively for military, defence or national security purposes, or to systems developed and put into service solely for scientific research and development (Article 2(3) and (6)).","evidenceIds":["e9","e10"]},{"text":"Article 2(12): the Regulation does not apply to AI systems released under free and open-source licences, unless they are placed on the market or put into service as high-risk systems or as systems under Article 5 or Article 50.","evidenceIds":["e11"]},{"text":"Article 111(2): for high-risk systems placed on the market or put into service before the application date of Chapter III, other than the systems of Article 111(1), the Regulation applies to operators only if the design of the system changes significantly from that date.","evidenceIds":["e12"]}],"timing":[{"text":"The Regulation applies from 2 August 2026; Article 79 is not among the exceptions with another date listed in Article 113.","evidenceIds":["e13"]}],"limitations":["UNKNOWN: whether other language versions also name only deployers here. The Dutch text says \"gebruiksverantwoordelijken\" in this sentence and \"operator\" elsewhere in Article 79. No other language version is archived and none was compared; if another version names all operators, the duty is wider than stated here.","The text does not define \"relevant\" or \"as necessary\", gives no period and no form, and does not list what must be handed over. The sentence follows directly after the one on risks to fundamental rights; it is not worded as limited to such cases. Corrective measures ordered under the second subparagraph are a separate rule.","lk-f9809a29-ef81-4a05-8d3b-9e86532a8643 (Article 26(12)) is a different duty: it concerns high-risk systems only, measures taken by the competent authorities, and all measures under the Regulation. Neither record is an exception to the other or depends on it, so no relationship is recorded.","Not read or not archived: Regulation (EU) 2019/1020, including its definition of a product presenting a risk, and the Belgian designation of the authorities. Article 75(1) gives the AI Office exclusive competence for certain systems, for deployers only if they are also the provider or part of the same undertaking; how Article 79(2) works in those cases is not determined. Penalties (Article 99) and the other exclusions of Article 2 are not restated. No AI system or deployer role is attributed to Flie or to any company.","Read in the archived Dutch consolidated text of 27 July 2026, which is not the authentic text. The Official Journal texts of Regulation (EU) 2024/1689, its corrigenda and the amending Regulation (EU) 2026/1744 are not archived. Research proposition, not validated; no executable rule. Empty arrays do not establish absence of other conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-08-02","evidenceIds":["e13"],"note":"General application date of Article 113; systems covered by Article 111(2) are treated separately."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; changes after 27 July 2026 not checked."},"verifiedOn":"2026-12-24"},"relationships":[{"type":"DEPENDS_ON","target":"lk-4314e1fc-2020-46c9-9843-733b425552a1","evidenceIds":["e5"],"note":"That record states who is a deployer."}]}
```

## lk-690a723d-dc8a-470b-8e7a-986243575fa6

- inputSha256: `2c0e54daad4261e647d4b8e53b8cfb64afb0caf83a680e5652e9c96850d2ec09`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "6f43649151e8e8371ed6531f8ebfc24f7baa0bd164eba9442197608864f3d27f"}`
- passages: dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (cited), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-690a723d-dc8a-470b-8e7a-986243575fa6","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 4.2 (not Brussels since 27 October 2022): in vehicles registered in Belgium, the place of the main switch controls is clearly marked with the bilingual inscription HOOFDSCHAKELAAR-INTERRUPTEUR or a clear pictogram","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-56c93f79c554b915537ef928","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"3° \" voertuig \" : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."}],"actor":{"text":"Worded in the passive. No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e2","e4","e13"]},"action":{"text":"The place of the controls of the main switch (hoofdschakelaar) must be clearly indicated, either with the bilingual inscription HOOFDSCHAKELAAR-INTERRUPTEUR or with a clear pictogram.","evidenceIds":["e2","e4"]},"conditions":[{"text":"The transport is carried out with vehicles registered in Belgium.","evidenceIds":["e1","e3"]},{"text":"Vehicle (Art. 1, 3°): a motor vehicle for road use with at least four wheels and a design maximum speed above 25 km/h, and any trailer. Vehicles that run on rails, mobile machinery and agricultural and forestry tractors are excepted, provided that they do not drive faster than 40 km/h when carrying dangerous goods.","evidenceIds":["e5"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e6"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e9"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e7"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, allow clearly defined, temporary transports on Belgian territory under conditions other than those of the decree (Art. 12).","evidenceIds":["e8"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e10","e11"]}],"timing":[{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e12"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at point 4.2; the archive shows no separate Walloon version of the annex. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","Point 4.2 does not say which vehicles must have a main switch, or define the term. The ADR is not archived and was not read, so this is UNKNOWN; the record does not say that every vehicle carrying dangerous goods needs one.","The text sets no size, colour or model for the inscription or the pictogram. The archived text prints a stray apostrophe after INTERRUPTEUR. Vehicles registered outside Belgium are not covered by point 4.","Art. 27 allows, for domestic transport, certain older vehicles that do not conform to the ADR; the text does not say how point 4 applies to them. Point 4.1 (fire extinguishers) has its own record, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e6"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}]}
```

## lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b

- inputSha256: `97ded2edfb068ae8b114d1a51f3803c8429ccb26519d19406073e4b9679708e7`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "6f43649151e8e8371ed6531f8ebfc24f7baa0bd164eba9442197608864f3d27f"}`
- passages: dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (context), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (cited), dangerous-goods-royal-decree-2009/p-d35b50fc5a1a962ec0f0db1d (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (context), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (cited), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-2a7737000c85e1d7ef2c28f7 (context), dangerous-goods-royal-decree-2009/p-79996dc48743b4ef480cbd57 (cited), dangerous-goods-royal-decree-2009/p-e124f3e87a65da328fe6b514 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 4.1 (not Brussels since 27 October 2022): in vehicles registered in Belgium, the fire extinguishers prescribed by section 8.1.4 of the ADR also carry the BENOR V mark or a recognised equivalent, those with the BENOR V mark expire five years after manufacture, and those of 8.1.4.1 a) are in the cab within the driver's reach","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7dadd6773e21a31e2d23a387","quote":"3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-56c93f79c554b915537ef928","quote":"De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :"},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR."},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden."},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-79996dc48743b4ef480cbd57","quote":"3° \" voertuig \" : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;"},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e14","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e15","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e16","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"},{"id":"e17","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."}],"actor":{"text":"Worded in terms of the equipment. No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e1","e2","e17"]},"action":{"text":"The fire extinguishers prescribed by section 8.1.4 of the ADR must, in addition, carry the BENOR V conformity mark or a conformity mark recognised by another EU Member State or by an EFTA country that is party to the EEA Agreement and the ADR. The extinguishers referred to in section 8.1.4.1 a) of the ADR must be in the cab within the driver's reach.","evidenceIds":["e2","e4","e6","e8"]},"conditions":[{"text":"The transport is carried out with vehicles registered in Belgium.","evidenceIds":["e1","e5"]},{"text":"The extinguisher is one that section 8.1.4 of the ADR prescribes; the cab rule concerns only those of section 8.1.4.1 a).","evidenceIds":["e2","e4","e6","e8"]},{"text":"Vehicle (Art. 1, 3°): a motor vehicle for road use with at least four wheels and a design maximum speed above 25 km/h, and any trailer. Vehicles that run on rails, mobile machinery and agricultural and forestry tractors are excepted, provided that they do not drive faster than 40 km/h when carrying dangerous goods.","evidenceIds":["e9"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e10"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e13"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e11"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, allow clearly defined, temporary transports on Belgian territory under conditions other than those of the decree (Art. 12).","evidenceIds":["e12"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e14","e15"]}],"timing":[{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e16"]},{"text":"Extinguishers with the BENOR V mark have a final validity date of the date of manufacture plus five years.","evidenceIds":["e3","e7"]}],"quantities":[{"text":"Five years from the date of manufacture, for extinguishers with the BENOR V mark.","evidenceIds":["e3","e7"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at point 4.1; the archive shows no separate Walloon version of the annex. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","The ADR is not archived and was not read: which vehicles need extinguishers, how many and of which capacity, which exemptions exist for small quantities, and which extinguishers section 8.1.4.1 a) means are UNKNOWN here. This record does not say that every vehicle carrying dangerous goods needs an extinguisher.","The five-year limit is stated only for extinguishers with the BENOR V mark; the text gives no limit for those with another recognised mark. Inspection and sealing rules, if any, in the ADR are not restated. Vehicles registered outside Belgium are not covered by point 4.","Art. 27 allows, for domestic transport, certain older vehicles that do not conform to the ADR; the text does not say how point 4 applies to them. Point 4.2 (main switch) has its own record, lk-690a723d-dc8a-470b-8e7a-986243575fa6.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e10"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}]}
```

## lk-cc722313-f944-407b-8266-ab8a498ca193

- inputSha256: `abcd0327fb48420f2a39be17512a3095515da00367b51b62c1c7d7fe3442eaa2`
- dependencyDigests: `{"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9": "6f43649151e8e8371ed6531f8ebfc24f7baa0bd164eba9442197608864f3d27f"}`
- passages: dangerous-goods-royal-decree-2009/p-db445167a0cff795209c0b32 (cited), dangerous-goods-royal-decree-2009/p-50a4bdcabe1390aa0f0b03c6 (cited), dangerous-goods-royal-decree-2009/p-7dadd6773e21a31e2d23a387 (context), dangerous-goods-royal-decree-2009/p-ed7372eb9233426bcacd95f6 (context), dangerous-goods-royal-decree-2009/p-c7d65d335fca8db241320c1c (cited), dangerous-goods-royal-decree-2009/p-56c93f79c554b915537ef928 (context), dangerous-goods-royal-decree-2009/p-62249fd95038a2de4e0714e8 (context), dangerous-goods-royal-decree-2009/p-a1dbf4944843b308df60975e (context), dangerous-goods-royal-decree-2009/p-496b504088b9721cfc25943c (cited), dangerous-goods-royal-decree-2009/p-8cb819e0ac95dc04f85b4f63 (context), dangerous-goods-royal-decree-2009/p-aa7aa9fcd7e0706ae4dfb2ab (context), dangerous-goods-royal-decree-2009/p-7fcaf31f04180a26cedb3ea0 (cited), dangerous-goods-royal-decree-2009/p-9cc158736a084b65009435fe (context), dangerous-goods-royal-decree-2009/p-e7b68433930361105849a232 (cited), dangerous-goods-royal-decree-2009/p-3e564a067acfabc3a7d7e47a (context), dangerous-goods-royal-decree-2009/p-8bfbead62ae3427342db6738 (context), dangerous-goods-royal-decree-2009/p-8bd8bf993a47b99be8c73b6c (cited), dangerous-goods-royal-decree-2009/p-3252b7eadadc47d00f15566c (context), dangerous-goods-royal-decree-2009/p-901b7b3a0766f08a91da8e36 (context), dangerous-goods-royal-decree-2009/p-826fa182177189b5be79d432 (cited), dangerous-goods-royal-decree-2009/p-d631ed0d495f6858076b7ea0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc722313-f944-407b-8266-ab8a498ca193","kind":"obligation","title":"Royal decree of 28 June 2009 on dangerous goods, annex point 3.3.2 (not Brussels since 27 October 2022): every tank or battery vehicle carries on its rear the operator's name or identifying letters and the telephone number to call in an accident, in characters at least 7 cm high and 1 cm wide; for tanks whose approval certificate is drawn up in Belgium","jurisdiction":"BE","regulatoryIds":["REG-dc47db23-f224-4393-98da-28d731891051"],"evidence":[{"id":"e1","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-50a4bdcabe1390aa0f0b03c6","quote":"3.3.2. Op de achterkant van elk tank- of batterijvoertuig (wagen, oplegger of aanhangwagen) moeten volgende gegevens aangebracht worden : de naam of de kenletters van de ondernemer en het telefoonnummer van de ondernemer of van het kantoor der firma, die bij ongeval moet verwittigd worden."},{"id":"e2","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-50a4bdcabe1390aa0f0b03c6","quote":"De letters en cijfers van deze aanduidingen moeten ten minste 7 cm hoog en 1 cm breed zijn."},{"id":"e3","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-c7d65d335fca8db241320c1c","quote":"3.3.2. Op de achterkant van elk tank- of batterijvoertuig (wagen, oplegger of aanhangwagen) moeten volgende gegevens aangebracht worden : de naam of de kenletters van de ondernemer en het telefoonnummer van de ondernemer of van het kantoor der firma, die bij ongeval moet verwittigd worden."},{"id":"e4","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-c7d65d335fca8db241320c1c","quote":"De letters en cijfers van deze aanduidingen moeten ten minste 7 cm hoog en 1 cm breed zijn."},{"id":"e5","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-db445167a0cff795209c0b32","quote":"De kenmerken en opschriften op de tanks waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten."},{"id":"e6","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-c7d65d335fca8db241320c1c","quote":"De kenmerken en opschriften op de tanks waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten."},{"id":"e7","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-50a4bdcabe1390aa0f0b03c6","quote":"3.4.1. De bepalingen van de punten 3.1.2, 3.2 en 3.3 van onderhavige bijlage gelden ook voor kunststoftanks."},{"id":"e8","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer."},{"id":"e9","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-496b504088b9721cfc25943c","quote":"De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :\n- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;\n- dat volledig binnen een afgesloten gebied plaatsvindt."},{"id":"e10","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-7fcaf31f04180a26cedb3ea0","quote":"De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn."},{"id":"e11","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-e7b68433930361105849a232","quote":"Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1\n----------\n(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>"},{"id":"e12","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"(NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009"},{"id":"e13","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017)"},{"id":"e14","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-8bd8bf993a47b99be8c73b6c","quote":"Inwerkingtreding : 10 juli 2009"},{"id":"e15","sourceId":"dangerous-goods-royal-decree-2009","passageId":"p-826fa182177189b5be79d432","quote":"Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit."}],"actor":{"text":"Worded in the passive; the information shown is that of the operator (ondernemer). No addressee is named. Art. 16 separately forbids the consignor, the forwarding agent, the transport commission agent, the carrier and the driver to load or carry dangerous goods, or have them loaded or carried, if the transport does not comply with the ADR and this decree.","evidenceIds":["e1","e3","e15"]},"action":{"text":"The following must be shown on the rear of every tank or battery vehicle (lorry, semi-trailer or trailer): the name or the identifying letters of the operator, and the telephone number of the operator or of the firm's office that must be notified in an accident.","evidenceIds":["e1","e3"]},"conditions":[{"text":"The introduction of point 3.3 covers the marks and inscriptions on tanks whose approval certificate is drawn up in Belgium.","evidenceIds":["e5","e6"]},{"text":"The provisions of point 3.3 also apply to plastic tanks (point 3.4.1).","evidenceIds":["e7"]},{"text":"Transport of dangerous goods within the scope of the decree: national or international, including loading, unloading, transfer from or to another transport mode and the necessary stops.","evidenceIds":["e8"]}],"exceptions":[{"text":"Brussels-Capital Region: the archive shows the annex as repealed for this Region from 27 October 2022 (Brussels government decree of 22 September 2022, Art. 30).","evidenceIds":["e11"]},{"text":"The decree does not apply to transport by vehicles or wagons owned by, or under the responsibility of, the armed forces, or to transport entirely within an enclosed area (Art. 2).","evidenceIds":["e9"]},{"text":"The minister's delegate may, by way of exception and if safety is not endangered, allow clearly defined, temporary transports on Belgian territory under conditions other than those of the decree (Art. 12).","evidenceIds":["e10"]},{"text":"Rail: the archived title note says the provisions on transport by rail were repealed with effect from 7 December 2017. The archived decree can since then concern road transport only.","evidenceIds":["e12","e13"]}],"timing":[{"text":"The decree entered into force on 10 July 2009.","evidenceIds":["e14"]}],"quantities":[{"text":"The letters and figures are at least 7 cm high and 1 cm wide.","evidenceIds":["e2","e4"]}],"limitations":["Read in the archived Dutch Justel consolidation of the royal decree of 28 June 2009 (source dangerous-goods-royal-decree-2009, text updated to 27 November 2025). The base version and the separate Flemish Region version of the annex have the same wording at this point; the archive shows no separate Walloon version of the annex. In the Flemish version the 2023 amendment changed only the introduction of point 3.4 on plastic tanks. The French text and the authentic Gazette text were not compared.","UNKNOWN: which text now applies in each Region. The annex is shown as repealed for the Brussels-Capital Region from 27 October 2022; the rules that replaced it there are not archived and were not read. Whether later rules outside this archive have replaced it in the Flemish or Walloon Region is not known. No current nationwide duty is inferred.","The condition on the approval certificate comes from the introduction of point 3.3, while point 3.3.2 says \"every\" tank or battery vehicle. It is read here as limited by that introduction; the text does not say this expressly. It is not limited to vehicles registered in Belgium.","The text does not define \"ondernemer\" (operator) or \"tankvoertuig\" (tank vehicle), and does not say who must fix the information, in which language or colour, or whether the number must be answered at all times. Battery vehicle and the tank types refer to section 1.2.1 of the ADR (Art. 1, 10°), which is not archived and was not read. Whether an ordinary lorry with a separate small fuel tank is covered was not determined.","The identification plate of point 3.3.1 and the ADR's own marking and placarding rules are separate and not restated.","Research proposition, not validated; no executable compliance rule. Not an instruction for transporting goods. Empty arrays do not establish absence of other conditions or exceptions."],"relationships":[{"type":"DEPENDS_ON","target":"lk-cb7d125b-2a29-4ca3-86cd-208a1ad050b9","evidenceIds":["e8"],"note":"That record states the scope of the decree and the restricted meaning of \"dangerous goods\" (Art. 1, 9°, and Art. 2)."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### eu-reach-regulation-1907-2006 p-c939ee6f4edc8b3a02b1ec53 (cited by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
6.4. Verwijzing naar andere rubrieken
Verwijs zo nodig naar de rubrieken 8 en 13.
7. RUBRIEK 7: Hantering en opslag
Deze rubriek van het veiligheidsinformatieblad moet advies bevatten over veilige hanteringspraktijken. De nadruk moet worden gelegd op voorzorgsmaatregelen die passend zijn voor het geïdentificeerde gebruik waarnaar in punt 1.2 wordt verwezen en voor de unieke eigenschappen van de stof of het mengsel.
De informatie in deze rubriek van het veiligheidsinformatieblad moet betrekking hebben op de bescherming van de gezondheid, de veiligheid en het milieu. De werkgever moet aan de hand daarvan geschikte werkmethoden en organisatiemaatregelen overeenkomstig artikel 5 van Richtlijn 98/24/EG en artikel 5 van Richtlijn 2004/37/EG kunnen opstellen.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in deze rubriek van het veiligheidsinformatieblad overeenstemmen met de informatie die in het chemischeveiligheidsrapport voor het geïdentificeerde gebruik is gegeven en met de blootstellingsscenario’s met de beschrijving van de risicobeheersing van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
Niet alleen deze rubriek, maar ook rubriek 8 kan relevante informatie bevatten.
7.1. Voorzorgsmaatregelen voor het veilig hanteren van de stof of het mengsel
7.1.1. Doe specifieke aanbevelingen:
a)
voor het veilig hanteren van de stof of het mengsel, zoals insluiting en maatregelen ter voorkoming van brand en van aerosol- en stofvorming;
b)
om het hanteren van incompatibele stoffen of mengsels te voorkomen;
c)
om de aandacht te vestigen op activiteiten en omstandigheden die nieuwe risico’s opleveren door een wijziging van de eigenschappen van de stof of het mengsel, en op passende tegenmaatregelen, en
d)
om het vrijkomen van de stof of het mengsel in het milieu te beperken en bijvoorbeeld te voorkomen dat het product wordt geloosd of in afvoerkanalen terechtkomt.
7.1.2. Verstrek ook advies inzake algemene beroepsmatige hygiëne:
a)
niet eten, drinken of roken op plaatsen waar wordt gewerkt;
```

### eu-reach-regulation-1907-2006 p-a25f947f21e858f15809e8e1 (cited by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
b)
na gebruik handen wassen, en
c)
verontreinigde kleding en beschermende uitrusting uittrekken alvorens ruimten te betreden waar wordt gegeten.
7.2. Voorwaarden voor een veilige opslag, met inbegrip van incompatibele producten
Het verstrekte advies moet in overeenstemming zijn met de in rubriek 9 van het veiligheidsinformatieblad beschreven fysische en chemische eigenschappen. Verstrek in voorkomend geval advies over specifieke eisen voor de opslag, zoals:
a)
Maatregelen voor het risicobeheer in verband met:
i)
explosieve atmosferen;
ii)
corrosieve omstandigheden;
iii)
ontvlammingsgevaar;
iv)
incompatibele stoffen of mengsels;
v)
omstandigheden waarin verdamping optreedt, en
vi)
mogelijke ontstekingsbronnen (waaronder elektrische apparatuur);
```

### eu-reach-regulation-1907-2006 p-9c882505038fc60521b4c28c (cited by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
b)
Maatregelen voor het beheersen van de gevolgen van:
i)
weersomstandigheden;
ii)
omgevingsdruk;
iii)
temperatuur;
iv)
zonlicht;
v)
vochtgehalte, en
vi)
trillingen;
c)
Hoe de stof of het mengsel intact te houden door gebruik te maken van:
i)
stabilisatoren, en
ii)
antioxidanten;
```

### eu-reach-regulation-1907-2006 p-d3577b4ca0b9a45932bc6a66 (cited by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
d)
Ander advies zoals:
i)
ventilatievereisten;
ii)
specifieke ontwerpen voor opslagruimten of -vaten (inclusief tussenschotten en ventilatie);
iii)
indien relevant, maximale hoeveelheid die in bepaalde omstandigheden mag worden opgeslagen, en
iv)
compatibele verpakkingen.
7.3. Specifiek eindgebruik
Voor stoffen en mengsels die voor specifiek eindgebruik zijn ontworpen, moeten gedetailleerde en praktische aanbevelingen worden geformuleerd voor het in punt 1.2 bedoelde geïdentificeerde gebruik. Indien een blootstellingsscenario is bijgevoegd, kan daarnaar worden verwezen; zo niet moet de informatie overeenkomstig de punten 7.1 en 7.2 worden verstrekt. Indien een actor in de toeleveringsketen voor het mengsel een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat het veiligheidsinformatieblad en de blootstellingsscenario’s overeenkomen met het chemischeveiligheidsrapport voor het mengsel in plaats van met de chemischeveiligheidsrapporten voor elke stof in het mengsel. Wanneer er specifieke richtsnoeren voor de industrie of de sector bestaan, kan daarnaar in detail worden verwezen (met vermelding van de bron en de datum van afgifte van de richtsnoeren).
8. RUBRIEK 8: Maatregelen ter beheersing van blootstelling/persoonlijke bescherming
In deze rubriek van het veiligheidsinformatieblad moeten de toepasselijke grenswaarden voor beroepsmatige blootstelling en de nodige risicobeheersingsmaatregelen worden beschreven.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in deze rubriek van het veiligheidsinformatieblad overeenstemmen met de informatie die in het chemischeveiligheidsrapport voor het geïdentificeerde gebruik is gegeven en met de blootstellingsscenario’s met de beschrijving van de risicobeheersing van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
8.1. Controleparameters
8.1.1. Indien beschikbaar moeten voor de stof of voor elk van de stoffen in het mengsel de volgende nationale grenswaarden, alsook de rechtsgrondslag van elk van die grenswaarden, worden vermeld die momenteel van toepassing zijn in de lidstaat waar het veiligheidsinformatieblad wordt verstrekt. Bij de vermelding van de grenswaarden voor beroepsmatige blootstelling moet de in rubriek 3 gespecificeerde chemische identiteit worden gebruikt.
8.1.1.1. de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie voor beroepsmatige blootstelling overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU van de Commissie ( 37 );
8.1.1.2. de nationale grenswaarden voor beroepsmatige blootstelling die overeenstemmen met de grenswaarden van de Unie overeenkomstig Richtlijn 2004/37/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;
8.1.1.3. alle andere nationale grenswaarden voor beroepsmatige blootstelling;
```

### eu-reach-regulation-1907-2006 p-cba08d1badd0503cace5f551 (context by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
8.1.1.4. de nationale biologische grenswaarden die overeenstemmen met de biologische grenswaarden van de Unie overeenkomstig Richtlijn 98/24/EG, met inbegrip van aantekeningen als bedoeld in artikel 2, lid 3, van Besluit 2014/113/EU;
8.1.1.5. alle andere nationale biologische grenswaarden.
8.1.2. Verstrek minstens voor de meest relevante stoffen informatie over de huidige aanbevolen monitoringprocedures.
8.1.3. Indien bij het beoogde gebruik van de stof of het mengsel luchtvervuilende stoffen worden gevormd, moeten daarvoor toepasselijke grenswaarden voor beroepsmatige blootstelling en/of biologische grenswaarden worden vermeld.
8.1.4. Indien een chemischeveiligheidsrapport vereist is, of een DNEL overeenkomstig punt 1.4 van bijlage I dan wel een PNEC overeenkomstig punt 3.3 van bijlage I beschikbaar is, moeten de relevante DNEL’s en PNEC’s voor de stof worden gegeven voor de blootstellingsscenario’s van het chemischeveiligheidsrapport die in de bijlage bij het veiligheidsinformatieblad zijn beschreven.
8.1.5. Indien de stoffen of mengsels voor beheersingsdoeleinden in groepen worden ingedeeld (“control banding”) om beslissingen te nemen over risicobeheersmaatregelen in verband met specifiek gebruik, moeten voldoende details worden verstrekt om een doeltreffend risicobeheer mogelijk te maken. De context en de beperkingen van de specifieke aanbeveling om de stoffen of mengsels voor beheersingsdoeleinden in groepen in te delen, moeten worden toegelicht.
8.2. Maatregelen ter beheersing van blootstelling
De informatie waarnaar in dit punt wordt gevraagd, moet worden verstrekt tenzij een blootstellingsscenario met die informatie bij het veiligheidsinformatieblad is gevoegd.
Wanneer de leverancier heeft afgezien van een test krachtens rubriek 3 van bijlage XI, moet hij de specifieke gebruiksomstandigheden vermelden die verantwoorden waarom van de test werd afgezien.
Wanneer een stof is geregistreerd als een (locatiegebonden of vervoerd) geïsoleerd tussenproduct, moet de leverancier verklaren dat dit veiligheidsinformatieblad in overeenstemming is met de specifieke voorwaarden die de registratie overeenkomstig artikel 17 of 18 rechtvaardigen.
8.2.1. Passende technische maatregelen
De beschrijving van passende maatregelen ter beheersing van blootstelling moet verband houden met het geïdentificeerde gebruik van de stof of het mengsel bedoeld in punt 1.2. Deze informatie moet volstaan om het de werkgever mogelijk te maken in voorkomend geval een beoordeling uit te voeren van het risico voor de veiligheid van de gezondheid van de werknemers ingevolge de aanwezigheid van de stof of het mengsel overeenkomstig de artikelen 4 tot en met 6 van Richtlijn 98/24/EG en de artikelen 3 tot en met 5 van Richtlijn 2004/37/EG.
Deze informatie moet een aanvulling vormen op de reeds in rubriek 7 verstrekte gegevens.
8.2.2. Individuele beschermingsmaatregelen, zoals persoonlijke beschermingsmiddelen
8.2.2.1. De informatie over het gebruik van persoonlijke beschermingsmiddelen moet in overeenstemming zijn met goede beroepsmatige hygiënepraktijken en samengaan met andere beheersingsmaatregelen, zoals technische maatregelen, ventilatie en isolatie. In voorkomend geval moet worden verwezen naar rubriek 5 voor specifiek advies inzake persoonlijke beschermingsmiddelen tegen vuur/chemische stoffen.
8.2.2.2. Rekening houdend met Verordening (EU) 2016/425 van het Europees Parlement en de Raad ( 38 ) en verwijzend naar de desbetreffende CEN-normen, moeten gedetailleerde specificaties worden verstrekt over welk beschermingsmiddel doeltreffende en geschikte bescherming biedt, zoals:
a)
Bescherming van de ogen/het gezicht
Het vereiste soort bescherming van de ogen/het gezicht moet worden vastgesteld op grond van het gevaar dat de stof of het mengsel inhoudt en van het risico van contact, zoals veiligheidsbrillen, veiligheidsstofbrillen, gezichtsschermen.
b)
```

### eu-reach-regulation-1907-2006 p-512d94607573df79108bb092 (context by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
9.1. Titel van blootstellingsscenario 1
9.1.1. Blootstellingsscenario
9.1.2. Beoordeling van de blootstelling
9.2. Titel van blootstellingsscenario 2
9.2.1. Blootstellingsscenario
9.2.2. Beoordeling van de blootstelling
enz.
10. KARAKTERISERING VAN DE RISICO'S
10.1. Titel van blootstellingsscenario 1
10.1.1. Gezondheid van de mens
10.1.1.1. Werknemers
10.1.1.2. Consumenten
10.1.1.3. Indirecte blootstelling van de mens via het milieu
10.1.2. Milieu
10.1.2.1. Aquatisch compartiment (inclusief sediment)
10.1.2.2. Terrestrisch compartiment
10.1.2.3. Luchtcompartiment
10.1.2.4. Microbiologische activiteit in rioolwaterzuiveringsinstallaties
10.2. Titel van blootstellingsscenario 2
10.2.1. Gezondheid van de mens
```

### eu-reach-regulation-1907-2006 p-ed4bf9216d9c5365b9f37521 (cited by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
10.2.1.1. Werknemers
10.2.1.2. Consumenten
10.2.1.3. Indirecte blootstelling van mensen via het milieu
10.2.2. Milieu
10.2.2.1. Aquatisch compartiment (inclusief sediment)
10.2.2.2. Terrestrisch compartiment
10.2.2.3. Luchtcompartiment
10.2.2.4. Microbiologische activiteit in rioolwaterzuiveringsinstallaties
enz.
10.x. Algehele blootstelling (gecombineerd voor alle relevante bronnen waar de stof wordt uitgestoten/vrijkomt)
10.x.1 Gezondheid van de mens (gecombineerd voor alle blootstellingsrouten)
10.x.1.1.
10.x.2 Milieu (gecombineerd voor alle emissiebronnen)
10.x.2.1.
▼M58
BIJLAGE II
VOORSCHRIFTEN VOOR DE SAMENSTELLING VAN VEILIGHEIDSINFORMATIEBLADEN
DEEL A
0.1. Inleiding
0.1.1. Deze bijlage bevat de voorschriften die de leverancier moet naleven bij de samenstelling van een veiligheidsinformatieblad dat overeenkomstig artikel 31 voor een stof of een mengsel wordt verstrekt.
```

### eu-reach-regulation-1907-2006 p-8703571373963c5e50a73403 (cited by lk-19c39814-32b2-4903-ae32-1ca1c165b900; excerpt; retrieve the complete passage with source.passages)

```text
[... 2449 characters before]
tof of het mengsel ongevaarlijk is of andere vermeldingen die niet in overeenstemming zijn met de indeling van die stof of dat mengsel, mogen niet worden gebruikt.
0.2.5. Op de eerste bladzijde moet de datum worden vermeld waarop het veiligheidsinformatieblad werd samengesteld. Wanneer een veiligheidsinformatieblad werd herzien en een nieuwe herziene versie aan de afnemers wordt verstrekt, moeten in rubriek 16 van het veiligheidsinformatieblad de wijzigingen onder de aandacht van de afnemers worden gebracht, tenzij de wijzigingen ergens anders zijn aangegeven. Voor de herziene veiligheidsinformatiebladen wordt op de eerste bladzijde de datum van de samenstelling (“Herziening: (datum)”) vermeld, alsook een of meer indicaties van welke versie vervangen is, zoals een versienummer, herzieningsnummer of datum van vervanging.
0.3. Vorm van het veiligheidsinformatieblad
0.3.1. Een veiligheidsinformatieblad heeft geen vaste lengte. De lengte van een veiligheidsinformatieblad staat in verhouding tot het gevaar dat de stof of het mengsel inhoudt, alsook tot de beschikbare informatie.
0.3.2. Alle bladzijden van een veiligheidsinformatieblad, met inbegrip van de bijlagen, moeten worden genummerd en moeten ofwel een aanduiding bevatten van de lengte van het veiligheidsinformatieblad (zoals “blz. 1 van 3”) ofwel een aanduiding of er nog een bladzijde volgt (zoals “Vervolg op de volgende bladzijde” of “Einde van het veiligheidsinformatieblad”).
0.4. Inhoud van het veiligheidsinformatieblad
De informatie die overeenkomstig deze bijlage vereist is moet, indien van toepassing en beschikbaar, op het veiligheidsinformatieblad worden opgenomen in de desbetreffende punten die in deel B worden gespecificeerd. Het veiligheidsinformatieblad mag geen blanco punten bevatten.
0.5. Andere informatievoorschriften
In bepaalde gevallen kan het, gezien de zeer diverse eigenschappen van stoffen en mengsels, nodig zijn in de desbetreffende punten aanvullende relevante en beschikbare informatie te vermelden.
Aanvullende veiligheids- en milieu-informatie is vereist om te voldoen aan de behoeften van zeevarenden en andere personen die werkzaam zijn in het bulkvervoer van gevaarlijke goederen op zee of over de binnenwateren met bulkcarriers of tankschepen waarop de regelgeving van de Internationale Maritieme Organisatie (IMO) of nationale regelgeving van toepassing is. Punt 14.7 beveelt aan om essentiële informatie over de indeling op te nemen wanneer een dergelijke lading in bulk wordt vervoerd overeenkomstig de desbetreffende instrumenten van de IMO. Schepen die olie of brandstofolie, als omschreven in bijlage I bij het Marpol-Verdrag ( 33 ), in bulk vervoeren of stookolie bunkeren, moeten vóór het laden worden voorzien van een “material safety data sheet” overeenkomstig de resolutie “Recommendations for Material Safety Data Sheets (MSDS) for MARPOL Annex I Oil Cargo and Oil Fuel” (MSC.286(86)) van de Maritieme Veiligheidscommissie van de IMO. Met het oog op een geharmoniseerd veiligheidsinformatieblad voor maritiem en niet-maritiem gebruik mogen de aanvullende bepalingen van Resolutie MSC.286(86) daarom in voorkomend geval bij het vervoer over zee van ladingen en mariene stookolie die onder bijlage I bij Marpol vallen, worden opgenomen in de veiligheidsi
[... 380 characters after]
```

### eu-reach-regulation-1907-2006 p-6f06b49443e3e56821b12955 (context by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
de stof is in de Gemeenschap, of in de landen die op 1 januari 1995, 1 mei 2004, 1 januari 2007 of op 1 juli 2013 tot de Europese Unie zijn toegetreden, in de handel gebracht door de fabrikant of importeur vóór de inwerkingtreding van deze verordening en zij werd beschouwd als een stof waarvan kennisgeving was gedaan overeenkomstig het eerste streepje van artikel 8, lid 1, van Richtlijn 67/548/EEG, in de versie van artikel 8, lid 1, die voortvloeit uit de wijziging aangebracht bij Richtlijn 79/831/EEG, maar de stof voldoet niet aan de definitie van een polymeer zoals bepaald in de onderhavige verordening, mits dit door de fabrikant of importeur met schriftelijke bewijsstukken kan worden gestaafd, waaronder bewijsstukken waaruit blijkt dat de stof door enige fabrikant of importeur in de handel is gebracht tussen 18 september 1981 en 31 oktober 1993 (laatste dag inbegrepen);
▼C1
21.
„aangemelde stof”: een stof waarvan kennisgeving is gedaan en die in de handel kan worden gebracht overeenkomstig Richtlijn 67/548/EEG;
22.
„onderzoek en ontwikkeling gericht op producten en procedés”: elke wetenschappelijke ontwikkeling in verband met de ontwikkeling van een product, de verdere ontwikkeling van een stof, als zodanig, in ►M3 mengsels ◄ of in voorwerpen, waarbij proefinstallaties of productie-experimenten worden gebruikt om het productieprocedé te ontwikkelen en/of de toepassingsgebieden van de stof te testen;
23.
„wetenschappelijk onderzoek en wetenschappelijke ontwikkeling”: elke wetenschappelijke proefneming, analyse of chemisch onderzoek uitgevoerd onder gecontroleerde omstandigheden in een hoeveelheid van minder dan 1 ton per jaar;
24.
„gebruik”: elke vorm van verwerking, formulering, verbruik, opslag, bewaring, behandeling, overbrenging in recipiënten, overbrenging van de ene recipiënt naar de andere, vermenging, vervaardiging van een voorwerp of elke andere gebruikmaking;
25.
„eigen gebruik van de registrant”: industrieel of beroepsmatig gebruik door de registrant;
26.
„geïdentificeerd gebruik”: gebruik van een stof als zodanig of in een ►M3 mengsel ◄ , of gebruik van een ►M3 mengsel ◄ , dat door een actor in de toeleveringsketen wordt beoogd, met inbegrip van zijn eigen gebruik, of waarvan hij door een directe downstreamgebruiker schriftelijk op de hoogte is gesteld;
27.
„volledig onderzoeksverslag”: een volledige, alomvattende beschrijving van de wijze waarop de gegevens zijn verkregen. Dit omvat het volledige wetenschappelijke artikel, zoals in de literatuur gepubliceerd, waarin het uitgevoerde onderzoek wordt beschreven, of het volledige door het testlaboratorium opgestelde verslag waarin het uitgevoerde onderzoek wordt beschreven;
28.
„uitgebreide onderzoekssamenvatting”: een gedetailleerde samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag waarin voldoende informatie wordt gegeven om een onafhankelijke beoordeling van de studie mogelijk te maken, waarbij de noodzaak om het volledige onderzoeksverslag te raadplegen tot een minimum wordt beperkt;
29.
„onderzoekssamenvatting”: een samenvatting van de doelstellingen, methoden, resultaten en conclusies van een volledig onderzoeksverslag die voldoende informatie verstrekt voor beoordeling van de relevantie van de bij het onderzoek behorende studie;
```

### eu-reach-regulation-1907-2006 p-2e4a24c202e00d56f870bdd5 (cited by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
30.
„per jaar”: per kalenderjaar, tenzij anders is bepaald. Voor geleidelijk geïntegreerde stoffen die al ten minste drie opeenvolgende jaren zijn geïmporteerd of gefabriceerd, worden de hoeveelheden per jaar berekend op basis van de gemiddelde productie- of invoervolumes gedurende de drie voorafgaande kalenderjaren;
31.
„beperking”: elke voorwaarde voor of elk verbod op de vervaardiging, het gebruik of het in de handel brengen;
32.
„leverancier van een stof of een ►M3 mengsel ◄ ”: fabrikant, importeur, downstreamgebruiker of distributeur die een stof, als zodanig of in een ►M3 mengsel ◄ , of een ►M3 mengsel ◄ in de handel brengt;
33.
„leverancier van een voorwerp”: een producent of importeur van een voorwerp, een distributeur of andere actor in de toeleveringsketen die een voorwerp op de markt brengt;
34.
„afnemer van een stof of een ►M3 mengsel ◄ ”: downstreamgebruiker of distributeur aan wie een stof of een ►M3 mengsel ◄ geleverd wordt;
35.
„afnemer van een voorwerp”: industrieel of beroepsmatig gebruiker, of distributeur, aan wie een voorwerp wordt geleverd; consumenten zijn geen afnemers van een voorwerp;
36.
„kleine en middelgrote ondernemingen”: kleine en middelgrote ondernemingen volgens de definitie in de Aanbeveling van de Commissie van 6 mei 2003 betreffende de definitie van kleine, middelgrote en micro-ondernemingen ( 13 );
37.
„blootstellingsscenario”: de reeks voorwaarden, met inbegrip van operationele voorwaarden en risicobeheersmaatregelen, waarin wordt beschreven hoe de stof wordt vervaardigd of gedurende de levenscyclus wordt gebruikt en hoe de fabrikant of importeur de blootstelling van mens en milieu beheerst of downstreamgebruikers aanbeveelt deze te beheersen. Deze blootstellingsscenario's kunnen, naargelang het geval, één specifiek proces of gebruik, dan wel meerdere processen of gebruiken betreffen;
38.
„gebruiks- en blootstellingscategorie”: blootstellingsscenario dat een groot aantal verschillende processen of gebruiken omvat, waarbij tenminste een korte, algemene gebruiksbeschrijving van de processen of toepassingen wordt gegeven;
39.
„stof die in de natuur voorkomt”: van nature voorkomende stof als zodanig, onbewerkt of enkel bewerkt met de hand, met mechanische hulpmiddelen of met behulp van de zwaartekracht; door oplossing in water, door extractie met water, door stoomdistillatie, door flotatie of door verhitting uitsluitend om water te onttrekken, of die met enig hulpmiddel aan de lucht wordt onttrokken;
```

### eu-reach-regulation-1907-2006 p-676667944185de7107e5e85a (context by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
40.
„niet chemisch gewijzigde stof”: stof waarvan de chemische structuur ongewijzigd blijft ook al heeft hij een chemisch proces, een chemische behandeling of een fysische mineralogische transformatie ondergaan, bijvoorbeeld ter verwijdering van onzuiverheden;
41.
„metaallegering”: een macroscopisch homogeen metaal dat bestaat uit twee of meer chemische elementen die dusdanig met elkaar zijn verbonden dat zij niet vlot via mechanische middelen kunnen worden gescheiden.
```

### eu-reach-regulation-1907-2006 p-847365c0b6b7cf4bcbbe2c88 (context by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
1. RUBRIEK 1: Identificatie van de stof of het mengsel en van de vennootschap/onderneming
In deze rubriek van het veiligheidsinformatieblad wordt voorgeschreven hoe de stof of het mengsel moet worden geïdentificeerd en hoe de geïdentificeerde vormen van gebruik, de naam van de leverancier van de stof of het mengsel en de contactgegevens van de leverancier van de stof of het mengsel, inclusief contactgegevens voor noodgevallen, in het veiligheidsinformatieblad moeten worden verstrekt.
1.1. Productidentificatie
Verstrek de productidentificatie overeenkomstig artikel 18, lid 2, van Verordening (EG) nr. 1272/2008 wanneer het een stof betreft, en overeenkomstig artikel 18, lid 3, onder a), van Verordening (EG) nr. 1272/2008 wanneer het een mengsel betreft, en zoals vermeld op het etiket in de officiële taal/talen van de lidstaat/lidstaten wanneer de stof of het mengsel in de handel is gebracht, tenzij de betrokken lidstaat/lidstaten anders bepaalt/bepalen.
Voor registratieplichtige stoffen moet de productidentificatie overeenkomen met de in de registratie opgegeven productidentificatie en moet het krachtens artikel 20, lid 3, van deze verordening toegekende registratienummer eveneens worden vermeld. Er mogen aanvullende identificaties worden verstrekt, ook als ze niet zijn gebruikt in de registratie.
Zonder afbreuk te doen aan de in artikel 39 van deze verordening vastgestelde verplichtingen voor downstreamgebruikers kan het deel van het registratienummer dat naar de individuele registrant van een gezamenlijke indiening verwijst worden weggelaten door een leverancier die een distributeur of een downstreamgebruiker is, op voorwaarde:
a)
dat de leverancier de verantwoordelijkheid op zich neemt om op verzoek het volledige registratienummer voor handhavingsdoeleinden te verstrekken of, wanneer hij niet over het volledige registratienummer beschikt, om het verzoek overeenkomstig punt b) door te sturen naar zijn leverancier, en
b)
dat de leverancier het volledige registratienummer aan de handhavingsautoriteit van de lidstaat (“de handhavingsautoriteit”) verstrekt binnen zeven dagen na ontvangst van een verzoek, dat ofwel direct uitgaat van de handhavingsautoriteit, ofwel is doorgestuurd door zijn afnemer, of dat de leverancier, wanneer hij niet over het volledige registratienummer beschikt, het verzoek binnen zeven dagen na het verzoek doorstuurt naar zijn leverancier en de handhavingsautoriteit daarvan tegelijkertijd op de hoogte stelt.
Er mag één veiligheidsinformatieblad worden verstrekt voor meer dan één stof of mengsel wanneer de informatie in dat veiligheidsinformatieblad voldoet aan de voorschriften van deze bijlage voor elk van die stoffen of mengsels.
Wanneer verschillende vormen van een stof worden behandeld in één veiligheidsinformatieblad, wordt de desbetreffende informatie voor elke vorm opgenomen, waarbij duidelijk wordt aangegeven welke informatie verband houdt met welke vorm. Als alternatief kan per vorm of per groep vormen een afzonderlijk veiligheidsinformatieblad worden opgesteld.
Als het veiligheidsinformatieblad betrekking heeft op een of meer nanovormen of stoffen die nanovormen omvatten, wordt dit aangegeven met het woord “nanovorm”.
Andere identificatiemiddelen
Eventueel mogen ook andere namen of synoniemen waarmee de stof of het mengsel is geëtiketteerd of waaronder het algemeen bekend is, worden verstrekt.
Wanneer het mengsel een unieke formule-identificatie (UFI) heeft overeenkomstig deel A, punt 5, van bijlage VIII bij Verordening (EG) nr. 1272/2008 en die UFI in het veiligheidsinformatieblad wordt vermeld, wordt de UFI in dit punt vermeld.
1.2. Relevant geïdentificeerd gebruik van de stof of het mengsel en ontraden gebruik
Geef ten minste een korte beschrijving van het voor de afnemer(s) van de stof of het mengsel relevant geïdentificeerd gebruik (bijvoorbeeld reiniging van de vloer, industrieel gebruik bij de productie van polymeren, professioneel gebruik in reinigingsmiddelen).
Vermeld in voorkomend geval het door de leverancier ontraden gebruik, en de redenen daarvoor. Dit hoeft geen volledige lijst te zijn.
Indien een chemischeveiligheidsrapport vereist is, moet de informatie in dit punt van het veiligheidsinformatieblad overeenstemmen met het geïdentificeerde gebruik in het chemischeveiligheidsrapport en de blootstellingsscenario’s van het chemischeveiligheidsrapport als beschreven in de bijlage bij het veiligheidsinformatieblad.
```

### eu-reach-regulation-1907-2006 p-6ad8524fd6d2f9c172137e73 (context by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
6.3. Insluitings- en reinigingsmethoden en -materiaal
6.3.1. Verstrek passend advies over hoe het geloosde product moet worden ingesloten. Passende insluitingsmethoden kunnen onder meer zijn:
a)
het afdammen of afdekken van afvoerkanalen;
b)
procedures om het geloosde product af te dekken.
6.3.2. Verstrek passend advies over hoe het geloosde product moet worden gereinigd. Passende reinigingsprocedures kunnen onder meer zijn:
a)
neutralisatietechnieken;
b)
decontaminatietechnieken;
c)
adsorberende materialen;
d)
reinigingstechnieken;
e)
aanzuigingstechnieken;
f)
benodigd insluitings- en reinigingsmateriaal (in voorkomend geval het gebruik van vonkvrij gereedschap en vonkvrije uitrusting).
6.3.3. Verstrek alle andere passende informatie met betrekking tot het lozen of vrijkomen van het product, inclusief advies over ongeschikte insluitings- of reinigingstechnieken (zoals vermeldingen: “gebruik nooit …”).
```

### eu-reach-regulation-1907-2006 p-2c07e7517fbd8b506c025bb2 (context by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
Artikel 31
Voorschriften voor veiligheidsinformatiebladen
1.
De leverancier van een stof of ►M3 mengsel ◄ verstrekt de afnemer van de stof of het ►M3 mengsel ◄ een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad:
▼M3
a)
indien een stof of mengsel voldoet aan de criteria voor indeling als gevaarlijk overeenkomstig Verordening (EG) nr. 1272/2008; of
▼C1
b)
indien de stof persistent, bioaccumulerend en toxisch, dan wel zeer persistent en sterk bioaccumulerend is volgens de criteria van bijlage XIII, of
c)
indien de stof om andere dan de onder a) en b) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst.
2.
Elke actor in de toeleveringsketen die krachtens artikel 14 of 37 voor een stof een chemischeveiligheidsbeoordeling moet uitvoeren, zorgt ervoor dat de informatie in het veiligheidsinformatieblad overeenkomt met de informatie in die beoordeling. Indien het veiligheidsinformatieblad voor een ►M3 mengsel ◄ wordt opgesteld en de actor in de toeleveringsketen voor dat ►M3 mengsel ◄ een chemischeveiligheidsbeoordeling heeft uitgevoerd, volstaat het dat de informatie in het veiligheidsinformatieblad overeenkomt met het chemischeveiligheidsrapport voor het ►M3 mengsel ◄ in plaats van met het chemischeveiligheidsrapport voor elke stof in het ►M3 mengsel ◄ .
▼M3
3.
De leverancier verstrekt de afnemer op diens verzoek een overeenkomstig bijlage II opgesteld veiligheidsinformatieblad wanneer een mengsel overeenkomstig de titels I en II van Verordening (EG) nr. 1272/2008 niet aan de criteria voor indeling als gevaarlijk voldoet, maar:
▼C8
a)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels en ≥ 0,2 volumeprocent voor gasvormige mengsels ten minste één stof bevat met gevaarlijke preparaten voor de gezondheid of het milieu; of
```

### eu-reach-regulation-1907-2006 p-a3c7d6537782822f2fabb8b0 (cited by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
▼M3
b)
in een afzonderlijke concentratie van ≥ 0,1 gewichtsprocent voor niet-gasvormige mengsels ten minste één stof bevat die kankerverwekkend van categorie 2, giftig voor de voortplanting van categorie 1A, 1B en 2, gevoelig voor de huid categorie 1 is, effecten op of via lactatie heeft, dan wel persistent, bioaccumulerend en toxisch (PBT) is volgens de criteria van bijlage XIII, of zeer persistent en sterk bioaccumulerend (zPzB) is volgens de criteria van bijlage XIII, of om andere dan de onder a) genoemde redenen is opgenomen in de overeenkomstig artikel 59, lid 1, opgestelde lijst,; of
c)
een stof bevat waarvoor in de Gemeenschap grenzen voor de blootstelling op het werk zijn.
4.
Het veiligheidsinformatieblad dient niet te worden verstrekt voor aan het grote publiek aangeboden of verkochte gevaarlijke stoffen of mengsels die vergezeld gaan van voldoende informatie om gebruikers in staat te stellen de nodige maatregelen op het gebied van de bescherming van de gezondheid, de veiligheid en het milieu te nemen, tenzij een downstreamgebruiker of distributeur daarom vraagt.
▼C1
5.
Het veiligheidsinformatieblad wordt verstrekt in een officiële taal van de lidstaat (lidstaten) waar de stof of het ►M3 mengsel ◄ in de handel wordt gebracht, tenzij door de betrokken lidstaat (lidstaten) anders wordt bepaald.
6.
Het veiligheidsinformatieblad wordt van een datum voorzien en bevat de volgende rubrieken:
1.
identificatie van de stof of het ►M3 mengsel ◄ en van de onderneming;
2.
identificatie van de gevaren;
3.
samenstelling en informatie over de bestanddelen;
4.
eerstehulpmaatregelen;
```

### eu-reach-regulation-1907-2006 p-e5d0a9e4b11877d83c9fb178 (context by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
5.
brandbestrijdingsmaatregelen;
6.
maatregelen bij accidenteel vrijkomen van de stof of het ►M3 mengsel ◄ ;
7.
hantering en opslag;
8.
maatregelen ter beheersing van blootstelling/persoonlijke bescherming;
9.
fysische en chemische eigenschappen;
10.
stabiliteit en reactiviteit;
11.
toxicologische informatie;
12.
ecologische informatie;
13.
instructies voor verwijdering;
14.
informatie met betrekking tot het vervoer;
```

### eu-reach-regulation-1907-2006 p-a07f77b8a62028b95d18ec41 (context by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
Artikel 2
Toepassing
1.
Deze verordening is niet van toepassing op:
a)
radioactieve stoffen die binnen het toepassingsgebied van Richtlijn 96/29/Euratom van de Raad van 13 mei 1996 tot vaststelling van de basisnormen voor de bescherming van de gezondheid der bevolking en der werkers tegen de aan ioniserende straling verbonden gevaren ( 1 ) vallen;
b)
stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, die onder douanetoezicht vallen, tenzij zij worden bewerkt of verwerkt, en stoffen die in tijdelijke opslag zijn, zich in een vrije zone of een vrij entrepot bevinden met het oog op wederuitvoer, of in transito zijn;
c)
niet-geïsoleerde tussenproducten;
d)
het vervoer van gevaarlijke stoffen en gevaarlijke stoffen in gevaarlijke ►M3 mengsels ◄ per spoor, over de weg, over de binnenwateren, over zee of door de lucht.
2.
Afvalstoffen, als omschreven in Richtlijn 2006/12/EG van het Europees Parlement en de Raad ( 2 ), zijn geen stof, ►M3 mengsel ◄ of voorwerp in de zin van artikel 3 van deze verordening.
3.
De lidstaten kunnen in specifieke gevallen bepaalde stoffen, als zodanig of in een ►M3 mengsel ◄ of voorwerp, van de toepassing van deze verordening vrijstellen wanneer zulks noodzakelijk is in het belang van de defensie.
4.
Deze verordening is van toepassing onverminderd:
a)
de communautaire wetgeving inzake de arbeidsplaats en het milieu, met inbegrip van Richtlijn 89/391/EEG van de Raad van 12 juni 1989 betreffende de tenuitvoerlegging van maatregelen ter bevordering van de verbetering van de veiligheid en de gezondheid van de werknemers op het werk ( 3 ), Richtlijn 96/61/EG van de Raad van 24 september 1996 inzake geïntegreerde preventie en bestrijding van verontreiniging ( 4 ), Richtlijn 98/24/EG, Richtlijn 2000/60/EG van het Europees Parlement en de Raad van 23 oktober 2000 tot vaststelling van een kader voor communautaire maatregelen betreffende het waterbeleid ( 5 ) en Richtlijn 2004/37/EG;
```

### eu-reach-regulation-1907-2006 p-a7ea385996f766e3e8ff88ef (cited by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
b)
Richtlijn 76/768/EEG ten aanzien van proeven met gewervelde dieren die onder het toepassingsgebied van deze richtlijn vallen.
5.
De bepalingen van de titels II, V, VI en VII zijn niet van toepassing voor zover een stof wordt gebruikt:
a)
in geneesmiddelen voor menselijk of diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004, Richtlijn 2001/82/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor diergeneeskundig gebruik ( 6 ) en Richtlijn 2001/83/EG van het Europees Parlement en de Raad van 6 november 2001 tot vaststelling van een communautair wetboek betreffende geneesmiddelen voor menselijk gebruik ( 7 ) vallen;
b)
in levensmiddelen of diervoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:
i)
als levensmiddelenadditief in voor menselijke voeding bestemde waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG van de Raad van 21 december 1988 betreffende de onderlinge aanpassing van de wetgevingen der lidstaten inzake levensmiddelenadditieven die in voor menselijke voeding bestemde waren mogen worden gebruikt ( 8 ) vallen;
ii)
als aromastof in levensmiddelen die binnen het toepassingsgebied van Richtlijn 88/388/EEG van de Raad van 22 juni 1988 betreffende de onderlinge aanpassing van de wetgevingen der lidstaten inzake aroma's voor gebruik in levensmiddelen en de uitgangsmaterialen voor de bereiding van die aroma's ( 9 ) en Beschikking 1999/217/EG van de Commissie van 23 februari 1999 tot vaststelling van een repertorium van in levensmiddelen gebruikte aromastoffen, dat is samengesteld in toepassing van Verordening (EG) nr. 2232/96 van het Europees Parlement en de Raad ( 10 ) vallen;
iii)
als toevoegingsmiddel in veevoeding die binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 van het Europees Parlement en de Raad van 22 september 2003 betreffende toevoegingsmiddelen voor diervoeding ( 11 ) valt;
iv)
in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG van de Raad van 30 juni 1982 betreffende bepaalde in diervoeding gebruikte producten ( 12 ) valt.
6.
Het bepaalde in titel IV is niet van toepassing op de volgende voor de eindgebruiker bestemde ►M3 mengsels ◄ in afgewerkte vorm:
a)
geneesmiddelen voor menselijk en diergeneeskundig gebruik die binnen het toepassingsgebied van Verordening (EG) nr. 726/2004 en Richtlijn 2001/82/EG vallen en die gedefinieerd zijn in Richtlijn 2001/83/EG;
```

### eu-reach-regulation-1907-2006 p-21c708815638de2519f21b00 (context by lk-19c39814-32b2-4903-ae32-1ca1c165b900)

```text
b)
cosmetische producten, als gedefinieerd in Richtlijn 76/768/EEG;
c)
medische hulpmiddelen die binnendringend zijn of in direct contact komen met het lichaam, voor zover er communautaire voorschriften voor de indeling en kenmerking van gevaarlijke stoffen en ►M3 mengsels ◄ voorhanden zijn die eenzelfde niveau van informatie en bescherming verzekeren als Richtlijn 1999/45/EG;
d)
in levensmiddelen of veevoeder overeenkomstig Verordening (EG) nr. 178/2002, mede bij gebruik:
i)
als levensmiddelenadditief in voor menselijke voeding bestemde waren die binnen het toepassingsgebied van Richtlijn 89/107/EEG vallen;
ii)
als aroma in levensmiddelen die binnen het toepassingsgebied van Richtlijn 88/388/EEG en Beschikking 1999/217/EG vallen;
iii)
als toevoegingsmiddel voor diervoeding die binnen het toepassingsgebied van Verordening (EG) nr. 1831/2003 valt;
iv)
in diervoeding die binnen het toepassingsgebied van Richtlijn 82/471/EEG valt.
7.
Vrijgesteld van de titels II, V en VI zijn:
a)
de in bijlage IV opgenomen stoffen, omdat vanwege hun intrinsieke eigenschappen de risico's die ze veroorzaken op grond van toereikende informatie minimaal worden geacht;
b)
de onder bijlage V vallende stoffen, omdat registratie van deze stoffen ongeschikt of onnodig wordt geacht en omdat het feit dat zij van deze titels zijn vrijgesteld, de doelstellingen van deze verordening onverlet laat;
```

### eu-ai-act-regulation-2024-1689 p-9b59b5ae4aa3e7fd1008be8b (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
De leden 1, 2 en 3 laten de rechten en verplichtingen van de Commissie, de lidstaten en hun bevoegde autoriteiten, alsmede die van de aangemelde instanties, met betrekking tot de uitwisseling van informatie en de verspreiding van waarschuwingen, ook in het kader van grensoverschrijdende samenwerking, evenals de verplichtingen van de betrokken partijen om in het kader van het strafrecht van de lidstaten informatie te verstrekken, onverlet.
5.
De Commissie en de lidstaten kunnen zo nodig en met inachtneming van de relevante bepalingen van internationale overeenkomsten en handelsakkoorden vertrouwelijke informatie uitwisselen met regelgevingsinstanties van derde landen waarmee zij bilaterale of multilaterale vertrouwelijkheidsovereenkomsten hebben gesloten die een passend niveau van vertrouwelijkheid waarborgen.
```

### eu-ai-act-regulation-2024-1689 p-3b2bebd45945da8dae562102 (cited by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 79
Procedure op nationaal niveau voor de omgang met AI-systemen die een risico vormen
1.
Onder AI-systemen die een risico inhouden, worden verstaan „producten die een risico vormen”, zoals gedefinieerd in artikel 3, punt 19, van Verordening (EU) 2019/1020, voor zover die een risico vormen voor de gezondheid, de veiligheid of de grondrechten van personen.
2.
Indien de markttoezichtautoriteit van een lidstaat voldoende reden heeft om van mening te zijn dat een AI-systeem een risico vormt, zoals bedoeld in lid 1 van dit artikel, verricht zij een evaluatie van het betrokken AI-systeem ten aanzien van de overeenstemming ervan met alle eisen en verplichtingen van deze verordening. Er wordt bijzondere aandacht besteed aan AI-systemen die een risico vormen voor kwetsbare groepen. Indien er risico’s voor de grondrechten worden vastgesteld, stelt de markttoezichtautoriteit tevens de in artikel 77, lid 1, bedoelde relevante nationale overheidsinstanties of -organen in kennis en verleent zij hun haar volledige medewerking. De relevante gebruiksverantwoordelijken werken voor zover noodzakelijk samen met de markttoezichtautoriteit en met de andere in artikel 77, lid 1, bedoelde nationale overheidsinstanties of -organen.
Indien de markttoezichtautoriteit, in voorkomend geval in samenwerking met de in artikel 77, lid 1, bedoelde nationale overheidsinstantie, bij deze evaluatie vaststelt dat het AI-systeem niet aan de eisen en verplichtingen van deze verordening voldoet, gelast zij de betrokken operator zonder onnodige vertraging passende corrigerende maatregelen te nemen om het AI-systeem binnen een termijn die door de markttoezichtautoriteit kan worden vastgesteld, en in elk geval binnen 15 werkdagen of binnen de termijn die is vastgelegd in de van toepassing zijnde relevante harmonisatiewetgeving van de Unie, indien die korter is, conform te maken, uit de handel te nemen of terug te roepen.
De markttoezichtautoriteit stelt de relevante aangemelde instantie daarvan in kennis. Op de in de tweede alinea van dit lid genoemde maatregelen is artikel 18 van Verordening (EU) 2019/1020 van toepassing.
3.
Indien de markttoezichtautoriteit van mening is dat de non-conformiteit niet beperkt blijft tot haar nationale grondgebied, brengt zij de Commissie en de andere lidstaten zonder onnodige vertraging op de hoogte van de resultaten van de evaluatie en van de maatregelen die zij de operator heeft opgelegd.
4.
De operators zorgen ervoor dat alle betrokken AI-systemen die zij op de Uniemarkt hebben aangeboden aan alle passende corrigerende maatregelen worden onderworpen.
5.
Indien de operator van een AI-systeem niet binnen de in lid 2 bedoelde termijn doeltreffende corrigerende actie onderneemt, neemt de markttoezichtautoriteit alle passende voorlopige maatregelen om het op haar nationale markt aanbieden of in gebruik stellen van het AI-systeem te verbieden of te beperken, het product of het op zichzelf staande AI-systeem in de betrokken lidstaat uit de handel te nemen of terug te roepen. Die autoriteit stelt de Commissie en de andere lidstaten zonder onnodige vertraging van deze maatregelen in kennis.
6.
De in lid 5 bedoelde kennisgeving omvat alle bekende bijzonderheden, met name de informatie die nodig is om het non-conforme AI-systeem te identificeren en om de oorsprong van het AI-systeem en de toeleveringsketen, de aard van de beweerde non-conformiteit en van het risico, en de aard en de duur van de nationale maatregelen vast te stellen, evenals de argumenten die worden aangevoerd door de betrokken operator. De markttoezichtautoriteiten vermelden met name of de non-conformiteit een of meer van de volgende redenen heeft:
a)
niet-naleving van het verbod op de in artikel 5 bedoelde AI-praktijken;
b)
het AI-systeem met een hoog risico voldoet niet aan vereisten van hoofdstuk III, afdeling 2;
```

### eu-ai-act-regulation-2024-1689 p-bb8583163ef2acc583676323 (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
c)
tekortkomingen in de in de artikelen 40 en 41 bedoelde geharmoniseerde normen of gemeenschappelijke specificaties die een vermoeden van conformiteit rechtvaardigen;
d)
niet-naleving van artikel 50.
7.
De andere markttoezichtautoriteiten dan de markttoezicht-autoriteit van de lidstaat die de procedure heeft geïnitieerd, brengen de Commissie en de andere lidstaten zonder onnodige vertraging op de hoogte van door hen genomen maatregelen en van aanvullende informatie over de non-conformiteit van het AI-systeem waarover zij beschikken, en van hun bezwaren indien zij het niet eens zijn met de aangemelde nationale maatregel.
8.
Indien er binnen drie maanden na ontvangst van de in lid 5 van dit artikel bedoelde kennisgeving door een markttoezichtautoriteit van een lidstaat of door de Commissie geen bezwaar tegen een voorlopige maatregel van een markttoezichtautoriteit van een andere lidstaat is ingediend, wordt die maatregel geacht gerechtvaardigd te zijn. Dit geldt onverminderd de procedurele rechten van de betrokken operator overeenkomstig artikel 18 van Verordening (EU) 2019/1020. De in dit lid bedoelde termijn van drie maanden wordt verkort tot dertig dagen in geval van niet-naleving van het verbod op de in artikel 5 van deze verordening bedoelde AI-praktijken.
9.
De markttoezichtautoriteiten zorgen ervoor dat ten aanzien van het betrokken product of AI-systeem zonder onnodige vertraging de passende beperkende maatregelen worden genomen, zoals het uit de handel nemen van het product of het AI-systeem op hun markt.
```

### eu-ai-act-regulation-2024-1689 p-c5514d32db427c235288039b (cited by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
10.
Deze verordening is niet van toepassing op verplichtingen van gebruiksverantwoordelijken die natuurlijke personen zijn die AI-systemen gebruiken in het kader van een louter persoonlijke niet-professionele activiteit.
11.
Deze verordening belet de Unie of de lidstaten niet om wettelijke of bestuursrechtelijke bepalingen te handhaven of in te voeren die gunstiger zijn voor werknemers wat betreft de bescherming van hun rechten met betrekking tot het gebruik van AI-systemen door werkgevers, of om de toepassing van voor werknemers gunstigere collectieve overeenkomsten aan te moedigen of toe te staan.
12.
Deze verordening is niet van toepassing op AI-systemen die worden vrijgegeven onder vrije en opensource licenties, tenzij zij in de handel worden gebracht of in gebruik worden gesteld als AI-systemen met een hoog risico of als een AI-systeem dat onder artikel 5 of artikel 50 valt.
▼M1
13.
Voor AI-systemen met een hoog risico als bedoeld in artikel 6, lid 1, kan de toepassing van de specifieke eisen of verplichtingen van de artikelen 9 tot en met 15 en 17 tot en met 25 worden beperkt, indien en voor zover:
a)
de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie eisen of verplichtingen bevat met een gelijkwaardig of hoger niveau van bescherming van de gezondheid, de veiligheid of de grondrechten dan de betrokken eis of verplichting; en
b)
een dergelijke beperking geen afbreuk doet aan het algemene beschermingsniveau waarin deze verordening voorziet.
Uiterlijk op 2 augustus 2027 stelt de Commissie overeenkomstig artikel 97 gedelegeerde handelingen vast om deze verordening aan te vullen door de betrokken AI-systemen met een hoog risico, de eisen of verplichtingen die kunnen worden beperkt, de voorwaarden waaronder een dergelijke beperking van toepassing is en de reikwijdte van de beperking nader te bepalen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-c6cc145a980745bb25482c9a (cited by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
„AI-systeem”: een op een machine gebaseerd systeem dat is ontworpen om met verschillende niveaus van autonomie te werken en dat na het inzetten ervan aanpassingsvermogen kan vertonen, en dat, voor expliciete of impliciete doelstellingen, uit de ontvangen input afleidt hoe output te genereren zoals voorspellingen, inhoud, aanbevelingen of beslissingen die van invloed kunnen zijn op fysieke of virtuele omgevingen;
2)
„risico”: de combinatie van de kans op schade en de ernst van die schade;
3)
„aanbieder”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem of een AI-model voor algemene doeleinden ontwikkelt of laat ontwikkelen en dat systeem of model in de handel brengt of het AI-systeem in gebruik stelt onder de eigen naam of merk, al dan niet tegen betaling;
4)
„gebruiksverantwoordelijke”: een natuurlijke of rechtspersoon, overheidsinstantie, agentschap of ander orgaan die/dat een AI-systeem onder eigen verantwoordelijkheid gebruikt, tenzij het AI-systeem wordt gebruikt in het kader van een persoonlijke niet-beroepsactiviteit;
5)
„gemachtigde”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een schriftelijke machtiging heeft gekregen en aanvaard van een aanbieder van een AI-systeem of een AI-model voor algemene doeleinden om namens die aanbieder de verplichtingen en procedures van deze verordening respectievelijk na te komen en uit te voeren;
6)
„importeur”: een natuurlijke of rechtspersoon die zich bevindt of gevestigd is in de Unie die een AI-systeem in de handel brengt dat de naam of het merk van een in een derde land gevestigde natuurlijke of rechtspersoon draagt;
7)
„distributeur”: een andere natuurlijke persoon of rechtspersoon in de toeleveringsketen dan de aanbieder of de importeur, die een AI-systeem in de Unie op de markt aanbiedt;
8)
„operator”: een aanbieder, productfabrikant, gebruiksverantwoordelijke, gemachtigde, importeur of distributeur;
9)
```

### eu-ai-act-regulation-2024-1689 p-83059fe26d5bf1956c357bfb (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
„in de handel brengen”: het voor het eerst in de Unie op de markt aanbieden van een AI-systeem of een AI-model voor algemene doeleinden;
10)
„op de markt aanbieden”: het in het kader van een handelsactiviteit, al dan niet tegen betaling, verstrekken van een AI-systeem of een AI-model voor algemene doeleinden met het oog op distributie of gebruik op de markt van de Unie;
11)
„in gebruik stellen”: de directe levering van een AI-systeem aan de gebruiksverantwoordelijke voor het eerste gebruik of voor eigen gebruik in de Unie voor het beoogde doel;
12)
„beoogd doel”: het gebruik waarvoor een AI-systeem door de aanbieder is bedoeld, met inbegrip van de specifieke context en voorwaarden van het gebruik, zoals gespecificeerd in de informatie die door de aanbieder in de gebruiksinstructies, reclame- of verkoopmaterialen en verklaringen, alsook in de technische documentatie is verstrekt;
13)
„redelijkerwijs te voorzien misbruik”: het gebruik van een AI-systeem op een wijze die niet in overeenstemming is met het beoogde doel, maar die kan voortvloeien uit redelijkerwijs te voorzien menselijk gedrag of redelijkerwijs te voorziene interactie met andere systemen, waaronder andere AI-systemen;
▼M1
14)
„veiligheidscomponent”: een component van een product of van een AI-systeem die een veiligheidsfunctie voor dat product of AI-systeem vervult of waarvan het falen of gebrekkig functioneren de gezondheid en veiligheid van personen of eigendom in gevaar brengt; voor de toepassing van deze definitie vervult een component een veiligheidsfunctie wanneer het beoogde doel ervan is om risico’s voor de gezondheid en veiligheid van personen of eigendom te voorkomen of te beperken;
▼M1
14 bis)
„micro-, kleine en middelgrote onderneming” of „kmo”: een kleine, middelgrote of micro-onderneming zoals gedefinieerd in artikel 2 van de bijlage bij Aanbeveling 2003/361/EG;
14 ter)
„kleine midcaponderneming”: een kleine midcaponderneming zoals gedefinieerd in punt 2 van de bijlage bij Aanbeveling (EU) 2025/1099 van de Commissie;
▼B
15)
„gebruiksinstructies”: de door de aanbieder verstrekte informatie om de gebruiksverantwoordelijke te informeren over met name het beoogde doel en juiste gebruik van een AI-systeem;
```

### eu-ai-act-regulation-2024-1689 p-8660edbeede467a5e77d6976 (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 76
Toezicht op tests onder reële omstandigheden door markttoezichtautoriteiten
1.
De markttoezichtautoriteiten hebben de bevoegdheden om ervoor te zorgen dat tests onder reële omstandigheden in overeenstemming zijn met deze verordening.
▼M1
Wanneer het testen onder reële omstandigheden is gebaseerd op artikel 60 bis, wordt elke verwijzing naar een markttoezichtautoriteit in dit artikel opgevat als een verwijzing naar de nationale bevoegde autoriteit of de bevoegde autoriteit uit hoofde van de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, en worden verwijzingen naar artikel 60 in voorkomend geval gelezen als verwijzingen naar artikel 60 bis.
▼B
2.
Indien AI-systemen waarop toezicht wordt uitgeoefend binnen een AI-testomgeving voor regelgeving krachtens artikel 58, onder reële omstandigheden worden getest, controleren de markttoezichtautoriteiten of artikel 60 wordt nageleefd als onderdeel van hun toezichthoudende rol voor de AI-testomgeving voor regelgeving. Deze autoriteiten kunnen, in voorkomend geval, toestaan dat de aanbieder of potentiële aanbieder in afwijking van de voorwaarden van artikel 60, lid 4, punten f) en g), onder reële omstandigheden test.
3.
Een markttoezichtautoriteit die door de aanbieder, de potentiële aanbieder of een derde van een ernstig incident op de hoogte is gebracht of andere redenen heeft om aan te nemen dat niet aan de in de artikelen 60 en 61 bepaalde voorwaarden wordt voldaan, kan op haar grondgebied een van de volgende besluiten nemen, naargelang van het geval:
a)
de tests onder reële omstandigheden opschorten of beëindigen;
b)
aanbieders of potentiële aanbieders en gebruiksverantwoordelijken of potentiële gebruiksverantwoordelijken voorschrijven dat zij een aspect van de test onder reële omstandigheden wijzigen.
4.
Indien een markttoezichtautoriteit een besluit als bedoeld in lid 3 van dit artikel heeft genomen of een bezwaar in de zin van artikel 60, lid 4, punt b), heeft ingediend, worden in het besluit of het bezwaar vermeld wat de redenen daarvoor zijn en onder welke voorwaarden de aanbieder of potentiële aanbieder het besluit of het bezwaar kan aanvechten.
5.
Indien, in voorkomend geval, een markttoezichtautoriteit een besluit als bedoeld in lid 3 heeft genomen, deelt zij de redenen daarvoor mee aan de markttoezichtautoriteiten van de andere lidstaten waar het AI-systeem overeenkomstig het testplan is getest.
```

### eu-ai-act-regulation-2024-1689 p-f13b26f15106802ae28a0e06 (cited by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 77
▼M1
Bevoegdheden van de autoriteiten voor de bescherming van de grondrechten en samenwerking met markttoezichtautoriteiten
1.
Nationale overheidsinstanties of -organen die de nakoming van verplichtingen krachtens het Unierecht ter bescherming van de grondrechten, waaronder het recht op non-discriminatie, controleren of handhaven, zijn bevoegd om krachtens deze verordening opgestelde of bijgehouden informatie of documentatie in een toegankelijke taal en in een machineleesbaar formaat elektronisch op te vragen en in te zien bij de relevante markttoezichtautoriteit wanneer toegang tot die informatie of documentatie nodig is voor het doeltreffend uitoefenen van de bevoegdheden onder hun mandaat binnen de grenzen van hun rechtsgebied. Dit artikel doet geen afbreuk aan de competenties, taken, bevoegdheden en onafhankelijkheid van de relevante nationale overheidsinstanties of -organen in het kader van hun mandaten.
▼M1
1 bis.
Onder de in dit artikel gespecificeerde voorwaarden verleent de markttoezichtautoriteit de relevante overheidsinstantie of het relevante overheidsorgaan als bedoeld in lid 1, toegang tot die informatie of documentatie, onder meer door, indien nodig, die informatie of documentatie onverwijld op te vragen bij de aanbieder of de gebruiksverantwoordelijke.
1 ter.
De markttoezichtautoriteiten en de in lid 1 bedoelde overheidsinstanties of -organen werken nauw samen en verlenen elkaar de wederzijdse bijstand die nodig is voor het uitoefenen van de bevoegdheden onder hun mandaat, teneinde te zorgen voor de coherente toepassing van deze verordening en het Unierecht gericht op de bescherming van de grondrechten en het stroomlijnen van de procedures, met eerbiediging van hun respectieve competenties, taken, bevoegdheden en onafhankelijkheid. Dit omvat met name de uitwisseling van informatie waar dit nodig is voor het effectieve toezicht op of de effectieve handhaving van deze verordening en de respectieve andere wetgeving van de Unie.
▼B
2.
Uiterlijk op 2 november 2024 stelt elke lidstaat de in lid 1 bedoelde overheidsinstanties of -organen vast en maakt de lijst openbaar. De lidstaten stellen de Commissie en de andere lidstaten in kennis van de lijst en houden deze up-to-date.
3.
Indien de in lid 1 bedoelde documentatie ontoereikend is om vast te stellen of sprake is geweest van een inbreuk op verplichtingen krachtens het Unierecht ter bescherming van grondrechten, kunnen de in lid 1 bedoelde overheidsinstanties of -organen een met redenen omkleed verzoek bij de markttoezichtautoriteit indienen om het AI-systeem met een hoog risico met technische middelen te mogen testen. De markttoezichtautoriteit organiseert de testprocedure binnen een redelijke termijn na het verzoek en met nauwe betrokkenheid van de verzoekende overheidsinstantie of het verzoekende overheidsorgaan.
4.
Informatie of documentatie die op grond van dit artikel door de in lid 1 van dit artikel bedoelde overheidsinstanties of -organen wordt verkregen, wordt verwerkt overeenkomstig de in artikel 78 beschreven vertrouwelijkheidsverplichtingen.
```

### eu-ai-act-regulation-2024-1689 p-da6d3126aefcda871d6a0d93 (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 78
Vertrouwelijkheid
1.
De Commissie, de markttoezichtautoriteiten en de aangemelde instanties, en alle andere natuurlijke of rechtspersonen die bij de toepassing van deze verordening betrokken zijn, eerbiedigen overeenkomstig het Unierecht of het nationale recht de vertrouwelijke aard van informatie en gegevens die zij hebben verkregen tijdens het uitvoeren van hun taken en activiteiten, met name ter bescherming van:
a)
de intellectuele-eigendomsrechten, en vertrouwelijke bedrijfsinformatie of bedrijfsgeheimen van een natuurlijke of rechtspersoon, waaronder de broncode, uitgezonderd de gevallen bedoeld in artikel 5 van Richtlijn (EU) 2016/943 van het Europees Parlement en de Raad ( 2 );
b)
de doeltreffende uitvoering van deze verordening, met name in verband met inspecties, onderzoeken of audits;
c)
publieke en nationale veiligheidsbelangen;
d)
het voeren van strafrechtelijke of administratieve procedures;
e)
informatie die op grond van het Unierecht of het nationale recht gerubriceerd is.
2.
De autoriteiten die op grond van lid 1 bij de toepassing van deze verordening betrokken zijn, verzoeken alleen om gegevens die strikt noodzakelijk zijn ter beoordeling van het risico van AI-systemen en ter uitoefening van hun bevoegdheden in overeenstemming met deze verordening en met Verordening (EU) 2019/1020. Zij treffen adequate en doeltreffende cyberbeveiligingsmaatregelen ter bescherming van de veiligheid en de vertrouwelijkheid van de verkregen informatie en gegevens en wissen de verzamelde gegevens zodra die niet langer nodig zijn voor het doel waarvoor zij zijn verkregen, overeenkomstig het toepasselijke Unierecht of nationale recht.
3.
Onverminderd de leden 1 en 2, mag op vertrouwelijke basis tussen de nationale bevoegde autoriteiten of tussen nationale bevoegde autoriteiten en de Commissie uitgewisselde informatie niet openbaar worden gemaakt zonder voorafgaande raadpleging van de nationale bevoegde autoriteit waarvan de informatie afkomstig is en de gebruiksverantwoordelijke wanneer in punt 1, 6 of 7 van bijlage III vermelde AI-systemen met een hoog risico worden gebruikt door rechtshandhavingsinstanties en grenstoezichts-, immigratie- of asielautoriteiten, wanneer die openbaarmaking openbare en nationale veiligheidsbelangen in gevaar zou brengen. Deze informatie-uitwisseling behelst geen gevoelige operationele gegevens in verband met de activiteiten van rechtshandhavings-, grenstoezichts-, immigratie- of asielautoriteiten.
Indien de rechtshandhavingsinstanties of immigratie- of asielautoriteiten aanbieders van in punt 1, 6 of 7 van bijlage III bedoelde AI-systemen met een hoog risico zijn, blijft de in bijlage IV vermelde technische documentatie in de gebouwen van die autoriteiten. Die autoriteiten waarborgen dat de in artikel 74, leden 8 en 9, bedoelde markttoezichtautoriteiten zo nodig op verzoek onmiddellijk toegang tot de documentatie kunnen krijgen of een kopie ervan kunnen ontvangen. Alleen personeel van de markttoezichtautoriteit met een passende veiligheidsmachtiging mag die documentatie of kopieën ervan inzien.
4.
```

### eu-ai-act-regulation-2024-1689 p-05c4f8219beb25e4e766c489 (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
9.
Voor in bijlage III vermelde AI-systemen met een hoog risico die in de handel zijn gebracht of in gebruik zijn gesteld door aanbieders die onderworpen zijn aan rechtsinstrumenten van de Unie met meldingsverplichtingen die gelijkwaardig zijn aan die van deze verordening, is de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), bedoelde incidenten.
▼C2
10.
Voor AI-systemen met een hoog risico die veiligheidscomponenten van apparaten zijn of zelf apparaten zijn die onder de Verordeningen (EU) 2017/745 en (EU) 2017/746 vallen, wordt de melding van ernstige incidenten beperkt tot de in artikel 3, punt 49), c), van de onderhavige verordening bedoelde incidenten, en wordt het incident gemeld bij de nationale bevoegde autoriteit die daartoe is aangewezen door de lidstaten waar dat incident zich heeft voorgedaan.
11.
De nationale bevoegde autoriteiten stellen de Commissie onmiddellijk in kennis van elk ernstig incident, ongeacht of zij al dan niet maatregelen hebben getroffen, overeenkomstig artikel 20 van Verordening (EU) 2019/1020.
▼B
AFDELING 3
Handhaving
```

### eu-ai-act-regulation-2024-1689 p-719d45e30cefe37736a8ab6f (cited by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 74
Markttoezicht op en controle van AI-systemen op de markt van de Unie
1.
Verordening (EU) 2019/1020 is van toepassing op AI-systemen die onder deze verordening vallen. Ten behoeve van de doeltreffende handhaving van deze verordening geldt echter het volgende:
a)
verwijzingen naar een marktdeelnemer krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle in artikel 2, lid 1, van deze verordening geïdentificeerde operators;
b)
verwijzingen naar een product krachtens Verordening (EU) 2019/1020 worden begrepen als verwijzingen naar alle AI-systemen die binnen het toepassingsgebied van deze verordening vallen.
2.
In het kader van hun rapportageverplichtingen krachtens artikel 34, lid 4, van Verordening (EU) 2019/1020 brengen de markttoezichtautoriteiten jaarlijks aan de Commissie en de bevoegde nationale mededingingsautoriteiten verslag uit over alle informatie die in het kader van markttoezichtactiviteiten is verkregen en die van belang kan zijn voor de toepassing van het Unierecht inzake mededingingsregels. Daarnaast brengen zij de Commissie jaarlijks verslag uit over het gebruik van verboden praktijken in de loop van dat jaar en over de maatregelen die genomen zijn.
3.
Voor AI-systemen met een hoog risico met betrekking tot producten waarop de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, is voor de toepassing van deze verordening de markttoezichtautoriteit de autoriteit die verantwoordelijk is voor markttoezichtactiviteiten uit hoofde van die rechtshandelingen.
In afwijking van de eerste alinea kunnen de lidstaten in passende omstandigheden een andere relevante autoriteit aanwijzen om als markttoezichtautoriteit op te treden, mits zij zorgen voor coördinatie met de relevante sectorale markttoezichtautoriteiten die verantwoordelijk zijn voor de handhaving van de in bijlage I vermelde harmonisatiewetgeving van de Unie.
4.
De in de artikelen 79 tot en met 83 van deze verordening bedoelde procedures zijn niet van toepassing op AI-systemen die verband houden met producten waarop in de in afdeling A van bijlage I vermelde harmonisatiewetgeving van de Unie van toepassing is, indien de betrokken rechtshandelingen reeds voorzien in procedures die een gelijkwaardig niveau van bescherming waarborgen en hetzelfde doel hebben. In dergelijke gevallen zijn in plaats daarvan de betrokken sectorale procedures van toepassing.
5.
Onverminderd de bevoegdheden van markttoezichtautoriteiten krachtens artikel 14 van Verordening (EU) 2019/1020 kunnen markttoezichtautoriteiten met het oog op de doeltreffende handhaving van deze verordening de in artikel 14, lid 4, punten d) en j), van die verordening bedoelde bevoegdheden naargelang van het geval op afstand uitoefenen.
6.
Voor AI-systemen met een hoog risico die in de handel worden gebracht, in gebruik worden gesteld of worden gebruikt door financiële instellingen die onder het Unierecht inzake financiële diensten vallen, is de markttoezichtautoriteit voor de toepassing van deze verordening de relevante nationale autoriteit die verantwoordelijk is voor het financiële toezicht op die instellingen krachtens die wetgeving, voor zover het in de handel brengen, in gebruik stellen of gebruik van het AI-systeem rechtstreeks verband houdt met de verlening van die financiële diensten.
7.
```

### eu-ai-act-regulation-2024-1689 p-258688cd1d4c680f9b26d004 (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
In afwijking van lid 6 kan in gerechtvaardigde omstandigheden en op voorwaarde dat er coördinatie wordt gewaarborgd, een andere relevante autoriteit door de lidstaat als markttoezichtautoriteit worden aangewezen voor de toepassing van deze verordening.
Nationale markttoezichtautoriteiten die toezicht houden op gereglementeerde kredietinstellingen die onder Richtlijn 2013/36/EU vallen en die deelnemen aan het bij Verordening (EU) nr. 1024/2013 ingestelde gemeenschappelijk toezichtsmechanisme, moeten onverwijld bij de Europese Centrale Bank alle informatie melden die zij bij hun markttoezichtactiviteiten hebben verkregen en die potentieel van belang kan zijn voor de in die verordening nader bepaalde prudentiële-toezichtstaken van de Europese Centrale Bank.
8.
Voor AI-systemen met een hoog risico die zijn vermeld in punt 1 van bijlage III, bij deze verordening, voor zover die systemen worden gebruikt voor rechtshandhavingsdoeleinden, grenstoezicht en rechtsbedeling en democratie, en voor AI-systemen met een hoog risico die zijn vermeld in de punten 6, 7 en 8 van bijlage III, bij deze verordening wijzen de lidstaten als markttoezichtautoriteiten voor de toepassing van deze verordening hetzij de bevoegde toezichthoudende autoriteiten voor gegevensbescherming krachtens Verordening (EU) 2016/679 of Richtlijn (EU) 2016/680 aan, hetzij een andere autoriteit die is aangewezen onder dezelfde voorwaarden van de artikelen 41 tot en met 44 van Richtlijn (EU) 2016/680. De markttoezichtactiviteiten mogen geenszins afbreuk doen aan de onafhankelijkheid van gerechtelijke instanties of anderszins afbreuk doen aan hun activiteiten wanneer zij optreden in hun gerechtelijke hoedanigheid.
9.
Indien instellingen, organen of instanties van de Unie binnen het toepassingsgebied van deze verordening vallen, treedt de Europese Toezichthouder voor gegevensbescherming als hun markttoezichtautoriteit op, behalve ten aanzien van het Hof van Justitie van de Europese Unie in zijn gerechtelijke hoedanigheid.
10.
De lidstaten faciliteren de coördinatie tussen krachtens deze verordening aangewezen markttoezichtautoriteiten en andere relevante nationale autoriteiten of instanties die toezicht houden op de toepassing van de in bijlage I vermelde harmonisatiewetgeving van de Unie of andere Unieregels, die mogelijk relevant kunnen zijn voor de in bijlage III vermelde AI-systemen met een hoog risico.
11.
Markttoezichtautoriteiten en de Commissie kunnen gezamenlijke activiteiten, waaronder gezamenlijke onderzoeken, voorstellen die door markttoezichtautoriteiten alleen of gezamenlijk met de Commissie moeten worden uitgevoerd, met als doel de naleving te bevorderen, niet-naleving vast te stellen, bewustmaking of richtsnoeren met betrekking tot deze verordening te verstrekken over specifieke categorieën AI-systemen met een hoog risico die in twee of meer lidstaten een ernstig risico blijken te vormen, overeenkomstig artikel 9 van Verordening (EU) 2019/1020. Het AI-bureau draagt zorg voor coördinerende ondersteuning van gezamenlijke onderzoeken.
12.
Onverminderd de bevoegdheden krachtens Verordening (EU) 2019/1020, en voor zover relevant en beperkt tot wat nodig is om hun taken uit te voeren, verlenen aanbieders de markttoezichtautoriteiten volledige toegang tot de documentatie en tot de datasets voor het trainen, valideren en testen die worden gebruikt voor de ontwikkeling van AI-systemen met een hoog risico, onder meer, in voorkomend geval en met inachtneming van beveiligingswaarborgen, via applicatieprogramma-interfaces („API’s”) of andere relevante technische middelen en instrumenten die toegang op afstand mogelijk maken.
13.
Markttoezichtautoriteiten wordt toegang tot de broncode van het AI-systeem met een hoog risico verleend op een met redenen omkleed verzoek en uitsluitend als aan beide onderstaande voorwaarden wordt voldaan:
a)
toegang tot de broncode is noodzakelijk om te beoordelen of een AI-systeem met een hoog risico overeenstemt met de voorschriften van afdeling 2 van hoofdstuk III, en
b)
de test- of auditprocedures en verificaties op basis van de door de aanbieder verstrekte gegevens en documentatie zijn uitgeput of ontoereikend gebleken.
14.
De door de markttoezichtautoriteiten verkregen informatie of documentatie worden verwerkt overeenkomstig de in artikel 78 vastgelegde vertrouwelijkheidsverplichtingen.
```

### eu-ai-act-regulation-2024-1689 p-c974e5fde47e9bc3520e1887 (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 2
Toepassingsgebied
1.
Deze verordening is van toepassing op:
a)
aanbieders die AI-systemen in de Unie in de handel brengen of in gebruik stellen, of AI-modellen voor algemene doeleinden in de handel brengen, ongeacht of deze aanbieders in de Unie of in een derde land zijn gevestigd of er zich bevinden;
b)
gebruiksverantwoordelijken van AI-systemen die in de Unie zijn gevestigd of er zich bevinden;
c)
aanbieders en gebruiksverantwoordelijken van AI-systemen die in een derde land zijn gevestigd of er zich bevinden, indien de output van het AI-systeem in de Unie wordt gebruikt;
d)
importeurs en distributeurs van AI-systemen;
e)
fabrikanten van producten die samen met hun product en onder hun eigen naam of merk een AI-systeem in de handel brengen of in gebruik stellen;
f)
gemachtigden van aanbieders die niet in de Unie gevestigd zijn;
g)
getroffen personen die zich in de Unie bevinden.
▼M1
2.
```

### eu-ai-act-regulation-2024-1689 p-a531c8f2edf4c8d07fe9dfdb (cited by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Op AI-systemen die overeenkomstig artikel 6, lid 1, als AI-systemen met een hoog risico worden aangemerkt die verband houden met producten die vallen onder de in bijlage I, afdeling B, opgenomen harmonisatiewetgeving van de Unie, zijn uitsluitend artikel 6, lid 1, artikel 60 bis, en de artikelen 102 tot en met 112 van toepassing. De artikelen 57, 58 en 59 zijn alleen van toepassing voor zover de eisen voor AI-systemen met een hoog risico uit hoofde van deze verordening zijn opgenomen in die harmonisatiewetgeving van de Unie.
▼B
3.
Deze verordening is niet van toepassing op gebieden die buiten het toepassingsgebied van het Unierecht vallen en doet in geen geval afbreuk aan de bevoegdheden van de lidstaten op het gebied van nationale veiligheid, ongeacht het soort entiteit dat door de lidstaten is belast met de uitvoering van taken in verband met die bevoegdheden.
Deze verordening is niet van toepassing op AI-systemen wanneer en in zover die uitsluitend in de handel worden gebracht, in gebruik worden gesteld of, al dan niet gewijzigd, worden gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
Deze verordening is niet van toepassing op AI-systemen die niet in de Unie in de handel worden gebracht of in gebruik worden gesteld en waarvan de output in de Unie uitsluitend wordt gebruikt voor militaire, defensie- of nationale veiligheidsdoeleinden, ongeacht het soort entiteit dat deze activiteiten uitvoert.
4.
Deze verordening is niet van toepassing op overheidsinstanties in derde landen of internationale organisaties die op grond van lid 1 binnen het toepassingsgebied van deze verordening vallen, wanneer deze instanties of organisaties AI-systemen gebruiken in het kader van internationale samenwerking of overeenkomsten met de Unie of een of meer lidstaten op het gebied van rechtshandhaving en justitie, op voorwaarde dat een dergelijk derde land of internationale organisatie passende waarborgen biedt met betrekking tot de bescherming van de grondrechten en fundamentele vrijheden van natuurlijke personen.
5.
Deze verordening laat de toepassing van de bepalingen inzake de aansprakelijkheid van aanbieders van tussenhandelsdiensten als vastgelegd in hoofdstuk II van Verordening (EU) 2022/2065 onverlet.
6.
Deze verordening is niet van toepassing op AI-systemen of AI-modellen, met inbegrip van hun output, die specifiek zijn ontwikkeld en in gebruik gesteld met wetenschappelijk onderzoek en wetenschappelijke ontwikkeling als enig doel.
▼M1
7.
Het Unierecht inzake de bescherming van persoonsgegevens, de privacy en de vertrouwelijkheid van communicatie is van toepassing op persoonsgegevens die worden verwerkt in verband met de rechten en verplichtingen die in deze verordening zijn vastgelegd. Onverminderd artikel 4 bis en artikel 59 van deze verordening laat deze verordening de Verordeningen (EU) 2016/679 of (EU) 2018/1725, of de Richtlijnen 2002/58/EG of (EU) 2016/680 onverlet.
▼B
8.
Deze verordening is niet van toepassing op onderzoeks-, test- of ontwikkelingsactiviteiten met betrekking tot AI-systemen of AI-modellen voor zij in de handel worden gebracht of in gebruik worden gesteld. Dergelijke activiteiten worden uitgevoerd in overeenstemming met het toepasselijke Unierecht. Testen onder reële omstandigheden vallen niet onder die uitsluiting.
9.
Deze verordening doet geen afbreuk aan de regels die zijn vastgelegd in andere rechtshandelingen van de Unie betreffende consumentenbescherming en productveiligheid.
```

### eu-ai-act-regulation-2024-1689 p-832a64cb73d3a07d36f3c601 (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 110
Wijziging van Richtlijn (EU) 2020/1828
In bijlage I bij Richtlijn (EU) 2020/1828 van het Europees Parlement en de Raad ( 3 ) wordt het volgende punt toegevoegd:
„68)
Verordening (EU) 2024/1689 van het Europees Parlement en de Raad van 13 juni 2024 tot vaststelling van geharmoniseerde regels betreffende artificiële intelligentie en tot wijziging van de Verordeningen (EG) nr. 300/2008, (EU) nr. 167/2013, (EU) nr. 168/2013, (EU) 2018/858, (EU) 2018/1139 en (EU) 2019/2144 en de Richtlijnen 2014/90/EU, (EU) 2016/797 en (EU) 2020/1828 (verordening artificiële intelligentie) (PB L, 2024/1689, 12.7.2024, ELI: http://data.europa.eu/eli/reg/2024/1689/oj).”.
```

### eu-ai-act-regulation-2024-1689 p-7e5599173ccdfa0a72c39cdf (cited by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 111
Reeds in de handel gebrachte of in gebruik gestelde AI-systemen
1.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, lid 3, punt a), worden AI-systemen die componenten zijn van de bij de in bijlage X vermelde rechtshandelingen opgezette grootschalige IT-systemen die vóór 2 augustus 2027 in de handel zijn gebracht of in gebruik zijn gesteld, uiterlijk op 31 december 2030 in overeenstemming met deze verordening gebracht.
De in deze verordening vastgelegde eisen worden in aanmerking genomen bij de evaluatie van elk volgens de in bijlage X vermelde rechtshandelingen opgezet grootschalig IT-systeem die moet worden uitgevoerd zoals bepaald in die rechtshandelingen en wanneer die rechtshandelingen worden vervangen of gewijzigd.
▼M1
2.
Onverminderd de toepassing van artikel 5 als bedoeld in artikel 113, derde alinea, punt a), is deze verordening alleen van toepassing op operatoren van AI-systemen met een hoog risico, met uitzondering van de in lid 1 van dit artikel bedoelde systemen, die vóór de in artikel 113 vermelde toepassingsdatum voor hoofdstuk III in de handel zijn gebracht of in gebruik zijn gesteld, indien die systemen vanaf die datum aanzienlijke wijzigingen in hun ontwerp ondergaan. In ieder geval ondernemen de aanbieders en gebruiksverantwoordelijken van AI-systemen met een hoog risico die bedoeld zijn om door overheidsinstanties te worden gebruikt, de nodige stappen om uiterlijk op 2 augustus 2030 aan de eisen en verplichtingen van deze verordening te voldoen.
▼B
3.
Aanbieders van AI-modellen voor algemene doeleinden die vóór 2 augustus 2025 in de handel zijn gebracht, ondernemen de nodige stappen om uiterlijk op 2 augustus 2027 aan de verplichtingen van deze verordening te voldoen.
▼M1
4.
Aanbieders van AI-systemen, met inbegrip van AI-systemen voor algemene doeleinden, die synthetische audio-, beeld-, video- of tekstinhoud genereren en vóór 2 augustus 2026 in de handel zijn gebracht, nemen de nodige stappen om uiterlijk op 2 december 2026 aan artikel 50, lid 2, te voldoen.
▼B
```

### eu-ai-act-regulation-2024-1689 p-d74437c90f0ce84590a81d82 (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 112
Evaluatie en toetsing
1.
De Commissie beoordeelt vanaf de inwerkingtreding van deze verordening en tot het einde van de in artikel 97 vermelde periode van de bevoegdheidsdelegatie eenmaal per jaar of de lijst van bijlage III en de lijst van de verboden AI-praktijken in artikel 5 moeten worden gewijzigd. De Commissie deelt de bevindingen van die beoordeling mee aan het Europees Parlement en de Raad.
2.
Uiterlijk op 2 augustus 2028 en vervolgens om de vier jaar verricht de Commissie een evaluatie en brengt zij verslag uit bij het Europees Parlement en de Raad over het volgende:
a)
de noodzaak om bestaande gebiedsrubrieken uit te breiden of nieuwe gebiedsrubrieken toe te voegen aan bijlage III;
b)
wijzigingen van de lijst van AI-systemen die aanvullende transparantiemaatregelen vereisen krachtens artikel 50;
c)
wijzigingen ter verbetering van de doeltreffendheid van het toezicht- en governancesysteem.
3.
Uiterlijk op 2 augustus 2029 en vervolgens om de vier jaar dient de Commissie bij het Europees Parlement en de Raad een verslag in over de evaluatie en de toetsing van deze verordening. Het verslag bevat een beoordeling van de structuur van de handhaving en de eventuele noodzaak van een Agentschap van de Unie om vastgestelde tekortkomingen op te lossen. Op basis van de bevindingen gaat dat verslag indien passend vergezeld van een voorstel tot wijziging van deze verordening. De verslagen worden openbaar gemaakt.
4.
In de in lid 2 bedoelde verslagen wordt specifieke aandacht besteed aan het volgende:
a)
de status van de financiële, technische en personele middelen van de nationale bevoegde autoriteiten teneinde de hun krachtens deze verordening toegewezen taken doeltreffend uit te voeren;
b)
de stand van zaken wat betreft sancties, met name administratieve geldboeten als bedoeld in artikel 99, lid 1, die door lidstaten zijn toegepast wegens inbreuken op deze verordening;
```

### eu-ai-act-regulation-2024-1689 p-4e428ce07092f67101cb9e4e (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
b)
de lijst van verboden praktijken als vastgelegd in artikel 5, en
c)
de lijst van AI-systemen die aanvullende transparantieverplichtingen met zich meebrengen op grond van artikel 50.
12.
Elke wijziging van deze verordening op grond van lid 10, of relevante gedelegeerde handelingen of uitvoeringshandelingen, die betrekking heeft op sectorale harmonisatie-wetgeving van de Unie zoals vermeld in bijlage I, afdeling B, wordt rekening gehouden met de regelgevingsspecificaties van elke sector, met de bestaande mechanismen voor governance, conformiteitsbeoordeling en handhaving en met de autoriteiten die daarin zijn vastgesteld.
13.
Uiterlijk op 2 augustus 2031 voert de Commissie een beoordeling uit van de handhaving van deze verordening en brengt hierover verslag uit aan het Europees Parlement, de Raad en het Europees Economisch en Sociaal Comité, waarbij de eerste jaren van toepassing van deze verordening worden meegenomen. Op basis van de bevindingen gaat dit verslag, indien van toepassing, vergezeld van een voorstel tot wijziging van deze verordening met betrekking tot de handhavingsstructuur en de behoefte aan een agentschap van de Unie om eventueel vastgestelde tekortkomingen op te lossen.
```

### eu-ai-act-regulation-2024-1689 p-6abc0547ec41fe9c00919b55 (cited by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
Artikel 113
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
Zij is van toepassing met ingang van 2 augustus 2026.
Evenwel zijn:
▼M1
a)
de hoofdstukken I en II van toepassing met ingang van 2 februari 2025, met uitzondering van artikel 5, lid 1, eerste alinea, punten b bis) en b ter), en artikel 5, leden 1 bis en lid 1 ter, die van toepassing zijn met ingang van 2 december 2026;
▼B
b)
hoofdstuk III, afdeling 4, hoofdstuk V, hoofdstuk VII en hoofdstuk XII en artikel 78 van toepassing met ingang van 2 augustus 2025, met uitzondering van artikel 101;
▼M1
c)
hoofdstuk III, de afdelingen 1, 2 en 3, met uitzondering van artikel 6, lid 5, van toepassing met ingang van:
i)
2 december 2027 voor wat betreft AI-systemen die op grond van artikel 6, lid 2, en bijlage III als AI-systemen met een hoog risico zijn aangemerkt, en
ii)
2 augustus 2028 voor wat betreft AI-systemen die op grond van artikel 6, lid 1, en bijlage I als AI-systemen met een hoog risico zijn aangemerkt;.
▼M1
d)
```

### eu-ai-act-regulation-2024-1689 p-222f08e18c23360bf25d3be9 (context by lk-365466c1-95d4-4fc3-b767-308cda1cfd43)

```text
de artikelen 102 tot en met 110 van toepassing met ingang van 27 juli 2026.
▼B
Deze verordening is verbindend in al haar onderdelen en is rechtstreeks toepasselijk in elke lidstaat.
BIJLAGE I
Lijst van harmonisatiewetgeving van de Unie
Afdeling A — Lijst van harmonisatiewetgeving van de Unie op basis van het nieuwe wetgevingskader
▼M1 —————
▼B
2. Richtlijn 2009/48/EG van het Europees Parlement en de Raad van 18 juni 2009 betreffende de veiligheid van speelgoed (PB L 170 van 30.6.2009, blz. 1)
3. Richtlijn 2013/53/EU van het Europees Parlement en de Raad van 20 november 2013 betreffende pleziervaartuigen en waterscooters en tot intrekking van Richtlijn 94/25/EG (PB L 354 van 28.12.2013, blz. 90)
4. Richtlijn 2014/33/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake liften en veiligheidscomponenten voor liften (PB L 96 van 29.3.2014, blz. 251)
5. Richtlijn 2014/34/EU van het Europees Parlement en de Raad van 26 februari 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake apparaten en beveiligingssystemen bedoeld voor gebruik op plaatsen waar ontploffingsgevaar kan heersen (PB L 96 van 29.3.2014, blz. 309)
6. Richtlijn 2014/53/EU van het Europees Parlement en de Raad van 16 april 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van radioapparatuur en tot intrekking van Richtlijn 1999/5/EG (PB L 153 van 22.5.2014, blz. 62)
7. Richtlijn 2014/68/EU van het Europees Parlement en de Raad van 15 mei 2014 betreffende de harmonisatie van de wetgevingen van de lidstaten inzake het op de markt aanbieden van drukapparatuur (PB L 189 van 27.6.2014, blz. 164)
8. Verordening (EU) 2016/424 van het Europees Parlement en de Raad van 9 maart 2016 betreffende kabelbaaninstallaties en tot intrekking van Richtlijn 2000/9/EG (PB L 81 van 31.3.2016, blz. 1)
9. Verordening (EU) 2016/425 van het Europees Parlement en de Raad van 9 maart 2016 betreffende persoonlijke beschermingsmiddelen en tot intrekking van Richtlijn 89/686/EEG van de Raad (PB L 81 van 31.3.2016, blz. 51)
10. Verordening (EU) 2016/426 van het Europees Parlement en de Raad van 9 maart 2016 betreffende gasverbrandingstoestellen en tot intrekking van Richtlijn 2009/142/EG (PB L 81 van 31.3.2016, blz. 99)
11. Verordening (EU) 2017/745 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen, tot wijziging van Richtlijn 2001/83/EG, Verordening (EG) nr. 178/2002 en Verordening (EG) nr. 1223/2009, en tot intrekking van Richtlijnen 90/385/EEG en 93/42/EEG van de Raad (PB L 117 van 5.5.2017, blz. 1)
12. Verordening (EU) 2017/746 van het Europees Parlement en de Raad van 5 april 2017 betreffende medische hulpmiddelen voor in-vitrodiagnostiek en tot intrekking van Richtlijn 98/79/EG en Besluit 2010/227/EU van de Commissie (PB L 117 van 5.5.2017, blz. 176)
Afdeling B — Lijst van andere harmonisatiewetgeving van de Unie
```

### dangerous-goods-royal-decree-2009 p-50a4bdcabe1390aa0f0b03c6 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
3.3.2. Op de achterkant van elk tank- of batterijvoertuig (wagen, oplegger of aanhangwagen) moeten volgende gegevens aangebracht worden : de naam of de kenletters van de ondernemer en het telefoonnummer van de ondernemer of van het kantoor der firma, die bij ongeval moet verwittigd worden.
De letters en cijfers van deze aanduidingen moeten ten minste 7 cm hoog en 1 cm breed zijn.
3.4. Tanks uit kunststof
De door hoofdstuk 6.9 van het RID en van het ADR beoogde tanks uit kunststof, waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.4.1. De bepalingen van de punten 3.1.2, 3.2 en 3.3 van onderhavige bijlage gelden ook voor kunststoftanks.
3.4.2. Bij de beproevingen van atmosferische tanks uit gewapende kunststof mag gebruik gemaakt worden van hydraulische druk of van druk uitgeoefend met behulp van een luchtkussen, maar niet van luchtdruk.
3.5 Voor de bouw volgens een goedkeuringscertificaat afgeleverd door een der erkende instellingen bedoeld in artikel 17 van dit besluit, dient de fabrikant een vergunning te bekomen van die erkende instelling alvorens de bouw van de tank aan te vatten.
3.5.1. Om deze vergunning te verkrijgen moet hij de hiernavolgende documenten indienen bij die instelling.
3.5.1.1. Een fabricageschema dat op zijn minst de volgende inlichtingen bevat :
- het goedkeuringsnummer van het prototype;
- de afmetingen van de tank;
en voor vaste tanks :
- de afmetingen van het chassis;
- het bevestigingssysteem van de tank(s) op het chassis;
- de ligging van het zwaartepunt van de tankwagon, de tankoplegger of de tankaanhangwagen.
3.5.1.2. Een inlichtingsfiche die o.m. de volgende gegevens bevat :
- de lijst, de plaatsing en de bescherming van de gebruikte uitrustingen;
- de mechanische eigenschappen en de dikte van de basisfabricagematerialen.
- de tank-code en, in voorkomend geval, de aard van de te vervoeren producten.
3.5.1.3. De goedkeuringsattesten betreffende de lasmethoden.
```

### dangerous-goods-royal-decree-2009 p-7dadd6773e21a31e2d23a387 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
3.5.1.4. Geldige bekwaamheidsverklaringen van de lassers.
3.5.2. De erkende instelling gaat na of het constructieplan in overeenstemming is met het goedkeuringscertificaat en beantwoordt aan de reglementering. Indien dit het geval is verleent ze de toelating voor constructie.
3.5.3. De voorafgaande bepalingen van 3.5 zijn niet van toepassing op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur.
4. VEILIGHEIDSUITRUSTING
De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :
4.1 Brandblusapparaten
1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR.
2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar.
3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden.
4.2 Hoofdschakelaar
De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram.
5. CONSTRUCTIE EN GOEDKEURING VAN VOERTUIGEN
Voor de voertuigen ingeschreven in België mogen de schokbrekers bij tankvoertuigen niet rechtstreeks aan de tank bevestigd zijn.
6. PRECISERINGEN
6.1. De gemachtigde van de Minister kan zo nodig via richtlijnen de uitvoeringsdetails preciseren van de bepalingen die betrekking hebben op deze bijlage.
Gezien om te worden gevoegd bij Ons besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke stoffen, met uitzondering van ontplofbare en radioactieve stoffen.
----------
(1)<KB 2012-02-17/02, art. 9, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 19, 003; Inwerkingtreding : 01-02-2014>
Art. N_VLAAMS_GEWEST.
```

### dangerous-goods-royal-decree-2009 p-d35b50fc5a1a962ec0f0db1d (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b)

```text
Bijlage.
Preciseringen met betrekking tot de bepalingen van het RID en van het ADR.
1. TOEZICHT OP DE VERVAARDIGING, RECONSTRUCTIE OF RECONDITIONERING VAN VERPAKKINGEN, IBC'S EN GROTE VERPAKKINGEN
1.1. Het toezicht op de vervaardiging, reconstructie of reconditionering :
- van de door de hoofding van hoofdstukken 6.1 en 6.3 van het RID en van het ADR beoogde verpakkingen;
- van de door de hoofding van hoofdstuk 6.5 van het RID en van het ADR beoogde IBC's;
- van de door de hoofding van hoofdstuk 6.6 van het RID en van het ADR beoogde grote verpakkingen,
die van een in België afgeleverd UN-, RID/ADR- of reconditioneringskenmerk voorzien worden, bestaat uit de interne inspectie, uitgeoefend door de fabrikant, en het extern toezicht, uitgeoefend door een door de Minister erkende instelling.
1.2. De interne inspectie wordt in overeenstemming met de instructies van de gemachtigde van de Minister uitgevoerd en bestaat uit de initiële controle, de fabricagecontrole, de eindcontrole en het optekenen van de resultaten.
1.2.1. Bij de initiële controle, vóór de vervaardiging, reconstructie of reconditionering, moet men er zich van vergewissen dat de grondstof, de voorwerpen en de andere materialen die gaan gebruikt worden overeenstemmen met die welke bij de prototypekeuring gebruikt werden.
1.2.2. De fabricagecontrole bestaat uit :
- het testen van de vervaardigings-, reconstructie-, reconditionerings- en controle-installaties met verloren stalen bij het opstarten van de vervaardiging, reconstructie of reconditionering en telkens wanneer de uitrusting aangepast wordt;
- controles op het proces en op het eindproduct tijdens de vervaardiging, reconstructie of reconditionering.
1.2.3. Als eindcontrole worden de verpakkingen, IBC's of grote verpakkingen na de vervaardiging, reconstructie of reconditionering geïnspecteerd. Iedere IBC en iedere grote verpakking moet afzonderlijk geschouwd worden voor hij in gebruik wordt genomen.
De dichtheidsbeproeving voorafgaand aan de ingebruikname van de IBC's wordt door de fabrikant verricht.
1.2.4. De resultaten van de interne inspectie worden opgetekend en blijven gedurende ten minste vijf jaar bewaard.
1.2.5. De interne inspectie moet door competent personeel uitgeoefend worden.
1.2.6. De fabrikant moet over de vereiste installaties beschikken om de interne inspectie uit te voeren.
1.3. Het extern toezicht bestaat enerzijds uit steekproeven om de overeenstemming met het prototype te controleren, en anderzijds uit de supervisie over de interne inspectiedienst van de fabrikant. Dit toezicht vindt minstens één keer per jaar onaangekondigd plaats per vervaardigings-, reconstructie- of reconditioneringsatelier.
1.4. Maatregelen in geval van tekortkoming
```

### dangerous-goods-royal-decree-2009 p-c7d65d335fca8db241320c1c (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
1° op de tanks die uitsluitend binnenlands vervoer verrichten van :
- stoffen van de klasse 3 met een vlampunt groter dan 23 °C en kleiner dan of gelijk aan 60 °C, zonder nevengevaren;
- stoffen van [2 UN-nummer]2 1202 met een vlampunt groter dan 60 °C en kleiner dan of gelijk aan 100 °C;
- stoffen van UN-nummers 3256 en 3257.
2° op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur en die voldoen aan een van de in paragraaf 6.8.2.6 of 6.8.3.6 van het ADR vermelde normen;
3° op de tanks waarvan de uitrusting ontworpen werd overeenkomstig één van de in paragraaf 6.8.2.6 van het ADR vermelde normen met betrekking op de uitrusting.
3.2.2. Bescherming van de uitrustingen
Bij de vaste tanks wordt aangenomen dat aan de eisen van paragraaf 6.8.2.2.1 van het ADR betreffende de bescherming van de uitrustingen tegen de risico's van afrukking of beschadiging is voldaan indien de structuur- en dienstuitrustingen die rechtstreeks op de houder zijn bevestigd op de volgende plaatsen aangebracht worden :
- aan de onderkant van de houder, in een sector die reikt over een hoek van 60° aan weerszijden van zijn onderste beschrijvende rechte;
- aan de bovenkant van de houder, in een sector die reikt over een hoek van 30° aan weerszijden van zijn bovenste beschrijvende rechte, indien een bescherming het (of de) toebehoren volledig omsluit; de hoogte van deze bescherming moet groter zijn dan die van het (of de) te beschermen toebehoren en de bescherming mag niet vervormen door de inwerking van het totaal gewicht van het voertuig en zijn nuttige last, in omgekantelde stand;
- op de achterste en voorste wand van de houder, buiten de welvingsstraal en de rechte rand; elk deel van de uitrusting op de achterwand van de houder moet zich ten minste 10 cm vóór het achterste punt van de schokbreker bevinden.
Voor elk ander constructietype moeten de erkende instellingen zich er vooraf mee akkoord verklaren, na er zich van vergewist te hebben dat aan de vereisten van 6.8.2.2.1 van het ADR is voldaan.
3.3. Kenmerken
De kenmerken en opschriften op de tanks waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.3.1. Het kenplaatje van tank- of batterijvoertuigen moet gemakkelijk waarneembaar en leesbaar zijn voor een waarnemer die op de grond staat.
3.3.2. Op de achterkant van elk tank- of batterijvoertuig (wagen, oplegger of aanhangwagen) moeten volgende gegevens aangebracht worden : de naam of de kenletters van de ondernemer en het telefoonnummer van de ondernemer of van het kantoor der firma, die bij ongeval moet verwittigd worden.
De letters en cijfers van deze aanduidingen moeten ten minste 7 cm hoog en 1 cm breed zijn.
3.4. Tanks uit kunststof
De door hoofdstuk 6.9 [3 en 6.13]3 van het RID en van het ADR beoogde tanks uit kunststof, waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.4.1. De bepalingen van de punten 3.1.2, 3.2 en 3.3 van onderhavige bijlage gelden ook voor kunststoftanks.
```

### dangerous-goods-royal-decree-2009 p-56c93f79c554b915537ef928 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
3.4.2. Bij de beproevingen van atmosferische tanks uit gewapende kunststof mag gebruik gemaakt worden van hydraulische druk of van druk uitgeoefend met behulp van een luchtkussen, maar niet van luchtdruk.
3.5 Voor de bouw volgens een goedkeuringscertificaat afgeleverd door een der erkende instellingen bedoeld in artikel 17 van dit besluit, dient de fabrikant een vergunning te bekomen van die erkende instelling alvorens de bouw van de tank aan te vatten.
3.5.1. Om deze vergunning te verkrijgen moet hij de hiernavolgende documenten indienen bij die instelling.
3.5.1.1. Een fabricageschema dat op zijn minst de volgende inlichtingen bevat :
- het goedkeuringsnummer van het prototype;
- de afmetingen van de tank;
en voor vaste tanks :
- de afmetingen van het chassis;
- het bevestigingssysteem van de tank(s) op het chassis;
- de ligging van het zwaartepunt van de tankwagon, de tankoplegger of de tankaanhangwagen.
3.5.1.2. Een inlichtingsfiche die o.m. de volgende gegevens bevat :
- de lijst, de plaatsing en de bescherming van de gebruikte uitrustingen;
- de mechanische eigenschappen en de dikte van de basisfabricagematerialen.
- de tank-code en, in voorkomend geval, de aard van de te vervoeren producten.
3.5.1.3. De goedkeuringsattesten betreffende de lasmethoden.
3.5.1.4. Geldige bekwaamheidsverklaringen van de lassers.
3.5.2. De erkende instelling gaat na of het constructieplan in overeenstemming is met het goedkeuringscertificaat en beantwoordt aan de reglementering. Indien dit het geval is verleent ze de toelating voor constructie.
3.5.3. De voorafgaande bepalingen van 3.5 zijn niet van toepassing op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur.
4. VEILIGHEIDSUITRUSTING
De veiligheidsuitrusting, bij vervoer verricht door middel van voertuigen ingeschreven in België, is onderworpen aan de hieronder voorziene modaliteiten :
```

### dangerous-goods-royal-decree-2009 p-e7b68433930361105849a232 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
4.1 Brandblusapparaten
1° De brandblusapparaten, voorgeschreven door afdeling 8.1.4. van het ADR, moeten bovendien voorzien zijn van het gelijkvormigheidsmerkteken BENOR V of van een gelijkvormigheidsmerkteken dat erkend is door een andere lidstaat van de Europese Unie of door een land van de Europese Vrijhandelsassociatie dat partij is bij de overeenkomst betreffende de Europese Economische Ruimte en het ADR.
2° de brandblusapparaten voorzien van het gelijkvormigheidsmerkteken BENOR V hebben een uiterste geldigheidsdatum die gelijk is aan de fabricatiedatum vermeerderd met vijf jaar.
3° de brandblusapparaten, bedoeld in afdeling 8.1.4.1 a) van het ADR, moeten zich in de cabine binnen het bereik van de bestuurder bevinden.
4.2 Hoofdschakelaar
De plaats van de bedieningen van de hoofdschakelaar moet duidelijk aangegeven zijn met het tweetalig opschrift : HOOFDSCHAKELAAR-INTERRUPTEUR' of door een duidelijk pictogram.
5. CONSTRUCTIE EN GOEDKEURING VAN VOERTUIGEN
Voor de voertuigen ingeschreven in België mogen de schokbrekers bij tankvoertuigen niet rechtstreeks aan de tank bevestigd zijn.
6. PRECISERINGEN
6.1. De gemachtigde van de Minister kan zo nodig via richtlijnen de uitvoeringsdetails preciseren van de bepalingen die betrekking hebben op deze bijlage.
Gezien om te worden gevoegd bij Ons besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke stoffen, met uitzondering van ontplofbare en radioactieve stoffen.
----------
(1)<KB 2012-02-17/02, art. 9, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 19, 003; Inwerkingtreding : 01-02-2014>
(3)<BVR 2023-06-02/03, art. 3, 019; Inwerkingtreding : 07-07-2023>
Art. N_BRUSSELS_HOOFDSTEDELIJK_GEWEST.[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-3e564a067acfabc3a7d7e47a (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Handtekening
Gegeven te Brussel, 28 juni 2009.
ALBERT
Van Koningswege :
De Eerste Minister,
H. VAN ROMPUY
De Vice-Eerste Minister en Minister van Financiën en Institutionele Hervormingen,
D. REYNDERS
De Minister van Binnenlandse Zaken,
G. DE PADT
De Staatssecretaris voor Mobiliteit,
E. SCHOUPPE
```

### dangerous-goods-royal-decree-2009 p-2a7737000c85e1d7ef2c28f7 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied
```

### dangerous-goods-royal-decree-2009 p-79996dc48743b4ef480cbd57 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b)

```text
Artikel 1.[3 Le présent arrêté transpose partiellement la Directive 2008/68/CE du Parlement européen et du Conseil du 24 septembre 2008 relative au transport intérieur des marchandises dangereuses, modifiée par les Directives 2010/61/UE de la Commission du 2 septembre 2010, 2012/45/UE de la Commission du 3 décembre 2012, 2014/103/UE de la Commission du 21 novembre 2014 et 2016/2309 de la Commission du 16 décembre 2016 . ]3
Voor de toepassing van dit besluit wordt verstaan onder :
1° " ADR " : het Europese verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg, ondertekend te Genève op 30 september 1957, als gewijzigd;
2° " RID " : het reglement betreffende het internationaal vervoer van gevaarlijke goederen per spoor, als opgenomen in bijlage C bij het Verdrag betreffende het internationale spoorwegvervoer (COTIF), gesloten te Vilnius op 3 juni 1999, als gewijzigd;
3° " voertuig " : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;
4° " wagon " : spoorvoertuig zonder eigen aandrijving dat op eigen wielen op rails rijdt en wordt gebruikt voor het vervoer van goederen;
5° " Minister " : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort;
6° [2 "Gemachtigde van de minister" : de directeur-generaal van het directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer voor wat betreft de toepassing van de voorschriften van het ADR - de directeur van de nationale veiligheidsinstantie van de spoorwegen voor wat betreft de toepassing van de voorschriften van het RID;]2
7° " klassen " : de klassen van gevaarlijke goederen opgesomd in paragraaf 2.1.1.1 van het RID en het ADR;
8° [2 "UN-nummer" : het uit vier cijfers bestaande identificatienummer van de gevaarlijke goederen overeenkomstig de "Model Regulations", opgenomen als bijlage bij de "Recommendations on the Transport of Dangerous Goods", gepubliceerd door de Verenigde Naties, in zijn meest recente uitgave;]2
9° [1 gevaarlijke goederen " : de in paragraaf 1.2.1 van het RID en het ADR als dusdanig gedefinieerde goederen die behoren tot de klassen 2, 3 behalve [2 UN-nummers]2 1204, 2059, 3343, 3357 en 3064, 4.1 behalve UNO-nummers 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 en 3344, 4.2, 4.3, 5.1 behalve [2 UN-nummers]2 1942, 2067, 2426 en 3375, 5.2, 6.1, 6.2, 8 en 9 behalve [2 UN-nummer]2 3268.]1
10° " verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, [1 vacuümtank voor afvalstoffen]1 vaste tank, afneembare tank, mobiele tank, tankcontainer, wissellaadtank, transporteenheid, batterijvoertuig " : verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, vaste tank, afneembare tank, mobiele tank, tankcontainer, transporteenheid, batterijvoertuig gedefinieerd in afdeling 1.2.1 van het RID en het ADR;
11° " bevoegde overheid " voor de toepassing van de voorschriften van het RID en het ADR : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort, zijn gemachtigde of elke andere instantie die uitdrukkelijk aangeduid is voor een bijzonder geval.
----------
(1)<KB 2012-02-17/02, art. 6, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 15, 003; Inwerkingtreding : 01-02-2014>
(3)<BESL 2017-11-16/19, art. 2, 008; Inwerkingtreding : 11-01-2018>
Art. 1_WAALS_GEWEST.
[9 Bij dit besluit wordt Richtlijn 2008/68/EG van het Europees Parlement en de Raad van 24 september 2008 betreffende het vervoer van gevaarlijke goederen over land, gewijzigd bij de Richtlijnen 2010/61/EU van de Commissie van 2 september 2010, 2012/45/EU van de Commissie van 3 december 2012, 2014/103/EU van de Commissie van 21 november 2014, 2016/2309/EU van de Commissie van 16 december 2016, 2018/217 van de Commissie van 31 januari 2018, 2018/1846/EU van de Commissie van 23 november 2018, 2020/1833/EU van de Commissie van 2 oktober 2020, 2022/2407/EU van de Commissie van 20 september 2022 en 2025/149/EU van de Commissie van 15 november 2024, gedeeltelijk omgezet.]9
Voor de toepassing van dit besluit wordt verstaan onder :
```

### dangerous-goods-royal-decree-2009 p-e124f3e87a65da328fe6b514 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b)

```text
1° " ADR " : het Europese verdrag betreffende het internationaal vervoer van gevaarlijke goederen over de weg, ondertekend te Genève op 30 september 1957, als gewijzigd;
2° " RID " : het reglement betreffende het internationaal vervoer van gevaarlijke goederen per spoor, als opgenomen in bijlage C bij het Verdrag betreffende het internationale spoorwegvervoer (COTIF), gesloten te Vilnius op 3 juni 1999, als gewijzigd;
3° " voertuig " : ieder voor deelname aan het wegverkeer bestemd motorvoertuig op ten minste vier wielen met een door de constructie bepaalde maximumsnelheid van meer dan 25 kilometer per uur, alsmede iedere aanhangwagen, met uitzondering van voertuigen die zich op rails voortbewegen, mobiele machines en landbouw- en bosbouwtrekkers, mits deze bij het vervoer van gevaarlijke goederen met een snelheid van niet meer dan 40 kilometer per uur rijden;
4° " wagon " : spoorvoertuig zonder eigen aandrijving dat op eigen wielen op rails rijdt en wordt gebruikt voor het vervoer van goederen;
5° " Minister " : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort;
6° [2 "Gemachtigde van de minister" : de directeur-generaal van het directoraat-generaal Wegvervoer en Verkeersveiligheid van de Federale Overheidsdienst Mobiliteit en Vervoer voor wat betreft de toepassing van de voorschriften van het ADR - de directeur van de nationale veiligheidsinstantie van de spoorwegen voor wat betreft de toepassing van de voorschriften van het RID;]2
7° " klassen " : de klassen van gevaarlijke goederen opgesomd in paragraaf 2.1.1.1 van het RID en het ADR;
8° [2 "UN-nummer" : het uit vier cijfers bestaande identificatienummer van de gevaarlijke goederen overeenkomstig de "Model Regulations", opgenomen als bijlage bij de "Recommendations on the Transport of Dangerous Goods", gepubliceerd door de Verenigde Naties, in zijn meest recente uitgave;]2
9° [1 gevaarlijke goederen " : de in paragraaf 1.2.1 van het RID en het ADR als dusdanig gedefinieerde goederen die behoren tot de klassen 2, 3 behalve [2 UN-nummers]2 1204, 2059, 3343, 3357 en 3064, 4.1 behalve UNO-nummers 1310, 1320, 1321, 1322, 1336, 1337, 1344, 1347, 1348, 1349, 1354, 1355, 1356, 1357, 1517, 1571, 2852, 2907, 2555, 2556, 2557, 3317, 3319 en 3344, 4.2, 4.3, 5.1 behalve [2 UN-nummers]2 1942, 2067, 2426 en 3375, 5.2, 6.1, 6.2, 8 en 9 behalve [2 UN-nummer]2 3268.]1
10° " verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, [1 vacuümtank voor afvalstoffen]1 vaste tank, afneembare tank, mobiele tank, tankcontainer, wissellaadtank, transporteenheid, batterijvoertuig " : verpakking, houder, IBC (grote houder voor losgestort vervoer), grote verpakking, MEGC, tank, tankwagon, batterijwagon, vaste tank, afneembare tank, mobiele tank, tankcontainer, transporteenheid, batterijvoertuig gedefinieerd in afdeling 1.2.1 van het RID en het ADR;
11° " bevoegde overheid " voor de toepassing van de voorschriften van het RID en het ADR : de Minister of de Staatssecretaris tot wiens bevoegdheid het vervoer van gevaarlijke goederen over land behoort, zijn gemachtigde of elke andere instantie die uitdrukkelijk aangeduid is voor een bijzonder geval.
----------
(1)<KB 2012-02-17/02, art. 6, 002; Inwerkingtreding : 02-03-2012>
(2)<KB 2013-12-21/53, art. 15, 003; Inwerkingtreding : 01-02-2014>
(3)<BWG 2015-12-03/31, art. 2, 006; Inwerkingtreding : 20-01-2016>
(4)<BWG 2017-10-26/05, art. 2, 009; Inwerkingtreding : 13-11-2017>
(5)<BWG 2018-06-14/09, art. 2, 012; Inwerkingtreding : 07-07-2018>
(6)<BWG 2019-05-23/37, art. 2, 014; Inwerkingtreding : 23-08-2019>
(7)<BWG 2021-12-03/04, art. 1, 017; Inwerkingtreding : 13-12-2021>
(8)<BWG 2023-12-14/27, art. 1, 020; Inwerkingtreding : 29-01-2024>
```

### dangerous-goods-royal-decree-2009 p-a1dbf4944843b308df60975e (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
(5)<BVR 2017-12-01/07, art. 2, 010; Inwerkingtreding : 18-12-2017>
(6)<BVR 2018-06-22/03, art. 2, 011; Inwerkingtreding : 03-07-2018>
(7)<BVR 2019-06-07/17, art. 6, 015; Inwerkingtreding : 29-09-2019>
(8)<BVR 2021-06-04/17, art. 3, 016; Inwerkingtreding : 04-07-2021>
(9)<BVR 2023-06-02/03, art. 2, 019; Inwerkingtreding : 07-07-2023>
(10)<BVR 2025-06-20/01, art. 4, 021; Inwerkingtreding : 05-07-2025>
Art. 1_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
<Opgeheven bij BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-496b504088b9721cfc25943c (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Art. 2. Tenzij uitdrukkelijk anders wordt bepaald, zijn de bepalingen van dit besluit zowel van toepassing op nationaal vervoer als op internationaal vervoer van gevaarlijke goederen over de weg of het spoor, met inbegrip van het laden en lossen, de overbrenging van of naar een andere vervoersmodaliteit en de noodzakelijke stops tijdens het vervoer.
De bepalingen van dit besluit zijn niet van toepassing op het vervoer van gevaarlijke goederen :
- door voertuigen of wagons die eigendom zijn van of onder de verantwoordelijkheid vallen van de strijdkrachten;
- dat volledig binnen een afgesloten gebied plaatsvindt.
De bijlage bij dit besluit voorziet bepalingen inzake :
- de bouw en periodieke keuring van houders;
- de bouw van tanks en voertuigen;
- de uitrusting van de voertuigen.
Art. 2_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8cb819e0ac95dc04f85b4f63 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Art. 3. De Minister of de gemachtigde van de Minister kan voor het nationale en internationale vervoer van gevaarlijke goederen specifieke veiligheidsvoorschriften instellen met betrekking tot :
- het vervoer van gevaarlijke goederen met voertuigen of wagons, voor zover dit niet onder het toepassingsgebied van dit besluit valt;
- voor zover van toepassing, het gebruik van voorgeschreven routes, of het gebruik van voorgeschreven vormen van vervoer;
- specifieke voorschriften voor het vervoer van gevaarlijke goederen met personentreinen.
Deze beslissing wordt gemotiveerd en zowel aan de betrokken gewestregeringen, als aan de Europese Commissie meegedeeld.
Art. 3_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK II. - Algemene bepalingen
HOOFDSTUK II. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-aa7aa9fcd7e0706ae4dfb2ab (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Art. 11. De gemachtigde van de Minister kan een overeenkomstig artikel 8 of 9 verleende afwijking uitbreiden, mits voorafgaand akkoord door de Europese Commissie.
Art. 11_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-7fcaf31f04180a26cedb3ea0 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Art. 12. De gemachtigde van de Minister kan, bij wijze van uitzondering en mits de veiligheid niet in gevaar komt, individuele vergunningen verlenen voor transporten van gevaarlijke goederen op Belgisch grondgebied die krachtens dit besluit zijn verboden, of erin toestemmen dat deze transporten onder andere dan in dit besluit vastgestelde voorwaarden plaatsvinden, op voorwaarde dat deze transporten duidelijk zijn gedefinieerd en van tijdelijke aard zijn.
Art. 12_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-9cc158736a084b65009435fe (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Art. 13. Als een transport wordt verricht met toepassing van een afwijking die werd verleend overeenkomstig dit hoofdstuk dient een kopij van de toestemming tot afwijking bij het transportdocument te worden gevoegd.
Art. 13_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-8bfbead62ae3427342db6738 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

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
Dossiernummer : 2009062801
Naar boven
Naar boven
```

### dangerous-goods-royal-decree-2009 p-8bd8bf993a47b99be8c73b6c (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Titel
2009014168
28 JUNI 2009. - [Koninklijk besluit betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen] (NOTA: De bepalingen met betrekking tot het vervoer van gevaarlijke goederen per spoor van het koninklijk besluit van 28 juni 2009 betreffende het vervoer via de weg of per spoor van gevaarlijke goederen, met uitzondering van ontplofbare en radioactieve stoffen worden opgeheven door KB 2017-11-02/09, art. 28; Inwerkingtreding : 07-12-2017) <KB 2013-12-21/53, art. 14, 003; Inwerkingtreding : 01-02-2014> (NOTA : Raadpleging van vroegere versies vanaf 30-06-2009 en tekstbijwerking tot 27-11-2025)
Bron: Mobiliteit en Vervoer
Publicatie: 30 juni 2009
Nummer: 2009014168
bladzijde: 45048
Dossiernummer: 2009-06-28/01
Inwerkingtreding : 10 juli 2009
Erratum :Publicatie van 27 mei 2011, nummer 2011014135, bladzijde 31700 beeld van de officiële publicatie
Deze tekst heeft de volgende teksten gewijzigd:
1998014336 2003014060
21 gearchiveerde versies
31 uitvoeringbesluiten
```

### dangerous-goods-royal-decree-2009 p-3252b7eadadc47d00f15566c (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied
```

### dangerous-goods-royal-decree-2009 p-901b7b3a0766f08a91da8e36 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Art. 15. De lijsten met afwijkingen die werden toegestaan door de gemachtigde van de Minister op basis van de artikelen 8, 9 of 14 worden als uittreksel gepubliceerd in het Belgisch Staatsblad.
Art. 15_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK V. - Plichten van de betrokkenen
HOOFDSTUK V. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-826fa182177189b5be79d432 (cited by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Art. 16.Het is de verzender, de commissionair-expediteur, de vervoerscommissionair, de vervoerder en de bestuurder van het voertuig verboden gevaarlijke goederen te laden, te vervoeren, te doen laden of te doen vervoeren indien het vervoer niet voldoet aan de bepalingen van het RID of het ADR en van dit besluit.
De eventuele commissionairs-expediteurs en de vervoerscommissionairs zijn onderworpen aan dezelfde verplichtingen als de verzender.
Wanneer de goederen bij de fabrikant of bij de handelaar zelf worden geladen, is deze eveneens onderworpen aan de voorschriften van paragraaf 1.4.2.1.1 van het RID en het ADR die op de verzender toepasselijk zijn.
De verzender moet zich ervan vergewissen dat het vervoerdocument aan de eisen van paragraaf 5.4.1. van het RID en het ADR beantwoordt.
[1 De onderneming moet de opleidingsgeschiedenis van de werknemer zoals bepaald in paragrafen 1.3.3 en 1.10.2.4 van het RID en het ADR bijhouden gedurende een periode van minimum vijf jaar en ter beschikking houden van de werknemer en de bevoegde overheid.]1
----------
(1)<KB 2012-02-17/02, art. 8, 002; Inwerkingtreding : 02-03-2012>
Art. 16_BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
HOOFDSTUK VI. - Erkenning van instellingen
HOOFDSTUK VI. BRUSSELS_HOOFDSTEDELIJK_GEWEST. [1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-d631ed0d495f6858076b7ea0 (context by lk-690a723d-dc8a-470b-8e7a-986243575fa6, lk-7444bf85-ee22-4fc8-bee0-4b09f7f8772b, lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
Art. 17. De Minister erkent de instellingen die gemachtigd zijn om de goedkeuringen, homologaties, technische keuringen, beproevingen, controles, nazichten, inspecties, proeven, overeenstemmingsbeoordelingen uit te voeren en toezicht op de interne inspectiedienst uit te oefenen die in het RID en het ADR zijn voorgeschreven.
Art. 17_BRUSSELS_HOOFDSTEDELIJK_GEWEST.
[1 ...]1
----------
(1)<BESL 2022-09-22/08, art. 30, 018; Inwerkingtreding : 27-10-2022>
```

### dangerous-goods-royal-decree-2009 p-db445167a0cff795209c0b32 (cited by lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
- het type;
- de uiterst toegelaten werkingsvoorwaarden (druk, temperatuur,...).
Deze gegevens dienen leesbaar te zijn nadat de uitrusting gemonteerd is.
Ze mogen desnoods op een plaatje geplaatst worden dat aan corrosie weerstaat en dat op duurzame wijze op de uitrusting vastgehecht wordt (bij voorkeur met behulp van klinknageltjes).
3.2.1.5. De voorafgaande bepalingen van 3.2.1 zijn niet van toepassing :
1° op de tanks die uitsluitend binnenlands vervoer verrichten van :
- stoffen van de klasse 3 met een vlampunt groter dan 23 °C en kleiner dan of gelijk aan 60 °C, zonder nevengevaren;
- stoffen van [2 UN-nummer]2 1202 met een vlampunt groter dan 60 °C en kleiner dan of gelijk aan 100 °C;
- stoffen van UN-nummers 3256 en 3257.
2° op de tanks bestemd voor het vervoer van stoffen van klasse 2 en van de UN-nummers 1051, 1052 en 1790 (met meer dan 85 % fluorwaterstof) die voldoen aan de bepalingen van de Richtlijn 99/36/EG van de Raad van 29 april 1999 betreffende vervoerbare drukapparatuur en die voldoen aan een van de in paragraaf 6.8.2.6 of 6.8.3.6 van het ADR vermelde normen;
3° op de tanks waarvan de uitrusting ontworpen werd overeenkomstig één van de in paragraaf 6.8.2.6 van het ADR vermelde normen met betrekking op de uitrusting.
3.2.2. Bescherming van de uitrustingen
Bij de vaste tanks wordt aangenomen dat aan de eisen van paragraaf 6.8.2.2.1 van het ADR betreffende de bescherming van de uitrustingen tegen de risico's van afrukking of beschadiging is voldaan indien de structuur- en dienstuitrustingen die rechtstreeks op de houder zijn bevestigd op de volgende plaatsen aangebracht worden :
- aan de onderkant van de houder, in een sector die reikt over een hoek van 60° aan weerszijden van zijn onderste beschrijvende rechte;
- aan de bovenkant van de houder, in een sector die reikt over een hoek van 30° aan weerszijden van zijn bovenste beschrijvende rechte, indien een bescherming het (of de) toebehoren volledig omsluit; de hoogte van deze bescherming moet groter zijn dan die van het (of de) te beschermen toebehoren en de bescherming mag niet vervormen door de inwerking van het totaal gewicht van het voertuig en zijn nuttige last, in omgekantelde stand;
- op de achterste en voorste wand van de houder, buiten de welvingsstraal en de rechte rand; elk deel van de uitrusting op de achterwand van de houder moet zich ten minste 10 cm vóór het achterste punt van de schokbreker bevinden.
Voor elk ander constructietype moeten de erkende instellingen zich er vooraf mee akkoord verklaren, na er zich van vergewist te hebben dat aan de vereisten van 6.8.2.2.1 van het ADR is voldaan.
3.3. Kenmerken
De kenmerken en opschriften op de tanks waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.3.1. Het kenplaatje van tank- of batterijvoertuigen moet gemakkelijk waarneembaar en leesbaar zijn voor een waarnemer die op de grond staat.
```

### dangerous-goods-royal-decree-2009 p-ed7372eb9233426bcacd95f6 (context by lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR geëiste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacuümtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door één der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
- het type;
- de uiterst toegelaten werkingsvoorwaarden (druk, temperatuur,...).
Deze gegevens dienen leesbaar te zijn nadat de uitrusting gemonteerd is.
Ze mogen desnoods op een plaatje geplaatst worden dat aan corrosie weerstaat en dat op duurzame wijze op de uitrusting vastgehecht wordt (bij voorkeur met behulp van klinknageltjes).
3.2.1.5. De voorafgaande bepalingen van 3.2.1 zijn niet van toepassing :
```

### dangerous-goods-royal-decree-2009 p-62249fd95038a2de4e0714e8 (context by lk-cc722313-f944-407b-8266-ab8a498ca193)

```text
- met vacuüm tussen beide wanden, moet de som van de dikten van de metalen buitenwand en van de houder tenminste gelijk zijn aan de minimale wanddikte, vastgesteld in randnummer 211127 (3) van het ADR van 1999; de wanddikte van de houder zelf mag niet lager zijn dan de minimale wanddikte, vastgesteld in randnummer 211127 (4) van het ADR van 1999;
- met een tussenlaag uit vaste stof van ten minste 50 mm dikte, moet de buitenste wand ten minste 0,5 mm dik zijn indien hij uit zacht staal vervaardigd is of ten minste 2 mm indien hij bestaat uit met glasvezels versterkte kunststof; als tussenlaag mag vast schuim worden gebruikt (dat een even groot absorbtievermogen van schokken heeft als bijvoorbeeld polyurethaanschuim); de buitenwand moet ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.3.2. Voor vaste tanks en afneembare tanks, bestemd voor het vervoer van poedervormige of korrelvormige stoffen en gebouwd vanaf 1 januari 1990, bezit de houder de in paragraaf 6.8.2.1.20 van het ADR beoogde bescherming indien aan de bepalingen van 3.1.3.2.1 of 3.1.3.2.2 is voldaan, of indien gelijkaardige maatregelen werden getroffen.
3.1.3.2.1. Aan de twee zijkanten van de tank, daar waar deze het breedst is, worden aanvullende beschermingen aangebracht die voldoen aan de volgende eisen :
- voor zacht staal moet de som van de wanddikte van de tank en van de dikte van de bescherming ten minste 5 mm bedragen; voor andere materialen moet :
- de formule van randnummers 211127 (3) en (4) van het ADR van 1999 gebruikt worden om de gelijkwaardige dikte te bekomen indien de tank in dienst gesteld werd voor 31 december 2002;
- met de paragrafen 6.8.2.1.18 en 6.8.2.1.19 van het ADR rekening gehouden worden indien de tank in dienst gesteld werd na 31 december 2002.
- de beschermingen moeten tenminste 30 cm hoog zijn.
3.1.3.2.2. Er wordt voldaan aan 6.8.2.1.20 (b) van het ADR; wanneer van paragraaf 6.8.2.1.20 (b) 3 van het ADR gebruik gemaakt wordt, moet de buitenwand ten minste 1 mm dik zijn indien hij uit aluminium vervaardigd is.
3.1.4. Slingerschotten en tussenwanden
De slingerschotten en tussenwanden bezitten de in 6.8.2.1.22 van het ADR geëiste gelijkwaardige stevigheid indien ze weerstaan aan een totale druk gelijk aan tweemaal het gewicht van de vloeistof, die in het vak of de afdeling van de tank wordt vervoerd. Deze druk wordt uniform op het ganse slingerschot of de ganse tussenwand uitgeoefend in de rijrichting van het voertuig alsook in tegengestelde richting. Hierbij wordt rekening gehouden met de eventuele doorstromingsopeningen.
3.1.5. Openen en sluiten van de opengaande bodem van de vacuümtanks voor afvalstoffen (systeem met servobediening)
De in 6.10.3.5 van het RID en van het ADR voorziene bedieningsinrichting moet zo dicht mogelijk geplaatst worden tegen de opengaande bodem (maximum 1 meter van de opengaande bodem in de lengterichting) zonder dat hierbij de operator in gevaar wordt gebracht.
3.2. Uitrustingen van tanks van tankvoertuigen die gebruikt worden voor het vervoer van gevaarlijke goederen en waarvan het goedkeuringscertificaat in België wordt opgesteld, zijn onderworpen aan de hieronder voorziene modaliteiten.
3.2.1. Alle uitrustingen moeten van een type zijn dat het voorwerp heeft uitgemaakt van een goedkeuring.
3.2.1.1. Deze goedkeuring wordt verleend door één der erkende instellingen bedoeld in artikel 17 van dit besluit nadat deze heeft nagegaan of dit uitrustingstype beantwoordt aan de bepalingen die er op van toepassing zijn.
3.2.1.2. Bij zijn aanvraag om goedkeuring voegt de leverancier van de uitrusting een technische documentatie en een attest van de fabrikant waaruit blijkt dat deze geschikt is voor de te vervoeren producten.
3.2.1.3. Elke beslissing tot afkeuren van een uitrustingstype moet met redenen omkleed zijn en betekend worden aan de gemachtigde van de Minister door de erkende instelling die de aanvraag tot goedkeuring heeft onderzocht.
3.2.1.4. De uitrustingen van de tanks, gebouwd vanaf 1 mei 1986, moeten gemakkelijk te identificeren zijn. Te dien einde dienen ze op duurzame wijze gemerkt te worden met tenminste :
- de naam of het zegel van de fabrikant;
```

