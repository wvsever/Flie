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

## lk-05e13421-2d95-43d6-b079-5b9c7dbbafec

- inputSha256: `74836a17460a82778fbc732079b0f428c1c065c53efa550bf77fd849ad4dcd84`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-68bbcc3e8af818211a685ced (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-f17fbb8c135a9fc34ddc1a14 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-37878ed823efdd760310a14c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-05e13421-2d95-43d6-b079-5b9c7dbbafec","kind":"obligation","title":"Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 2, 4° (insulation on the inside of an exterior wall): the same Rd, lambda, area, heated-space and shared-wall rules as for exterior insulation apply, and the file must also declare either that the works were supervised by an architect registered with the Order of Architects (with registration number) or that a contractor placed the insulation whose manager or an employee held, at the time of the works, a certificate of competence under Energy Decree art. 8.5.1, § 1, 8° (with certification number)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd ge"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1,"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"6) de Rd-waarde van het geplaatste isolatiemateriaal;\n7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;\nb) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;"}],"actor":{"text":"Premium applicant; the contractor placing interior wall insulation, whose manager or an employee holds the certificate of competence, or the supervising architect.","evidenceIds":["e3"]},"action":{"text":"Include in the file the declaration of architect supervision or of a certified contractor, with the registration or certification number.","evidenceIds":["e3","e4"]},"conditions":[{"text":"Existing insulation and finishing layers do not count towards the Rd minimum; lambda values per NBN B 62-002, an ETA or the CE marking and DoP; the premium area cannot exceed the purchased insulation; only (in)directly heated spaces qualify; the file states the Rd value and declares that existing layers were not counted.","evidenceIds":["e6","e1","e7","e5"]},{"text":"The certificate must be held at the time the works are carried out.","evidenceIds":["e3"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings do not qualify.","evidenceIds":["e2"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","The decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026; arts. 6.4.1/5 and 6.4.1/5/1 of the archived Energy Order (version from 1 January 2026) also say those premiums can be applied for until 28 February 2026 at the latest. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree. The 2026 decree keeps the architect or certified-contractor declaration for interior wall insulation but drops NBN B 62-002 from the lambda rule.","The certificate of competence of Energy Decree art. 8.5.1, § 1, 8° and its training are not in this source; Flie could store a worker's certificate number and validity as the company's own record, without validating it against any register.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-298b8d82-362f-45a8-a34f-593e7ed50005

- inputSha256: `32ed35483e3e22ae84366079f8c95d960c7f9815a0f3045f1834ffc054866c9a`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2010/p-1171b0c34b101f9860b2e2f6 (context), flemish-energy-decree-2010/p-bc10b33a42377f59f0fe35b5 (cited), flemish-energy-decree-2010/p-ede1708f396129b61b480efe (context), flemish-energy-decree-2010/p-257095f8f89b50aa71fae293 (context), flemish-energy-decree-2010/p-3e796e7e3b2226edc04ead38 (cited), flemish-energy-decree-2010/p-86e567ee23a95a60f58f1305 (context), flemish-energy-decree-2009/p-65fa56880ba1193199e5d133 (context), flemish-energy-decree-2009/p-ce289a8c65f644aa07002043 (cited), flemish-energy-decree-2009/p-f3e3270558aba6e7250f0ec6 (context), flemish-energy-decree-2010/p-a91b17d295c00e22315f4461 (context), flemish-energy-decree-2010/p-c3d6289294de78d0e6eb6f2d (cited), flemish-energy-decree-2010/p-d10739ff268779d4b7556cf5 (context), flemish-energy-decree-2009/p-7f17e71a628dd4f56de0e47d (context), flemish-energy-decree-2009/p-0488577c61ea1a0f542c1836 (cited), flemish-energy-decree-2009/p-07e151715ad38b7d0955e0bc (cited), flemish-energy-decree-2009/p-151898f73f0baf29dd0fcc02 (context), flemish-energy-decree-2009/p-33f5f7bab4c49d41e140256f (cited), flemish-energy-decree-2009/p-f172cd927ed50343734f4904 (cited), flemish-energy-decree-2009/p-8ab2659d91532284df06d9d4 (context), flemish-energy-decree-2009/p-8170d0b1b52659f492f9a480 (context), flemish-energy-decree-2010/p-1a55164cf8b94935d4cb9031 (context), flemish-energy-decree-2010/p-f50004e7d9f57bc9a33c9785 (cited), flemish-energy-decree-2010/p-2ef28a7bf54b006eec38006f (context), flemish-energy-decree-2009/p-1127c4881fdb0f307cc248d5 (context), flemish-energy-decree-2009/p-2e2b6ba21ddeef2df7a124d2 (cited), flemish-energy-decree-2009/p-e727db38b7da261843411900 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-298b8d82-362f-45a8-a34f-593e7ed50005","kind":"financial","title":"Flemish Energy Order (Energiebesluit) of 19 November 2010, art. 7.19.1, § 1 (version from 20 July 2026): premium for the owner who connects an existing building to a heat network; not for housing companies, large enterprises or persons that can receive ecology support","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2010","passageId":"p-bc10b33a42377f59f0fe35b5","versionId":"1545988","versionStart":"2026-07-20","quote":"De premie wordt verleend aan natuurlijke personen of rechtspersonen, met inbegrip van de natuurlijke personen die een zelfstandig beroep uitoefenen, die eigenaar zijn van het residentieel of niet-residentieel gebouw dat wordt aangesloten op een warmtenet."},{"id":"e2","sourceId":"flemish-energy-decree-2010","passageId":"p-bc10b33a42377f59f0fe35b5","versionId":"1545988","versionStart":"2026-07-20","quote":"§1. Het Vlaamse Gewest verleent onder de voorwaarden vermeld in de verordening (EU) 2023/2831 een premie voor de aansluiting van een bestaand residentieel of niet-residentieel gebouw op een warmtenet."},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-bc10b33a42377f59f0fe35b5","versionId":"1545988","versionStart":"2026-07-20","quote":"Het VEKA verleent die premie binnen de perken van de op de uitgavenbegroting voor dat jaar ingeschreven middelen en van de middelen van het Energiefonds en tot het budget is opgebruikt."},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-bc10b33a42377f59f0fe35b5","versionId":"1545988","versionStart":"2026-07-20","quote":"Een bestaand gebouw is voor de toepassing van dit artikel een gebouw dat aangesloten is op het elektriciteitsdistributienet vóór 1 januari 2021."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-3e796e7e3b2226edc04ead38","versionId":"1545988","versionStart":"2026-07-20","quote":"Het VEKA behandelt de aanvragen in de volgorde waarin ze worden ingediend. De premies worden toegekend tot het krediet dat voor het kalenderjaar beschikbaar is om subsidieaanvragen te financieren, is opgebruikt."},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-ce289a8c65f644aa07002043","versionId":"1547365","versionStart":"2026-08-13","quote":"133° /2 warmte- of koudenet: geheel van onderling verbonden leidingen en de daarmee verbonden hulpmiddelen die noodzakelijk zijn voor stadsverwarming of -koeling, met uitsluiting van netwerken op een industriële site;"},{"id":"e7","sourceId":"flemish-energy-decree-2010","passageId":"p-c3d6289294de78d0e6eb6f2d","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-bc10b33a42377f59f0fe35b5","versionId":"1545988","versionStart":"2026-07-20","quote":"De premie wordt niet verleend aan woonmaatschappijen."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-bc10b33a42377f59f0fe35b5","versionId":"1545988","versionStart":"2026-07-20","quote":"De premie wordt niet verleend aan natuurlijke personen of rechtspersonen die ecologiesteun kunnen ontvangen."},{"id":"e10","sourceId":"flemish-energy-decree-2010","passageId":"p-bc10b33a42377f59f0fe35b5","versionId":"1545988","versionStart":"2026-07-20","quote":"De premie wordt niet verleend aan grote ondernemingen."},{"id":"e11","sourceId":"flemish-energy-decree-2009","passageId":"p-0488577c61ea1a0f542c1836","versionId":"1547365","versionStart":"2026-08-13","quote":"62° grote onderneming : onderneming die niet ressorteert onder de categorie kleine of middelgrote onderneming;"},{"id":"e12","sourceId":"flemish-energy-decree-2009","passageId":"p-33f5f7bab4c49d41e140256f","versionId":"1547365","versionStart":"2026-08-13","quote":"a) minder dan 250 werknemers tewerkstellen;"},{"id":"e13","sourceId":"flemish-energy-decree-2009","passageId":"p-33f5f7bab4c49d41e140256f","versionId":"1547365","versionStart":"2026-08-13","quote":"b) een jaaromzet hebben van maximaal 50 miljoen euro of een jaarlijks balanstotaal van maximaal 43 miljoen euro;"},{"id":"e14","sourceId":"flemish-energy-decree-2009","passageId":"p-33f5f7bab4c49d41e140256f","versionId":"1547365","versionStart":"2026-08-13","quote":"c) beantwoorden aan het zelfstandigheidscriterium;"},{"id":"e15","sourceId":"flemish-energy-decree-2009","passageId":"p-33f5f7bab4c49d41e140256f","versionId":"1547365","versionStart":"2026-08-13","quote":"92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:\na) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;\nb) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;\nc) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;\nd) industriële gebouwen;"},{"id":"e16","sourceId":"flemish-energy-decree-2009","passageId":"p-f172cd927ed50343734f4904","versionId":"1547365","versionStart":"2026-08-13","quote":"e) werkplaatsen;"},{"id":"e17","sourceId":"flemish-energy-decree-2009","passageId":"p-f172cd927ed50343734f4904","versionId":"1547365","versionStart":"2026-08-13","quote":"g) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;"},{"id":"e18","sourceId":"flemish-energy-decree-2009","passageId":"p-f172cd927ed50343734f4904","versionId":"1547365","versionStart":"2026-08-13","quote":"h) elektriciteitscabines;"},{"id":"e19","sourceId":"flemish-energy-decree-2009","passageId":"p-07e151715ad38b7d0955e0bc","versionId":"1547365","versionStart":"2026-08-13","quote":"68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;"},{"id":"e20","sourceId":"flemish-energy-decree-2010","passageId":"p-f50004e7d9f57bc9a33c9785","versionId":"1545945","versionStart":"2026-07-20","versionEnd":"2026-12-31","quote":"87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;"},{"id":"e21","sourceId":"flemish-energy-decree-2009","passageId":"p-2e2b6ba21ddeef2df7a124d2","versionId":"1547365","versionStart":"2026-08-13","quote":"111°/0 residentieel gebouw: elk gebouw dat bestemd is voor individuele of collectieve bewoning;"}],"actor":{"text":"The owner of the residential or non-residential building that is connected: a natural person, including a self-employed person, or a legal person. The premium is not for the contractor who makes the connection.","evidenceIds":["e1"]},"action":{"text":"Can receive a premium from the Flemish Region, granted by VEKA, for connecting the existing building to a heat network.","evidenceIds":["e2","e3"]},"conditions":[{"text":"The building was connected to the electricity distribution network before 1 January 2021.","evidenceIds":["e4"]},{"text":"The premium is granted under the conditions of Regulation (EU) 2023/2831 on de minimis aid.","evidenceIds":["e2"]},{"text":"Granted only within the budget of the year and until it is used up; applications are handled in the order in which they are filed.","evidenceIds":["e3","e5"]},{"text":"In the Energy Decree a heat or cold network is a set of interconnected pipes for district heating or cooling, without networks on an industrial site; the definitions of the Decree apply to the Energy Order.","evidenceIds":["e6","e7"]},{"text":"The building is residential or non-residential as defined. A residential building is any building meant for individual or collective habitation (Energy Order art. 1.1.1, § 2, 87°; the same in Energy Decree art. 1.1.3, 111°/0). A non-residential building has a non-residential main use and is not one of the excluded types (Energy Decree art. 1.1.3, 92°/1/0/1). The definitions of the Decree apply to the Order (art. 1.1.1, § 1).","evidenceIds":["e20","e21","e15","e7","e2"]}],"exceptions":[{"text":"Not granted to housing companies (woonmaatschappijen).","evidenceIds":["e8"]},{"text":"Not granted to natural or legal persons that can receive ecology support (ecologiesteun).","evidenceIds":["e9"]},{"text":"Not granted to large enterprises. In the Energy Decree that is an enterprise that is neither small nor medium-sized; a medium-sized one employs fewer than 250 workers, has a turnover of at most 50 million euro or a balance sheet total of at most 43 million euro, and meets the independence criterion.","evidenceIds":["e10","e11","e12","e13","e14"]},{"text":"The definition of non-residential building excludes: stand-alone buildings with a total usable floor area below 50 m²; temporary buildings in principle used for no longer than two years; buildings for worship and religious activities; industrial buildings, that is buildings meant for the production, processing, storage or handling of goods; workshops (werkplaatsen); farm buildings not meant for habitation; electricity cabins. On these definitions their owner cannot receive the premium for connecting them.","evidenceIds":["e15","e16","e17","e18","e19","e7"]}],"limitations":["Read on the archived consolidated text of the Flemish Codex; not compared with the Belgian Official Gazette. The version start date is the publisher's date for the article version, not a verified commencement date of each sentence.","Who \"can receive\" ecology support is not defined in the Energy Order. Whether a given construction company falls under that exclusion was not established. The text excludes persons who can receive it, not only those who did.","Regulation (EU) 2023/2831 is not saved in the archive. Its aid ceiling and counting period are therefore not stated here.","The minister may set technical requirements for the network, the connection or the offtake point and decide which costs count (§ 1, second paragraph). No such ministerial decree was found in the archive.","Art. 7.19.1 uses the word \"warmtenet\", the Decree defines \"warmte- of koudenet\". That the definition fits is a reading. Whether a premium can be combined with other support for the same connection is not stated in the article.","The amount, the rules for associations of co-owners and the application are separate records. The archived version of art. 1.1.1 quoted here ends on 31 December 2026; the archived version from 1 January 2027 repeats the quoted words.","That the excluded building types get no premium follows from applying the definition of the Decree to art. 7.19.1 through art. 1.1.1, § 1; art. 7.19.1 does not repeat it and no decision of VEKA on it is archived. How a building with both offices and a workshop or storage is treated is not stated in the texts read; 'werkplaats' is not defined there.","The definitions of the Energy Decree are cited from the version from 13 August 2026; earlier versions were not compared.","LR5 improvement 2026-12-24: added the definitions of residential and non-residential building with the excluded building types."]}
```

## lk-411cbcdb-2ab4-4ace-9993-939465682534

- inputSha256: `f14e5113697712ab5a64d3c7f6f88e84140679f3f64baed8b516701cfcadbf92`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-7adb0045d6fd0fea99bb4fd1 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ace72fba864192dc52b19ca2 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-d69db01ba6b96239a6a25c2f (context), flemish-energy-decree-2010/p-4392e24cce9dc9abb9732827 (context), flemish-energy-decree-2010/p-557acfb0c41390f261f225fb (cited), flemish-energy-decree-2010/p-dd3bb0c56b72dfd753577538 (cited), flemish-energy-decree-2010/p-5f0b638e9bafb0b6ca4932b1 (context), flemish-energy-decree-2010/p-2f36d55dfde4a6ae2872574a (context), flemish-energy-decree-2010/p-dd23119c211f2b63494b31fe (cited), flemish-energy-decree-2010/p-4577b1a19432b7e0c57f1fbb (context), mvp-technical-ministerial-decree-2026/p-513ce14a605cc44ec0284e2d (context), mvp-technical-ministerial-decree-2026/p-5a4c2e1b8e259c7b110d8d88 (cited), mvp-technical-ministerial-decree-2026/p-785b981678b3fbf508619d1c (cited), mvp-technical-ministerial-decree-2026/p-2c44e5eada698716c7a4b1b3 (context), flemish-energy-decree-2010/p-f3d9a55f22243775d9f06ad2 (context), flemish-energy-decree-2010/p-c7dbdbb58b2a29136d983994 (cited), flemish-energy-decree-2010/p-886b53ddda773f4987b49279 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-411cbcdb-2ab4-4ace-9993-939465682534","kind":"reference","title":"Historical/saved technical condition under ministerial decree of 26 June 2025 art. 4: EPC-label premium ventilation, for applications under the preserved 2025 technical regime","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ace72fba864192dc52b19ca2","quote":"De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, § 2, vierde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ace72fba864192dc52b19ca2","quote":"en zoals blijkt uit het energieprestatiecertificaat residenti"},{"id":"e3","sourceId":"flemish-energy-decree-2010","passageId":"p-557acfb0c41390f261f225fb","versionId":"1536094","versionStart":"2026-01-01","quote":"EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen"},{"id":"e4","sourceId":"flemish-energy-decree-2010","passageId":"p-dd3bb0c56b72dfd753577538","versionId":"1536094","versionStart":"2026-01-01","quote":"De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de installateurs van de voormelde de ventilatievoorzieningen moeten voldoen om in aanmerking te komen voor de bedragen, vermeld in deze paragraaf."},{"id":"e5","sourceId":"flemish-energy-decree-2010","passageId":"p-dd3bb0c56b72dfd753577538","versionId":"1536094","versionStart":"2026-01-01","quote":"In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing."},{"id":"e6","sourceId":"flemish-energy-decree-2010","passageId":"p-dd23119c211f2b63494b31fe","versionId":"1536094","versionStart":"2026-01-01","quote":"De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026."},{"sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-5a4c2e1b8e259c7b110d8d88","versionId":"1539781","versionStart":"2026-03-01","quote":"Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.","id":"e7"},{"sourceId":"mvp-technical-ministerial-decree-2026","passageId":"p-785b981678b3fbf508619d1c","versionId":"1539782","versionStart":"2026-03-01","quote":"blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.","id":"e8"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025,","id":"e9"},{"sourceId":"flemish-energy-decree-2010","passageId":"p-c7dbdbb58b2a29136d983994","versionId":"1536101","versionStart":"2026-01-01","quote":"en niet later dan 30 juni 2030.","id":"e10"}],"actor":{"text":"Applicant claiming the higher EPC-label renovation-premium amount with ventilation, under the applicable preserved technical regime; this is not a general installation duty on contractors.","evidenceIds":["e1","e2","e3","e4","e8"]},"action":{"text":"Ventilation provisions meet part IX.2 of annex 18/4 to the ministerial decree of 28 December 2018.","evidenceIds":["e1"]},"conditions":[{"text":"Compliance as shown by the residential energy performance certificate.","evidenceIds":["e2"]},{"text":"Context from Energy Order art. 6.4.1/1/4, § 2 (version from 1 January 2026): the renovation premium paid by the electricity distribution system operator has higher amounts 'with ventilation provisions', the minister may set technical requirements for those provisions, and major energy renovations always get the amounts 'without ventilation provisions'.","evidenceIds":["e3","e4","e5"]}],"exceptions":[{"text":"Major energy renovations always use the amounts without ventilation provisions in the cited January 2026 enabling provision.","evidenceIds":["e5"]}],"timing":[{"text":"The 26 June 2025 decree was repealed with effect from 1 March 2026; its provisions continue for applications made before 1 March 2026. Do not apply this record as the general current technical rule.","evidenceIds":["e7","e8"]},{"text":"Separate procedural cutoff: art. 6.4.1/1/4 §5 allows applications under the procedure in force on 1 January 2025 through 30 June 2026. This is not a saving of the 2025 ministerial technical regime beyond its own transition.","evidenceIds":["e6","e8"]},{"text":"Pre-2025 activation has a separately grandfathered procedure under art. 12.3.39, with its own relative deadline and outer date of 30 June 2030; the applicable historical technical version must be separately established.","evidenceIds":["e9","e10"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","The decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026; arts. 6.4.1/5 and 6.4.1/5/1 of the archived Energy Order (version from 1 January 2026) also say those premiums can be applied for until 28 February 2026 at the latest. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree.","Energy Order art. 6.4.1/1/4 is archived (flemish-energy-decree-2010) and quoted as context: it is the renovation premium for an improved EPC label paid by the electricity distribution system operator. In its archived version from 1 January 2026 the minister's power on ventilation provisions is the sixth subparagraph of § 2 and the fourth is the rule on major energy renovations; the ministerial decree of 25 February 2026 (mvp-technical-ministerial-decree-2026, art. 4, passage p-ea710ca3a7ed2eac07b4f4c3) repeats this rule with a reference to the sixth subparagraph, so the 'fourth subparagraph' of the 2025 text reflects the earlier numbering. § 5 of the article (passage p-dd23119c…, quoted) says premiums under the application procedure in force on 1 January 2025 can be requested until 30 June 2026. Annex 18/4, part IX.2, is not acquired in the archived 2018 decree and was not read.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist.","Historical applicability is structured, not a claim that the 2025 technical text governs all grandfathered cases. The successor reference is lk-7f7fa54b-d6a5-4eed-bb5b-66de31e49c13; formal lifecycle/relationship migration and exact annex versions still need the factory improvement plan. No executable rule."]}
```

## lk-45dadece-c42c-4810-a4fe-ee13c329d676

- inputSha256: `280bf0e8c5812b8bfe398b424c60e0ffe3fda839bf1c3ceb0317b7e0db27bdde`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-f17fbb8c135a9fc34ddc1a14 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-37878ed823efdd760310a14c (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0cbd2f9ada39bae404b3a39 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-33fd99c215c92a09ee43d368 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-bacfb937ffb253147e8ab90c (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-caf03d8689a4368b86adcbd1 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-30ed0be3a58bfa7ee522a6b0 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-45dadece-c42c-4810-a4fe-ee13c329d676","kind":"obligation","title":"Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 2, 6° (glazing): the Ug value is calculated under NBN EN 673 in line with the CE marking (polycarbonate sheets and roof domes qualify with U under NBN EN 16153 and NBN EN 1873), the premium covers the new glazed area without frames, only (in)directly heated spaces, not verandas, and the contractor's attestation and evidence state at least the date, brand and type, cost, m², Ug or U value, any replaced glazing type, the listed declarations and a dated photo of the glass showing the building","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-37878ed823efdd760310a14c","quote":"b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;\nc) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;\nd) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"e) beglazing geplaatst in veranda's komt niet in aanmerking;"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;\n5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;\n6) in voorkomend geval: het type beglazing dat werd vervangen;"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0cbd2f9ada39bae404b3a39","quote":"7) een verklaring dat het glas niet werd geplaatst in een veranda;\n8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;\n9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;"},{"id":"e8","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-caf03d8689a4368b86adcbd1","quote":"veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning."}],"actor":{"text":"Premium applicant and the glazing contractor who signs the attestation.","evidenceIds":["e4"]},"action":{"text":"Glazing meets the technical rules and the file contains the listed data, declarations and a dated photo.","evidenceIds":["e1","e2","e4","e5","e7","e6"]},"conditions":[{"text":"Ug under NBN EN 673 with CE marking; polycarbonate and roof domes under NBN EN 16153 and NBN EN 1873.","evidenceIds":["e1","e2"]},{"text":"Premium area is the new glass area without frame profiles; only (in)directly heated spaces.","evidenceIds":["e2"]}],"exceptions":[{"text":"Glazing in verandas does not qualify; a veranda is a room whose roof covering is at least half transparent, whose added walls are at least half glass and which can be fully closed off from the rest of the dwelling.","evidenceIds":["e3","e8"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","The decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026; arts. 6.4.1/5 and 6.4.1/5/1 of the archived Energy Order (version from 1 January 2026) also say those premiums can be applied for until 28 February 2026 at the latest. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree. The 2026 decree has the same glazing points.","The veranda definition of art. 1, 4° is quoted (e8).","Flie could store a dated site photo of the installed glass as the company's record, without location tracking, and does not certify the photo for the premium.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-66af3a45-2217-4cda-8790-87cf26131fa3

- inputSha256: `56149e1a2ca9f0af85885565e77c707f80f5ac1086e125114211de2626884b12`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-dec270cc35d161f21cc24e1c (context), brussels-renovation-premiums-decree-2022/p-e7e05102350ef088b88c1ff9 (cited), brussels-renovation-premiums-decree-2022/p-7fdcfab887664b4c16f24c37 (context), brussels-renovation-premiums-decree-2022/p-bcac36058082b3e2378292b0 (context), brussels-renovation-premiums-decree-2022/p-100cea3e098f58bbbd34c650 (cited), brussels-renovation-premiums-decree-2022/p-49d3b1b04519cce134fc817e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-66af3a45-2217-4cda-8790-87cf26131fa3","kind":"definition","title":"Brussels RENOLUTION premium decree of 31 March 2022, art. 1, 7°: for the premium, the contractor must, at the latest when the works are carried out, be registered in the Crossroads Bank for Enterprises, be liable to VAT, have a works contract with the applicant acting as building owner, and have regulated access to the profession for the eligible works; the decree applies to applications from 31 March 2022 and invoices dated 2022 or later","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-e7e05102350ef088b88c1ff9","quote":"Aannemer: de aannemer die, uiterlijk op het ogenblik van de uitvoering van de werken, ingeschreven is in het register van de Kuispuntbank voor Ondernemingen, btw-plichtig is, die met de aanvrager van de premie, die als bouwheer optreedt, een aannemingsovereenkomst sluit en gereglementeerde toegang tot het beroep heeft voor de werken die voor de premie in aanmerking komen;"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-e7e05102350ef088b88c1ff9","quote":"Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit treedt in werking op 31 maart 2022."},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-100cea3e098f58bbbd34c650","quote":"Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later."}],"actor":{"text":"The contractor (aannemer) who carries out works for which a Brussels housing-improvement premium is requested.","evidenceIds":["e1"]},"action":{"text":"To count as a contractor for the premium, the company is registered in the Crossroads Bank for Enterprises, is liable to VAT, concludes a works contract with the applicant who acts as building owner, and has regulated access to the profession for the eligible works; the premium invoice must be drawn up by such a contractor.","evidenceIds":["e1","e2"]},"conditions":[{"text":"All four elements must be met at the latest when the works are carried out.","evidenceIds":["e1"]}],"timing":[{"text":"The decree is in force from 31 March 2022 and applies to applications filed from then and to invoices dated 2022 or later.","evidenceIds":["e3","e4"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: art. 1 (definitions, p-e7e05102350ef088b88c1ff9 and p-7fdcfab887664b4c16f24c37), arts. 12 and 13; art. 23 (p-100cea3e098f58bbbd34c650, outside the batch) read as context for the applicable period.","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","'Gereglementeerde toegang tot het beroep' is not defined in the decree; which access rules apply to which works (federal establishment rules or regional rules) was not verified. Whether a subcontractor's registration counts when the main contractor invoices was not settled.","For Flie: Flie may show the office, as its own data, the company's enterprise number, VAT status and the professional-access evidence it holds, so that it can answer a customer's question; it does not certify eligibility. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."]}
```

## lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8

- inputSha256: `120c40b88827a30601d9510bf12212cff7567ca07779cacb81fd47a09a82c5fb`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-d513a628d35a72b06873c154 (context), brussels-renovation-premiums-decree-2022/p-b199b9e9b730f60da1ad9d9d (cited), brussels-renovation-premiums-decree-2022/p-b615a1f53346bd45a10ce8a5 (context), brussels-renovation-premiums-decree-2022/p-b0e5b2721f2481c544cd412b (context), brussels-renovation-premiums-decree-2022/p-0e29c3f7fb9eea31432ed2f8 (cited), brussels-renovation-premiums-decree-2022/p-fd5a135d2d3c7bd26bc6877e (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8","kind":"deadline","title":"Brussels RENOLUTION premium decree of 31 March 2022, arts. 12, § 1, and 16: on pain of inadmissibility, the application is filed on the regional online form with a complete file within twelve months of the date of the invoice holding the final settlement of the eligible works; the administration makes its decision known within ninety days of receiving the application, and an incomplete file must be completed within ninety days, extendable once by thirty days on request, or is declared inadmissible","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"Op straffe van niet-ontvankelijkheid dient de aanvraag te worden ingediend:"},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- door middel van het behoorlijk ingevulde formulier, dat op het gewestelijke onlineportaal beschikbaar is;"},{"id":"e3","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- vergezeld van een volledig dossier, conform artikel 13 van dit besluit;"},{"id":"e4","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- binnen de twaalf maanden na de factuurdatum die de eindafrekening bevat van de in aanmerking komende werken die door de aannemer werden uitgevoerd."},{"id":"e5","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"De beslissing over de premieaanvraag wordt door het bevoegd bestuur binnen negentig dagen na de ontvangst van de aanvraag, bekendgemaakt."},{"id":"e6","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"Indien de aanvraag onvolledig is, deelt het bevoegde bestuur dit mee aan de aanvrager met vermelding van de ontbrekende documenten of inlichtingen die binnen een termijn van negentig dagen dienen te worden ingediend."},{"id":"e7","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"Voor het verstrijken van de termijn, bedoeld in het eerste lid, kan de aanvrager een bijkomende termijn van dertig dagen vragen om zijn dossier te vervolledigen."},{"id":"e8","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-0e29c3f7fb9eea31432ed2f8","quote":"Indien het geheel van de documenten, gevraagd in overeenstemming met de eisen in dit besluit, niet binnen een termijn van negentig dagen, bedoeld in het eerste lid, die eventueel werd verlengd conform het tweede lid, werd bezorgd, wordt de aanvraag niet-ontvankelijk verklaard."},{"id":"e9","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-b199b9e9b730f60da1ad9d9d","quote":"- bij het bevoegde bestuur;"}],"actor":{"text":"The premium applicant (the contractor's customer); the competent administration decides.","evidenceIds":["e1","e5"]},"action":{"text":"The applicant files the application on the regional online form, with a complete file under art. 13, with the competent administration, within twelve months of the date of the invoice holding the final settlement of the eligible works carried out by the contractor.","evidenceIds":["e1","e2","e3","e4","e9"]},"conditions":[{"text":"Each element of § 1 is required on pain of inadmissibility.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the file is incomplete, the administration lists the missing documents or information, which must be filed within ninety days; before that period ends the applicant may ask for thirty more days.","evidenceIds":["e6","e7"]}],"timing":[{"text":"Application: within twelve months of the final-settlement invoice date.","evidenceIds":["e4"]},{"text":"Decision: made known (bekendgemaakt) by the competent administration within ninety days of receipt of the application; that period is suspended during the period for completing the file.","evidenceIds":["e5","e6"]},{"text":"Completion: ninety days, extendable by thirty days on request; otherwise the application is inadmissible.","evidenceIds":["e6","e7","e8"]}],"limitations":["Package rq-b9db0ce0afa8444e974dcd48767d5ed5. Passages read: arts. 12, 13, 14 and 16 (p-b199b9e9b730f60da1ad9d9d, p-b615a1f53346bd45a10ce8a5, p-38995dfabb56c1b9aa0070b3, p-0e29c3f7fb9eea31432ed2f8).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The twelve months run from the date of the invoice with the final settlement, not from the end of the works; how an advance invoice or several partial invoices are treated was not settled. Whether 'dagen' are calendar days is not stated in the passages read.","For Flie: The office could see, for a customer who said they will apply, the date of the final invoice and a reminder that the customer's twelve-month window runs from it, as information only. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."]}
```

## lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d

- inputSha256: `1e44330f162a21ca8bed8d9723f307beeba4e965586660ba155e1b7d7e2e751a`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0d82d27d97c82f95c9bc70f (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-68bbcc3e8af818211a685ced (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-f17fbb8c135a9fc34ddc1a14 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-37878ed823efdd760310a14c (context)

```json
{"schemaVersion":"1.1.0","id":"lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d","kind":"obligation","title":"Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 2, 3° (insulation on the outside of an exterior wall): existing insulation and finishing layers do not count for the Rd minimum, lambda values follow NBN B 62-002, an ETA or CE marking and DoP, the premium area cannot exceed the purchased insulation, only (in)directly heated spaces qualify and shared walls do not, and the contractor's signed attestation and evidence state at least the date, material, cost, m², thickness, Rd value and the listed declarations","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd ge"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;\ne) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;\nf) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal vierkante meter isolatiemateriaal;\n5) de dikte van het geplaatste isolatiemateriaal;\n6) de Rd-waarde van het geplaatste isolatiemateriaal;\n7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-f17fbb8c135a9fc34ddc1a14","quote":"10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid,"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;\nb) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;\n9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;"}],"actor":{"text":"Premium applicant and the contractor who signs the attestation.","evidenceIds":["e2"]},"action":{"text":"External wall insulation meets the technical rules and the file contains the listed data and declarations.","evidenceIds":["e5","e6","e1","e2","e3","e7","e4"]},"conditions":[{"text":"Existing insulation and finishing layers do not count towards the Rd minimum; lambda values per NBN B 62-002, an ETA or the CE marking and DoP.","evidenceIds":["e6"]},{"text":"Premium area limited to the wall area insulated with newly purchased material.","evidenceIds":["e1"]},{"text":"Only (in)directly heated spaces.","evidenceIds":["e2"]},{"text":"Floor plan for buildings other than (new) premium dwellings or residential buildings.","evidenceIds":["e4"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings do not qualify.","evidenceIds":["e2"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","The decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026; arts. 6.4.1/5 and 6.4.1/5/1 of the archived Energy Order (version from 1 January 2026) also say those premiums can be applied for until 28 February 2026 at the latest. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree. The 2026 decree has the same points for exterior wall insulation except that NBN B 62-002 is dropped from the lambda rule.","Points a) and b) are quoted directly; the introductory line of 3° is quoted only up to a garbled character.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-992bb2c9-4ef6-432d-9849-4465359667d6

- inputSha256: `ca3e31be8776e99bfacfee25295268dce868552af2b9b2c5fbe46d689fb37369`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-30ed0be3a58bfa7ee522a6b0 (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-e0d82d27d97c82f95c9bc70f (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-68bbcc3e8af818211a685ced (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-f17fbb8c135a9fc34ddc1a14 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-992bb2c9-4ef6-432d-9849-4465359667d6","kind":"obligation","title":"Ministerial decree of 26 June 2025 on energy-premium technical requirements, art. 2, 2° (cavity-wall insulation): the cavity is at least 50 mm wide and fully filled, the insulation lambda is at most 0.065 W/m.K, only previously uninsulated cavity walls of (in)directly heated spaces qualify, shared walls of semi-detached or terraced buildings do not, materials, techniques and installers comply fully with the STS (STS 71-1 point 5.5 not applicable), and the contractor's signed attestation and evidence state at least the date, material, cost, m² filled, thickness, lambda and a declaration of conformity with the STS","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"a) de spouw heeft een minimale breedte van 50 millimeter;\nb) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;\nc) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;\nf) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;\ng) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"Punt 5.5 van de STS71-1 is daarbij niet van toepassing;"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken"},{"id":"e5","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"4) het aantal opgevulde vierkante meter;\n5) de dikte van het gebruikte isolatiemateriaal;\n6) de lambdawaarde van het gebruikte isolatiemateriaal;"},{"id":"e6","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2"},{"id":"e7","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-68bbcc3e8af818211a685ced","quote":"9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;"},{"id":"e8","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1"},{"id":"e9","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-e0d82d27d97c82f95c9bc70f","quote":"1) de datum waarop de werken werden uitgevoerd;\n2) de soort, het merk en het type van het isolatiemateriaal;\n3) de kostprijs van het materiaal en de plaatsing;\n4) het aantal opgevulde vierkante meter;"}],"actor":{"text":"Premium applicant and the cavity-wall insulation contractor who signs the attestation.","evidenceIds":["e4"]},"action":{"text":"Cavity-wall insulation meets the technical rules and the file contains the listed data and declarations.","evidenceIds":["e1","e2","e4","e5","e6","e7","e9"]},"conditions":[{"text":"Cavity at least 50 mm and fully filled; lambda at most 0.065 W/m.K.","evidenceIds":["e1"]},{"text":"Only cavities without earlier insulation, of (in)directly heated spaces.","evidenceIds":["e2","e7"]},{"text":"Materials, placing techniques and installers comply fully with the STS referred to in the royal decree of 1 February 2018.","evidenceIds":["e8"]}],"exceptions":[{"text":"Shared walls of semi-detached or terraced buildings do not qualify.","evidenceIds":["e2"]},{"text":"Point 5.5 of STS 71-1 does not apply.","evidenceIds":["e3"]}],"quantities":[{"text":"50 mm; 0.065 W/m.K.","evidenceIds":["e1"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","Added in the second-opinion review of 10 December 2026: the decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree, which was not compared here.","The full STS reference (art. 2, 2°, h)) contains a garbled character in the extraction and is only partly quoted; the STS documents themselves were not checked.","The full STS reference (art. 2, 2°, h)) contains a garbled character in the extraction and is quoted only up to it (e8); the STS documents themselves were not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-99d01b58-b224-45b1-9a64-326855c98f37

- inputSha256: `84585e2bc13a4b2fd71fb557ef65d18bcf4a658e6a80cd83180244bd26815fa9`
- dependencyDigests: `{}`
- passages: flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-46afd83410b5a3d2fc87313c (context), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-ac4ba102efbf7ce21290d173 (cited), flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26/p-057d70cc8161df5b2bdd5efd (context)

```json
{"schemaVersion":"1.1.0","id":"lk-99d01b58-b224-45b1-9a64-326855c98f37","kind":"threshold","title":"Ministerial decree of 26 June 2025 on energy-premium technical requirements, annex 1 (heat pumps in premium dwellings and residential buildings): minimum European product label for space heating, seasonal efficiency or package label by power class: geothermal A++ up to 70 kW and Ns at least 150% above 70 kW; air-to-water A+ up to 70 kW and Ns at least 123% above; air-to-air A+ below 12 kW and Ns at least 137% from 12 kW; hybrid air-to-water a package label with Ns at least 110% in every class","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ac4ba102efbf7ce21290d173","quote":"1. Geothermisch A++ A++ 150% <= Ns\n2. Lucht/water A+ A+ 123% <= Ns\n3. Lucht/lucht A+ 137% <= Ns 137% <= Ns\n4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*"},{"id":"e2","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ac4ba102efbf7ce21290d173","quote":"Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW"},{"id":"e3","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ac4ba102efbf7ce21290d173","quote":"Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-effici"},{"id":"e4","sourceId":"flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26","passageId":"p-ac4ba102efbf7ce21290d173","quote":"waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing."}],"actor":{"text":"Heat-pump installers and premium applicants for premium dwellings and residential buildings.","evidenceIds":["e1"]},"action":{"text":"The installed heat pump meets the minimum label or seasonal efficiency of its type and power class.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Power classes below 12 kW, 12 to 70 kW and above 70 kW.","evidenceIds":["e2"]}],"exceptions":[{"text":"A solar thermal system is not counted for the hybrid minimum.","evidenceIds":["e3"]},{"text":"Air-to-air heat pumps without a label for the outdoor and indoor combination use the annex 2 calculation method.","evidenceIds":["e4"]}],"quantities":[{"text":"A++/A+ labels; Ns 150%, 123%, 137%, 110%.","evidenceIds":["e1"]}],"limitations":["Archived Belgian Official Gazette text of the ministerial decree of 26 June 2025 (SHA-256 c4f09bd4…), in force 1 July 2025 (art. 8); later amendments were not checked. The underlying premium articles 6.4.1/1, 6.4.1/1/1, 6.4.1/5 and 6.4.1/5/1 of the Energy Decree of 19 November 2010 (premium amounts, Rd or U minimums, who may apply, application deadlines) are not in this source and were not verified.","Added in the second-opinion review of 10 December 2026: the decree of 26 June 2025 is repealed from 1 March 2026 by art. 7 of the ministerial decree of 25 February 2026 (archived as mvp-technical-ministerial-decree-2026, passage p-5a4c2e1b8e259c7b110d8d88), and art. 8 of that decree (p-785b981678b3fbf508619d1c) keeps the 2025 rules only for premium applications made before 1 March 2026. The rules quoted here therefore govern applications made from 1 July 2025 to 28 February 2026; later applications follow the 2026 decree, which was not compared here.","The table is reproduced from flattened text; column alignment (exactly 12 kW, which column applies) should be checked against the official PDF before use.","Annex 2 (other buildings) is outside this batch's assigned passages.","A premium file is the client's application; Flie could help the contractor keep the data its signed attestation must contain (dates, product, quantities, values, photos), but it must not file applications, decide eligibility or claim that a premium will be granted.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d4cec883-2b76-44c4-96ff-937adca08ba1

- inputSha256: `4327705451bd7462d9eb408e0d53d00afd0b0a163caf83fcb160f8d18c80d2df`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-decree-2022/p-95fa2b1eada15e39b9acb75e (context), brussels-renovation-premiums-decree-2022/p-90771842a33077e81a298818 (cited), brussels-renovation-premiums-decree-2022/p-745e5400088b8dabce23ebfc (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d4cec883-2b76-44c4-96ff-937adca08ba1","kind":"obligation","title":"Brussels RENOLUTION premium decree of 31 March 2022, art. 19: during the examination of the file the applicant must allow a visit by a delegate of the administration, who may check the state of the works and establish on site whether the conditions are met; refusing the visit leads to refusal of the premium","jurisdiction":"BE-BRU","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-90771842a33077e81a298818","quote":"Art. 19. Gedurende het dossieronderzoek dient de aanvrager een bezoek toe te staan van de afgevaardigde van het bestuur die de staat van de werken kan komen controleren en ter plaatse dient vast te stellen of de voorwaarden vastgelegd in dit besluit, vervuld zijn."},{"id":"e2","sourceId":"brussels-renovation-premiums-decree-2022","passageId":"p-90771842a33077e81a298818","quote":"Indien de aanvrager het bezoek aan de woning of aan het voor huisvesting bestemde gebouw niet toestaat, wordt de premieaanvraag geweigerd."}],"actor":{"text":"The premium applicant; a delegate of the competent administration carries out the visit.","evidenceIds":["e1"]},"action":{"text":"The applicant allows the administration's delegate to visit, check the state of the works and establish on site whether the decree's conditions are met.","evidenceIds":["e1"]},"conditions":[{"text":"The visit takes place during the examination of the file.","evidenceIds":["e1"]}],"exceptions":[{"text":"If the applicant does not allow the visit, the application is refused.","evidenceIds":["e2"]}],"limitations":["Package rq-77a0c518def60a451818e405419284ef. Passages read: arts. 19 to 22 (p-90771842a33077e81a298818, p-745e5400088b8dabce23ebfc, p-b831b5c8586697cdca97fccc, p-bcac36058082b3e2378292b0).","Source: Justel consolidated Dutch text of the Brussels government decree of 31 March 2022 on premiums for improving the housing environment (published 4 May 2022, in force 31 March 2022, art. 23); the extractor renders the degree and paragraph signs as U+FFFD. The copy shows no later amendment. The Justel list of implementing decrees of this decree, archived on 10 December 2026 (brussels-renovation-premiums-decree-2022-implementing-decrees-list, secondary source), names only two: the ministerial decree of 31 March 2022 (Gazette 8 June 2022) and its amending ministerial decree of 19 December 2022 (Gazette 20 January 2023). No implementing decree published after January 2023 is listed as of that date. The list does not show amendments of the government decree itself; the source register records that the current Justel page of the decree, read on 10 December 2026 but not kept, gave the same text as this copy. A decree published but not yet linked by Justel cannot be ruled out. Whether the scheme still accepts applications was not verified; no source read says so.","The contractor has no duty under this article; the visit may compare the works with the invoice and attestation, which is why consistent job records matter. No notice period for the visit is stated.","For Flie: Photos and quantities the company recorded on the job could help the customer if the inspector asks; Flie does not take part in the visit. Flie never applies for a premium, computes an amount, or tells a customer that works qualify; the customer and the administration decide.","Research proposition reviewed by Opus against the saved texts, not validated (batch P1-101, rb-9119a19f43e18229315cc812); not legal advice and no executable rule. Empty arrays do not establish the absence of further conditions, exceptions, deadlines or quantities."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-68bbcc3e8af818211a685ced (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d, lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
8) een verklaring van overeenkomstigheid waaruit blijkt dat is voldaan aan de STS, vermeld in 2°, h);
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van een spouwmuur waarin nog geen isolatie aanwezig was;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
11) als de spouwmuurisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
3° wat betreft de nieuw geplaatste isolatie aan de buitenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 3°, en in artikel 6.4.1/5, eerste lid, 3°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn, komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-f17fbb8c135a9fc34ddc1a14 (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d, lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
10) als de buitenmuurisolatie werd aangebracht aan de buitenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
4° wat betreft de nieuw geplaatste isolatie aan de binnenkant van een buitenmuur, vermeld in artikel 6.4.1/1, § 1, eerste lid, 4°, en in artikel 6.4.1/5, eerste lid, 4°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de buitenmuuroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) een verklaring dat de werkzaamheden werden begeleid door een architect die ingeschreven is in de tabel van de Orde van Architecten en die een controletaak uitoefent op de werkzaamheden alsook het stamnummer van de begeleidende architect dan wel een verklaring dat het plaatsen van de isolatiematerialen werd uitgevoerd door een aannemer waarvan op het ogenblik van de uitvoering minstens de zaakvoerder of een werknemer beschikt over een certificaat van bekwaamheid, als vermeld in artikel 8.5.1, § 1, 8°, van het Energiebesluit van 19 november 2010, alsook het certificeringsnummer van de uitvoerende aannemer, zaakvoerder of werknemer;
11) als de buitenmuurisolatie werd aangebracht aan de binnenzijde van een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
5° wat betreft de nieuw geplaatste vloerisolatie op volle grond of nieuw geplaatste isolatie op het plafond van een kelder of een verluchte ruimte onder een verwarmde ruimte, vermeld in artikel 6.4.1/1, § 1, eerste lid, 5°, en in artikel 6.4.1/5, eerste lid, 5°, van het Energiebesluit van 19 november 2010:
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-37878ed823efdd760310a14c (cited by lk-05e13421-2d95-43d6-b079-5b9c7dbbafec, lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d)

```text
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de vloeroppervlakte of kelderplafondoppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
8) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
10) als de vloerisolatie op volle grond of de isolatie op het plafond van een kelder werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
6° wat betreft de oppervlakte beglazing, vermeld in artikel 6.4.1/1, § 1, eerste lid, 6°, en in artikel 6.4.1/5, eerste lid, 6°, van het Energiebesluit van 19 november 2010:
a) de Ug-waarde van de nieuw geplaatste beglazing wordt berekend volgens de norm NBN EN 673 in overeenstemming met de CE-markering;
b) transparante kunststofplaten (polycarbonaat) en lichtkoepels komen eveneens in aanmerking indien voldaan wordt aan de overige eisen, de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel worden bepaald respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
c) de premie wordt berekend op basis van de nieuw geplaatste oppervlakte beglazing, waarbij de oppervlakte van de raamprofielen niet in rekening wordt gebracht;
d) alleen beglazing in ruimtes die na het plaatsen van de beglazing direct of indirect verwarmd zijn komt in aanmerking;
```

### flemish-energy-decree-2010 p-1171b0c34b101f9860b2e2f6 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
§ 5. Het VEKA evalueert jaarlijks deze steunregeling voor hernieuwbare energie. De minister kan nadere administratieve of technische toekenningsvoorwaarden vastleggen, en legt jaarlijks het beschikbare budget vast.
```

### flemish-energy-decree-2010 p-bc10b33a42377f59f0fe35b5 (cited by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
§1. Het Vlaamse Gewest verleent onder de voorwaarden vermeld in de verordening (EU) 2023/2831 een premie voor de aansluiting van een bestaand residentieel of niet-residentieel gebouw op een warmtenet. Een bestaand gebouw is voor de toepassing van dit artikel een gebouw dat aangesloten is op het elektriciteitsdistributienet vóór 1 januari 2021. Het VEKA verleent die premie binnen de perken van de op de uitgavenbegroting voor dat jaar ingeschreven middelen en van de middelen van het Energiefonds en tot het budget is opgebruikt. De premie wordt verleend aan natuurlijke personen of rechtspersonen, met inbegrip van de natuurlijke personen die een zelfstandig beroep uitoefenen, die eigenaar zijn van het residentieel of niet-residentieel gebouw dat wordt aangesloten op een warmtenet. De premie wordt niet verleend aan woonmaatschappijen. De premie wordt niet verleend aan natuurlijke personen of rechtspersonen die ecologiesteun kunnen ontvangen. De premie wordt niet verleend aan grote ondernemingen.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan het warmtenet, de aansluiting of het afnamepunt voor thermische energie moeten voldoen om in aanmerking te komen voor de premie, vermeld in het eerste lid, en kan bepalen welke investeringskosten in aanmerking komen voor de premie.
```

### flemish-energy-decree-2010 p-ede1708f396129b61b480efe (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
§2. De premie, vermeld in paragraaf 1, bedraagt voor premieaanvragen met eindfactuur vanaf 1 januari 2025 tot en met 31 december 2028 2000 euro. De premie kan echter nooit meer bedragen dan 40% van de investeringskosten.
```

### flemish-energy-decree-2010 p-257095f8f89b50aa71fae293 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
§3. In afwijking van paragraaf 2 gelden volgende bepalingen wanneer de premie, vermeld in paragraaf 1, wordt aangevraagd door een vereniging van mede-eigenaars namens de mede-eigenaars.
Voor premieaanvragen met eindfactuur vanaf 1 januari 2025 tot en met 31 december 2028 bedraagt de premie 2000 euro per gebouweenheid voor collectieve bouw met individuele stookketels per gebouweenheid. De premie kan echter nooit meer bedragen dan 40% van de investeringskosten.
Voor collectieve bouw en appartementsgebouwen met een collectieve stookplaats wordt de premie toegekend via volgende criteria:
Eindfactuur in 2025, 2026, 2027 of 2028 2 tot en met 10 gebouweenheden 2000 euro + 1000 euro * (aantal gebouweenheden - 1)
11 tot en met 30 gebouweenheden 11.000 euro + 600 euro * (aantal gebouweenheden - 10)
Meer dan 30 gebouweenheden 23.000 euro + 266 euro * (aantal gebouweenheden - 30) met een maximum van 31.300 euro
De premie kan nooit meer bedragen dan 40% van de investeringskosten, en wordt verleend onder de voorwaarden, vermeld in verordening (EU) 2023/2831.
```

### flemish-energy-decree-2010 p-3e796e7e3b2226edc04ead38 (cited by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
§4. De volledige aanvraag van de premie wordt uiterlijk twaalf maanden na de datum van de ingebruikname van de aansluiting ingediend bij het VEKA met een elektronisch aanvraagformulier dat ter beschikking wordt gesteld op de website van de Vlaamse overheid. Op het voormelde elektronisch aanvraagformulier worden in elk geval de EAN-code of een andere unieke code, die eenduidig de aansluiting op het warmtenet identificeert, het adres, de contactgegevens van de aanvrager en het rekeningnummer waarop de premie moet worden uitbetaald vermeld.
Bij het elektronisch aanvraagformulier, vermeld in het eerste lid, wordt minstens een kopie van de facturen en van de gedateerde factuur voor de eerste warmtelevering gevoegd. Indien voorhanden wordt ook een kopie van de gedateerde factuur voor de aansluiting bij het elektronisch aanvraagformulier gevoegd.
Het VEKA behandelt de aanvragen in de volgorde waarin ze worden ingediend. De premies worden toegekend tot het krediet dat voor het kalenderjaar beschikbaar is om subsidieaanvragen te financieren, is opgebruikt.
De minister bepaalt jaarlijks de grootte van het krediet dat beschikbaar is om jaarlijks de subsidieaanvragen te financieren op basis van de beschikbare kredieten in de uitgavenbegroting en, in voorkomend geval, de beschikbare middelen in het Energiefonds. De vaststelling gebeurt bij ministerieel besluit en wordt bekendgemaakt in het Belgisch Staatsblad. Als de beschikbare kredieten worden aangepast, kan de minister het maximumbedrag herzien, mits motivering en publicatie.
Als op 1 maart premieaanvragen zijn aangemeld voor meer dan 25 percent van het in de begroting beschikbaar gestelde budget, of als op 1 mei premieaanvragen zijn aangemeld voor meer dan 50 percent van het in de begroting beschikbaar gestelde budget, of als op 1 augustus premieaanvragen zijn aangemeld voor meer dan 75 percent van het in de begroting beschikbaar gestelde budget, kan de minister op basis van een cijfermatig onderbouwde evaluatie besluiten om het premiebedrag of het premieplafond voor toekomstige premieaanvragen gedurende het lopende jaar verlagen.
```

### flemish-energy-decree-2010 p-86e567ee23a95a60f58f1305 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
Om door het Vlaamse Gewest erkend te blijven als energiedeskundige type A of type D in het kader van de energieprestatiecertificatenregelgeving, slaagt de energiedeskundige type A of type D, minstens elke vijf jaar voor het centraal examen, vermeld in artikel 8.3.2. Als de energiedeskundige type A of type D een rechtspersoon is, slaagt elke persoon, vermeld in artikel 8.1.1/1, 1° en 2°, voor het voormelde centraal examen. De energiedeskundige type A of type D kan deelnemen aan het centraal examen, vermeld in artikel 8.3.2, in het jaar dat voorafgaat aan het verlopen van de vijfjarige periode. De volgende vijfjarige periode begint pas te lopen nadat de voorgaande vijfjarige periode is afgelopen, op voorwaarde dat de energiedeskundige type A of type D slaagt voor het centraal examen, vermeld in artikel 8.3.2. Voor energiedeskundigen type A of type D die slaagden voor het bijkomend examen, vermeld in artikel 8.3.2, §5, vierde lid, begint de volgende vijfjarige periode te lopen nadat de voorgaande vijfjarige periode afgelopen is. Als de energiedeskundige type A of type D niet slaagt voor het centraal examen, vermeld in artikel 8.3.2, begint de volgende vijfjarige periode te lopen vanaf het moment dat de energiedeskundige geslaagd is voor het centraal examen, vermeld in artikel 8.3.1.
De minister legt de voorwaarden vast waaraan het voormelde centraal examen moet voldoen om in aanmerking te komen voor het behoud van de erkenning als energiedeskundige type A of type D. Die voorwaarden kunnen de nadere regels bevatten voor de vorm en de inhoud van het voormelde centraal examen.
De minister kan afwijken van de voorwaarde, vermeld in het eerste lid, voor energiedeskundigen type A of type D die minstens drie maanden aansluitend ziek zijn of die bevallingsrust nemen en daardoor gedurende een aantal maanden geen activiteiten kunnen uitoefenen als energiedeskundige type A of type D.
```

### flemish-energy-decree-2009 p-65fa56880ba1193199e5d133 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
122° toegangspunt : afnamepunt of injectiepunt;
122° /1 toegangspunt voor thermische energie: afnamepunt voor thermische energie of injectiepunt voor thermische energie;
123° toegangsregister : register met alle toegangspunten van een bepaald net, dat opgesteld en beheerd wordt door de betrokken netbeheerder, transmissienetbeheerder of beheerder van het vervoernet, en waarin onder meer voor ieder toegangspunt de titularis van het toegangspunt en de toegangshouder worden vermeld;
124° toegangsregister voor het warmte- of koudenet: register met alle toegangspunten voor thermische energie van een bepaald warmte- of koudenet, dat opgesteld en beheerd wordt door de betrokken warmte- of koudenetbeheerder, waarin onder meer voor ieder toegangspunt voor thermische energie de titularis van het toegangspunt voor thermische energie en de toegangshouder voor thermische energie worden vermeld;
124°/1 totale bruikbare vloeroppervlakte: de som van de brutovloeroppervlakten van alle vloerniveaus binnen het beschermde volume van het gebouw, berekend volgens de door de Vlaamse Regering vastgelegde specificaties;
124°/2 totale vloeroppervlakte van het datacentrum: de totale vloeroppervlakte van alle verdiepingen van de structuur of groep structuren die het datacentrum vormt of vormen. Als de structuur van het datacentrum een andere primaire functie heeft, dan is de totale vloeroppervlakte van het datacentrum beperkt tot de som van de vloeroppervlakte die wordt ingenomen door de computerruimten van het datacentrum en de vloeroppervlakte die wordt ingenomen door de apparatuur die nodig is voor de goede werking van het datacentrum;
125° transmissienet : het transmissienet, vermeld in artikel 2, 7°, van de federale Elektriciteitswet;
125°/1 transmissienetbeheerder: de instantie die overeenkomstig de federale Elektriciteitswet als beheerder van het transmissienet is aangewezen;
126° tussenpersoon : elke natuurlijke persoon of rechtspersoon die elektriciteit of aardgas koopt met het oog op de doorverkoop aan een andere tussenpersoon of leverancier;
126°/0 tussenpersoon bij de levering van thermische energie: elke natuurlijke persoon of rechtspersoon die thermische energie koopt met het oog op de doorverkoop aan een eindgebruiker van thermische energie;
126/1° uitbating volgens de regels van de kunst : een uitbating overeenkomstig het « goede-huisvader »-beginsel en waarbij bovendien het potentieel aan energie-opwekking of energie-besparing ten aanzien van het vermogen van de installatie niet significant wordt onderbenut voor langdurige periodes door de expliciete of impliciete wil van de exploitant en/of eigenaar, en waarbij louter contractuele en/of commerciële overwegingen niet kunnen gelden als verschoning voor een langdurige onderbenutting van het potentieel van deze installatie. Kortdurende onderbenutting met het oog op een betere afstemming van elektriciteitsproductie en marktvraag of met het oog op een ondersteuning van het netbeheer beantwoordt wel aan het « goede-huisvader »-beginsel;
126° /1/1 VEKA: het agentschap, vermeld in titel II van het Energiebesluit van 19 november 2010;
126°/1/2 verbruiksinstallatie: een installatie die elektriciteit verbruikt of afneemt van het net die via een of meer aansluitingspunten met het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit verbonden is;
126/2° vergunningverlenend bestuursorgaan : het bestuursorgaan dat de omgevingsvergunning voor stedenbouwkundige handelingen aflevert;
126° /3 verordening 2016/631/EU: verordening 2016/631/EU van de Commissie van 14 april 2016 tot vaststelling van een netcode betreffende eisen voor de aansluiting van elektriciteitsproducenten op het net;
126° /4 verordening 2016/1388/EU: verordening 2016/1388/EU van de Commissie van 17 augustus 2016 tot vaststelling van een netcode voor aansluiting van verbruikers;
126°/4/1 verordening (EU) 2018/1999: verordening (EU) 2018/1999 van het Europees Parlement en de Raad van 11 december 2018 inzake de governance van de energie-unie en van de klimaatactie, tot wijziging van Verordeningen (EG) nr. 663/2009 en (EG) nr. 715/2009 van het Europees Parlement en de Raad, Richtlijnen 94/22/EG, 98/70/EG, 2009/31/EG, 2009/73/EG, 2010/31/EU, 2012/27/EU en 2013/30/EU van het Europees Parlement en de Raad, Richtlijnen 2009/119/EG en (EU) 2015/652 van de Raad, en tot intrekking van Verordening (EU) nr. 525/2013 van het Europees Parlement en de Raad;
126° /5 verordening (EU) 2019/943: verordening (EU) 2019/943 van het Europees Parlement en de Raad van 5 juni 2019 betreffende de interne markt voor elektriciteit;
126°/5/1 verordening (EU) 2024/1364: de gedelegeerde verordening (EU) 2024/1364 van de Commissie van 14 maart 2024 betreffende de eerste fase van de vaststelling van een gemeenschappelijke beoordelingsregeling van de Unie voor datacentra;
126°/6 verplichting tot het gebruik van energie uit hernieuwbare bronnen: steunregeling waarbij energieproducenten worden verplicht een bepaald aandeel energie uit hernieuwbare bronnen in hun productie op te nemen, energieleveranciers worden verplicht een bepaald aandeel energie uit hernieuwbare bronnen in de levering op te nemen of energieconsumenten worden verplicht een bepaald gedeelte van hun energieverbruik uit hernieuwbare bronnen te halen, met inbegrip van regelingen waarbij middels het gebruik van groencertifica- ten aan deze eisen kan worden voldaan;
```

### flemish-energy-decree-2009 p-ce289a8c65f644aa07002043 (cited by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
127° verslaggever: de natuurlijke persoon of de rechtspersoon die in het kader van de energieprestatieregelgeving energieadvies aan de aangifteplichtige verstrekt en die instaat voor de decretaal verplichte rapporteringen, vermeld in titel XI, hoofdstuk I;
128° vervoersnet : het vervoersnet, vermeld in artikel 1, 10°, van de federale Gaswet;
129° vervoeronderneming : vervoeronderneming, vermeld in artikel 1, 9°, van de federale Gaswet;
130° ...;
131° Vlaamse Belastingdienst: het agentschap dat opgericht werd door het besluit van de Vlaamse Regering van 11 juni 2004 tot oprichting van het agentschap Vlaamse Belastingdienst;
131°/0 Vlaamse overheid: de entiteiten die vallen onder het toepassingsgebied van artikel I.3, 1°, van het Bestuursdecreet van 7 december 2018;
131°/0 Vlaamse Nutsregulator: de autonome dienst met rechtspersoonlijkheid, vermeld in het decreet van […] over de operationalisering van een Vlaamse Nutsregulator;
131°/0/1 Vlaamse Ombudsdienst: ombudsdienst, opgericht door het decreet van 7 juli 1998 houdende instelling van de Vlaamse Ombudsdienst;
131°/1 vloeibare biomassa : vloeibare brandstof voor energiedoeleinden andere dan vervoer, waaronder elektriciteit, verwarming en koeling, die geproduceerd is uit biomassa;
131/2° vollasturen :
a) voor groenestroomproductie is dit de netto groenestroomproductie over een bepaalde periode die in aanmerking komt voor groenestroomcertificaten, gedeeld door het nominaal vermogen uit hernieuwbare energiebronnen, rekening houdend met de groenfactor;
b) voor warmte-krachtbesparing is dit de netto warmte-krachtbesparing over een bepaalde periode die in aanmerking komt voor warmte-krachtcertificaten, gedeeld door het theoretisch vermogen aan warmte-krachtbesparing, dat berekend wordt op basis van de constructeursgegevens zoals die gebruikt werden voor het berekenen van de RPE die werd vastgelegd in de beslissing van de Vlaamse Nutsregulator;
131° /3 volledig geïntegreerde netwerkcomponenten: netwerkcomponenten die in het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit, met inbegrip van elektriciteitsopslagfaciliteiten, geïntegreerd zijn en die uitsluitend gebruikt worden om een veilig en betrouwbaar beheer van het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit te waarborgen, en niet voor balancerings- of congestiebeheer;
131° /4 vraagrespons: een vorm van flexibiliteit, namelijk de wijziging van het profiel van verbruik of de afname van elektriciteit door afnemers ten opzichte van hun normale of bestaande verbruikspatronen, in reactie op de externe signalen of lokaal gemeten netgerelateerde grootheden, of in reactie op de aanvaarding van het bod van de eindafnemer, individueel of via aggregatie, enerzijds om vraagvermindering of -verhoging voor een bepaalde prijs te verkopen op een elektriciteitsmarkt, de markt voor lokale congestie of op de georganiseerde markt, vermeld in artikel 2.4 van uitvoeringsverordening (EU) nr. 1348/2014 van de Commissie van 17 december 2014 inzake de informatieverstrekking overeenkomstig artikel 8, leden 2 en 6, van verordening (EU) nr. 1227/2011 van het Europees Parlement en de Raad betreffende de integriteit en transparantie van de groothandelsmarkt voor energie, of anderzijds om een dienst in het energiesysteem te verlenen;
132° ...;
133° wanbetaling : de niet-betaling of onvolledige betaling van minstens één elektriciteits- of aardgasfactuur;
133° /1 warmte- of koudeleverancier: elke natuurlijke persoon of rechtspersoon die thermische energie verkoopt via een warmte- of koudenet aan afnemers van thermische energie of aan tussenpersonen bij de levering van thermische energie;
133° /2 warmte- of koudenet: geheel van onderling verbonden leidingen en de daarmee verbonden hulpmiddelen die noodzakelijk zijn voor stadsverwarming of -koeling, met uitsluiting van netwerken op een industriële site;
133° /3 warmte- of koudenetbeheerder: de beheerder van een warmte- of koudenet;
133° /4 warmte- of koudeneteigenaar: de eigenaar van een warmte- of koudenet;
```

### flemish-energy-decree-2009 p-f3e3270558aba6e7250f0ec6 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
133° /5 warmte- of koudenetgebruiker: een natuurlijke persoon of rechtspersoon die warmte injecteert op of afneemt van een warmte- of koudenet;
133° /6 warmte- of koudeproducent: iedere natuurlijke persoon of rechtspersoon die thermische energie opwekt voor een warmte- of koudenet;
134° warmtedoorgangscoëfficiënt (of U-waarde) : de warmtedoorgang door een constructieonderdeel per eenheid van oppervlakte, eenheid van tijd en eenheid van temperatuurverschil tussen de omgevingen aan beide zijden van het deel, zoals die gedefinieerd is volgens de Belgische norm of de door de Vlaamse overheid vastgelegde specificaties;
135° warmtekrachtcertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode een hoeveelheid primaire energiebesparing heeft gerealiseerd door gebruik te maken van kwalitatieve warmtekrachtkoppeling ten opzichte van een moderne referentiecentrale en een moderne referentieketel;
136° warmtekrachtinstallatie : installatie die in één proces thermische warmte en elektrische of mechanische energie opwekt;
137° warmtekrachtkoppeling : gelijktijdige opwekking in één proces van thermische warmte en elektrische of mechanische energie;
137/1° warmtepomp: voor wat de toepassing van titel VII, hoofdstuk VII, en titel X en XI betreft, een machine, toestel of installatie dat/die warmte uit de natuurlijke omgeving, zoals de lucht, het water of de bodem overdraagt aan gebouwen of industriële installaties door de natuurlijke warmtestroming om te keren van een lagere naar een hogere temperatuur of waar bij omkeerbare warmtepompen de warmtestroming ook van het gebouw naar de natuurlijke omgeving kan plaatsvinden;
137°/1/1 waterstof: elk product dat hoofdzakelijk bestaat uit waterstofmoleculen
137° /2 welzijnsvoorziening: een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van het gezin, het maatschappelijk welzijn, het onthaal en de integratie van inwijkelingen, de mindervaliden, de bejaarden, de jeugdbescherming en de sociale hulpverlening aan gedetineerden met het oog op hun sociale re-integratie, vermeld in artikel 5, § 1, II, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen;
138° werkmaatschappij : de privaatrechtelijke vennootschap waarin de distributienetbeheerder participeert of de publiekrechtelijke rechtspersoon die participeert in de distributienetbeheerder, die in naam en voor rekening van de distributienetbeheerder belast is met de exploitatie van zijn net en de toepassing van openbaredienstverplichtingen;
138° /0 Wonen in Vlaanderen: het intern verzelfstandigd agentschap dat is opgericht bij het besluit van de Vlaamse Regering van 16 december 2005 tot oprichting van het intern verzelfstandigd agentschap zonder rechtspersoonlijkheid Wonen in Vlaanderen;
138/1° Woningbouwwet: de wet van 9 juli 1971 tot regeling van de woningbouw en de verkoop van te bouwen of in aanbouw zijnde woningen;
139° wooneenheid : elke eenheid in een woongebouw die over de nodige woonvoorzieningen beschikt om autonoom te kunnen functioneren;
139° /1 zelfverbruik van energie: het zelf produceren en vervolgens momentaan verbruiken of opslaan van energie zonder dat de energie in het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit, een gesloten distributienet van elektriciteit of een warmtenet of koudenet geïnjecteerd wordt;
140° zorgwoning: gebouweenheid die voldoet aan de voorwaarden, vermeld in artikel 4.1.1, 18°, van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009.
```

### flemish-energy-decree-2010 p-a91b17d295c00e22315f4461 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
De personeelsleden van het VEKA worden aangesteld om de nodige controles met betrekking tot de openbaredienstverplichtingen, vermeld in titel VI, hoofdstuk IV, afdeling I, en titel VII, hoofdstukken XVI en XVII, uit te voeren, alsook om de overtredingen van de bepalingen, vermeld in titel VI, hoofdstuk IV, afdeling I, en titel VII, hoofdstukken XVI en XVII, op te sporen. Zij kunnen zich daarbij laten bijstaan door organisaties en personen die zij daartoe hebben aangewezen op grond van hun deskundigheid.
Het VEKA kan op elk moment bij de elektriciteitsdistributienetbeheerder of bij de beheerder van het plaatselijk vervoernet van elektriciteit alle inlichtingen en gegevens, inclusief individuele premiedossiers, opvragen die nodig zijn voor de uitvoering van de controle. De elektriciteitsdistributienetbeheerders bezorgen het VEKA op eenvoudig verzoek alle gevraagde informatie.
Met een schriftelijke en voorafgaande toestemming van de bewoner van een woning, wooneenheid of woongebouw of, in voorkomend geval, van de gebruiker van een ander gebouw dan een woning, wooneenheid of woongebouw kunnen de personeelsleden van het VEKA ter plaatse nagaan of aan de voorwaarden tot het verkrijgen van een premie, kortingbon of energiescan is voldaan.
Personeelsleden van het VEKA kunnen andere hen ter beschikking staande officiële documenten en gegevensbronnen, zoals de energieprestatiedatabank en de energieprestatiecertificaten zelf, consulteren om na te gaan of vermeldingen in premie-aanvraagdossiers correct zijn.
Als het VEKA vaststelt dat voor een elektriciteitsdistributienetbeheerder de op grond van artikel 6.4.1/12 uitgekeerde bedragen hoger zijn dan hetgeen nodig is ter dekking van de kosten voor de uitvoering van die openbaredienstverplichtingen, dan worden de eventueel onterecht uitgekeerde vergoedingen teruggevorderd.
Het VEKA houdt tot tien jaar na afloop van de verplichting, vermeld in deze afdeling, alle gegevens bij die noodzakelijk zijn om vast te stellen of de verleende vergoeding verenigbaar is met het besluit 2012/21/EU verenigbaar is en houdt die gegevens ter beschikking van de Europese Commissie.
```

### flemish-energy-decree-2010 p-c3d6289294de78d0e6eb6f2d (cited by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
§ 1. De begrippen en definities, vermeld in het decreet van 8 mei 2009 houdende algemene bepalingen betreffende het energiebeleid, zijn van toepassing op dit besluit.
```

### flemish-energy-decree-2010 p-d10739ff268779d4b7556cf5 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
§ 2. In dit besluit wordt verstaan onder :
1° aangesloten wooneenheid of residentieel gebouw : wooneenheid of residentieel gebouw, aangesloten op het distributienet;
2° aanvraag tot het verkrijgen van een stedenbouwkundige vergunning : de aanvraag tot het verkrijgen van een stedenbouwkundige vergunning als vermeld in artikel 4.2.1 van de Vlaamse Codex Ruimtelijke Ordening, zoals dat artikel gold voor de wijziging ervan bij het decreet van 25 april 2014 betreffende de omgevingsvergunning;
2° /1 aardwarmte uit de diepe ondergrond: aardwarmte vanaf een diepte van ten minste 500 meter ten opzichte van het TAW-referentiepunt (Tweede Algemene Waterpassing);
3° afrekeningsfactuur : de factuur voor de afrekening van een gemeten, geschatte of conventioneel overeengekomen verbruik over een bepaalde periode, met uitzondering van de facturen voor de betaling van voorschotten;
3°/0 afvalstof: elke stof of elk voorwerp waarvan de houder zich ontdoet, voornemens is zich te ontdoen of zich moet ontdoen met uitzondering van stoffen die doelbewust zijn gewijzigd of besmet om aan die definitie te voldoen;
3° /0/1 afvalwarmte en -koude: de warmte of koude die onvermijdelijk als bijproduct in industriële of stroomopwekkingsinstallaties of in de tertiaire sector wordt opgewekt, die ongebruikt zou terechtkomen in lucht of water zonder verbinding met een stadsverwarmings- of -koelingssysteem, als een warmte-krachtkoppelingsproces is gebruikt of zal worden gebruikt of als warmtekrachtkoppeling niet haalbaar is;
3°/0/2 agrarisch gebied: gebied zoals vermeld in artikel 2.2.6, §2, tweede lid, 4°, a), van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
3° /1 Algemene Groepsvrijstellingsverordening: verordening EG nr. 651/2014 van de Commissie van 17 juni 2014 waarbij bepaalde categorieën steun op grond van de artikelen 107 en 108 van het Verdrag met de interne markt verenigbaar worden verklaard, en alle latere wijzigingen;
3/2° appartementengebouw of multifunctioneel gebouw: een gebouw met minstens twee wooneenheden, een wooneenheid en minstens een andere eenheid, of minstens twee andere eenheden waarover de energiefactuur voor verwarming, koeling of warmwatervoorziening verdeeld moet worden;
4° ...;
4° /1 ...;
5° batterij elektrisch voertuig : een motorvoertuig, uitgerust met een aandrijving die bestaat uit uitsluitend een niet-perifere elektromotor als energieomzetter met een elektrisch oplaadbaar energieopslagsysteem, dat extern kan worden opgeladen;
6° beglazing: geheel van sponning, en de ruit of ruiten bestaande uit glas of een ander transparant materiaal;
7° beschermde afnemer : huishoudelijke eindafnemer of huishoudelijke eindafnemer van thermische energie waarbij op het adres van de aansluiting minstens één persoon gedomicilieerd is die behoort tot de lijst van residentiële klanten met een laag inkomen of in een kwetsbare situatie, vermeld in artikel 4 van de Programmawet van 27 april 2007, in artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van aardgas aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie en artikel 2 van het ministerieel besluit van 30 maart 2007 tot vaststelling van maximumprijzen voor de levering van elektriciteit aan de beschermde residentiële afnemers met een laag inkomen of in een kwetsbare positie.;
8° besluit 2012/21/EU: het besluit 2012/21/EU van de Europese Commissie van 20 december 2011 betreffende de toepassing van artikel 106, lid 2, van het Verdrag betreffende de werking van de Europese Unie op staatssteun in de vorm van compensatie voor de openbare dienst, verleend aan bepaalde met het beheer van diensten van algemeen economisch belang belaste ondernemingen;
8° /1 beveiligde zending: een van de hierna volgende betekeningswijzen:
a) een aangetekend schrijven;
b) een afgifte tegen ontvangstbewijs;
c) een andere door de Vlaamse Regering of de minister toegelaten betekeningswijze waarbij de datum van kennisgeving met zekerheid kan worden vastgesteld;
```

### flemish-energy-decree-2009 p-7f17e71a628dd4f56de0e47d (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
49° erkende instelling voor schuldbemiddeling : instelling die erkend is volgens het decreet van 24 juli 1996 houdende regeling tot erkenning en subsidiëring van de instellingen voor schuldbemiddeling;
49° /1 ESCO: een natuurlijk persoon of rechtspersoon die in de inrichtingen of gebouwen van een netgebruiker energiediensten of andere maatregelen ter verbetering van de energie-efficiëntie levert waarbij de terugbetaling van de investering gebeurt op basis van de terugverdientijd van de investering;
49°/2 Europese databank voor datacentra: de Europese databank die conform artikel 12, lid 3, van richtlijn (EU) 2023/1791 van het Europees Parlement en de Raad van 13 september 2023 betreffende energie-efficiëntie en tot wijziging van Verordening (EU) 2023/955 door de Europese Commissie werd opgezet;
50° evenwichtsverantwoordelijke : rechtspersoon die een contract heeft afgesloten met de transmissienetbeheerder met betrekking tot de transmissie van elektriciteit tussen een of meer injectiepunten en afnamepunten en die voor een geheel van toegangspunten zorg draagt voor het evenwicht tussen de injectie en de afname van elektriciteit op die toegangspunten;
50° /1 extern signaal: een dynamisch signaal, waaronder een activatiesignaal en een desactivatiesignaal, of een financiële prikkel, zoals een dynamisch prijssignaal, met als doel flexibiliteit in het elektriciteitssysteem te veroorzaken;
51° federale Elektriciteitswet: de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
51°/0 federale Gaswet: de wet van 12 april 1965 betreffende het vervoer van gasachtige produkten en andere door middel van leidingen;
51°/0/1 flexibele aansluitingsovereenkomst: een overeenkomst met daarin een reeks overeengekomen voorwaarden voor het aansluiten van elektriciteitscapaciteit op het net, waaronder voorwaarden om de injectie van elektriciteit in en de afname van elektriciteit uit het elektriciteitsdistributienet of het plaatselijk ver-voernet van elektriciteit te beperken en te regelen;
51° /1 flexibiliteit: de wijziging van het profiel van productie, injectie, verbruik of afname van elektriciteit door afnemers, producenten of natuurlijke personen of rechtspersonen die elektriciteitsopslagfaciliteiten exploiteren, ten opzichte van hun normale of bestaande verbruiks- of productiepatronen in reactie op een extern signaal of lokaal gemeten netgerelateerde grootheid, zoals de frequentie of de spanning, of in reactie op de aanvaarding van het bod van de eindafnemer of producent, individueel of via aggregatie, enerzijds om vraag- of productievermindering of vraag- of productieverhoging voor een bepaalde prijs te verkopen op een elektriciteitsmarkt, de markt voor lokale congestie of op de georganiseerde markt, vermeld in artikel 2.4 van uitvoeringsverordening (EU) nr. 1348/2014 van de Commissie van 17 december 2014 inzake de informatieverstrekking overeenkomstig artikel 8, leden 2 en 6, van verordening (EU) nr. 1227/2011 van het Europees Parlement en de Raad betreffende de integriteit en transparantie van de groothandelsmarkt voor energie, of anderzijds om een dienst in het energiesysteem te verlenen;
51° /2 flexibiliteitsactivatieregister: een register met alle toegangspunten of allocatiepunten die deelnemen aan flexibiliteit waarin voor ieder toegangspunt of allocatiepunt de relevante parameters van de activatie van flexibiliteit worden vermeld;
52° flexibiliteitstoegangsregister: een register met alle toegangspunten of allocatiepunten van het elektriciteitsdistributienet of het plaatselijk vervoernet van elektriciteit die deelnemen aan flexibiliteit, waarin voor ieder toegangspunt of allocatiepunt van het net in kwestie de deelnemer aan flexibiliteit wordt vermeld en op welke dienstverleners van flexibiliteit die deelnemer een beroep doet;
53° garantie van oorsprong: uniek, verhandelbaar en overdraagbaar elektronisch document dat uitsluitend tot doel heeft om aan de eindafnemer aan te tonen uit welke energiebron een bepaalde hoeveelheid energie geproduceerd is;
54° gaswinningsinstallatie : installatie waarmee aardgas wordt gewonnen uit de ondergrond of waarin biogas wordt geproduceerd;
55° gebied bestemd voor bewoning : gebied dat volgens het gewestplan of ruimtelijk uitvoeringsplan één van de volgende bestemmingen heeft :
a) woongebied;
b) woongebied met culturele, historische of esthetische waarde;
c) woongebied met landelijk karakter;
d) woongebied met landelijk karakter en culturele, historische of esthetische waarde;
e) woonuitbreidingsgebied;
56° gebouw: voor de toepassing van titels IV/1, X en XI en artikel 1.1.3, 113/1/1°, en artikel 13.4.5 tot en met 13.4.10, elk gebouw in zijn geheel of delen ervan die zijn ontworpen of aangepast om afzonderlijk te worden gebruikt, en waarvoor energie verbruikt wordt om een specifieke binnentemperatuur te verkrijgen;
```

### flemish-energy-decree-2009 p-0488577c61ea1a0f542c1836 (cited by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
56° /0 gebouweenheid: de kleinste eenheid binnen een gebouw die voldoet aan al de volgende voorwaarden:
a) geschikt zijn voor woon-, bedrijfsmatige, of recreatieve doeleinden of een gemeenschappelijk deel zijn;
b) ontsloten worden via een eigen afsluitbare toegang vanaf de openbare weg, een erf of een gedeelde circulatieruimte;
c) in functioneel opzicht zelfstandig zijn;
56° /1/0 gebouwenpas: het instrument, vermeld in artikel 2, 1°, van het decreet van 30 november 2018 betreffende de gebouwenpas;
56° /1/0/1 gemeenteweg: een openbare weg, vermeld in artikel 2, 6°, van het decreet van 3 mei 2019 houdende de gemeentewegen;
56°/1/1 geothermische energie : energie die in de vorm van warmte onder het vaste aardoppervlak is opgeslagen;
56° /1/2 gereserveerde technische flexibiliteit: de flexibiliteit op verzoek van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, waarbij de deelname verplicht is in het kader van de exploitatie van het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit onder buitengewone omstandigheden, met een gereguleerde compensatie, vermeld in artikel 4.1.17/5, § 1, eerste lid;
56/1° gemeenschappelijk deel : elke eenheid van aangrenzende lokalen die door meerdere EPB-eenheden samen gebruikt wordt en die behoort tot het beschermd volume van het gebouw;
56°/2 gesloten distributienet : een net dat gebruikt wordt voor de distributie van elektriciteit of aardgas binnen een geografisch afgebakende industriële of commerciële locatie of een geografisch afgebakende locatie met gedeelde diensten, dat, behoudens incidenteel, geen huishoudelijke afnemers van elektriciteit of aardgas voorziet, en dat aan een van de volgende vereisten voldoet :
a) om specifieke technische eisen of veiligheidseisen voorziet het in een geïntegreerde exploitatie of een geïntegreerd productieproces van de verschillende gebruikers van het net;
b) het distribueert primair elektriciteit of aardgas aan de eigenaar of beheerder van het net, of de ondernemingen die daarmee verbonden of geassocieerd zijn.
56° /3 gezondheidsvoorziening: een organisatie die erkend is door de Vlaamse Gemeenschap en activiteiten uitoefent op het gebied van de zorgverstrekking, de gezondheidsopvoeding en de preventieve gezondheidszorg, vermeld in artikel 5, § 1, I, van de bijzondere wet van 8 augustus 1980 tot hervorming der instellingen, met uitzondering van de voorzieningen werkzaam op het vlak van de medisch verantwoorde sportbeoefening;
57° gestrande kosten : de kosten die ondernemingen moeten dragen ten gevolge van verplichtingen die ze in het verleden zijn aangegaan, maar die ze niet langer kunnen nakomen door de liberalisering van de betrokken sector;
58° groene stroom : elektriciteit die geproduceerd is uit een hernieuwbare energiebron;
59° groene warmte : warmte die geproduceerd is uit een hernieuwbare energiebron;
60° groenestroomcertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode een hoeveelheid elektriciteit heeft opgewekt uit hernieuwbare energiebronnen;
61° groenewarmtecertificaat : uniek, verhandelbaar, elektronisch en overdraagbaar immaterieel goed dat aantoont dat een bepaalde productie-installatie in een bepaalde periode 1 000 kWh warmte heeft opgewekt uit hernieuwbare energiebronnen;
62° grote onderneming : onderneming die niet ressorteert onder de categorie kleine of middelgrote onderneming;
63° haalbaarheidsstudie : studie die de economische, sociale of juridische haalbaarheid van een concreet project onderzoekt;
```

### flemish-energy-decree-2009 p-07e151715ad38b7d0955e0bc (cited by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
64° heffingsjaar : het kalenderjaar waarvoor de heffing, vermeld in titel XIV, is verschuldigd;
65° hernieuwbare energiebronnen: hernieuwbare niet-fossiele energiebronnen, namelijk wind, zon, waaronder thermische zonne-energie en fotovoltaïsche energie, geothermie, de omgeving, de getijden, de golfslagen en andere energie uit de oceanen, waterkracht, biomassa, stortgas, gas van rioolzuiveringsinstallaties en biogas;
65° /1 hernieuwbare-energiegemeenschap: een rechtspersoon die voldoet aan de vereisten, vermeld in artikel 4.8.2;
66° hernieuwbare energietechnologieën : technologieën die gebruikmaken van hernieuwbare energiebronnen;
66° /0 hoofdmeter: analoge meter, elektronische meter of digitale meter die energiestromen minstens meet en weergeeft en als eerste meter op een toegangspunt is aangesloten;
66° /1 hoogspanning: een nominaal spanningsniveau van 30 kilovolt of hoger;
67° huishoudelijke afnemer : elke natuurlijke persoon aangesloten op een aardgasdistributienet of een elektriciteitsdistributienet op een spanning gelijk aan 1 000 volt of minder, die elektriciteit of aardgas afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn, behoudens in het geval dat het leveringscontract voor de levering van elektriciteit respectievelijk aardgas op het afnamepunt in kwestie werd gesloten door een onderneming, als vermeld in artikel I.4, 1°, van het Wetboek van Economisch Recht;
67° /1 huishoudelijke afnemer van thermische energie: elke natuurlijke persoon die thermische energie afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn;
67° /2 huishoudelijke netgebruiker : een huishoudelijke afnemer of een natuurlijke persoon die aangesloten is op een aardgasdistributienet of een elektriciteitsdistributienet op een spanning gelijk aan 1000 volt of minder, die elektriciteit opwekt, biogas produceert of aardgas wint om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn;
68° hulpkrediet : een krediet dat ter beschikking wordt gesteld van een huishoudelijke afnemer, zodra het op de budgetmeter voor elektriciteit of op de budgetmeter voor aardgas opgeladen bedrag opgebruikt is;
68°/1 hydrothermische energie : energie die in de vorm van warmte in het oppervlaktewater is opgeslagen;
68° /1/0 industrieel gebouw: gebouw dat bestemd is voor de productie, de bewerking, de opslag of manipulatie van goederen;
68° /2 ingrijpende wijziging: wijziging van een warmte-krachtinstallatie, waarvan de motor ouder is dan tien jaar en/of waarvan de turbine ouder is dan vijftien jaar, en waarbij minstens de motor of de turbine vervangen wordt door een nog niet gebruikte motor of turbine. Indien een warmte-krachtinstallatie uit meerdere motoren of turbines bestaat, dan moeten alle motoren en turbines ouder zijn dan respectievelijk tien of vijftien jaar en moeten alle motoren en turbines vervangen worden door een nog niet gebruikte motor of turbine;
69° injecteren : het inbrengen van elektriciteit of aardgas in een distributienet of het plaatselijk vervoernet van elektriciteit, vanuit een net of door een producent;
69° /1 injecteren van thermische energie: het inbrengen van thermische energie in een warmte- of koudenet vanuit een warmte- of koudenet of door een producent van thermische energie;
70° injectiepunt : punt waar elektriciteit of aardgas in het net wordt geïnjecteerd;
70° /1 injectiepunt van thermische energie: punt waar thermische energie in een warmte- of koudenet wordt geïnjecteerd;
70°/1/1 inspectieprotocol: het document dat de Vlaamse Regering bepaalt en dat de werkwijze vastlegt voor de opmaak van het energieprestatie-certificaat waarin minstens bepaald wordt hoe de inspectie ter plaatse wordt uitgevoerd, alsook hoe de energiedeskundige de gegevens op een uniforme manier verzamelt, meet en omzet bij het gebruik van de certificatiesoftware;
70° /2 intermediair bij de aankoop van energie: elke natuurlijke persoon of rechtspersoon, anders dan een leverancier, die rechtstreeks of onrechtstreeks betrokken is bij het analyseren van contracten, bij het uitvoeren van prijsvergelijkingen waarbij al dan niet van contract kan worden veranderd, bij het samenbrengen van leveranciers en eindafnemers, bij het organiseren van groepsaankopen, bij het toewijzen van energieleveringen aan leveranciers en/of bij het sluiten van energiecontracten voor eindafnemers;
71° internationale luchtvaartbunkers : de hoeveelheid energie die geleverd wordt aan vliegtuigen die op buitenlandse luchthavens vliegen;
```

### flemish-energy-decree-2009 p-151898f73f0baf29dd0fcc02 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
78° leverancier : elke natuurlijke persoon of rechtspersoon die aan afnemers elektriciteit of aardgas verkoopt behoudens indien de verkoop plaatsvindt via een directe lijn, een directe leiding of privédistributienet;
78°/1 leveringscontract met een vaste looptijd en een vaste prijs: een contract voor de levering van elektriciteit of aardgas tussen een leverancier en een afnemer dat garandeert dat de contractuele voorwaarden, inclusief de prijs, voor de duur van het contract ongewijzigd blijven, maar dat voor een vaste prijs een piek- en dalprijsvariatie kan bevatten, en waarbij veranderingen in de uiteindelijke factuur uitsluitend het gevolg kunnen zijn van elementen die niet door de leveranciers worden bepaald, zoals belastingen, heffingen en openbaredienstverplichtingen;
79° lokale adviescommissie : commissie als vermeld in artikel 7 van het decreet van 20 december 1996 tot regeling van het recht op minimumlevering van elektriciteit, gas en water;
79° /0 lokale congestie: een situatie waarin een element van het elektriciteitsdistributienet, het plaatselijk vervoernet van elektriciteit of het koppelpunt met het plaatselijk vervoernet van elektriciteit of het transmissienet niet alle fysieke stromen kan opvangen zonder de operationele veiligheid in gevaar te brengen;
79° /1 lopende projecten : projecten met startdatum tot en met de eerstvolgende hieronder genoemde van toepassing zijnde datum :
a) 31 juli;
b) ...;
80° m3(n) : de hoeveelheid gas die, bij een temperatuur van nul graden Celsius en onder absolute druk van 1,01325 bar, een volume van één kubieke meter inneemt;
80° /1 marktdeelnemer: een natuurlijke persoon of rechtspersoon die elektriciteit aankoopt, verkoopt of produceert, flexibiliteits- of aggregatiediensten verleent of energieopslagdiensten exploiteert, met inbegrip van het plaatsen van handelsorders op een of meer elektriciteitsmarkten of op de markt voor lokale congestie, inclusief op balanceringsmarkten;
81° marktpartij : producent, aardgasinvoerder, distributienetbeheerder, beheerder van het plaatselijk vervoernet van elektriciteit, transmissienetbeheerder, de beheerder van het vervoernet, werkmaatschappij, aanbieder van energiediensten, leverancier, tussenpersoon, intermediair bij de aankoop van energie, energiegemeenschap van burgers, hernieuwbare-energiegemeenschap, bevrachter, dienstverleners van flexibiliteit, aanvrager van flexibiliteit, aggregatoren of evenwichtsverantwoordelijke;
82° marktintroductieproject : project voor het installeren en monitoren van het gebruik van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën die nog niet ruim verspreid zijn in het Vlaamse Gewest, door een particulier, een niet-commerciële instelling, een publiekrechtelijke persoon of een onderneming, die niet de ontwikkelaar, fabrikant of distributeur ervan is;
82° /1 meetgegevens: gegevens die verkregen worden door of gebaseerd zijn op een telling of meting door middel van een meetinrichting;
83° melding : de verplichte melding van de handelingen aan het college van burgemeester en schepenen, vermeld in artikel 4.2.2 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009;
84° met een onderneming geassocieerde ondernemingen : de ondernemingen, met uitsluiting van de gemeenten en de netbeheerders, waarin de onderneming een deelneming bezit en waarin ze een invloed van betekenis uitoefent op de oriëntatie van het beleid; behoudens tegenbewijs wordt een invloed van betekenis vermoed als de stemrechten die aan deze deelneming verbonden zijn één vijfde of meer vertegenwoordigen van het totaal aantal stemrechten van de aandeel-houders of vennoten van deze ondernemingen;
85° met een onderneming verbonden ondernemingen : de ondernemingen, met uitsluiting van de gemeenten en de netbeheerders :
a) waarover de onderneming een controlebevoegdheid, vermeld in het Wetboek van vennootschappen, uitoefent;
b) die een controlebevoegdheid, vermeld in het Wetboek van vennootschappen, over de onderneming uitoefenen;
c) waarmee de onderneming een consortium, vermeld in het Wetboek van vennootschappen, vormt;
d) die, bij weten van haar bestuursorgaan, onder de controle staan van de ondernemingen, vermeld in a), b) en c) ;
86° middelgrote onderneming : ondernemingen die cumulatief aan de volgende voorwaarden voldoen :
```

### flemish-energy-decree-2009 p-33f5f7bab4c49d41e140256f (cited by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
a) minder dan 250 werknemers tewerkstellen;
b) een jaaromzet hebben van maximaal 50 miljoen euro of een jaarlijks balanstotaal van maximaal 43 miljoen euro;
c) beantwoorden aan het zelfstandigheidscriterium;
86° /1 middenspanning: een nominaal spanningsniveau van meer dan 1000 volt en lager dan 30 kilovolt;
87° minister : de Vlaamse minister, bevoegd voor het energiebeleid;
88°...
89° net : distributienet, plaatselijk vervoernet van elektriciteit, transmissienet, met inbegrip van de netten, vermeld in artikel 2, 41° en 42°, van de federale Elektriciteitswet, vervoersnet, gesloten distributienet of privédistributienet;
90° netbeheerder : een elektriciteitsdistributienetbeheerder, een aardgasdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit;
91° neteigenaar : eigenaar van een net;
91°/1 netgebruiker : een natuurlijke persoon of rechtspersoon die elektriciteit of aardgas injecteert op of afneemt van een distributienet;
91° /2 netto-afname: de afname op een toegangspunt verminderd met de injectie van een productie-installatie aangesloten op hetzelfde toegangspunt;
92° niet-commerciële instellingen : scholen, universiteiten, verzorgingsinstellingen en andere gemeenschapsdiensten, verenigingen van mede-eigenaars, kerkfabrieken, verenigingen zonder winstoogmerk en feitelijke verenigingen die een filantropisch, wetenschappelijk, technisch of pedagogisch doel nastreven op het gebied van energie, milieubescherming of bestrijding van sociale uitsluiting;
92°/0 niet-energetisch verbruik: het gebruik van een brandstof als grondstof in een industrieel proces of als smeermiddel, vet, bitumen of oplosmiddel, maar niet voor het produceren van energie als primair doel;
92° /1 niet-frequentiegerelateerde ondersteunende dienst: een dienst die wordt gebruikt door een transmissie- of distributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit voor spanningsregeling in stationaire toestand, snelle blindstroominjecties, inertie voor plaatselijke netstabiliteit, kortsluitstroom of inzetbaarheid in eilandbedrijf;
92° /1/0 niet-gereserveerde technische flexibiliteit: onmiddellijke, als alle commerciële middelen, tenzij de aankoop ervan economisch niet efficiënt is, zijn uitgeput, flexibiliteit op verzoek van de elektriciteitsdistributienetbeheerder of de beheerder van het plaatselijk vervoernet van elektriciteit, waarbij de deelname verplicht is in het kader van de exploitatie van het elektriciteitsdistributienet of plaatselijk vervoernet van elektriciteit onder onvoorziene uitzonderlijke netuitbatingsomstandigheden, al dan niet met een gereguleerde compensatie als vermeld in artikel 4.1.17/5, § 2, eerste lid;
92° /1/0/1 niet-residentieel gebouw: een gebouw met een niet-residentiële hoofdbestemming, met uitzondering van:
a) alleenstaande gebouwen met een totale bruikbare vloeroppervlakte van minder dan 50 m2;
b) tijdelijke gebouwen die in principe niet langer dan twee jaar worden gebruikt;
c) gebouwen die worden gebruikt voor erediensten en religieuze activiteiten;
d) industriële gebouwen;
```

### flemish-energy-decree-2009 p-f172cd927ed50343734f4904 (cited by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
e) werkplaatsen;
f) ...;
g) gebouwen van een landbouwbedrijf die niet voor bewoning bestemd zijn;
h) elektriciteitscabines;
92° /1/1 nieuwe groenestroominstallatie: een nieuw opgerichte installatie die volledig zelfstandig en onafhankelijk elektriciteit uit hernieuwbare energiebronnen opwekt, en waarbij de noodzakelijke onderdelen van de installatie nog niet eerder gebruikt zijn in een groenestroominstallatie;
92° /1/2 nieuwe productie-installatie: een nieuwe groenestroominstallatie of een nieuwe warmte-krachtinstallatie;
92° /2 nieuwe projecten : projecten met startdatum na de eerstvolgende hieronder genoemde van toepassing zijnde datum :
a) 31 juli;
b) ...;
92° /2/1 nieuwe warmtekracht-installatie: een nieuw opgerichte installatie die volledig zelfstandig en onafhankelijk in één proces thermische warmte en elektrische of mechanische energie opwekt, en waarbij de noodzakelijke onderdelen van de installatie nog niet eerder gebruikt zijn in een warmtekracht-installatie;
92° /3 noodgroep: generatoren die uitsluitend tot bedoeling hebben om kritische belasting te voeden bij netuitval, en die verder enkel netgekoppeld worden om te testen of om een aanzienlijk of systematisch onevenwicht in de Belgische regelzone op te vangen zoals onder de tertiaire reserve omschreven in het koninklijk besluit van 19 december 2002 houdende een technisch reglement voor het beheer van het transmissienet van elektriciteit en de toegang ertoe;
92°/3/1 noodkoopwoning: een woning die uitsluitend door één of meer noodkopers en hun inwonende gezinsleden, die met de noodkopers een gemeenschappelijke huishouding voeren, als hoofdverblijfplaats gebruikt wordt zoals blijkt uit de inschrijvingen in het bevolkingsregister en die gekenmerkt wordt door structurele problemen op het vlak van veiligheid, gezondheid en/of kwaliteit en waaraan belang- rijke werkzaamheden moeten worden uitgevoerd:
a) die gericht zijn op een verbetering van de energieprestaties, gecombineerd met structurele en bouwfysische ingrepen en die tot doel hebben om het goed te laten beantwoorden aan de elementaire veiligheids-, gezondheids- en woonkwaliteitsvereisten, vastgesteld met toepassing van artikel 3.1 van de Vlaamse Codex Wonen van 2021; en
b) waarvan de financiering middels een marktconforme lening aanleiding zou geven tot afbetalingsproblemen voor de eigenaar(s)-bewoner(s), zoals blijkt uit een solvabiliteitsonderzoek door het openbaar centrum voor maatschappelijk welzijn;
92°/3/2 noodkoper: de natuurlijke persoon die aan de volgende twee voorwaarden voldoet:
a) de noodkoper is:
1) hetzij alleen of samen met andere noodkopers voor de geheelheid volle eigenaar van een noodkoopwoning;
2) hetzij voor 100 procent de vruchtgebruiker van de noodkoopwoning en minstens ook gedeeltelijk de naakte eigenaar van die noodkoopwoning;
b) de noodkoper gebruikt de noodkoopwoning als hoofdverblijfplaats zoals blijkt uit de inschrijvingen in het bevolkingsregister;
92°/3/3 noodleverancier: een marktpartij die wordt aangewezen om de elektriciteitslevering of aardgaslevering aan afnemers over te nemen van een leverancier die diens activiteiten heeft gestaakt;
```

### flemish-energy-decree-2009 p-8ab2659d91532284df06d9d4 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
92°/4 ...;
92° /5 onafhankelijke dienstverlener van flexibiliteit: een dienstverlener van flexibiliteit die niet is aangesloten bij de leverancier van de afnemer of die een afzonderlijke evenwichtsverantwoordelijke heeft die geen evenwichtsverantwoordelijke van de afnemer is;
93° ondernemingen : elke natuurlijke persoon die een zelfstandig beroep uitoefent, de vennootschappen met rechtspersoonlijkheid, de Europese economische samenwerkingsverbanden en de economische samenwerkingsverbanden die beschikken over een exploitatiezetel in het Vlaamse Gewest of die zich ertoe verbinden in het Vlaamse Gewest een exploitatiezetel te vestigen;
93° /1 onderneming in moeilijkheden: een onderneming die zich in één van de volgende situaties bevindt:
a) in het geval van een vennootschap met beperkte aansprakelijkheid: meer dan de helft van haar geplaatste aandelenkapitaal is verdwenen door de opgebouwde verliezen. Dit is het geval wanneer het in mindering brengen van de opgebouwde verliezen op de reserves en alle andere elementen die doorgaans worden beschouwd als een onderdeel van het eigen vermogen van de onderneming, een negatief cumulatief bedrag oplevert dat hoger is dan de helft van het geplaatste aandelenkapitaal;
b) in het geval van een onderneming waarin ten minste een aantal van de vennoten onbeperkt aansprakelijk zijn voor de schulden van de onderneming: meer dan de helft van het kapitaal van de onderneming zoals dat in de boeken van de onderneming is vermeld, is door de gecumuleerde verliezen verdwenen;
c) tegen de onderneming loopt een collectieve insolventieprocedure of de onderneming voldoet volgens het nationale recht aan de criteria om, op verzoek van haar schuldeisers, aan een collectieve insolventieprocedure te worden onderworpen;
d) wanneer de onderneming reddingssteun heeft ontvangen en de lening nog niet heeft terugbetaald of de garantie nog niet heeft beëindigd, dan wel herstructureringssteun heeft ontvangen en nog steeds in een herstructureringsplan zit;
e) in het geval van een onderneming die geen kmo is: wanneer de afgelopen twee jaar:
1) de verhouding tussen de schulden en het eigen vermogen van de onderneming meer dan 7,5 bedroeg; en
2) de op basis van de EBITDA bepaalde rentedekkingsgraad van de onderneming lager lag dan 1,0;
94° ondersteunende dienst: een dienst die nodig is voor de exploitatie van een transmissie- of distributienet, voor de elektriciteitsmarkt, met inbegrip van balanceringsdiensten en niet-frequentiegerelateerde ondersteunende diensten, maar uitgezonderd congestiebeheer;
94° /1 onderwijsinstelling: alle scholen, internaten, centra voor volwassenenonderwijs en voor basiseducatie, centra voor leerlingenbegeleiding, leersteuncentra, hogescholen en universiteiten, die gefinancierd, gesubsidieerd of erkend zijn door het Vlaams Ministerie van Onderwijs en Vorming;
95° onrendabele top : het productieafhankelijk gedeelte van de inkomsten dat nodig is om de netto contante waarde van een investering op nul te doen uitkomen en die berekend wordt aan de hand van een cashflowberekening;
96° openbaar bestuur: alle volgende organisaties en rechtspersonen:
a) de publieke organisaties;
b) de overheidsinstanties, in zoverre ze niet reeds vallen onder punt a);
97° openbaredienstverplichting : verplichting die betrekking heeft op de sociaaleconomische, ecologische of technische aspecten van de energievoorziening;
97°/0 overheidsinstantie:
a) de publieke organisaties, vermeld in punt 104°/1, a), b), c), d), e), f), g), l) en m);
```

### flemish-energy-decree-2009 p-8170d0b1b52659f492f9a480 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
72° internationale scheepvaartbunkers : de hoeveelheid energie die geleverd wordt aan schepen die op buitenlandse havens varen;
72/1° K-peilvolume : elke eenheid van aaneengesloten lokalen die in hetzelfde gebouw gelegen zijn, die het voorwerp zijn van werken van dezelfde aard en die moeten voldoen aan dezelfde K-peileis;
73° ...;
74° karakteristiek jaarlijks primair energieverbruik : het conventioneel bepaalde jaarlijkse energieverbruik van een gebouw, uitgedrukt in primaire energie-equivalenten;
74° /0 ketellichaam: het geheel van onderdelen van een stookolieketel die niet instaan voor de verbranding van de brandstof maar wel voor de overdracht van de verbrandingswarmte naar water;
74° /1 klantengroep: iedere groep van distributienetgebruikers die elektriciteit, aardgas of biogas injecteren en/of afnemen van het distributienet en die zich kenmerkt door het type netwerk waarop de netgebruiker is aangesloten, het type aansluiting waarover die netgebruiker beschikt, de automatische compensatie van afgenomen en geïnjecteerde elektriciteit, het jaarverbruik, het type meetinstallatie, het toegangsvermogen, het piekvermogen of door het feit of die netgebruiker al dan niet elektriciteit of biogas injecteert op het netwerk waarop die netgebruiker is aangesloten, door het feit of die netgebruiker aan energiedelen of de verkoop van energie binnen een appartementsgebouw of multifunctioneel gebouw als vermeld in artikel 7.2.1, §1, tweede lid, 1°, en 7.2.3, §2, eerste lid, doet, of door het feit of die netgebruiker een beschermde afnemer is, met dien verstande dat één netgebruiker volgens zijn toegangspunten tot verschillende klantengroepen kan behoren;
75° kleine onderneming : ondernemingen die cumulatief aan de volgende voorwaarden voldoen :
a) minder dan 50 werknemers tewerkstellen;
b) een jaaromzet hebben van maximaal 10 miljoen euro of een jaarlijks balanstotaal van maximaal 10 miljoen euro;
c) beantwoorden aan het zelfstandigheidscriterium;
75°/1 kolencentrale : elektriciteitsproductie-eenheid waar producten met de GN-codes 2701, 2702, 2703 of 2704, zoals bedoeld in de EG-verordening nr. 2031/2001 van de Europese Commissie van 6 augustus 2001 tot wijziging van bijlage I van EEG-Verordening nr. 2658/87 van de Raad met betrekking tot de tarief- en statistieknomenclatuur en het gemeenschappelijke douanetarief, als brandstof worden of werden gebruikt;
75/2° kostenoptimaal niveau: het energieprestatieniveau dat gedurende de geraamde economische levensduur de laagste kosten met zich meebrengt, waarbij:
a) de laagste kosten worden bepaald aan de hand van de energiegerelateerde investeringskosten, de onderhouds- en bedrijfskosten (met inbegrip van energiekosten en -besparingen, de betrokken gebouwencategorie, inkomsten van geproduceerde energie), waar van toepassing en verwijderingskosten, waar van toepassing;
b) de resterende geraamde economische levensduur van een gebouw, waarbij de energieprestatie-eisen voor het gebouw in zijn geheel worden vastgesteld, hetzij op de geraamde economische levensduur van een onderdeel van een gebouw, waarbij de energieprestatie-eisen voor afzonderlijke onderdelen van gebouwen worden vastgesteld;
en dat binnen het scala van prestatieniveaus ligt waar de berekende kosten-batenanalyse over de geraamde economische levensduur positief is;
75° /3 kredietgever: de natuurlijke persoon of rechtspersoon, vermeld in artikel I.9, 34°, van het Wetboek van Economisch Recht;
76° kwalitatieve warmte-krachtinstallatie: warmte-krachtinstallatie waarvan het productieproces voldoet aan de kwaliteitsvoorwaarden die opgelegd zijn overeenkomstig artikel 7.1.2, § 4;
77° kwalitatieve warmte-krachtkoppeling: warmte-krachtkoppeling die voldoet aan de kwaliteitsvereisten, opgelegd overeenkomstig artikel 7.1.2, § 4;
77° /1 laagspanning: een nominaal spanningsniveau van 1000 volt of lager;
77°/2 leersteuncentrum: een centrum als vermeld in artikel 5, 10°, van het decreet van 5 mei 2023 over leersteun;
```

### flemish-energy-decree-2010 p-1a55164cf8b94935d4cb9031 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
79° personen die in onderling overleg optreden : alle natuurlijke of rechtspersonen waartussen een akkoord bestaat met als doel of gevolg dat ze een parallelle gedragslijn volgen voor de uitoefening van hun stemrechten binnen de netbeheerder;
80° petroleumproducten : lpg, benzine, kerosine, lamppetroleum, gas- en dieselolie, zware stookolie, propaan en butaan;
81° primaire energiebesparing : relatieve besparing ten opzichte van het normale verloop van het primaire energieverbruik als geen REG-actieplan wordt uitgevoerd;
81° /1° prioritaire doelgroep van de energieleningen : de groep van :
a) beschermde afnemers;
b) de natuurlijke personen die aan de voorwaarden voldoen om een verwarmingstoelage te ontvangen, die wordt toegekend door de openbare centra voor maatschappelijk welzijn vermeld in titel 10, hoofdstuk 3 van de programmawet van 22 december 2008;
c) personen waarvan het aan de personenbelasting onderworpen inkomen van het derde jaar dat aan de aanvraagdatum voorafgaat, in voorkomend geval verhoogd met het inkomen van de persoon met wie hij wettelijk of feitelijk samenwoont, en verminderd met 1.300 euro per persoon ten laste, niet meer bedraagt dan 25.000 euro. Dit bedrag wordt jaarlijks met ingang van 1 januari 2018 aangepast aan de ontwikkeling van de gezondheidsindex. De basisindex is die van de maand oktober 2006. De nieuwe index is die van de maand oktober van het jaar dat voorafgaat aan het jaar waarin de index aangepast wordt. Alle bedragen worden afgerond naar het hogere tiental;
81° /1/0 prioritaire doelgroep van de verbouwlening: de doelgroep van particulieren die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021 en die de woning, waarvoor ze de verbouwlening aanvragen en waarvan ze eigenaar zijn, uiterlijk na de werken waarvoor de renteloze lening wordt aangevraagd en in elk geval binnen 36 maanden nadat de renteloze lening is toegekend zelf bewonen als hoofdverblijfplaats;
81° /1/1 privaat huishouden: een persoon die gewoonlijk alleen leeft, of twee of meer personen die, al dan niet door familiebanden verbonden, gewoonlijk dezelfde woning betrekken en er samen leven, uitgezonderd de personen die in een collectief huishouden verblijven zoals kloostergemeenschappen, rusthuizen, weeshuizen, studenten- of arbeidershuizen;
81/2° proceswarmte: de warmte of de koude die voor een bepaald proces wordt opgewekt, behalve voor de opwekking van elektriciteit;
81/2/1° productiebos: bosgebied dat primair bestemd is voor de productie van hout, vezels, bio-energie of andere bosproducten dan hout;
81/3 productiecoördinator: de instantie die het overzicht bewaart op de hoeveelheid energie die recht geeft op de toekenning van garanties van oorsprong en die de consistentie en kwaliteit bewaakt van de activiteiten van de productieregistratoren;
81/4 productieregistrator: de instantie die de aanvraag tot toekenning van garanties van oorsprong behandelt en de hoeveelheid elektriciteit, gas, warmte of koude die in de installatie wordt geproduceerd, registreert en controleert;
81/5° projectdossier: bevat alle stavingsstukken die gebruikt worden voor de invoer en opmaak van een energieprestatiecertificaat, inclusief foto's en schetsen van vaststellingen ter plaatse;
82° promotor : een niet-commerciële instelling die een projectvoorstel indient, die het project coördineert en die de eindverantwoordelijkheid draagt van het project;
83° publiek gebouw : gebouw dat vaak door het publiek wordt bezocht omdat er een publieke organisatie in is gevestigd;
84° ...;
84/1° Publiek toegankelijk oplaadpunt voor een elektrisch voertuig: een oplaadpunt voor een elektrisch voertuig dat op niet-discriminerende basis gedurende elke dag van de week en vierentwintig uur per dag toegang verleent aan gebruikers in de hele Europese Unie. Publiek toegankelijke oplaadpunten kunnen oplaadpunten zijn in particulier bezit; of voorzieningen die voor het publiek toegankelijk zijn via registratiekaarten of tegen betaling; of oplaadpunten van autodeelconcepten, waartoe derden toegang krijgen via een abonnement; of oplaadpunten op openbare parkeerterreinen. De toegang op niet-discriminerende basis kan verschillende vormen van authenticatie, gebruik en betaling inhouden. Alle publiek toegankelijke oplaadpunten moeten gebruikers van elektrische voertuigen ook een ad-hoc oplaadmogelijkheid bieden zonder dat een contract moet worden gesloten met de betrokken elektriciteitsleverancier of exploitant;
84° /2 raamovereenkomst: een raamovereenkomst, zoals deze in titel VII, Hoofdstuk XV van dit besluit wordt vermeld, in toepassing waarvan een hypothecair krediet wordt toegekend;
85° referentie-installatie : installatie voor elektriciteitsproductie of voor warmteproductie, die gebruikmaakt van de best beschikbare technologie die algemeen toepasbaar is;
```

### flemish-energy-decree-2010 p-f50004e7d9f57bc9a33c9785 (cited by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
86° relatieve primaire energiebesparing : verhouding tussen enerzijds de warmtekrachtbesparing, en anderzijds het energieverbruik van de referentie-installatie of de best beschikbare aandrijftechnologie om dezelfde hoeveelheid elektriciteit, mechanische energie of nuttige warmte op te wekken;
86° /1 renovatiekrediet: een hypothecair krediet dat, of een schijf bij een hoofdkrediet die samen en gelijktijdig met een hoofdkrediet, i) wordt toegestaan met aflossing van het kapitaal als vermeld in artikel I.9, 61°, van het Wetboek van economisch recht middels periodieke terugbetalingen en ii) uitsluitend betrekking heeft op de financiering van de grondige energetische renovatie of de sloop-en-heropbouw van niet-energiezuinige woningen of appartementen;
86°/2 repowering: het vernieuwen van hernieuwbare energie producerende elektriciteitscentrales, met inbegrip van de volledige of gedeeltelijke vervanging van installaties of exploitatiesystemen en apparatuur, teneinde de capaciteit te vervangen of de efficiëntie of capaciteit van de installatie te verhogen;
87° residentieel gebouw : elk gebouw dat bestemd is voor individuele of collectieve bewoning;
87° /1 residu: een stof die niet het rechtstreekse doel van een productieproces zijnde eindproduct is en geen hoofddoel van het productieproces vormt en het proces is niet opzettelijk gewijzigd voor het produceren ervan;
87° /2 residuele mix: de totale jaarlijkse energiemix van de elektriciteitsleveringen in het Vlaamse Gewest, met uitzondering van het aandeel dat gestaafd is met de inlevering van garanties van oorsprong;
88° restafval : de fractie van huishoudelijke afvalstoffen en met huishoudelijke afvalstoffen vergelijkbare bedrijfsafvalstoffen die bij de producent niet-selectief is ingezameld en waarop, met uitzondering van het vervoeren, de opslag en/of de overslag, geen enkele be- of verwerking is uitgevoerd;
88/1° rondhout: onbewerkt hout van de stam van een boom; niet van de takken, stronk of wortel;
88/2° rotatieperiode: in geval van vlaktegewijze kap, de periode tussen aanleg en eindkap. In geval van een uitkapbos, de periode tussen twee oogsten. Deze laatste wordt ook kapcyclus genoemd;
89° R-waarde : warmteweerstand van een constructieonderdeel;
90° sanering: werkzaamheden die voorafgaan aan de plaatsing van de digitale meter, die niet het gevolg zijn van esthetische keuzes of andere wensen van de netgebruiker, en die noodzakelijk zijn voor:
a) een veilige plaatsing van de digitale meter, zoals asbestsverwijdering;
b) een goede werking van de digitale meter, zoals de aanpassing van kabels;
91° schoolgebouw : gebouw dat bestemd is voor een onderwijsfunctie;
92° schrijfrecht : recht op toegang tot de centrale databank, vermeld in artikel 6.1.14 en 6.2.11, om gegevens over bepaalde groenestroomcertificaten of warmtekrachtcertificaten te consulteren en die gegevens aan te passen;
92/1° semi natuurlijk bos: bos waarbij de natuurlijke processen een belangrijke invloed hebben op de ontwikkeling;
93° sensibilisering en algemene informatieverspreiding : actie die gericht is op de verspreiding van informatie over rationeel energiegebruik en de promotie ervan, door middel van onder meer brochures, publicaties en uitzendingen in de geschreven en audiovisuele pers, deelname aan beurzen en andere evenementen;
94° site : voor de toepassing van titel VI, hoofdstuk I tot en met II/1, de locatie van een kwalitatieve warmtekrachtinstallatie of een verzameling kwalitatieve warmtekrachtinstallaties voor de productie van mechanische energie of elektriciteit, dan wel een installatie of verzameling installaties voor de productie van elektriciteit op basis van dezelfde hernieuwbare energiebron en dezelfde productiemethode, waarbij de geproduceerde elektriciteit ter plaatse verbruikt of geleverd wordt aan het distributienet, het plaatselijk vervoernet van elektriciteit of het transmissienet of aan directe lijnen via één aansluitingspunt en waarvoor de overeenstemmende warmtekrachtcertificaten of groenestroomcertificaten toekomen aan één certificaatgerechtigde;
95° sociale maximumprijs voor aardgas : de aardgasprijs, vermeld in artikel 15/10, § 2 en § 3, 4° en 5°, van de wet van 12 april 1965 betreffende het vervoer van gasachtige producten en andere door middel van leidingen;
96° sociale maximumprijs voor elektriciteit : de elektriciteitsprijs, vermeld in artikel 20, § 2 en § 3, 4°, van de wet van 29 april 1999 betreffende de organisatie van de elektriciteitsmarkt;
```

### flemish-energy-decree-2010 p-2ef28a7bf54b006eec38006f (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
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
100/2° uitkapbos: ongelijkjarig en meestal meersoortig bos waaruit periodiek bomen worden geoogst terwijl het bos tot in lengte van jaren in stand blijft. Hier vindt dus geen vlaktegewijze eindkap plaats;
```

### flemish-energy-decree-2009 p-1127c4881fdb0f307cc248d5 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
d) de gemeentelijke overheden, inclusief de openbare centra voor maatschappelijk welzijn, de autonome gemeentebedrijven, de extern verzelfstandigde agentschappen, en verenigingen en vennootschappen voor maatschappelijk welzijn;
e) de intergemeentelijke samenwerkingsverbanden;
f) de politiezones;
g) de hulpverleningszones;
h) de overheidsbedrijven;
i) de onderwijsinstellingen;
j) de welzijnsvoorzieningen;
k) de gezondheidsvoorzieningen;
l) de polders en wateringen;
m) rechtspersonen opgericht op grond van een samenwerkingsakkoord dat
werd gesloten tussen:
1) de federale overheid en een of meer gewesten of gemeenschappen;
2) meerdere gewesten of gemeenschappen onderling;
105° rationeel energiebeheer : het geheel van handelingen die ondernomen worden om het energiegebruik te meten, te analyseren, te verminderen en te volgen met het oog op het verkrijgen van een rationeel energiegebruik, met inbegrip van het volgen van vormingsactiviteiten rond rationeel energiegebruik en het ondernemen van haalbaarheidsstudies voor de installatie van een energiezuinig product, systeem of een energiezuinige techniek;
106° rationeel energiegebruik : het zo efficiënt mogelijke gebruik van energie;
107° reconciliatie : onderlinge verrekening tussen marktpartijen op basis van het verschil tussen gealloceerde en werkelijk gemeten energiehoeveelheden;
108° ...
109° referentieproject : project voor het installeren en monitoren bij een eerste gebruiker, die niet de ontwikkelaar, fabrikant of distributeur is, van voor het Vlaamse Gewest nieuwe energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën of van voor het Vlaamse Gewest nieuwe toepassingen van energiezuinige producten, technieken, systemen of hernieuwbare energietechnologieën door de ontwikkelaar, fabrikant of distributeur ervan;
110° REG-actieplan : actieplan voor de bevordering van het rationeel energiegebruik, waarbij de acties minstens bestaan uit het geven van een financiële stimulans aan de afnemers voor het uitvoeren van maatregelen en uit het verlenen van informatie, waardoor de aandacht op de actie wordt gevestigd en de doelgroep de nodige informatie krijgt over de besparingsmogelijkheden ervan;
110° /1 relationele gegevens: gegevens die betrekking hebben op de verhouding tussen de netgebruiker en een marktpartij of tussen marktpartijen onderling;
```

### flemish-energy-decree-2009 p-2e2b6ba21ddeef2df7a124d2 (cited by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
111° rendabele investeringen : investeringen met een interne rentevoet na belastingen die hoger is dan een minimum, dat vastgelegd is door de Vlaamse Regering;
111°/0 residentieel gebouw: elk gebouw dat bestemd is voor individuele of collectieve bewoning;
111° /1 residentiële afnemer: elke natuurlijke persoon aangesloten op een elektriciteitsdistributienet op laagspanning, die elektriciteit afneemt om te voorzien in zijn behoeften of die van de personen die samen met hem in de woning in kwestie gedomicilieerd zijn, behoudens in het geval dat het leveringscontract voor de levering van elektriciteit op het afnamepunt in kwestie werd gesloten door een onderneming, zoals bedoeld in artikel I.4, 1°, van het Wetboek van Economisch Recht;
112° richtlijn 2010/31/EU: richtlijn 2010/31/EU van het Europees Parlement en de Raad van 19 mei 2010 betreffende de energieprestatie van gebouwen, zoals gewijzigd door richtlijn (EU) 2018/844 van het Europees Parlement en de Raad van 30 mei 2018;
113° richtlijn 2009/28/EG: de richtlijn 2009/28/EG van het Europees Parlement en de Raad van 23 april 2009 ter bevordering van het gebruik van energie uit hernieuwbare bronnen en houdende wijziging en intrekking van richtlijn 2001/77/EG en richtlijn 2003/30/EG;
113°/0 sector die een aanzienlijk risico loopt op delokalisatie: een sector met risico op sectoraal niveau dat activiteiten worden verplaatst naar locaties buiten de Europese Unie, en waarvoor de vermenigvuldiging van hun handelsintensiteit en hun elektriciteitsintensiteit op Unie- niveau ten minste 2% bedraagt en waarvan de handelsintensiteit en de elektriciteitsintensiteit op Unieniveau voor elke indicator ten minste 5% bedraagt;
113°/0/1 sector die risico loopt op delokalisatie: een sector met risico op sectoraal niveau dat activiteiten worden verplaatst naar locaties buiten de Europese Unie, en waarvoor de vermenigvuldiging van hun handelsintensiteit en hun elektriciteitsintensiteit op Unieniveau ten minste 0,6% bedraagt en waarvan de handelsintensiteit en de elektriciteitsintensiteit op Unieniveau respectievelijk ten minste 4% en 5% bedragen;
113°/1 ...
113°/1 SPF: de seizoensprestatiefactor van een warmtepomp;
113/1/1° stadsverwarming of -koeling: de distributie van thermische energie in de vorm van stoom, warm water of gekoelde vloeistoffen vanuit een centrale of decentrale productie-installatie via een netwerk dat verbonden is met meerdere gebouwen of locaties, voor het verwarmen of koelen van ruimten of processen;
113° /2 startdatum : voor wat betreft projecten die niet over een omgevingsvergunning dienen te beschikken, de datum van indienstneming van de installatie;
voor wat betreft projecten die over een omgevingsvergunning dienen te beschikken : de datum waarop een aanvraag voor de toekenning van certificaten voor het project is ingediend, of de datum waarop het project beschikt over de vereiste omgevingsvergunning, indien deze laatste datum een latere datum is. Deze startdatum blijft voor warmte-krachtinstallaties met een elektrisch vermogen groter dan 25 MW gedurende 48 maanden en voor andere installaties gedurende 36 maanden na de aanvraag.
Een project kan maar een nieuwe startdatum krijgen voor zover aan de volgende voorwaarden is voldaan :
a) de installatie is nog niet in gebruik genomen gedurende de geldigheidsduur van de startdatum en op voorwaarde dat de nieuwe aanvraag gebeurt in hetzelfde kalenderjaar als het jaar van de indienstname;
b) zij beschikt nog steeds over een omgevingsvergunning;
c) er zijn minstens 36 maanden verstreken sinds de vorige aanvraag voor de toekenning van certificaten werd ingediend;
114° startverklaring : een schriftelijke verklaring met de startdatum van de werkzaamheden en het overzicht van de prestaties inzake EPB-eisen die voor het gebouw worden nagestreefd;
114° /1 stookolieketel: het geheel van ketellichaam en brander dat de verbrandingswarmte uit de verbranding van stookolie op het water moet overbrengen, ter voorziening van ruimteverwarming of sanitair warm water;
114° /2 storing : elke overschrijding van de norm NBN EN 50160 in de elektriciteitstoevoer of elke afwijking van de toegelaten drukniveaus van het aardgasdistributienet;
114° /2/1 stroomafnameovereenkomst: een overeenkomst waarbij een natuurlijke persoon of rechtspersoon zich ertoe verbindt om elektriciteit of hernieuwbare energie rechtstreeks van een energieproducent af te nemen;
```

### flemish-energy-decree-2009 p-e727db38b7da261843411900 (context by lk-298b8d82-362f-45a8-a34f-593e7ed50005)

```text
114°/2/2 stroomverbruik van de geïnstalleerde informatietechnologie: de som van het nominale stroomverbruik, in kilowatt, van het netwerk of de netwerken, servers en opslagapparatuur die in de computerruimte van het datacentrum zijn geïnstalleerd;
114° /3 submeter: meter die stroomafwaarts van de hoofdmeter opgesteld is en energiestromen in een beperkt deel van een energienetwerk kan meten en registreren;
115° subsidieovereenkomst : een overeenkomst waarin de rechten en de verplichtingen van de Vlaamse Regering en van de begunstigde van de subsidie worden geregeld;
115°/0 systeemefficiëntie: de selectie van energie-efficiënte oplossingen waarbij deze ook een kosteneffectief decarbonisatietraject, extra flexibiliteit en een efficiënt gebruik van hulpbronnen mogelijk maken;
115/1° systeemeisen : eisen in verband met de totale energieprestatie, het adequaat installeren, dimensioneren, afstellen en controleren van de technische bouwsystemen die in nieuwe gebouwen worden geïnstalleerd of in bestaande gebouwen nieuw worden geïnstalleerd, vervangen of verbeterd;
115° /1/1 systeem voor gebouwautomatisering en -controle: een systeem dat alle producten, software en technische diensten omvat die het energie-efficiënt, zuinig en veilig functioneren van technische bouwsystemen kunnen ondersteunen door middel van automatische controles en het vergemakkelijken van het handmatig beheer van die technische bouwsystemen;
115° /1/2 tariefdrager: objectieve, meetbare eenheid waarop een distributienettarief berekend wordt;
115° /2 technisch bouwsysteem: de technische uitrusting voor ruimteverwarming, bereiding van sanitair warm water, koeling, ventilatie, verlichting, gebouwautomatisering en -controle, energieopwekking inclusief elektriciteitsopwekking ter plaatse, of een combinatie daarvan, met inbegrip van systemen die gebruikmaken van energie uit hernieuwbare bronnen;
115° /3 technische gegevens: gegevens die de aansluiting of de technische toestand en specificaties van de meter voor elektriciteit of de meter voor aardgas omschrijven;
116° technische reglementen : het technisch reglement distributie elektriciteit, het technisch reglement distributie gas en het technisch reglement plaatselijk vervoer van elektriciteit;
117° technisch reglement distributie elektriciteit : de technische en operationele regels die verbonden zijn aan het beheer van het elektriciteitsdistributienet, inclusief de regels inzake aansluiting, meting en toegang, vermeld in artikel 4.2.1;
118° technisch reglement distributie gas : de technische en operationele regels die verbonden zijn aan het beheer van het aardgasdistributienet, inclusief de regels inzake aansluiting, meting en toegang, vermeld in artikel 4.2.1;
119° technisch reglement plaatselijk vervoer van elektriciteit : de technische en operationele regels die verbonden zijn aan het beheer van het plaatselijk vervoernet van elektriciteit, inclusief de regels inzake aansluiting, meting en toegang, vermeld in artikel 4.2.1;
119° /1 technisch reglement - warmte- of koudenetten: de technische en operationele regels die verbonden zijn aan het beheer van een warmte- of koudenet, inclusief de regels voor aansluiting, meting en toegang;
119° /2 thermische energie: energie in de vorm van warmte of koude;
120° titularis van een toegangspunt : natuurlijke persoon of rechtspersoon die in het toegangsregister bekend staat als afnemer of producent op het toegangspunt in kwestie;
120°/1 toegang tot het net : de mogelijkheid tot injectie of afname van actieve energie op één of meer toegangspunten, met inbegrip van het gebruik van het net en de aansluitingsinstallaties die door de beheerder van het betrokken net worden beheerd, en van diens ondersteunende diensten;
120° /2 toegang tot het warmte- of koudenet: de mogelijkheid tot injectie of afname van thermische energie op een of meer toegangspunten voor thermische energie, met inbegrip van het gebruik van het warmte- of koudenet en de aansluitingsinstallaties die door de beheerder van het warmte- of koudenet in kwestie worden beheerd, en van zijn ondersteunende diensten;
121° toegangshouder : natuurlijke persoon of rechtspersoon die een contract heeft gesloten met een netbeheerder, transmissienetbeheerder of beheerder van het vervoersnet met betrekking tot de toegang tot diens net op een bepaald toegangspunt;
121° /1 toegangshouder voor thermische energie: natuurlijke persoon of rechtspersoon die een contract heeft gesloten met een warmte- of koudenetbeheerder voor de toegang tot zijn warmte- of koudenet op een bepaald toegangspunt voor thermische energie;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-7adb0045d6fd0fea99bb4fd1 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
8) een verklaring dat de geïnstalleerde warmtepompboiler of warmtepompboilers beschikken over een regeling om de warm watertemperatuur te verhogen bij een extern signaal om zo aan thermische opslag te doen.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ace72fba864192dc52b19ca2 (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
Art. 4. De ventilatievoorzieningen, vermeld in artikel 6.4.1/1/4, § 2, vierde lid van het Energiebesluit van 19 november 2010, moeten voldoen aan de minimale ventilatievoorzieningen bepaald in deel IX.2 van bijlage 18/4 bij het ministerieel besluit van 28 december 2018 houdende algemene bepalingen inzake de energieprestatieregelgeving, energieprestatiecertificaten en de certificering van aannemers en installateurs en zoals blijkt uit het energieprestatiecertificaat residentiële gebouwen.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-d69db01ba6b96239a6a25c2f (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
Art. 5. Het Vlaams Energie en Klimaatagentschap kan richtlijnen bepalen betreffende de interpretatie van de in dit besluit vervatte technische vereisten waaraan de werkzaamheden, producten en installaties, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010, of de uitvoerders respectievelijk plaatsers van deze werkzaamheden, producten en installaties moeten voldoen om in aanmerking te komen voor de premies.
HOOFDSTUK 2. - Slotbepalingen
```

### flemish-energy-decree-2010 p-4392e24cce9dc9abb9732827 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§1. De elektriciteitsdistributienetbeheerder geeft vanaf 2021 aan aanvragers een premie voor de grondige energiebesparende werkzaamheden aan een woning, collectief woongebouw of wooneenheid. De voormelde aanvragers zijn voor de voormelde woning, het voormelde collectieve woongebouw of de voormelde wooneenheid uitgesloten van de premie, vermeld in artikel 6.4.1/1/3.
Aanvragers kunnen de premie, vermeld in het eerste lid, verkrijgen als al de volgende voorwaarden zijn vervuld:
1° de aanvrager beschikt over een energieprestatiecertificaat dat niet ouder is dan 2019 en dat dateert van ten laatste 31 december 2025, waaruit blijkt dat de woning of het collectieve woongebouw energielabel E of F had, of de wooneenheid een energielabel D, E of F had;
2° er is nog geen voucher, vermeld in artikel 6.4.1/1/3, geactiveerd;
3° de aanvrager is houder van een zakelijk recht verbonden aan de voormelde woning, het voormelde collectief woongebouw of de voormelde wooneenheid.
Binnen vijf jaar na de datum van het energieprestatiecertificaat, vermeld in het tweede lid, 1°, beschikt de aanvrager ook over een nieuw geldig energieprestatiecertificaat, opgemaakt vanaf 2 januari 2024. Voor energieprestatiecertificaten als vermeld in het tweede lid, 1°, die zijn opgemaakt in 2019 of 2020, begint de voormelde termijn te lopen vanaf 1 januari 2021.
Uit het nieuwe energieprestatiecertificaat, vermeld in het derde lid, blijkt minstens de volgende energetische verbetering:
1° voor een wooneenheid een energieprestatiecertificaat met minstens label B;
2° voor een woning of collectief woongebouw een energieprestatiecertificaat met minstens label C.
De aanvraag van de uitbetaling van de premie, vermeld in het eerste lid, wordt ingediend bij de elektriciteitsdistributiebeheerder uiterlijk binnen twaalf maanden nadat de termijn van vijf jaar, vermeld in het derde lid, is verstreken.
Voor elke woning, elk collectief woongebouw of elke wooneenheid kan maar één aanvraag als vermeld in het vijfde lid, worden ingediend en de voormelde aanvraag blijft verbonden aan de woning, het collectieve woongebouw of de wooneenheid.
Als een aanvrager als vermeld in het eerste lid, achtereenvolgens verschillende geldige energieprestatiecertificaten met opeenvolgende labelverbeteringen voorlegt gedurende de periode, vermeld in het vierde lid, wordt na de uitbetaling van een eerdere premie als bijkomende premie alleen het verschil tussen de premie voor het label waarvoor al een premie is uitbetaald, en de premie die gekoppeld is aan het nieuw bereikte label, vermeld in het vijfde lid, uitbetaald, waarbij dat laatste label altijd beter moet zijn dan het vorige bereikte label.
De minister kan nadere regels bepalen voor de manier waarop de premie kan worden aangevraagd en de bewijsstukken die worden vereist.
```

### flemish-energy-decree-2010 p-557acfb0c41390f261f225fb (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§2. Voor uitbetalingen van premies als vermeld in paragraaf 1, die worden aangevraagd vanaf 1 januari 2025, worden de volgende bedragen toegekend aan de aanvrager:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 4000 euro 5000 euro
B 3000 euro 3750 euro
C 2000 euro 2500 euro
wooneenheid A 3000 euro 3750 euro
B 2000 euro 2500 euro
In afwijking van het eerste lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 2°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 5000 euro 6000 euro
B 3750 euro 4500 euro
C 2500 euro 3000 euro
wooneenheid A 3750 euro 4500 euro
B 2500 euro 3000 euro
In afwijking van het eerste en tweede lid worden aan bewoners als vermeld in artikel 5.186, eerste lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, die voldoen aan de inkomensgrenzen, vermeld in artikel 5.187, tweede lid, 3°, van het Besluit Vlaamse Codex Wonen van 2021, met toepassing van artikel 5.187, eerste lid, van het Besluit Vlaamse Codex Wonen van 2021, en aan de verhuurders, vermeld in artikel 5.186, eerste lid, 8°, van het Besluit Vlaamse Codex Wonen van 2021, de volgende bedragen toegekend voor uitbetalingen die worden aangevraagd vanaf 1 januari 2025:
EPC-label na renovatie zonder ventilatievoorzieningen met ventilatievoorzieningen
woning of collectief woongebouw A 6000 euro 7000 euro
B 4500 euro 5250 euro
C 3000 euro 3500 euro
wooneenheid A 4500 euro 5250 euro
```

### flemish-energy-decree-2010 p-dd3bb0c56b72dfd753577538 (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
B 3000 euro 3500 euro
In afwijking van het eerste, tweede en derde lid, zijn voor ingrijpende energetische renovaties steeds de premiebedragen zoals opgenomen in de kolom ‘zonder ventilatievoorzieningen’ van toepassing.
Als de voormelde aanvrager een nieuwe houder van het zakelijk recht is, wordt altijd rekening gehouden met de inkomensgroep van de nieuwe eigenaar om de bijkomende premie te berekenen. In het voormelde geval is de bijkomende premie dan het verschil tussen de premie, die wordt gegeven voor het vorige bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht, en de premie die gekoppeld is aan het nieuw bereikte label met de inkomenscategorie van de nieuwe houder van het zakelijk recht.
De minister kan nadere regels bepalen en technische vereisten vastleggen waaraan de ventilatievoorzieningen, vermeld in het eerste lid, of de uitvoerders van de werkzaamheden, respectievelijk de installateurs van de voormelde de ventilatievoorzieningen moeten voldoen om in aanmerking te komen voor de bedragen, vermeld in deze paragraaf.
```

### flemish-energy-decree-2010 p-5f0b638e9bafb0b6ca4932b1 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§3. In afwijking van paragraaf 1 komen aanvragers die voor 1 januari 2021 al minstens één investering als vermeld in artikel 6.4.1/1/3, met eindfacturen tot en met 31 december 2020 hebben gedaan en daarvoor een premie hebben aangevraagd, niet in aanmerking voor de premie, vermeld in paragraaf 1, tenzij de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, is verstreken, dan dateert het energieprestatiecertificaat, vermeld in paragraaf 1, derde lid, echter van na het verstrijken van de termijn, vermeld in artikel 6.4.1/1/3, eerste lid.
Als de termijn, vermeld in artikel 6.4.1/1/3, eerste lid, niet is verstreken, blijft de woning, het collectieve woongebouw of de wooneenheid onderworpen aan de premievoorwaarden, vermeld in artikel 6.4.1/1/3.
In afwijking van het eerste tot en met het derde lid komen aanvragers die vanaf 1 januari 2021 de nieuwe houder van het zakelijk recht van de woning, het collectieve woongebouw of de wooneenheid zijn geworden, in aanmerking voor de premie, vermeld in dit artikel. In hoofde van de nieuwe houder van het zakelijk recht wordt het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, beëindigd. Het recht op een geactiveerde voucher, vermeld in artikel 6.4.1/1/3, van de nieuwe houder van het zakelijk recht wordt beëindigd op de datum van de eigendomsoverdracht.
```

### flemish-energy-decree-2010 p-2f36d55dfde4a6ae2872574a (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§4. Vanaf 1 januari 2021 kunnen geen nieuwe vouchers als vermeld in artikel 6.4.1/1/3, worden geactiveerd.
In afwijking van het eerste lid en van paragraaf 1 kunnen de aanvragers, vermeld in paragraaf 1, eerste lid, kiezen tussen de premie, vermeld in paragraaf 1, of de premie, vermeld in artikel 6.4.1/1/3, als al de volgende voorwaarden zijn vervuld:
1° de voucher, vermeld in artikel 6.4.1/1/3 is voor 1 januari 2021 nog niet geactiveerd;
2° de eerste eindfactuur voor de gedane investeringen heeft een datum vanaf 1 januari 2021 tot en met 31 december 2021;
3° de aanvragers- kunnen voor de eindfactuur, vermeld in punt 2°, een ondertekende bestelbon of ondertekende offerte voorleggen die dateert van vóór 1 januari 2021;
4° de aanvraag van de premie voor de investeringen die op de eindfactuur, vermeld in punt 2°, vermeld zijn, wordt ingediend voor 1 juli 2022.
De keuze van de aanvragers, vermeld in het paragraaf 1, eerste lid, is voor die woning, dat collectieve woongebouw of die wooneenheid onherroepelijk. Als de aanvrager kiest voor de premies, vermeld in artikel 6.4.1/1/3, blijft die woning, dat collectieve woongebouw of die wooneenheid onderworpen aan de daarbij van toepassing zijnde premievoorwaarden.
De minister kan nadere regels bepalen voor de wijze waarop aanvragers de elektriciteitsdistributienetbeheerder op de hoogte kunnen brengen van hun keuze en voor de bewijsdocumenten die vereist zijn.
```

### flemish-energy-decree-2010 p-dd23119c211f2b63494b31fe (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§5. De premies waarop de aanvraagprocedure uit dit artikel, zoals van kracht op 1 januari 2025, van toepassing is, kunnen worden aangevraagd tot en met 30 juni 2026.
```

### flemish-energy-decree-2010 p-4577b1a19432b7e0c57f1fbb (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§1. Bij woongebouwen in gedwongen mede-eigendom waarvoor een vereniging van mede-eigenaars is opgericht komen de premies, vermeld in artikel 6.4.1/1/2, artikel 6.4.1/1/5 en artikel 6.4.1/1/6, toe aan:
1° de vereniging van mede-eigenaars, voor werkzaamheden aan gemeenschappelijke delen, waarbij de in artikel 6.4.1/1/2 vermelde maximumpremies per wooneenheid of niet-residentiële eenheid vermenigvuldigd worden met het aantal wooneenheden en niet-residentiële eenheden;
2° de individuele investeerder, voor werkzaamheden aan privatieve delen.
In afwijking van het eerste lid, 2°, kan de vereniging van mede-eigenaars in geval van een gezamenlijke investering, een gezamenlijke factuur en het schriftelijke akkoord van alle individuele investeerders, in hun naam en voor hun rekening, de premie-aanvraag indienen.
```

### mvp-technical-ministerial-decree-2026 p-513ce14a605cc44ec0284e2d (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
14) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
15) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
16) in voorkomend geval: het type beglazing dat werd vervangen;
17) een verklaring dat het glas niet werd geplaatst in een veranda;
18) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
19) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
20) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 5.189, §2, 1°, c), en 2°, e), van het Besluit Vlaamse Codex Wonen van 2021 juncto artikel 6.4.1/6/1, tweede lid van het Energiebesluit van 19 november 2010:
d) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
e) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) Indien op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders een aangifte van de asbestverwijderingswerken vereist is: het aangiftenummer van de aangifte van werken 30bis bij de Rijksdienst Sociale Zekerheid waarin de asbestverwijderingswerken correct zijn gemeld;
2) Indien er geen aangifte van werken op grond van artikel 30bis van de wet van 27 juni 1969 betreffende de maatschappelijke zekerheid der arbeiders vereist is: de datum van melding van de uitvoering van asbestverwijdering bij de FOD werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
3) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
4) de kostprijs van de asbestverwijdering;
5) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
6) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
7) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### mvp-technical-ministerial-decree-2026 p-5a4c2e1b8e259c7b110d8d88 (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
Het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 wordt opgeheven.
```

### mvp-technical-ministerial-decree-2026 p-785b981678b3fbf508619d1c (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
De bepalingen van het ministerieel besluit van 26 juni 2025 tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010 blijven van toepassing op de premie-aanvragen die zijn aangevraagd voor 1 maart 2026.
```

### mvp-technical-ministerial-decree-2026 p-2c44e5eada698716c7a4b1b3 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
Dit besluit treedt in werking op 1 maart 2026.
```

### flemish-energy-decree-2010 p-f3d9a55f22243775d9f06ad2 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
§2. Met behoud van de toepassing van paragraaf 1 behouden de kortingsbonnen, vermeld in artikel 6.4.1/4, die vóór 1 januari 2026 zijn aangevraagd of uitgegeven, hun geldigheid voor de duur en voor de huishoudtoestellen waarvoor ze zijn uitgegeven.
```

### flemish-energy-decree-2010 p-c7dbdbb58b2a29136d983994 (cited by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
Voor de labelpremies die zijn geactiveerd vóór 1 januari 2025, en waarop conform artikel 112 van het besluit van de Vlaamse Regering van 16 juni 2023 tot wijziging van het besluit van de Vlaamse Regering van 8 december 2006 betreffende het onderhoud en het nazicht van centrale stooktoestellen voor de verwarming van gebouwen of voor de aanmaak van warm verbruikswater, het besluit van de Vlaamse Regering van 12 december 2008 tot uitvoering van titel XVI van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid, het Energiebesluit van 19 november 2010 en het besluit van de Vlaamse Regering van 27 november 2015 tot uitvoering van het decreet van 25 april 2014 betreffende de omgevingsvergunning de aanvraagprocedure uit artikel 6.4.1/1/4, zoals van kracht vóór 1 januari 2025, van toepassing blijft, kan de geactiveerde labelpremie voor uitbetaling worden aangevraagd als de aanvraag tot uitbetaling wordt ingediend binnen de zes maanden nadat de termijn van vijf jaar na de datum van het energieprestatiecertificaat, vermeld in artikel 6.4.1/1/4, §1, vierde lid, van dit besluit, zoals van kracht op 31 december 2024, op basis waarvan de labelpremie is geactiveerd, is verstreken, en niet later dan 30 juni 2030.
```

### flemish-energy-decree-2010 p-886b53ddda773f4987b49279 (context by lk-411cbcdb-2ab4-4ace-9993-939465682534)

```text
Het VEKA heeft als missie de motor te zijn van het Vlaams energie- en klimaatbeleid.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-e0cbd2f9ada39bae404b3a39 (cited by lk-45dadece-c42c-4810-a4fe-ee13c329d676)

```text
e) beglazing geplaatst in veranda's komt niet in aanmerking;
f) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) het merk en het type van de geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter geplaatste beglazing, transparante kunststofplaten (polycarbonaat) of lichtkoepels;
5) de Ug-waarde van het geplaatste glas, dan wel de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel;
6) in voorkomend geval: het type beglazing dat werd vervangen;
7) een verklaring dat het glas niet werd geplaatst in een veranda;
8) een verklaring dat de Ug-waarde van het geplaatste glas berekend werd volgens NBN EN 673 in overeenstemming met de CE-markering dan wel een verklaring dat de U-waarde van de nieuwe transparante kunststofplaat (polycarbonaat) en van de nieuwe lichtkoepel, bepaald werd respectievelijk volgens de normen NBN EN 16153 en NBN EN 1873, telkens in overeenstemming met de CE-markering;
9) een verklaring dat de ingediende facturen enkel betrekking hebben op het plaatsen van beglazing in direct of indirect verwarmde ruimtes;
10) een gedateerde foto van het geplaatste glas, waarbij ook het gebouw waarin het glas werd aangebracht duidelijk in beeld wordt gebracht;
7° wat betreft de asbestverwijdering, vermeld in artikel 6.4.1/1, § 1, vijfde en zesde lid en in artikel 6.4.1/5, derde en vierde lid van het Energiebesluit van 19 november 2010:
a) de persoon die het asbest verwijdert beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
b) de asbestverwijdering gebeurt volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' of de aannemer is lid van het `Asbestcharter voor dakaannemers';
c) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) voor werken uitgevoerd vanaf 1 oktober 2021: de datum van aangifte gevaarlijke werken 30bis bij de Sociale Zekerheid of de datum van melding van de uitvoering van de asbestverwijdering bij de FOD Werkgelegenheid, Arbeid en Sociaal Overleg, conform de bepalingen in de Codex over het welzijn op het werk;
2) de asbesthoudende dak- of onderdakoppervlakte in vierkante meter per type asbesthoudend materiaal (asbestcement onderdak, dakleien, golfplaten) dat werd verwijderd;
3) de kostprijs van de asbestverwijdering;
4) een verklaring dat het asbest werd verwijderd van het dak dan wel het onderdak;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-33fd99c215c92a09ee43d368 (context by lk-45dadece-c42c-4810-a4fe-ee13c329d676)

```text
5) een verklaring dat de persoon die de asbestverwijdering uitvoerde, beschikt over een geldig attest eenvoudige handelingen conform de bepalingen in de Codex over het welzijn op het werk op het moment van uitvoering van de werken;
6) een verklaring dat de uitvoerende werknemers of de zelfstandig aannemer het asbest verwijderde volgens de code van goede praktijk van OVAM `Veilig werken met asbestdaken en -gevels' ofwel de vermelding dat de aannemer lid is van het `Asbestcharter voor dakaannemers'.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-bacfb937ffb253147e8ab90c (context by lk-45dadece-c42c-4810-a4fe-ee13c329d676)

```text
Vlaamse overheid
26 JUNI 2025. - Ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010
Omgeving
Rechtsgronden
Dit besluit is gebaseerd op:
- het Energiedecreet van 8 mei 2009, artikel 7.5.1, het laatst gewijzigd bij het decreet van 19 april 2024, artikel 8.2.1, artikel 8.4.1, gewijzigd bij het decreet van 20 december 2013, artikel 8.7.1, gewijzigd bij het decreet van 4 juni 2021 en artikel 12.6.1, ingevoegd bij het decreet van 19 november 2021 en gewijzigd bij de decreten van 23 december 2022 en 19 april 2024;
- het Energiebesluit van 19 november 2010, artikel 6.4.1/1, § 1, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, artikel 6.4.1/1/1, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025, artikel 6.4.1/5, achtste lid, vervangen bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025 en artikel 6.4.1/5/1, zesde lid, ingevoegd bij het besluit van de Vlaamse Regering van 4 februari 2022 en gewijzigd bij het besluit van de Vlaamse Regering van 23 mei 2025;
- het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, artikel 3, tweede lid, 7°.
Vormvereisten
De volgende vormvereisten zijn vervuld:
- de Inspectie van Financiën heeft advies gegeven op 21 mei 2025;
- de Raad van State heeft advies 77.803/1 gegeven op 19 juni 2025 met toepassing van artikel 84, § 1, eerste lid, 2°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973.
DE VLAAMSE MINISTER VAN WONEN, ENERGIE EN KLIMAAT, TOERISME EN JEUGD BESLUIT:
HOOFDSTUK 1. - Nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, artikel 6.4.1/1/1, artikel 6.4.1/1/4, artikel 6.4.1/5 en artikel 6.4.1/5/1 van het Energiebesluit van 19 november 2010
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-caf03d8689a4368b86adcbd1 (cited by lk-45dadece-c42c-4810-a4fe-ee13c329d676)

```text
Artikel 1. In dit ministerieel besluit wordt verstaan onder:
1° beschermd volume: het beschermd volume zoals gedefinieerd in artikel 1.1.3, 14°, van het Energiedecreet van 8 mei 2009;
2° direct verwarmde ruimte: elke ruimte voorzien van een gebouwgebonden warmteafgiftetoestel;
3° indirect verwarmde ruimte: elke ruimte die zelf niet direct verwarmd wordt, maar die minstens één niet-permanente opening deelt met een direct verwarmde ruimte van dezelfde gebouweenheid. De openingen kunnen zich in horizontale, verticale en schuine scheidingsvlakken bevinden;
4° veranda: ruimte waarvan de dakbedekking voor minstens de helft transparant is en de toegevoegde wanden voor minstens de helft uit glas bestaan en die volledig kan afgesloten worden van de rest van de woning.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-30ed0be3a58bfa7ee522a6b0 (context by lk-45dadece-c42c-4810-a4fe-ee13c329d676, lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
Art. 2. De nadere regels en technische vereisten, vermeld in artikel 6.4.1/1, § 1, achtste lid en artikel 6.4.1/5 achtste lid, van het Energiebesluit van 19 november 2010, zijn de volgende:
1° wat betreft de nieuw geplaatste dak- of zoldervloerisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 1°, en in artikel 6.4.1/5, eerste lid, 1°, van het Energiebesluit van 19 november 2010:
a) de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag mag niet mee worden verrekend om aan de minimumeis te komen;
b) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
c) de premie wordt berekend op basis van de dak- of zoldervloeroppervlakte die met het nieuw aangekochte isolatiemateriaal werd geïsoleerd en kan nooit het aantal vierkante meter aangekocht isolatiemateriaal overschrijden;
d) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
e) de premie is geldig voor ofwel dakisolatie ofwel zoldervloerisolatie binnen hetzelfde beschermd volume, niet voor beide;
f) zoldervloerisolatie wordt alleen als dakisolatie beschouwd wanneer het de vloer van een onverwarmde zolder betreft;
g) als het de isolatie van een hellend dak betreft, moet ook een dampscherm aanwezig zijn langs de binnenzijde van het gebouw;
h) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal vierkante meter isolatiemateriaal;
5) de dikte van het geplaatste isolatiemateriaal;
6) de Rd-waarde van het geplaatste isolatiemateriaal;
7) de vermelding of de isolatie werd aangebracht in het dak dan wel op de zoldervloer;
8) een verklaring dat de Rd-waarde van een bestaande isolatielaag en van de afwerkingslaag niet is mee verrekend;
9) een verklaring dat de lambdawaarden die gebruikt werden voor de berekening van de Rd-waarde werden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
10) een verklaring dat de ingediende facturen enkel betrekking hebben op isolatie van direct of indirect verwarmde ruimtes;
```

### brussels-renovation-premiums-decree-2022 p-dec270cc35d161f21cc24e1c (context by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
Tekst
HOOFDSTUK 1. - Algemene bepalingen
```

### brussels-renovation-premiums-decree-2022 p-e7e05102350ef088b88c1ff9 (cited by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
Artikel 1. Voor de toepassing van dit besluit wordt verstaan onder:
1� Bevoegd bestuur: hetzij het bestuur dat bevoegd is voor Stadsvernieuwing, hetzij het bestuur dat bevoegd is voor Energie, afhankelijk van het type aanvrager en van het type premie zoals bepaald door de bevoegde Minister(s);
2� Sociaal verhuurkantoor (SVK): vereniging zoals bedoeld in de artikelen 120 en volgende van de Brusselse Huisvestingscode. Onder deze definitie vallen ook de Sociale verhuurkantoren voor studenten (SVKS);
3� Vereniging van mede-eigenaars: vereniging, bedoeld in artikel 3.86 van boek 3 van het burgerlijk wetboek, dit wil zeggen de rechtspersoonlijkheid die een geheel van gedwongen mede-eigenaars kan aannemen voor het beheer van het gebouw;
4� Attest van de aannemer: het attest opgemaakt door de aannemer zoals bepaald in 7�, waarvan een model door het bevoegd bestuur ter beschikking wordt gesteld, dat strekt tot de vervollediging van de informatie in de factuur zoals gedefinieerd in 9� en dat volgende inlichtingen bevat: de beschrijving van de technieken, van de methodes en van de gebruikte producten, evenals hun hoeveelheid en - per vertrek of per m2 - de details over de verschillende uitgevoerde werken;
5� Gedwongen mede-eigenaars: mede-eigenaars, bedoeld in artikel 3.78 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen die een kavel van een gebouw bezitten bestaande uit een privaat deel en een aandeel in het gemeenschappelijke deel van dit gebouw, geregeld door een basisakte en een reglement van mede-eigendom;
6� Toevallige en vrijwillige mede-eigenaars: de mede-eigenaars bedoeld door de ondertitels 1 en 2 van Titel 4 van boek 3 van het burgerlijk wetboek, dit wil zeggen alle personen een gebouw in onverdeelde eigendom bezitten;
7� Aannemer: de aannemer die, uiterlijk op het ogenblik van de uitvoering van de werken, ingeschreven is in het register van de Kuispuntbank voor Ondernemingen, btw-plichtig is, die met de aanvrager van de premie, die als bouwheer optreedt, een aannemingsovereenkomst sluit en gereglementeerde toegang tot het beroep heeft voor de werken die voor de premie in aanmerking komen;
8� Staat van de eigendom: de inlichtingen over de eigendomstitel van het goed bedoeld door de premieaanvraag, afgegeven conform artikel 144 van het wetboek der successierechten door de bevoegde bureaus van de Algemene Administratie van de Patrimoniumdocumentatie in wiens rechtsgebied het goed is gelegen of, indien de akte dateert van minder dan 6 maanden voor de indiening van de aanvraag, een attest van de notaris die deze akte heeft opgesteld;
9� Factuur: de gedetailleerde factuur op naam van de aanvrager of, indien de aanvraag werken betreft die een of meerdere gemeenschappelijke delen betreffen, op naam van de vereniging van mede-eigenaars, opgemaakt door een aannemer zoals beschreven in 7�, met vermelding van het adres van de werf en van:
- de datum van de factuur,
- het factuurnummer,
- de naam van de aannemer of de maatschappelijke naam van zijn bedrijf, evenals de vorm ervan,
- zijn btw- en ondernemingsnummer,
- zijn rekeningnummer,
- zijn adres,
- de nauwkeurige beschrijving (hoeveelheid en soort) van de benodigdheden, van de geleverde goederen of van de gepresteerde diensten,
- de eenheidsprijs exclusief btw in euro, evenals de eventuele kortingen voor contante betaling, reducties, prijsverminderingen, restituties en de transportkosten,
- het btw-tarief, toegepast op elke maatstaf van heffing,
- het verschuldigde btw-bedrag,
```

### brussels-renovation-premiums-decree-2022 p-7fdcfab887664b4c16f24c37 (context by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
- de totaalprijs,
- de datum van levering of prestatie;
10� Woning of voor huisvesting bestemd gebouw: het huis, het appartement het gebouw of het deel van een gebouw, gelegen in het Brussels Hoofdstedelijk Gewest, gebouwd minstens tien jaar voor het jaar van de indiening van de premieaanvraag, na werken en in hoofdorde bestemd als hoofdverblijfplaats van een of meerdere personen. In het kader van een goed dat gedwongen mede-eigenaars toebehoort, dient het gebouw voor 80 % als woning te zijn bestemd;
11� Gezin: het gezin zoals bepaald in artikel 2, � 1, 6�, van de Brusselse Huisvestingscode;
12� Minister: de minister die bevoegd is voor Stadsvernieuwing;
13� Personen ten laste: de personen ten laste in de zin van artikel 136 van het wetboek van inkomstenbelastingen 1992 gedurende het jaar bedoeld in 16�, derde lid, van dit artikel;
13� bis: Erkende gehandicapte persoon: de persoon erkend als gehandicapte overeenkomstig artikel 135, eerste lid, van het Wetboek van de Inkomstenbelastingen. Bovendien wordt de persoon die voor meer dan 66 % als gehandicapte door de Federale Overheidsdienst Sociale Zekerheid op basis van feiten opgetreden na de leeftijd van 65 jaar erkend is, als erkende gehandicapte persoon beschouwd;
14� Premie: het financi�le voordeel dat overeenkomt met een deel van de aankoopprijs van een voorziening of van een studie, of van de kostprijs van een investering of een prestatie van diensten, met als doel renovatie- of gevelverfraaiingswerken uit te voeren of werken ter bevordering van rationeel energieverbruik, van de energieprestatie en van de luchtkwaliteit van een of meerdere gebouwen, het gebruik van hernieuwbare energiebronnen, inclusief de bevordering van het respect voor het milieu bij de keuze van technieken en materialen;
15� Eigenaar: houder van een zakelijk eigendomsrecht op een woning;
16� Inkomen: de som van de globaal belastbare inkomens van het gezin.
Worden eveneens in aanmerking genomen: de inkomsten van de personen, bedoeld in artikel 4 van het wetboek van inkomstenbelastingen van 1992, die niet aan de personenbelasting zijn onderworpen.
De inkomsten die in aanmerking worden genomen, zijn die welke worden vermeld op het laatst beschikbare aanslagbiljet, per persoon die in het vorige lid wordt bedoeld, op het ogenblik van de indiening van de aanvraag, of, bij het ontbreken van een dergelijk aanslagbiljet of in geval van een aanslagbiljet waaruit de re�le inkomsten niet blijken, op een equivalent fiscaal attest;
17� Huisvestingsmaatschappij: hetzij de openbare vastgoedmaatschappij erkend door de Brusselse Gewestelijke Huisvestingsmaatschappij, hetzij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
18� Syndicus: verantwoordelijke voor het dagelijks beheer van de mede-eigendom, aangeduid conform artikel 3.89 van boek 3 van het burgerlijk wetboek;
19� Gevelverfraaiingswerken: de werken, opgenomen in de lijst die de Minister samenstelt op grond van artikel 6 van dit besluit, meer bepaald werken om het goed in zijn oorspronkelijke staat te herstellen, de renovatie of de opwaardering van het geheel van de gevels, met betrekking tot een woning of een gebouw dat voor huisvesting is bestemd, dat:
a) hetzij vanaf de openbare ruimte zichtbaar is;
b) hetzij maximum twaalf meter inspringt ten opzichte van de grens tussen het private terrein en de openbare weg;
c) en dat, in beide gevallen, mandelig is.
20� Renovatiewerken: de werken, opgenomen in de lijst die de minister samenstelt op grond van artikel 6 van dit besluit. Het betreft meer bepaald volgende werken:
- de werken betreffende de bouwfysische toestand van de woning of van het voor huisvesting bestemde gebouw en die bijdragen tot het voldoen aan de minimumvoorwaarden op het vlak van gezondheid en veiligheid, overeenkomstig het besluit van de Brusselse Hoofdstedelijke Regering van 4 september 2003 tot bepaling van de elementaire verplichtingen inzake veiligheid, gezondheid en uitrusting van de woningen;
```

### brussels-renovation-premiums-decree-2022 p-bcac36058082b3e2378292b0 (context by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
Art. 22. � 1. Onverminderd de bepalingen van het Strafwetboek of gerechtelijke vervolgingen met toepassing van het koninklijk besluit van 31 mei 1933 betreffende de verklaring af te leggen in verband met subsidies, vergoedingen en toelagen, is de begunstigde van de gestorte tegemoetkoming krachtens dit besluit verplicht de op basis van dit besluit ontvangen bedragen aan het Brussels Hoofdstedelijk Gewest terug te betalen:
1� in geval van onjuiste of bedrieglijke verklaring, afgelegd teneinde de bij dit besluit toegekende premie onterecht te verkrijgen;
2� in geval van niet-naleving van de verplichtingen ten laste van de aanvrager in overeenstemming met hoofdstuk VI van dit besluit;
3� in geval van niet-naleving van de toekenningsvoorwaarden van de premie.
� 2. Het bedrag van de aan het Gewest terug te betalen premie moet worden gestort aan het Fonds voor Stedenbouw en Grondbeheer, ingeschreven onder Titel III, afdeling 16 van de Middelenbegroting van het Brussels Hoofdstedelijk Gewest.
� 3. Bij het uitblijven van de terugbetaling binnen zestig dagen na de ingebrekestelling van de begunstigde, zijn medeschuldenaars of zijn rechthebbenden, wordt overgegaan tot de invordering via dwangmaatregelen, opgelegd, gevalideerd en uitvoerbaar gemaakt door de rekenplichtige van de ontvangsten, belast met fiscale zaken.
HOOFDSTUK VIII. - Overgangs- en slotbepalingen
```

### brussels-renovation-premiums-decree-2022 p-100cea3e098f58bbbd34c650 (cited by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
Art. 23. Dit besluit treedt in werking op 31 maart 2022.
Aanvragen met een datum van ontvangst van het desbetreffende aangetekende schrijven of een indieningsdatum v��r 1 januari 2022 blijven geregeld door de reglementering die op die datum van kracht was.
Dit besluit is van toepassing op de aanvragen, ingediend vanaf zijn inwerkingtreding en op de facturen gedateerd van 2022 of later.
```

### brussels-renovation-premiums-decree-2022 p-49d3b1b04519cce134fc817e (context by lk-66af3a45-2217-4cda-8790-87cf26131fa3)

```text
Art. 24. De Minister bevoegd voor Stadsvernieuwing wordt belast met de uitvoering van dit besluit.
```

### brussels-renovation-premiums-decree-2022 p-d513a628d35a72b06873c154 (context by lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8)

```text
Art. 11. De bedragen van het inkomstenplafond vermeld in artikel 10, � 1, die voor de berekening van de premie in aanmerking worden genomen, worden vermeerderd:
1� met 15.000 EUR, hetzij indien de aanvrager deel uitmaakt van een gezin dat meerdere meerderjarigen telt, hetzij indien het gezin bestaat uit een alleenstaande persoon met personen ten laste;
2� met 5.000 EUR indien de aanvrager en zijn/haar echtgenoot/ote of de persoon met wie hij/zij doorgaans samenwoont en gewoonlijk samen zijn/haar huishoudelijke kwesties regelt, beiden jonger zijn dan vijfendertig op de datum van de indiening van de aanvraag;
3� € 5 000 voor elke persoon ten laste.
De verhoging van de plafonds van de inkomenscategorie�n die in artikel 10, � 1, worden bedoeld, wordt beperkt tot 15.000 EUR.
HOOFDSTUK V. - Indiening van de aanvraag, samenstelling van het aanvraagdossier en behandeling van de aanvraag
Afdeling 1. - Indiening van de aanvraag
```

### brussels-renovation-premiums-decree-2022 p-b199b9e9b730f60da1ad9d9d (cited by lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8)

```text
Art. 12. � 1. Op straffe van niet-ontvankelijkheid dient de aanvraag te worden ingediend:
- door middel van het behoorlijk ingevulde formulier, dat op het gewestelijke onlineportaal beschikbaar is;
- vergezeld van een volledig dossier, conform artikel 13 van dit besluit;
- bij het bevoegde bestuur;
- binnen de twaalf maanden na de factuurdatum die de eindafrekening bevat van de in aanmerking komende werken die door de aannemer werden uitgevoerd.
� 2. Het formulier dat op het gewestelijke onlineportaal beschikbaar is, vraagt de gegevens die noodzakelijk zijn voor de behandeling van de aanvragen die op grond van dit besluit worden ingediend, met name:
- De gegevens over de aanvrager, de samenstelling van zijn gezin en zijn inkomen;
- Het adres van het betreffende goed;
- Gegevens met betrekking tot de woning of het voor huisvesting bestemde gebouw;
- De bewoning van het goed;
- Het bestaan van een lening bij het Woningfonds van het Brussels Hoofdstedelijk Gewest;
- De beschrijving van de uitgevoerde werken;
- De toelatingen van de (mede-)eigenaars zoals deze in het kader van artikel 13 worden gevraagd.
� 3. Het formulier stelt bovendien dat de aanvrager er door de indiening van zijn aanvraag mee instemt om in het kader van deze aanvraag op digitale wijze met het bevoegde bestuur te communiceren en dat deze uitwisselingen rechtsgevolgen hebben voor hem.
� 4. De persoonsgegevens die in dit kader worden verzameld, worden door het bestuur behandeld conform de Verordening (EU) 2016/679 van het Europees parlement en de Raad van 27 april 2016 betreffende de bescherming van de natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG, en conform de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens.
� 5. Het bevoegde bestuur is verantwoordelijk voor de behandeling van de persoonsgegevens die noodzakelijk zijn voor de uitvoering van de opdrachten waartoe het krachtens dit besluit is gehouden.
� 6. De persoonsgegevens worden door het bevoegde bestuur tien jaar bewaard.
Afdeling 2. - Samenstelling van het aanvraagdossier
```

### brussels-renovation-premiums-decree-2022 p-b615a1f53346bd45a10ce8a5 (context by lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8)

```text
Art. 13.De aanvraag is volledig, als bij het aanvraagformulier volgende documenten werden gevoegd:
1� in ieder geval:
a) wanneer de handelingen en werken waarop de premieaanvraag betrekking heeft, een voorafgaande stedenbouwkundige vergunning vereisen, de aanwijzing dat de werken vereisen dat vooraf een stedenbouwkundige wordt verkregen en het nummer van de verkregen stedenbouwkundige vergunning. Indien de plannen aangehecht aan de stedenbouwkundige vergunning niet in het bezit zijn van de uitreikende overheid dient de aanvrager deze te verstrekken.;
b) een toestemming voor het bestuur om de kadastrale gegevens te gebruiken, met naleving van de wet van 30 juli 2018 tot bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een uittreksel van de kadastrale legger dat niet ouder is dan ��n jaar en waarin de einddatum van de bouwwerken aan de woning of aan het voor huisvesting bestemde gebouw vermeldt wordt;
c) de factuur/uren met de eindafrekening van de in aanmerking komende werken die de aannemer heeft uitgevoerd en waarvoor een premieaanvraag werd ingediend.
d) het bewijs van betaling van deze factuur/uren;
e) het attest van de aannemer;
f) met betrekking tot de gevelverfraaiingswerken, relevante foto's die de uitgevoerde werken aan de straatgevel illustreren;
g) wanneer de aanvraag wordt ingediend door een persoon met een erkende handicap, een toestemming voor het bestuur om de gegevens te gebruiken van de Federale Overheidsdienst Sociale Zekerheid, de directie-generaal Personen met een handicap met betrekking tot het statuut van de handicap van de aanvrager, of, bij gebrek hieraan, een attest van erkenning of een attest dat recht biedt op een uitkering voor personen met een erkende handicap;
2� wanneer de aanvraag wordt ingediend door een eigenaar, een erfpachter of toevallige of vrijwillige mede-eigenaars:
a) een staat van eigendom zoals bepaald in artikel 1, 8�, of de erfpachtovereenkomst;
b) een toestemming voor het bestuur om de gegevens van het rijksregister te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegevens, of, bij gebrek hieraan, een attest van gezinssamenstelling, afgegeven door het gemeentebestuur van de verblijfsplaats minder dan drie maanden voor de indiening van de aanvraag;
c) een toestemming voor het bestuur om de gegevens van het ministerie van Financi�n met betrekking tot het inkomen te gebruiken, met naleving van de wet van 30 juli 2018 betreffende de bescherming van natuurlijke personen met betrekking tot de verwerking van persoonsgegeven of, bij gebrek hieraan, een afschrift van het aanslagbiljet betreffende het inkomen of een gelijkwaardig fiscaal attest, zoals bedoeld in artikel 1, 16� ;
d) indien de aanvraag door toevallige of vrijwillige mede-eigenaars wordt ingediend, een document dat de goedkeuring van alle mede-eigenaars garandeert met betrekking tot de uitvoering van de werken waarop de premieaanvraag betrekking heeft, tot de aanvraag van premies en tot het bankrekeningnummer waarop de premie dient te worden betaald;
3� Wanneer de aanvraag wordt ingediend voor gedwongen mede-eigenaars, via hun syndicus of hun vereniging van mede-eigenaars:
a) een kopie van de notulen van de algemene vergadering, of, bij gebrek hieraan, een kopie van het akkoord van alle mede-eigenaars waaruit de instemming van de mede-eigendom blijkt over:
- de uitvoering van de werken die het voorwerp van de premieaanvraag uitmaken,
- de premieaanvraag,
- de verplichtingen die eruit voortvloeien,
- het bankrekeningnummer waarop de premie dient te worden betaald;
```

### brussels-renovation-premiums-decree-2022 p-b0e5b2721f2481c544cd412b (context by lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8)

```text
Art. 15. Teneinde toe te zien op de toepassing van de Verordening (EU) nr. 1407/2013 van de Commissie van 18 december 2013 betreffende de toepassing van de artikelen 107 en 108 van het Verdrag betreffende de werking van de Europese Unie op de-minimissteun, brengt de aanvrager het bevoegde bestuur op de hoogte van alle staatssteun die hij heeft ontvangen gedurende de drie jaren die voorafgaan aan de datum van de aanvraag gedaan met toepassing van dit besluit.
Het bedrag van de premie wordt door het bevoegde bestuur aangepast indien blijkt dat de aanvrager de grens die door eerder genoemde regelgeving wordt bepaald, bereikt of heeft bereikt.
Afdeling 3. - Behandeling van de aanvraag
```

### brussels-renovation-premiums-decree-2022 p-0e29c3f7fb9eea31432ed2f8 (cited by lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8)

```text
Art. 16. � 1. De beslissing over de premieaanvraag wordt door het bevoegd bestuur binnen negentig dagen na de ontvangst van de aanvraag, bekendgemaakt.
� 2. Indien de aanvraag onvolledig is, deelt het bevoegde bestuur dit mee aan de aanvrager met vermelding van de ontbrekende documenten of inlichtingen die binnen een termijn van negentig dagen dienen te worden ingediend.
Voor het verstrijken van de termijn, bedoeld in het eerste lid, kan de aanvrager een bijkomende termijn van dertig dagen vragen om zijn dossier te vervolledigen.
De aanvankelijk beslissingstermijn, bedoeld in � 1, wordt opgeschort tijdens de termijn, bedoeld in het eerste lid, eventueel verlengd in overeenstemming met het tweede lid.
Indien het geheel van de documenten, gevraagd in overeenstemming met de eisen in dit besluit, niet binnen een termijn van negentig dagen, bedoeld in het eerste lid, die eventueel werd verlengd conform het tweede lid, werd bezorgd, wordt de aanvraag niet-ontvankelijk verklaard.
HOOFDSTUK VI. - Verplichtingen van de aanvrager/begunstigde van de premie
```

### brussels-renovation-premiums-decree-2022 p-fd5a135d2d3c7bd26bc6877e (context by lk-6b2cdc8b-3156-4b9b-97a3-1d19678902c8)

```text
Art. 17. Indien de aanvraag werd ingediend door toevallige of vrijwillige mede-eigenaars, verbinden alle mede-eigenaren zich hoofdelijk en ondeelbaar tot het vervullen van de verplichtingen die het gevolg zijn van de indiening van een premieaanvraag.
Indien de aanvraag betrekking heeft op de gemeenschappelijke delen van een goed dat eigendom is van gedwongen mede-eigenaars, komen de verplichtingen ten laste van alle eigenaars van kavels waarop de aanvraag betrekking heeft.
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-e0d82d27d97c82f95c9bc70f (cited by lk-6b9fca99-f4a7-44e2-9b5e-c069549b3e2d, lk-992bb2c9-4ef6-432d-9849-4465359667d6)

```text
11) een verklaring dat, als het de isolatie van een zoldervloer betreft, het de vloer van een onverwarmde zolder betreft;
12) een verklaring dat, als het de isolatie van een hellend dak betreft, een dampscherm aanwezig is langs de binnenzijde;
13) als de dak- of zoldervloerisolatie werd aangebracht in een ander gebouw dan een premiewoning, woongebouw, collectief woongebouw of een nieuwe premiewoning, nieuw woongebouw of nieuw collectief woongebouw: een grondplan van het gebouw waar de isolatie werd aangebracht, met aanduiding van de betrokken oppervlaktes;
2° wat betreft de nieuw geplaatste spouwmuurisolatie, vermeld in artikel 6.4.1/1, § 1, eerste lid, 2°, en in artikel 6.4.1/5, eerste lid, 2°, van het Energiebesluit van 19 november 2010:
a) de spouw heeft een minimale breedte van 50 millimeter;
b) de volledige spouwbreedte moet worden opgevuld met het isolatiemateriaal;
c) de lambdawaarde van het gebruikte isolatiemateriaal mag hoogstens 0,065 W/m.K bedragen;
d) de lambdawaarden die gebruikt worden voor de berekening van de Rd-waarde worden bepaald volgens de richtlijnen van NBN B 62-002 of ETA (Europese Technische Goedkeuring) of komen voor op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
e) alleen isolatie van spouwmuren waarin nog geen isolatie aanwezig was, komt in aanmerking;
f) alleen isolatie van ruimtes die na het aanbrengen van de isolatie direct of indirect verwarmd zijn komt in aanmerking;
g) het isoleren van gemeenschappelijke muren, in het geval van een halfopen of gesloten bebouwing, komt niet in aanmerking;
h) de gebruikte materialen, plaatsingstechnieken en plaatsers moeten volledig voldoen aan de STS, vermeld in artikel 1, 1°, van het koninklijk besluit van 1 februari 2018 betreffende de statuten en de procedure voor de vaststelling van de Technische Specificaties. Punt 5.5 van de STS71-1 is daarbij niet van toepassing;
i) het aanvraagformulier, het door de aannemer ingevulde en ondertekende attest, de facturen en andere bewijsstukken, vermeld in artikel 3, tweede lid, 7°, van het besluit van de Vlaamse Regering van 4 februari 2022 tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021, bevatten samen minstens:
1) de datum waarop de werken werden uitgevoerd;
2) de soort, het merk en het type van het isolatiemateriaal;
3) de kostprijs van het materiaal en de plaatsing;
4) het aantal opgevulde vierkante meter;
5) de dikte van het gebruikte isolatiemateriaal;
6) de lambdawaarde van het gebruikte isolatiemateriaal;
7) een verklaring dat de lambdawaarden bepaald worden volgens de richtlijnen van NBN B62-002 of ETA (Europese Technische Goedkeuring) of voorkomen op de CE-markering en de bijhorende DOP (Verklaring van Prestatie) van het product;
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-46afd83410b5a3d2fc87313c (context by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
Art. 8. Dit besluit treedt in werking op 1 juli 2025.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 1. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Verordening (EU) Nr. 626/2011: de Gedelegeerde Verordening (EU) van de Commissie nr. 626/2011 van 4 mei 2011 houdende aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad met betrekking tot de energie-etikettering van airconditioners;
- Het Europees productlabel voor geothermische warmtepompen en lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor ruimteverwarmingstoestellen: het etiket dat in overeenstemming met punt 1 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk ruimteverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
o Voor combinatieverwarmingstoestellen: het etiket dat in overeenstemming met punt 2 van bijlage III van de Verordening (EU) Nr. 811/2013 verstrekt wordt voor elk combinatieverwarmingstoestel, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming en de energie-efficiëntieklassen voor waterverwarming die in de punten 1 en 2 van bijlage II van de Verordening (EU) Nr. 811/2013 zijn vastgesteld;
- Het Europees productlabel voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit: het etiket dat in overeenstemming met bijlage III van de Verordening (EU) Nr. 626/2011 verstrekt wordt, overeenkomstig de energie-efficiëntieklassen als beschreven in bijlage II van de Verordening (EU) Nr. 626/2011 en die in bijlage VII van de Verordening (EU) Nr. 626/2011 zijn vastgesteld
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 2° tot en met 4°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket;
- Verordening (EU) Nr. 813/2013: de Gedelegeerde Verordening (EU) van de commissie nr. 813/2013 van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
- Verordening (EU) Nr. 2016/2281: de Gedelegeerde Verordening (EU) van de Commissie nr. 2016/2281 van 30 november 2016 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad betreffende de totstandbrenging van een kader voor het vaststellen van eisen inzake ecologisch ontwerp voor energiegerelateerde producten, wat betreft eisen inzake ecologisch ontwerp voor luchtverwarmingsproducten, koelproducten, hogetemperatuurproces-chillers en ventilatorluchtkoelers;
- De Europese productfiche voor geothermische en lucht/water warmtepompen: de productfiche die in overeenstemming met tabel 2 van bijlage II van de Verordening (EU) Nr. 813/2013 verstrekt wordt voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp;
- De Europese productfiche voor lucht/lucht warmtepompen: de productfiche die in overeenstemming met tabel 14 van bijlage II van de Verordening (EU) Nr. 2016/2281 verstrekt wordt voor lucht/lucht warmtepompen.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-ac4ba102efbf7ce21290d173 (cited by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
Minimaal Europees productlabel voor ruimteverwarming, minimale seizoensgebonden energie-efficiëntie of minimale Europese pakketlabeleis
Type warmtepomp < 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch A++ A++ 150% <= Ns
2. Lucht/water A+ A+ 123% <= Ns
3. Lucht/lucht A+ 137% <= Ns 137% <= Ns
4. Hybride lucht/water 110% <= Ns* 110% <= Ns* 110% <= Ns*
waarin: Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp volgens de Europese productfiche.
* de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
In afwijking van het minimaal Europees productlabel voor verwarming, vermeld in punt 3 van de tabel, is voor lucht/lucht warmtepompen, vermeld in artikel 6.4.1/1/1, eerste lid, 4°, van het Energiebesluit van 19 november 2010, waarvoor geen Europees productlabel voor de combinatie van buiten- en binnenunits beschikbaar is, de berekeningswijze voor lucht/lucht warmtepompen, vermeld in punt 3 van de tabel uit bijlage 2 bij dit besluit van toepassing.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
Bijlage 2. Minimale energie-efficiëntie eisen voor wat betreft de warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit van 19 november 2010
Definities:
- Verordening (EU) Nr. 811/2013: de Gedelegeerde Verordening (EU) Nr. 811/2013 van de Commissie van 18 februari 2013 ter aanvulling van Richtlijn 2010/30/EU van het Europees Parlement en de Raad wat de energie-etikettering van ruimteverwarmingstoestellen, combinatieverwarmingstoestellen, pakketten van ruimteverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties en pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energie-installaties betreft;
- Het Europees pakketlabel voor hybride lucht/water warmtepompen, vermeld in artikel 6.4.1/5/1, eerste lid, 2°, van het Energiebesluit:
o Voor pakketten van ruimteverwarmingstoestellen, warmteregelaars en zonne-energie-installaties: enerzijds het etiket dat in overeenstemming is met punt 3 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van ruimteverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 5 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
o Voor pakketten van combinatieverwarmingstoestellen, temperatuurregelaars en zonne-energieinstallaties: enerzijds het etiket dat in overeenstemming is met punt 4 van bijlage III van de Verordening (EU) nr. 811/2013 verstrekt wordt voor elk pakket van combinatieverwarmingstoestellen, temperatuurregelaar en zonne-energie-installatie overeenkomstig de seizoensgebonden energie-efficiëntieklassen voor ruimteverwarming die in punt 1 en punt 2 van bijlage II van de Verordening (EU) nr. 811/2013 zijn vastgesteld, en anderzijds de productkaart die voor elk pakket van combinatieverwarmingstoestel, temperatuurregelaar en zonne-energie-installatie, zoals vastgesteld in punt 6 van bijlage IV van de Verordening (EU) nr. 811/2013, wordt verstrekt, met daarop vermeld de seizoensgebonden energie-efficiëntie van ruimteverwarming door het pakket.
Tabel
```

### flemish-energy-premium-technical-rules-ministerial-decree-2025-06-26 p-057d70cc8161df5b2bdd5efd (context by lk-99d01b58-b224-45b1-9a64-326855c98f37)

```text
Type warmtepomp Minimum eis voor verwarming
<= 12 kW > 12kW & <= 70 kW > 70 kW
1. Geothermisch 150% <= Ns * 150% <= Ns * 150% <= Ns *
2. Lucht/water 123% <= Ns * 123% < = Ns * 123% <= Ns *
3. Lucht/lucht 160% <= Ns ** 137% <= Ns *** 137% <= Ns ***
4. Hybride lucht/water 110% <= Ns**** 110% <= Ns**** 110% <= Ns****
waarin:
Ns de seizoensgebonden energie-efficiëntie is van de warmtepomp;
* bepaald wordt volgens Verordening 813/2013 van de Commissie van 2 augustus 2013 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor ruimteverwarmingstoestellen en combinatieverwarmingstoestellen betreft;
** bepaald wordt volgens Verordening (EU) 206/2012 van de Commissie van 6 maart 2012 tot uitvoering van Richtlijn 2009/125/EG van het Europees Parlement en de Raad wat eisen inzake ecologisch ontwerp voor airconditioners en ventilatoren betreft;
*** als volgt wordt vastgelegd:
Ns = COP/2,5
waarbij COP de prestatiecoëfficiënt is die gemeten wordt bij 6° C natte bol buitentemperatuur en 20° C binnentemperatuur, volgens EN 14511;
**** de hybride warmtepomp beschikt over een Europees pakketlabel voor ruimteverwarmingstoestellen met warmtepomp en combinatieverwarmingstoestellen met warmtepomp als hoofdverwarming met een minimale seizoensgebonden energie-efficiëntie voor ruimteverwarming Ns door het pakket onder gemiddelde klimaatomstandigheden van 110% voor de combinatie van een gasketel, lucht-waterwarmtepomp en regeling. Een eventueel zonthermisch systeem wordt niet beschouwd voor het behalen van deze minimale seizoensgebonden energie-efficiëntie.
Gezien om gevoegd te worden bij het ministerieel besluit tot vaststelling van de nadere regels en technische vereisten, vermeld in artikels 6.4.1/1, 6.4.1/1/1, 6.4.1/5, 6.4.1/1/4 en 6.4.1/5/1 van het Energiebesluit van 19 november 2010.
Brussel, 26 juni 2025.
De Vlaamse minister van Wonen, Energie en Klimaat, Toerisme en Jeugd,
M. DEPRAETERE
```

### brussels-renovation-premiums-decree-2022 p-95fa2b1eada15e39b9acb75e (context by lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 18. De aanvrager dient de regels na te komen die van toepassing zijn op de beperking van de betalingen met contant geld, zoals bepaald in de wet van 18 september 2017 tot voorkoming van het witwassen van geld en de financiering van terrorisme en tot beperking van het gebruik van contanten.
```

### brussels-renovation-premiums-decree-2022 p-90771842a33077e81a298818 (cited by lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 19. Gedurende het dossieronderzoek dient de aanvrager een bezoek toe te staan van de afgevaardigde van het bestuur die de staat van de werken kan komen controleren en ter plaatse dient vast te stellen of de voorwaarden vastgelegd in dit besluit, vervuld zijn.
Indien de aanvrager het bezoek aan de woning of aan het voor huisvesting bestemde gebouw niet toestaat, wordt de premieaanvraag geweigerd.
```

### brussels-renovation-premiums-decree-2022 p-745e5400088b8dabce23ebfc (context by lk-d4cec883-2b76-44c4-96ff-937adca08ba1)

```text
Art. 20. � 1. Wat de renovatiewerken aan private delen betreft, geldt voor de eigenaar, de erfpachter of de toevallige of vrijwillige mede-eigenaars het volgende:
1� zij dienen ingeschreven te zijn in het bevolkingsregister op het adres van de woning waarvoor een premie werd verkregen, en dit uiterlijk op het ogenblik van de aanvraag van de premie en, in het geval waarin het bedrag van de ontvangen premie hoger is dan 30.000 EUR, gedurende minstens vijf jaar, te rekenen vanaf de mededeling van de beslissing tot toekenning van de premie, of zij dienen, bij gebrek aan deze mededeling, het beheer van het goed af te staan aan een sociaal verhuurkantoor voor een periode van minstens vijf jaar, te rekenen vanaf de bekendmaking van de beslissing tot toekenning van de premie.
2� zij mogen het goed niet verkopen, uitwisselen, schenken, zakelijke of persoonlijke rechten op het goed toekennen of het in een maatschappij inbrengen gedurende de periode van vijf jaar, bedoeld onder 1�, in de veronderstelling dat het bedrag van de ontvangen premie hoger is dan 30.000 EUR.
� 2. In geval van overmacht kan de Minister de begunstigde van de premie op diens vraag ontlasten van de verplichtingen, bedoeld in 1� en 2� van � 1.
```

