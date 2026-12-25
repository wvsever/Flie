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
  "seconds": 17.9,
  "detail": "run by the remote factory executor at 14626cdbc2c0716a546e979459fecbcba315f720"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 9.9,
  "detail": "run by the remote factory executor at 14626cdbc2c0716a546e979459fecbcba315f720"
 }
]
```

## lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a

- inputSha256: `4e1d2aa7ab34c4f989ba92756c056e028184173c488347451033d79ce522b12e`
- dependencyDigests: `{"lk-d178f918-fccf-41f8-b810-e4eb10b6af38": "c66961aa4c59daf6585849b312cb4c200ce7186d28b83c52201c12c843dfe89c"}`
- passages: flemish-vlarebo-2007/p-7c728a530bf1d49eef8e78a9 (context), flemish-vlarebo-2007/p-045fe57661a60ca50b4c3485 (cited), flemish-vlarebo-2007/p-e41b3aeca2665c86f0063618 (context), flemish-vlarebo-2007/p-8fb52cadf9f17ec4a723efb9 (context), flemish-vlarebo-2007/p-81d62e577ed243d5f0959153 (cited), flemish-vlarebo-2007/p-a65c9fa6445f9a26a5102a5f (context), flemish-vlarebo-2007/p-d3cd5f72d03d7763127461e4 (context), flemish-vlarebo-2007/p-1dcc6a7498e57c4cd9aaf0db (cited), flemish-vlarebo-2007/p-25f01f101b82cc522e5f68f3 (context), be-2024011752-gazette-article/p-6dd6306a9be1b43c9eacbe72 (context), be-2024011752-gazette-article/p-2d5007ffcf7be6d8304afeb5 (cited), be-2024011752-gazette-article/p-ad89eba2d03a7010ff8a26e3 (context), be-2024011752-gazette-article/p-8d8f07ea7afab39e16e95b8b (cited), be-2024011752-gazette-article/p-c6d709db22fc586d237a17aa (context), special-act-institutional-reform-1980-08-08/p-cc6ee01ba2629ecd67edd4db (context), special-act-institutional-reform-1980-08-08/p-1fa46494327cc1183e91413e (cited), special-act-institutional-reform-1980-08-08/p-c2f8bcc6679ec37218cf662c (context), be-2024011752-gazette-article/p-0c4fb1974089cfbac02a41be (context), be-2024011752-gazette-article/p-c628374541e3c11e869dcf04 (cited), be-2024011752-gazette-article/p-2553059addb079629332663d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a","kind":"financial","title":"VLAREBO art. 135, third paragraph: a soil remediation organisation may apply for a start subsidy in the year in which it applies for recognition","jurisdiction":"BE-VLG","regulatoryIds":["REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-vlarebo-2007","passageId":"p-045fe57661a60ca50b4c3485","versionId":"1553779","versionStart":"2026-12-06","quote":"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren."},{"id":"e2","sourceId":"flemish-vlarebo-2007","passageId":"p-81d62e577ed243d5f0959153","versionId":"1335854","versionStart":"2018-04-15","quote":"De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid."},{"id":"e3","sourceId":"flemish-vlarebo-2007","passageId":"p-1dcc6a7498e57c4cd9aaf0db","versionId":"1520656","versionStart":"2025-01-23","quote":"Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1."},{"id":"e4","sourceId":"be-2024011752-gazette-article","passageId":"p-2d5007ffcf7be6d8304afeb5","quote":"3° in het derde lid wordt de eerste zin vervangen als volgt:\n\"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen.\"."},{"id":"e5","sourceId":"be-2024011752-gazette-article","passageId":"p-8d8f07ea7afab39e16e95b8b","quote":"Inhoudstafel van 13 januari 2025"},{"id":"e6","sourceId":"special-act-institutional-reform-1980-08-08","passageId":"p-1fa46494327cc1183e91413e","quote":"2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen."},{"id":"e7","sourceId":"be-2024011752-gazette-article","passageId":"p-c628374541e3c11e869dcf04","quote":"Art. 40. Artikel 5 en 13 treden in werking op 1 februari 2025."}],"actor":{"text":"A soil remediation organisation in the year in which it applies for recognition.","evidenceIds":["e1"]},"action":{"text":"May apply for a start subsidy for its operation in that year.","evidenceIds":["e1"]},"conditions":[{"text":"The application concerns the year in which the organisation applies for recognition.","evidenceIds":["e1"]}],"exceptions":[{"text":"By way of derogation from art. 134, first paragraph, the start subsidy may be higher than the contributions that the organisation receives in the year in which it is recognised. Normally the subsidy is at most the sum of the contributions received.","evidenceIds":["e1","e2"]}],"timing":[{"text":"The application can be filed at the earliest together with the application for recognition under art. 127, § 1 (art. 139, second paragraph).","evidenceIds":["e3"]},{"text":"The difference between the start subsidy and the contributions received in that year is deducted from the subsidy in the next three years.","evidenceIds":["e1"]}],"limitations":["The rule binds only a soil remediation organisation. It puts no duty on a contractor and does not say that a subsidy will be granted.","The paragraph sets no digital form for this application. The digital filing in the first and second paragraphs concerns the programme proposal and the yearly application.","Art. 19, 3°, of the Flemish Government decree of 6 December 2024 replaced only the first sentence of this paragraph. The rest may be older; its start date was not checked. The later change of art. 135 by the decree of 16 October 2026 (art. 23) concerns only the first and second paragraphs.","Split on 25 December 2026 from lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b; this record states only the start subsidy in the year of the recognition application (art. 135, third paragraph).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines.","Change on 25 December 2026: The start date of the current wording is now stated, with the amending decree of 6 December 2024 as source."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-bf1690e5-ed27-46b3-95f9-a8c24bd0545b","evidenceIds":["e1"],"note":"Atomic successor: the start subsidy in the year of the recognition application (art. 135, third paragraph)."},{"type":"EXCEPTION_TO","target":"lk-d178f918-fccf-41f8-b810-e4eb10b6af38","evidenceIds":["e1"],"note":"Derogates from the maximum in art. 134, first paragraph."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2025-01-23","evidenceIds":["e4","e5","e6","e7"],"note":"The decree was published on 13 January 2025. It sets its own start date only for its arts. 5 and 13 (art. 40), so the rest applies from the tenth day after publication (art. 84, 2°, of the Special Act of 8 August 1980)."},"applicationUntil":{"status":"OPEN_ENDED","note":"The archived text shows no end date; later amendments not checked."},"verifiedOn":"2026-12-25"}}
```

## lk-93afb03b-d702-4a86-925f-1ab497e9aa96

- inputSha256: `85a0ebc6bcb0aed1bd581515a2f933ddb198c6ab640e11bc7b5ed17540b522f3`
- dependencyDigests: `{}`
- passages: flemish-permit-free-acts-decree-2010-07-16/p-dc0b611b524ef2543f994176 (context), flemish-permit-free-acts-decree-2010-07-16/p-832f8972fd17603d4384827f (cited), flemish-permit-free-acts-decree-2010-07-16/p-b3a030b9950e11441a623c65 (cited), flemish-permit-free-acts-decree-2010-07-16/p-605c949c5f9e5c928b77d09d (context)

```json
{"schemaVersion":"1.1.0","id":"lk-93afb03b-d702-4a86-925f-1ab497e9aa96","kind":"exception","title":"Permit-free acts decree arts. 11.8 and 11.9 (Justel text updated to 26 November 2026): no urban-development permit is needed for soil-remediation acts included in a soil remediation project declared conform, if no pavements are laid: placing, changing or removing underground constructions or installations, removing and refilling soil up to the original ground level, and placing above-ground constructions or installations for less than six months; this applies only insofar as the acts are not listed in annex 1 of the EIA decree of 24 October 2025","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-832f8972fd17603d4384827f","quote":"is niet nodig voor de volgende handelingen die betrekking hebben op de bodemsanering, als ze opgenomen zijn in een conform verklaard bodemsaneringsproject en als er geen verhardingen worden aangelegd :\n1° het plaatsen, veranderen of verwijderen van ondergrondse constructies of installaties;\n2° het verwijderen en aanvullen van grond tot op de hoogte van het oorspronkelijke maaiveld;\n3° het gedurende een periode van minder dan 6 maanden plaatsen van bovengrondse constructies of installaties."},{"id":"e2","sourceId":"flemish-permit-free-acts-decree-2010-07-16","passageId":"p-b3a030b9950e11441a623c65","quote":"Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2."}],"actor":{"text":"Remediation contractor and the party responsible for a soil remediation project declared conform.","evidenceIds":["e1"]},"action":{"text":"May carry out the listed soil-remediation acts without an environmental permit for urban-development acts.","evidenceIds":["e1"]},"conditions":[{"text":"The acts are included in a soil remediation project declared conform (conform verklaard bodemsaneringsproject) and no pavements are laid.","evidenceIds":["e1"]},{"text":"The acts are not listed in annex 1 of the EIA decree of 24 October 2025.","evidenceIds":["e2"]}],"timing":[{"text":"Above-ground constructions or installations only for less than six months.","evidenceIds":["e1"]}],"quantities":[{"text":"Soil refilled up to the original ground level; above-ground installations for less than six months.","evidenceIds":["e1"]}],"limitations":["Archived Justel consolidation of the Flemish Government decree of 16 July 2010 on urban-development acts for which no environmental permit is needed (vrijstellingsbesluit, SHA-256 6a35a78a…); its header states text updates up to 26 November 2026. The passages carry no version dates. Whether the quoted text is the one in force on 9 December 2026 was not verified.","The Soil Decree and VLAREBO rules on remediation projects, soil movement (grondverzet) and any environmental permit for the remediation installation itself (for example groundwater pumping) were not researched here.","The general limits of arts. 1.2 to 1.6 apply to every exemption in this decree (other legislation such as heritage and archaeology, conflicting permit conditions, plans and recent subdivision permits, acts needing an EIA, appropriate assessment or mobility study, watercourse strips); see the companion proposition on those articles.","For Flie: whether a job is permit-free depends on facts Flie cannot verify (zoning, whether the building is mainly permitted or deemed permitted, heritage status, distances, plans). Flie may at most record the company's own assessment for a site as unvalidated office data; it must not decide that no permit is needed.","Research proposition reviewed by Fable against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from flemish-permit-free-acts-decree-2010-07-16 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."]}
```

## lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d

- inputSha256: `e0077bf65ad39f81ba3c6a0d118c5145d2d722e1a5a364b8af06933b65d6ca9d`
- dependencyDigests: `{"lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f": "09732e926f4be3ffa181b7ed328b08b6c866ccd006c806b8735ccd16414e7ece", "lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e": "3febb337e8d5751ee620b100af3a57f241b84a0fa2196bb03693655304b8c72a"}`
- passages: eu-f-gas-regulation-2024-573/p-aedb66dee82941a2b87665ca (cited), eu-f-gas-regulation-2024-573/p-b74e06c07974f48e5ea039e4 (cited), eu-f-gas-regulation-2024-573/p-650d8dfae9dcaf59c01ba7ad (context), eu-f-gas-regulation-2024-573/p-17ce83cbc9f52e6225dd42b1 (context), eu-f-gas-regulation-2024-573/p-16d9ceef39b619d073b25fd1 (context), eu-f-gas-regulation-2024-573/p-e618dbead0a7d42b62a6950f (cited), eu-f-gas-regulation-2024-573/p-a4b0924c5eed93d4a4666145 (context), eu-f-gas-regulation-2024-573/p-f1055edd3618261bf07314fa (cited), eu-f-gas-regulation-2024-573/p-37071a52c57f269fbb12b69f (context), eu-f-gas-regulation-2024-573/p-2403ea37ed29be57553878f1 (context), eu-f-gas-regulation-2024-573/p-c1b6e3833a87b55fcf168b8b (cited), eu-f-gas-regulation-2024-573/p-f3aba5e9c3385bb734a1b8d2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d","kind":"obligation","title":"F-gas servicing undertaking retention of records for equipment requiring Article 5(1) leak checks","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-b74e06c07974f48e5ea039e4","quote":"ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-aedb66dee82941a2b87665ca","quote":"Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-e618dbead0a7d42b62a6950f","quote":"Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie."},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-f1055edd3618261bf07314fa","quote":"(PB L 573 van 20.2.2024, blz. 1)"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-c1b6e3833a87b55fcf168b8b","quote":"wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend."}],"actor":{"text":"Undertaking conducting Article 7(1)(e) activities for operators of equipment required to undergo Article 5(1) leak checks.","evidenceIds":["e1","e3"]},"action":{"text":"Keep a copy of the Article 7(1) equipment records for at least five years, subject to the competent-authority database exception.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Equipment is subject to Article 5(1) leak checks and the undertaking carries out Article 7(1)(e) activities for its operator.","evidenceIds":["e1","e3"]}],"exceptions":[{"text":"The rule does not apply where the Article 7(1) records are entered in a database set up by the competent authorities.","evidenceIds":["e2"]}],"timing":[{"text":"At least five years.","evidenceIds":["e1"]}],"limitations":["This particular retention obligation does not follow solely from servicing equipment outside Article 5(1). Assess other recordkeeping requirements separately; verify whether the Article 7(1) records are actually entered in a competent-authority database. Belgian regional enforcement and any other retention duties are not settled here.","Research proposition, not an executable compliance rule."],"relationships":[{"type":"DEPENDS_ON","target":"lk-25e3b817-a39d-4c72-9b56-8e21d4f9a00f","evidenceIds":["e1","e3"],"note":"Article 7(2)(b) retains a copy of the register records defined by Article 7(1). Distinguish the service undertaking from the operator."},{"type":"DEPENDS_ON","target":"lk-b271f4ad-a39d-4c72-9b56-8e21d4f9a00e","evidenceIds":["e3"],"note":"Article 7(1) applies to equipment required to undergo Article 5(1) leak checks."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-03-11","evidenceIds":["e4","e5","e6"],"note":"Entry into force of Regulation (EU) 2024/573: under its Art. 38 the twentieth day after publication in the Official Journal of 20 February 2024, which is 11 March 2024; Art. 32(2) names the same day. Art. 7 is not among the provisions that Art. 38 lets apply later. For operators of the mobile equipment of Art. 5(3)(b) and (c), Art. 5(1) and (6) start only on 12 March 2027 (Art. 5(5)), as the record says. The repealed Regulation (EU) No 517/2014 may have held a similar rule before this date; it is not archived. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009

- inputSha256: `59609f6992505aaa78bc17f706da3e7cfda33a8be261c647ca3b8e504af8ed5b`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (cited), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009","kind":"prohibition","title":"Placing on the market of split systems above 12 kW with F-gases of GWP 150 or more prohibited from 2033","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-751c2ba6c5c0a785af812f11","quote":"1 januari 2033"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Split-klimaatregelingsapparatuur en warmtepompen"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;"}],"actor":{"text":"Undertaking placing the split systems on the Union market (Article 3(6)), including an undertaking that imports them or uses manufactured equipment for its own purposes.","evidenceIds":["e3","e11"]},"action":{"text":"Do not place on the market, from 1 January 2033, split air-conditioning and heat-pump systems with a rated capacity of more than 12 kW that contain or rely for their functioning on fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 9(f)).","evidenceIds":["e1","e2","e3","e13"]},"conditions":[{"text":"A split system is a system of refrigerant-pipe units forming a separate but interconnected unit whose refrigerant-circuit parts must be installed and connected at the place of use (Article 3(39)). Point 9(f) applies to rated capacity strictly above 12 kW and GWP of 150 or more (inclusive).","evidenceIds":["e15","e1"]},{"text":"Fixed heat pumps and double-duct air conditioning equipment are treated as split (category 9) and subject to the same requirements (Annex IV, footnote 1 to point 9).","evidenceIds":["e14"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e11","e5"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e6"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 9(f) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e12","e10"]}],"exceptions":[{"text":"Except where necessary to meet safety requirements at the site.","evidenceIds":["e1"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e3"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e4"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e7"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e8","e9"]}],"timing":[{"text":"From 1 January 2033. Before then, point 9(e) already prohibits split systems above 12 kW with GWP 750 or more from 1 January 2029 (lk-81c9a2f7-a37b-4ce2-9d81-b6c21f3a0008).","evidenceIds":["e2","e3"]}],"quantities":[{"text":"Rated capacity more than 12 kW.","evidenceIds":["e1"]},{"text":"GWP 150 or more.","evidenceIds":["e1"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","No Article 11(5) implementing act exempting point 9(f) is in the saved sources; none is assumed. Servicing existing split systems is not prohibited by this point; Article 13 service restrictions are separate records.","Check gas classification (Annex I, II, VI), later corrigenda and amendments, and any Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-16: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) and split-system definitions; added the footnote 1 split classification, the Article 11 exemptions and supply rules, Article 12(2) and 12(15) labelling, the Article 3(42) definition, the 9(e) predecessor step and the separate Article 13(19) commissioning rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2033-01-01","evidenceIds":["e2","e3"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 9(f) that is 1 January 2033. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008

- inputSha256: `2fe97733bbe350ea906f1f59e0fa6560a54d38530fd4f13b0ac8ebcffd5a56db`
- dependencyDigests: `{}`
- passages: eu-f-gas-regulation-2024-573/p-e8c5f27562e6df05f06534a0 (context), eu-f-gas-regulation-2024-573/p-010a59e2abf22e1aefe376c8 (cited), eu-f-gas-regulation-2024-573/p-751c2ba6c5c0a785af812f11 (context), eu-f-gas-regulation-2024-573/p-914440b6dda2ae9adfd58536 (context), eu-f-gas-regulation-2024-573/p-72af2cdf20072e9576b288ef (cited), eu-f-gas-regulation-2024-573/p-d86417ec4d5d718aa243d0c4 (cited), eu-f-gas-regulation-2024-573/p-e7c29188ad0368c69169cf2c (context), eu-f-gas-regulation-2024-573/p-5f7515f155a04f1275352373 (context), eu-f-gas-regulation-2024-573/p-2ac496983029ac0ca5674d0f (cited), eu-f-gas-regulation-2024-573/p-c435cb474bc7423307c85687 (context), eu-f-gas-regulation-2024-573/p-2f0fca0f4b54f5ff5442746b (cited), eu-f-gas-regulation-2024-573/p-56118404186f6e72f43aa26b (context), eu-f-gas-regulation-2024-573/p-4950824e32a38882a68b9c0c (context), eu-f-gas-regulation-2024-573/p-746bc4119f4312cbc71dfbb0 (cited), eu-f-gas-regulation-2024-573/p-b417e7a7994f83a2f9fc73a9 (context), eu-f-gas-regulation-2024-573/p-94a5840cd3e622a298e83846 (context), eu-f-gas-regulation-2024-573/p-bfdb7b5ee6d9eb4e26422b59 (cited), eu-f-gas-regulation-2024-573/p-148573fc74f6737e62e4608b (context), eu-f-gas-regulation-2024-573/p-140fd374db944886d9764c84 (context), eu-f-gas-regulation-2024-573/p-a78c1685ac2239c6e6427d12 (cited), eu-f-gas-regulation-2024-573/p-e518f234a01eae22fa00e0f9 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008","kind":"prohibition","title":"Placing on the market of self-contained air conditioning and heat pumps up to 12 kW with F-gases of GWP 150 or more prohibited from 2027","jurisdiction":"EU","regulatoryIds":["REG-156e4988-c82a-4661-955d-4c6d0841d0a4"],"evidence":[{"id":"e1","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen."},{"id":"e2","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;"},{"id":"e3","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"1 januari 2027"},{"id":"e4","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden"},{"id":"e5","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:"},{"id":"e6","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd."},{"id":"e7","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht."},{"id":"e8","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-72af2cdf20072e9576b288ef","quote":"Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet."},{"id":"e9","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-d86417ec4d5d718aa243d0c4","quote":"Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur"},{"id":"e10","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2ac496983029ac0ca5674d0f","quote":"De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling"},{"id":"e11","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-2f0fca0f4b54f5ff5442746b","quote":"In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is."},{"id":"e12","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-746bc4119f4312cbc71dfbb0","quote":"de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;"},{"id":"e13","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-bfdb7b5ee6d9eb4e26422b59","quote":"voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden"},{"id":"e14","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-010a59e2abf22e1aefe376c8","quote":"Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:"},{"id":"e15","sourceId":"eu-f-gas-regulation-2024-573","passageId":"p-a78c1685ac2239c6e6427d12","quote":"Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen."}],"actor":{"text":"Undertaking placing the equipment on the Union market (Article 3(6)), including an undertaking that imports it or uses manufactured equipment for its own purposes.","evidenceIds":["e4","e12"]},"action":{"text":"Do not place on the market, from 1 January 2027, plug-in room air conditioning for buildings, monoblock and other self-contained air conditioning equipment and self-contained heat pumps with a rated capacity of up to and including 12 kW that contain fluorinated greenhouse gases with a GWP of 150 or more (Article 11(1) with Annex IV point 8(b)).","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Point 8 covers self-contained ('autonoom opererend') air conditioning and heat pumps and excludes chillers; point 8(b) applies to rated capacity up to and including 12 kW and GWP of 150 or more (inclusive).","evidenceIds":["e14","e1"]},{"text":"Fixed heat pumps and double-duct air conditioning equipment are treated as split (Annex IV category 9) and subject to the same requirements (Annex IV, footnote 1 to point 9), so they fall under point 9, not point 8(b).","evidenceIds":["e15"]},{"text":"'Placing on the market' means release for free circulation, first supply or making available in the Union, or use for own purposes of manufactured equipment (Article 3(6)); an installer that buys equipment already placed on the Union market does not itself place it on the market, but equipment unlawfully placed on the market after the date may not be used, supplied or made available in the Union (Article 11(1), third subparagraph).","evidenceIds":["e12","e6"]},{"text":"One year after the Annex IV date, further supply or making available in the Union of equipment lawfully placed on the market before that date is allowed only if it is shown that it was lawfully placed on the market before that date (Article 11(1), as corrected).","evidenceIds":["e7"]},{"text":"'Safety requirements' are rules on the safe use of F-gases or natural refrigerants that prohibit certain gases or alternatives at a specific location, laid down in Union or national law or in non-binding technical documentation or standards consistent with that law (Article 3(42)). Equipment placed on the market under the safety exception of point 8(b) must be labelled as usable only where safety requirements or national safety standards require it, naming them (Article 12(15)).","evidenceIds":["e13","e11"]}],"exceptions":[{"text":"Where safety requirements at the site do not allow F-gases with a GWP below 150, the GWP limit is 750.","evidenceIds":["e1","e2"]},{"text":"Military equipment is exempt from the Article 11(1) placing-on-the-market prohibition.","evidenceIds":["e4"]},{"text":"Parts needed to repair and service existing Annex IV equipment may still be placed on the market if the repair or service does not increase the capacity, the quantity of F-gas or the GWP of the gas used (Article 11(1), second subparagraph; stated in full in lk-e731b69a-e25a-4b13-8c40-8df9b31c000f).","evidenceIds":["e5"]},{"text":"The prohibition does not apply to equipment whose life-cycle CO2-equivalent emissions are established, under ecodesign requirements adopted under Directive 2009/125/EC, to be lower than those of equivalent equipment meeting those requirements (Article 11(2)).","evidenceIds":["e8"]},{"text":"The Commission may, on a substantiated request of a Member State competent authority, grant by implementing act an exemption of up to four years for Annex IV products and equipment (Article 11(5)); such an exemption exists only once an implementing act is adopted, and the exempted equipment is labelled with the end date of the exemption and the purpose for which it may be used (Article 12(2)).","evidenceIds":["e9","e10"]}],"timing":[{"text":"From 1 January 2027.","evidenceIds":["e3","e4"]}],"quantities":[{"text":"Rated capacity up to and including 12 kW.","evidenceIds":["e1"]},{"text":"GWP 150 or more; 750 or more where the site-safety fallback applies.","evidenceIds":["e1","e2"]}],"limitations":["Commissioning is a separate act: Article 13(19) prohibits commissioning equipment of this Annex IV point after the prohibition date unless the operator shows that site safety requirements do not allow lower-GWP equipment or that the equipment was placed on the market before the date, with documentation kept for five years (Article 13(20), lk-a0f1ce7b-73d2-48b6-9fa1-fc7ab2e10009). That rule is not stated in this record.","Reviewer-reported implementing act, not archived: a GPT-6.2 review reports Commission Implementing Regulation (EU) 2026/1975 granting an Article 11(5) exemption from point 8(b) for specified stationary self-contained equipment up to and including 12 kW with GWP 150 or more used as compressed-air refrigerated dryers, labelled under Article 12(2), from 1 January 2027 to 31 December 2030. Its text is not in the saved sources, so its existence, scope and dates are unverified here and stay unknown; it would not be a general heat-pump exemption.","Point 8(c) (all F-gases, from 1 January 2032) is a later, separate step. Check gas classification (Annex I, II, VI), later corrigenda and amendments, and any further Article 11(5) implementing acts before use. Research proposition, not an executable compliance rule.","LR5 improvement 2026-12-16: rebuilt on Article 11(1) as a placing-on-the-market prohibition with the Article 3(6) definition; added the point 8 chiller exclusion and the footnote 1 split classification of fixed heat pumps and double-duct units, the Article 11 exemptions and supply rules, Article 12(2) and 12(15) labelling, the Article 3(42) definition and the reported but unarchived Implementing Regulation (EU) 2026/1975 as unknown."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e3","e4"],"note":"Art. 11(1) of Regulation (EU) 2024/573 bans placing on the market from the date in Annex IV; for point 8(b) that is 1 January 2027. The rule on further supply of equipment placed on the market earlier starts one year later. The archived text is a consolidation that includes the corrigenda of 2024 and 2025; a corrected wording is read as applying from the start of the rule."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da63e59a-f230-4c7e-8498-164657e5e625

- inputSha256: `0c0a4661d4f2ba4c00ce7a48c8e8c447572c1311dd900080147033b990da2f88`
- dependencyDigests: `{"lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5": "91dab0153d9e23cf0e65789db555453851166273d9e15872f4b53d4e5e0f1c58", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-17ee056513ada598990056a9 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-fc76ea0e8a62b1feb2ad5083 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-46b5c172e1d82971fde71f49 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da63e59a-f230-4c7e-8498-164657e5e625","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 20 (version from 1 April 2026): the transferor of land (or the mandatary) who, before an agreement on the transfer of land is concluded, does not request a soil certificate from OVAM and communicate its content to the acquirer (Soil Decree art. 101 § 1) commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-1afd1036620cb13d9ec93f34","versionStart":"2026-04-01","quote":"101, §1 | Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"ART 20. (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-17ee056513ada598990056a9","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."}],"actor":{"text":"The transferor (overdrager) of land or, where applicable, the mandatary (gemandateerde).","evidenceIds":["e1"]},"action":{"text":"Not requesting a soil certificate from OVAM and not communicating its content to the acquirer before the transfer agreement is concluded is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"An agreement on the transfer of land (overdracht van gronden) is to be concluded.","evidenceIds":["e1"]}],"timing":[{"text":"Before the transfer agreement is concluded.","evidenceIds":["e1"]},{"text":"Annex 1, art. 20 in the version from 1 April 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","The substantive duty of Soil Decree art. 101 § 1 is in lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5; the definition of transfer of land and any transfers excluded from the duty were not restated here. A construction company is concerned when it sells or otherwise transfers land it owns.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 20, in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-895cf5b9-aba4-40c2-8637-0856bfe8e188, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; Soil Decree art. 101 § 1 soil certificate before a land-transfer agreement. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-895cf5b9-aba4-40c2-8637-0856bfe8e188","evidenceIds":["e1"],"note":"Atomic successor: Soil Decree art. 101 § 1 soil certificate before a land-transfer agreement."},{"type":"DEPENDS_ON","target":"lk-491cdf93-6aa7-4198-9c01-4098d06cd9b5","evidenceIds":["e1"],"note":"Substantive soil-certificate duty of Soil Decree art. 101 § 1 that the annex row lists."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e

- inputSha256: `ecfa5e3cfb401412279dbeadaf50bf2e42d365ec3d5506de5afb89e7c8cc1c80`
- dependencyDigests: `{"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-1afd1036620cb13d9ec93f34 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fc76ea0e8a62b1feb2ad5083 (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-869b79abc305ef90f49c8317 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarebo-2007/p-679858637a527aedaefbd1fa (context), flemish-vlarebo-2007/p-31fd4f99d7f488c72d355ecb (cited), flemish-vlarebo-2007/p-d90202769edaa939dbd1c1a3 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 21 (version from 1 April 2026): the client (opdrachtgever) of soil remediation works who does not notify in time the owners and users of the land where the works take place and of land that may be adversely affected of the start of the works (VLAREBO art. 103, first paragraph) commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"103, eerste lid | De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken: 1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren; 2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben."},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"ART 21. (vanaf 2026-04-01)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-fc76ea0e8a62b1feb2ad5083","versionStart":"2026-04-01","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarebo-2007","passageId":"p-31fd4f99d7f488c72d355ecb","versionId":"1106160","versionStart":"2008-06-01","quote":"De kennisgeving vermeldt in het kort de doelstelling van de bodemsaneringswerken en bevat een uitnodiging voor de plaatsbeschrijving."}],"actor":{"text":"The client (opdrachtgever) of soil remediation works.","evidenceIds":["e1"]},"action":{"text":"Not notifying in time (1) the owners and users of the land where works necessary for the soil remediation will take place and (2) the owners and users of land on which the works may have an adverse effect of the start of the remediation works is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"Soil remediation works (bodemsaneringswerken) are to be carried out.","evidenceIds":["e1"]}],"timing":[{"text":"In time (tijdig) before the start of the works; the text sets no number of days.","evidenceIds":["e1"]},{"text":"The binding VLAREBO art. 103, second paragraph, adds that the notice briefly states the purpose of the works and invites to the site description of art. 104; that paragraph is not itself a listed row.","evidenceIds":["e6"]},{"text":"Annex 1, art. 21 in the version from 1 April 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","VLAREBO art. 103 (Codex version 1106160, from 1 June 2008, the only archived version) adds in its second paragraph that the notice briefly states the purpose of the works and invites to the site description (plaatsbeschrijving, art. 104); the annex row lists only the first paragraph. The scope of the VLAREBO chapter containing art. 103 was not separately cited.","A construction company is usually the remediation contractor, not the client (opdrachtgever); whether it is the client in a design-and-build or own-project setting was not examined.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 21, in the version headed '(vanaf 2026-04-01)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified.","LR5 improvement 2026-12-16: split from the compound record lk-895cf5b9-aba4-40c2-8637-0856bfe8e188, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREBO art. 103, first paragraph, notice of the start of soil remediation works by the client. Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-895cf5b9-aba4-40c2-8637-0856bfe8e188","evidenceIds":["e1"],"note":"Atomic successor: VLAREBO art. 103, first paragraph, notice of the start of soil remediation works by the client."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## lk-f24dde27-b2f3-485e-b04c-d259ba9330a4

- inputSha256: `5d932cb364d1ff4d3b3605d9192ce9dcf919ebea0688095491aaeddf6a01df86`
- dependencyDigests: `{"lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8": "4603b51e84291c975c7e4053c7131d53a023b01c1572aae572efd6ba457a7589", "lk-b35272e3-2f28-42e6-9992-e1d41796d4b3": "b49e9e9c448caddf18d21300aff655c5d09aab78fb787ce4c6b3fb0d6afdef6b"}`
- passages: flemish-environmental-enforcement-government-decree-2025-05-23/p-ffbbea7a86eed6579fcb7ceb (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-8f669aa46c59c63588c9369e (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-3ccc12d753f14c7c432aef10 (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-fbd49334d5f470d2e608348d (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-ebe74952adfbc4561d38629c (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-c1992596fd3afdf4ef136c4a (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-9b814a6366796b4627e7fb4f (context), flemish-environmental-enforcement-government-decree-2025-05-23/p-03288790f59fac47d915894f (cited), flemish-environmental-enforcement-government-decree-2025-05-23/p-85cf009726543395cffa4a18 (context), flemish-dabm-decree-1995/p-e928c9f19b3a897496966bce (context), flemish-dabm-decree-1995/p-77dfa1b9752c21bcd7357a64 (cited), flemish-dabm-decree-1995/p-e4a4d481b0eb47d8cf9f8d15 (context), flemish-vlarem-ii-1995/p-c4c3a4e6ec867ac8165b6d9a (context), flemish-vlarem-ii-1995/p-f55d437c2e7c034ca9618721 (cited), flemish-vlarem-ii-1995/p-85f270c0bb172700c3389b8d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f24dde27-b2f3-485e-b04c-d259ba9330a4","kind":"obligation","title":"Omgevingshandhavingsbesluit annex 1, art. 12 (version from 3 November 2026): an operator of a rubric 61 installation for excavated soil (VLAREM II chapter 5.61) who does not keep the register of VLAREM II art. 5.61.2 § 4 (supply, storage place and removal of excavated soil), unless the permit provides otherwise, commits a listed administrative infringement (DABM art. 16.6.6, fine EUR 50 to 400,000)","jurisdiction":"BE-VLG","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362","REG-1cc2f949-a294-424f-92f2-1da01744e317"],"evidence":[{"id":"e1","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-8f669aa46c59c63588c9369e","versionStart":"2026-11-03","quote":"5.61.2, § 4 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd: 1° voor wat betreft de aanvoer: a) het volgnummer, de datum en het uur van de aanvoer van de uitgegraven bodem; b) de herkomst en oorsprong van de uitgegraven bodem; c) de vervoerder van de uitgegraven bodem; d) de hoeveelheid aangevoerde uitgegraven bodem; e) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aangevoerde uitgegraven bodem. 2° voor wat betreft de opslag: de plaats waar de geleverde partij opgeslagen ligt. 3° voor wat betreft de afvoer: a) de bestemming van de uitgegraven bodem; b) de vervoerder van de uitgegraven bodem; c) de hoeveelheid aangevoerde uitgegraven bodem;"},{"id":"e2","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"ART 12. (vanaf 2026-11-03)"},{"id":"e3","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-ebe74952adfbc4561d38629c","versionStart":"2026-11-03","quote":"Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, wordt beschouwd als een inbreuk:"},{"id":"e4","sourceId":"flemish-environmental-enforcement-government-decree-2025-05-23","passageId":"p-03288790f59fac47d915894f","versionStart":"2026-04-01","quote":"De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd."},{"id":"e5","sourceId":"flemish-dabm-decree-1995","passageId":"p-77dfa1b9752c21bcd7357a64","versionStart":"2026-04-01","quote":"§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro."},{"id":"e6","sourceId":"flemish-vlarem-ii-1995","passageId":"p-f55d437c2e7c034ca9618721","versionStart":"2019-04-01","quote":"§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst."}],"actor":{"text":"The operator (exploitant) of an installation classified under rubric 61 of the classification list (VLAREM II chapter 5.61, art. 5.61.1 § 1).","evidenceIds":["e1","e6"]},"action":{"text":"Not keeping a register that records at least: for each supply, sequence number, date and hour, provenance and origin, carrier, quantity and remarks including refused soil; for storage, the place where the batch lies; for removal, destination, carrier and the quantity item c), is listed as an infringement.","evidenceIds":["e1","e3","e4"]},"conditions":[{"text":"The installation is classified under rubric 61 (scope of chapter 5.61, art. 5.61.1 § 1).","evidenceIds":["e6"]}],"exceptions":[{"text":"The register duty applies unless the environmental permit for the classified installation states otherwise.","evidenceIds":["e1"]}],"timing":[{"text":"Annex 1, art. 12 in the version from 3 November 2026.","evidenceIds":["e2"]}],"quantities":[{"text":"Administrative fine of EUR 50 to 400,000 for a listed infringement (DABM art. 16.6.6, § 2).","evidenceIds":["e5"]}],"limitations":["Consequence: decree art. 5 places the list of infringements of DABM art. 16.6.6, § 1 in annex 1, and DABM art. 16.6.6, § 2 (version from 1 April 2026) sanctions those infringements with an administrative fine of EUR 50 to 400,000 (the infringement regime of DABM art. 16.6.6 is recorded in lk-b35272e3-2f28-42e6-9992-e1d41796d4b3; the general criminal offence of art. 16.6.1, § 1 is recorded in lk-1015fa80-5443-4439-a623-b19af3b2eef6 and the alternative administrative fine for offences of art. 16.6.5 in lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e). The annex sets no amount, category or tariff per breach. This is the Flemish environmental-enforcement route under DABM title XVI, not Criminal Code art. 78. Conduct outside the list, or excluded by art. 16.6.6, § 1, second paragraph (emissions, waste offences, health damage or death, missing permit or recognition, failure to make a safety or environmental impact report), can be an offence (misdrijf) under title XVI; that route is not restated here.","Item 3° c) under 'afvoer' (removal) reads literally 'de hoeveelheid aangevoerde uitgegraven bodem' (quantity of supplied excavated soil), in the annex row and in VLAREM II art. 5.61.2 § 4 as archived; reading it as the quantity removed is an interpretation of an apparent drafting error, not the text. The substantive register duty and its version history are in lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8.","VLAREM II art. 5.61.1 § 2: chapter 5.61 applies without prejudice to the Soil Decree of 27 October 2006. A construction company is concerned only if it operates such an installation; a company that only sends soil to one is not the register keeper. Ordinary site soil movement (technical report, soil management report, traceability) falls under Soil Decree chapter XIII and VLAREBO, not under this row.","Source: Flemish Government decree of 23 May 2025 on environmental enforcement (Omgevingshandhavingsbesluit, Belgian Official Gazette 28 July 2025, numac 2025005435) as archived from Codex Vlaanderen open data, consolidated plain text without version IDs (SHA-256 243711fd…78a87b). The archived text holds several versions of the annexes side by side; this record cites annex 1, art. 12, in the version headed '(vanaf 2026-11-03)', which the archived table of contents shows as current. The authentic Gazette text, corrections and amendments after the archive date were not verified. The rows quoted are identical in the earlier version headed '(vanaf 2026-04-01)' of the same annex article.","LR5 improvement 2026-12-16: split from the compound record lk-68532ae2-f87b-4772-83f3-af4d88051f39, which blind Opus initial reviews (run-lr5-opus-w16-d428-a and -b, package lp-d428e9b32c90f63010f4f6fb) found bundled independently amendable rows with different actors or triggers; VLAREM II art. 5.61.2 § 4 register of an intermediate storage installation for excavated soil (rubric 61). Quotations re-checked against the archived texts.","LR5 improvement 2026-12-16: the DEPENDS_ON edge for the fine range now targets lk-b35272e3-2f28-42e6-9992-e1d41796d4b3 (Omgevingshandhavingsbesluit art. 5 with DABM art. 16.6.6, §§ 1-2: list conditions and the EUR 50 to 400,000 fine), because the former target lk-97ada61c-8b3d-46bc-92f9-edfe7a853afb was split into lk-1015fa80-5443-4439-a623-b19af3b2eef6 (art. 16.6.1) and lk-22013a5e-dc94-46c1-9dc4-3b3a3be4705e (art. 16.6.5), neither of which holds art. 16.6.6; the cross-reference and the list of the five exclusions of art. 16.6.6, § 1, second paragraph were re-checked against the archived DABM text.","Research proposition, not validated, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, nor that anyone complies. Empty arrays do not establish the absence of conditions or exceptions."],"relationships":[{"type":"SPLIT_FROM","target":"lk-68532ae2-f87b-4772-83f3-af4d88051f39","evidenceIds":["e1"],"note":"Atomic successor: VLAREM II art. 5.61.2 § 4 register of an intermediate storage installation for excavated soil (rubric 61)."},{"type":"DEPENDS_ON","target":"lk-28f3c7d0-b69d-48b3-8dff-702c7f41e1b8","evidenceIds":["e1"],"note":"Substantive register duty of VLAREM II art. 5.61.2 § 4 that the annex row lists."},{"type":"DEPENDS_ON","target":"lk-b35272e3-2f28-42e6-9992-e1d41796d4b3","evidenceIds":["e4","e5"],"note":"Infringement regime and fine range of DABM art. 16.6.6, §§ 1-2 (EUR 50 to 400,000) with Omgevingshandhavingsbesluit art. 5, recorded in that record."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-vlarebo-2007 p-7c728a530bf1d49eef8e78a9 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij dit besluit, met de letter A zijn aangeduid, en de exploitanten die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, met de letter A zijn aangeduid, evenals met de letter A* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, en met de letter B* voor zover het gaat om een inrichting met uitsluitend bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema :
1° een eerste maal :
a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2013;
b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van dit besluit is aangevat : voor 31 december 2017;
c) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar geen oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twaalf jaar na de aanvang van de exploitatie;
d) de risico-inrichtingen waarvan de exploitatie na de inwerkingtreding van dit besluit is aangevat en waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie;
2° vervolgens periodiek om de twintig jaar.
```

### flemish-vlarebo-2007 p-045fe57661a60ca50b4c3485 (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe minstens vijfjaarlijks een voorstel van subsidiëringsprogramma op digitale wijze bezorgen aan de minister volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks op digitale wijze een aanvraag tot subsidiëring indienen bij de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-e41b3aeca2665c86f0063618 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een voorstel van subsidiëringsprogramma een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van het voorstel. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt het aangepaste voorstel van subsidiëringsprogramma opnieuw ingediend overeenkomstig artikel 135, eerste lid. De minister zendt binnen dertig dagen na ontvangst van het aangepaste voorstel een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van het voorstel van subsidiëringsprogramma.
Op advies van de OVAM bezorgt de minister een voorstel van beslissing over het voorstel van subsidiëringsprogramma aan de Vlaamse Regering. De Vlaamse Regering spreekt zich uit over het voorstel van subsidiëringsprogramma binnen een termijn van negentig dagen na het versturen van het ontvangstbewijs waarbij het voorstel tot subsidiëringsprogramma ontvankelijk en volledig werd verklaard. Binnen tien dagen nadat de beslissing genomen is, wordt die aan de bodemsaneringsorganisatie betekend.
```

### flemish-vlarebo-2007 p-8fb52cadf9f17ec4a723efb9 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
§ 6. Bij opheffing van de erkenning heeft de bodemsaneringsorganisatie alleen de mogelijkheid om opnieuw erkend te worden na het doorlopen van een nieuwe procedure tot erkenning als vermeld in artikelen 126 tot en met 128.
```

### flemish-vlarebo-2007 p-81d62e577ed243d5f0959153 (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
De subsidie, vermeld in artikel 98 van het Bodemdecreet, is maximaal gelijk aan de som van alle bijdragen die de bodemsaneringsorganisatie ontvangen heeft in het kader van de overeenkomsten die gesloten zijn ter uitvoering van artikel 97 van het Bodemdecreet, met behoud van de toepassing van de bepalingen van het tweede lid.
Voor de evaluatie van de door derden gemaakte en door de erkende bodemsaneringsorganisatie aanvaarde kosten, vermeld in artikel 98 van het Bodemdecreet, moet de erkende bodemsaneringsorganisatie een beoordelingskader aan de OVAM voorleggen. Binnen zestig dagen nadat ze het beoordelingskader ontvangen heeft, keurt de OVAM het goed of legt ze aanvullingen of wijzigingen op. Als de OVAM aanvullingen of wijzigingen oplegt, wordt het aangepaste beoordelingskader aan de OVAM bezorgd binnen een termijn die de OVAM bepaalt. Binnen zestig dagen nadat ze het aangepaste beoordelingskader ontvangen heeft, spreekt de OVAM zich erover uit. Op eenvoudig verzoek van de OVAM moet de erkende bodemsaneringsorganisatie het beoordelingskader aanpassen.
```

### flemish-vlarebo-2007 p-a65c9fa6445f9a26a5102a5f (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
De zekerheidsteller kan bij de OVAM een aanvraag indienen om het bedrag of de looptijd van de gestelde financiële zekerheid te verminderen. De OVAM neemt hierover een beslissing, rekening houdend met de resultaten van de uitvoering van de verplichtingen waarvoor de financiële zekerheid krachtens het Bodemdecreet werd gesteld en met de nog uit te voeren verplichtingen.
```

### flemish-vlarebo-2007 p-d3cd5f72d03d7763127461e4 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Een erkende bodemsaneringsorganisatie die van de mogelijkheid, vermeld in artikel 98 van het Bodemdecreet, wil gebruikmaken, moet daartoe bij aangetekende brief tegen ontvangstbewijs minstens vijfjaarlijks een voorstel van subsidiëringsprogramma bezorgen aan de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 136 en 137.
Als de Vlaamse Regering het voorstel, vermeld in het eerste lid, goedkeurt, moet de bodemsaneringsorganisatie voor de vaststelling en uitkering van de subsidie jaarlijks bij aangetekende brief tegen ontvangstbewijs een aanvraag tot subsidiëring indienen bij de Vlaamse Regering, per adres van de minister, volgens de voorwaarden, vermeld in artikel 138 en 139.
De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen. In afwijking van artikel 134, eerste lid, kan het bedrag van die subsidie hoger zijn dan de bijdragen die de bodemsaneringsorganisatie ontvangt in het jaar dat ze erkend wordt. Het verschil tussen die subsidie en de bijdragen ontvangen in dat jaar, wordt in mindering gebracht van de subsidie in de daaropvolgende drie jaren.
```

### flemish-vlarebo-2007 p-1dcc6a7498e57c4cd9aaf0db (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.
Een aanvraag tot subsidiëring als vermeld in artikel 135, derde lid, kan ten vroegste ingediend worden samen met de erkenningsaanvraag, vermeld in artikel 127, § 1.
De minister bezorgt binnen een termijn van dertig dagen na ontvangst van een aanvraag tot subsidiëring een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich ook uitspreekt over de ontvankelijkheid en volledigheid van de aanvraag. De minister kan steeds om de nodige wijzigingen of aanvullingen verzoeken.
Als de minister om wijzigingen of aanvullingen verzoekt, wordt de aangepaste aanvraag tot subsidiëring opnieuw ingediend overeenkomstig artikel 135, tweede lid. De minister zendt binnen een termijn van dertig dagen na ontvangst van de aangepaste aanvraag een ontvangstbewijs aan de bodemsaneringsorganisatie, waarbij hij zich opnieuw uitspreekt over de ontvankelijkheid en volledigheid van de aangepaste aanvraag tot subsidiëring.
De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten. Ze kan op basis van de intussen verkregen informatie en verslagen, vermeld in artikel 138, verrekenen wat te veel of te weinig werd uitbetaald in de voorgaande jaren.
```

### flemish-vlarebo-2007 p-25f01f101b82cc522e5f68f3 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Voor de start van het transport, vermeld in artikel artikel 173/1, §1, tweede lid, meldt de uitvoerder van de werken het transport van de bodemmaterialen aan de erkende bodembeheerorganisatie. De melding bevat al de volgende gegevens :
1° de identiteit van de uitvoerder van de werken;
2° de identiteit van de vervoerder;
3° de datum van transport van de bodemmaterialen;
4° de plaats van oorsprong van de bodemmaterialen;
5° de plaats van bestemming van de bodemmaterialen;
6° de totale hoeveelheid bodemmaterialen waarop de melding betrekking heeft.
Na de uitvoering van de werken meldt de uitvoerder van de werken de hoeveelheid geleverde bodemmaterialen aan de erkende bodembeheerorganisatie.
```

### be-2024011752-gazette-article p-6dd6306a9be1b43c9eacbe72 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Art. 18. In artikel 126, 1°, van hetzelfde besluit wordt de zinsnede "de wet van 27 juni 1921 betreffende de verenigingen zonder winstoogmerk, de internationale verenigingen zonder winstoogmerk en de stichtingen" vervangen door de woorden "het Wetboek van vennootschappen en verenigingen".
```

### be-2024011752-gazette-article p-2d5007ffcf7be6d8304afeb5 (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Art. 19. In artikel 135 van hetzelfde besluit, gewijzigd bij het besluit van de Vlaamse Regering van 16 maart 2018, worden de volgende wijzigingen aangebracht:
1° in het tweede lid wordt het woord "bijdrage" vervangen door het woord "subsidie";
2° in het tweede lid wordt de laatste zin opgeheven;
3° in het derde lid wordt de eerste zin vervangen als volgt:
"De bodemsaneringsorganisatie kan in het jaar dat ze haar erkenning aanvraagt een aanvraag tot startsubsidiëring van haar werking in dat jaar indienen.".
```

### be-2024011752-gazette-article p-ad89eba2d03a7010ff8a26e3 (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Art. 20. In artikel 139 van hetzelfde besluit worden de volgende wijzigingen aangebracht:
1° het eerste lid wordt vervangen door wat volgt:
"Een aanvraag tot subsidiëring als vermeld in artikel 135, tweede lid, moet jaarlijks ingediend worden, uiterlijk op 31 maart van het jaar waarop de subsidie betrekking heeft.";
2° in het vijfde lid worden de eerste en de tweede zin vervangen als volgt:
"De Vlaamse Regering spreekt zich, uiterlijk op 30 november van het jaar waarop de subsidie betrekking heeft uit over de aanvraag tot subsidiëring. De Vlaamse Regering houdt bij dat besluit rekening met haar besluit over het voorstel van subsidiëringsprogramma en met de beschikbare begrotingskredieten.
```

### be-2024011752-gazette-article p-8d8f07ea7afab39e16e95b8b (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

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
Inhoudstafel van 13 januari 2025
Numac : 2024011752
2024011752
```

### be-2024011752-gazette-article p-c6d709db22fc586d237a17aa (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Vlaamse overheid
6 DECEMBER 2024. - Besluit van de Vlaamse Regering tot wijziging van het VLAREBO-besluit van 14 december 2007, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en het VLAREL van 19 november 2010
Voor de raadpleging van de tabel, zie beeld
6 DECEMBER 2024. - Besluit van de Vlaamse Regering tot wijziging van het VLAREBO-besluit van 14 december 2007, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, en het VLAREL van 19 november 2010
Rechtsgronden
Dit besluit is gebaseerd op:
- de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, artikel 20, gewijzigd bij de bijzondere wet van 16 juli 1993;
- het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, artikel 5.6.2, zesde lid, en artikel 5.6.3, eerste en derde lid, ingevoegd bij het decreet van 25 april 2014, artikel 5.6.5, tweede lid, ingevoegd bij het decreet van 25 april 2014 en gewijzigd bij het decreet van 8 december 2017, artikel 16.1.2, 1°, f), ingevoegd bij het decreet van 21 december 2007, en artikel 16.4.27, derde lid, ingevoegd bij het decreet van 21 december 2007 en gewijzigd bij het decreet van 8 juni 2018;
- het Bodemdecreet van 27 oktober 2006, artikel 2, 9°, artikel 5, § 4, artikel 15, artikel 28, § 2, en artikel 38, § 2, vervangen bij het decreet van 8 december 2017, artikel 48, artikel 51, gewijzigd bij het decreet van 28 maart 2014, artikel 57, artikel 63, § 1, derde lid, en artikel 63, § 2, tweede lid, vervangen bij het decreet van 12 december 2008, artikel 66, artikel 71, § 3, artikel 95, § 2, tweede lid, artikel 98, derde lid, vervangen bij het decreet van 28 maart 2014, artikel 104, § 2, 3°, artikel 109, § 2, 3°, artikel 115, § 4, eerste lid, 2°, artikel 122, § 3, het laatst gewijzigd bij het decreet van 30 juni 2017, artikel 122, § 4, derde lid, vervangen bij het decreet van 12 december 2008, artikel 138, § 1, het laatst gewijzigd bij het decreet van 8 december 2017, artikel 138, § 2, eerste lid, en artikel 139, § 2, gewijzigd bij het decreet van 8 december 2017, artikel 152, artikel 155, § 3, artikel 161bis, ingevoegd bij het decreet van 17 mei 2024, en artikel 162, § 1;
- het decreet van 28 maart 2014 tot wijziging van diverse bepalingen van het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, artikel 56 en 66.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- De Vlaamse minister, bevoegd voor de begroting, heeft zijn akkoord gegeven op 3 juni 2024.
- De Minaraad heeft bij brief van 24 juli 2024 meegedeeld geen advies te geven over het besluit.
- De Sociaal-Economische Raad van Vlaanderen heeft bij brief van 1 juli 2024 meegedeeld geen advies te geven over het besluit.
- De Raad van State heeft advies nr. 77.094/16 gegeven op 28 oktober 2024, met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
Juridisch kader
Dit besluit sluit aan bij de volgende regelgeving:
- de verordening (EU) nr. 2023/2831 van de Commissie van 13 december 2023 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de de-minimissteun;
- de wet van 16 mei 2003 tot vaststelling van de algemene bepalingen die gelden voor de begrotingen, de controle op de subsidies en voor de boekhouding van de gemeenschappen en de gewesten, alsook voor de organisatie van de controle door het Rekenhof;
```

### special-act-institutional-reform-1980-08-08 p-cc6ee01ba2629ecd67edd4db (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Art. 83. § 1. De (Regering), in de tot de bevoegdheid van de Gemeenschap of het Gewest behorende aangelegenheden : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° Beraadslaagt over ieder ontwerp van decreet of van koninklijk besluit of besluit, al naar het geval;
2° Stelt de bestemming van de begrotingskredieten voor;
3° Ontwerpt en coördineert het beleid van de Gemeenschap of het Gewest.
§ 2. Het beraad in de (Regering) komt in de plaats van het bij wet of koninklijk besluit voorgeschreven overleg in de Ministerraad of in een nationaal Ministercomité, telkens als het om een zaak gaat die tot de bevoegdheid van de (Regering) behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
§ 3. De bevoegdheden toegewezen aan een Minister bij wet, bij decreet of bij koninklijk besluit, worden uitgeoefend door de (Regering), telkens als het om een zaak gaat die tot de bevoegdheid van deze laatste behoort. <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Afdeling 4. _ Bekendmaking en inwerkingtreding van de besluiten.
```

### special-act-institutional-reform-1980-08-08 p-1fa46494327cc1183e91413e (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Art. 84.De bekendmaking en de inwerkingtreding van de besluiten van de (Regeringen) geschieden als volgt : <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
1° De besluiten van de (Regeringen) worden in het Belgisch Staatsblad bekendgemaakt met een vertaling in het Frans of in het Nederlands, naargelang van het geval. De besluiten van de (Waalse Regering) worden bekendgemaakt met bovendien een vertaling in het Duits. [1 Bij het verrichten van het vertaalwerk in het Duits houdt men rekening met de regels inzake terminologie zoals het bevoegde orgaan van de Duitstalige Gemeenschap ze heeft vastgelegd.]1 <W 1993-07-16/30, art. 127, Inwerkingtreding : 1993-07-30>
Wanneer zij geen belang hebben voor de algemeenheid van de burgers, mogen de in het eerste lid bedoelde besluiten evenwel bij uittreksel bekendgemaakt worden of het voorwerp zijn van een gewone vermelding in het Belgisch Staatsblad; wanneer hun bekendmaking geen openbaar nut heeft, mag daarvan afgezien worden.
2° De besluiten worden verbindend vanaf de tiende dag na die van hun bekendmaking, tenzij zij een andere termijn bepalen.
De besluiten waarvan kennis is gegeven aan de belanghebbenden, worden verbindend zodra daarvan kennis is gegeven of vanaf de bekendmaking, als deze voorafgaat.
----------
(1)<W 2024-01-24/05, art. 4, 061; Inwerkingtreding : 01-02-2024>
```

### special-act-institutional-reform-1980-08-08 p-c2f8bcc6679ec37218cf662c (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Art. 85. (opgeheven) <W 1993-07-16/30, art. 64, § 1, 006; Inwerkingtreding : 1993-07-30>
```

### be-2024011752-gazette-article p-0c4fb1974089cfbac02a41be (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Art. 39. In bijlage 17 van hetzelfde besluit, ingevoegd bij het besluit van de Vlaamse Regering van 1 maart 2013 en gewijzigd bij de besluiten van de Vlaamse Regering van 27 november 2015 en 18 maart 2016, wordt in de tabel de rij
Inhoudelijk vertrouwd raken met de bestaande standaardprocedures zodat de verschillende bodemonderzoeken en projecten correct kunnen worden uitgevoerd en gerapporteerd:
1° standaardprocedure 'beschrijvend bodemonderzoek';
2° standaardprocedure 'oriënterend en beschrijvend bodemonderzoek';
3° standaardprocedure 'bodemsaneringsproject';
4° standaardprocedure 'beperkt bodemsaneringsproject';
5° standaardprocedure 'bodemsaneringswerken, eindevaluatieonderzoek en nazorg'.
vervangen door de rij
Inhoudelijk vertrouwd raken met de bestaande standaardprocedures zodat de verschillende bodemonderzoeken en projecten correct kunnen worden uitgevoerd en gerapporteerd:
1° de standaardprocedure 'beschrijvend bodemonderzoek';
2° de standaardprocedure 'oriënterend en beschrijvend bodemonderzoek';
3° de standaardprocedure 'bodemsaneringsproject';
4° de standaardprocedure 'beperkt bodemsaneringsproject';
5° de standaardprocedure 'bodemsaneringswerken, eindevaluatieonderzoek en nazorg';
6° de standaardprocedure `gasolietankgerelateerd bodemonderzoek';
7° de standaardprocedure, vermeld in artikel 82octies van het Bodemdecreet.
".
HOOFDSTUK 4. - Slotbepalingen
```

### be-2024011752-gazette-article p-c628374541e3c11e869dcf04 (cited by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Art. 40. Artikel 5 en 13 treden in werking op 1 februari 2025.
```

### be-2024011752-gazette-article p-2553059addb079629332663d (context by lk-08c1c0af-04d6-4e08-a0c6-4671cedf3a8a)

```text
Art. 41. De minister, bevoegd voor de omgeving, is belast met de uitvoering van dit besluit.
Brussel, 6 december 2024.
De minister-president van de Vlaamse Regering,
M. DIEPENDAELE
De Vlaamse minister van Omgeving en Landbouw,
J. BROUNS
```

### flemish-permit-free-acts-decree-2010-07-16 p-dc0b611b524ef2543f994176 (context by lk-93afb03b-d702-4a86-925f-1ab497e9aa96)

```text
Art. 11.7.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor de aanleg [4 of wijziging]4 van de strikt noodzakelijke toegangen tot en opritten naar installaties van algemeen belang. [3 voor zover het hemelwater dat erop valt, [4 niet wordt afgevoerd van het eigen terrein]4.]3 [2 Deze vrijstelling van vergunningsplicht geldt niet voor het overwelven of inbuizen van grachten]2 [4 en waterlopen, behalve de overwelving of inbuizing van een baangracht, [5 , vermeld in artikel 12/1.3]5]4 ;
[5 Een omgevingsvergunning voor stedenbouwkundige handelingen is niet nodig voor het plaatsen van een decentrale afvalwaterzuiveringsinstallatie door of in opdracht van de rioolbeheerder, voor de behandeling van huishoudelijk afvalwater, met een zuiveringscapaciteit tot en met 100 inwonerequivalenten en een maximale oppervlakte van 250 vierkante meter. Deze vrijstelling geldt niet in vastgestelde archeologische zones.]5
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(2)<BVR 2021-05-07/18, art. 42, 016; Inwerkingtreding : 08-07-2021>
(3)<BVR 2023-02-10/14, art. 18, 019; Inwerkingtreding : 02-10-2023>
(4)<BVR 2024-06-07/26, art. 18, 021; Inwerkingtreding : 24-08-2024>
(5)<BVR 2026-02-06/03, art. 22, 023; Inwerkingtreding : 01-03-2026>
```

### flemish-permit-free-acts-decree-2010-07-16 p-832f8972fd17603d4384827f (cited by lk-93afb03b-d702-4a86-925f-1ab497e9aa96)

```text
Art. 11.8.Een [1 omgevingsvergunning voor stedenbouwkundige handelingen]1 is niet nodig voor de volgende handelingen die betrekking hebben op de bodemsanering, als ze opgenomen zijn in een conform verklaard bodemsaneringsproject en als er geen verhardingen worden aangelegd :
1° het plaatsen, veranderen of verwijderen van ondergrondse constructies of installaties;
2° het verwijderen en aanvullen van grond tot op de hoogte van het oorspronkelijke maaiveld;
3° het gedurende een periode van minder dan 6 maanden plaatsen van bovengrondse constructies of installaties.
----------
(1)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
```

### flemish-permit-free-acts-decree-2010-07-16 p-b3a030b9950e11441a623c65 (cited by lk-93afb03b-d702-4a86-925f-1ab497e9aa96)

```text
Art. 11.9.De vrijstelling, vermeld in artikel 11.1, tot en met artikel 11.8. geldt enkel voor zover deze [1 handelingen niet voor komen]1 op [2 bijlage 1 van het besluit van de Vlaamse Regering van 24 oktober 2025 tot uitvoering van titel IV van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wat betreft de milieueffectrapportage]2.
----------
(1)<BVR 2018-09-28/07, art. 23, 012; Inwerkingtreding : 22-11-2018>
(2)<BVR 2025-10-24/24, art. 84, 022; Inwerkingtreding : 01-12-2025>
HOOFDSTUK 12. - Telecommunicatie
```

### flemish-permit-free-acts-decree-2010-07-16 p-605c949c5f9e5c928b77d09d (context by lk-93afb03b-d702-4a86-925f-1ab497e9aa96)

```text
Art. 12.1 Een [2 omgevingsvergunning voor stedenbouwkundige handelingen]2 is niet nodig voor de volgende handelingen met betrekking tot zend- en ontvangstinstallaties voor telecommunicatie :
1° de plaatsing van de volledige installatie, binnen in bestaande gebouwen of constructies. In voorkomend geval wordt de zend- en ontvangstinstallatie geplaatst achter materialen die er hetzelfde uitzien als de bestaande materialen, maar die radiogolven doorlaten;
2° [1 de plaatsing van een installatie voor telecommunicatie aan de buitenkant van bestaande gebouwen of constructies, in de kleur van de gevel of de constructie, of in een neutrale, onopvallende kleur, als de installatie niet boven het gebouw of de constructie uitsteekt;]1
3 de plaatsing van een installatie op een bestaand gebouw gelegen in een industriegebied in de ruime zin. De totale hoogte van de dragende structuur bedraagt maximaal 5 meter boven het gebouw. De bijbehorende technische installatie wordt ondergebracht in het gebouw, ondergronds of op het dak;
4° de plaatsing van een installatie op een [3 ...]3 vergunde pyloon of mast op voorwaarde dat de hoogte niet toeneemt [3 ...]3;
5° de plaatsing van een installatie aan een bestaande vergunde hoogspanningspyloon, op voorwaarde dat de hoogte met maximaal vijf meter toeneemt en de bijbehorende technische installatie ondergronds geplaatst wordt of onmiddellijk aansluit bij de pyloon [3 , met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator]3;
6° de plaatsing van installaties op bestaande verlichtingspalen, met inbegrip van de vervanging ervan, op openbaar domein, op voorwaarde dat de installatie niet meer dan vijf meter boven de verlichtingsarmatuur of boven de bestaande infrastructuur uitsteekt;
7° de plaatsing van installaties en constructies ter verzekering van de stabiliteit en veiligheid bij bestaande installaties;
[1 8° [3 de plaatsing op de grond van installaties met een maximale hoogte van vijf meter, en de bij deze installaties horende ondergrondse constructies waarbij het maximaal bovengronds volume per openbare telecommunicatie-operator als volgt bedraagt :
a) drie kubieke meter als het hoogste punt van de hoogste antenne lager is dan 15 meter boven het maaiveld;
b) vijf kubieke meter als het hoogste punt van de hoogste antenne lager is dan 25 meter boven het maaiveld;
c) tien kubieke meter als het hoogste punt van de hoogste antenne lager is dan 35 meter boven het maaiveld;
d) dertig kubieke meter als het hoogste punt van de hoogste antenne hoger is dan 35 meter boven het maaiveld;]3]1
[3 9° de plaatsing op openbaar domein van installaties met een maximaal volume van dertig kubieke meter per openbare telecommunicatie-operator en met een maximale hoogte van vijf meter.]3
----------
(1)<BVR 2016-07-15/42, art. 29, 008; Inwerkingtreding : 29-09-2016>
(2)<BVR 2015-11-27/29, art. 683, 009; Inwerkingtreding : 23-02-2017>
(3)<BVR 2018-09-28/07, art. 24, 012; Inwerkingtreding : 22-11-2018>
```

### eu-f-gas-regulation-2024-573 p-aedb66dee82941a2b87665ca (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
Artikel 7
Bewaren van gegevens
1.
Exploitanten van apparatuur die op grond van artikel 5, lid 1, op lekken moet worden gecontroleerd, houden voor elke daaronder vallende apparatuur een register bij met daarin de volgende gegevens:
a)
de hoeveelheid en het type gassen die de apparatuur bevat, waarbij de tijdens de installatie toegevoegde hoeveelheid afzonderlijk wordt vermeld, indien van toepassing;
b)
de hoeveelheden gassen die tijdens onderhoud en service of als gevolg van lekkage worden toegevoegd, waaronder de datum van die toevoeging;
c)
de hoeveelheid teruggewonnen gassen;
d)
indien gassen worden toegevoegd, de hoeveelheid en het type van die gassen en of die gerecycled of geregenereerd zijn, met de naam en het adres van het recycling- of regeneratiebedrijf in de Unie en, waar van toepassing, het certificeringsnummer;
e)
de identiteit van de onderneming die de apparatuur heeft geïnstalleerd, geservicet, onderhouden en, indien van toepassing, teruggewonnen, gerepareerd, op lekken gecontroleerd of buiten dienst gesteld, met inbegrip van, indien van toepassing, het nummer van het certificaat, en indien de onderneming die verantwoordelijk is voor de uitvoering van die activiteiten een rechtspersoon is, zowel de identificatiegegevens van de onderneming als van de natuurlijke persoon die de activiteiten uitvoert;
f)
de datums waarop de uit hoofde van artikel 5, lid 1, controles zijn uitgevoerd en de resultaten daarvan, alsook de datums en resultaten van eventuele reparaties van lekken;
g)
indien de apparatuur buiten dienst is gesteld, de maatregelen die zijn genomen om de gassen terug te winnen en te verwijderen.
2.
Tenzij de in lid 1 bedoelde gegevens in een door de bevoegde autoriteiten opgezette databank worden opgenomen, gelden de volgende regels:
```

### eu-f-gas-regulation-2024-573 p-b74e06c07974f48e5ea039e4 (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
a)
de in lid 1 bedoelde exploitanten bewaren gedurende ten minste vijf jaar de in dat lid bedoelde gegevens;
b)
ondernemingen die de in lid 1, punt e), bedoelde activiteiten voor exploitanten uitvoeren, bewaren gedurende ten minste vijf jaar een kopie van de in lid 1 bedoelde gegevens.
De in lid 1 bedoelde gegevens worden op verzoek ter beschikking gesteld van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
3.
Voor de toepassing van artikel 11, lid 6, moeten ondernemingen die de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leveren, relevante informatie over de kopers van die gefluoreerde broeikasgassen registreren, met inbegrip van de volgende gegevens:
a)
het nummer van het certificaat van elke koper;
b)
de respectieve aangekochte hoeveelheden van die gassen.
De ondernemingen die de gassen leveren houden die gegevens ten minste vijf jaar bij en stellen die gegevens op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
4.
Voor de toepassing van artikel 11, lid 7, houden de ondernemingen die niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur verkopen een register bij van de verkochte apparatuur en van de gecertificeerde ondernemingen die de installatie zullen uitvoeren. De ondernemingen die de in artikel 11, lid 7, bedoelde apparatuur verkopen, houdt die gegevens gedurende ten minste vijf jaar bij en stelt die op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat.
5.
Ondernemingen die in deel 1 van bijlage I opgenomen stoffen, die bestemd zijn voor vrijgestelde toepassingen als vermeld in artikel 16, lid 2, produceren, ook als bijproduct, in de handel brengen, leveren of ontvangen, houden regsisters bij die, naargelang het geval, ten minste de volgende informatie bevatten:
a)
de naam van de stof of van het mengsel dat een dergelijke stof bevat;
b)
de in het betreffende kalenderjaar geproduceerde, ingevoerde, uitgevoerde, geregenereerde of vernietigde hoeveelheid ervan;
```

### eu-f-gas-regulation-2024-573 p-650d8dfae9dcaf59c01ba7ad (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
c)
de in het betreffende kalenderjaar geleverde en ontvangen hoeveelheid ervan, opgesplitst per individuele leverancier of ontvanger;
d)
de namen en contactgegevens van de leveranciers of ontvangers;
e)
de tijdens het betrokken kalenderjaar verbruikte hoeveelheid ervan, met precisering van het feitelijke gebruik, en
f)
de op 1 januari en 31 december van het betrokken kalenderjaar opgeslagen hoeveelheid.
De ondernemingen houden de in de eerste alinea bedoelde registers bij gedurende ten minste vijf jaar na de productie, het in de handel brengen, de levering of de ontvangst, en stellen die op verzoek ter beschikking van de bevoegde autoriteiten van de betrokken lidstaat of van de Commissie. Die bevoegde autoriteiten en de Commissie waarborgen de vertrouwelijkheid van de in die registers opgenomen informatie.
6.
De Commissie mag door middel van een uitvoeringshandeling de vorm van de in de leden 1, 3, 4 en 5 bedoelde gegevens bepalen en aangeven hoe die moeten worden opgesteld en bijgehouden. De uitvoeringshandeling wordt vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
```

### eu-f-gas-regulation-2024-573 p-17ce83cbc9f52e6225dd42b1 (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
Artikel 6
Lekkagedetectiesystemen
1.
De exploitanten van in artikel 5, lid 2, punten a) tot en met d), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer, of 100 kg of meer van in bijlage II, deel 1, vermelde gassen, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
2.
De exploitanten van in artikel 5, lid 2, punten e) en f), genoemde stationaire apparatuur die in bijlage I vermelde gefluoreerde broeikasgassen bevat in hoeveelheden van 500 ton CO2-equivalent of meer en die na 1 januari 2017 is geïnstalleerd, zorgen ervoor dat de apparatuur is voorzien van een lekkagedetectiesysteem dat de exploitant of een onderhoudsbedrijf voor elke lekkage waarschuwt.
3.
De exploitanten van in artikel 5, lid 2, punten a) tot en met e), genoemde stationaire apparatuur waarop lid 1 of 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de twaalf maanden worden gecontroleerd, teneinde de goede werking ervan te garanderen.
4.
De exploitanten van in artikel 5, lid 2, punt f), genoemde stationaire apparatuur waarop lid 2 van dit artikel van toepassing is, zorgen ervoor dat lekkagedetectiesystemen ten minste om de zes jaar worden gecontroleerd, teneinde de goede werking ervan te garanderen.
```

### eu-f-gas-regulation-2024-573 p-16d9ceef39b619d073b25fd1 (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
Artikel 14, lid 2, tweede alinea, en artikel 19 van Verordening (EU) nr. 517/2014, zoals van toepassing op 10 maart 2024 blijft van toepassing met betrekking tot de verslagperiode vanaf 1 januari 2023 tot en met 31 december 2023.
4.
Het overeenkomstig artikel 16, lid 5, van Verordening (EU) nr. 517/2014 toegewezen quotum blijft geldig met het oog op de naleving van deze verordening. De in artikel 15, lid 2, tweede alinea, punt f), van Verordening (EU) nr. 517/2014 bedoelde vrijstelling voor fluorkoolwaterstoffen blijft van toepassing tot en met 31 december 2024.
5.
Verwijzingen naar de ingetrokken verordening gelden als verwijzingen naar de deze verordening, overeenkomstig de concordantietabel in bijlage X.
```

### eu-f-gas-regulation-2024-573 p-e618dbead0a7d42b62a6950f (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
Artikel 38
Inwerkingtreding en toepassing
Deze verordening treedt in werking op de twintigste dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie.
```

### eu-f-gas-regulation-2024-573 p-a4b0924c5eed93d4a4666145 (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
Artikel 12 en artikel 17, lid 5, zijn van toepassing met ingang van 1 januari 2025.
```

### eu-f-gas-regulation-2024-573 p-f1055edd3618261bf07314fa (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
02024R0573 — NL — 20.02.2024 — 000.006
Onderstaande tekst dient louter ter informatie en is juridisch niet bindend. De EU-instellingen zijn niet aansprakelijk voor de inhoud. Alleen de besluiten die zijn gepubliceerd in het Publicatieblad van de Europese Unie (te raadplegen in EUR-Lex) zijn authentiek. Deze officiële versies zijn rechtstreeks toegankelijk via de links in dit document
►B
VERORDENING (EU) 2024/573 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 februari 2024
betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014
(Voor de EER relevante tekst)
(PB L 573 van 20.2.2024, blz. 1)
Gerectificeerd bij:
►C1
Rectificatie, PB L 90731, 19.11.2024, blz. 1 (2024/573)
►C2
Rectificatie, PB L 90271, 24.3.2025, blz. 1 (2024/573)
►C3
Rectificatie, PB L 90393, 7.5.2025, blz. 1 (2024/573)
▼B
VERORDENING (EU) 2024/573 VAN HET EUROPEES PARLEMENT EN DE RAAD
van 7 februari 2024
betreffende gefluoreerde broeikasgassen, tot wijziging van Richtlijn (EU) 2019/1937 en tot intrekking van Verordening (EU) nr. 517/2014
(Voor de EER relevante tekst)
```

### eu-f-gas-regulation-2024-573 p-37071a52c57f269fbb12b69f (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
HOOFDSTUK I
Algemene bepalingen
```

### eu-f-gas-regulation-2024-573 p-2403ea37ed29be57553878f1 (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
c)
tijdelijk verbod op het gebruik, de productie, de invoer, de uitvoer of het in de handel brengen van de gefluoreerde broeikasgassen of producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, in geval van een ernstige inbreuk of van herhaalde inbreuken.
4.
De in lid 3, punt a), bedoelde administratieve financiële sancties staan in verhouding tot de milieuschade, indien van toepassing, en ontnemen de verantwoordelijken daadwerkelijk de economische voordelen die uit hun inbreuken voortvloeien. De administratieve financiële sancties worden zwaarder naarmate de inbreuken herhaald worden.
In geval van het illegaal produceren, invoeren, uitvoeren, in de handel brengen of gebruiken van gefluoreerde broeikasgassen of van producten en apparatuur die die gassen bevatten of nodig hebben voor hun werking, bedraagt de maximale administratieve financiële sanctie ten minste vijf keer de marktwaarde van de betrokken gassen of producten en apparatuur. Indien dergelijke inbreuken binnen een periode van vijf jaar worden herhaald, bedraagt de maximale administratieve financiële sanctie ten minste acht keer de marktwaarde van de betrokken gassen of producten en apparatuur.
5.
Afgezien van de in lid 1 bedoelde sancties mag aan ondernemingen die zich schuldig hebben gemaakt aan een overschrijding van het quotum voor het in de handel brengen van fluorkoolwaterstoffen dat hun overeenkomstig artikel 17, lid 4, is toegewezen of dat overeenkomstig artikel 21, lid 1, aan hen is overgedragen, slechts een gereduceerd quotum worden toegewezen voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding.
De omvang van de reductie wordt bepaald op 200 % van de hoeveelheid waarmee het quotum is overschreden. Indien de omvang van de reductie groter is dan de overeenkomstig artikel 17, lid 4, toe te wijzen omvang als een quotum voor de toewijzingsperiode die volgt na de ontdekking van de overschrijding, wordt voor die toewijzingsperiode geen quotum toegewezen en wordt het quotum voor de volgende toewijzingsperioden op dezelfde manier gereduceerd totdat de volledige omvang in mindering is gebracht. De reducties worden geregistreerd in het F-gasportaal.
```

### eu-f-gas-regulation-2024-573 p-c1b6e3833a87b55fcf168b8b (cited by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
Artikel 32
Uitoefening van de bevoegdheidsdelegatie
1.
De bevoegdheid om gedelegeerde handelingen vast te stellen, wordt aan de Commissie toegekend onder de in dit artikel neergelegde voorwaarden.
▼C2
2.
De bevoegdheid om de in artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, bedoelde gedelegeerde handelingen vast te stellen, wordt met ingang vanaf 11 maart 2024 voor onbepaalde tijd aan de Commissie toegekend.
3.
Het Europees Parlement of de Raad kan de in artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, bedoelde bevoegdheidsdelegatie te allen tijde intrekken. Het besluit tot intrekking beëindigt de delegatie van de in dat besluit genoemde bevoegdheid. Het wordt van kracht op de dag na die van de bekendmaking ervan in het Publicatieblad van de Europese Unie of op een daarin genoemde latere datum. Het laat de geldigheid van de reeds van kracht zijnde gedelegeerde handelingen onverlet.
▼B
4.
Vóór de vaststelling van een gedelegeerde handeling raadpleegt de Commissie de door elke lidstaat aangewezen deskundigen overeenkomstig de beginselen die zijn neergelegd in het Interinstitutioneel Akkoord van 13 april 2016 over beter wetgeven.
5.
Zodra de Commissie een gedelegeerde handeling heeft vastgesteld, doet zij daarvan gelijktijdig kennisgeving aan het Europees Parlement en de Raad.
▼C2
6.
Een op grond van artikel 8, lid 12, artikel 12, lid 18, artikel 16, lid 3, artikel 17, lid 6, artikel 17, lid 7, tweede alinea, artikel 24, lid 1, artikel 25, lid 2, artikel 35, lid 1, en artikel 35, lid 2, vastgestelde gedelegeerde handeling treedt alleen in werking indien het Europees Parlement noch de Raad daartegen binnen een termijn van twee maanden na de kennisgeving van de handeling aan het Europees Parlement en de Raad bezwaar heeft gemaakt, of indien zowel het Europees Parlement als de Raad voor het verstrijken van die termijn de Commissie hebben medegedeeld dat zij daartegen geen bezwaar zullen maken. Die termijn wordt op initiatief van het Europees Parlement of de Raad met twee maanden verlengd.
▼B
```

### eu-f-gas-regulation-2024-573 p-f3aba5e9c3385bb734a1b8d2 (context by lk-b7a910cd-e25a-4b13-8c40-8df9b31c000d)

```text
Artikel 33
Overlegforum
De Commissie richt een overlegforum op om advies en expertise te verstrekken in verband met de uitvoering van deze verordening. Het reglement van orde van het overlegforum wordt door de Commissie vastgesteld en gepubliceerd. Het overlegforum betrekt indien relevant het Europees Geneesmiddelenbureau.
```

### eu-f-gas-regulation-2024-573 p-010a59e2abf22e1aefe376c8 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
c) gefluoreerde broeikasgassen voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2032
►C3
d) gefluoreerde broeikasgassen met een GWP van 750 of meer, voor chillers met een nominale capaciteit van meer dan 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen. ◄
1 januari 2027
STATIONAIRE KLIMAATREGELINGSAPPARATUUR EN STATIONAIRE WARMTEPOMPEN
8) Autonoom opererende klimaatregelingsapparatuur en warmtepompen, met uitzondering van chillers:
a) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen die door de eindgebruiker van de ene kamer naar de andere kan worden verplaatst en die HFK’s met een GWP van 150 of meer bevat;
1 januari 2020
b) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
c) klimaatregelingsapparatuur met stekkeraansluiting voor gebouwen, monoblokklimaatregelingsapparatuur, andere autonoom opererende klimaatregelingsapparatuur en autonoom opererende warmtepompen, met een nominale capaciteit van maximaal 12 kW die gefluoreerde broeikasgassen bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen alternatieven voor gefluoreerde broeikasgassen kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2032
d) monoblokklimaatregelings- en andere autonoom opererende klimaatregelingsapparatuur en warmtepompen, met een nominale capaciteit van meer dan 12 kW maar niet meer dan 50 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750;
1 januari 2027
e) andere autonoom opererende klimaatregelingsapparatuur en warmtepompen die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat(ten), behalve indien dat nodig is om aan veiligheidseisen te voldoen. Indien er op grond van veiligheidseisen op het bedrijfsterrein geen gefluoreerde broeikasgassen met een GWP van minder dan 150 kunnen worden gebruikt, bedraagt de GWP-grenswaarde 750.
1 januari 2030
9) Split-klimaatregelingsapparatuur en warmtepompen (1):
a) Afzonderlijke splitsystemen die minder dan 3 kg van de in bijlage I opgenomen gefluoreerde broeikasgassen bevatten, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking;
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-751c2ba6c5c0a785af812f11 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
b) Lucht-water-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
c) Lucht-lucht-splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
d) Splitsystemen met een nominaal vermogen tot en met 12 kW die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2035
e) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 750 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2029
f) Splitsystemen met een nominaal vermogen van meer dan 12 kW die gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2033
ANDERE PRODUCTEN EN APPARATUUR
10) Niet-ingesloten systemen voor directe verdamping die HFK’s en PFK’s als koelmiddelen bevatten.
4 juli 2007
11) Brandbeveiligingsapparatuur
a) die PFK’s bevat;
4 juli 2007
b) die HFK-23 bevat;
1 januari 2016
c) die andere in bijlage I opgenomen gefluoreerde broeikasgassen bevat of nodig heeft, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
```

### eu-f-gas-regulation-2024-573 p-140fd374db944886d9764c84 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
12) Vensters voor particuliere woningen die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
13) Andere vensters die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2008
14) Schoeisel dat in bijlage I opgenomen gefluoreerde broeikasgassen bevat.
4 juli 2006
15) Banden die in bijlage I opgenomen gefluoreerde broeikasgassen bevatten.
4 juli 2007
16) Ééncomponentschuimen die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen.
4 juli 2008
17) Schuimen:
a) Geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevatten, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2020
b) Ander schuim dan geëxtrudeerd polystyreenschuim (XPS) dat HFK’s met een GWP van 150 of meer bevat, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen;
1 januari 2023
c) Soorten schuim die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen.
1 januari 2033
18) Aerosolen die in de handel worden gebracht om aan het grote publiek voor amusements- of decoratiedoeleinden te worden verkocht, zoals opgenomen in punt 40 van bijlage XVII bij Verordening (EG) nr. 1907/2006, en signaalhoornen die HFK’s met een GWP van 150 of meer bevatten.
4 juli 2009
19) Technische aerosolen:
```

### eu-f-gas-regulation-2024-573 p-914440b6dda2ae9adfd58536 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Dit artikel belet de lidstaten niet om meer certificerings- en opleidingsprogramma’s in te stellen met betrekking tot andere dan de in lid 1 bedoelde apparatuur en activiteiten.
HOOFDSTUK III
Beperkingen en regulering van het gebruik
```

### eu-f-gas-regulation-2024-573 p-72af2cdf20072e9576b288ef (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Artikel 11
Beperkingen op het in de handel brengen en de verkoop
1.
Het in de handel brengen van de in bijlage IV vermelde producten, met inbegrip van onderdelen daarvan, en apparatuur, met een vrijstelling voor militaire apparatuur, is met ingang van de in die bijlage vastgestelde datum verboden, waarbij voor zover van toepassing wordt gedifferentieerd naargelang van het type of het aardopwarmingsvermogen van het gas.
In afwijking van de eerste alinea is het in de handel brengen van onderdelen van producten en apparatuur die nodig zijn voor de reparatie en de service van de in bijlage IV vermelde bestaande apparatuur toegestaan, mits de reparatie of de service niet leidt tot:
a)
een verhoging van de capaciteit van het product of de apparatuur;
b)
een toename van de hoeveelheid gefluoreerde broeikasgassen in het product of de apparatuur, of
c)
een verandering in het gebruikte type gefluoreerde broeikasgassen die zou leiden tot een toename van het aardopwarmingsvermogen van het gebruikte gefluoreerde broeikasgas.
Producten en apparatuur, met inbegrip van onderdelen daarvan, die na de in de eerste alinea genoemde datum op onrechtmatige wijze in de handel zijn gebracht, mogen nadien niet meer worden gebruikt, geleverd of aan andere personen beschikbaar worden gesteld binnen de Unie, al dan niet tegen betaling, noch worden uitgevoerd. Wederuitvoer van dergelijke producten en apparatuur is toegestaan wanneer de niet-naleving van deze verordening is vastgesteld vóór het in het vrije verkeer brengen van goederen met het oog op invoer, overeenkomstig de in artikel 23, lid 12, bedoelde maatregelen. Dergelijke producten en apparatuur mogen alleen worden opgeslagen of vervoerd voor latere verwijdering en voor de terugwinning van het gas voorafgaand aan de verwijdering op grond van artikel 8 of voor de wederuitvoer ervan.
De wederuitvoer van producten en apparatuur waarvoor de niet-naleving van deze verordening is vastgesteld voordat zij in het vrije verkeer worden gebracht, is toegestaan. In dergelijke gevallen is artikel 22, lid 3, niet van toepassing.
▼C2
Één jaar na de in bijlage IV genoemde individuele datums wordt de latere levering of het al dan niet tegen betaling beschikbaar stellen aan een andere persoon in de Unie van producten of apparatuur die vóór de in de eerste alinea bedoelde datum legaal in de handel zijn gebracht, alleen toegestaan indien wordt aangetoond dat het product of de apparatuur vóór die datum legaal in de handel is gebracht.
▼B
2.
Het in de eerste alinea van lid 1 bedoelde verbod geldt niet voor apparatuur waarvoor op grond van uit hoofde van Richtlijn 2009/125/EG vastgestelde eisen inzake ecologisch ontwerp is vastgesteld dat de CO2-equivalente emissies tijdens de levenscyclus ervan lager zijn dan die van equivalente apparatuur die aan die desbetreffende eisen inzake ecologisch ontwerp voldoet.
3.
Naast de in punt 1 van bijlage IV opgenomen verboden op het in de handel brengen, is het verboden om niet-navulbare houders voor de in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen leeg of volledig dan wel gedeeltelijk gevuld al dan niet tegen betaling in te voeren, verder te leveren of aan andere personen beschikbaar te stellen binnen de Unie, te gebruiken of uit te voeren. Dergelijke houders mogen alleen worden opgeslagen of vervoerd om vervolgens te worden verwijderd. Dit lid geldt niet voor houders van gefluoreerde broeikasgassen voor analytische of laboratoriumtoepassingen.
```

### eu-f-gas-regulation-2024-573 p-d86417ec4d5d718aa243d0c4 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
De eerste alinea geldt voor niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast (niet-navulbaar), en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
4.
Ondernemingen die navulbare houders voor gefluoreerde broeikasgassen in de handel brengen, leggen een conformiteitsverklaring over, met inbegrip van bewijs waaruit blijkt dat er bindende regelingen zijn ingevoerd voor het terugzenden van die houders met het oog op navulling, waarbij met name de relevante actoren worden geïdentificeerd, met vermelding van hun verplichtingen en de desbetreffende logistieke regelingen. Die regelingen worden bindend gemaakt voor de distributeurs van de navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers.
De in de eerste alinea bedoelde ondernemingen bewaren de conformiteitsverklaring gedurende een periode van ten minste vijf jaar vanaf het in de handel brengen van de navulbare houders voor gefluoreerde broeikasgassen en stellen die verklaring op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie. De leveranciers van navulbare houders voor gefluoreerde broeikasgassen aan eindgebruikers bewaren gedurende een periode van ten minste vijf jaar vanaf levering aan de eindgebruiker bewijs van naleving van de in de eerste alinea bedoelde bindende regelingen, en stellen dat bewijs op verzoek ter beschikking van de bevoegde autoriteit van de betrokken lidstaat of van de Commissie.
De Commissie kan door middel van uitvoeringshandelingen de vereisten vaststellen voor het opnemen van de elementen die essentieel zijn voor de in de eerste alinea van dit lid bedoelde bindende regelingen in de conformiteitsverklaring. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
5.
Op grond van een onderbouwd verzoek van een bevoegde autoriteit van een lidstaat en rekening houdend met de doelstellingen van deze verordening kan de Commissie, bij wijze van uitzondering, door middel van uitvoeringshandelingen, een vrijstelling van maximaal vier jaar toestaan teneinde het in de handel brengen mogelijk te maken van de in de lijst van bijlage IV vermelde producten en apparatuur, of, in afwijking van artikel 13, lid 9, teneinde het in bedrijf stellen mogelijk te maken van nieuwe of uitgebreide elektrische schakelinrichtingen, met inbegrip van onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, indien is aangetoond dat:
a)
voor een specifiek product of een specifieke apparatuur, of voor een specifieke categorie producten of apparatuur, alternatieven niet beschikbaar zijn of om technische of veiligheidsredenen niet kunnen worden gebruikt, of
b)
indien het gebruik van technisch uitvoerbare en veilige alternatieven buitensporige kosten met zich mee zou brengen.
Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
6.
Alleen natuurlijke personen die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat, of ondernemingen die natuurlijke personen in dienst hebben die houder zijn van een uit hoofde van artikel 10, lid 1, eerste alinea, punt a), vereist certificaat of een uit hoofde van artikel 10, lid 1, tweede alinea, vereist opleidingsattest, mogen de in bijlage I of in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen aankopen voor het verrichten van de installatie, het onderhoud, de service, of de reparatie van apparatuur die dergelijke gassen bevat of nodig heeft voor haar werking, zoals bedoeld in artikel 5, lid 2, punten a) tot en met f), en in artikel 5, lid 3, punten a) en b), en zoals bestreken door artikel 10, lid 1, tweede alinea. Die gassen worden door verkopers uitsluitend verkocht of voor verkoop aangeboden, direct of indirect, aan de in dit lid bedoelde ondernemingen.
Dit lid belet niet dat niet-gecertificeerde ondernemingen die de in de eerste alinea bedoelde activiteiten niet verrichten, de in bijlage I en in deel 1 van bijlage II genoemde gefluoreerde broeikasgassen inzamelen, vervoeren of afleveren.
7.
```

### eu-f-gas-regulation-2024-573 p-e7c29188ad0368c69169cf2c (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Niet-hermetisch gesloten, met in bijlage I en in deel 1 van bijlage II vermelde gefluoreerde broeikasgassen gevulde apparatuur mag uitsluitend aan een eindgebruiker worden verkocht indien wordt aangetoond dat de installatie wordt verricht door een overeenkomstig artikel 10 gecertificeerde onderneming.
8.
Alleen ondernemingen met een vestiging binnen de Unie, of die een enige vertegenwoordiger met een vestiging binnen de Unie hebben aangewezen die de volledige verantwoordelijkheid voor de naleving van deze verordening op zich neemt, mogen gefluoreerde broeikasgassen in bulk in de handel brengen en verder leveren. De enige vertegenwoordiger kan de vertegenwoordiger zijn die is aangewezen op grond van artikel 8 van Verordening (EG) nr. 1907/2006.
```

### eu-f-gas-regulation-2024-573 p-5f7515f155a04f1275352373 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Artikel 12
Etikettering en product- en apparatuurinformatie
1.
▼C2
Producten en apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, worden alleen in de handel gebracht, verder geleverd of aangeboden aan andere personen als zij voorzien zijn van een etiket. Dat geldt voor:
▼B
a)
koelingapparatuur;
b)
klimaatregelingsapparatuur;
c)
warmtepompen;
d)
brandbeveiligingsapparatuur;
e)
elektrische schakelinrichtingen;
f)
spuitbussen die gefluoreerde broeikasgassen bevatten, met inbegrip van doseerinhalatoren;
g)
alle houders van gefluoreerde broeikasgassen;
```

### eu-f-gas-regulation-2024-573 p-2ac496983029ac0ca5674d0f (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
h)
oplosmiddelen op basis van gefluoreerde broeikasgassen, of
i)
organische rankinecycli.
2.
De producten of apparatuur waarvoor een vrijstelling geldt zoals bedoeld in artikel 11, lid 5, evenals de producten of apparatuur die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten waarvoor een vrijstelling geldt zoals bedoeld in artikel 16, lid 4, worden dienovereenkomstig geëtiketteerd, met vermelding van de einddatum van de vrijstelling, en er wordt op vermeld dat die producten of apparatuur uitsluitend mogen worden gebruikt voor het doel waarvoor een vrijstelling uit hoofde van dat artikel is verleend.
3.
Op het op grond van lid 1 vereiste etiket wordt:
a)
vermeld dat het product of de apparatuur gefluoreerde broeikasgassen bevat of nodig heeft voor zijn of haar werking;
b)
de door de industrie aanvaarde benaming van de betreffende gefluoreerde broeikasgassen aangegeven of, bij gebreke van een dergelijke benaming, de chemische naam;
c)
met ingang van 1 januari 2017 aangegeven hoeveel gefluoreerde broeikasgassen het product of de apparatuur bevat, uitgedrukt in gewicht en CO2-equivalent, of voor hoeveel gefluoreerde broeikasgassen de apparatuur is ontworpen, en het aardopwarmingsvermogen van dergelijke gassen.
Op het etiket wordt, voor zover van toepassing, vermeld:
a)
dat de gefluoreerde broeikasgassen zich in hermetisch gesloten apparatuur bevinden;
b)
dat het geteste lekkagepercentage voor elektrische schakelinrichtingen minder dan 0,1 % per jaar volgens de technische specificatie van de fabrikant bedraagt.
Wanneer producten of apparatuur zijn omgebouwd en de gefluoreerde broeikasgassen zijn gewijzigd, worden die producten of apparatuur opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in dit lid.
```

### eu-f-gas-regulation-2024-573 p-c435cb474bc7423307c85687 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
4.
Het op grond van lid 1 vereiste etiket is duidelijk leesbaar en onuitwisbaar, en is aangebracht:
a)
nabij de service-aansluitingen voor het vullen of terugwinnen van het gefluoreerde broeikasgas, of
b)
op het gedeelte van het product of de apparatuur dat het gefluoreerde broeikasgas bevat.
Het etiket is gesteld in de officiële talen van de lidstaat waarin het product of de apparatuur in de handel wordt gebracht, wordt aangeboden of wordt geleverd.
5.
Schuimen en vooraf gemengde polyolen die in de bijlagen I en II vermelde gefluoreerde broeikasgassen bevatten, mogen niet in de handel worden gebracht, worden aangeboden of worden geleverd, tenzij de gefluoreerde broeikasgassen zijn aangegeven op een etiket waarop de door de industrie aanvaarde benaming of, bij gebreke van een dergelijke benaming, de chemische naam is vermeld. Op het etiket is duidelijk aangegeven dat het schuim of vooraf gemengde polyol gefluoreerde broeikasgassen bevat. Bij schuimpanelen en gelamineerde platen wordt die informatie duidelijk en onuitwisbaar op de panelen of platen vermeld.
6.
Indien relevant worden nagevulde houders die gefluoreerde broeikasgassen bevatten opnieuw geëtiketteerd met bijgewerkte informatie zoals bedoeld in de eerste alinea van lid 3.
7.
Houders die de in de bijlagen I en II vermelde geregenereerde of gerecyclede gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de stof is geregenereerd of gerecycled. In het geval van regeneratie wordt informatie over het nummer van de partij en de naam en het adres van de regeneratie-inrichting in de Unie vermeld.
8.
Houders die voor vernietiging in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor vernietiging.
9.
Houders die voor rechtstreekse uitvoer bedoelde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend bestemd is voor rechtstreekse uitvoer.
10.
Houders die voor gebruik in militaire apparatuur in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
11.
```

### eu-f-gas-regulation-2024-573 p-2f0fca0f4b54f5ff5442746b (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Houders die de in de bijlagen I en II vermelde gefluoreerde broeikasgassen die in de handel worden gebracht bevatten, worden aangeboden of worden geleverd voor het etsen van halfgeleidermateriaal of het reinigen van kamers voor chemische dampafzetting in de sector fabricage van halfgeleiders moeten worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
12.
Houders die voor gebruik als grondstof in de handel gebrachte, aangeboden of geleverde en in bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend als grondstof mag worden gebruikt.
13.
Houders die voor de vervaardiging van doseerinhalatoren voor de toediening van farmaceutische ingrediënten in de handel gebrachte, aangeboden of geleverde en in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, worden voorzien van een etiket waarop is vermeld dat de inhoud van de houder uitsluitend voor dat doel mag worden gebruikt.
▼C1
14.
In het geval van houders die in deel 1 van bijlage I vermelde gefluoreerde broeikasgassen bevatten, bevat het in de leden 8 tot en met 12 bedoelde etiket de vermelding “vrijgesteld van quota uit hoofde van Verordening (EU) 2024/573 van het Europees Parlement en de Raad”.
▼B
Indien de in de eerste alinea van dit lid en in de leden 8 tot en met 12 bedoelde etiketteringsvoorschriften niet van toepassing zijn, zijn de fluorkoolwaterstoffen onderworpen aan de quotumvoorschriften op grond van artikel 16, lid 1.
15.
In de gevallen bedoeld in punt 2, b), punt 4, punt 5, c), punt 7, b), c) en d), punt 8, b) tot en met e), punt 9, b) tot en met f), punt 11, c), punt 16, punt 17, a), b) en c), en punt 19, a) en b), van bijlage IV, moet op het etiket van het product of de apparatuur worden vermeld dat het alleen mag worden gebruikt indien dat volgens de veiligheidseisen of nationale veiligheidsnormen, naargelang het geval, vereist is. Die veiligheidseisen of nationale veiligheidsnormen worden op het etiket vermeld. In de in de punten 19 en 21 van bijlage IV bedoelde gevallen moet op het etiket van het product of de apparatuur worden vermeld dat het product of de apparatuur alleen mag worden gebruikt indien dat volgens de op het etiket aangegeven medische toepassing vereist is.
16.
De in de leden 3 en 5 bedoelde informatie wordt opgenomen in de handleidingen van de betrokken producten en apparatuur.
Bij producten en apparatuur die de in de bijlagen I en II opgenomen gefluoreerde broeikasgassen bevatten met een aardopwarmingsvermogen van 150 of meer, wordt die informatie ook in beschrijvingen voor reclamedoeleinden opgenomen.
17.
De Commissie kan door middel van uitvoeringshandelingen de vorm van de in lid 1 en de leden 4 tot en met 15 van dit artikel bedoelde etiketten bepalen. Die uitvoeringshandelingen worden vastgesteld volgens de in artikel 34, lid 2, bedoelde onderzoeksprocedure.
18.
De Commissie is bevoegd om overeenkomstig artikel 32 gedelegeerde handelingen vast te stellen tot wijziging van de in de leden 4 tot en met 15 van dit artikel vastgestelde etiketteringsvoorschriften, indien zulks passend is in het licht van de commerciële of technologische ontwikkeling.
```

### eu-f-gas-regulation-2024-573 p-56118404186f6e72f43aa26b (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Artikel 13
Regulering van het gebruik
1.
Het gebruik van SF6 bij het spuitgieten van magnesium en bij de recycling van spuit-gietlegeringen van magnesium is verboden.
2.
Het gebruik van SF6 voor het vullen van autobanden is verboden.
3.
Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur met een hoeveelheid koelmiddelvulling van 40 ton CO2-equivalent of meer is verboden. Het gebruik van gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van koelingapparatuur is met ingang van 1 januari 2025 verboden.
De in de eerste alinea bedoelde verboden gelden niet voor militaire apparatuur of apparatuur die bedoeld is voor toepassingen die ontworpen zijn om producten te koelen tot temperaturen onder - 50 °C.
Tot 1 januari 2030 zijn de in de eerste alinea bedoelde verboden niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande koelingapparatuur, mits houders van die gassen overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
b)
in bijlage I vermelde gerecyclede gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van koelingapparatuur, mits zij uit dergelijke apparatuur zijn teruggewonnen; dergelijke gerecyclede gassen mogen alleen worden gebruikt door de onderneming die de terugwinning ervan heeft uitgevoerd in het kader van het onderhoud of de service, of door de onderneming waarvoor de terugwinning is uitgevoerd in het kader van het onderhoud of de service.
De in de eerste alinea bedoelde verboden zijn niet van toepassing op koelingapparatuur waarvoor een vrijstelling is toegekend overeenkomstig artikel 11, lid 5.
4.
Het gebruik van in bijlage I vermelde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer voor het onderhoud of de service van klimaatregelingsapparatuur en warmtepompen is met ingang van 1 januari 2026 verboden.
Tot 1 januari 2032 is het in de eerste alinea bedoelde verbod niet van toepassing op de volgende categorieën gefluoreerde broeikasgassen:
a)
in bijlage I vermelde geregenereerde gefluoreerde broeikasgassen met een aardopwarmingsvermogen van 2 500 of meer die worden gebruikt voor het onderhoud of de service van bestaande klimaatregelingsapparatuur en warmtepompen, mits de houders die die gassen bevatten overeenkomstig artikel 12, lid 7, zijn geëtiketteerd;
```

### eu-f-gas-regulation-2024-573 p-4950824e32a38882a68b9c0c (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Artikel 2
Toepassingsgebied
Deze verordening is van toepassing op:
a)
de in de bijlagen I, II en III vermelde gefluoreerde broeikasgassen, afzonderlijk of in een mengsel, en
b)
producten en apparatuur, en onderdelen daarvan, die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking.
```

### eu-f-gas-regulation-2024-573 p-746bc4119f4312cbc71dfbb0 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Artikel 3
Definities
Voor de toepassing van deze verordening wordt verstaan onder:
1)
“aardopwarmingsvermogen” (global warming potential) of “GWP”: het klimaatopwarmingsvermogen van een broeikasgas in verhouding tot dat van koolstofdioxide (“CO2”), berekend in termen van het aardopwarmingsvermogen in een periode van 100 jaar, tenzij anders aangegeven, van één kilogram van een broeikasgas in verhouding tot één kilogram CO2, als opgenomen in de bijlagen I, II, III en VI of, voor mengsels, berekend overeenkomstig bijlage VI;
2)
“mengsel”: een stof die uit twee of meer stoffen is samengesteld, waarvan er ten minste één stof van de lijst van bijlage I, II of III is;
3)
“ton CO2-equivalent”: een hoeveelheid broeikasgassen uitgedrukt als het product van het gewicht van de broeikasgassen in metrische ton en het aardopwarmingsvermogen ervan;
4)
“fluorkoolwaterstoffen” of “HFK’s”: de in deel 1 van bijlage I opgenomen stoffen of mengsels die een dergelijke stof bevatten;
5)
“exploitant”: de onderneming die de feitelijke macht over het technisch functioneren van de onder deze verordening vallende producten, apparatuur of inrichtingen uitoefent, of de eigenaar die door een lidstaat is aangewezen als zijnde verantwoordelijk voor de verplichtingen van de exploitant in specifieke gevallen;
6)
“in de handel brengen”: de vrijgave door de douane voor vrij verkeer in de Unie of het voor het eerst in de Unie, al dan niet tegen betaling, leveren of beschikbaar stellen aan een andere persoon, of het gebruik van geproduceerde stoffen of van vervaardigde producten of apparatuur, voor eigen gebruik;
7)
“invoer”: het binnenbrengen van stoffen, producten en apparatuur in het douanegebied van de Unie, voor zover het gebied onder het geratificeerde Protocol van Montreal van 1987 betreffende stoffen die de ozonlaag afbreken (het “protocol”) valt, met inbegrip van tijdelijke opslag en de douaneprocedures zoals bedoeld in de artikelen 201 en 210 van Verordening (EU) nr. 952/2013;
8)
“uitvoer”: het uitgaan van stoffen, producten en apparatuur uit het douanegebied van de Unie, voor zover het gebied onder het geratificeerde protocol valt;
9)
```

### eu-f-gas-regulation-2024-573 p-b417e7a7994f83a2f9fc73a9 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
“hermetisch gesloten apparatuur”: apparatuur waarvan alle onderdelen die gefluoreerde broeikasgassen bevatten, zijn afgedicht tijdens het vervaardigingsproces op de bedrijfsterreinen van de fabrikant door lassen, solderen of een soortgelijke permanente verbinding, met inbegrip van afgeschermde kleppen of afgeschermde service-aansluitingen, die reparatie of verwijdering op adequate wijze mogelijk maken, en waarvan de verbindingspunten in het gesloten systeem een geteste lekkage van minder dan 3 g per jaar hebben onder een druk van minstens een vierde van de maximaal toegestane druk;
10)
“houder”: een recipiënt die in de eerste plaats is ontworpen voor het vervoer of de opslag van gefluoreerde broeikasgassen;
11)
“terugwinning”: het verzamelen en opslaan van gefluoreerde broeikasgassen uit houders, producten en apparatuur tijdens het onderhoud of de service of voorafgaand aan de verwijdering van de houders, producten of apparatuur;
12)
“recycling”: het hergebruik van een teruggewonnen gefluoreerd broeikasgas na een eenvoudig reinigingsproces, waaronder filteren en drogen;
13)
“regeneratie”: de opwerking van een teruggewonnen gefluoreerd broeikasgas zodat dat gas, gelet op het beoogde gebruik, aan een vergelijkbare prestatienorm voldoet als een nieuw geproduceerde stof, in regeneratie-installaties met een vergunning die over de passende apparatuur en procedures beschikken om de regeneratie van dergelijke stoffen mogelijk te maken en die het vereiste kwaliteitsniveau kunnen beoordelen en attesteren;
14)
“vernietiging”: het proces waarbij een gefluoreerd broeikasgas permanent en zo volledig mogelijk wordt omgezet of ontleed in één of meer stabiele stoffen die geen gefluoreerde broeikasgassen zijn;
15)
“buitengebruikstelling”: het permanent buiten werking of gebruik stellen van een product dat of apparatuur die gefluoreerde broeikasgassen bevat, met inbegrip van het definitieve stilleggen van een installatie;
16)
“reparatie”: het herstel van beschadigde of lekkende producten of apparatuur die gefluoreerde broeikasgassen bevatten of nodig hebben voor hun werking, en waarvan een onderdeel zulke gassen bevat dan wel daartoe ontworpen is;
17)
“installatie”: het proces van samenvoegen van twee of meer delen van apparatuur of circuits die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, teneinde een systeem te monteren op de plaats waar het zal worden geëxploiteerd, waarbij gastransporterende geleiders van een systeem worden samengevoegd om een circuit te voltooien, ongeacht of het systeem na montage moet worden gevuld of niet;
18)
“onderhoud of service”: alle activiteiten, met uitsluiting van terugwinning overeenkomstig artikel 8 en controles op lekken overeenkomstig artikel 4 en artikel 10, lid 1, punt b), eerste alinea, waarbij de circuits of andere subdelen die gefluoreerde broeikasgassen bevatten of daartoe ontworpen zijn, worden geopend, gefluoreerde broeikasgassen aan het systeem worden toegevoegd, één of meer onderdelen van het circuit of de apparatuur worden verwijderd, twee of meer onderdelen van het circuit of de apparatuur opnieuw gemonteerd worden, alsook lekkages worden gerepareerd, of waarbij gefluoreerd broeikasgas wordt toegevoegd;
19)
```

### eu-f-gas-regulation-2024-573 p-94a5840cd3e622a298e83846 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
“commercieel gebruik”: gebruik voor het opslaan, uitstallen of de distributie van producten in de detailhandel en catering die te koop zijn voor eindgebruikers;
30)
“brandbeveiligingsapparatuur”: de apparatuur en de systemen die worden gebruikt bij brandbeveiligings- en brandblustoepassingen; dat omvat brandblussers;
31)
“organische rankinecyclus”: cyclus die condenseerbare stoffen bevat, waarbij warmte van een warmtebron wordt omgezet in kracht om elektrische of mechanische energie op te wekken;
32)
“militaire apparatuur”: voor specifiek militaire doeleinden bedoelde wapens, munitie en materieel die nodig zijn voor de bescherming van de wezenlijke veiligheidsbelangen van de lidstaten;
33)
“elektrische schakelinrichtingen”: schakeltoestellen en de combinatie van dergelijke toestellen, met de bijbehorende controle-, meet-, beschermings- en reguleringsapparatuur, en samenstellingen van dergelijke toestellen en apparatuur met de bijbehorende koppelingen, accessoires, behuizingen en ondersteunende structuren, die bedoeld zijn voor gebruik in verband met het opwekken, het overbrengen, de distributie en omzetting van elektrische energie;
34)
“koelsysteem met centraal opgestelde compressoren”: systeem met twee of meer parallel werkende compressoren, die op een of meer gemeenschappelijke condensors en op een aantal koeltoestellen zoals vriestoonkasten, vrieskasten en diepvriezers, of gekoelde opslagruimten, zijn aangesloten;
35)
“primair koelmiddelcircuit van cascadesystemen”: het primair circuit van een indirect middentemperatuursysteem waarbij een combinatie van twee of meer afzonderlijke koelmiddelcircuits in serie verbonden zijn zodat het bovenste systeem de condensorwarmte van het onderste systeem absorbeert;
36)
“gebruik”: met betrekking tot gefluoreerde broeikasgassen, het gebruikmaken van die stoffen bij de productie, het onderhoud of de service, inclusief de navulling, van producten en apparatuur, of bij andere in deze verordening bedoelde activiteiten en processen;
37)
“vestiging binnen de Unie”: met betrekking tot een natuurlijke persoon, dat die persoon zijn of haar gewone verblijfplaats in de Unie heeft, en met betrekking tot een rechtspersoon, dat die in de Unie een vaste inrichting heeft zoals bedoeld in artikel 5, punt 32), van Verordening (EU) nr. 952/2013;
38)
“autonoom opererend”: een volledig in de fabriek gemaakt systeem dat in een passend geraamte of in een passende behuizing zit, in één geheel of in twee of meer delen wordt gefabriceerd en vervoerd, mogelijk afsluitkleppen bevat en waaraan ter plekke geen onderdelen die gas bevatten worden aangesloten;
39)
```

### eu-f-gas-regulation-2024-573 p-bfdb7b5ee6d9eb4e26422b59 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
“splitsysteem”: een systeem dat is opgebouwd uit een aantal eenheden van koelmiddelleidingen die een afzonderlijk maar onderling verbonden eenheid vormen, waarbij onderdelen van het koelcircuit op de plaats van gebruik moeten worden geïnstalleerd en aangesloten;
40)
“klimaatregeling”: het proces waarbij lucht wordt behandeld om aan de eisen van een ruimte te voldoen door middel van de regeling van luchttemperatuur, -vochtigheid, -reinheid of -verdeling;
41)
“warmtepomp”: apparatuur die omgevingswarmte en/of restwarmte uit lucht-, water- of bodembronnen gebruikt om warmte of koelte te produceren, op basis van een of meerdere onderling verbonden onderdelen die een gesloten koelcircuit vormen waar een koelmiddel doorheen stroomt om warmte te onttrekken en vrij te geven;
42)
“veiligheidseisen”: voorschriften inzake de veiligheid van het gebruik van gefluoreerde broeikasgassen en natuurlijke koelmiddelen of producten en apparatuur die die stoffen bevatten of nodig hebben, waarbij het gebruik van bepaalde gefluoreerde broeikasgassen of alternatieven daarvoor wordt verboden, onder meer wanneer een product dat of apparatuur die die stoffen bevat zich op een specifieke plaats van beoogd gebruik bevindt vanwege locatie- en toepassingsspecifieke kenmerken die zijn vastgesteld in:
a)
het recht van de Unie of het nationale recht, of
b)
een niet-juridisch bindende handeling met technische documentatie of normen die moeten worden toegepast om de veiligheid op de specifieke locatie te waarborgen, op voorwaarde dat die in overeenstemming zijn met het toepasselijke Unie- of nationale recht;
43)
“koeling”: het proces waarbij de temperatuur van een product, stof, systeem of ander voorwerp wordt gehandhaafd of verlaagd;
44)
“chiller”: een afzonderlijk systeem met als voornaamste functie het koelen van een warmtegeleidende vloeistof (zoals water, glycol, pekel of CO2) voor koelings-, proces-, bewaar- of comfortdoeleinden;
45)
“schuimpaneel”: een structuur bestaande uit lagen die een schuim en een aan één of beide zijden gehecht onbuigzaam materiaal, zoals hout of metaal, bevat;
46)
“gelamineerde plaat”: een schuimplaat die is bedekt met een dunne laag van een buigzaam materiaal, zoals kunststof.
HOOFDSTUK II
```

### eu-f-gas-regulation-2024-573 p-148573fc74f6737e62e4608b (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
Insluiting
```

### eu-f-gas-regulation-2024-573 p-e8c5f27562e6df05f06534a0 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
1 januari 2022
c) die andere gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten.
1 januari 2025
4) Alle autonoom opererende koelingapparatuur, met uitzondering van chillers, die gefluoreerde broeikasgassen bevat met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2025
5) Koelingapparatuur, met uitzondering van chillers en apparatuur zoals bedoeld in de punten 4 en 6, die het volgende bevatten of die voor hun werking het volgende nodig hebben:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2025
c) gefluoreerde broeikasgassen met een GWP van 150 of meer, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen.
1 januari 2030
6) Koelingsystemen met centraal opgestelde compressoren voor commercieel gebruik met een nominale capaciteit van 40 kW of meer, die in bijlage I opgenomen gefluoreerde broeikasgassen met een GWP van 150 of meer bevatten of nodig hebben voor hun werking, met uitzondering van een primair koelmiddelcircuit van cascadesystemen waarin gefluoreerde broeikasgassen met een GWP van minder dan 1 500 mogen worden gebruikt.
1 januari 2022
STATIONAIRE CHILLERS
7) Chillers die het volgende bevatten of nodig hebben voor hun werking:
a) HFK’s met een GWP van 2 500 of meer, met uitzondering van apparatuur die bedoeld is voor toepassingen die bestemd zijn om producten te koelen tot temperaturen onder – 50 °C;
1 januari 2020
b) gefluoreerde broeikasgassen met een GWP van 150 of meer, voor chillers met een nominale capaciteit van maximaal 12 kW, behalve indien dat nodig is om aan veiligheidseisen op het bedrijfsterrein te voldoen;
1 januari 2027
```

### eu-f-gas-regulation-2024-573 p-a78c1685ac2239c6e6427d12 (cited by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
a) die HFK’s bevatten met een GWP van 150 of meer, behalve indien dat nodig is om aan nationale veiligheidsnormen te voldoen of indien die voor medische toepassingen worden gebruikt;
1 januari 2018
b) die gefluoreerde broeikasgassen bevatten, behalve indien dat nodig is om aan veiligheidseisen te voldoen of indien die voor medische toepassingen worden gebruikt.
1 januari 2030
20) Producten voor persoonlijke verzorging (bijv. mousse, crèmes, schuim, vloeistoffen of sprays) die gefluoreerde broeikasgassen bevatten.
1 januari 2025
21) Apparatuur voor het koelen van de huid die gefluoreerde broeikasgassen met een GWP van 150 of meer bevat of nodig heeft voor haar werking, behalve indien die voor medische toepassingen wordt gebruikt.
1 januari 2025
(1)
Voor de toepassing van deze verordening worden vaste warmtepompen en klimaatregelingsapparatuur met twee luchtkanalen als “split” (categorie 9) beschouwd en aan dezelfde eisen onderworpen.
Punt 1 is van toepassing op niet-navulbare houders, namelijk:
a)
houders die niet kunnen worden bijgevuld zonder daartoe te worden aangepast, en
b)
houders die bijgevuld zouden kunnen worden, maar die worden ingevoerd of in de handel worden gebracht zonder dat erin is voorzien dat die voor navulling worden teruggezonden.
BIJLAGE V
Productierechten voor het in de handel brengen van fluorkoolwaterstoffen
De in artikel 14, lid 3, bedoelde productierechten voor fluorkoolwaterstoffen, uitgedrukt in ton CO2-equivalenten, voor elke producent worden als volgt berekend:
a)
voor de periode 1 januari 2025 tot 31 december 2028, 60 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
```

### eu-f-gas-regulation-2024-573 p-e518f234a01eae22fa00e0f9 (context by lk-c7a38e2d-a37b-4ce2-9d81-b6c21f3a0009, lk-d31b7e9f-e31c-46a9-8db7-d31a6f2c0008)

```text
b)
voor de periode 1 januari 2029 tot 31 december 2033, 30 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
c)
voor de periode 1 januari 2034 tot 31 december 2035, 20 % van het jaargemiddelde van zijn productie in de periode 2011-2013;
d)
voor de periode 1 januari 2036 en daarna, 15 % van het jaargemiddelde van zijn productie in de periode 2011-2013.
BIJLAGE VI
Methode voor de berekening van het in artikel 3, lid 1, bedoelde GWP van een mengsel
Het GWP van een mengsel wordt berekend als een gewogen gemiddelde, afgeleid van de som van de massafracties van de individuele stoffen vermenigvuldigd met het GWP ervan, tenzij anders is aangegeven, met inbegrip van stoffen die geen gefluoreerde broeikasgassen zijn.
Σ (stof X % × GWP) + (stof Y % × GWP) + … (stof N % × GWP), waarbij % de gewichtsbijdrage is met een tolerantie in gewicht van +/- 1 %.
Bijvoorbeeld: toepassing van de formule op een gasmengsel bestaande uit 60 % dimethylether, 10 % HKF-152a en 30 % isobutaan:
Σ (60 % × 1) + (10 % × 124) + (30 % × 0)
Totaal GWP = 13,0
Het GWP van de volgende niet-gefluoreerde stoffen wordt gebruikt om het GWP van mengsels te berekenen. Voor andere stoffen die niet in deze bijlage zijn opgenomen, is de standaardwaarde 0 van toepassing. Alleen emissieve componenten die in grote lijnen dezelfde functie vervullen, zijn relevant voor de berekening van het GWP.
Stof
GWP 100 (1)
Triviale naam
Industriële benaming
Molecuulformule
methaan
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-17ee056513ada598990056a9 (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625; excerpt; retrieve the complete passage with source.passages)

```text
ART 20. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 27 oktober 2006 betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
27, §1, eerste lid | Bij vaststelling van een gemengde bodemverontreiniging maakt de bodemsaneringsdeskundige naar alle redelijkheid een zo accuraat mogelijke verdeling van de bodemverontreiniging in een deel dat vóór 29 oktober 1995 en een deel dat na 28 oktober 1995 tot stand gekomen is.
28, §2, eerste lid | Een oriënterend bodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vastgesteld door de Vlaamse Regering op voorstel van de OVAM. Een verslag van het oriënterend bodemonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
29 | Een oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de overdrager of de gemandateerde voor de overdracht van een risicogrond.
30 | In afwijking van artikel 29 en 102 moet voor de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder de toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek, alleen in de volgende gevallen een oriënterend bodemonderzoek worden uitgevoerd: 1° in dat privatieve deel is of was een risico-inrichting gevestigd; 2° in de gemeenschappelijke delen is of was een risico-inrichting gevestigd, die uitsluitend bestemd is of was voor dat privatieve deel. Het oriënterend bodemonderzoek wordt uitgevoerd o
[... 5893 characters after]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-1afd1036620cb13d9ec93f34 (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
69, §2 | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat bodemverontreiniging een onmiddellijk gevaar vormt en veiligheidsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
70, §2, eerste volzin | Een bodemsaneringsdeskundige die in het kader van de uitvoering van een opdracht krachtens deze titel van oordeel is dat voorzorgsmaatregelen noodzakelijk zijn, maakt hiervan op gemotiveerde wijze onverwijld melding aan de OVAM.
78, tweede volzin | Het evaluatierapport wordt aan de bevoegde overheid en de OVAM overgemaakt.
96 | “Een erkende bodemsaneringsorganisatie heeft minstens de volgende taken met betrekking tot de activiteit waarvoor ze is opgericht: 1° het opmaken van een algemeen bodempreventieplan; 2° het stimuleren en optimaliseren van onderzoeks- en saneringsconcepten; 3° het verlenen van advies inzake preventie, beheersing, bodemonderzoek en bodemsanering van de bodemverontreiniging, alsook inzake de voorbereiding en opvolging van voorzorgsmaatregelen, aan de personen die met de bodemsaneringsorganisatie een overeenkomst hebben gesloten als vermeld in artikel 97, §1.
97, §2, eerste twee volzinnen | De erkende bodemsaneringsorganisatie voert de beschrijvende bodemonderzoeken en de bodemsaneringen waarvoor ze conform §1 een overeenkomst heeft gesloten uit overeenkomstig de termijnen die opgenomen zijn in het saneringsprogramma dat jaarlijks aan de OVAM ter goedkeuring moet worden voorgelegd. Dat saneringsprogramma omvat minstens de lijst en de prioriteit van alle beschrijvende bodemonderzoeken en bodemsaneringen waartoe de erkende bodemsaneringsorganisatie zich verbonden heeft overeenkomstig §1.
101, §1 | Voor het sluiten van een overeenkomst betreffende de overdracht van gronden moet de overdrager of desgevallend de gemandateerde bij de OVAM een bodemattest aanvragen en de inhoud ervan meedelen aan de verwerver.
101, §2 | De onderhandse akte waarin de overdracht van gronden wordt vastgelegd, bevat de inhoud van het bodemattest.
101, §3, eerste volzin | In alle akten betreffende de overdracht van gronden neemt de instrumenterende ambtenaar de verklaring van de overdrager of desgevallend de gemandateerde op dat de verwerver voor het sluiten van de overeenkomst op de hoogte is gebracht van de inhoud van het bodemattest.
101, §3, tweede volzin | De instrumenterende ambtenaar neemt tevens de inhoud van het bodemattest in de akte op.
102, §1, eerste lid, tweede lid, eerste zin | Risicogronden kunnen slechts overgedragen worden als er vooraf een oriënterend bodemonderzoek werd uitgevoerd en het verslag ervan aan de OVAM werd bezorgd. In afwijking van het eerste lid geldt de regeling, vermeld in artikel 30, voor de uitvoering van een oriënterend bodemonderzoek in het kader van de overdracht van een privatief deel van een onroerend goed dat valt onder het stelsel van gedwongen mede-eigendom, vermeld in artikel 3.84 van het Burgerlijk Wetboek of dat valt onder toepassing van artikel 3.78 tot en met 3.83 van het Burgerlijk Wetboek.
102, §2 | Het oriënterend bodemonderzoek wordt uitgevoerd op initiatief en op kosten van de persoon, vermeld in artikel 29 of 30.
117 | In de akte houdende overdracht van de gronden vermeldt de instrumenterende ambtenaar dat de bepalingen van afdeling II werden toegepast.
122, §1 | Binnen een termijn van negentig dagen na de sluiting van een risico-inrichting wordt een oriënterend bodemonderzoek uitgevoerd op de grond waar de inrichting gevestigd is of was.
122, §3, eerste volzin | De exploitant meldt aan de OVAM de sluiting van de risico-inrichting binnen de termijn, vermeld in §1.
123, §1 | Als een handelaar of een vennootschap die eigenaar is van een risicogrond, failliet wordt verklaard, wordt op initiatief van de curator een oriënterend bodemonderzoek uitgevoerd op de risicogrond. De curator neemt het initiatief tot het uitvoeren van het oriënterend bodemonderzoek binnen een termijn van zestig dagen na zijn vaststelling dat de gefailleerde eigenaar is van een risicogrond.
124, §1 | De Vlaamse Regering wijst de waterbodems aan waar de beheerder binnen een door haar bepaalde termijn op eigen initiatief en op eigen kosten een waterbodemonderzoek moet uitvoeren.
125, §3 | Een waterbodemonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure vastgesteld door de Vlaamse Regering. Bij ontstentenis van dergelijke standaardprocedure wordt het waterbodemonderzoek uitgevoerd volgens een code van goede praktijk.
142, tweede lid | Een siteonderzoek wordt uitgevoerd onder leiding van een bodemsaneringsdeskundige conform de standaardprocedure, vermeld in artikel 44, tweede lid, voor de bodem verontreinigende activiteit waarvoor de site is vastgesteld. Bij gebrek aan een dergelijke standaardprocedure wordt het siteonderzoek uitgevoerd volgens een code van goede praktijk. Een verslag van siteonderzoek wordt opgemaakt en bij de OVAM ingediend door de bodemsaneringsdeskundige conform de voormelde standaardprocedure.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fc76ea0e8a62b1feb2ad5083 (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e; excerpt; retrieve the complete passage with source.passages)

```text
ART 21. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 14 december 2007 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering en de bodembescherming, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
5 | De monsternemingen in het kader van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 worden uitgevoerd volgens de methodes die in het CMA zijn vastgesteld.
6, eerste lid | De analyses in het kader van het Bodemdecreet van 27 oktober 2006 en het VLAREBO-besluit van 14 december 2007 worden uitgevoerd volgens de methodes die in het CMA zijn vastgesteld of volgens een methode die door de OVAM gelijkwaardig wordt verklaard.
61 | De exploitanten van de risico-inrichtingen die in de kolom 'Categorie' van de lijst in bijlage I, gevoegd bij het VLAREBO-besluit van 14 december 2007, met de letter B zijn aangeduid, en de exploitanten van de risico-inrichtingen die in kolom 8 van de indelingslijst, vermeld in artikel 5.2.1, §1, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid met de letter B zijn aangeduid, evenals met de letter B* voor zover het gaat om een inrichting met ondergrondse opslag of met een combinatie van ondergrondse of bovengrondse opslag, moeten op eigen kosten een oriënterend bodemonderzoek uitvoeren volgens het volgende tijdschema : 1° een eerste maal : a) de risico-inrichtingen waarvan de exploitatie voor 29 oktober 1995 is aangevat : voor 31 december 2011; b) de risico-inrichtingen waarvan de exploitatie tussen 29 oktober 1995 en de inwerkingtreding van het VLAREBO-besluit van 14 december 2007 is aangevat : voor 31 december 2015; c) de risico-inrichtingen waarvan de
[... 2151 characters]
n waar een oriënterend bodemonderzoek op de grond werd uitgevoerd binnen de periode van tien jaar voor de aanvang van de exploitatie : binnen twintig jaar na de aanvang van de exploitatie; 2° vervolgens periodiek om de twintig jaar.
81, derde lid, tweede volzin | De vereniging van mede-eigenaars brengt de eigenaars en gebruikers van die mede-eigendom op de hoogte van de kennisgeving van de OVAM binnen een termijn van tien dagen na ontvangst ervan.
86, tweede lid, eerste vijf zinnen | Binnen een termijn van tien dagen na ontvangst ervan maakt de burgemeester het bodemsaneringsproject gedurende dertig dagen bekend door aanplakking van een bericht op de plaats waar de bodemsaneringswerken gepland zijn en op de plaatsen die gereserveerd zijn voor de officiële berichten van bekendmaking. Gedurende diezelfde periode van dertig dagen legt hij het bodemsaneringsproject ter inzage bij de diensten van het gemeentebestuur. Tijdens die periode van bekendmaking kan iedereen schriftelijk bezwaren en opmerkingen richten aan het college van burgemeester en schepenen. Na afloop van de periode van bekendmaking maakt de burgemeester een proces-verbaal op over de ingediende bezwaren en opmerkingen. Uiterlijk vijftig dagen na ontvangst van het bodemsaneringsproject wordt het proces-verbaal aan de OVAM bezorgd.
89, §1, tweede lid, eerste zin | Als de OVAM aanvullingen of wijzigingen oplegt, kan ze een termijn bepalen waarbinnen het aangepaste bodemsaneringsproject aan de OVAM moet worden bezorgd.
103, eerste lid | De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken: 1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren; 2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben.
104, eerste zin | Ten minste acht dagen voor de aanvang van de uitvoering van de bodemsaneringswerken maakt een beëdigd landmeter, op verzoek van de opdrachtgever van de bodemsaneringswerken, een plaatsbeschrijving op van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren alsook van de gronden waarop mogelijk een negatieve weerslag kan worden verwacht ten gevolge van de uitvoering van de bodemsaneringswerken.
234 | Met behoud van de toepassing van artikelen 61 en 62 zijn de exploitanten die hun periodieke onderzoeksplicht als bepaald in artikel 2 en 4 van het besluit van de Vlaamse Regering van 5 maart 1996 houdende vaststelling van het Vlaams reglement betreffende de bodemsanering nog niet zijn nagekomen voor de inwerkingtreding van dit besluit, ertoe gehouden om die verplichting alsnog uit te voeren binnen een termijn van twee jaar na de inwerkingtreding van dit besluit.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-46b5c172e1d82971fde71f49 (context by lk-da63e59a-f230-4c7e-8498-164657e5e625)

```text
ART 19. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 26 maart 2004 houdende regels tot uitvoering van het oppervlaktedelfstoffendecreet, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
14, § 2, tweede zin | De nieuwe vergunninghouder stelt het departement hiervan per beveiligde zending in kennis.
15, § 3, eerste lid | Indien de vergunninghouder een tijdelijke opslag van de uit zijn onderzoeksareaal gewonnen oppervlaktedelfstoffen voorziet op een perceel dat geen deel uitmaakt van de aanvraag, dient hij het departement daarvan schriftelijk en voorafgaandelijk op de hoogte te brengen, met opgave van de referenties van dit perceel. Dit geldt zowel voor percelen gelegen binnen als buiten het ontginningsgebied.
24 | Uiterlijk op 31 maart na elk volledig kalenderjaar vanaf de start van de vergunningstermijn bezorgt de vergunninghouder aan het departement een voortgangsrapport over de exploitatie en de eindafwerking in het voorbije kalenderjaar, in de vorm van een digitale zending in een geschikt uitwisselingsformaat, vastgesteld door het departement. Bij wijze van uitzondering heeft het eerste basisvoortgangsrapport betrekking op de periode vanaf de aanvang van de ontginning tot en met het einde van het eerste volledige kalenderjaar dat binnen de vergunningstermijn valt. De verplichting om jaarlijks een voortgangsrapport te bezorgen aan het departement, eindigt met een laatste basisvoortgangsrapport wanneer de eindafwerking volledig gerealiseerd is. Na een eerste basisvoortgangsrapport kunnen de daaropvolgende jaarlijkse voortgangsrapporten zich beperken tot het aanleveren van de gegevens die wijzigingen inhouden ten opzichte van de vorige voortgangsrapporten. Ook ingeval er in het voorbije kalenderjaar geen enkele wijziging is opgetreden, wordt dit aan het departement gemeld. In elk geval wordt om de vijf jaar een geactualiseerd basisvoortgangsrapport aan het departement bezorgd. Het basisvoortgangsrapport bevat minstens de volgende gegevens: 1° de stand van zaken betreffende de ontginning die bestaat uit een situeringsplan en een opgave van de ontgonnen hoeveelheden, eventueel opgesplitst in de verschillende soorten delfstoffen, en de gerealiseerde dieptes; 2° een digitaal grafisch opmetingsbestand, gerefereerd in het Lambert BD72-stelsel en de Tweede Algemene Waterpassing (TAW). Daarin zijn de volgende gegevens opgenomen: a) kadastrale gegevens; b) grens van de vergunning; c) situering van alle gebouwen; d) situering van de toegangswegen en uitbatingswegen; e) aanduiding van grachten, beken en andere waterlopen; f) aanduiding van de ontginningsfronten; g) voldoende hoogtepeilen van het maaiveld; h) voldoende hoogtepeilen van het oorspronkelijke reliëf binnen de vergunning, voor het gedeelte van de vergunning waar de ontginning aangevat wordt na 1 januari 2018; i) in geval van droge ontginning: voldoende hoogtepeilen langs taluds en ontginningsfronten; j) in geval van natte ontginning: voldoende peilpunten van de baggerzones; k) voldoende hoogtepeilen of voldoende peilpunten van de gerealiseerde opvullingen en de definitieve eindafwerking; l) aanduiding van waterplassen, slibbekkens en andere bekkens; m) aanduiding, met behulp van inkleuring of arcering, van de delen die niet in ontginning zijn of die onaangeroerd zijn, de delen die in ontginning, inclusief afgedekt, zijn, en de delen die hun eindafwerking gekregen hebben; n) aanduiding van de referentiepunten voor de opeenvolgende metingen; 3° een tabel met een bondige beschrijving van de referentiepunten, onder meer piket, grenspaal, merkteken en hoek van het gebouw, samen met de respectieve coördinaten in Lambert BD72/TAW; 4° de grondbalans met de geraamde hoeveelheden teelaarde en overige dekgronden, de werkelijk gerealiseerde depots, de hergebruikte teelaarde, dekgronden en tussenlagen in het kader van de eindafwerking of de nabestemming en de nog te reserveren teelaarde, dekgronden en tussenlagen; 5° een plan met de zonering en fasering van de ontginning en met vermelding van de oppervlakten van de verschillende zones; 6° de stand van zaken betreffende de realisatie van de eindafwerking, met opgave van de percelen of delen van percelen waarvan de eindafwerking is gerealiseerd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-9b814a6366796b4627e7fb4f (context by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 4. (vanaf 2026-04-01)
Het verdrag inzake de verzameling, afgifte en inname van afval in de Rijn- en binnenvaart, ondertekend in Straatsburg op 9 september 1996 behoort tot de internationale milieuregelgeving, vermeld in artikel 16.1.1, §1, tweede lid, van het decreet van 5 april 1995.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-03288790f59fac47d915894f (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 5. (vanaf 2026-04-01)
De lijst van inbreuken in het kader van milieuhandhaving, vermeld in artikel 16.6.6, §1, van het decreet van 5 april 1995, is opgenomen in bijlage 1, die bij dit besluit is gevoegd.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-85cf009726543395cffa4a18 (context by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 6. (vanaf 2026-04-01)
```

### flemish-dabm-decree-1995 p-e928c9f19b3a897496966bce (context by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§1. De Vlaamse Regering bepaalt de lijst van inbreuken voor de Vlaamse regelgeving waarop deze titel van toepassing is. De voormelde lijst bevat een omschrijving van de juridische basis en van de concrete wettelijke verplichting.
De inbreuken, vermeld in het eerste lid, kunnen alleen gedragingen zijn die in strijd zijn met een milieuvoorschrift en die aan al de volgende voorwaarden voldoen:
1° de gedraging betreft geen emissies als vermeld in artikel 16.6.2;
2° de gedraging betreft niet het achterlaten, beheren of overbrengen van afvalstoffen als vermeld in artikel 16.6.3;
3° de gedraging veroorzaakt geen gezondheidsschade of de dood;
4° de gedraging houdt geen schending in van de verplichting om te beschikken over een milieuvergunning, een omgevingsvergunning voor de exploitatie van een ingedeelde inrichting of activiteit, of een erkenning;
5° de gedraging houdt geen schending in van de verplichting om een veiligheids-rapport of een milieueffectrapport op te maken.
```

### flemish-dabm-decree-1995 p-77dfa1b9752c21bcd7357a64 (cited by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§2. De inbreuken, vermeld in paragraaf 1, eerste lid, worden gesanctioneerd met een bestuurlijke geldboete van 50 euro tot 400.000 euro.
```

### flemish-dabm-decree-1995 p-e4a4d481b0eb47d8cf9f8d15 (context by lk-da63e59a-f230-4c7e-8498-164657e5e625, lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e, lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART. 16.6.7. (vanaf 2026-04-01)
...
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-869b79abc305ef90f49c8317 (context by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
ART 22. (vanaf 2026-04-01)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in het decreet van 8 mei 2009 betreffende de diepe ondergrond, wordt beschouwd als een inbreuk:
artikel | wettelijke verplichting
14 | De houder van een vergunning deelt elke substantiële wijziging in een vergunningscriterium, vermeld in artikelen 9 en 10, onmiddellijk met een aangetekende brief mee aan de Vlaamse Regering.
16 | De houder van een vergunning dient jaarlijks met een aangetekende brief een rapport in bij de Vlaamse Regering met een overzicht van de in het voorbije jaar verrichte activiteiten, en een overzicht van de in het eerstvolgende jaar geplande activiteiten. Als er in het voorbije jaar geen activiteiten verricht zijn, of in het eerstvolgende jaar geen activiteiten gepland zijn, is de vergunninghouder niet ontslagen van zijn verplichting om dat in een jaarlijks rapport aan de Vlaamse Regering te melden. Het jaarlijkse rapport wordt ingediend uiterlijk voor het einde van de derde maand nadat een jaarlijkse periode verstreken is vanaf de datum van het besluit van de Vlaamse Regering waarbij de vergunning verleend is.
20, eerste lid, eerste volzin | Een vergunning kan pas worden overgedragen, inclusief het overdragen dat volgt uit wijzigingen in de vennootschapsstructuur, na de schriftelijke toestemming van de Vlaamse Regering.
45, eerste lid, eerste volzin | De exploitant informeert de Vlaamse Regering over alle geplande wijzigingen in de exploitatie van een opslaglocatie, met inbegrip van wijzigingen in verband met de exploitant.
47, § 2, tweede lid | De exploitant houdt een register bij van de hoeveelheden en kenmerken van de geleverde en geïnjecteerde koolstofdioxidestromen, met inbegrip van hun samenstelling.
49 | Elk jaar, of, als de Vlaamse Regering dat in het kader van een bepaalde opslagvergunning nodig acht, met een hogere frequentie, dient de exploitant de volgende gegevens in bij de minister : 1° alle resultaten van de monitoring overeenkomstig artikel 48 tijdens de verslagperiode, met inbegrip van de informatie over de gebruikte monitoringstechnologie; 2° de hoeveelheden en kenmerken van de tijdens de verslagperiode geleverde en geïnjecteerde koolstofdioxidestromen, met inbegrip van de samenstelling van deze stromen, zoals geregistreerd overeenkomstig artikel 47, § 2, tweede lid; 3° het bewijs dat een financiële zekerheid of een gelijkwaardige voorziening is gesteld en aangehouden wordt overeenkomstig artikel 57 en artikel 43, 9° ; 4° alle andere informatie die de minister als relevant beschouwt om de naleving van de opslagvergunningsvoorwaarden te beoordelen en om de kennis te vergroten over het gedrag van het koolstofdioxide in de opslaglocatie.
51, § 1, eerste lid, eerste deel van de eerste volzin | Bij lekkages of significante onregelmatigheden stelt [...] de exploitant de minister onmiddellijk met een aangetekende brief in kennis (...)
51, § 1, eerste lid, laatste volzin | In geval van lekkages en significante onregelmatigheden die een lekkagerisico inhouden, stelt de exploitant ook de afdeling van het departement Leefmilieu, Natuur en Energie, bevoegd voor luchtverontreiniging, daarvan in kennis.
63/11 | De houder van een vergunning deelt elke wijziging in een vergunningscriterium, vermeld in artikel 63/5 en 63/6, onmiddellijk mee aan de Vlaamse Regering.
63/13 | De houder van een vergunning dient jaarlijks een rapport in bij de Vlaamse Regering met een overzicht van de in het voorbije jaar verrichte activiteiten, en een overzicht van de in het eerstvolgende jaar geplande activiteiten. Als er in het voorbije jaar geen activiteiten verricht zijn, of in het eerstvolgende jaar geen activiteiten gepland zijn, is de vergunninghouder niet ontslagen van zijn verplichting om dat in een jaarlijks rapport aan de Vlaamse Regering te melden. Het jaarlijkse rapport wordt ingediend uiterlijk voor het einde van de derde maand nadat een jaarlijkse periode verstreken is vanaf de datum van het besluit van de Vlaamse Regering waarbij de vergunning verleend is.
63/17, eerste lid, eerste volzin | Een vergunning kan pas worden overgedragen, inclusief het overdragen dat volgt uit wijzigingen in de vennootschapsstructuur, na de schriftelijke toestemming van de Vlaamse Regering.
```

### flemish-vlarebo-2007 p-679858637a527aedaefbd1fa (context by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
De bepalingen van artikelen 97 tot en met 100 zijn van overeenkomstige toepassing.
```

### flemish-vlarebo-2007 p-31fd4f99d7f488c72d355ecb (cited by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
De opdrachtgever van de bodemsaneringswerken stelt tijdig de volgende personen in kennis van de aanvang van de uitvoering van de bodemsaneringswerken :
1° de eigenaars en gebruikers van de gronden waar werken zullen plaatsvinden die noodzakelijk zijn om de bodemsanering uit te voeren;
2° de eigenaars en gebruikers van de gronden waarop de uitvoering van de bodemsaneringswerken mogelijk een negatieve weerslag kan hebben.
De kennisgeving vermeldt in het kort de doelstelling van de bodemsaneringswerken en bevat een uitnodiging voor de plaatsbeschrijving.
```

### flemish-vlarebo-2007 p-d90202769edaa939dbd1c1a3 (context by lk-dfacdd51-f2db-4213-b279-2884d5ea0b6e)

```text
Een erkende bodemsaneringsorganisatie moet de reglementering inzake overheidsopdrachten naleven voor alle aannemingen van werken, leveringen en diensten die ze in het kader van haar opdracht gunt met betrekking tot het onderzoek en de sanering van bodemverontreiniging die veroorzaakt is door de activiteit waarvoor de bodemsaneringsorganisatie is opgericht.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ffbbea7a86eed6579fcb7ceb (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
5.43.2.36, 1° | de toezichthouder wordt vooraf op de hoogte gebracht van de datum en de uitvoerder van periodieke metingen. Als de meting niet uitgevoerd kan worden op het doorgegeven tijdstip, brengt de exploitant de toezichthouder daarvan uiterlijk 24 uren op voorhand op de hoogte;
5.43.2.36, 2° | voor continue metingen bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder. De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.30, §2 | De exploitant brengt de afdeling, bevoegd voor milieuhandhaving, op de hoogte van de resultaten van de controle van de geautomatiseerde meetsystemen.
5.43.3.31, eerste lid | De meet- of berekeningsresultaten worden ter inzage van de toezichthouder gehouden.
5.43.3.31, tweede lid | De exploitant registreert, verwerkt en presenteert die resultaten op zodanige wijze dat de toezichthouder kan controleren of de exploitatievoorwaarden en de emissiegrenswaarden die zijn opgenomen in de vergunning worden nageleefd.
5.43.3.31, derde lid | Voor continue metingen, uitgevoerd op stookinstallaties waarin biomassa wordt verbrand, bezorgt de exploitant maandelijks het overzicht van de resultaten aan de toezichthouder.
5.43.3.31, laatste lid | De resultaten van de metingen van dioxinen en furanen worden zo snel mogelijk bezorgd, bij voorkeur binnen een maand na de uitvoering van de metingen.
5.43.3.32 | Voor stookinstallaties waarin biomassa wordt verbrand, wordt de toezichthouder vooraf op de hoogte gebracht van de datum en de uitvoerder van de periodieke metingen.
5.43.4.2, eerste lid | Iedere verandering van brandstof, van het zwavelgehalte van de vloeibare brandstof en van de uren van buitengebruikstelling, alsook iedere andere verandering die de toepasselijke emissiegrenswaarden beïnvloedt, wordt ingeschreven in een register, dat de exploitant ter beschikking houdt van de toezichthoudende overheid.
5.51.4.1 | De gebruiker houdt het verslag van de risicoanalyse en een register met GGO's en pathogene organismen, aangewend in het kader van ingeperkt gebruik, ter beschikking van de toezichthouders en de bevoegde instantie.
5.51.4.2, § 2, tweede lid, laatste zin | Dat controleprogramma moet ter beschikking gehouden worden van de toezichthoudende overheid.
5.53.3.2, § 1 | De meetinrichting is ofwel: 1° een vleugelradmeter of meter met schroef van het Woltman type; 2° een dynamische turbinemeter; 3° een elektromagnetische meter; 4° een ultrasone meter; 5° een gecombineerde meter: een meter die binnen hetzelfde huis een combinatie is van meters, bedoeld in 1° tot en met 4°.
5.53.3.2, § 2 | Een andere meter of meetmethode dan deze vermeld in § 1 is toegelaten mits gemotiveerde aanvraag door de exploitant en uitdrukkelijke toestemming van de vergunningverlenende overheid.
5.53.3.3, § 4 | Op elke meter staan volgende aanduidingen: 1° de naam van de fabricant of het merk van de meter; 2° het bouwjaar en het fabricagenummer; 3° de vermelding van de stroomrichting; 4° de maximale bedrijfsdruk indien deze hoger kan zijn dan 10 bar. Op koudwatermeters, zoals gedefinieerd in het koninklijk besluit van 18 februari 1977 betreffende de koudwatermeters, moeten bovendien ook volgende gegevens vermeld staan: 1° de metrologische klasse en het nominaal meetvermogen; 2° het modelgoedkeuringsteken; 3° het ijkmerkteken.
5.53.3.3, §5, derde zin | (...) een attest (...) dat op eenvoudig verzoek aan de met toezicht belaste ambtenaren wordt voorgelegd. (...)
5.53.3.3, §6, derde zin | (...) De stand van de meter wordt bij het wegnemen en het terugplaatsen genoteerd in een register. (...)
5.53.3.3, § 9 | De stand van iedere debietmeter wordt genoteerd in een register op de laatste kalenderdag van elk jaar waarin grondwater werd opgepompt en telkens wanneer, om welke reden ook, de debietmeter verwijderd of herplaatst wordt.
5.53.4.6, § 2. | De gegevens, bedoeld in artikel 5.53.4.5 en § 1, worden door de exploitant bijgehouden in een register, dat ter plaatse of in een gecentraliseerde databank van het bedrijf ter inzage wordt gehouden van de toezichthouders.
5.53.4.7 | De exploitant van een grondwaterwinning, waarvan het vergunde volume meer dan 30 000 m3 per jaar bedraagt, deelt elk jaar de resultaten van het voorgaande kalenderjaar mee van de gewonnen volumes grondwater per watervoerende laag, de analyses van het grondwater en de peilmetingen. Hij doet dit overeenkomstig de artikelen 2 en 3 van het besluit van de Vlaamse Regering tot invoering van het integrale milieujaarverslag, voor de datum die daarin wordt bepaald, en door middel van de deel IA en IV van het integrale milieujaarverslag waarvan het model is gevoegd als bijlage I bij het besluit van de Vlaamse Regering van 7 januari 2005 tot wijziging van de besluiten van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, 18 maart 1997 houdende vaststelling van de modaliteiten voor aangifte van de opgepompte of gewonnen hoeveelheden grondwater door de maatschappijen die instaan voor de openbare drinkwatervoorziening ten behoeve van de bepaling van de heffing, 28 juni 2002 tot uitvoering van het Hoofdstuk IIIbis van de wet van 26 maart 1971 op de bescherming van de oppervlaktewateren tegen verontreiniging en Hoofdstuk IVbis van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, 5 december 2003 tot vaststelling van het Vlaams reglement inzake afvalvoorkoming en -beheer, en 2 april 2004 tot invoering van het integrale milieujaarverslag.
5.53.4.8 | Ten laatste negentig dagen na het boren respectievelijk het herboren of de aanleg, wijziging of verbouwing van een grondwaterwinning of grondwaterwinningseenheid, waarvan het vergunde volume meer dan 30.000 m3 per jaar bedraagt, bezorgt de exploitant de volgende gegevens aan de afdeling van de Vlaamse Milieumaatschappij, bevoegd voor grondwater : 7° de kwaliteit van het opgepompte grondwater
[... 180 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-8f669aa46c59c63588c9369e (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
[... 6099 characters before]
doeld in artikel 5.57.1.2, § 5, uiterlijk tegen 30 april van het jaar dat volgt op het jaar waarover de berekening gaat, bezorgd aan de in § 2 vermelde instanties.
5.60.3, § 1, laatste zin | De exploitant deelt de naam van die bevoegde afgevaardigde schriftelijk mee aan de toezichthoudende overheid.
5.60.3, § 4 | Tenzij het anders vermeld is in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin tenminste de volgende gegevens worden genoteerd over de aanvoer van de niet-verontreinigde bodemmaterialen: 1° | | het volgnummer, de datum en het uur van de aanvoer; 2° | | de herkomst en de oorsprong; 3° | | de vervoerder; 4° | | de aangevoerde hoeveelheid; 5° | | opmerkingen over de aangevoerde partij, met inbegrip van de geweigerde vrachten, als dat van toepassing is.
5.60.6 | De exploitant meldt elke dreigende instabiliteit die een gevaar voor de omgeving kan vormen, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen. De exploitant meldt elke effectieve instabiliteit die een volume van meer dan 250 m³ heeft en waarbij een definitieve helling of de perceelgrens werd aangetast, onmiddellijk per fax, e-mail of telefoon aan de burgemeester en aan de toezichthouders van de afdeling, bevoegd voor milieuhandhaving, en van de afdeling, bevoegd voor natuurlijke rijkdommen.
5.61.2, § 4 | Tenzij anders vermeld in de omgevingsvergunning voor de exploitatie van de ingedeelde inrichting of activiteit, houdt de exploitant een register bij waarin ten minste de volgende gegevens zijn genoteerd: 1° voor wat betreft de aanvoer: a) het volgnummer, de datum en het uur van de aanvoer van de uitgegraven bodem; b) de herkomst en oorsprong van de uitgegraven bodem; c) de vervoerder van de uitgegraven bodem; d) de hoeveelheid aangevoerde uitgegraven bodem; e) opmerkingen omtrent de uitgegraven bodem en aanvoer, met inbegrip van de geweigerde aangevoerde uitgegraven bodem. 2° voor wat betreft de opslag: de plaats waar de geleverde partij opgeslagen ligt. 3° voor wat betreft de afvoer: a) de bestemming van de uitgegraven bodem; b) de vervoerder van de uitgegraven bodem; c) de hoeveelheid aangevoerde uitgegraven bodem;
6.3.0.3 | Klemtoonverlichting mag uitsluitend gericht zijn op de inrichting of onderdelen ervan.
6.3.0.4 | Lichtreclame mag de normale intensiteit van de openbare verlichting niet overtreffen.
6.5.3.1, § 1, 5° | (...) dit attest wordt ter inzage gehouden van de toezichthouder.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-3ccc12d753f14c7c432aef10 (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

```text
6.5.4.1, eerste zin | Opslaginstallaties dienen geplaatst onder toezicht van een erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.1, tweede en derde zin | Na de plaatsing maar vóór de ingebruikname stelt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen een certificaat op waaruit ondubbelzinnig moet blijken dat de opslaginstallatie voldoet aan de bepalingen van dit hoofdstuk. Dit certificaat vermeldt bovendien de naam en het erkenningsnummer van de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen.
6.5.4.2 | Voor de bouw van een opslaginstallatie mag enkel gebruik gemaakt zijn van producten en onderdelen waarvan ofwel de overeenkomst met de toepasselijke code van goede praktijk gecertificeerd is door een erkende certificeringsinstelling ofwel na een beproeving overeenkomstig de toepasselijke code van goede praktijk. Voor wat betreft de prefabconstructie bestaande uit een prefab betonnen cilindrische houder waarin een enkelwandige metalen houder is geplaatst, bestaat het certificaat op zijn minst uit een verklaring van de fabrikant welke hij gemachtigd is af te leveren na keuring van een prototype.
6.5.4.3, eerste lid | Binnen de maand na de aanleg van de opslaginstallatie conform de bepalingen van dit hoofdstuk, brengt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen op de houder een duidelijk leesbare en onuitwisbare groene merkplaat aan waarop onuitwisbaar volgende gegevens dienen aangebracht : - zijn erkenningsnummer; - de datum van de plaatsing van de opslaginstallatie; - de uiterste datum van de eerstvolgende controle ingeval van opslag in ondergrondse houder.
6.5.4.4, eerste volzin | Bij de oplevering van de opslaginstallatie bezorgt de erkende technicus of een milieudeskundige in de discipline houders voor gassen of gevaarlijke stoffen aan de eigenaar het certificaat van de installatie samen met de certificaten of de beproevingsverslagen van de onderdelen ervan.
6.5.4.4, tweede volzin | De eigenaar van de opslaginstallatie draagt er zorg voor dat de exploitant(en) in het bezit is (zijn) van een kopie van het certificaat van de installatie.
6.5.5.2, § 2 | Van de termijn, vermeld in § 1, kan worden afgeweken bij gebruik van een controlemethode die toelaat de kwaliteit en de levensduur van de ondergrondse houder in te schatten, waarbij maximaal gezocht wordt naar het detecteren van niet-dichte houders en/of het classificeren van houders naargelang de kwaliteitstoestand. De aanvaarding van laatstgenoemde controlemethode en de bijhorende criteria om de maximale termijn voor de hercontrole te bepalen, gebeurt door de afdeling Milieu bevoegd voor de omgevingsvergunning en bijkomend moet worden aangetoond dat deze controlemethode als basis dient voor het voorkomen van de milieuschade die kan ontstaan vanaf de eerste controle met dit systeem.
6.10.2.2, § 1, eerste volzin | De exploitatie van een vast opgestelde zendantenne of de verandering van een vast opgestelde zendantenne is verboden zonder conformiteitsattest, met uitzondering van straalverbindingen.
6.10.2.2, § 2, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven zoals vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 2, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 3, derde lid, eerste zin | In geval van vrijstelling dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 3, derde lid, laatste zin | Voor gemiddelde effectief uitgestraalde vermogens boven de 20 W is altijd een conformiteitsattest noodzakelijk.
6.10.2.2, § 5, laatste zin | Voor die antennes dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2, § 6 | Voor straalverbindingen dient de operator vóór de exploitatie een kennisgeving in via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven als vermeld in artikel 6.10.2.2bis, § 2.
6.10.2.2bis, §1, eerste lid | Voor de vast opgestelde zendantennes, vermeld in artikel 6.10.2.2. en waarvoor een kennisgeving geldt, wordt voorafgaand aan de exploitatie een kennisgeving ingediend via de website van de afdeling, bevoegd voor milieuhinder van elektromagnetische golven.
6.10.2.2bis, §1, tweede lid | Deze kennisgeving bevat volgende elementen: 1° de gegevens van de aanvrager: naam van de aanvrager, naam van de operator, namelijk een rechtspersoon of een natuurlijke persoon, in voorkomend geval, de roepnaam, telefoonnummer van de aanvrager, e-mailadres van de aanvrager, volledig adres van de aanvrager en site met vast opgestelde zendantennes; 2° de gebruikte frequentie (MHz); 3° in voorkomend geval, de gebruikte technologie en of het gaat om een actief antennesysteem; 4° vermogen, geleverd aan de antenne (dBm); 5° hoogte (centerlijn) ten opzichte van het maaiveld (m); 6° in voorkomend geval, de aanduiding binnen- of buitenantenne; 7° in voorkomend geval, afmetingen van de antenne; 8° in voorkomend geval, de visuele impact; 9° de winst (dBi); 10° in voorkomend geval, azimut (° ), het noorden is nul, het oosten 90 enzovoort (stralingsrichting); 11° antennetype: fabrikant en referentie (indien van toepassing); 12° de coördinaten van de vast opgestelde zendantenne: de coördinaten worden in Lambert72 opgegeven.
6.10.2.8, § 1 | Elke operator die een conformiteitsattest aanvraagt, is een retributie verschuldigd.
6.10.2.8, § 4 | Een bewijs van betaling van de retributi
[... 60 more characters]
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-fbd49334d5f470d2e608348d (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART 10. (vanaf 2026-11-03)
Het niet voldoen aan de volgende wettelijke verplichtingen, vermeld in titel III van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, wordt beschouwd als een inbreuk:
Artikel | Wettelijke verplichting
3.2.1, §4, tweede lid | Als dat geen afbreuk doet aan een goede en kwaliteitsvolle taakvervulling, kan voor twee of meer ingedeelde inrichtingen of activiteiten een gezamenlijke milieucoördinator worden aangesteld.
```

### flemish-environmental-enforcement-government-decree-2025-05-23 p-ebe74952adfbc4561d38629c (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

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

### flemish-environmental-enforcement-government-decree-2025-05-23 p-c1992596fd3afdf4ef136c4a (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4; excerpt; retrieve the complete passage with source.passages)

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

### flemish-vlarem-ii-1995 p-c4c3a4e6ec867ac8165b6d9a (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
ART. 5.61.1. (vanaf 2019-04-01)
```

### flemish-vlarem-ii-1995 p-f55d437c2e7c034ca9618721 (cited by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§ 1. De bepalingen van dit hoofdstuk zijn van toepassing op de inrichtingen ingedeeld onder rubriek 61 van de indelingslijst.
```

### flemish-vlarem-ii-1995 p-85f270c0bb172700c3389b8d (context by lk-f24dde27-b2f3-485e-b04c-d259ba9330a4)

```text
§ 2. De voorschriften van dit hoofdstuk gelden onverminderd de bepalingen van het Bodemdecreet van 27 oktober 2006.
```

