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
  "seconds": 11.1,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 6.8,
  "detail": "run by the remote factory executor at 7ef9832da1e67350776c119c24628716dad8ab83"
 }
]
```

## lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6

- inputSha256: `818a4c5fc0c9d3c959ba01a51f96cf4703e379cffa2fda7104aa95030a8e9653`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (cited), labour-act-1971/p-9489352f5707f2246a382bf7 (cited), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), fod-waso-working-time-and-reduction/p-42a58ec7bd8e655b993ef0c0 (context), fod-waso-working-time-and-reduction/p-5096c8720dbebb96c8c05841 (cited), fod-waso-working-time-and-reduction/p-2d59a4bc3b89a2ae4a972a13 (context), royal-decree-213-1983/p-260db1982738258eb4f75030 (context), royal-decree-213-1983/p-5ba80df940dd8236e42b830c (cited), royal-decree-213-1983/p-6db6d9cfe8a30502780155aa (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (cited), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-5da024104fd972fcea367939 (context), labour-act-1971/p-cfefbe4c84cc587e828a584e (cited), labour-act-1971/p-203d21970c6b22301ebedd20 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (context), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (cited), labour-act-1971/p-334bcb8a1bdca3ad7ce53505 (context), labour-act-1971/p-556855eba5bccfe33a59db75 (cited), labour-act-1971/p-18982cf9c145b3edc33bfa04 (context), labour-act-1971/p-ad623f544f59068205dde56b (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-828d324ceb43c91736ea514e (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-0a169506cffeeaf48dd9c3c5 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-61c1ead270085e8ff747f2e7 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-58498185e52e5058354349be (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-9900133db53b0fd50d9e2787 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-a2bb0f3293ed0cdf698b30d6 (context), pc124-drivers-working-time-royal-decree-2009-07-12/p-6b76761dc4d9830735bae680 (cited), pc124-drivers-working-time-royal-decree-2009-07-12/p-aa10f50f0113b0d6d3881354 (context), work-transparency-directive-transposition-act-2022-10-07/p-d3499167eab41b78da56f173 (context), work-transparency-directive-transposition-act-2022-10-07/p-5586e368a5e669841a6ef211 (cited), work-transparency-directive-transposition-act-2022-10-07/p-b81dc7cad52b4da4f61a9c44 (context), work-transparency-directive-transposition-act-2022-10-07/p-0ce63d34d81bea3502263cf9 (context), work-transparency-directive-transposition-act-2022-10-07/p-f0c47c85993cca91ca12cc36 (cited), work-transparency-directive-transposition-act-2022-10-07/p-c6e2909bca0ed78178c0a625 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6","kind":"threshold","title":"Labour Act art. 19 text: working time may not exceed 8 hours a day or 40 hours a week (weekly limit reported by FOD WASO guidance as reduced to 38 hours since 1 January 2003 by the Act of 10 August 2001, not archived); working time is time at the employer's disposal","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e6","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"kunnen de grenzen van de arbeidsduur, vastgesteld bij artikel 19 van de arbeidswet van 16 maart 1971, overschreden worden"},{"id":"e7","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-5096c8720dbebb96c8c05841","quote":"Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"1° de vervoerondernemingen;\n2° de werknemers tewerkgesteld aan vervoerwerken;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-cc64248a0e5facaae025e8a0","quote":"De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen."},{"id":"e11","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 met 180 uren]1 per kalenderjaar gedurende de zomerperiode of een periode van intense activiteit, [3 naar rato van maximum één uur en dertig minuten per dag]3, bezoldigd tegen het normale loon."},{"id":"e12","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 Voor de eerste 130 uren van de in het eerste lid bedoelde overschrijding van de grenzen van de arbeidsduur dient de werkgever vooraf het akkoord van de meerderheid van de vakbondsafvaardiging te verkrijgen. Bij ontstentenis van een vakbondsafvaardiging wordt de voorzitter van het paritair comité geïnformeerd.]1"},{"id":"e13","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"[1 Voor de 50 uren die bovenop de eerste 130 uren bedoeld in het vorig lid gepresteerd worden, dienen de bepalingen van paragraaf 2, vierde tot zesde lid, te worden nageleefd.]1"},{"id":"e14","sourceId":"royal-decree-213-1983","passageId":"p-5ba80df940dd8236e42b830c","quote":"Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26."},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-cfefbe4c84cc587e828a584e","quote":"Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten."},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28."},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"niet als overwerk aangemerkt."},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-556855eba5bccfe33a59db75","quote":"De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand."},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"wordt als arbeidsduur beschouwd."},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-9489352f5707f2246a382bf7","quote":"die nog onderworpen is aan de deeltijdse leerplicht"},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-fdb0b025ce4eb15762f41169","quote":"de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers."},{"id":"e41","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-0a169506cffeeaf48dd9c3c5","quote":"1° als chauffeur belast zijn met het vervoer van materialen en gereedschap naar de werven van de onderneming;\n2° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;\n3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren.\nOnder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens."},{"id":"e42","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-61c1ead270085e8ff747f2e7","quote":"Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd.\nVoor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 1° en 2°, zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.\nVoor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week."},{"id":"e43","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-58498185e52e5058354349be","quote":"wegens de afwezigheid van voertuigen en/of van goederen waarmede hij zich zou moeten bezighouden, niet als arbeidstijd beschouwd.\nVoor de aangestelde bedoeld in artikel 1, 2° zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.\nVoor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week."},{"id":"e44","sourceId":"pc124-drivers-working-time-royal-decree-2009-07-12","passageId":"p-6b76761dc4d9830735bae680","quote":"Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt."},{"id":"e45","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd."},{"id":"e46","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-5586e368a5e669841a6ef211","quote":"wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst"},{"id":"e47","sourceId":"labour-act-1971","passageId":"p-1457fc4996abf1e76d9c1b92","quote":"(2)<W 2022-10-03/06, art. 9, 047; Inwerkingtreding : 20-11-2022>"},{"id":"e48","sourceId":"work-transparency-directive-transposition-act-2022-10-07","passageId":"p-f0c47c85993cca91ca12cc36","quote":"Inwerkingtreding : 10 november 2022"},{"id":"e49","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"(3)<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"}],"actor":{"text":"Employers and employees within the scope of chapter III, section 2 of the Labour Act (see exceptions).","evidenceIds":["e1","e15"]},"action":{"text":"Working time may not exceed eight hours a day or 40 hours a week; working time means the time during which personnel are at the employer's disposal. Both the limits and the definition are subject to the exceptions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"In mines, quarries and pits, working time includes the time normally needed to go down to the place of work and to come back up.","evidenceIds":["e10"]},{"text":"Training that the employee needs for the work and that the employer must provide under a statutory rule or a collective agreement counts as working time (art. 21 of the Act of 7 October 2022 on transparent and predictable working conditions).","evidenceIds":["e45","e46"]}],"exceptions":[{"text":"At the request of the competent joint committee the King may define time at the employer's disposal for transport undertakings, transport workers and workers doing mainly intermittent work; other provisions of the Act (arts. 20 et seq.) allow the limits to be exceeded (not for young workers, and not as overtime for pregnant or breastfeeding employees, see below); for PC 124 transport the King has used the first power (next exception).","evidenceIds":["e3","e8","e4","e41","e33"]},{"text":"PC 124 drivers and loaders (royal decree of 12 July 2009, in force since 14 August 2009, based on art. 19, third paragraph, 2°): part of the waiting time is not working time. This covers manual workers who drive materials and tools to the undertaking's sites, and drivers and non-driving loaders on transport work in undertakings that trade in building materials or that produce or deliver ready-mixed concrete. For drivers it is the waiting time during loading or unloading and because of driving bans; for loaders it is the foreseen time in which they cannot work because vehicles or goods are absent. The limit is two hours a day and ten hours a week, and in ready-mixed concrete one hour a day and five hours a week. In the building-materials trade it may be introduced only with the authorisation of the joint committee (lk-2913503c-da2f-4fd6-bde1-13e67043a102).","evidenceIds":["e41","e42","e43","e44"]},{"text":"For workers of seagoing shipping and inland waterway transport undertakings the King may, on the proposal of the competent joint committee, set how the first paragraph (the daily and weekly limits) applies.","evidenceIds":["e9"]},{"text":"Construction (employers under the construction joint committee and the manual workers they employ, art. 1 of royal decree no. 213 of 26 September 1983): art. 7, § 1 lets the art. 19 limits be exceeded by up to 180 hours a calendar year in the summer period or a period of intense activity, at most 1 h 30 a day (for young workers and for pregnant or breastfeeding employees, see below). The first 130 hours need the prior agreement of the majority of the union delegation (without a delegation, the chair of the joint committee is informed); the other 50 hours follow the procedure of art. 7, § 2, fourth to sixth paragraphs (see lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e).","evidenceIds":["e6","e11","e12","e13","e14"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 19 is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3; see lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba).","evidenceIds":["e15","e23","e5"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e24","e25","e26"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). The provisions that let the art. 19 limits be exceeded, such as arts. 20 to 25bis and art. 7, § 1, of royal decree no. 213, do not raise that limit; young workers may do overtime only in the cases of art. 26 (art. 32, § 1). Their working time is the time at the disposal of one or more employers (art. 30, 3°). For a young worker still subject to part-time compulsory schooling, time spent in education with a reduced curriculum, or in training recognised for meeting compulsory schooling, also counts as working time (art. 19bis).","evidenceIds":["e27","e28","e29","e30","e31","e32","e40","e39","e38"]},{"text":"Pregnant employees may not work overtime within the meaning of art. 29, § 2 (art. 44): no work above nine hours a day or 40 hours a week, or above the lower limits set under art. 28. Work that keeps to the conditions and limits of a schedule under arts. 20, 20bis, 20bis/1, 20ter, 20quater, 22, 1° and 2°, or 23 is not overtime. The ban applies once the employee has informed the employer of her condition, and in the same way to an employee during breastfeeding (art. 41bis). The provisions that let the art. 19 limits be exceeded, including the 180 hours of art. 7, § 1, of royal decree no. 213, therefore do not allow overtime for them.","evidenceIds":["e33","e34","e35","e36","e37","e6"]}],"quantities":[{"text":"8 hours per day; 40 hours per week as written in art. 19. FOD WASO guidance (not law) reports a maximum weekly working time of 38 hours since 1 January 2003, either as an average over a reference period with compensating rest days or as an effective weekly limit; not verified against the Act of 10 August 2001.","evidenceIds":["e1","e7"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The definition of working time (at the employer's disposal) is relevant to whether travel and waiting time are working time; sector rules on travel time are not cited here. Lower limits may follow from collective agreements (art. 28).","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; apart from art. 7, § 1 of royal decree no. 213 those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","FOD WASO guidance (INSTRUCTION, not law) states that since 1 January 2003 the maximum weekly working time is 38 hours under the Act of 10 August 2001, either as an average over a reference period through compensating rest days or as an effective weekly limit, and that companies without a 38-hour arrangement on 1 January 2003 were brought to 38 hours effective by law. Art. 19 still reads 40 hours in the archived consolidation. The 2001 Act is not archived and was not read, so the 38-hour figure is unverified here; do not use 40 hours as a weekly limit without it. For PC 124 the 38-hour week on an annual basis through rest days is recorded in lk-68bff9be-2200-4e42-b2a7-06fc1e98d246.","Art. 7, § 1 of royal decree no. 213 (archived) is recorded here only as an exception to art. 19; its pay and catch-up rest rules and the remaining paragraphs of art. 7 are recorded in their own records and not restated here. Negative scenario: a commercial representative (art. 3, § 3, 3°) is outside the art. 19 limits.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","Whether a royal decree sets a higher limit for young workers under art. 31 was not checked."],"unresolvedReferences":[{"type":"DEPENDS_ON","citation":"Act of 10 August 2001 on reconciling employment and quality of life (reduction of the maximum weekly working time to 38 hours from 1 January 2003)","evidenceIds":["e7"],"note":"Not archived; reported only by FOD WASO guidance. Archive the Act and record its reduction before using 40 hours as a weekly limit."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-11-20","evidenceIds":["e47","e48","e49"],"note":"Latest start of the parts stated: art. 29, § 2 of the Labour Act names the schedules of arts. 20bis, 20bis/1, 20ter and 20quater, used here in the exception for pregnant employees, since 20 November 2022. The rule that training is working time dates from 10 November 2022 and the 1 h 30 a day of royal decree no. 213 from 20 January 2022. The limits of art. 19 are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e

- inputSha256: `6ee9412e624c080af1dc42b33da69e0f5c3d086415d5be2a181734480a97bf13`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-9d414fa2ec0ba5d065f66d2d (context), nar-cao-108-temporary-work-coordinated/p-a533d12b2cc87b0e69fa385a (cited), nar-cao-108-temporary-work-coordinated/p-79067585ff06d18e2dad1ae9 (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-15bd395b4ba12898092f47ff (context), pc124-agency-work-binding-2015-10-26/p-8fda164f08f57466303ad630 (cited), pc124-agency-work-binding-2015-10-26/p-c198da84ead0a28a907b5eee (context), pc124-agency-work-binding-2015-10-26/p-df0003c42b20e391a06576f5 (context), pc124-agency-work-binding-2015-10-26/p-258fb3e61696574336d6bee5 (cited), pc124-agency-work-binding-2015-10-26/p-9f893a01906e298c9311c594 (cited), pc124-agency-work-binding-2015-10-26/p-885245650cdeb31b65484f99 (context), pc124-agency-work-binding-2015-10-26/p-05327ad65df6b7beca0dec82 (context), pc124-agency-work-binding-2015-10-26/p-6d469053bd19b9c942a87a5d (cited), pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), pc124-agency-work-binding-2015-10-26/p-e699a9bfa05b207e91682a74 (cited), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), temporary-work-act-1987/p-004a668fe9eaa50f9aba4cb3 (context), temporary-work-act-1987/p-e5de4690e307dfe89bd5fd83 (cited), temporary-work-act-1987/p-1be59d853ac438320f9e79d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e","kind":"obligation","title":"National Labour Council agreement no. 108, art. 41: a user who employs an agency worker contrary to listed provisions is bound to that worker by an open-ended employment contract, and the agency contract ends; in construction (PC 124) further cases apply and the user may not use agency work for 12 months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"De arbeidsovereenkomst tussen het uitzendbureau en de uitzendkracht is beëindigd en die werknemer en de ge-\nbruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :"},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van de artikelen 4 en 8 een uitzendkracht tewerkstelt of blijft\ntewerkstellen om een werknemer wiens arbeidsovereenkomst werd beëindigd te vervangen;"},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of\nblijft tewerkstellen bij tijdelijke vermeerdering van werk;"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker een uitzendkracht blijft tewerkstellen nadat het uitzendbureau kennis heeft gegeven van zijn\nbeslissing die werknemer, met toepassing van artikel 19, terug te trekken bij staking of lock-out;"},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de artikelen 26 en 27 een uitzendkracht tewerkstelt of blijft tewerkstellen in\nhet kader van het motief instroom;"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker in strijd met de bepalingen van artikel 21 van de wet van 24 juli 1987 betreffende de tijde-\nlijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers een\nuitzendkracht die hem ter beschikking is gesteld door een uitzendbureau tewerkstelt zonder dat er een arbeids-\novereenkomst is gesloten en/of met het oog op het verrichten van een andere dan de bij artikel 1 van de ge-\nnoemde wet en deze collectieve arbeidsovereenkomst bedoelde of toegelaten tijdelijke arbeid;"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a533d12b2cc87b0e69fa385a","quote":"- indien de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van artikel 23 van de wet van 24\njuli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten\nbehoeve van gebruikers.\nHOOFDSTUK VIII - OPHEFFINGSBEPALINGEN"},{"id":"e8","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e11","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;"},{"id":"e12","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e13","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e14","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8fda164f08f57466303ad630","quote":"kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid."},{"id":"e15","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-258fb3e61696574336d6bee5","quote":"dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-9f893a01906e298c9311c594","quote":"kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten."},{"id":"e17","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"kan geen prestaties omvatten voor slechts één dag."},{"id":"e18","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-6d469053bd19b9c942a87a5d","quote":"In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming."},{"id":"e19","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn."},{"id":"e20","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."},{"id":"e21","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."},{"id":"e22","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-"},{"id":"e23","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."},{"id":"e24","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e25","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-e699a9bfa05b207e91682a74","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf"},{"id":"e26","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e27","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e28","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987"},{"id":"e29","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"A user of temporary agency work and the agency worker concerned.","evidenceIds":["e1"]},"action":{"text":"Are bound by an open-ended employment contract; the contract between the agency and the agency worker is ended.","evidenceIds":["e1"]},"conditions":[{"text":"Replacing a worker whose employment contract has ended, contrary to arts. 4 and 8.","evidenceIds":["e2"]},{"text":"A temporary increase in work, contrary to arts. 5, 10 and 11, § 2.","evidenceIds":["e3"]},{"text":"Continuing to employ the agency worker after the agency has announced that it withdraws the worker under art. 19 because of a strike or lock-out.","evidenceIds":["e4"]},{"text":"Use for the entry reason (instroom), contrary to arts. 26 and 27.","evidenceIds":["e5"]},{"text":"Contrary to art. 21 of the Act of 24 July 1987: employment without a concluded employment contract, or for temporary work other than that referred to or permitted in art. 1 of the Act and in the agreement.","evidenceIds":["e6"]},{"text":"Contrary to art. 23 of the Act of 24 July 1987.","evidenceIds":["e7"]},{"text":"Construction (Joint Committee 124), agency work for manual workers: art. 15 of the sector agreement of 4 December 2014 repeats the cases of this art. 41 and adds others. The agency contract also ends, and the open-ended contract with the user also arises, when the user employs an agency worker contrary to arts. 3 (only three permitted cases, lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5; safety certificate and C 3.2 A document, lk-ead865ae-4144-42bb-9548-0e029e1a46fd), 5 (temporary increase in work: consent of the majority of the union delegation or, without a delegation, a notice by the agency to the social fund for agency work), 7 and 8 (conditions for the user, and only a recognised construction agency with a separate legal structure; lk-a4b22e9a-3809-4d73-8ef9-d658e546e175), 11 (no contract for a single day; at most six months in the same undertaking for a temporary increase in work) or 12 (no agency workers for the work of temporarily unemployed workers, nor within six months after a collective dismissal) of that agreement.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20"]},{"text":"Construction (Joint Committee 124): in all cases of art. 15 of the sector agreement, so also in the cases of art. 41 of agreement no. 108, the user may not use agency work for 12 months.","evidenceIds":["e10","e11","e21"]}],"exceptions":[{"text":"Construction (Joint Committee 124): the rules of agreement no. 108 that allow agency work to replace a worker whose contract has ended (arts. 7 and 8) cannot be applied to agency work for PC 124 undertakings (art. 7, § 4). Following the procedure of art. 8 therefore does not make such a replacement permitted there.","evidenceIds":["e22","e23"]}],"timing":[{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e8","e9"]},{"text":"The PC 124 agreement took effect on 1 October 2014 for an indefinite period. The royal decree of 26 October 2015 (Belgian Official Gazette of 24 November 2015) made it generally binding, under art. 32 of the Act of 5 December 1968 from 24 November 2014 at the earliest.","evidenceIds":["e24","e25","e26","e27"]}],"quantities":[{"text":"Construction (PC 124): no agency work for the user for 12 months.","evidenceIds":["e21"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","The listed cases are alternatives; one is enough. The articles to which the list refers are not restated here.","The Act has its own rule on an open-ended contract with the user in art. 20 (lk-7617a483-8306-4b02-a0d1-0e82138c4c13). How the two rules relate is not settled here. The last listed case refers to art. 23 of the Act, which since 9 April 2018 concerns the content of collective agreements; how that case applies to a user today is not answered by the archived texts.","PC 124 agreement: read in the archived Gazette text of the binding royal decree; later amendments were not verified. Art. 15 does not say from which day the 12 months run. Whether its limit to three permitted cases (art. 3) survives art. 23 of the Act is an open point set out in lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5. The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. National agreement no. 108, art. 7, § 4 and art. 11, speak of undertakings under PC 124 without that limit; whether they also reach agency work in white-collar functions there is not settled by the texts.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the open-ended contract with the user (art. 41).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the open-ended contract with the user (art. 41)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-11-24","evidenceIds":["e24","e26","e27","e28","e29"],"note":"Latest start of the parts stated: art. 15 of the PC 124 agreement of 4 December 2014, with the further cases and the 12 months. That agreement starts on 1 October 2014 (art. 17), but the royal decree making it generally binding was published on 24 November 2015 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year. Art. 41 of agreement no. 108 is older: art. 43 links its start to the change of the Act of 24 July 1987, read here as 1 September 2013, and the coordinated text shows no later change to art. 41. Its own binding decree is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6

- inputSha256: `f39678a5a67cc1cc73bb2f254c97aa7a50f85c538243e480c803e06bb1c3a8f6`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-475640c7e5bb9df96eef118c (context), nar-cao-108-temporary-work-coordinated/p-48b47c72d8c8851a90e278bb (cited), nar-cao-108-temporary-work-coordinated/p-f436b8c4d08253bf2248289e (cited), nar-cao-108-temporary-work-coordinated/p-a4aeb31fe532be6672503d39 (cited), nar-cao-108-temporary-work-coordinated/p-3b2c17a1290a3d0ee05aac78 (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), nar-cao-108-temporary-work-coordinated/p-d4d92bb925ae3108b47eac70 (context), nar-cao-108-temporary-work-coordinated/p-dd7cabfff44bb31ce61c24eb (cited), nar-cao-108-temporary-work-coordinated/p-07745834d80db2585e6e447c (cited), nar-cao-108-temporary-work-coordinated/p-83e7bb4183404f362af8d978 (cited), nar-cao-108-temporary-work-coordinated/p-6059781f1cb375367acfefac (cited), nar-cao-108-temporary-work-coordinated/p-c4b58434123cc17c7bab6788 (context), nar-cao-108-temporary-work-coordinated/p-f9fa110eac293f01ec202c67 (cited), nar-cao-108-temporary-work-coordinated/p-5a58a8742ae155237802955a (cited), nar-cao-108-temporary-work-coordinated/p-6ae1f716bd9aa05acdf6ffac (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6","kind":"definition","title":"National Labour Council agreement no. 108, art. 6: list of works that count as exceptional work when they are outside the employer's ordinary activities, limited to three months, or, for short specialised assignments done by agency workers, to six months, extendable to twelve in total (art. 13); not a permitted reason for agency work by manual workers in construction (PC 124)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-48b47c72d8c8851a90e278bb","quote":"§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever\nwordt als uitzonderlijk werk beschouwd:\n1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-\nlons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-\nties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;\n2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die\neen beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;\n3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;\n4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-\nsche representatieve werknemersorganisaties vooraf toelating hebben verleend;\n5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een\nbijzondere beroepsbekwaamheid vereisen;\n6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;\n7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-\nven dagen per kalenderjaar."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f436b8c4d08253bf2248289e","quote":"§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij"},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-\ntenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair\ncomité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert."},{"id":"e5","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep\nte hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-\ngever gevestigd is."},{"id":"e6","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."},{"id":"e8","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-dd7cabfff44bb31ce61c24eb","quote":"Onverminderd het bepaalde in artikel 6 zijn de navolgende artikelen 13 tot 18 enkel van toepassing wanneer het\nuitzonderlijk werk wordt verricht door uitzendkrachten."},{"id":"e9","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de\nduur verlengd worden zonder een totale duur van 12 maanden te overschrijden."},{"id":"e10","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In geval van verlenging moet de procedure opnieuw worden gevolgd."},{"id":"e11","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-07745834d80db2585e6e447c","quote":"In afwijking van het bepaalde in artikel 6, § 3, vierde lid zijn de werkzaamheden bedoeld in artikel 6, § 1, 5°\ntoegelaten na de voorafgaande instemming van de vakbondsafvaardiging of, indien er geen vakbondsafvaardi-\nging is, na het volgen van de in artikel 17 geregelde procedure van het Fonds voor bestaanszekerheid."},{"id":"e12","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-83e7bb4183404f362af8d978","quote":"De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-\nkrachten worden verricht binnen een naar inhoud, verlangde kwalificatie en duurtijd duidelijk afgelijnde op-\ndracht:\n- werkzaamheden in het kader van vormingsprojecten, waardoor uitzendkrachten zich gemakkelijker kunnen\nintegreren in de arbeidsmarkt;\n- werkzaamheden als uitzendkracht in begeleidingsprojecten waarbij het de bedoeling is om werknemers die\ngetroffen worden door een collectief ontslag, zoals bedoeld door het koninklijk besluit van 24 mei 1976 be-\ntreffende het collectief ontslag of een sluiting van de onderneming, zoals bedoeld door de wet van 26 juni\n2002 betreffende de sluiting van de ondernemingen, via een uitzendbureau te helpen bij het vinden van een\nnieuwe arbeidsovereenkomst of dienstbetrekking."},{"id":"e13","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-f9fa110eac293f01ec202c67","quote":"§ 1. De maximale duur van de in artikel 14 bedoelde werkzaamheden bedraagt zes maanden."},{"id":"e14","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-5a58a8742ae155237802955a","quote":"De duur van de tewerkstelling kan met een tweede periode van zes maanden worden verlengd"},{"id":"e15","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-6059781f1cb375367acfefac","quote":"De in artikel 14 bedoelde werkzaamheden zijn toegelaten na voorafgaand akkoord tussen de gebruiker en de\nvakbondsafvaardiging of, indien er geen vakbondsafvaardiging is, na het volgen van de in artikel 17 geregelde\nprocedure van het Fonds voor bestaanszekerheid voor de uitzendkrachten."},{"id":"e16","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :\n- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;\n- bij tijdelijke vermeerdering van het werkvolume;\n- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)."},{"id":"e17","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"In geval van on-\nenigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair\ncomité."},{"id":"e18","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a4aeb31fe532be6672503d39","quote":"De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-\nroep op uitzendarbeid."},{"id":"e19","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e20","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e21","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur."},{"id":"e22","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende"}],"actor":{"text":"An employer who has exceptional work done as temporary work.","evidenceIds":["e1"]},"action":{"text":"Treats as exceptional work only the listed works, as far as they are outside the employer's ordinary activities: preparing, running and completing fairs, congresses, exhibitions and similar events; unloading lorries; secretarial work for business people who stay in Belgium temporarily; work for embassies, consulates and international bodies; short specialised assignments that require particular professional skill; works referred to in art. 26 of the Labour Act of 16 March 1971; and stocktaking and balance sheets. Two further kinds of work count only when agency workers do them (art. 14, see exceptions).","evidenceIds":["e1","e12"]},"conditions":[{"text":"Unloading lorries requires the prior agreement of the union delegation; work for embassies, consulates and international bodies requires prior permission of the representative worker organisations.","evidenceIds":["e1"]},{"text":"Short specialised assignments (§ 1, 5°): the employer first calls on the director of the subregional employment service and asks the prior consent of the union delegation or, without one, of the representative worker organisations in the joint committee; if the union delegation disagrees internally, the competent joint committee can give the consent. When agency workers do the work, the user counts as the employer for the first two steps, and where there is no union delegation the procedure of the Social Fund for agency workers (art. 17) replaces the consent of the organisations (art. 13).","evidenceIds":["e5","e4","e17","e18","e11"]}],"exceptions":[{"text":"Construction (Joint Committee 124), manual workers (arbeiders and arbeidsters): agency work is allowed only to replace an unfit permanent worker, for a temporary increase in the volume of work and to fill a vacancy with a view to permanent hiring (art. 3 of the agreement of 4 December 2014, generally binding; lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5). Exceptional work is not one of these cases, so a construction undertaking cannot rely on that agreement to use agency workers for it in manual-worker functions, and the longer durations of arts. 13 and 16 are of no use to it. Agency work in white-collar functions is not covered by this limit of the PC 124 agreement (art. 1); the Act of 24 July 1987 and this agreement no. 108 apply to it.","evidenceIds":["e16","e19","e20"]},{"text":"Only when agency workers do the work within an assignment that is clearly defined by content, qualification and duration, two more kinds of work count as exceptional work (arts. 12 and 14): work in training projects that ease entry into the labour market, and work in guidance projects that help workers hit by a collective dismissal or a closure to find a new job through an agency. They last at most six months, extendable by a second period of six months (art. 16), after prior agreement with the union delegation or, without one, the procedure of art. 17 (art. 15).","evidenceIds":["e8","e12","e13","e14","e15"]}],"timing":[{"text":"The works may not exceed three months (art. 6, § 2). For short specialised assignments (§ 1, 5°) done by agency workers the duration is six months instead and can be extended, with the procedure followed again, to at most twelve months in total (art. 13).","evidenceIds":["e2","e9","e10"]},{"text":"Short specialised assignments: the employer notifies the designated official at least 24 hours beforehand.","evidenceIds":["e3"]},{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e6","e7"]}],"quantities":[{"text":"Stocktaking and balance sheets: at most seven days per calendar year.","evidenceIds":["e1"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. The commentary on its art. 3 speaks of the undertakings as a whole and says that they can use agency workers only in the three cases. National agreement no. 108, art. 7, § 4 and art. 11, also speak of undertakings under PC 124 without that limit, but neither concerns exceptional work.","The first list item is summarised; the quotation gives all its examples.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only exceptional work (art. 6, with the derogations of arts. 12 to 16 for agency workers).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: exceptional work (art. 6)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-10-01","evidenceIds":["e21","e22","e23","e24"],"note":"Latest start among the parts the record uses: the construction exception, from the PC 124 agreement of 4 December 2014, which art. 17 brings into force on 1 October 2014. Its royal decree was published on 24 November 2015 and reaches back at most one year (art. 32 of the Act of 5 December 1968), so employers not bound by membership are bound from 24 November 2014 at the earliest. National agreement no. 108 is older: art. 43 ties its start to the amended Temporary Work Act, which Justel dates 1 September 2013. The coordinated text shows no later change to arts. 6 and 12 to 17."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-c2556e80-ae06-4775-a81e-ff9336f64cff

- inputSha256: `dd1f980a6acca23cfd45df23ee41d6a671d3d94c0b239090de8ee7f2c0f644c2`
- dependencyDigests: `{}`
- passages: nar-cao-108-temporary-work-coordinated/p-7b96ed8eecb11e197539b1b3 (context), nar-cao-108-temporary-work-coordinated/p-e777438428110c081d684b6d (cited), nar-cao-108-temporary-work-coordinated/p-fe61edf3c28bb0671d044d90 (cited), nar-cao-108-temporary-work-coordinated/p-697e132e7c3bb0be7991295f (cited), nar-cao-108-temporary-work-coordinated/p-b99aed30b8f780e8b9797567 (context), nar-cao-108-temporary-work-coordinated/p-3b2c17a1290a3d0ee05aac78 (context), nar-cao-108-temporary-work-coordinated/p-a6f2b79b98802f35ed2504c8 (cited), nar-cao-108-temporary-work-coordinated/p-c588ff0035509590c9845079 (context), nar-cao-table-2026-04/p-e9b29f8ab1f67c39c515832d (context), nar-cao-table-2026-04/p-6e9be9126afa307334abd45a (cited), nar-cao-table-2026-04/p-b237403bf7baf1a15f91e78d (context), nar-cao-108-temporary-work-coordinated/p-a8c3897d91738003654b3b5e (context), nar-cao-108-temporary-work-coordinated/p-0a3fe81f43e9b68c13499ae7 (cited), nar-cao-108-temporary-work-coordinated/p-9c46e56f355fb9393d9ec7d1 (context), nar-cao-108-temporary-work-coordinated/p-a90ef5b76a9d191c6b8ce31d (context), nar-cao-108-temporary-work-coordinated/p-19d98034bd3bfb7678527945 (cited), nar-cao-108-temporary-work-coordinated/p-4ba7748618e8ec327cf0b572 (context), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), temporary-work-act-1987/p-004a668fe9eaa50f9aba4cb3 (context), temporary-work-act-1987/p-e5de4690e307dfe89bd5fd83 (cited), temporary-work-act-1987/p-1be59d853ac438320f9e79d5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-c2556e80-ae06-4775-a81e-ff9336f64cff","kind":"deadline","title":"National Labour Council agreement no. 108, art. 3: maximum duration of temporary work without an agency to replace a worker whose contract has ended: three months after dismissal with notice, six months after dismissal for urgent cause, otherwise three months, extendable by at most three","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-e777438428110c081d684b6d","quote":"§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met\neen opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij\nde beëindiging van de overeenkomst."},{"id":"e2","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-fe61edf3c28bb0671d044d90","quote":"§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om\ndringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-\neindiging van de overeenkomst."},{"id":"e3","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-697e132e7c3bb0be7991295f","quote":"§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door\nontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-\nperkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen\nmet een totale duur van maximaal drie maanden zijn echter mogelijk."},{"id":"e4","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-a6f2b79b98802f35ed2504c8","quote":"wanneer deze vervanging gebeurt door middel van uitzendarbeid"},{"id":"e5","sourceId":"nar-cao-table-2026-04","passageId":"p-6e9be9126afa307334abd45a","quote":"108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26"},{"id":"e6","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd."},{"id":"e7","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-19d98034bd3bfb7678527945","quote":"§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-\ngen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :\n- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;\n- bij tijdelijke vermeerdering van het werkvolume;\n- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)."},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014"},{"id":"e10","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e13","sourceId":"nar-cao-108-temporary-work-coordinated","passageId":"p-0a3fe81f43e9b68c13499ae7","quote":"Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987"},{"id":"e14","sourceId":"temporary-work-act-1987","passageId":"p-e5de4690e307dfe89bd5fd83","quote":"(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>"}],"actor":{"text":"An employer who temporarily replaces a worker whose employment contract has ended.","evidenceIds":["e1","e2","e3"]},"action":{"text":"Limits the replacement to the maximum duration for the way in which the contract ended.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Replacement through temporary agency work has its own durations in chapter III of the agreement (art. 7), which this record does not state. That section cannot be applied to agency work for undertakings under Joint Committee 124 (construction) (art. 7, § 4): in construction agency workers may not replace a worker whose contract has ended on that basis; the only permitted cases of agency work there are recorded in lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5.","evidenceIds":["e4","e7","e8"]}],"timing":[{"text":"Dismissal with notice: at most three months from the end of the contract.","evidenceIds":["e1"]},{"text":"Dismissal for urgent cause: at most six months from the end of the contract.","evidenceIds":["e2"]},{"text":"Any other end of the contract: at most three months from the end of the contract; extensions of at most three months in total are possible.","evidenceIds":["e3"]},{"text":"The Council's own table says that agreement no. 108 was registered on 25 July 2013 and made generally binding by royal decree. The agreement was concluded for an indefinite period.","evidenceIds":["e5","e6"]}],"limitations":["Read in the National Labour Council's coordinated text (agreement no. 108 with no. 108/2 of 24 July 2018), not in the Gazette publication of the binding royal decree. The Council's commentary is not part of the binding text.","Agreement no. 108/3 of 29 November 2022 is archived and changes only art. 34, § 1, 2°, so it does not affect this provision. The royal decrees that make nos. 108, 108/2 and 108/3 generally binding are not archived.","The consent and notification procedure of art. 4 is not stated here.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the maximum duration for replacing a worker whose contract has ended (art. 3).","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the maximum duration for replacing a worker whose contract has ended (art. 3)."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-11-24","evidenceIds":["e9","e10","e11","e12","e13","e14"],"note":"Latest start of the parts stated: the only cases in which construction may use agency work (art. 3 of the PC 124 agreement of 4 December 2014). That agreement starts on 1 October 2014 (art. 17), but the royal decree making it generally binding was published on 24 November 2015 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year. The maximum durations of art. 3 of agreement no. 108 are older: art. 43 links its start to the change of the Act of 24 July 1987, read here as 1 September 2013, and the coordinated text shows no later change to art. 3. Its own binding decree is not archived."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce

- inputSha256: `5b4e69e9c689458f4d06de8ad74465b286ddbbfffc371a3ae8b7123a7c2015ed`
- dependencyDigests: `{}`
- passages: pc124-agency-work-binding-2015-10-26/p-f22077f6985fe543f1326528 (context), pc124-agency-work-binding-2015-10-26/p-8948372cbdd1714f4734e43e (cited), pc124-agency-work-binding-2015-10-26/p-8f31fbdc11c6f97d4e641d8a (context), pc124-agency-work-binding-2015-10-26/p-df21f1cf70ab7f9226add393 (context), pc124-agency-work-binding-2015-10-26/p-eddb7dfe007bab49258fe4d4 (cited), pc124-agency-work-binding-2015-10-26/p-b8253394cb8ee94ef9ec5fbd (context), pc124-agency-work-binding-2015-10-26/p-502fe3da9537254ce449a857 (cited), pc124-agency-work-binding-2015-10-26/p-b17925d98682f03f4cfb403c (context), pc124-agency-work-binding-2015-10-26/p-31d75e5b863cdd6875d7c201 (context), pc124-agency-work-binding-2015-10-26/p-2eddfc6f108e84c0434cd3f5 (cited), pc124-agency-work-binding-2015-10-26/p-678d0f38b769f0c626480bac (context), pc124-agency-work-binding-2015-10-26/p-f5954f81477001ba9dd045d4 (cited), pc124-agency-work-binding-2015-10-26/p-ef84c562e88cba7c27aa44d6 (context), pc124-agency-work-binding-2015-10-26/p-3dc95ee99b1598d91ac941d2 (cited), pc124-agency-work-binding-2015-10-26/p-63336353d48f250131c92cca (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce","kind":"prohibition","title":"PC 124 agency-work agreement of 4 December 2014, art. 12, second paragraph: after a collective dismissal the undertaking may not use agency workers for manual-worker functions for six months","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-8948372cbdd1714f4734e43e","quote":"Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag."},{"id":"e2","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e3","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-eddb7dfe007bab49258fe4d4","quote":"- \"arbeiders\" : de arbeiders en arbeidsters;"},{"id":"e4","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-502fe3da9537254ce449a857","quote":"Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :"},{"id":"e5","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :"},{"id":"e6","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt."},{"id":"e7","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-2eddfc6f108e84c0434cd3f5","quote":"In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden."},{"id":"e8","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-f5954f81477001ba9dd045d4","quote":"Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014"},{"id":"e9","sourceId":"pc124-agency-work-binding-2015-10-26","passageId":"p-3dc95ee99b1598d91ac941d2","quote":"Inhoudstafel van 24 november 2015"},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"An undertaking that falls under Joint Committee 124 (construction) in which a collective dismissal took place, for agency work done by manual workers (arbeiders and arbeidsters). Art. 1 limits the agreement to PC 124 employers and the manual workers they employ.","evidenceIds":["e1","e2","e3"]},"action":{"text":"May not use agency workers for manual-worker functions, not even in the three cases in which art. 3 of the agreement otherwise permits agency work (lk-4833cb9e-c86b-4e86-b635-ad0bf33e50f5).","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Consequence of a breach (art. 15): the agency contract ends, the agency worker and the user are bound by an open-ended employment contract, and the user may not use agency work for 12 months.","evidenceIds":["e5","e6","e7"]}],"exceptions":[{"text":"Agency work in white-collar functions is not covered by this ban of the PC 124 agreement (art. 1); the general rules of the Act of 24 July 1987 and of national agreement no. 108 apply to it.","evidenceIds":["e2"]}],"timing":[{"text":"Within a period of six months following the collective dismissal.","evidenceIds":["e1"]}],"quantities":[{"text":"Six months.","evidenceIds":["e1"]}],"limitations":["Read in the archived Gazette text of the royal decree of 26 October 2015 that makes the agreement generally binding. Later amendments of the agreement were not verified.","The article does not say from which moment of a collective dismissal the six months run, and does not define collective dismissal. Both are UNKNOWN here.","The agreement does not mention white-collar functions. That it does not cover them follows from its art. 1, which names only PC 124 employers and the manual workers they employ. National agreement no. 108, art. 7, § 4 and art. 11, speak of undertakings under PC 124 without that limit; whether they also reach agency work in white-collar functions there is not settled by the texts.","Split on 24 December 2026 from lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d; this record states only the ban after a collective dismissal.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"LEGISLATION","relationships":[{"type":"SPLIT_FROM","target":"lk-ae6219ed-7174-4c30-9f2a-d7c5bb5dc21d","evidenceIds":["e1"],"note":"Atomic successor: the ban after a collective dismissal."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-11-24","evidenceIds":["e8","e9","e10","e11"],"note":"The PC 124 agreement of 4 December 2014 starts on 1 October 2014 (art. 17), but the royal decree making it generally binding was published on 24 November 2015 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year. All parts taken from this agreement (arts. 1, 3, 12 and 15) share this start. The organisations that signed it and their members were bound from 1 October 2014."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-b8a1565d-56d8-401f-b010-ab69549d513a

- inputSha256: `bf079d64c5f296eb9b76d04acc9656cd11fa35cac6e9ecbee189bb537450f540`
- dependencyDigests: `{}`
- passages: pc124-barema-b-2026-02-01/p-41f9bc2b728af4408dbd4550 (cited), pc124-barema-b-2026-02-01/p-79957891e2a623ed46d076e8 (cited), pc124-barema-b-2026-02-01/p-82bf36008540b385a5f796e3 (cited), pc124-barema-b-2026-02-01/p-9bcba660b8f3d47691ad240b (context), pc124-barema-b-2026-02-01/p-a9b4e5aecc6b478bdba86f78 (context), pc124-barema-b-2026-02-01/p-48f594680d0669478015a577 (cited), pc124-barema-b-2026-02-01/p-ba363d14391a0769709a6175 (context), pc124-barema-b-2026-02-01/p-f3e75c22e84083708091b13a (cited), pc124-barema-b-2026-02-01/p-954638b85775d01466dce50e (context), pc124-barema-b-2026-02-01/p-591cf406484acf078e008459 (context), pc124-barema-b-2026-02-01/p-673198e057bcd65bd5d3cbc9 (cited), pc124-barema-b-2026-02-01/p-6c8d051bd67bc89e2621d178 (context), pc124-barema-b-2026-02-01/p-793f29a23ca0b6beb7460cdb (cited), pc124-barema-b-2026-02-01/p-6574bb8cbbcff977c408477c (context), pc124-barema-b-2026-02-01/p-6edce93f855e1fdfea07fdec (context), pc124-barema-b-2026-02-01/p-a97418fae241b67ae94f16ab (cited), pc124-barema-b-2026-02-01/p-6c80dcf120b61694b61a7f09 (context), pc124-barema-b-2026-02-01/p-bf08a80364551377f3d64ce0 (context), pc124-barema-b-2026-02-01/p-97c45b44e5d9cad22459afb5 (cited), pc124-barema-b-2026-02-01/p-ec913d022a68deec6a3f4a41 (context), pc124-barema-b-2026-02-01/p-b021eeb544e287aacd4e1067 (cited), pc124-barema-b-2026-02-01/p-8916542a499a0ed487181ae2 (context), pc124-travel-cao-2019-binding-2020-09-06/p-d7f0a0db5d684e3ca911dec5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-e44829585be2fbef060941d4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-4aea565dda6372420894a8dd (cited), pc124-travel-cao-binding-2024-09-01/p-f10d37be0057b8e753a4cd24 (context), pc124-travel-cao-binding-2024-09-01/p-6891b8ffff0f71a68f016629 (cited), pc124-travel-cao-binding-2024-09-01/p-c9161992e2d90cd627b15edb (cited), pc124-travel-cao-2019-binding-2020-09-06/p-c40548867028329640005dea (cited), pc124-travel-cao-2019-binding-2020-09-06/p-cced9b5fcab7ed9996a0ea7d (context), pc124-travel-cao-2019-binding-2020-09-06/p-85a59317d3973ab6969be3e4 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-64c733c503a868bb4f127292 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-954001785c527da755c820e5 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8f1e22026bff8b2811e48e85 (context), pc124-travel-cao-2019-binding-2020-09-06/p-e039303bf87e4359f6a75525 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-8aa3cbef3ac35284d294b7b9 (context), pc124-travel-cao-binding-2024-09-01/p-764f2e088b03c8b93b717d9d (context), pc124-travel-cao-binding-2024-09-01/p-ec08af7588c73f51f927e13e (cited), pc124-travel-cao-binding-2024-09-01/p-c35d901a488c4c48d9861cb4 (context), pc124-cao-2026-02-05-travel/p-5b1e1b74edfb9dc667719693 (context), pc124-cao-2026-02-05-travel/p-06bbf511c15d67ac256e6d15 (cited), pc124-cao-2026-02-05-travel/p-3de8125b7bcca19d74ec9788 (context), pc124-cao-2026-02-05-travel/p-b408f177a0c7fc3829e14a26 (context), pc124-cao-2026-02-05-travel/p-d8aa833bce7307c9268be136 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-b89727b6d49ff2e7e3191202 (cited), pc124-travel-cao-2019-binding-2020-09-06/p-07202676326dc00d245a7580 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-b8a1565d-56d8-401f-b010-ab69549d513a","kind":"financial","title":"PC 124 scale B from 1 February 2026: daily mobility allowance for passenger, driver alone and driver of personnel; not for cyclists, who receive a bicycle allowance instead","actor":{"text":"PC 124 employer of manual workers, or of young people employed under a contract in a dual learning scheme (art. 1 of the travel CAO), travelling by other means (scale B), for a worker who is a passenger, a driver alone, or a driver transporting personnel, as those categories are defined in art. 5 of the travel CAO of 30 September 2019 (see conditions). Not for a worker who travels by bicycle (see exceptions).","evidenceIds":["e1","e2","e14","e15","e19","e18","e22","e24"]},"action":{"text":"Scale B columns 3-5 give a daily mobility allowance (montant par jour / bedrag per dag) for passenger, driver alone and driver of personnel, by actual total daily distance, subject to the exceptions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For 1 to 9 km the passenger and driver-alone amounts carry an asterisk; the extracted table contains no footnote explaining it.","evidenceIds":["e3","e13","e4"]},{"text":"\"Driver alone\" applies only to a worker who, at the employer's request, travels alone to the site in a company vehicle and for whom no collective transport is possible (art. 5 § 4 of the travel CAO of 30 September 2019, with the table replaced from 1 September 2023 by the CAO of 26 June 2023: EUR 0.1000 per km up to 59 km).","evidenceIds":["e15","e16","e17"]},{"text":"A driver who carries no staff and does not meet those conditions receives the \"passenger\" amount (art. 5 § 6).","evidenceIds":["e18"]},{"text":"\"Driver of personnel\" applies to a worker who carries staff to and from the workplace outside working hours in a vehicle provided by the employer: EUR 0.1579 per kilometre actually travelled, from the first kilometre (art. 5 § 5).","evidenceIds":["e19","e20"]},{"text":"The mobility allowance is due for all kilometres actually travelled only where the actual total daily distance is at least 10 km (art. 5 § 1).","evidenceIds":["e21"]},{"text":"The provisions on the mobility allowance also apply to young people employed under a contract in a dual learning scheme (art. 1, third paragraph, of the 2019 agreement). The text extends only the mobility allowance to them, not the reimbursement of travel costs.","evidenceIds":["e22"]},{"text":"The \"passenger\" amounts are those of art. 5, § 3: they also apply to workers who travel by their own means other than the train, except cyclists (see exceptions).","evidenceIds":["e23"]},{"text":"Where the employer provides a vehicle for the journeys, the mobility allowance is due over the whole route, including any journey between the home and the pick-up point (art. 2, § 2).","evidenceIds":["e28"]},{"text":"A driver who, on the employer's instruction, carries staff to and/or from the workplace in a vehicle of the employer receives the \"driver of personnel\" amount for the whole ride, also for the part driven alone. Existing expense allowances that are at least equivalent remain in force (art. 5, § 5).","evidenceIds":["e29","e30"]}],"exceptions":[{"text":"A worker who travels by bicycle receives a bicycle allowance instead of this mobility allowance and of the refund of travel costs (art. 6, in the wording in force from 1 September 2023; the replacement of art. 6 from 1 October 2026 by the agreement of 5 February 2026, for which no binding royal decree is archived, keeps this rule). The amounts are in lk-1983b488-67dc-458e-af80-61a4e74a59df.","evidenceIds":["e24","e25","e26","e27"]},{"text":"Travel by train: the daily mobility allowance is EUR 0.0870 per km (art. 5, § 2; scale A, lk-5309b0e4-be5c-462b-ac73-1713538c8623), not an amount of this scale. When a worker uses several means of transport, the part by train is calculated under scale A and the part by other means under scale B, and the two amounts are added (art. 4).","evidenceIds":["e31","e32"]}],"quantities":[{"text":"Examples (passenger / driver alone / driver of personnel, EUR per day): 10 km 0.6190 / 1.0000 / 1.5790; 30 km 1.8570 / 3.0000 / 4.7370; 80 km 5.6000 / 8.6800 / 12.6320; 110 km 7.9640 / 12.2100 / 17.3690; 160 km 13.0880 / 19.3440 / 25.2640; 190 km 15.5420 / 22.9710 / 30.0010; 230 km 19.4120 / 28.4280 / 36.3170; 280 km 24.3040 / 35.3080 / 44.2120; 310 km 26.9080 / 39.0910 / 48.9490.","evidenceIds":["e4","e5","e6","e7","e8","e9","e10","e11","e12"]},{"text":"Researcher arithmetic on the rows checked, not stated in the source: driver of personnel is EUR 0.1579 per km throughout; passenger and driver-alone per-km rates rise by distance band (e.g. 0.0619 and 0.1000 per km up to at least 30 km; about 0.0868 and 0.1261 per km at 280-310 km).","evidenceIds":["e3","e5","e12"]}],"limitations":["Research package rq-fc08fc50331fdc1912458ccf324efcfe; row 9 and row 10 (e4, e13) are from context passage p-79957891e2a623ed46d076e8. The source is a copy published by a signatory union (ABVV Algemene Centrale), authority SECONDARY; the underlying deposit and any royal decree making the scales binding are not in this source. The source page states the scales are issued under the PC 124 travel CAO of 30 September 2019 (made generally binding by the royal decree of 6 September 2020, Gazette of 7 October 2020, archived as source pc124-travel-cao-2019-binding-2020-09-06); conditions for entitlement (who receives which allowance, driver categories, 10 km rules, mode of transport) are in that CAO, not in the table.","Table geometry checked against pdftotext -layout output (five columns, see the scale B refund proposition). The meaning of the asterisk on rows 1-9 (passenger and driver alone) is not explained in the archived file; the file has no footnote. Art. 5, § 1, of the travel CAO of 30 September 2019 (archived in the binding royal decree, source pc124-travel-cao-2019-binding-2020-09-06, passage p-64c733c503a868bb4f127292) makes the mobility allowance due for all kilometres only where the actual total daily distance is at least 10 km, so the asterisked amounts for 1-9 km are probably not owed; that the asterisk means this is an inference, not stated in the source; the scale B annexed to the earlier travel CAO of 12 June 2014 (pc124-cao-2014-06-12-travel-costs, passage p-c36141a460258fe6960ebc1a) explains the same asterisk on the passenger amounts for 1-9 km as 'not applicable if the actual total distance per day is less than 10 km'. The driver-of-personnel amounts carry no asterisk, and art. 5, § 5, sets them from the first kilometre; how that relates to § 1 is not stated.","Which allowance a worker receives is governed by art. 5 of the travel CAO (see conditions), not by this table; in art. 5 the amending CAO of 26 June 2023 replaces only the § 4 table, and that of 5 February 2026 changes nothing. The deposited text of the agreement of 5 February 2026 (pc124-cao-2026-02-05-travel, arts. 3 and 6) adds to art. 1 that, from 1 January 2026, journeys to and from the place where planned winter training is given also give rise to the travel interventions, including this mobility allowance (see lk-3d1e5e0a-e48b-4dbd-bf2b-07c8f33c3a47); no royal decree making that agreement generally binding is archived. Amounts valid from 1 February 2026 in a secondary-source copy; later indexation not verified. Flie computes no pay. No executable rule; empty collections do not imply absence."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"indemnité de mobilité / mobiliteitsvergoeding"},{"id":"e2","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel"},{"id":"e3","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"1,0000 7,1500 0,0619* 0,1000* 0,1579"},{"id":"e4","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-79957891e2a623ed46d076e8","quote":"10,0000 16,8000 0,6190 1,0000 1,5790"},{"id":"e5","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-82bf36008540b385a5f796e3","quote":"30,0000 28,5000 1,8570 3,0000 4,7370"},{"id":"e6","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-48f594680d0669478015a577","quote":"80,0000 56,0000 5,6000 8,6800 12,6320"},{"id":"e7","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-f3e75c22e84083708091b13a","quote":"110,0000 69,0000 7,9640 12,2100 17,3690"},{"id":"e8","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-673198e057bcd65bd5d3cbc9","quote":"160,0000 94,0000 13,0880 19,3440 25,2640"},{"id":"e9","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-793f29a23ca0b6beb7460cdb","quote":"190,0000 107,0000 15,5420 22,9710 30,0010"},{"id":"e10","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-a97418fae241b67ae94f16ab","quote":"230,0000 126,0000 19,4120 28,4280 36,3170"},{"id":"e11","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-97c45b44e5d9cad22459afb5","quote":"280,0000 151,0000 24,3040 35,3080 44,2120"},{"id":"e12","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-b021eeb544e287aacd4e1067","quote":"310,0000 154,0000 26,9080 39,0910 48,9490"},{"id":"e13","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-79957891e2a623ed46d076e8","quote":"9,0000 16,1500 0,5571* 0,9000* 1,4211"},{"id":"e14","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen"},{"id":"e15","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e44829585be2fbef060941d4","quote":"§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :"},{"id":"e16","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :"},{"id":"e17","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-6891b8ffff0f71a68f016629","quote":"0 tot/à 59 km 0,1000 EUR"},{"id":"e18","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-c40548867028329640005dea","quote":"§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding \"passagier\" zoals bepaald in § 3."},{"id":"e19","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever"},{"id":"e20","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer."},{"id":"e21","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-64c733c503a868bb4f127292","quote":"Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers."},{"id":"e22","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-e039303bf87e4359f6a75525","quote":"De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren."},{"id":"e23","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-d7f0a0db5d684e3ca911dec5","quote":"§ 3. Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd"},{"id":"e24","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-c9161992e2d90cd627b15edb","quote":"De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst."},{"id":"e25","sourceId":"pc124-travel-cao-binding-2024-09-01","passageId":"p-ec08af7588c73f51f927e13e","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023."},{"id":"e26","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-06bbf511c15d67ac256e6d15","quote":"verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à\nplaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais\nde mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité"},{"id":"e27","sourceId":"pc124-cao-2026-02-05-travel","passageId":"p-d8aa833bce7307c9268be136","quote":"werking op 1 oktober 2026."},{"id":"e28","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-b89727b6d49ff2e7e3191202","quote":"Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject."},{"id":"e29","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"ontvangt de mobiliteitsvergoeding \"chauffeur\" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt."},{"id":"e30","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-4aea565dda6372420894a8dd","quote":"Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht."},{"id":"e31","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-954001785c527da755c820e5","quote":"§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS."},{"id":"e32","sourceId":"pc124-travel-cao-2019-binding-2020-09-06","passageId":"p-85a59317d3973ab6969be3e4","quote":"moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld."},{"id":"e33","sourceId":"pc124-barema-b-2026-02-01","passageId":"p-41f9bc2b728af4408dbd4550","quote":"Nieuw barema geldig vanaf 1 februari 2026"}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-02-01","evidenceIds":["e33"],"note":"The PC 124 scale sheet says that scale B applies from 1 February 2026. The sheet is a secondary copy, not the agreement itself. The rules of the travel agreement are older: 1 December 2019 for most and 1 September 2023 for the driver-alone table and the bicycle rule. Art. 6 on the bicycle allowance is replaced from 1 October 2026, but the rule stated here stays the same."},"applicationUntil":{"status":"UNKNOWN","note":"No end date in the archived text; a later scale was not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-9c22cd0e-38b7-4367-9da8-55d17be233e9

- inputSha256: `851338bc2efb284c48b8cc5bffca9ec4ac644b88f0b93460690424f5154594d0`
- dependencyDigests: `{}`
- passages: pc124-basic-safety-cao-binding-2023-02-17/p-abb01d0f12b8298090ad777c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-54e9b07bb94761a21a63fa0b (cited), pc124-basic-safety-cao-binding-2023-02-17/p-8ac3abfd0ba41c0e74324dbd (cited), pc124-basic-safety-cao-binding-2023-02-17/p-be96b5989740ebfad73651cb (cited), pc124-basic-safety-cao-binding-2023-02-17/p-c7980e7aac062f34d613907a (context), pc124-basic-safety-cao-binding-2023-02-17/p-e9ec1e765e8492caca75ca2b (context), pc124-basic-safety-cao-binding-2023-02-17/p-16f45454e1bbba0147a397d8 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-073fd42fb36d3093f47ed18f (context), pc124-basic-safety-cao-binding-2023-02-17/p-a43633d23f1dcaf078e8eba9 (context), pc124-basic-safety-cao-binding-2023-02-17/p-7ef5f5aecb9df77b3b37590c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-cafe608f19836975f51d89ce (context), pc124-basic-safety-cao-binding-2023-02-17/p-08546f96345aea0ace976af8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-3e3e7cc14ac054ace4ce94e7 (cited), pc124-basic-safety-cao-binding-2023-02-17/p-3e5edb304551f208e3752f96 (context), pc124-cao-2022-05-12-basic-safety/p-23ba29215566651968521fb0 (context), pc124-cao-2022-05-12-basic-safety/p-b14f8248f188cd10de314836 (cited), pc124-cao-2022-05-12-basic-safety/p-069cab15d631b3b09edfecee (context), pc124-basic-safety-cao-binding-2023-02-17/p-c97fa6069e0c752861bd8cb8 (context), pc124-basic-safety-cao-binding-2024-02-21/p-e93b822744bb31839a0ecbea (context), pc124-basic-safety-cao-binding-2024-02-21/p-c3964d893c86fb56cd8f344a (cited), pc124-basic-safety-cao-binding-2024-02-21/p-f9a7648cdb89092beb297a46 (cited), pc124-basic-safety-cao-binding-2024-02-21/p-c08b3b04c5ff1bf98a1fe0d0 (cited), pc124-safety-cao-binding-2026-09-03/p-01bdb63b39dc6afd25f4a582 (context), pc124-safety-cao-binding-2026-09-03/p-fce8c08416647bd6887a55cc (cited), pc124-safety-cao-binding-2026-09-03/p-2b788659ecdcd1bef4cfc351 (context), royal-decree-2001-01-25/p-919cede66e6cf5a677f21423 (context), royal-decree-2001-01-25/p-c991d05c6ff8dd53b9f60246 (cited), royal-decree-2001-01-25/p-7d9f59110285e28a51b491d7 (cited), royal-decree-2001-01-25/p-17981b81b30bf843149fd866 (context), pc124-basic-safety-cao-binding-2024-02-21/p-6ee794f8fcc2a2ba34ab52df (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-224633bbed8d3ab9f5692e2f (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (context), royal-decree-2001-01-25/p-b9ec8569322046c04afae798 (context), royal-decree-2001-01-25/p-7aa60028a47ea8f1f503c0e7 (cited), royal-decree-2001-01-25/p-690f0c25662182ebc683aafa (context), pc124-safety-cao-binding-2026-09-03/p-5dabd3bbccf46c2a792afb9f (context), pc124-safety-cao-binding-2026-09-03/p-c5490138f5b76d2b59951341 (cited), pc124-safety-cao-binding-2026-09-03/p-49ad5a807ce57d98bbe5bb28 (context), pc124-safety-cao-binding-2026-09-03/p-09950557de83032859c83924 (cited), pc124-safety-cao-binding-2026-09-03/p-580f556e467b26436cc9acf9 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-9c22cd0e-38b7-4367-9da8-55d17be233e9","kind":"exception","title":"PC 124 basic safety CAO art. 7: training followed in another EU country — VCA or attested content assimilated; otherwise training, on temporary or mobile sites if possible before the work starts, and in any case within one month of starting on site","actor":{"text":"Manual worker of a PC 124 employer who followed basic safety training in another EU member state.","evidenceIds":["e1","e2","e12"]},"action":{"text":"The foreign training is assimilated to the CAO training if it led to a valid VCA certificate (with proof), or, without VCA, if it covered the listed prevention topics (14 items, including risk analysis before work, work at height and emergency procedures) and this is attested by the recognised trainer, the umbrella body or a prevention institute of the EU country where the worker usually works, with proof submitted.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"In every case the employer makes sure, before the worker is put to work on the site, that the worker has received and understood the necessary information on the risks and prevention measures of temporary or mobile sites, and can show this (royal decree of 25 January 2001, art. 50bis § 4). The month for the training does not postpone this duty.","evidenceIds":["e22"]}],"exceptions":[{"text":"If the foreign training is not assimilated under § 1 or § 2 (§ 2 conditions not met, or proof not submitted), a CAO-compliant basic safety training, given under art. 4 or art. 5 depending on the site, must be followed within the month after the start of employment on a construction site; on temporary or mobile sites the statutory rule requires it earlier if possible (see timing). Art. 7 § 3 adds a third trigger, worded in Dutch \"wanneer een van de door artikel 6 van deze overeenkomst voorziene gelijkstellingen niet kan worden ingeroepen\" and in French \"qu'une des dispenses prévues par l'article 6 de cette convention ne peut être invoquée\", joined to the other two with \"of\"/\"ou\". The wording of this third trigger is ambiguous and the record does not decide it. Reading A: training is due as soon as any one art. 6 equivalence cannot be invoked. Reading B: training is due only when no art. 6 equivalence can be invoked at all. Consequence under reading A: a worker who proves one art. 6 equivalence but cannot invoke another must still follow the training within the month. Consequence under reading B: that worker need not, and training is due only if none of the equivalences can be invoked. The text itself does not say which reading applies; the record gives no preference. See the limitations; Flie sets no behaviour that depends on either reading.","evidenceIds":["e8","e13","e14","e9","e7","e18"]},{"text":"Art. 6, to which § 3 refers, was amended by the CAO of 14 September 2023: the third equivalence is now at least 5 years' experience in the construction sector in the last 10 years (formerly the last 15), and from 15 April 2023 workers who met only the old condition must follow a basic safety training.","evidenceIds":["e15","e16"]},{"text":"Employers established in another EU member state: the statutory training duty of art. 50bis §§ 1 to 3 does not apply to their workers if they can show that comparable basic-safety-training conditions for temporary or mobile sites set in another member state are met (art. 50septies; lk-b7ccb7bb-01bd-439c-be10-0a6babf09d01).","evidenceIds":["e23"]}],"timing":[{"text":"In that case the training must be followed within the month after the start of employment on a construction site (art. 7 § 3). That month is only the outer limit for work on a temporary or mobile site: since 15 April 2023 the contractor must give its worker the basic safety training if possible before the work on the site starts, and in any case within one month after it started (royal decree of 25 January 2001, art. 50bis § 3; lk-79448326-cb1b-4a88-9693-aeafd60330cd).","evidenceIds":["e7","e18","e19"]},{"text":"For sector entrants art. 8 of the CAO, as amended from 15 April 2023, sets the same order: if possible before the work starts, and in any case within the month (lk-a670ca14-5318-49a0-8a91-bf5046f3ce73). Students employed on Saturdays have their own period of 5 working days (art. 8bis; lk-fafd84eb-d939-435e-84af-d1551e2fb517).","evidenceIds":["e20","e21"]},{"text":"CAO in force 1 April 2022 (binding royal decree of 17 February 2023).","evidenceIds":["e10","e11"]},{"text":"The CAO of 12 May 2022 was later extended by a new chapter IVbis (arts. 11/1 to 11/3) through the CAO of 19 March 2026, in the royal decree of 3 September 2026; it makes a periodic refresher of the training compulsory (lk-f9fe26b9-3e07-4475-a3d3-9d41704b7209).","evidenceIds":["e17"]}],"limitations":["Research package rq-62b060c8e763d287cede15fa0015f2e7 (art. 7 §§ 2-3); art. 7 § 1 (e1) is a context passage outside the package. Only four of the 14 listed topics are quoted; the full list is in the passage. The CAO of 12 May 2022 (174204/CO/124) was made generally binding by the royal decree of 17 February 2023 (archived Gazette text, source pc124-basic-safety-cao-binding-2023-02-17); the CAO states entry into force on 1 April 2022 (art. 12). The archived Gazette page gives publication on 24 April 2023. The register notes binding effect from 24 April 2022 (Act of 5 December 1968, art. 32); that date was not verified here.","The CAO was amended by the CAO of 14 September 2023 (binding royal decree of 21 February 2024, in force 15 April 2023) and by the CAO of 19 March 2026 (binding royal decree of 3 September 2026: periodic refresher training), and the CAO of 26 June 2023 on working-time organisation adds an art. 8bis for Saturday students. LR5 improvement 2026-12-10: the 2023 amendment replaces the third art. 6 equivalence (experience) by \"5 years' experience in the construction sector in the last 10 years\" instead of the last 15 (e15), and from 15 April 2023 workers who met only the old 5-in-15 condition must follow a basic safety training (e16); art. 6 as quoted in e14 therefore no longer applies its third indent as originally worded. The amending articles of the 2026 decree only add a new chapter IVbis (arts. 11/1 to 11/3, e17); the 2026 decree was not read for any other change to art. 7, and the 2023 agreement, as annexed to the 2024 decree, amends arts. 4, 6, 8 and 14 of the CAO, not art. 7.","Statutory basis outside the CAO: arts. 50bis to 50septies of the royal decree of 25 January 2001 on temporary or mobile construction sites (inserted by the royal decree of 7 April 2023, in force 15 April 2023) set a general basic-safety-training duty; the CAO is sector-specific. Flie may record certificate status and dates for advice only; it does not decide equivalence or block a worker. No executable rule; empty collections do not imply absence.","Relevant to posted workers (Limosa context), but posting rules and the applicable sector conditions for posted workers were not verified here. The wording of art. 7 § 3 itself was not adapted to the royal decree of 7 April 2023; the earlier statutory moment (training before the work if possible) applies next to it on temporary or mobile sites. The royal decree is read in the archived consolidated text of 18 April 2023; later amendments were not verified.","LR5 improvement 2026-12-10: the interpretation of art. 7 § 3 is unresolved. The Dutch text reads \"een van de ... gelijkstellingen niet kan worden ingeroepen\" and the French text \"qu'une des dispenses ... ne peut être invoquée\" (the French uses \"dispenses\", exemptions, where the Dutch uses \"gelijkstellingen\", equivalences). Both versions are equally ambiguous on the point: each can be read as \"any one cannot be invoked\" (reading A) or as \"none can be invoked\" (reading B). The earlier text of this record adopted the literal \"or\" as the logic and is withdrawn as a statement of the law. The company's administrator decides, after consulting its own advisor (D-047877e9); Flie shows both readings, records the company's own value as unvalidated, never claims compliance because of it and never blocks a worker on it. No Flie behaviour is set by this record.","LR5 improvement 2026-12-10: an argued preference for reading B (based on the structure of arts. 6 and 7) was removed from the exception text; the two readings of art. 7 § 3 and the practical consequence of each are now stated side by side without preference, and the French wording is no longer described as identical to the Dutch. The legal content is unchanged: the point stays unresolved.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from pc124-basic-safety-cao-binding-2023-02-17 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"jurisdiction":"BE","regulatoryIds":["REG-1f24a830-60a9-4314-9290-4bfaa728e3d2","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-54e9b07bb94761a21a63fa0b","quote":"Art. 7. § 1. Wanneer de basisveiligheidsopleiding in een ander Europese Unie-land is gevolgd, wordt deze gelijkgesteld met de in het kader van deze overeenkomst georganiseerde opleiding indien deze heeft geleid tot een geldig VCA-certificaat en daarvan een bewijs wordt voorgelegd."},{"id":"e2","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-8ac3abfd0ba41c0e74324dbd","quote":"§ 2. Wanneer een basisveiligheidsopleiding in een ander Europese Unie-land niet heeft geleid tot een VCA-certificaat, moet deze opleiding de deelnemers de nodige basiskennis en -vaardigheden bezorgen inzake preventie en bescherming op bouwplaatsen, meer bepaald in verband met :"},{"id":"e3","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-8ac3abfd0ba41c0e74324dbd","quote":"- het belang van risicoanalyse voor aanvang van werken;"},{"id":"e4","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-8ac3abfd0ba41c0e74324dbd","quote":"- de noodzakelijke preventiemaatregelen bij het uitvoeren van werkzaamheden op hoogte;"},{"id":"e5","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-8ac3abfd0ba41c0e74324dbd","quote":"- de noodprocedures op de bouwplaats;"},{"id":"e6","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-8ac3abfd0ba41c0e74324dbd","quote":"Wanneer deze voorwaarden zijn geattesteerd door de erkende opleider die de opleiding heeft verstrekt of door het overkoepelend orgaan of door een preventie-instituut in het Europese Unie-land waar de werknemer gewoonlijk werkzaam is, en daarvan een bewijs is voorgelegd, wordt deze opleiding gelijkgesteld met een door deze overeenkomst georganiseerde opleiding."},{"id":"e7","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-be96b5989740ebfad73651cb","quote":"moet een basisveiligheidsopleiding die voldoet aan de voorwaarden van deze overeenkomst door de werknemer worden gevolgd binnen de maand die volgt op het begin van de tewerkstelling op een bouwplaats."},{"id":"e8","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-be96b5989740ebfad73651cb","quote":"§ 3. Wanneer de in een ander land van de Europese Unie gevolgde basisveiligheidsopleiding niet voldoet aan de door § 2 van dit artikel bepaalde voorwaarden of wanneer het bewijs daarvan niet is voorgelegd of wanneer een van de door artikel 6 van deze overeenkomst voorziene gelijkstellingen niet kan worden ingeroepen,"},{"id":"e9","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-be96b5989740ebfad73651cb","quote":"Naargelang het geval wordt deze basisveiligheidsopleiding verstrekt volgens de regels van artikel 4"},{"id":"e10","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-16f45454e1bbba0147a397d8","quote":"Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022"},{"id":"e11","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-7ef5f5aecb9df77b3b37590c","quote":"Zij treedt in werking op 1 april 2022."},{"id":"e12","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-3e3e7cc14ac054ace4ce94e7","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen."},{"id":"e13","sourceId":"pc124-cao-2022-05-12-basic-safety","passageId":"p-b14f8248f188cd10de314836","quote":"qu'une des dispenses prévues par l'article 6 de"},{"id":"e14","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :"},{"id":"e15","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c3964d893c86fb56cd8f344a","quote":"O \"ze in de afgelopen 10 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan, of\"."},{"id":"e16","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-f9a7648cdb89092beb297a46","quote":"Vanaf 15 april 2023 moeten de arbeiders tewerkgesteld in bedrijven, bedoeld in artikel 1, die aan de voorwaarden van de oude 3de bullet voldeden (5 jaar binnen 15 jaar), maar niet aan de nieuwe voorwaarde (5 jaar binnen 10 jaar), een basisveiligheidsopleiding volgen."},{"id":"e17","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-fce8c08416647bd6887a55cc","quote":"Een nieuw hoofdstuk IVbis met de titel \"Verplichte opfrissing van de (basis)veiligheidsopleiding\" wordt toegevoegd aan de bovengenoemde collectieve arbeidsovereenkomst van 12 mei 2022."},{"id":"e18","sourceId":"royal-decree-2001-01-25","passageId":"p-c991d05c6ff8dd53b9f60246","quote":"§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de\nwerkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één\nmaand nadat deze werknemer de werkzaamheden heeft aangevat."},{"id":"e19","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>"},{"id":"e20","sourceId":"pc124-basic-safety-cao-binding-2024-02-21","passageId":"p-c08b3b04c5ff1bf98a1fe0d0","quote":"\"Vanaf 15 april 2023, zullen de sector intreders de basisveiligheidsopleiding gevolgd moeten hebben indien mogelijk vooraleer de werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.\"."},{"id":"e21","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-5564e5bcf0aaf1a7edf03b8c","quote":"moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023"},{"id":"e22","sourceId":"royal-decree-2001-01-25","passageId":"p-7d9f59110285e28a51b491d7","quote":"§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de\nbouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een\ntijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel\ndegelijk hebben ontvangen en begrepen.]1"},{"id":"e23","sourceId":"royal-decree-2001-01-25","passageId":"p-7aa60028a47ea8f1f503c0e7","quote":"tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt\nvoldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op\ntijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:\n1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun\nwerknemers;"},{"id":"e24","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-c5490138f5b76d2b59951341","quote":"Zij treedt in werking op 1 april 2026."},{"id":"e25","sourceId":"pc124-safety-cao-binding-2026-09-03","passageId":"p-09950557de83032859c83924","quote":"Publicatie van 28 september 2026"},{"id":"e26","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-04-01","evidenceIds":["e24","e25","e26","e17"],"note":"Latest start among the parts the record states: the compulsory periodic refresher (chapter IVbis, agreement of 19 March 2026), in force 1 April 2026; its binding royal decree was published on 28 September 2026, less than a year later (art. 32 of the Act of 5 December 1968). The main rule is older: art. 7 of the PC 124 agreement of 12 May 2022 starts on 1 April 2022, the changed arts. 6 and 8 and arts. 50bis and 50septies of the royal decree of 25 January 2001 on 15 April 2023, and art. 8bis for Saturday students on 1 July 2023. So art. 7 itself applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ef249b10-115b-424c-9502-a48d47669865

- inputSha256: `1316f085f19ae49a51b2281f4ab73913a9bc8de2f9d16ba24328f00f86bcfaa8`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-e5fcf6d48d2a7c74efde7579 (context), pc124-cao-2011-10-13-conditions/p-d3936c8a1bdd2e370c1b1b37 (cited), pc124-cao-2011-10-13-conditions/p-f1e6c10349f3f1f41e70674e (cited), pc124-cao-2011-10-13-conditions/p-87499f1d8f7595fc555fdee2 (context), pc124-cao-2014-06-12-worker-categories/p-3acc66e2a51a845db13ece8e (context), pc124-cao-2014-06-12-worker-categories/p-816e27f930a336af4d77439a (cited), pc124-cao-2014-06-12-worker-categories/p-7207cce3b408a1f752c3ca3c (cited), pc124-cao-2014-06-12-worker-categories/p-329bf2281c057d8c08e6b249 (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-96e003066a128ab2a4de4261 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-627ec4fcdbb885d3c86f02c3 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-9a63ae6a49cbc3c1df1ce297 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-17104f53c206fbaf2713a53e (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-22999a4469bac289f2390aff (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ba8afcf862e55dadc8dc80f5 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-13d771029f473ad6c454af37 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-ad5c41d5de691f84b0cb7a60 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-a76bfce169f3edcfbba54941 (context), pc124-cao-binding-2020-03-06-worker-categories-155214/p-97e942f67aa2d19acfc56197 (cited), pc124-cao-binding-2020-03-06-worker-categories-155214/p-0fea81d1ee1ffa7ef86d4108 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (context), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (cited), pc124-worker-categories-cao-binding-2015-04-10/p-ae9af0b546140dc8994fe9d5 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), pc124-worker-categories-cao-binding-2015-04-10/p-0f1e3e103e7956f293c9072e (cited), pc124-worker-categories-cao-binding-2015-04-10/p-6707a7a4d48794e1501d1322 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-a8bfbbfc7c06081c7f3e16f7 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef249b10-115b-424c-9502-a48d47669865","kind":"definition","title":"PC 124 lorry drivers: 18 tonnes or more payload, or 3 years' experience, assimilated to category III; ready-mixed concrete drivers category III from the start and IV after 1 year with the certificate (art. 11)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d3936c8a1bdd2e370c1b1b37","quote":"Les chauffeurs de véhicules automobiles de 18 ton-"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-d3936c8a1bdd2e370c1b1b37","quote":"nes et plus de charge utile sont assimilés à des ou-"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f1e6c10349f3f1f41e70674e","quote":"camions sont également assimilés à des ouvriers de"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-f1e6c10349f3f1f41e70674e","quote":"ais zij ten minste 3 jaren ervaring hebben."},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-816e27f930a336af4d77439a","quote":"Les chauffeurs de véhicules automobiles de 18 ton-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"camions sont également assimilés à des ouvriers de"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-7207cce3b408a1f752c3ca3c","quote":"als zij ten minste 3 jaren ervaring hebben."},{"id":"e8","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-627ec4fcdbb885d3c86f02c3","quote":"6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e16","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-17104f53c206fbaf2713a53e","quote":"BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849"},{"id":"e17","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-13d771029f473ad6c454af37","quote":"onder het nummer 155214/CO/124)"},{"id":"e18","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-97e942f67aa2d19acfc56197","quote":"Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve"},{"id":"e19","sourceId":"pc124-cao-binding-2020-03-06-worker-categories-155214","passageId":"p-0fea81d1ee1ffa7ef86d4108","quote":"1 september 2019."},{"id":"e20","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"Les chauffeurs de véhicules automobiles de 18 tonnes et plus de"},{"id":"e21","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e66567acab60cdc8a8565a3b","quote":"minste 3 jaar ervaring hebben."},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de\net/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud\nrémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :\nd’elles :"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,\nlaborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-\nmixer et de préposé aux pompes; bedienaar;\n- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar\naprès 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-\nl’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die\nLes nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden\nrience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan"},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-\ndès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens\nont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij\nexpérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één\nest réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van\nd’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor\nconducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of\nprofessionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-ae9af0b546140dc8994fe9d5","quote":"- dumpers diesel; - dieseldumpers;"},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0f1e3e103e7956f293c9072e","quote":"Sont également considérés comme des ouvriers de la catégorie IV : Worden eveneens beschouwd als arbeiders van de categorie IV :"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-6707a7a4d48794e1501d1322","quote":"- les opérateurs de goudronneuse sur camion avec rampe de - de bedienaars van teersproeimachines op vrachtwagen voor\nrépartition pour enduisage; bestrijking;"}],"actor":{"text":"Blue-collar drivers of motor vehicles employed by PC 124 employers.","evidenceIds":["e1","e5"]},"action":{"text":"Drivers of motor vehicles with a payload of 18 tonnes or more are assimilated to category III; drivers of other lorries are also assimilated to category III if they have at least 3 years' experience. Both rules are subject to the exceptions below.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e20","e21"]},"conditions":[{"text":"For drivers of other lorries: at least 3 years' experience (not required of concrete-mixer drivers in ready-mixed concrete work, see exceptions).","evidenceIds":["e4","e7","e23"]}],"exceptions":[{"text":"For workers who make or transport ready-mixed concrete, art. 11 of the same agreement sets its own grading: newcomers to the trade of concrete-mixer driver are category III from the start, whatever the payload; they are category IV after one year's experience in that trade if they have obtained the certificate of concrete-mixer driver and/or pump operator; newcomers who were not enrolled in the training for that certificate during their first year move to category IV automatically (see lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44).","evidenceIds":["e22","e23","e24"]},{"text":"Certain machines on wheels have their own rule in art. 9 (category IV): the operator of a listed machine of at least 50 hp, among them a diesel dumper, must (under point a, on structural-work undertakings) receive the category IV wage with at least two years' practice (one year after successful recognised training; see lk-d8834d9f-1065-4251-bc28-88b037e5f2a0), and operators of a tar sprayer mounted on a lorry for surface dressing count as category IV.","evidenceIds":["e25","e26","e27","e28"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e8","e9","e10","e11","e12","e13","e14"]},{"text":"The amendment of 30 September 2019 to the worker-categories agreement (155214/CO/124), in force 1 September 2019, was made generally binding by the royal decree of 6 March 2020 (Belgian Official Gazette of 13 May 2020); its only amending article (art. 3) adds an indent to art. 5 (category I A), so it leaves the drivers' rule (art. 8, category III, of the 2014 agreement) unchanged.","evidenceIds":["e15","e16","e17","e18","e19"]}],"quantities":[{"text":"Payload threshold 18 tonnes; experience threshold 3 years. Ready-mixed concrete drivers: category IV after 1 year (art. 11).","evidenceIds":["e2","e4","e7","e23"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","Drivers of commercial vehicles under 18 tonnes payload are category II A, save for the 3-year rule and the exceptions above (existing proposition lk-e6c17041-c675-454d-a202-c4d5122f36b8, from the 2011 royal decree text). Whether 'lorry' (vrachtwagen/camion) has a narrower meaning than 'commercial vehicle' was not analysed. The minimum hourly wages for each category are set by the wage-scale agreements and are not part of this proposition.","The 18-tonne sentence is in passages outside the assigned packages (2011 p-d3936c8a1bdd2e370c1b1b37, 2014 p-816e27f930a336af4d77439a) and is cited as context.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The effective date (1 July 2014) follows from applying art. 32 to the dates in the decree and the agreement. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. [Corrected 2026-12-11: the royal decree binding the amendment of 30 September 2019 is now archived; see the LR5 improvement line.] Amendments after 2022 were not searched for.","LR5 improvement 2026-12-11: the royal decree of 6 March 2020 (Gazette of 13 May 2020) making the amendment of 30 September 2019 (155214/CO/124) generally binding is archived as pc124-cao-binding-2020-03-06-worker-categories-155214 and was read; its art. 3 only amends art. 5 (category I A), so it does not touch the drivers' rule, and a timing entry quoting it was added. The action now also cites the generally binding wording in the annex to the royal decree of 10 April 2015 (p-e66567acab60cdc8a8565a3b, French and Dutch in two columns, so only contiguous fragments are quoted). The stale 'Still open' sentence was replaced.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Art. 8 also lists mixer-truck drivers ('bestuurders van mixer-wagen') among the category III trades. Art. 11 is read here as the specific rule for work with ready-mixed concrete; the agreement does not say when a mixer-truck driver would fall under art. 8 instead."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2014-07-01","evidenceIds":["e10","e12","e13","e14"],"note":"Start set by art. 15 of the agreement of 12 June 2014 on worker categories (123570/CO/124), which holds the rule (art. 8) and both exceptions (arts. 9 and 11). Its royal decree was published on 29 April 2015, less than a year later, so it binds generally from the same date (art. 32 of the Act of 5 December 1968). The drivers' rule of art. 8 already stood in the agreement of 13 October 2011. The archived amendments (155214, 157427 and 172483) change only arts. 5 and 6 and add art. 11bis."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a

- inputSha256: `bbdf9f5917e1f13ba74ea46ca13a58bc726eada201d2ad62d8cd3575c642f1d9`
- dependencyDigests: `{}`
- passages: pc124-cao-2014-06-12-working-time-organisation/p-3ba6f49fd6a07bba27b9ac7d (context), pc124-cao-2014-06-12-working-time-organisation/p-d447cf6b7daa9813f1402742 (cited), pc124-cao-2014-06-12-working-time-organisation/p-806bca6eb584aedca571d9e1 (cited), pc124-cao-2014-06-12-working-time-organisation/p-45152e490aad215039e3c6a2 (context), labour-act-1971/p-e680b244339027f674172ea0 (cited), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-c67069f03f4c64ca2eed270d (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-34a058fb3bd2964a419154f7 (context), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-ba5e042e084085cb3b25d937 (cited), pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06/p-bb4a46d57ffa38260883c5c8 (context), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-331e98202154f4e01629c650 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-e0ddf197ba9800c0ac6be6ce (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-fc12b9c569aa799b85f42eb4 (context), royal-decree-213-1983/p-14076ff1293f4eedae72d238 (context), royal-decree-213-1983/p-20dca576856104e5d0c74265 (cited), royal-decree-213-1983/p-e9fbc1d0454f447ff2b0bcef (context), labour-act-1971/p-51ce779de9f4a93954cf8def (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-abe90738442a7e1dcdafcbee (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-fdecc95ae80dc6e03d970048 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ad8134cffde1053909ca2b1b (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-267d9e455235e379c9137f5f (context), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (cited), labour-act-1971/p-eb6a6fa9842a591b0eed81f4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a","kind":"deadline","title":"PC 124: one-year recovery period for overtime runs 1 April-31 March, or 1 July-30 June for heating, ventilation, air-conditioning and sanitary installers; other periods for flexible schedules (Labour Act art. 20bis), hours under royal decree no. 213 and young workers","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-d447cf6b7daa9813f1402742","quote":"van 1 april tot 31 maart. 1 er avril au 31 mars."},{"id":"e3","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"inhaalperiode van één jaar vastgesteld van 1 juli tot annuelle de récupération est fixée du 1er juillet au"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• het aanleggen van installaties voor verwar- • de travaux d'installation de chauffage, de"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-806bca6eb584aedca571d9e1","quote":"• het aanleggen van sanitaire installaties • de travaux d'installations sanitaires."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders."},{"id":"e7","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e8","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-cf7e33d11324c9a35fd44088","quote":"10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e9","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie"},{"id":"e10","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e12","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e13","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e14","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-f193eaf0f2bf28465df842aa","quote":"Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren."},{"id":"e17","sourceId":"pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06","passageId":"p-ba5e042e084085cb3b25d937","quote":"In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode voor arbeiders tewerkgesteld aan de in artikel 1 geviseerde werken."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld."},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-e0ddf197ba9800c0ac6be6ce","quote":"De werkgever bepaalt begin en einde van deze periode in zijn L’employeur détermine le début et la fin de cette période dans son\ntoepassingsakte; indien hij dit nalaat, wordt de periode vastgesteld van acte d’application; à défaut, la période est fixée du 1er avril au\n1 april tot 31 maart van het volgende jaar. 31 mars de l’année suivante."},{"id":"e21","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"Naar keuze van de arbeider voor het einde van de betaalperiode waarin deze uren worden gepresteerd, kunnen inhaalrustdagen toegekend worden of kan een loontoeslag van 20 % per bijkomend uur toegekend worden."},{"id":"e22","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"De toekenning van inhaalrustdagen gebeurt in onderling overleg [3 binnen de twaalf maanden]3 volgend op de periode waarin deze grenzen werden overschreden, naar rato van één rustdag per acht bijkomend gepresteerde uren."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen."},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd)."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.\nDe werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-e680b244339027f674172ea0","quote":"1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;"},{"id":"e28","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-fdecc95ae80dc6e03d970048","quote":"Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-d4ab5a3e7943bd6840216d67","quote":"Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht."},{"id":"e31","sourceId":"royal-decree-213-1983","passageId":"p-20dca576856104e5d0c74265","quote":"<W 2021-12-12/11, art. 2, 015; Inwerkingtreding : 20-01-2022>"}],"actor":{"text":"PC 124 employers applying Art. 26bis of the Labour Act to overtime of their manual workers.","evidenceIds":["e1","e15"]},"action":{"text":"The recovery period for exceeding working time is one year, from 1 April to 31 March, subject to the exceptions below.","evidenceIds":["e1","e2"]},"conditions":[{"text":"For night workers (workers usually employed in a regime of Labour Act art. 38 § 4) the reference period can be extended to one year only by the King or by a collective agreement declared generally binding by the King. The PC 124 agreement of 12 June 2014 was made generally binding by the royal decree of 10 April 2015, so this condition is met from 6 May 2014 (see timing).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"The rest cannot always wait until the end of the year: at no moment in the reference period may the total working time exceed the permitted average for the weeks already elapsed by more than 143 hours, save a higher limit in a generally binding agreement (art. 26bis, § 1bis, of the Labour Act; see lk-55db2d4e-9368-4791-8cbd-e0f22d61e444; 280 hours for certain road works imposed at night, at weekends or on public holidays, see lk-2b2dca7a-afa3-4341-a868-e4bc8458612b).","evidenceIds":["e16","e17"]}],"exceptions":[{"text":"For companies whose activity is installing heating, ventilation and air-conditioning, or sanitary installations, the one-year recovery period runs from 1 July to 30 June.","evidenceIds":["e3","e4","e5"]},{"text":"Where the employer applies flexible schedules under art. 20bis of the Labour Act, the period for overtime under arts. 25 and 26 is the one set for those schedules by the collective agreement or the work rules (art. 26bis, § 1): a calendar year, unless another period of twelve consecutive months has been fixed (art. 20bis, § 1).","evidenceIds":["e18","e19"]},{"text":"In the sector regimes of 9 or 10 hours a day (agreement 78810/CO/124), the additional hours are recovered within the uninterrupted period of 12 months of art. 48, whose start and end the employer fixes in its accession document; only if it does not is the period 1 April to 31 March. See lk-d8f3e868-04ee-4855-a3bc-87dcdbce0232.","evidenceIds":["e20"]},{"text":"Additional hours worked under art. 7, § 1, of royal decree no. 213 of 26 September 1983 (up to 180 a year): the rest days are granted by mutual agreement within the twelve months that follow the period in which the limits were exceeded, unless the worker chose the 20% supplement instead of rest. See lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e.","evidenceIds":["e21","e22"]},{"text":"Other statutory periods in art. 26bis of the Labour Act (see lk-6540f0df-2a16-4299-956e-722ddb0b395c): for inventories and balance sheets (art. 22, 3°) the rest is given within thirteen weeks after the overrun (§ 2); for overtime under arts. 25 and 26, § 2, without flexible schedules under art. 20bis, up to 65 hours above the average may still be recovered within three months after the reference period, or a higher number or longer period set by the King (§ 3).","evidenceIds":["e23","e24"]},{"text":"No recovery under this period: voluntary overtime (art. 25bis) and work under art. 26, § 1, 1° and 2° (accidents, urgent work on machines) are left out of the average (art. 26bis, § 1), and so are, at the worker's request made before the end of the pay period, 91 hours a year under art. 25 or art. 26, § 1, 3° (art. 26bis, § 2bis), which a PC 124 company can raise to at most 143 hours by the accession procedure of the agreement of 12 June 2014 (art. 5, § 1).","evidenceIds":["e25","e26","e27","e28"]},{"text":"Young workers (minors aged 15 or over who are no longer in full-time compulsory schooling, art. 2 of the Labour Act) take the catch-up rest at once, before the end of the week that follows the week of the overtime, unless the official designated by the King allows a deviation (art. 33, § 1; see lk-9159858f-fae9-474e-9543-e38d9e618a83).","evidenceIds":["e29","e30"]}],"timing":[{"text":"1 April-31 March; 1 July-30 June for HVAC and sanitary installers; other periods in the cases listed under the exceptions.","evidenceIds":["e2","e3"]},{"text":"General binding force: the agreement (123050/CO/124) was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2014, more than a year before 6 May 2015, so it is generally binding on all PC 124 employers and workers within its scope (art. 31 of that Act) only from 6 May 2014.","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]}],"limitations":["Research package rq-ff0462c9bc79f542c754f2e974ac3b60. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 June 2014 on modernisation of labour law and working-time organisation, in force 1 January 2014 for an indefinite period (Art. 14 § 1); it was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 6 May 2015), archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 (see timing); later amendment of the articles cited (other than Art. 53bis, replaced in 2023) was not verified. The underlying statutory limits are in Art. 26bis of the Labour Act of 16 March 1971 (see existing proposition lk-55db2d4e-9368-4791-8cbd-e0f22d61e444 on art. 26bis §§ 1bis and 2bis).","LR5 improvement 2026-12-11: added the night-worker condition of Labour Act art. 26bis § 1 (sentence added by the Act of 4 December 1998, p-121770d601780853e9c32a7a). The agreement is generally binding from 6 May 2014 (royal decree of 10 April 2015, archived as pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10; see timing), so from that date the one-year period also applies to night workers.","Art. 6 § 1 (p-d447cf6b7daa9813f1402742) is outside the assigned passages and cited as context. How 'activity consists of' is determined for mixed companies was not analysed.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2022-01-20","evidenceIds":["e31","e7","e11","e14"],"note":"Latest start among the parts the record uses: the twelve-month period for rest days in art. 7, § 1, of royal decree no. 213 (Act of 12 December 2021, art. 2), in force 20 January 2022. The main rule is older: agreement 123050 of 12 June 2014 starts on 1 January 2014 and binds all PC 124 employers from 6 May 2014, one year before its royal decree was published. The 280-hour limit starts on 1 July 2019 and the 143-hour limit on 1 February 2017. The Act of 18 May 2026 repealed the third paragraph of art. 26bis, § 1bis, of the Labour Act from 1 April 2026; the quoted sentences did not change."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-fa755712-94ea-4aa6-a70c-e3400a200bcf

- inputSha256: `8c47a5f9dda6998c39a81b4c4a4fdba9e863f73f7303c49b81154b6ba652a88b`
- dependencyDigests: `{}`
- passages: pc124-cao-2023-06-26-working-time-organisation/p-c5a96c0153c34f6189fde5f2 (context), pc124-cao-2023-06-26-working-time-organisation/p-85244ef82725765788e7f837 (cited), pc124-cao-2023-06-26-working-time-organisation/p-05855a55006c11c994b3134c (context), pc124-cao-2023-06-26-working-time-organisation/p-e7ddbc5d0e4d0221750d8750 (cited), pc124-cao-2023-06-26-working-time-organisation/p-d7e5b08b518595318aebcd1b (cited), pc124-cao-2014-09-11-student-saturday-work/p-59bd38a22bc02cf974aaf1cd (context), pc124-cao-2014-09-11-student-saturday-work/p-3cb87b3b8dbfc86ed9efded3 (cited), pc124-cao-2014-09-11-student-saturday-work/p-c04d81409493c53a50f6ece7 (context), pc124-cao-2014-09-11-student-saturday-work/p-7501ccc4566278d7b99bb676 (cited), pc124-cao-2014-09-11-student-saturday-work/p-140dbe4cb05ef28e3466cd5e (cited), pc124-cao-2014-09-11-student-saturday-work/p-cf18eb95d7fe5f774b8531f3 (cited), pc124-cao-2014-09-11-student-saturday-work/p-189c3f2443bd948b13928702 (cited), pc124-cao-2014-09-11-student-saturday-work/p-737caa05983cc18140f14dab (cited), pc124-cao-2023-06-26-working-time-organisation/p-2a3a71b513e730ef08f43759 (cited), pc124-cao-2023-06-26-working-time-organisation/p-149e2b740d8f833b8d880bba (context), construction-works-act-1960/p-0c102377645fc933f9e8f671 (context), construction-works-act-1960/p-986609faabbe7913c762783c (cited), construction-works-act-1960/p-971950b6d9bd33b7075df9f9 (context), labour-act-2026-05-18/p-0e2672651bd0c1030ac0dcd7 (context), labour-act-2026-05-18/p-f3bbac31fd30bbde2ace9ece (cited), labour-act-2026-05-18/p-85e756603e1922d816b60b99 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2508c7e43975513fcf6270e4 (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-9afaa515fc4c689bd0e3cc7a (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-4ff111a395ef8108b12423c4 (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-1f72a6da27d5c68e8eb46933 (context), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-e2d5154369938452177b1a6f (cited), pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10/p-e948fc1dd49f57e764ab5dbd (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (context), pc124-basic-safety-cao-binding-2023-02-17/p-c97fa6069e0c752861bd8cb8 (context), pc124-basic-safety-cao-binding-2023-02-17/p-abb01d0f12b8298090ad777c (cited), pc124-basic-safety-cao-binding-2023-02-17/p-54e9b07bb94761a21a63fa0b (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-5564e5bcf0aaf1a7edf03b8c (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-19d76d8d6c7e89ed79ec3554 (cited), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-2041d9f2eef38fbfa6259bbb (context), pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25/p-170e5d5eb1ec0ea4b82c41d5 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-fa755712-94ea-4aa6-a70c-e3400a200bcf","kind":"exception","title":"PC 124 employers may employ students on Saturday by derogation from the Saturday construction-work ban (art. 53bis CAO 22 December 2005, replaced 2023); for minors subject to the extra rest day next to Sunday","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"Artikel 4. Artikel 53bis van de cao van 22"},{"id":"e2","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"\"Artikel 53bis. Bij afwijking van artikel4,2° van de"},{"id":"e3","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"wet van 6 april 1960 betreffende de uitvoering"},{"id":"e4","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"van bouwwerken, is het toegestaan om in de"},{"id":"e5","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"zaterdag studenten te werk te stellen. Deze"},{"id":"e6","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"regels betreffende de tewerkstelling van"},{"id":"e7","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"studenten, meer bepaald met betrekking tot de"},{"id":"e8","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"veiligheidsreglementering. Een afzonderlijke CAO"},{"id":"e9","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-85244ef82725765788e7f837","quote":"regelt de procedureregels en de bijzondere"},{"id":"e10","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"Artikel 8. Deze CAO is gesloten voor een"},{"id":"e11","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-d7e5b08b518595318aebcd1b","quote":"onbepaalde duur. Ze treedt in werking op 1 juli"},{"id":"e12","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-3cb87b3b8dbfc86ed9efded3","quote":"Artikel 2. Deze CAO heeft tot doel artikel 53bis Article 2. Cette CCT a pour objet de mettre en\nvan de CAO van 22 december 2005 oeuvre l'article 53bis de la CCT du 22 décembre\n(arbeidstijdorganisatie) uit te voeren. Dit artikel 2005 (organisation du temps de travail). Cet"},{"id":"e13","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-7501ccc4566278d7b99bb676","quote":"Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de\novereenkomst bedoelde werkgever die cette convention qui souhaite occuper des\nstudenten op zaterdag wenst tewerk te stellen étudiants le samedi conformément à l'article\novereenkomstig artikel 53bis van de CAO van 53bis de la CCT du 22 décembre 2005 est tenu\n22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la\nVoorzitter van het Paritair Comité voor het Commission paritaire de la construction. Une\nBouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également\nbrengen. Een kopie van deze brief wordt ook communiquée à la délégation syndicale lorsque\nbezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise.\ndie bestaat in het bedrijf."},{"id":"e14","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-140dbe4cb05ef28e3466cd5e","quote":"Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations\nglementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants\ntewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non\nop basis van de Codex Welzijn (koninklijk autorisées sur la base du code du bien-être\nbesluit van 3 mei 1999 betreffende de (arrêté royal du 3 mai 1999 relatif à la protection\nbescherming van jongeren op het werk). des jeunes au travail)."},{"id":"e15","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-cf18eb95d7fe5f774b8531f3","quote":"Artikel 6. V66r de eerste tewerkstelling wordt Article 6. Avant la première occupation, une\neen risicoanalyse uitgevoerd op basis van de analyse des risques basée sur la description de\nfunctiebeschrijving (toolboxmeeting). Het la fonction (toolbox meeting) est effectuée.\nuitvoeren van deze risicoanalyse wordt L'accomplissement de cette analyse des\nbewezen door een document ondertekend door risques est attesté par un document signé par\nde student. l'étudiant."},{"id":"e16","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-189c3f2443bd948b13928702","quote":"Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être\ntewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage\neffectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique\neconomische reden is in de week van en durant la semaine et celle qui suit ce samedi.\nvolgend op die zaterdag."},{"id":"e17","sourceId":"pc124-cao-2014-09-11-student-saturday-work","passageId":"p-737caa05983cc18140f14dab","quote":"Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une\nonbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le\nseptember 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée"},{"id":"e18","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-e7ddbc5d0e4d0221750d8750","quote":"\"Artikel 8bis. Voor de studenten die op zaterdag \"Article 8bis. Pour les étudiants qui sont occupés\nworden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par\ndoor artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -\n2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la\nbasisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant\nde 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par\narbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice\nde bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation"},{"id":"e19","sourceId":"pc124-cao-2023-06-26-working-time-organisation","passageId":"p-2a3a71b513e730ef08f43759","quote":"Dit artikelluidt als volgt: article est libellé comme suit:\n\"Artikel 8bis. De bepalingen van dit hoofdstuk \"Article 8bis. Les dispositions de ce chapitre ne\ndoen geen afbreuk aan de bepalingen over de portent pas préjudice aux règles relatives aux\nbasisveiligheidsopleidingen bepaald door de CAO formations à la sécurité de base qui sont fixées par\nvan 12 mei 2022 en door het KB van 7 april 2023 la CCT du 12 mai 2022 et par l' AR du 7 avril 2023\n(opleiding basisveiligheid tijdelijke en mobiele (formation de base à la sécurité concernant les\nbouwplaatsen).\" chantiers temporaires et mobiles).\""},{"id":"e20","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :"},{"id":"e21","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"'s zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comit"},{"id":"e22","sourceId":"construction-works-act-1960","passageId":"p-986609faabbe7913c762783c","quote":"gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan;"},{"id":"e23","sourceId":"labour-act-2026-05-18","passageId":"p-f3bbac31fd30bbde2ace9ece","quote":"Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1"},{"id":"e24","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-9afaa515fc4c689bd0e3cc7a","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023"},{"id":"e25","sourceId":"pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10","passageId":"p-e2d5154369938452177b1a6f","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2014"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag."},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.)"},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;\n4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e31","sourceId":"pc124-basic-safety-cao-binding-2023-02-17","passageId":"p-abb01d0f12b8298090ad777c","quote":"voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :\n- ze reeds in het bezit zijn van een geldig VCAcertificaat; of\n- dat ze reeds in het bezit zijn van een door Constructiv afgegeven of gevalideerd getuigschrift waaruit blijkt dat de gevolgde basisveiligheidsopleiding voldoet aan de voorwaarden bepaald door artikel 3 van deze overeenkomst; of"},{"id":"e32","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-19d76d8d6c7e89ed79ec3554","quote":"Ze treedt in werking op 1 juli 2023."},{"id":"e33","sourceId":"pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25","passageId":"p-170e5d5eb1ec0ea4b82c41d5","quote":"Inhoudstafel van 23 januari 2024"},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"PC 124 employer (undertakings referred to in art. 1 of the working-time CAO of 22 December 2005).","evidenceIds":["e1","e4"]},"action":{"text":"May employ students on Saturday, by derogation from art. 4, 2° of the Act of 6 April 1960 on the execution of construction works, under the conditions below and, for young workers, subject to the extra rest day (see exceptions). Art. 4, 2° bans construction works on Saturday or the part of Saturday on which rest is granted to construction workers by or under the law or under a joint-committee agreement made generally binding by royal decree; the Act of 18 May 2026 (art. 19) repealed only art. 4, 1°, so 2° stands in the consolidated text updated to 1 June 2026.","evidenceIds":["e2","e3","e4","e5","e20","e21","e22","e23"]},"conditions":[{"text":"The employment follows the rules on student employment, in particular safety regulations.","evidenceIds":["e6","e7","e8"]},{"text":"A separate CAO sets the procedure and special conditions for this Saturday student work: the agreement of 11 September 2014 on Saturday work by students (123592/CO/124), which states that it executes art. 53bis. Its conditions below are cumulative.","evidenceIds":["e8","e9","e12"]},{"text":"Before employing students on Saturday, the employer informs the chair of Joint Committee 124 in writing; a copy of the letter goes to the union delegation where the undertaking has one (art. 4 of the 2014 agreement).","evidenceIds":["e13"]},{"text":"Students may not be employed in activities not allowed under the well-being code (royal decree of 3 May 1999 on the protection of young people at work) (art. 5 of the 2014 agreement).","evidenceIds":["e14"]},{"text":"Before the first employment, a risk analysis based on the job description (toolbox meeting) is carried out, proven by a document signed by the student (art. 6 of the 2014 agreement).","evidenceIds":["e15"]},{"text":"Students may not be employed on a Saturday when there is effective temporary unemployment for economic reasons 'in de week van en volgend op die zaterdag' (French: 'durant la semaine et celle qui suit ce samedi'), that is, in the week of that Saturday and the week following it (art. 7 of the 2014 agreement).","evidenceIds":["e16"]},{"text":"A student employed on Saturday under art. 53bis must follow the basic safety training within 5 working days as determined by the student's work schedule, without prejudice to the royal decree of 7 April 2023 (art. 8bis of the agreement of 12 May 2022 on basic safety training, inserted by art. 7 of the 2023 agreement); the safety chapter of the 2014 agreement does not affect the basic-safety-training rules (art. 8bis of the 2014 agreement, inserted by art. 6 of the 2023 agreement).","evidenceIds":["e18","e19"]}],"exceptions":[{"text":"Students who are young workers (minors aged 15 or over who are no longer in full-time compulsory schooling, art. 2 of the Labour Act of 16 March 1971): art. 32, § 1, of that Act gives them, besides the Sunday rest, an extra rest day immediately before or after the Sunday, so Saturday or Monday. They may work on that extra day only in the cases of art. 12, 3° and 4° (accidents, urgent work on machines or equipment, unforeseen necessity), with written notice to the designated official within three days. Art. 53bis derogates only from art. 4, 2°, of the Act of 6 April 1960, not from art. 32. A minor student can therefore normally work on Saturday only if the following Monday is the extra rest day. See lk-06622683-8fe8-435f-9497-52d3f0bf22d9.","evidenceIds":["e26","e27","e28","e29","e30","e2","e3"]},{"text":"The basic safety training need not be followed again by a student who already proves it, for example with a valid VCA certificate or a certificate issued or validated by Constructiv (art. 6 of the agreement of 12 May 2022, which lists the accepted proofs).","evidenceIds":["e31"]}],"timing":[{"text":"Amending CAO concluded for an indefinite period, in force from 1 July 2023; made generally binding by royal decree of 25 December 2023 (Gazette 23 January 2024), whose annex reproduces the new art. 53bis.","evidenceIds":["e10","e11","e24"]},{"text":"The 2014 agreement on Saturday student work is concluded for an indefinite period and in force from 1 September 2014; made generally binding by royal decree of 10 April 2015 (Gazette 8 May 2015).","evidenceIds":["e17","e25"]}],"limitations":["Research package rq-e445a9cac33070f2020ea38e635f6253 (p-85244ef82725765788e7f837). The separate CAO is the CAO of 11 September 2014 on Saturday student work (123592/CO/124, archived as pc124-cao-2014-09-11-student-saturday-work); its arts. 2 and 4 to 8 were read for the LR5 improvement of 2026-12-11.","Art. 4, 2° of the Act of 6 April 1960 is read in the archived consolidated text (construction-works-act-1960, p-986609faabbe7913c762783c; Act of 18 May 2026, art. 19, labour-act-2026-05-18, p-f3bbac31fd30bbde2ace9ece, repealed only 1°). The ban is tied to Saturday rest granted by or under the law or by a generally binding joint-committee agreement, so whether art. 53bis lifts it for an employer not bound by the agreement depends on the agreement being generally binding. The 2023 amending agreement (181723) was made generally binding by royal decree of 25 December 2023 (Gazette 23 January 2024; pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25, p-9afaa515fc4c689bd0e3cc7a) and the 2014 agreement (123592) by royal decree of 10 April 2015 (Gazette 8 May 2015; pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10, p-e2d5154369938452177b1a6f); the dates from which those decrees take effect were not separately verified. The previous wording of art. 53bis (art. 12 of the agreement of 12 June 2014, pc124-cao-2014-06-12-working-time-organisation, p-119962e3159f3a08032b7d52) allowed Saturday work only for students following construction education; the 2023 wording drops that restriction.","Sectoral collective agreement (CAO) of Joint Committee 124 as deposited and registered; it is not legislation. The deposited copy contains no royal decree; the binding royal decrees are archived separately (see above).","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments of the Dutch column on one extracted line and keep OCR errors exactly as extracted (for example 'Artil<el', 'l' for '1', 'S' for '5'). Check the original PDF visually before relying on numbers.","Art. 7 of the 2014 agreement reads 'in de week van en volgend op die zaterdag' / 'durant la semaine et celle qui suit ce samedi'; the text does not spell out whether economic temporary unemployment in only one of the two weeks already bars Saturday student work. The 2014 quotations are whole extracted lines mixing the Dutch and French columns and keep OCR errors (for example 'V66r' for 'Vóór'; '1<8' for 'KB' in the 2023 text).","LR5 improvement 2026-12-11: added the cumulative conditions of arts. 4 to 7 of the 2014 agreement, its term (art. 8), the 5-working-day basic safety training of art. 8bis of the 2022 agreement and art. 8bis of the 2014 agreement (arts. 6 and 7 of the 2023 agreement), and the archived wording of art. 4, 2° of the Act of 6 April 1960 as left by the Act of 18 May 2026; replaced the notes that the 2014 agreement and the Act were not read.","LR5 improvement 2026-12-12: replaced the stale notes that the binding royal decrees of 25 December 2023 (181723) and 10 April 2015 (123592) were not archived and that binding status was unknown; cited both archived decrees (e24, e25) in the timing and noted the previous construction-education restriction of art. 53bis.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Art. 5 of the agreement of 22 December 2005 applies its provisions to workers employed full-time ('die voltijds zijn tewerkgesteld'; binding text of 24 September 2006, p-f4ba973c8d0872ff68229ba0). Neither art. 53bis nor the 2014 agreement says how this limit works for students who work only on Saturdays; that point is open. The Labour Act lets the King extend the rules for young workers to workers aged 18 to 21 (art. 2); no such decree for students was looked for."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-07-01","evidenceIds":["e32","e33","e34","e35"],"note":"Start of art. 53bis as replaced by the agreement of 26 June 2023, and of the training rules it inserted (art. 8). Its royal decree was published on 23 January 2024, less than one year later, so under art. 32 of the Act of 5 December 1968 it binds generally from the same day. The 2014 agreement, the basic safety training agreement and art. 32 of the Labour Act are older. The repeal of art. 4, 1° of the Act of 6 April 1960 mentioned in the record dates from 1 June 2026, but it does not change art. 4, 2° or this derogation."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387

- inputSha256: `b5934fdd90431b0e139bb4b5c83494f2e6e34b37a0fe8ef22d408cc66f06bb3e`
- dependencyDigests: `{}`
- passages: pc124-worker-categories-cao-binding-2015-04-10/p-bcf32a6264ab20ddcd18d31a (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7947a0d752725f55200be318 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b9e32635c48d9dbfaa44adcd (cited), pc124-worker-categories-cao-binding-2015-04-10/p-7f1d17a2c7c0ae515dcf59c8 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-1422bea9150c247e10453058 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-d5274df2ba7ffa17e903f607 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-aa3f24ea4fc3ae1b631f8777 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-7ed1494b280638212ee21ad5 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-4f2e07555a145042635f2497 (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-edac956af605e33e22b2572b (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-db02e47b4ea6e71e7522cf8d (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-e179d7d73ca70c0243586f34 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-6ea26f519e1685aa3a5966e0 (context), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-24216094460bde8cffb9b40e (cited), pc124-worker-categories-amendment-cao-binding-2022-10-14/p-f55e6a8b622e2d2ada6db90b (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (context), pc124-worker-categories-cao-binding-2015-04-10/p-58984f4370748d1aac169c9d (context), pc124-worker-categories-cao-binding-2015-04-10/p-3dfae0d117c38193d269bd3f (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-b80b0175dcfeb138466ecbfc (context), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-7f56deffafe90406ae35edb6 (cited), pc124-worker-categories-amendment-cao-binding-2020-06-22/p-f966896ab3450af27f52254d (context), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387","kind":"definition","title":"PC 124 category II (agreement 123570, art. 6): workers not fully familiar with a trade of arts. 8 and 9, and workers who show some skill in their usual work, subject to the exceptions of arts. 4, 5, 7 and 11, with a list of example functions","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Tot de categorie II behoren de arbeiders die niet volledig vertrouwd"},{"id":"e2","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Behoren verder tot deze categorie : de arbeiders die bij de uitvoering"},{"id":"e3","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"zijn met één der in de artikelen 8 en 9 opgesomde beroepen."},{"id":"e4","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"van hun gewoon werk enige vaardigheid aan de dag leggen."},{"id":"e5","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"Onder meer worden volgende taken door de arbeiders van"},{"id":"e6","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"gewone betonwerkers; gewone polijsters van beton; grondwerkers;"},{"id":"e7","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b9e32635c48d9dbfaa44adcd","quote":"Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste"},{"id":"e8","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"materialen : arbeiders die specifieke beschermingsmiddelen gebruiken"},{"id":"e9","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e10","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat"},{"id":"e11","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-4f2e07555a145042635f2497","quote":"Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er\n1 december 2021."},{"id":"e12","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"″Art. 11bis. De bepalingen over de indeling in categorieën wat betreft"},{"id":"e13","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"asbest of van asbesthoudende materialen, zijn eveneens van toepassing"},{"id":"e14","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"op de arbeiders actief in de verwerking en het afvoeren van zwak"},{"id":"e15","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-7ed1494b280638212ee21ad5","quote":"gebonden asbestafval."},{"id":"e16","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"14 OKTOBER 2022. — Koninklijk besluit waarbij algemeen verbin-"},{"id":"e17","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-db02e47b4ea6e71e7522cf8d","quote":"BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE"},{"id":"e18","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-24216094460bde8cffb9b40e","quote":"9 mei 2022 onder het nummer 172483/CO/124)"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"en die blootgesteld zijn aan het asbestrisico. Hun loon wordt verhoogd"},{"id":"e22","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"tot minimaal dat van categorie II A voor zover zij het persoonscertifi-"},{"id":"e23","sourceId":"pc124-worker-categories-amendment-cao-binding-2022-10-14","passageId":"p-d5274df2ba7ffa17e903f607","quote":"halen, gaan na 1 jaar automatisch over naar categorie II A."},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"In de ondernemingen van marmerbewerking en in de ondernemin-"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-"},{"id":"e27","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7947a0d752725f55200be318","quote":"plafonneerders; marmerpolijsters;"},{"id":"e28","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die"},{"id":"e29","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-7f1d17a2c7c0ae515dcf59c8","quote":"naar het oordeel van de werkgever blijk geven van een meer dan"},{"id":"e30","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"de arbeiders die hun beroepsloopbaan beginnen en die geen"},{"id":"e31","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-3dfae0d117c38193d269bd3f","quote":"deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad"},{"id":"e32","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"de arbeiders die hun beroepsloopbaan beginnen en die een"},{"id":"e33","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden"},{"id":"e34","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-bcf32a6264ab20ddcd18d31a","quote":"bedraagt hun loon minimaal dat van categorie II. Binnen een periode"},{"id":"e35","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"de arbeiders die aangeworven worden na het voltooien van een"},{"id":"e36","sourceId":"pc124-worker-categories-amendment-cao-binding-2020-06-22","passageId":"p-7f56deffafe90406ae35edb6","quote":"van maximum 24 maanden vanaf de aanwerving, gaan zij over naar"},{"id":"e37","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"De taken en functies van de arbeiders die zich bezig houden met de"},{"id":"e38","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"worden beloond aan het niveau dat tegenover hun kwalificatie staat :"},{"id":"e39","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"categorie II : laders, lossers;"},{"id":"e40","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,"}],"actor":{"text":"Blue-collar workers under joint committee 124.","evidenceIds":["e1","e2"]},"action":{"text":"Category II covers workers who are not fully familiar with one of the trades listed in arts. 8 and 9, and also workers who show some skill in carrying out their usual work, subject to the exceptions below.","evidenceIds":["e1","e3","e2","e4"]},"conditions":[{"text":"The list of functions is given 'among others' ('onder meer'): for example ordinary concrete workers, navvies, mason's and plasterer's assistants, demolishers and rail layers, certain work in compressed air, asbestos demolition or removal workers who use specific protective equipment and are exposed to asbestos (also the workers of art. 11bis, see the next condition), and operators of simple lifting equipment.","evidenceIds":["e5","e6","e7","e8","e12","e13","e14","e15"]},{"text":"Since 1 December 2021 the category provisions for asbestos demolition and removal workers also apply to workers engaged in processing and removing weakly bound asbestos waste (art. 11bis, inserted by art. 4 of agreement 172483/CO/124; see lk-e9100432-4505-45e0-8f68-dbe1270807b8).","evidenceIds":["e12","e13","e14","e15","e11"]},{"text":"For both asbestos groups category II is only the starting category: art. 6, as replaced from 1 December 2021, raises their wage to at least that of category II A, or moves them to II A or III, in the cases it lists (certificate and evaluations, or no enrolment in the training within a year of hiring); see lk-3bbabe7a-08ea-4b73-8829-5e0525d80a25.","evidenceIds":["e8","e21","e22","e23","e12","e13","e14","e15"]}],"exceptions":[{"text":"Marble and stone (art. 7, second paragraph): in undertakings that work marble and in undertakings where white and blue stone is cut, the workers referred to in art. 6 are treated as category II A, not category II, without any assessment of their skill (see lk-e6c17041-c675-454d-a202-c4d5122f36b8). This also covers the marble polishers that art. 6 names among its example functions when they work in such an undertaking.","evidenceIds":["e24","e25","e26","e27"]},{"text":"In other undertakings a worker referred to in art. 6 who, in the employer's judgement, shows above-average ability belongs to category II A (art. 7, first paragraph).","evidenceIds":["e28","e29"]},{"text":"Workers who start their career have their own rules: without a construction diploma from full-time education, or after successful training in the industrial apprenticeship or alternating construction training scheme, they start in category I, and the employer assesses them after 9 months at the latest (art. 4); with such a diploma, or when hired after an individual vocational training in an undertaking (IBO, FPIe, PFI or IBU), they start in category I A, earn at least the category II wage after 6 months and move to category II A within at most 24 months of being hired, with the same employer (art. 5, as last amended by the agreement made generally binding by the royal decree of 22 June 2020).","evidenceIds":["e30","e31","e32","e33","e34","e35","e36"]},{"text":"Workers who make or transport ready-mixed concrete, or do the related maintenance, are paid at the level art. 11 sets for each task: loaders and unloaders are category II, but helpers in production, at the pump or in the laboratory are category III (see lk-123d339b-82fa-437d-aedb-84ce656e4e37).","evidenceIds":["e37","e38","e39","e40"]}],"timing":[{"text":"In force from 1 July 2014 for an indefinite period (agreement 123570, art. 15), made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015). The asbestos item was replaced, and art. 11bis inserted, from 1 December 2021 by agreement 172483/CO/124, made generally binding by the royal decree of 14 October 2022 (Gazette of 22 December 2022). Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the replaced item and art. 11bis are generally binding from 22 December 2021.","evidenceIds":["e9","e10","e11","e12","e16","e17","e18","e19","e20"]}],"limitations":["Category II A (art. 7) and categories III and IV (arts. 8 and 9) are separate rules; this record states only where art. 7 takes art. 6 workers out of category II, not the rule for drivers. Art. 3 leaves certain working conditions of workers on dredging equipment and in ready-mixed-concrete plants to supplementary agreements, which were not compared here. Amendments after 2022 were not searched for.","Split on 23 December 2026 from lk-69851fdc-ced9-456e-86f0-5c1685dc143d; this record states only the definition of category II.","Research proposition, not validated, not legal advice and not an executable rule. Empty arrays do not establish the absence of conditions, exceptions or deadlines."],"authorityType":"CAO","relationships":[{"type":"SPLIT_FROM","target":"lk-69851fdc-ced9-456e-86f0-5c1685dc143d","evidenceIds":["e1"],"note":"Atomic successor: the definition of category II."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2021-12-22","evidenceIds":["e11","e17","e19","e20"],"note":"Latest start of the parts stated: agreement 172483 (asbestos item of art. 6 and art. 11bis) starts on 1 December 2021, but its royal decree was published on 22 December 2022 and, under art. 32 of the Act of 5 December 1968, reaches back at most one year. The organisations that signed it were bound from 1 December 2021. The other rules, including the exceptions of arts. 4, 7 and 11, date from 1 July 2014 and the last change of art. 5 from 1 September 2019."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4

- inputSha256: `46c408933399dbf6f4c307a7f854d3ee88e82adffeed7ff1e587645d79fc1b34`
- dependencyDigests: `{}`
- passages: pc200-cao-2026-10-08-construction-white-collar-pension/p-d14b29893114de825791bf1c (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-20e05e9cb495fc4d3db1dc71 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cba0f2e6063c52bce540eb86 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-8f3919dd0a8e22e4fa039d3a (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-ab0b838a214a797928c31556 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-47bbd3a7c17c287176b6a4df (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-1f8a014c2760647168a0b9fe (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a24bb84b648cc0942eee5680 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-3647d7327c7525892c4163f3 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-063297d32076a83f64240b35 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-edca98aa201a71aacd95fb29 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-294b97c21be2e9dfba9738c7 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-56c6a4dc6f2e490119210b0b (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cec5043b1dace2500185e9de (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-77d789586b49dca879abe93e (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-212644ae86c257db1a758f26 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-d39e9c653779cc2fff0a7bfd (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-047a6285a04879ef815737bd (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-e53c27ad57d4a82fd7794064 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-555d7bad06ba0b993abbab95 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-b23f22a64757d705221c3f0e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-b2f3aba0e4c280fbb706c47a (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-db508fe915b8d15a1d889412 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-358107861f2df3b01858c6e7 (context), pc200-pension-binding-royal-decree-2025-08-29/p-c65b2a08fd4d86685d7a3de6 (context), pc200-pension-binding-royal-decree-2025-08-29/p-53df2c7a5c3642992b1c948f (cited), pc200-pension-binding-royal-decree-2025-08-29/p-35a283af671aea619a1675b6 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-e889901ee4ad9db77bd74f92 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a669585a5e9f571a842fd73e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-4b8adb3a81eb57f3d1810f29 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-0bef9524b6c170a8af0c5ea1 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-62ab2042dfe3d3da7bd415ef (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-cf5f51c4ce5d4262bd1f9d27 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-a8c4bb1607adeaea6efb0285 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-a38172373ca3ebed19c52cd7 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-9337d89e3d93aa061183faf0 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-4a4a916576a43037bec0af48 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-250a0f1c8211629ea5f626e8 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-9c98af5a9ebec5a6a72b540e (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-f58c76e1917d07297e74801d (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-b6dfea6f8e8cf791e4d7071b (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-eefaf5dffe36716782f5ac8f (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-671068625ca0e5aecba7370e (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-f32c1a66d0edaadc0a6bc5de (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-5bf217861ff6c319cdc5c581 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-86221c310e2c0b28f74ef348 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-e57483a16828f75e13908c17 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-3a546bffe5d66704b3b9faeb (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-8149afe93b56b3e1586bb292 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-0198ac9adb1eb5f3d5b4b274 (context), pc200-cao-2026-10-08-construction-white-collar-pension/p-65e0358fb916c5177d95d412 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-9221864127ca7a4f748319b0 (cited), pc200-cao-2026-10-08-construction-white-collar-pension/p-09b7f5ad96af42a767fdc97e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4","kind":"amendment","title":"PC 200 construction white-collar sector pension: the CAO of 8 October 2026 (202739) enters into force on 1 January 2027 for an indefinite period and replaces 192922 (art. 12 § 1); the global employer contribution stays 2.23% and rises to 3.264% of the reference salary only from 1 January 2030; no binding royal decree in the archive","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"§1 Deze collectieve arbeidsovereenkomst treedt"},{"id":"e2","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"in werking op 1 januari 2027 en wordt gesloten"},{"id":"e3","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"voor onbepaalde duur, met dien verstande dat"},{"id":"e4","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"het SAP Bedienden Ondernemingsactiviteit"},{"id":"e5","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"de globale patronale bijdrage pas met ingang van"},{"id":"e6","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"1 januari 2030 zal worden opgetrokken van"},{"id":"e7","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"2,23% naar 3,264% van het referteloon."},{"id":"e8","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"Deze collectieve arbeidsovereenkomst vervangt"},{"id":"e9","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"maart 2025 betreffende het sectoraal aanvullend"},{"id":"e10","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-20e05e9cb495fc4d3db1dc71","quote":"192922/CO/200) die de collectieve"},{"id":"e11","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-ab0b838a214a797928c31556","quote":"2,23 % van het referteloon."},{"id":"e12","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"§3 Met ingang van 1 januari 2030 wordt de"},{"id":"e13","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"3,264% van het referteloon."},{"id":"e14","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-1f8a014c2760647168a0b9fe","quote":"gelijk aan 3,099% van het referteloon;"},{"id":"e15","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-063297d32076a83f64240b35","quote":"bezoldigingscode 14, en vanaf 1 januari 2026"},{"id":"e16","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8f3919dd0a8e22e4fa039d3a","quote":"met DmfA bezoldigingscode 15, zoals dit"},{"id":"e17","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8f3919dd0a8e22e4fa039d3a","quote":"voor de RSZ/DmfA-aangifte, maal 1,0368."},{"id":"e18","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-47bbd3a7c17c287176b6a4df","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e19","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-47bbd3a7c17c287176b6a4df","quote":"percentages overeenkomstig te verhogen."},{"id":"e20","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"De vermenigvuldiging met de factor 1,0368"},{"id":"e21","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"op voorwaarde dat:"},{"id":"e22","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"bevoegdheid van PC 124;"},{"id":"e23","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"Ondernemingsactiviteit Bouw; en"},{"id":"e24","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-56c6a4dc6f2e490119210b0b","quote":"Technische Bedrijfseenheid waarin deze"},{"id":"e25","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-212644ae86c257db1a758f26","quote":"worden uitgesloten uit het toepassingsgebied van"},{"id":"e26","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-212644ae86c257db1a758f26","quote":"2023 in de betrokken Technische Bedrijfseenheid"},{"id":"e27","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-d39e9c653779cc2fff0a7bfd","quote":"op ondernemingsniveau die minstens"},{"id":"e28","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-d39e9c653779cc2fff0a7bfd","quote":"zij aantonen dat zij op dat moment voor al hun"},{"id":"e29","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-047a6285a04879ef815737bd","quote":"het SAP Bedienden Ondernemingsactiviteit"},{"id":"e30","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-047a6285a04879ef815737bd","quote":"Werkgevers te allen tijde gelijkwaardig zijn aan"},{"id":"e31","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b23f22a64757d705221c3f0e","quote":"Bouw te vallen, moest ten laatste op 15"},{"id":"e32","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b23f22a64757d705221c3f0e","quote":"september 2025 per aangetekend schrijven de"},{"id":"e33","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b2f3aba0e4c280fbb706c47a","quote":"15 september 2025 geen (geldig) verzoek tot"},{"id":"e34","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-b2f3aba0e4c280fbb706c47a","quote":"2026 niet langer uitgesloten uit het"},{"id":"e35","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-db508fe915b8d15a1d889412","quote":"De betrokken Werkgevers vallen vanaf 1 januari"},{"id":"e36","sourceId":"pc200-pension-binding-royal-decree-2025-08-29","passageId":"p-53df2c7a5c3642992b1c948f","quote":"moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest"},{"id":"e37","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-e889901ee4ad9db77bd74f92","quote":"Bouw te vallen, moet ten laatste op 14"},{"id":"e38","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-e889901ee4ad9db77bd74f92","quote":"september 2029 per aangetekend schrijven de"},{"id":"e39","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a669585a5e9f571a842fd73e","quote":"14 september 2029 geen (geldig) verzoek tot"},{"id":"e40","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a669585a5e9f571a842fd73e","quote":"2030 niet langer uitgesloten uit het"},{"id":"e41","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"uiterlijk 6 maanden na de oprichting of juridische"},{"id":"e42","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a38172373ca3ebed19c52cd7","quote":"niet meer minstens gelijkwaardig is aan het SAP"},{"id":"e43","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a38172373ca3ebed19c52cd7","quote":"het eerste kwartaal volgend op het kwartaal dat"},{"id":"e44","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"0,125% van het referteloon;"},{"id":"e45","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-a24bb84b648cc0942eee5680","quote":"beheerskosten, gelijk aan 0,040% van"},{"id":"e46","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-250a0f1c8211629ea5f626e8","quote":"hetzij zo snel mogelijk na de oprichting of de"},{"id":"e47","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-0bef9524b6c170a8af0c5ea1","quote":"de Inrichter al de bovenvermelde documenten"},{"id":"e48","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"stavingstukken) hebben ontvangen tegen hetzij"},{"id":"e49","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"wijziging, hetzij 6 maanden na de datum waarop"},{"id":"e50","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-62ab2042dfe3d3da7bd415ef","quote":"De datum op de poststempel geldt als bewijs van"},{"id":"e51","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-cf5f51c4ce5d4262bd1f9d27","quote":"eenmalig en verklaringen en attesten die na de"},{"id":"e52","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-9c98af5a9ebec5a6a72b540e","quote":"ingediend zullen niet meer in aanmerking worden"},{"id":"e53","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-eefaf5dffe36716782f5ac8f","quote":"uitsluiting van de studenten, leerlingen"},{"id":"e54","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-eefaf5dffe36716782f5ac8f","quote":"en personen tewerkgesteld met een flexi-"},{"id":"e55","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-5bf217861ff6c319cdc5c581","quote":"gepreciseerd dat personen tewerkgesteld als"},{"id":"e56","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-5bf217861ff6c319cdc5c581","quote":"uitzendkracht, via uitzendarbeid of"},{"id":"e57","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-86221c310e2c0b28f74ef348","quote":"leerverbintenis, niet beschouwd worden als"},{"id":"e58","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8149afe93b56b3e1586bb292","quote":"(vervroegd) pensioen hebben opgenomen, maar"},{"id":"e59","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8149afe93b56b3e1586bb292","quote":"verder of opnieuw tewerkgesteld worden met een"},{"id":"e60","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8149afe93b56b3e1586bb292","quote":"kader van 'toegelaten arbeid voor"},{"id":"e61","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-8149afe93b56b3e1586bb292","quote":"gepensioneerden', blijven of worden niet"},{"id":"e62","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-ab0b838a214a797928c31556","quote":"globale patronale bijdrage voor elke actieve"},{"id":"e63","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-65e0358fb916c5177d95d412","quote":"die na een initiële uitsluiting uit het"},{"id":"e64","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-65e0358fb916c5177d95d412","quote":"wettelijk weigeringsrecht"},{"id":"e65","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-65e0358fb916c5177d95d412","quote":"niet aangesloten bij het SAP Bedienden"},{"id":"e66","sourceId":"pc200-cao-2026-10-08-construction-white-collar-pension","passageId":"p-9221864127ca7a4f748319b0","quote":"weigeringsrecht verder uitwerking heeft."}],"actor":{"text":"Employers and white-collar employees in construction business activity within the PC 200 sector pension scheme (SAP Bedienden Ondernemingsactiviteit Bouw).","evidenceIds":["e4"]},"action":{"text":"The agreement of 8 October 2026 replaces, from 1 January 2027, the sector pension agreement of 13 March 2025 (192922/CO/200), which had itself replaced the agreement of 8 December 2022 (177842/CO/200) as amended on 14 September 2023 (182603/CO/200).","evidenceIds":["e1","e2","e8","e9","e10"]},"conditions":[{"text":"Scope (art. 2 § 1): the agreement applies to PC 200 employers and the PC 200 white-collar employees they employ only if, cumulatively, (i) the employer falls under PC 124 for all or part of its manual workers, (ii) the PC 200 employees work wholly or partly in the construction business activity, and (iii) they are employed in a technical business unit in which the employer also employs manual workers under PC 124. Students, apprentices and persons employed under a flexi-job contract are not covered (art. 1, definition of the white-collar employees concerned), and the pension rules do not count temporary agency workers as white-collar employees of the scheme (annex 1, art. 4.5). Working pensioners are not members either (see the exceptions).","evidenceIds":["e21","e22","e23","e24","e53","e54","e55","e56","e57"]}],"exceptions":[{"text":"Exclusion (art. 10 § 1): employers that, by 1 January 2023 at the latest, already provided for all their construction-activity white-collar employees in the technical business unit concerned one or more company-level supplementary pension schemes at least equivalent to the sector scheme are excluded from its scope, under the rules of annex 2; employers founded, or first falling within the scheme because of changed circumstances, on or after 1 January 2023 may also be excluded if they prove such an equivalent scheme at that time. The exclusion lasts only as long as the company scheme stays equivalent and the annex 2 conditions are met.","evidenceIds":["e25","e26","e27","e28","e29","e30"]},{"text":"An earlier exclusion did not continue by itself in 2026 (annex 2, art. 4 § 1, which restates the rule already in annex 2 of 192922): the employer had to send the organiser of the scheme its declaration and an actuarial certificate by registered letter by 15 September 2025; excluded employers without a valid request by that date are no longer excluded and have fallen under the sector scheme since 1 January 2026.","evidenceIds":["e31","e32","e33","e34","e35","e36"]},{"text":"To stay outside the scheme from 1 January 2030, the employer must send a new declaration and actuarial certificate by registered letter by 14 September 2029 at the latest; excluded employers without a valid request by that date fall under the sector scheme from 1 January 2030 (annex 2, art. 4 § 2).","evidenceIds":["e37","e38","e39","e40"]},{"text":"Employers founded or first falling within the scheme on or after 1 January 2023 must send the organiser the declaration, the actuarial certificate and the supporting documents by registered letter as soon as possible after the founding or legal change, or after they first fall under PC 200 for these white-collar employees, first employ them or first fall under PC 124 for part of their manual workers. For an exemption that starts at once, the organiser must have received all these documents at the latest 6 months after that founding, change or date; the postmark date counts as proof of sending. The request can be made only once, and declarations and certificates submitted after those 6 months are not taken into account (annex 2, art. 4 § 3). An employer whose company scheme is no longer equivalent, or who does not supply the requested certificates and declarations in time, falls under the sector scheme from the first quarter after the quarter in which this happens (annex 2, art. 6 § 1).","evidenceIds":["e41","e42","e43","e46","e47","e48","e49","e50","e51","e52"]},{"text":"Working pensioners (art. 4 § 2): white-collar employees who have taken their statutory (early) pension and continue or resume work under an employment contract as permitted work for pensioners do not remain or become members of the scheme. The contribution is due for each active member, so it is not due for them. The same rule applies in 2026 under 192922 (lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89).","evidenceIds":["e58","e59","e60","e61","e62"]},{"text":"Refusal (art. 4 § 3): where an initially excluded employer later chooses to join the sector scheme, employees who used their statutory right to refuse the change are not members for as long as that refusal has effect.","evidenceIds":["e63","e64","e65","e66"]}],"timing":[{"text":"In force 1 January 2027 for an indefinite period; the scheme itself applies since 1 January 2023.","evidenceIds":["e2","e3"]},{"text":"The global employer contribution is raised from 2.23% to 3.264% of the reference salary only from 1 January 2030.","evidenceIds":["e5","e6","e7","e12"]}],"quantities":[{"text":"Global employer contribution: 2.23% of the reference salary from 1 January 2026 (art. 11 § 2); 3.264% from 1 January 2030 (art. 11 § 3), of which 3.099% for the pension commitment including the 8.86% special RSZ contribution, 0.125% for the solidarity commitment and 0.040% for management costs.","evidenceIds":["e7","e11","e12","e13","e14","e44","e45"]},{"text":"Reference salary (art. 11 § 1): the gross wage subject to social security contributions declared under DmfA remuneration codes 1, 3 and 4, code 14 from 1 January 2024 and code 15 from 1 January 2026, as shown in the quarterly RSZ/DmfA declaration, multiplied by 1.0368 ('maal 1,0368'). Under §§ 2 and 3 the multiplication by the factor 1.0368 is applied by raising the listed percentages accordingly, so each percentage applied to the declared gross wage is that percentage times 1.0368 (the agreement does not state the raised percentages).","evidenceIds":["e15","e16","e17","e18","e19","e20"]}],"limitations":["Source: deposited PC 200 agreement of 8 October 2026 (202739/CO/200, pc200-cao-2026-10-08-construction-white-collar-pension), registry status FUTURE_EFFECTIVE; a collective agreement, not legislation. Art. 13 asks for a royal decree declaring it generally binding; no such decree is in the archive, and FOD WASO's agreement search, read 8 December 2026 (not archived), showed none, so the agreement is not shown to be generally binding.","Not stated in this record: the equivalence test for company schemes (annex 2, art. 3, with different minimum contributions from 1 January 2026 and from 1 January 2030), the pension rules (annex 1) and a full comparison of this agreement with 192922.","The 2026 rule is recorded in lk-e8642c11-37a2-4f1c-8de3-3c9f61fb7c89 (192922 as amended by 195635), which this agreement replaces from 1 January 2027 (art. 12 § 1, e8-e10). The relationship is stated here in text only: schema 1.1.0 has no typed relationships.","For Flie: concerns PC 200 white-collar staff of construction companies, not PC 124 manual workers. Flie computes no pension and must not treat the 2030 rate as applying before 1 January 2030.","The archived PDF is a two-column Dutch/French text extracted line by line; evidence quotes are short fragments on one extracted line and keep extraction errors exactly as extracted. Check the original PDF visually before relying on numbers.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-11: added the factor 1.0368 to the reference salary (art. 11 § 1, 'maal 1,0368', p-8f3919dd0a8e22e4fa039d3a) and its application by raising the percentages (§§ 2 and 3), the cumulative scope conditions of art. 2 § 1 (p-56c6a4dc6f2e490119210b0b) and the art. 10 § 1 exclusion of employers with an equivalent company scheme (p-212644ae86c257db1a758f26, p-d39e9c653779cc2fff0a7bfd).","Annex 2, art. 4 § 3: the text sets the limit on the date by which the organiser must have received the documents, and adds that the postmark date counts as proof of sending; it does not say whether a letter posted within the 6 months but received later is in time."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2027-01-01","evidenceIds":["e1","e2","e3"],"note":"Future rule: art. 12, § 1, of the PC 200 agreement of 8 October 2026 (202739) brings it into force on 1 January 2027. Under the replaced agreement 192922 the 2.23% contribution already applied from 1 January 2026. The rate of 3.264% starts only on 1 January 2030, as the record states. No binding royal decree is archived, so the date holds for the signatory organisations and their member employers."},"applicationUntil":{"status":"OPEN_ENDED","note":"Agreement for an indefinite period; from 1 January 2030 the global contribution becomes 3.264% (e12, e13), as the record states. Later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-d47495fe-b508-4f65-9416-4c7abe7e7631

- inputSha256: `35dd759dd3eb12b8f77bef1107ea809701563bb24adff53021cebb03ce812986`
- dependencyDigests: `{}`
- passages: royal-decree-2007-12-27-gazette/p-4c965ae89185548123f35deb (context), royal-decree-2007-12-27-gazette/p-7092b0b16fc1422e3b900667 (cited), royal-decree-2007-12-27-gazette/p-022b0220d004bc4ce915502a (context), royal-decree-2007-12-27/p-a6ed944058d8be9e80fc7d9b (context), royal-decree-2007-12-27/p-0daa2fb36853f22c49081309 (cited), royal-decree-2007-12-27/p-9c6eb27dab8ed6bcdf683428 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d47495fe-b508-4f65-9416-4c7abe7e7631","kind":"exception","title":"Royal decree 27 December 2007 art. 29: RSZ relief from the sum due for not declaring works (art. 30bis §8)","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181","REG-8bdcdf61-234c-4ec6-9741-8523cefe7819"],"evidence":[{"id":"e1","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"Art. 29. De Rijksdienst voor Sociale Zekerheid kan de aannemer of"},{"id":"e2","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"vrijstellen van betaling van de sommen die krachtens artikel 30bis, § 8,"},{"id":"e3","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"geval van verantwoorde overmacht."},{"id":"e4","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"eerste overtreding op die bepalingen ten name van de overtreders en"},{"id":"e5","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"vastgesteld die verband houdt met de werken die niet overeenkomstig"},{"id":"e6","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"De krachtens artikel 30bis, § 8, van die wet toegepaste som kan tot"},{"id":"e7","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"ting van de aannemer of diegene die met hem wordt gelijkgesteld en de"},{"id":"e8","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"nemer als uitzonderlijk kan worden beschouwd en voor zover ze de"},{"id":"e9","sourceId":"royal-decree-2007-12-27-gazette","passageId":"p-7092b0b16fc1422e3b900667","quote":"être diminuée de 50 p.c. lorsque le non-respect de l’obligation de"},{"id":"e10","sourceId":"royal-decree-2007-12-27","passageId":"p-0daa2fb36853f22c49081309","quote":"Art. 43. Dit besluit treedt in werking op 1 januari 2008"}],"actor":{"text":"Contractor (or person treated as one) and subcontractors charged a sum under art. 30bis §8 for works not declared under art. 30bis §7.","evidenceIds":["e1","e2","e5"]},"action":{"text":"RSZ may exempt them from paying the sum, or reduce it by 50% (French: 'peut être diminuée de 50 p.c.'; Dutch: 'kan tot 50 pct. worden verminderd').","evidenceIds":["e2","e6","e9"]},"conditions":[{"text":"Exemption where they prove that justified force majeure made timely compliance impossible.","evidenceIds":["e3"]},{"text":"Exemption for a first offence, provided no breach of social security, unemployment or social legislation linked to the undeclared works was found.","evidenceIds":["e4","e5"]},{"text":"Reduction by 50% where the non-compliance of the contractor (or person treated as one) and of the subcontractor who called on another subcontractor can be considered exceptional and they comply with the other obligations of the Act of 27 June 1969, its executing decrees and the Dimona decree of 5 November 2002.","evidenceIds":["e6","e7","e8","e9"]}],"quantities":[{"text":"Reduction by 50% (French 'de 50 p.c.'); the Dutch 'tot 50 pct.' can also be read as 'to 50%', which gives the same amount.","evidenceIds":["e6","e9"]}],"limitations":["Read from the first publication of the royal decree of 27 December 2007 in the bilingual Belgian Official Gazette of 31 December 2007 (fourth edition); PDF layout extraction interleaves French and Dutch columns. The current consolidated text, later amendments, effective dates and current applicability were not verified in this archive.","The passage ends mid-sentence; the Dimona reference continues on the next lines. Discretionary relief. Research proposition reviewed by Opus against the saved texts, not validated; empty claim arrays do not establish the absence of conditions or exceptions. Not legal advice and not an executable rule.","Second-reader check 2026-12-08: the action, third condition and quantity said 'up to 50%'. The French text says the sum 'peut être diminuée de 50 p.c.' (reduced by 50%) and the Dutch 'kan tot 50 pct. worden verminderd'; neither states a range below 50%, so the claims now say 'by 50%' and the French wording is cited (e9). Also checked against the archived consolidated text (royal-decree-2007-12-27, Justel, amendments published to 12 February 2026): art. 29 is still in force with the same three grounds, extended to art. 30ter §§ 7 and 8 by the royal decree of 17 July 2013 (art. 8, in force 1 September 2013).","Follow-up 2026-12-09: the same art. 29 from the consolidated text royal-decree-2007-12-27 is stated in lk-d82a33bc-7b72-448f-a085-2f9567c19907. The underlying 5% sum is in art. 30bis, § 8, of the Act (lk-b449c4a0).","LR5 improvement 2026-12-10: the follow-up of 2026-12-09 said that lk-d82a33bc-7b72-448f-a085-2f9567c19907 renders the reduction as 'up to 50 percent'. That record was corrected on 2026-12-10 and now reads the French first publication as a reduction by 50% (art. 29 'peut être diminuée de 50 p.c.'), with the Dutch 'tot 50 pct.' read as 'to 50%', and states no range; the two records now agree, so the note of a difference is removed. The consolidated text archived is Dutch only."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-01-01","evidenceIds":["e10"],"note":"Art. 43 of the royal decree of 27 December 2007: the decree enters into force on 1 January 2008, with exceptions that do not concern this record. Art. 29 was later extended to art. 30ter from 1 September 2013; the record does not state that part."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca

- inputSha256: `821476e99245d03bf2ab72bce80f76c5b09d86ad5d0f30dc02f8139f76d584c1`
- dependencyDigests: `{}`
- passages: royal-decree-2024-07-17/p-2810d4244fa75833f90fb5bd (context), royal-decree-2024-07-17/p-b9d6773462014da9695788aa (cited), royal-decree-2024-07-17/p-443122627e71cf3172e5c7c5 (context), rsz-withholding-contractors-clients-notice/p-3607327f989652af0f0cda81 (context), rsz-withholding-contractors-clients-notice/p-45b42e3806f7a33108c54560 (cited), rsz-withholding-contractors-clients-notice/p-85f1c8ef13552b5c7be1d1cf (context), rsz-withholding-contractors-clients-notice/p-842ff44eb86faa0df38fb5f9 (context), rsz-withholding-contractors-clients-notice/p-3b47ea8befe15ace3cfdb5c0 (cited), rsz-withholding-contractors-clients-notice/p-1d100a31c61619d1b7775d90 (context), rsz-withholding-billretainment-webservice-page/p-fd0292d3d485ef0ff2ee2896 (context), rsz-withholding-billretainment-webservice-page/p-e98e921627d5e7089f18a3f5 (cited), rsz-withholding-billretainment-webservice-page/p-039bf7209f2c87cc5e06d2a7 (context), royal-decree-2024-07-17/p-766c0766bd9dd4bf0b59f471 (context), royal-decree-2024-07-17/p-2dd29c1cbcebe8f1d9358d0a (cited), royal-decree-2024-07-17/p-add1de60db2972367b73b541 (context), royal-decree-2024-07-17/p-f0991cc899676379ce52ffa8 (cited), royal-decree-2024-07-17/p-125f455513a26d5cf6a4e462 (context), programme-act-2023-12-22/p-9456777709dcfcc56f039770 (context), programme-act-2023-12-22/p-c9a192b1149e2e4c883e550f (cited), programme-act-2023-12-22/p-5294aead765ac16d3fcd1313 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca","kind":"obligation","title":"Amount withheld for RSVZ social debts is paid at the same time as the contractor and only by bank transfer to RSVZ","jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"royal-decree-2024-07-17","passageId":"p-b9d6773462014da9695788aa","quote":"wordt ingehouden, gebeurt op hetzelfde tijdstip als de betaling aan de aannemer of onderaannemer en uitsluitend door overschrijving op de bankrekening van het Rijksinstituut."},{"id":"e2","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-45b42e3806f7a33108c54560","quote":"moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,"},{"id":"e3","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-45b42e3806f7a33108c54560","quote":"bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden)"},{"id":"e4","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"bedoelde rekening ‘Inhoudingen’: BE76 6790 0001 9295;"},{"id":"e5","sourceId":"rsz-withholding-contractors-clients-notice","passageId":"p-3b47ea8befe15ace3cfdb5c0","quote":"Vermeld deze gestructureerde mededeling bij de betaling van de inhouding"},{"id":"e6","sourceId":"rsz-withholding-billretainment-webservice-page","passageId":"p-e98e921627d5e7089f18a3f5","quote":"Gebruik bij de betaling van de sociale inhouding op de rekening ‘Retenue Sociale Inhoudingen’ (IBAN: BE76 6790 0001 9295; BIC: GEBABEBB) de gestructureerde mededeling die automatisch gegenereerd wordt."},{"id":"e7","sourceId":"royal-decree-2024-07-17","passageId":"p-2dd29c1cbcebe8f1d9358d0a","quote":"Inwerkingtreding : 1 juli 2024"},{"id":"e8","sourceId":"royal-decree-2024-07-17","passageId":"p-f0991cc899676379ce52ffa8","quote":"Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023."},{"id":"e9","sourceId":"programme-act-2023-12-22","passageId":"p-c9a192b1149e2e4c883e550f","quote":"en uiterlijk op 1 juli 2024."}],"actor":{"text":"The party that must apply the withholding under art. 15/1 of royal decree no. 38 (art. 53bis/2, first paragraph).","evidenceIds":["e1"]},"action":{"text":"Pays the withheld amount exclusively by bank transfer to the account of the National Institute (RSVZ/INASTI).","evidenceIds":["e1"]},"timing":[{"text":"At the same time as the payment to the contractor or subcontractor.","evidenceIds":["e1"]}],"limitations":["Justel copy of the royal decree of 17 July 2024 saved on 4 December 2026; consolidated text, later amendments and the authentic Gazette publication of 26 July 2024 were not verified.","Art. 3 of the decree (not cited here) ties its entry into force to chapter 1 of title 5 of the Programme Act of 22 December 2023, while the Justel header states 1 July 2024. Under register Q-e694eb3e conflict 4 (corrected 10 December 2026) the default start is the law text's: in force from 1 July 2024 at the latest (art. 77 of that Act); RSVZ's 30 October 2026 is guidance and only a company value.","The terms and the withholding duty itself are defined in art. 15/1 of royal decree no. 38 of 27 July 1967 (archived as royal-decree-38-1967), read on 9 December 2026 (see the follow-up below); how the RSVZ check interacts with RSZ and fiscal withholding was not verified here.","The law text gives no account number and no payment reference. RSZ guidance (`rsz-withholding-contractors-clients-notice`, `rsz-withholding-billretainment-webservice-page`, INSTRUCTION) gives BE76 6790 0001 9295 and a structured communication from the payment preparation, but for the whole social part including RSVZ; no saved text gives an account of RSVZ for art. 53bis/2 or says whose account BE76 6790 0001 9295 is.","Research proposition only, not legal advice; empty arrays do not establish absence of conditions or exceptions. No executable rule.","Second-reader check 2026-12-08: claims unchanged; a conflict between this law text and guidance is recorded here because the proposition did not mention it. Art. 53bis/2 says the payment is made only by transfer to RSVZ's bank account, and RSVZ's page (rsvz-withholding) also says to pay RSVZ. RSZ's guidance (rsz-withholding-faq-invoice, INSTRUCTION, not law) says the withholding for the whole social part, which on RSZ's pages includes the RSVZ 15%, is paid to the account 'Retenue Sociale Inhoudingen'. No archived legal text makes that account RSVZ's account for art. 53bis/2. Flie makes no payments and must not show an account as authoritative.","Follow-up 2026-12-09: royal decree no. 38 is archived as `royal-decree-38-1967` (consolidated to amendments published by 1 June 2026) and art. 15/1 was read now. It defines works by reference to art. 30bis, § 1, 1°, a), of the Act of 27 June 1969, and principal, contractor, subcontractor and social debts; it excludes debts totalling at most EUR 558.55 (indexed), debts not yet due, debts under a respected payment plan and debtors already listed under arts. 30bis or 30ter of that Act or art. 55 of the Recovery Code. Under § 6 the principal (and a contractor towards its subcontractor) that pays a contractor shown with social debts in the public database withholds 15% of the amount owed excluding VAT and pays it to the National Institute (RSVZ) 'volgens de door de Koning bepaalde regels'; § 7 excludes a natural-person principal for private purposes. This confirms that the payment goes to RSVZ. The Justel footnote gives 1 July 2024 for the insertion of art. 15/1 by the Programme Act of 22 December 2023 (art. 65), and §§ 4 to 6 were amended by the Programme Act of 30 May 2026 (art. 142, in force 11 June 2026); the footnote is a consolidator's note, so the start question of limitation 1 is not settled by it. Claims unchanged.","Follow-up 2026-12-10: RSZ's notice and BillRetainment page add a second and third guidance source for paying the RSVZ part to 'Retenue Sociale Inhoudingen' (new condition). They confirm the conflict already recorded as register conflict 24; nothing new for the register. The RSVZ start date (limitation 2) follows register conflict 4: law-text default, 1 July 2024 at the latest. The stale limitation that said the account and reference were not found is corrected. Claims from the law unchanged.","LR5 improvement 2026-12-11: the RSZ guidance that was recorded as condition 1 is not a condition of art. 53bis/2; it is moved to a CONFLICTS_WITH edge to lk-0dc2dc18 (register conflict 24) and to this note: Guidance (conflicts with this law text): RSZ's notice to contractors and principals and its BillRetainment page (INSTRUCTION, not law) treat RSZ, PDOK/FBZB and RSVZ debts together as the social part and tell the payer to pay the social withholding to the account 'Retenue Sociale Inhoudingen' (called 'Inhoudingen' in one passage of the notice), BE76 6790 0001 9295, quoting the structured communication generated by the payment preparation. The stale RSVZ start notes now follow register conflict 4 (law-text default, 1 July 2024 at the latest). The information duty of the second paragraph of art. 53bis/2 is carried by lk-35e6632a."],"relationships":[{"type":"CONFLICTS_WITH","target":"lk-0dc2dc18-ff4f-498b-9075-3bdeb26aa755","evidenceIds":["e1","e2","e3","e4","e5","e6"],"note":"Art. 53bis/2 (e1) requires the withheld amount to be paid exclusively by transfer to RSVZ's bank account; RSZ guidance (e2 to e6) has the whole social part, RSVZ part included, paid to RSZ's 'Retenue Sociale Inhoudingen' account. Register Q-e694eb3e conflict 24: the law text is the default, the account is a company value if built."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-07-01","evidenceIds":["e7","e8","e9"],"note":"Art. 53bis/2 comes from the royal decree of 17 July 2024. Its art. 3 makes it start on the same day as title 5, chapter 1, of the Programme Act of 22 December 2023, which starts on 1 July 2024 at the latest (art. 77); Justel shows 1 July 2024. The decree was published only on 26 July 2024, and RSVZ guidance says that it applies the withholding from 30 October 2026."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 19. De arbeidsduur van de werknemers mag niet meer belopen dan acht uren per dag of 40 uren per week.
Onder arbeidsduur wordt verstaan : de tijd gedurende welke het personeel ter beschikking is van de werkgever.
Op verzoek van het bevoegde Paritair Comité, kan de Koning de tijd bepalen gedurende welke het personeel ter beschikking van de werkgever is, ten aanzien van :
1° de vervoerondernemingen;
2° de werknemers tewerkgesteld aan vervoerwerken;
3° de werknemers tewerkgesteld aan werken die hoofdzakelijk bij tussenpozen worden verricht.
Ten aanzien van de werknemers van de zeevaartondernemingen en van de ondernemingen van vervoer langs de binnenwateren, kan de Koning, op voorstel van het bevoegde Paritair Comité, de modaliteiten van toepassing in het bepaalde in het eerste lid bepalen.
De arbeidsduur van de werknemers tewerkgesteld in de mijnen, groeven en graverijen, bevat de tijd die normaal nodig is om af te dalen naar de plaats van het werk en om ervan terug naar boven te komen of om ervan terug af te dalen.
```

### labour-act-1971 p-9489352f5707f2246a382bf7 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 19bis. <W 1985-01-22/30, art. 145, 002> De tijd, door een jeugdige werknemer die nog onderworpen is aan de deeltijdse leerplicht zoals bedoeld bij artikel 1, § 1, van de wet van 29 juni 1983 betreffende de leerplicht besteed aan het volgen van onderwijs met beperkt leerplan of aan een voor de vervulling van de leerplicht erkende vorming, wordt als arbeidsduur beschouwd.
```

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 3. § 1. De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1°, 019; Inwerkingtreding : 27-12-1998>
1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;
2° (Opgeheven) <W 1996-12-06/30, art. 5, 016; Inwerkingtreding : 03-01-1997>;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;
4° (...); <W 2005-07-20/41, art. 93, 025; Inwerkingtreding : 01-10-2005>
5° het varend personeel van de visserijbedrijven (...); <W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>
6° (...) <W 2002-08-02/45, art. 92, 022 Inwerkingtreding : 29-08-2002>
§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:
1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;
2° de werknemers tewerkgesteld in onderwijsinstellingen.
§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op: <W 1998-12-04/31, art. 2, 2°, 019; Inwerkingtreding : 27-12-1998>
1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;
2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;
3° de handelsvertegenwoordigers.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### royal-decree-213-1983 p-14076ff1293f4eedae72d238 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a; excerpt; retrieve the complete passage with source.passages)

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

### royal-decree-213-1983 p-20dca576856104e5d0c74265 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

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

### royal-decree-213-1983 p-e9fbc1d0454f447ff2b0bcef (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 8.
<Opgeheven bij W 2010-04-28/01, art. 114, 012; Inwerkingtreding : 20-05-2010>
HOOFDSTUK 5. _ Bijzondere bepalingen.
```

### fod-waso-working-time-and-reduction p-42a58ec7bd8e655b993ef0c0 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Vermindering van de arbeidsduur door toekenning van bijkomende inhaalrustdagen
De arbeidsduur kan worden verminderd op een gelijkwaardige manier, door bijkomende inhaalrustdagen toe te kennen zonder dat de dagelijkse en wekelijkse arbeidsduur effectief wordt verminderd.
Voorbeeld 1: door b.v. 12 inhaalrustdagen per jaar toe te kennen, wordt de wekelijkse arbeidsduur verminderd tot een gemiddelde van 38 uur op jaarbasis, terwijl de dagelijkse en wekelijkse prestaties 8 uur en 40 uur blijven bedragen.
Voorbeeld 2: de sectorale conventionele arbeidsduur, vastgelegd op 38 uur effectief per week, kan in de onderneming worden verminderd tot 37 uur gemiddeld op jaarbasis, door toekenning van 6 extra rustdagen per jaar.
Deze vorm van arbeidsduurvermindering heeft geen invloed op de maximumgrenzen die in aanmerking worden genomen voor de toepassing van de Arbeidswet. Zo blijft de wekelijkse arbeidsduurgrens behouden op 40 uur (in voorbeeld 1) en op 38 uur (in voorbeeld 2). Bijgevolg moeten deze maximumgrenzen van respectievelijk 40 en 38 uur worden in aanmerking genomen voor wat betreft de vaststelling van het recht op inhaalrust en overloon naar aanleiding van gepresteerde overuren.
In geval van vermindering van de arbeidsduur door toekenning van inhaalrustdagen, is het aangeraden om in de overeenkomst niet alleen de wijze van vastlegging van de inhaalrustdagen te regelen, maar eveneens de toekenningsmodaliteiten daarvan wanneer b.v. de werknemers worden aangeworven of ontslagen in de loop van het jaar… .
Deze vorm van arbeidsduurvermindering kan worden gecombineerd met een effectieve vermindering van de arbeidsprestaties (b.v.: men kan de wekelijkse arbeidsduur verminderen van 38 uur naar 37 uur, door de wekelijkse prestaties op 37u.30 te brengen en 3 inhaalrustdagen toe te kennen).
```

### fod-waso-working-time-and-reduction p-5096c8720dbebb96c8c05841 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
De wettelijke vermindering van de arbeidsduur tot 38 uur
Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven. Het gaat om:
hetzij een gemiddelde wekelijkse arbeidsduur die over een referteperiode moet worden nageleefd door toekenning van compenserende inhaalrustdagen;
hetzij om een effectieve arbeidsduur die iedere week moet worden nageleefd.
Vóór 1 januari 2003 hadden de ondernemingen de mogelijkheid om op deze vermindering tot 38 uur te anticiperen:
hetzij door een sectorale collectieve arbeidsovereenkomst toe te passen;
hetzij door, op het niveau van de onderneming, een collectieve arbeidsovereenkomst te sluiten of, bij gebrek daaraan, het arbeidsreglement aan te passen.
De ondernemingen konden vrij de modaliteiten van deze vermindering bepalen:
hetzij door de arbeidsduur effectief te verminderen tot 38 uur, via een vermindering van de arbeidstijd gedurende één of meerdere dagen van de week (met een perequatie van de uurlonen);
hetzij door extra inhaalrustdagen toe te kennen en de bestaande arbeidsduur te behouden (b.v.: overstappen op een gemiddelde wekelijkse arbeidsduur van 38 uur, met behoud van de effectieve prestaties op 40 uur, via toekenning van 12 inhaalrustdagen).
Voor de ondernemingen die op 1 januari 2003 geen wekelijkse arbeidsduur van 38 uur toepasten, werd de maximale wekelijkse arbeidsduur van rechtswege op 38 uur effectief gebracht.
```

### fod-waso-working-time-and-reduction p-2d59a4bc3b89a2ae4a972a13 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Invloed op het loon
De wettelijke arbeidsduurvermindering tot 38 uur, of deze nu gerealiseerd werd vóór 1 januari 2003 via een collectieve arbeidsovereenkomst of via het arbeidsreglement, dan wel vanaf deze datum opgedrongen werd ingevolge de subsidiaire regeling, mag geen loonsverlaging tot gevolg hebben.
```

### royal-decree-213-1983 p-260db1982738258eb4f75030 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Tekst
HOOFDSTUK 1. _ Toepassingsgebied.
```

### royal-decree-213-1983 p-5ba80df940dd8236e42b830c (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers die onder het paritair comité voor het bouwbedrijf ressorteren en op de werklieden door hen tewerkgesteld.
HOOFDSTUK 2. _ Vermindering van de arbeidsduur.
```

### royal-decree-213-1983 p-6db6d9cfe8a30502780155aa (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 2. <L 1990-12-29/30, art. 166, 006; Inwerkingtreding : 1991-01-01> De in artikel 1 bedoelde werklieden hebben voor 1983 recht op vier rustdagen en voor de jaren 1984 tot 1992 op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in 1987, 1988, 1989, 1990, 1991 en 1992 genomen moeten worden.
De Koning kan, na advies van het paritair comité, bij een in Ministerraad overlegd besluit en onder de voorwaarden en volgens de nadere regelen die Hij bepaalt, het recht op een aantal rustdagen vaststellen voor ieder jaar na 1992 (tot 2000). <W 2000-08-12/62, art. 169, 1°, 008; Inwerkingtreding : 10-09-2000>
Hij bepaalt in voorkomend geval, na advies van het paritair comité, de data waarop deze rustdagen genomen moeten worden in het betrokken jaar.
(Voor ieder jaar na 2000, hebben de in artikel 1 bedoelde werklieden recht op zes rustdagen.
De Koning bepaalt, na advies van het paritair comité, de data waarop deze rustdagen in ieder jaar na 2000 genomen moeten worden.) <W 2000-08-12/62, art. 169, 2°, 008; Inwerkingtreding : 10-09-2000>
De in dit artikel bedoelde rustdagen zijn, wat de sociale zekerheid betreft, gelijkgesteld met arbeidsdagen.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 5.De nietigheid van de dienstbetrekking kan niet worden ingeroepen:
1° tegen jeugdige werknemers;
2° tegen andere dan jeugdige werknemers, wanneer arbeid wordt verricht:
a) ingevolge een dienstbetrekking nietig wegens inbreuk op de bepalingen die de regelen van de arbeidsverhoudingen tot voorwerp hebben;
b) in speelzalen;
[1 3° tegen werknemers die zich prostitueren.]1
----------
(1)<W 2022-02-21/06, art. 6, 045; Inwerkingtreding : 31-03-2022>
HOOFDSTUK II. - Verbod om arbeid te verrichten.
Afdeling 1. <L 1992-08-05/42, art. 1, 008; Inwerkingtreding : 01-02-1993> _ Kinderarbeid.
Onderafdeling 1. - Definities.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld met:
1° werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin van de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° werkgevers: de personen die de onder 1°, genoemde personen tewerkstellen;
3° een bedrijfstak: de groepen van werkgevers en met werkgevers gelijkgestelde personen, die buiten het bedrijfsleven een gelijke of verwante activiteit uitoefenen;
4° een bedrijf: de inrichtingen van de werkgevers en met werkgevers gelijkgestelde personen, die een activiteit buiten het bedrijfsleven uitoefenen.
----------
(1)<W 2018-07-18/03, art. 33, 040; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 49, 044; Inwerkingtreding : 01-01-2021>
```

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-5da024104fd972fcea367939 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 43bis. <ingevoegd bij W 1995-04-03/44, art. 7, 014; Inwerkingtreding : 15-05-1995> De werkneemsters voor wie één van de in de artikelen 42 of 43 bedoelde maatregelen genomen werden en die bevallen zijn moeten zo vlug mogelijk en uiterlijk acht dagen na het hervatten van het werk, een geneeskundig onderzoek ondergaan.
Naar aanleiding van dit geneeskundig onderzoek kan de geneesheer voorstellen dat één van de in de artikelen 42 of 43 bedoelde maatregelen wordt toegepast, wanneer hij vaststelt dat er nog steeds een risico is voor de veiligheid of de gezondheid van de betrokken werkneemster.
De Koning bepaalt de voorwaarden en de nadere regels, voor de toepassing van dit artikel.
```

### labour-act-1971 p-cfefbe4c84cc587e828a584e (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 44. Zwangere werkneemsters mogen geen overwerk in de zin van artikel 29, § 2, verrichten.
De Koning kan de bepalingen van hoofdstuk III, afdeling 2, die de arbeidsduur betreffen, toepasselijk verklaren op de zwangere werkneemsters die niet onder die bepalingen vallen.
```

### labour-act-1971 p-203d21970c6b22301ebedd20 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 45. (opgeheven) <W 1995-04-03/44, art. 8, 014; Inwerkingtreding : 15-05-1995>
HOOFDSTUK IVbis. [1 - Bescherming van de werkneemster en de werknemer die een vruchtbaarheidsbehandeling of een programma van medisch begeleide voortplanting volgt.]1
----------
(1)<Ingevoegd bij W 2024-03-24/09, art. 2, 048; Inwerkingtreding : 28-04-2024>
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 29.<KBN225 07-12-1983, art. 9> § 1. Overwerk wordt betaald tegen een bedrag dat ten minste 50 pct. hoger is dan het gewone loon. Deze vermeerdering bedraagt 100 pct. voor overwerk op zondag of op de rustdagen toegekend krachtens de wetgeving op de betaalde feestdagen.
§ 2. (Voor de toepassing van dit artikel wordt als overwerk aangemerkt, arbeid verricht boven 9 uren per dag of 40 uren per week of boven de lagere grenzen vastgesteld overeenkomstig artikel 28.
In afwijking van het eerste lid wordt de arbeid verricht met naleving van de voorwaarden en de grenzen die van toepassing zijn op een arbeidsregeling bedoeld bij de artikelen 20, [2 20bis, 20bis/1, 20ter, 20quater,]2 22, 1° en 2°, en 23, niet als overwerk aangemerkt.) <W 1985-01-22/30,art. 83, 002>
(§ 3. De Koning kan sommige prestaties van deeltijds tewerkgestelde werknemers, die de bij de vorige paragraaf vastgestelde grenzen niet bereiken, met overwerk gelijkstellen.) <W 1989-12-22/31, art. 183, 006; Inwerkingtreding : 09-01-1990>
(§ 4. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités kan toelaten dat de krachtens § 1 verschuldigde toeslag in bijkomende inhaalrust wordt omgezet.
In het kader van dergelijke overeenkomst geeft elk uur overwerk, dat met een toeslag van 50 % moet worden betaald, recht op ten minste een half uur inhaalrust, terwijl elk uur overwerk, dat met een toeslag van 100 % wordt betaald, recht geeft op ten minste één uur inhaalrust.) <W 1993-06-10/32, art. 12, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 69, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2022-10-03/06, art. 9, 047; Inwerkingtreding : 20-11-2022>
Afdeling 3. - Arbeidstijdregeling voor jeugdige werknemers.
```

### labour-act-1971 p-334bcb8a1bdca3ad7ce53505 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 41. <W 1995-04-03/44, art. 3, 014; Inwerkingtreding : 15-05-1995> Voor alle werkzaamheden waarbij zich een specifiek risico kan voordoen van blootstelling aan agentia, procédés of arbeidsomstandigheden, inzonderheid deze waarvan de lijst is vastgesteld door de Koning, evalueert de werkgever de aard, de mate en de duur van deze blootstelling ten einde ieder risico voor de veiligheid of de gezondheid, alsmede iedere terugslag op de zwangerschap of de lactatie van de werkneemster alsmede de gezondheid van het kind te beoordelen en teneinde vast te stellen welke algemene maatregelen moeten worden genomen.
De diensten waaraan met toepassing van de wet van 10 juni 1952 betreffende de gezondheid en de veiligheid van de werknemers, alsmede de salubriteit van het werk en van de werkplaatsen opdrachten inzake arbeidsveiligheid en -gezondheid zijn toevertrouwd worden betrokken bij de in het eerste lid bedoelde evaluatie.
De Koning bepaalt de voorwaarden en de nadere regels volgens welke de in dit artikel bedoelde evaluatie gebeurt.
```

### labour-act-1971 p-556855eba5bccfe33a59db75 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 41bis. <ingevoegd bij W 1995-04-03/44, art. 4, 014; Inwerkingtreding : 15-05-1995> De bepalingen van de artikelen 42, 43 en 44 zijn van toepassing op de zwangere werkneemsters, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
De bepalingen van de artikelen 42, 43, 43bis en 44 zijn van toepassing op de werkneemsters tijdens de lactatie, van zodra zij hun werkgever op de hoogte hebben gebracht van hun toestand.
```

### labour-act-1971 p-18982cf9c145b3edc33bfa04 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 42. <W 1995-04-03/44, art. 5, 014; Inwerkingtreding : 15-05-1995> § 1. Wanneer er met toepassing van artikel 41 een risico is vastgesteld, neemt de werkgever, rekening houdend met het resultaat van de evaluatie één van de volgende maatregelen aangepast aan het geval van de betrokken werkneemster zodat de blootstelling van de werkneemster aan dit risico wordt vermeden :
1° een tijdelijke aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden van de betrokken werkneemster;
2° indien een aanpassing van de arbeidsomstandigheden of van de risicogebonden werktijden technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijze niet kan worden verlangd, zorgt de werkgever ervoor dat de betrokken werkneemster andere in haar toestand toelaatbare arbeid kan verrichten;
3° indien overplaatsing technisch of objectief niet mogelijk is of om gegronde redenen redelijkerwijs niet kan worden verlangd, wordt de uitvoering van de arbeidsovereenkomst van de betrokken werkneemster geschorst of wordt de persoon wiens rechtspositie eenvoudig door de overheid is geregeld vrijgesteld van arbeid.
Voor risico's waaraan elke blootstelling moet worden verboden en waarvan de lijst is vastgesteld door de Koning, moet de werkgever één van de in het eerste lid bedoelde maatregelen onmiddellijk toepassen.
Eén van de in het eerste lid bedoelde maatregelen wordt eveneens toegepast wanneer de werkneemster een gevaar of aandoening aanvoert die met haar toestand verband houdt en aan het verrichten van arbeid kan te wijten zijn, op voorwaarde dat de arbeidsgeneesheer tot wie zij zich richt een risico bedoeld in dit artikel vaststelt.
Onverminderd de bepalingen van artikel 43bis, moet de werkneemster zodra de periode waarvoor één van de in het eerste lid bedoelde maatregelen van toepassing is verstreken is, onder dezelfde voorwaarden als tevoren worden te werk gesteld.
§ 2. De in § 1 bedoelde maatregelen worden voorgesteld door de arbeidsgeneesheer of door een andere geneesheer in de ondernemingen waarin geen beroep op een arbeidsgeneesheer moet worden gedaan. De kosten zijn ten laste van de werkgever.
§ 3. De Koning bepaalt de voorwaarden en de nadere regels betreffende de toepassing van de in dit artikel bedoelde maatregelen.
Hij bepaalt tevens de voorwaarden en de nadere regels volgens welke de werkneemster de verklaring tot ongeschiktheid van de geneesheer kan betwisten.
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-828d324ceb43c91736ea514e (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Tekst
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-0a169506cffeeaf48dd9c3c5 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Artikel 1. Dit besluit is van toepassing op de werklieden die, in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren :
1° als chauffeur belast zijn met het vervoer van materialen en gereedschap naar de werven van de onderneming;
2° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen voor handel in bouwmaterialen;
3° als chauffeur of als aangestelde tewerkgesteld zijn aan werken van vervoer in de ondernemingen die gebruiksklaar beton produceren en/of leveren.
Onder aangestelde wordt verstaan het niet-rijdend personeel belast met het laden en lossen van de vrachtwagens.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-61c1ead270085e8ff747f2e7 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 2. Voor de vaststelling van de arbeidsduur worden de wachttijden bij het laden of lossen, en de wachttijden tengevolge van rijverboden niet als arbeidstijd beschouwd.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 1° en 2°, zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de arbeiders tewerkgesteld als chauffeur, bedoeld in artikel 1, 3°, zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-58498185e52e5058354349be (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 3. Voor de vaststelling van de arbeidsduur van het niet-rijdend personeel aangesteld tot laden en lossen wordt de voorziene beschikbaarheidstijd gedurende dewelke de arbeider ter beschikking staat van de werkgever, alhoewel hij geen prestatie kan leveren noch een andere bijkomende activiteit kan uitoefenen wegens de afwezigheid van voertuigen en/of van goederen waarmede hij zich zou moeten bezighouden, niet als arbeidstijd beschouwd.
Voor de aangestelde bedoeld in artikel 1, 2° zijn deze voorziene beschikbaarheidstijden beperkt tot twee uren per dag, met een maximum van tien uren per week.
Voor de aangestelde bedoeld in artikel 1, 3° zijn deze voorziene beschikbaarheidstijden beperkt tot één uur per dag, met een maximum van vijf uren per week.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-9900133db53b0fd50d9e2787 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 4. De werkgever die een mobiele werknemer tewerkstelt, verzoekt hem schriftelijk een overzicht te geven van de bij een andere werkgever gepresteerde arbeidstijd als mobiele werknemer. De mobiele werknemer verstrekt deze gegevens eveneens schriftelijk.
Voor de toepassing van dit artikel wordt onder mobiele werknemer verstaan de werknemer die vervoersactiviteiten uitvoert.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-a2bb0f3293ed0cdf698b30d6 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 5. Het koninklijk besluit van 12 augustus 2008 betreffende de arbeidsduur van het personeel tewerkgesteld in sommige ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf wordt opgeheven.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-6b76761dc4d9830735bae680 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 6. Dit besluit treedt in werking de dag waarop het in het Belgisch Staatsblad wordt bekendgemaakt.
```

### pc124-drivers-working-time-royal-decree-2009-07-12 p-aa10f50f0113b0d6d3881354 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 7. De Minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 12 juli 2009.
ALBERT
Van Koningswege :
De Vice-Eerste Minister en Minister van Werk en Gelijke kansen,
Mevr. J. MILQUET
```

### work-transparency-directive-transposition-act-2022-10-07 p-d3499167eab41b78da56f173 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 20. De werkgever kan zijn werknemer niet verbieden om buiten zijn werkrooster te werken voor een of meerdere andere werkgevers of hem om die reden te onderwerpen aan een nadelige behandeling, behalve indien dit wettelijk is toegelaten.
Afdeling 3. - Verplichte opleidingen
```

### work-transparency-directive-transposition-act-2022-10-07 p-5586e368a5e669841a6ef211 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 21. De werkgever moet kosteloos aan zijn werknemer de opleidingen aanbieden wanneer die noodzakelijk zijn voor de werknemer om het werk waarvoor hij is aangeworven, uit te voeren en wanneer die moeten worden verstrekt door de werkgever in toepassing van een wettelijke regeling of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
De tijd gedurende dewelke de werknemer de opleiding volgt bedoeld in het eerste lid moet worden beschouwd als arbeidstijd.
De opleidingen bedoeld in het eerste lid vinden plaats tijdens de werkuren, tenzij kan worden aangetoond dat het organiseren ervan tijdens de werkuren onmogelijk is.
```

### work-transparency-directive-transposition-act-2022-10-07 p-b81dc7cad52b4da4f61a9c44 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Art. 22. Artikel 22bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 27 december 2006 en laatstelijk gewijzigd bij de wet van 8 mei 2022, wordt aangevuld met een paragraaf 9, luidende:
" § 9. De opleidingen voorzien in artikel 21 van de wet van 7 oktober 2022 houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en van de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie kunnen niet het voorwerp uitmaken van een scholingsbeding.".
Afdeling 4. - Overgang naar een andere vorm van werk
```

### work-transparency-directive-transposition-act-2022-10-07 p-0ce63d34d81bea3502263cf9 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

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
Dossiernummer : 2022100709
Naar boven
Naar boven
```

### work-transparency-directive-transposition-act-2022-10-07 p-f0c47c85993cca91ca12cc36 (cited by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Titel
2022206298
7 OKTOBER 2022. - Wet houdende gedeeltelijke omzetting van Richtlijn (EU) 2019/1152 van het Europees Parlement en de Raad van 20 juni 2019 betreffende transparante en voorspelbare arbeidsvoorwaarden in de Europese Unie
Bron: Werkgelegenheid, Arbeid en Sociaal Overleg
Publicatie: 31 oktober 2022
Nummer: 2022206298
bladzijde: 79155
Dossiernummer: 2022-10-07/09
Inwerkingtreding : 10 november 2022
Deze tekst heeft de volgende teksten gewijzigd:
1989021231 1965040816 1987012597 1978070303 2015205102 2010A09589
```

### work-transparency-directive-transposition-act-2022-10-07 p-c6e2909bca0ed78178c0a625 (context by lk-cec56ed6-a256-4e25-8a79-29a19e5f77d6)

```text
Inhoudstafel
Hoofdstuk I. - Inleidende bepalingen
```

### nar-cao-108-temporary-work-coordinated p-9d414fa2ec0ba5d065f66d2d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 40
De ondertekenende organisaties verbinden er zich toe het gebruik van opeenvolgende dagcontracten voor uit-
zendarbeid om de twee jaar te evalueren.
3
Aldus gewijzigd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
4
Opgeheven door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
5
Tekst van § 3 is § 2 geworden door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 3).
cao 108/19. 24.07.2018
[Deze evaluatie gebeurt op basis van onder meer de trimestriële schriftelijke rapportering van de RSZ-gegevens
aan de Nationale Arbeidsraad.]6
HOOFDSTUK VII - ARBEIDSOVEREENKOMST VOOR ONBEPAALDE TIJD
```

### nar-cao-108-temporary-work-coordinated p-a533d12b2cc87b0e69fa385a (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 41
De arbeidsovereenkomst tussen het uitzendbureau en de uitzendkracht is beëindigd en die werknemer en de ge-
bruiker zijn verbonden door een arbeidsovereenkomst voor onbepaalde tijd in de navolgende gevallen :
- indien de gebruiker in strijd met de bepalingen van de artikelen 4 en 8 een uitzendkracht tewerkstelt of blijft
tewerkstellen om een werknemer wiens arbeidsovereenkomst werd beëindigd te vervangen;
- indien de gebruiker in strijd met de bepalingen van de artikelen 5, 10 en 11, § 2 een uitzendkracht tewerkstelt of
blijft tewerkstellen bij tijdelijke vermeerdering van werk;
- indien de gebruiker een uitzendkracht blijft tewerkstellen nadat het uitzendbureau kennis heeft gegeven van zijn
beslissing die werknemer, met toepassing van artikel 19, terug te trekken bij staking of lock-out;
- indien de gebruiker in strijd met de artikelen 26 en 27 een uitzendkracht tewerkstelt of blijft tewerkstellen in
het kader van het motief instroom;
- indien de gebruiker in strijd met de bepalingen van artikel 21 van de wet van 24 juli 1987 betreffende de tijde-
lijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers een
uitzendkracht die hem ter beschikking is gesteld door een uitzendbureau tewerkstelt zonder dat er een arbeids-
overeenkomst is gesloten en/of met het oog op het verrichten van een andere dan de bij artikel 1 van de ge-
noemde wet en deze collectieve arbeidsovereenkomst bedoelde of toegelaten tijdelijke arbeid;
- indien de gebruiker een uitzendkracht tewerkstelt in strijd met de bepalingen van artikel 23 van de wet van 24
juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten
behoeve van gebruikers.
HOOFDSTUK VIII - OPHEFFINGSBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-79067585ff06d18e2dad1ae9 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 42
```

### nar-cao-table-2026-04 p-e9b29f8ab1f67c39c515832d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
103/6 27.09.2022 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 19.10.2022 Algemeen verbindend verklaard bij KB van 7
invoering van een stelsel van tijdskrediet, loopbaanvermindering november 2022 (BS van 19 december 2022)
en landingsbanen
103/7 21.10.2025 Cao tot aanpassing van de cao nr. 103 van 27 juni 2012 tot 14.11.2025 Algemeen verbindend verklaard bij KB van 19
invoering van een stelsel van tijdskrediet, loopbaanvermindering december 2025 (BS van 31 december 2025)
en landingsbanen
104 27.06.2012 Cao over de uitvoering van een werkgelegenheidsplan oudere 18.07.2012 Algemeen verbindend verklaard bij KB van 24
werknemers in de onderneming oktober 2012 (BS van 8 november 2012)
105 28.03.2013 Cao tot vaststelling van de voorwaarden voor de toekenning van een 10.04.2013 Algemeen verbindend verklaard bij KB van 14
aanvullende vergoeding in het kader van de werkloosheid met oktober 2013 (BS van 24 oktober 2013)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
werknemers met ernstige lichamelijke problemen, indien zij worden
ontslagen
50.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
106 28.03.2013 Cao tot vaststelling, voor 2013 en 2014, van de voorwaarden voor 10.04.2013 Algemeen verbindend verklaard bij KB van 14
de toekenning van een aanvullende vergoeding in het kader van de oktober 2013 (BS van 24 oktober 2013)
regeling van werkloosheid met bedrijfstoeslag voor sommige
oudere werknemers die worden ontslagen en die 20 jaar
```

### nar-cao-table-2026-04 p-6e9be9126afa307334abd45a (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
nachtarbeid hebben verricht of tewerkgesteld zijn in het
bouwbedrijf en arbeidsongeschikt zijn
107 28.03.2013 Cao betreffende het kliksysteem voor het behoud van de 10.04.2013 Algemeen verbindend verklaard bij KB van 7
aanvullende vergoeding in het kader van bepaalde stelsels van november 2013 (BS van 21 november 2013)
werkloosheid met bedrijfstoeslag
108 16.07.2013 Cao betreffende de tijdelijke arbeid en de uitzendarbeid 25.07.2013 Algemeen verbindend verklaard bij KB van 26
januari 2014 (BS van 10 februari 2014)
108/2 24.07.2018 Cao tot aanpassing van de cao nr. 108 van 16 juli 2013 betreffende 07.11.2018 Algemeen verbindend verklaard bij KB van 20
de tijdelijke arbeid en de uitzendarbeid januari 2019 (BS van 4 februari 2019)
108/3 29.11.2022 Cao tot wijziging van de cao nr. 108 van 16 juli 2013 betreffende 22.12.2022 Algemeen verbindend verklaard bij KB van 15
de tijdelijke arbeid en de uitzendarbeid januari 2023 (BS van 27 maart 2023)
109 12.02.2014 Cao betreffende de motivering van het ontslag 18.02.2014 Algemeen verbindend verklaard bij KB van 9
maart 2014 (BS van 20 maart 2014)
110 12.02.2014 Cao betreffende de techniek voor de omrekening van het "gezond- 18.02.2014 Algemeen verbindend verklaard bij KB van 9
heidsindexcijfer" (basis 2004 = 100) naar het "gezondheidsindex- maart 2014 (BS van 20 maart 2014)
cijfer" (basis 2013 = 100) in de collectieve arbeidsovereenkomsten
51.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
111 27.04.2015 Cao tot vaststelling, voor 2015 en 2016, van de voorwaarden voor 19.05.2015 Algemeen verbindend verklaard bij KB van 19
```

### nar-cao-table-2026-04 p-b237403bf7baf1a15f91e78d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
de toekenning van een bedrijfstoeslag in het kader van het stelsel juni 2015 (BS van 15 juli 2015)
van werkloosheid met bedrijfstoeslag voor sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en arbeids-
ongeschikt zijn
112 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015 en 19.05.2015 Algemeen verbindend verklaard bij KB van 19
2016, van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers die worden ontslagen en die 20 jaar hebben gewerkt in
een regeling van nachtarbeid, die hebben gewerkt in een zwaar
beroep of die hebben gewerkt in het bouwbedrijf en
arbeidsongeschikt zijn
113 27.04.2015 Cao tot vaststelling op interprofessioneel niveau, voor 2015-2016, 19.05.2015 Algemeen verbindend verklaard bij KB van 19
van de leeftijd vanaf welke een stelsel van werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag kan worden toegekend aan sommige oudere
werknemers in een zwaar beroep die worden ontslagen
114 27.04.2015 Cao tot vaststelling van de voorwaarden voor de toekenning van 19.05.2015 Algemeen verbindend verklaard bij KB van 19
een bedrijfstoeslag in het kader van de werkloosheid met juni 2015 (BS van 15 juli 2015)
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
```

### nar-cao-108-temporary-work-coordinated p-a8c3897d91738003654b3b5e (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 2. De collectieve arbeidsovereenkomst nr. 58 van 7 juli 1994 tot vervanging van de collectieve arbeidsover-
eenkomst nr. 47 van 18 december 1990 betreffende de na te leven procedure en de duur van de tijdelijke
arbeid, gewijzigd door de collectieve arbeidsovereenkomsten nr. 58 bis van 25 juni 1997 en nr. 58 ter van
19 december 2001, wordt opgeheven en vervangen door deze overeenkomst.
6
Ingevoegd door de collectieve arbeidsovereenkomst nr. 108/2 van 24 juli 2018 (artikel 4).
cao 108/20. 24.07.2018
HOOFDSTUK IX - SLOTBEPALINGEN
```

### nar-cao-108-temporary-work-coordinated p-0a3fe81f43e9b68c13499ae7 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 43
Deze collectieve arbeidsovereenkomst is gesloten voor onbepaalde tijd.
Ze treedt in werking op dezelfde datum als de bepalingen tot wijziging van de wet van 24 juli 1987 betreffende
de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers,
met uitzondering van § 2 van artikel 28, die in werking zal treden op hetzelfde ogenblik als de wetsbepalingen
die zijn aangenomen naar aanleiding van arrest nr. 125/2011 van 7 juli 2011 van het Grondwettelijk Hof.
Zij kan op verzoek van de meest gerede ondertekenende partij worden herzien of opgezegd, met inachtneming
van een opzeggingstermijn van zes maanden.
Gedaan te Brussel, op zestien juli tweeduizend dertien.
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de
paritaire comités vraagt de Nationale Arbeidsraad dat deze overeenkomst bij koninklijk besluit algemeen verbin-
dend wordt verklaard, met uitzondering van de artikelen 9 en 40.
------------------------
cao 108/21. 24.07.2018
BIJLAGE 1: OVEREENSTEMMINGSTABEL
Cao nr. 108 Cao nr. 36/cao nr. 58/nieuwe bepalingen
```

### nar-cao-108-temporary-work-coordinated p-9c46e56f355fb9393d9ec7d1 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 1, § 1 Artikel 2, § 5 I.A cao nr. 36 (opschrift) ; artikel 1
cao nr. 58 ; nieuwe bepaling
```

### pc124-agency-work-binding-2015-10-26 p-df21f1cf70ab7f9226add393 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 26 oktober 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 4 december 2014
Vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (Overeenkomst geregistreerd op 3 maart 2015 onder het nummer 125614/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-agency-work-binding-2015-10-26 p-eddb7dfe007bab49258fe4d4 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die ressorteren onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "fbz-fse Constructiv" : het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf - fbz-fse Constructiv";
- "navb-cnac Constructiv" : het Nationaal Actiecomité voor Veiligheid en Hygiëne in het Bouwbedrijf - navb-cnac Constructiv.
Voor de toepassing van deze collectieve arbeidsovereenkomst worden met werknemers gelijkgesteld de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon. Worden met werkgevers gelijkgesteld, de personen die de hierboven genoemde met werknemers gelijkgestelde personen tewerkstellen.
HOOFDSTUK II. - Gevallen waarin uitzendarbeid toegelaten is in het bouwbedrijf
```

### pc124-agency-work-binding-2015-10-26 p-b8253394cb8ee94ef9ec5fbd (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Art. 2. Deze collectieve arbeidsovereenkomst stelt de voorwaarden en de modaliteiten vast waarbij uitzendarbeid in het bouwbedrijf toegelaten is en bepaalt de voorwaarden waaraan de gebruikers moeten voldoen.
```

### pc124-agency-work-binding-2015-10-26 p-31d75e5b863cdd6875d7c201 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Art. 14. De bepalingen van het koninklijk besluit van 19 februari 1997 tot vaststelling van de maatregelen betreffende de veiligheid en de gezondheid op het werk van uitzendkrachten zijn onverkort van toepassing.
Meer bepaald, moet de gebruiker vóór de terbeschikkingstelling van een uitzendkracht, aan het uitzendkantoor bouw een nauwkeurige omschrijving geven van de verlangde beroepskwalificatie en de specifieke kenmerken van de in te nemen werkpost, evenals van het resultaat van de aan het uit te voeren werk verbonden risicoanalyse bedoeld in de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, en haar uitvoeringsbesluiten.
Meer bepaald, dienen de uitzendkrachten over dezelfde werkkleding en de gepaste persoonlijke beschermingsmiddelen te beschikken als de andere werknemers die aan dezelfde gevaren blootgesteld zijn, zodanig dat de uitzendkracht hetzelfde niveau van bescherming geniet als de andere werknemers van de onderneming.
De verantwoordelijkheid voor het leveren en het behoud in gebruiksklare staat van de werkkleding en de gepaste persoonlijke beschermingsmiddelen ligt bij de gebruiker bij wie de uitzendkracht ter beschikking wordt gesteld.
De gebruiker die uitzendkrachten tewerkstelt zal bij een arbeidsongeval van de uitzendkracht de wettelijke verplichte meldingen verrichten en het arbeidsongeval opnemen in zijn statistieken.
HOOFDSTUK IV. - Sancties
```

### pc124-agency-work-binding-2015-10-26 p-2eddfc6f108e84c0434cd3f5 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Art. 15. De arbeidsovereenkomst tussen het uitzendkantoor bouw en de uitzendkracht is beëindigd en deze laatste en de gebruiker zijn verbonden door een arbeidsovereenkomst van onbepaalde duur in de navolgende gevallen :
- in de gevallen bedoeld in artikel 41 van de collectieve arbeidsovereenkomst nr. 108 van 16 juli 2013, gesloten in Nationale Arbeidsraad, betreffende de tijdelijke arbeid en de uitzendarbeid;
- indien de gebruiker, in strijd met de bepalingen van artikelen 3, 5, 7, 8, 11 en 12 van onderhavige collectieve arbeidsovereenkomst een uitzendkracht tewerkstelt.
In deze gevallen kan een gebruiker geen beroep meer doen op uitzendarbeid gedurende een periode van 12 maanden.
HOOFDSTUK V. - Diverse bepalingen
```

### pc124-agency-work-binding-2015-10-26 p-678d0f38b769f0c626480bac (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Art. 16. Het Paritair Comité voor het bouwbedrijf dient jaarlijks het activiteitenverslag, opgesteld door de uitzendkantoren, te ontvangen. Deze verslagen dienen als basis voor de evaluatie van de uitzendarbeid bouw.
Het Paritair Comité voor het bouwbedrijf zal de uitzendarbeid in de bouwsector evalueren.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-agency-work-binding-2015-10-26 p-502fe3da9537254ce449a857 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Art. 3. Uitzendarbeid is in het bouwbedrijf enkel toegelaten in de volgende drie gevallen :
- bij vervanging van een werkonbekwame vaste arbeider die met een arbeidsovereenkomst verbonden is met een onderneming bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst;
- bij tijdelijke vermeerdering van het werkvolume;
- bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom).
In ieder geval dient de gebruiker er op toe te zien dat de uitzendkracht een attest (veiligheidspas) kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding heeft genoten van ten minste 16 uur.
Het programma voor deze veiligheidsopleidingen wordt opgesteld en het attest wordt afgeleverd door navb-cnac Constructiv.
Dit attest is niet vereist voor de uitzendkrachten die reeds in het bezit zijn van een attest afgeleverd door of door navb-cnac Constructiv conform verklaard, dat afgeleverd werd bij het einde van hun leertijd of die ten minste 5 jaar ervaring hebben in de bouwsector in de laatste 15 jaar of die het bewijs kunnen voorleggen dat zij reeds een veiligheidsopleiding "bouw" hebben genoten.
Daarenboven moet de uitzendkracht in het bezit zijn van een C 3.2 A werkloosheidsdocument dat afgeleverd werd door fbz-fse Constructiv op naam van het uitzendkantoor en door hen vervolledigd wordt met de naam en het adres van de uitzendkracht.
Commentaar
Onderhavige collectieve arbeidsovereenkomst geldt als verduidelijking van de beperkingen en voorwaarden vastgelegd in de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid. Overeenkomstig de bepalingen van deze collectieve arbeidsovereenkomst kunnen de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst enkel beroep doen op uitzendkrachten in de drie opgesomde gevallen.
De beperkingen op het gebruik van uitzendarbeid in de ondernemingen bedoeld in artikel 1 van deze collectieve arbeidsovereenkomst zijn ingegeven door veiligheidsoverwegingen als bescherming van de uitzendkracht. Zo is het noodzakelijk dat de uitzendkracht een attest kan voorleggen waaruit blijkt dat hij een veiligheidsopleiding bouw heeft gevolgd. Het programma van deze veiligheidsopleidingen wordt opgesteld door het sectoraal instituut voor de veiligheid en de preventie in de bouwsector "navb-cnac Constructiv".
De statistieken arbeidsongevallen tonen aan dat de ongevallen zich vooral situeren in sectoren waar voornamelijk handenarbeid wordt verricht. Arbeiders die actief zijn in de bouwsector en de uitzendsector lopen een groter risico op arbeidsongevallen dan arbeiders tewerkgesteld in andere minder arbeidsintensieve sectoren.
Bovendien tonen dezelfde statistieken aan dat uitzendkrachten twee keer meer kansen hebben op een arbeidsongeval dan een vaste arbeider. Zo lag in 2012 het aantal arbeidsongevallen bij de uitzendkrachten op 129 voor 1000 uitzendkrachten terwijl het aantal arbeidsongevallen amper op 64 voor 1000 arbeiders ligt bij de bedrijven van de privésector zonder uitzendkrachten.
Deze vaststellingen rechtvaardigen het nemen van bijzondere maatregelen ter bescherming van de veiligheid en de gezondheid van de uitzendkrachten.
```

### pc124-agency-work-binding-2015-10-26 p-b17925d98682f03f4cfb403c (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
§ 1. De vervanging van een werkonbekwame vaste arbeider
```

### pc124-agency-work-binding-2015-10-26 p-15bd395b4ba12898092f47ff (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
§ 2. Uitzendarbeid bij een tijdelijke vermeerdering van het werkvolume
```

### pc124-agency-work-binding-2015-10-26 p-8fda164f08f57466303ad630 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 5. Bij tijdelijke vermeerdering van het werkvolume, kan de werkgever een beroep doen op uitzendarbeid indien hij daaromtrent de toestemming heeft van de meerderheid van de syndicale afvaardiging van de onderneming. Bij ontstentenis van een syndicale afvaardiging, dient het uitzendkantoor aan het sociaal fonds van de uitzendarbeid te melden dat er een beroep wordt gedaan op uitzendarbeid.
De toestemming van de syndicale afvaardiging heeft betrekking zowel op het aantal betrokken werknemers als op de periode gedurende welke de uitzendarbeid zal worden uitgeoefend, rekening houdend met de bepalingen van artikel 9.
```

### pc124-agency-work-binding-2015-10-26 p-c198da84ead0a28a907b5eee (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
§ 3. Uitzendarbeid bij invulling van een vacante betrekking bij de gebruiker met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de gebruiker voor diezelfde betrekking (instroom)
```

### pc124-agency-work-binding-2015-10-26 p-df0003c42b20e391a06576f5 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 6. Bij uitzendarbeid met het oog op het invullen van een vacante betrekking met de bedoeling om na afloop van de periode van terbeschikkingstelling de uitzendkracht vast in dienst te laten nemen door de ondernemingen bedoeld in artikel 1, kan de werkgever een beroep doen op uitzendarbeid indien hij de vakbondsafvaardiging heeft geïnformeerd en geraadpleegd vooraleer een beroep wordt gedaan op het motief instroom.
Die informatieverstrekking en raadpleging hebben betrekking op de motivering om een beroep te doen op dat motief, op de betrokken werkpost(en) en op de betrokken functie(s) die duidelijk moeten worden beschreven.
Onverminderd is de werkgever ertoe gehouden om aan de syndicale afvaardiging de informatie te bezorgen vermeld in artikelen 22 en 26 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume betreft.
HOOFDSTUK III. - Voorwaarden waaraan de onderneming moet voldoen
```

### pc124-agency-work-binding-2015-10-26 p-258fb3e61696574336d6bee5 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 7. Opdat een werkgever van een onderneming een beroep kan doen op uitzendkrachten, ter beschikking gesteld door een uitzendkantoor bouw, dient hij te ressorteren onder het Paritair Comité voor het bouwbedrijf.
Bovendien dient deze onderneming aan te tonen dat de voorwaarden betreffende de toegang tot het beroep in voorkomend geval vervuld zijn volgens de bepalingen van het koninklijk besluit van 29 januari 2007.
Deze onderneming mag ook niet het voorwerp uitmaken van een inhoudingsplicht zoals bepaald door het artikel 30bis, § 4, 1ste lid van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en het artikel 403, § 1 van het Wetboek van inkomstenbelasting 1992.
De bouwondernemingen kunnen enkel een beroep doen op een bouwuitzendkantoor dat op het ogenblik van het afsluiten van de overeenkomst in het bezit is van de vereiste gewestelijke erkenning als uitzendkantoor, zo deze erkenning voorgeschreven is. De overeenkomst tussen het bouwuitzendkantoor en de bouwonderneming vermeldt het erkenningsnummer van het uitzendkantoor.
Voor de toepassing van artikel 30bis van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en artikel 400 en volgende van het Wetboek van inkomstenbelasting 1992 heeft het bouwuitzendkantoor dat uitzendkrachten ter beschikking stelt van een bouwonderneming voor het uitvoeren van werken in onroerende staat, de hoedanigheid van onderaannemer van die bouwonderneming.
```

### pc124-agency-work-binding-2015-10-26 p-9f893a01906e298c9311c594 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 8. Bovendien kunnen de bouwondernemingen enkel een beroep doen op een bouwuitzendkantoor die over een aparte juridische structuur beschikt en die erkend is door de bevoegde overheden om uitzendactiviteiten in de bouwsector te verrichten.
Commentaar
Uit bepaalde studies over de instroom en uitstroom voor de bouwsector, uitgevoerd op vraag van de sociale partners uit de bouwsector, zijn er opmerkelijke vaststellingen gemaakt die rechtvaardigen dat de uitzendbedrijven actief in de bouwsector over een aparte juridische structuur dienen te beschikken. Dit is een noodzakelijke voorwaarde om de instroom en uitstroom opnieuw in evenwicht te krijgen en de situatie van de arbeidsmarkt binnen de bouwsector, en meer bepaald het aantal jongeren tewerkgesteld in de bouwsector via een uitzendkantoor, te verbeteren.
Uit deze studies is gebleken dat de bouwsector een opmerkelijk hoog niveau van uitstroom kent. Onder "uitstroom" verstaan we : het verloop van bouwvakarbeiders die na een bepaalde periode niet meer actief zijn in de bouwsector.
Tussen 2011 en 2012 hebben 14 pct. (ongeveer 23 000 arbeiders) van de bouwvakkers de bouwsector verlaten. De trend van de uitstroom voor de sector is sinds de laatste jaren in stijgende lijn. Indien we naar bepaalde subsectoren van de bouwsector kijken, stijgt het uitstroompercentage tot meer dan 22 pct..
Het is duidelijk dat vooral jongere bouwvakarbeiders de bouwsector verlaten. Het grootste aandeel ligt bij de bouwvakkers tot 30 jaar. Deze studie toont ook duidelijk aan dat er twee grote sectoren van bestemming zijn voor de sectorverlaters : bijna 40 pct. van hun komen terecht bij de werkloosheid en bijna 20 pct. van hun komen terecht bij de uitzendsector.
Indien we de vergelijking maken tussen de instroom en de uitstroom voor de sector merken we dat de bouwsector een dalend instroompercentage kent en een stijgend uitstroompercentage. De instroom is gedaald van ongeveer 14 pct. in 2004 tot minder dan 13 pct. in 2011. De uitstroom integendeel is gestegen van 11 pct. in 2004 tot bijna 14 pct. in 2011. Waar de sector in 2004 de uitstroom kon compenseren met een hoger percentage van instroom is sinds 2011 niet meer het geval.
Indien we de cijfers op een cumulatieve wijze bekijken stellen we vast dat van de bijna 160 000 bouwvakkers die in 2007 actief waren in de bouwsector er in 2012 nog maar 102 000 bouwvakkers actief zijn. Bijna 36 pct. of 58 000 bouwvakkers heeft sindsdien de bouwsector verlaten.
Deze vaststellingen tonen aan dat er een absolute nood is om de uitstroom voor de bouwsector tegen te gaan en alles in het werk te stellen om de instroom in de sector te verhogen om zo de situatie van de arbeidsmarkt in de sector te verbeteren.
Uit deze vaststelling van instroom- en uitstroompercentage en uit het feit dat de uitzendsector, na de werkloosheid, de grootste sector van bestemming is voor de sectorverlaters willen de sociale partners dat uitzendbedrijven actief in de bouwsector over een aparte juridische structuur beschikken. Op die manier streven de sociale partners naar een hogere instroom en een verbetering van de arbeidsmarkt binnen de bouwsector.
```

### pc124-agency-work-binding-2015-10-26 p-885245650cdeb31b65484f99 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 9. Uitzendarbeid is slechts mogelijk in de normale functies van de normale activiteit van de bouwonderneming en volgens de bepalingen van het arbeidsreglement met inbegrip van de daarin vermelde uurregelingen, eventueel impliciet gewijzigd door een overeenkomst inzake de arbeidstijdorganisatie, gesloten overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 42 van de Nationale Arbeidsraad of via de toetreding tot het sectoraal stelsel van de flexibele arbeidsweek.
De normale activiteit van de onderneming wordt onder andere bepaald door statuten van de onderneming, de inschrijving in de Kruispuntbank van Ondernemingen (KBO).
In ieder geval, een functie die kadert in de gereglementeerde beroepen kan enkel ter beschikking gesteld worden van een gebruiker die de voorwaarden van toegang tot het beroep bezit vastgesteld door de raad van bestuur van fbz-fse Constructiv.
```

### pc124-agency-work-binding-2015-10-26 p-05327ad65df6b7beca0dec82 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 10. Voor de ondernemingen die meer dan 10 arbeiders tewerkstellen op het ogenblik van de aanvraag voor uitzendkrachten, is het aantal dagprestaties dat door uitzendkrachten, in het kader van de tijdelijke vermeerdering van het werkvolume, kan worden gepresteerd beperkt. Het maximale aantal toegelaten dagprestaties bedraagt 10 pct. van de totale werkbare mandagen van het voorafgaande kalenderjaar.
Het aantal werkbare mandagen is het resultaat van de formule :
(aantal arbeiders x het aantal maanden ingeschreven in de onderneming) gedeeld door 12 en vermenigvuldigd met 219. Elke begonnen maand wordt beschouwd als een volledige maand.
```

### pc124-agency-work-binding-2015-10-26 p-6d469053bd19b9c942a87a5d (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Art. 11. De arbeidsovereenkomst voor uitzendarbeid die wordt gesloten tussen een bouwbedrijf en het uitzendkantoor bouw kan geen prestaties omvatten voor slechts één dag.
In het kader van de tijdelijke vermeerdering van het werkvolume mag een uitzendkracht maximaal 6 maanden tewerkgesteld worden als uitzendkracht in dezelfde onderneming.
Commentaar
Artikelen 10 en 11 van deze collectieve arbeidsovereenkomst zijn genomen in uitvoering van artikel 11 van collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid die voorziet in bijzondere voorwaarden en modaliteiten die in acht moeten genomen worden wat de duur en de procedure van uitzendarbeid in het kader van tijdelijke vermeerdering van het werkvolume in ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren.
Meer bepaalt voorziet artikel 11, § 1 van de collectieve arbeidsovereenkomst nr. 108 van de Nationale Arbeidsraad van 16 juli 2013 betreffende de tijdelijke arbeid en de uitzendarbeid in het verbod van afsluiten van dagcontracten tussen het uitzendkantoor en de uitzendkracht.
```

### pc124-agency-work-binding-2015-10-26 p-f22077f6985fe543f1326528 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Artikel 11, § 2 van dezelfde collectieve arbeidsovereenkomst voorziet dat de duur van de tewerkstelling van de uitzendkracht in de bouwsector in hetzelfde bouwbedrijf geen 6 maanden mag overschrijden.
```

### pc124-agency-work-binding-2015-10-26 p-8948372cbdd1714f4734e43e (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Art. 12. Overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 53 van de Nationale Arbeidsraad van 23 februari 1993 kan in geval van tijdelijke werkloosheid in de onderneming geen beroep gedaan worden op uitzendkrachten voor het werk dat normaal verricht wordt door de werknemers die tijdelijk werkloos gesteld zijn.
Bij collectief ontslag in de onderneming kan deze geen beroep doen op uitzendkrachten binnen een termijn van 6 maanden volgend op dit collectief ontslag.
```

### pc124-agency-work-binding-2015-10-26 p-8f31fbdc11c6f97d4e641d8a (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Art. 13. Een bouwonderneming kan een arbeider niet als uitzendkracht tewerkstellen indien hij in de loop van de 12 maanden voorafgaand aan de aanvraag, door deze onderneming werd ontslagen.
```

### nar-cao-108-temporary-work-coordinated p-a90ef5b76a9d191c6b8ce31d (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden en wanneer deze vervanging
gebeurt door middel van uitzendarbeid, is de duur van de vervanging beperkt tot een periode van zes
maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen met een totale duur van
maximaal zes maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-19d98034bd3bfb7678527945 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 4. De bepalingen van deze afdeling kunnen niet toegepast worden op de uitzendarbeid voor de ondernemin-
gen die ressorteren onder het paritair comité nr. 124 voor het bouwbedrijf.
Commentaar
De mogelijkheid om de duur van de uitzendarbeid van zes maanden te verlengen met zes maanden is ingegeven
door de bekommernis eenzelfde uitzendkracht aan het werk te kunnen houden na het verstrijken van zes maan-
den tewerkstelling. Op deze manier wordt immers vermeden dat na zes maanden tewerkstelling uitzendarbeid
voortgezet wordt met een andere uitzendkracht.
```

### nar-cao-108-temporary-work-coordinated p-4ba7748618e8ec327cf0b572 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 8
```

### pc124-agency-work-binding-2015-10-26 p-f5954f81477001ba9dd045d4 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Art. 17. Deze collectieve arbeidsovereenkomst vervangt deze van 24 juni 2005, gesloten in het Paritair Comité voor het bouwbedrijf, houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 76243/CO/124) en deze van 13 juni 2013, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 24 juni 2005 houdende vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienummer : 116030/CO/124).
Deze collectieve arbeidsovereenkomst wordt van kracht op 1 oktober 2014 en wordt gesloten voor een onbepaalde duur.
Zij kan door elk van de ondertekenende partijen worden opgezegd mits inachtneming van een opzeggingstermijn van 12 maanden bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 26 oktober 2015.
De Minister van Werk,
K. PEETERS
```

### pc124-agency-work-binding-2015-10-26 p-ef84c562e88cba7c27aa44d6 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2015-11-24&lg_txt=n&numac_search=2015204214 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 24 november 2015
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-agency-work-binding-2015-10-26 p-63336353d48f250131c92cca (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
26 OKTOBER 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-agency-work-binding-2015-10-26 p-e699a9bfa05b207e91682a74 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 4 december 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf.
```

### pc124-agency-work-binding-2015-10-26 p-3dc95ee99b1598d91ac941d2 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce)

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
Inhoudstafel van 24 november 2015
Numac : 2015204214
2015204214
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-ef249b10-115b-424c-9502-a48d47669865, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf, lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-ef249b10-115b-424c-9502-a48d47669865, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf, lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff, lk-76c47799-2c71-4dab-9ea7-f3847ac2b7ce, lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-ef249b10-115b-424c-9502-a48d47669865, lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf, lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### temporary-work-act-1987 p-004a668fe9eaa50f9aba4cb3 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
(2)<W 2026-05-18/10, art. 26, 035; Inwerkingtreding : 11-06-2026>
```

### temporary-work-act-1987 p-e5de4690e307dfe89bd5fd83 (cited by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Art. 8bis. [1 Opeenvolgende dagcontracten voor uitzendarbeid bij eenzelfde gebruiker zijn toegestaan voor zover de nood aan flexibiliteit voor het gebruik van dergelijke opeenvolgende dagcontracten kan worden aangetoond door de gebruiker. De nadere regels en voorwaarden waaronder de gebruiker de nood aan flexibiliteit kan aantonen worden bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst, afgesloten in de Nationale Arbeidsraad.
Wanneer de gebruiker de nood aan flexibiliteit niet kan aantonen overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid, is het uitzendbureau aan de uitzendkracht die werd tewerkgesteld met opeenvolgende dagcontracten voor uitzendarbeid behalve het loon ook een vergoeding verschuldigd die overeenstemt met het loon dat had moeten worden betaald indien een arbeidsovereenkomst voor uitzendarbeid van twee weken zou zijn gesloten.
Onder opeenvolgende dagcontracten voor uitzendarbeid wordt verstaan de arbeidsovereenkomsten voor uitzendarbeid bij eenzelfde gebruiker die elk een looptijd van 24 uur niet overschrijden en die elkaar onmiddellijk opvolgen of hooguit gescheiden worden door een feestdag of door de gewone inactiviteitsdagen die binnen de onderneming van de gebruiker gelden voor de categorie van werknemers waartoe de uitzendkracht behoort.]1
----------
(1)<Ingevoegd bij W 2013-06-26/04, art. 3, 018; Inwerkingtreding : 01-09-2013>
```

### temporary-work-act-1987 p-1be59d853ac438320f9e79d5 (context by lk-5120b853-166f-4dfb-95dc-ae10fa0ea05e, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Art. 8ter. [1 � 1. Een uitzendbureau kan met een uitzendkracht een arbeidsovereenkomst voor onbepaalde tijd afsluiten met het oog op het uitvoeren van opeenvolgende uitzendopdrachten bij een of meer gebruikers. Onder "uitzendopdrachten" verstaat men de periodes gedurende dewelke de uitzendkracht door het uitzendbureau ter beschikking wordt gesteld van een gebruiker met het oog op het uitvoeren van een bij of krachtens hoofdstuk I toegelaten tijdelijke arbeid.
De uitzendarbeidsovereenkomst voor onbepaalde tijd moet melding maken van de algemene voorwaarden met betrekking tot de uitvoering van de uitzendopdrachten en de arbeidsduur van de uitzendkracht, alsook een beschrijving bevatten van de betrekkingen waarvoor de uitzendkracht kan worden ingezet en die in overeenstemming zijn met zijn beroepskwalificatie.
Bij iedere uitzendopdracht die wordt uitgevoerd in het raam van een arbeidsovereenkomst voor onbepaalde tijd moet :
1� de bij artikel 17 bedoelde overeenkomst worden afgesloten tussen het uitzendbureau en de gebruiker;
2� door het uitzendbureau aan de uitzendkracht een zendingsbrief worden overhandigd, die de vermeldingen bevat die worden voorgeschreven door artikel 9 en, in voorkomend geval, door artikel 9bis. Deze zendingsbrief moet uiterlijk bij de aanvang van de uitzendopdracht aan de uitzendkracht worden bezorgd.
� 2. De in paragraaf 1 bedoelde arbeidsovereenkomst is onderworpen aan de regels inzake de voor onbepaalde tijd gesloten arbeidsovereenkomsten, ingesteld door de algemene wetgeving betreffende de arbeidsovereenkomsten, onder voorbehoud van hetgeen waarin door dit artikel is voorzien.
Deze arbeidsovereenkomst moet schriftelijk worden vastgesteld uiterlijk op het tijdstip waarop de uitzendkracht in dienst treedt van het uitzendbureau, volgens het model dat door het Paritair Comit� voor de uitzendarbeid wordt bepaald bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Voor de toepassing van het tweede lid wordt de elektronisch ondertekende arbeidsovereenkomst beschouwd als een schriftelijke overeenkomst, onder dezelfde voorwaarden als bepaald bij artikel 8.
Een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst kan voor de uitzendkrachten afwijkingen bepalen van de algemene regels inzake opzegging van arbeidsovereenkomsten voor onbepaalde tijd.
� 3. De in paragraaf 1 bedoelde arbeidsovereenkomst kan voorzien in periodes van onderbreking tussen twee uitzendopdrachten, die "periodes zonder uitzendopdracht" worden genoemd. Deze periodes worden gelijkgesteld met periodes van activiteit voor de vaststelling van de rechten inzake jaarlijkse vakantie, de berekening van de ancienniteit en de toepassing van de bepalingen van de wetten en overeenkomsten die rekening houden met de anci�nniteit van de werknemer in de onderneming.
Tijdens periodes zonder uitzendopdracht heeft de uitzendkracht recht op een minimum gewaarborgd uurloon voor elk uur van een voltijdse werkdag of -week dat hij niet wordt ter beschikking gesteld van een gebruiker. Het bedrag van dit uurloon, alsook de voltijdse dagelijkse en wekelijkse arbeidsduur die als referentie dient voor de berekening van het gewaarborgd loon, wordt door het Paritair Comit� voor de uitzendarbeid vastgesteld bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
Tijdens periodes zonder uitzendopdracht kan de uitvoering van de arbeidsovereenkomst niet worden geschorst omwille van gebrek aan werk wegens economische oorzaken.
Het Paritair Comit� voor de uitzendarbeid legt in een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst de nadere regels vast met betrekking tot de wijze waarop de uitzendkracht wordt verwittigd van iedere nieuwe uitzendopdracht die zich aandient op het einde van een periode zonder uitzendopdracht.
� 4. Tijdens periodes waarin de uitzendkracht, die met het uitzendbureau is verbonden door een arbeidsovereenkomst voor onbepaalde tijd, wordt ter beschikking gesteld van een gebruiker gelden de bepalingen van dit hoofdstuk, met dien verstande dat in artikel 9 en 9bis de woorden "arbeidsovereenkomst voor uitzendarbeid" worden begrepen als "zendingsbrief".
� 5. De mogelijkheid om een arbeidsovereenkomst voor onbepaalde tijd te sluiten, zoals bepaald bij dit artikel, kan slechts worden toegepast voor zover de in de paragrafen 2 en 3 bedoelde en door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomsten zijn vastgesteld.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 32, 027; Inwerkingtreding : 01-02-2017>
```

### nar-cao-108-temporary-work-coordinated p-475640c7e5bb9df96eef118c (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 6
```

### nar-cao-108-temporary-work-coordinated p-48b47c72d8c8851a90e278bb (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 1. Voor zover het gaat om werkzaamheden die niet behoren tot de gewone bedrijvigheden van de werkgever
wordt als uitzonderlijk werk beschouwd:
1° de werkzaamheden in verband met de voorbereiding, de werking en de voltooiing van jaarbeurzen, sa-
lons, congressen, studiedagen, seminaries, openbare manifestaties, stoeten, tentoonstellingen, recep-
ties, marktstudies, enquêtes, verkiezingen, speciale promoties, vertaling, verhuizingen;
2° het lossen van vrachtwagens, op voorwaarde dat de vakbondsafvaardiging van de onderneming die
een beroep doet op tijdelijke arbeid vooraf haar akkoord heeft betuigd;
3° secretariaatswerk voor zakenlui die tijdelijk in België verblijven;
4° werkzaamheden voor ambassades, consulaten en internationale organen, op voorwaarde dat de Belgi-
sche representatieve werknemersorganisaties vooraf toelating hebben verleend;
5° werkzaamheden met het oog op de kortstondige uitvoering van gespecialiseerde opdrachten die een
bijzondere beroepsbekwaamheid vereisen;
6° werkzaamheden bedoeld bij artikel 26 van de arbeidswet van 16 maart 1971;
7° de werken van inventarissen en balansen: de duur van de uitvoering van die werken is beperkt tot ze-
ven dagen per kalenderjaar.
```

### nar-cao-108-temporary-work-coordinated p-f436b8c4d08253bf2248289e (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 2. Deze werkzaamheden mogen een periode van drie maanden niet overschrijden.
```

### nar-cao-108-temporary-work-coordinated p-a4aeb31fe532be6672503d39 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 3. In het geval bedoeld in § 1, 5° verwittigt de werkgever ten minste 24 uur vooraf de ambtenaar bedoeld bij
het koninklijk besluit van 9 december 1987 tot aanwijzing van de ambtenaren belast met het toezicht op
de uitvoering van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter be-
schikking stellen van werknemers ten behoeve van gebruikers en van de uitvoeringsbesluiten ervan en
met het verlenen van de machtigingen bedoeld in deze wet.
cao 108/5. 24.07.2018
De werkgever mag deze werkzaamheden niet door werknemers laten uitvoeren zonder vooraf een beroep
te hebben gedaan op de directeur van de subregionale tewerkstellingsdienst van de plaats waar de werk-
gever gevestigd is.
De werkgever bedoeld in het eerste en tweede lid van deze paragraaf is de gebruiker in geval van een be-
roep op uitzendarbeid.
Daarenboven wordt de voorafgaande instemming gevraagd van de vakbondsafvaardiging of, bij ontsten-
tenis daarvan, van de representatieve werknemersorganisaties die vertegenwoordigd zijn in het paritair
comité waaronder de onderneming die een beroep doet op tijdelijke arbeid ressorteert. In geval van on-
enigheid binnen de vakbondsafvaardiging kan dit akkoord verleend worden door het bevoegde paritair
comité.
HOOFDSTUK III - NA TE LEVEN PROCEDURE EN DUUR VAN DE TIJDELIJKE ARBEID IN HET KA-
DER VAN UITZENDARBEID
Afdeling I - Tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd
```

### nar-cao-108-temporary-work-coordinated p-3b2c17a1290a3d0ee05aac78 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6, lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 7
```

### nar-cao-108-temporary-work-coordinated p-d4d92bb925ae3108b47eac70 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
artikel 4 bedoelde ambtenaar mee te delen;
- dat paragraaf 4 een bijkomende verplichting oplegt aan het Fonds voor bestaanszekerheid voor de
uitzendkrachten: wanneer de tijdelijke vermeerdering van werk betrekking heeft op een onderneming zonder
vakbondsafvaardiging, die ressorteert onder het paritair comité nr. 124 voor het bouwbedrijf, moet de
mededeling, ontvangen van het uitzendbureau actief in het bouwbedrijf, aan het Provinciaal Bouwplatform
van de sector worden toegestuurd.
De aandacht wordt erop gevestigd dat het paritair comité voor het bouwbedrijf negen maanden na de
inwerkingtreding van de voornoemde sectorale overeenkomst de invoering van de uitzendarbeid in de sector
heeft willen evalueren.
Afdeling III - Uitvoering van een uitzonderlijk werk
```

### nar-cao-108-temporary-work-coordinated p-dd7cabfff44bb31ce61c24eb (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 12
Onverminderd het bepaalde in artikel 6 zijn de navolgende artikelen 13 tot 18 enkel van toepassing wanneer het
uitzonderlijk werk wordt verricht door uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-07745834d80db2585e6e447c (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 13
In afwijking van het bepaalde in artikel 6, § 3, vierde lid zijn de werkzaamheden bedoeld in artikel 6, § 1, 5°
toegelaten na de voorafgaande instemming van de vakbondsafvaardiging of, indien er geen vakbondsafvaardi-
ging is, na het volgen van de in artikel 17 geregelde procedure van het Fonds voor bestaanszekerheid.
In afwijking van het bepaalde in artikel 6, § 2 bedraagt de duur van deze werkzaamheden 6 maanden en kan de
duur verlengd worden zonder een totale duur van 12 maanden te overschrijden.
In geval van verlenging moet de procedure opnieuw worden gevolgd.
cao 108/10. 24.07.2018
```

### nar-cao-108-temporary-work-coordinated p-83e7bb4183404f362af8d978 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 14
De volgende werkzaamheden worden eveneens als uitzonderlijk werk beschouwd voor zover zij door uitzend-
krachten worden verricht binnen een naar inhoud, verlangde kwalificatie en duurtijd duidelijk afgelijnde op-
dracht:
- werkzaamheden in het kader van vormingsprojecten, waardoor uitzendkrachten zich gemakkelijker kunnen
integreren in de arbeidsmarkt;
- werkzaamheden als uitzendkracht in begeleidingsprojecten waarbij het de bedoeling is om werknemers die
getroffen worden door een collectief ontslag, zoals bedoeld door het koninklijk besluit van 24 mei 1976 be-
treffende het collectief ontslag of een sluiting van de onderneming, zoals bedoeld door de wet van 26 juni
2002 betreffende de sluiting van de ondernemingen, via een uitzendbureau te helpen bij het vinden van een
nieuwe arbeidsovereenkomst of dienstbetrekking.
```

### nar-cao-108-temporary-work-coordinated p-6059781f1cb375367acfefac (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 15
De in artikel 14 bedoelde werkzaamheden zijn toegelaten na voorafgaand akkoord tussen de gebruiker en de
vakbondsafvaardiging of, indien er geen vakbondsafvaardiging is, na het volgen van de in artikel 17 geregelde
procedure van het Fonds voor bestaanszekerheid voor de uitzendkrachten.
```

### nar-cao-108-temporary-work-coordinated p-c4b58434123cc17c7bab6788 (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
Artikel 16
```

### nar-cao-108-temporary-work-coordinated p-f9fa110eac293f01ec202c67 (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 1. De maximale duur van de in artikel 14 bedoelde werkzaamheden bedraagt zes maanden.
```

### nar-cao-108-temporary-work-coordinated p-5a58a8742ae155237802955a (cited by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
§ 2. De duur van de tewerkstelling kan met een tweede periode van zes maanden worden verlengd mits de in
```

### nar-cao-108-temporary-work-coordinated p-6ae1f716bd9aa05acdf6ffac (context by lk-64a6bcdd-02da-4e71-9c71-0b7f306c68c6)

```text
artikel 15 bedoelde procedure wordt nageleefd.
```

### nar-cao-108-temporary-work-coordinated p-7b96ed8eecb11e197539b1b3 (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 3
```

### nar-cao-108-temporary-work-coordinated p-e777438428110c081d684b6d (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag met
een opzeggingstermijn is de duur van de vervanging beperkt tot een periode van drie maanden, die ingaat bij
de beëindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-fe61edf3c28bb0671d044d90 (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden is de duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de be-
eindiging van de overeenkomst.
```

### nar-cao-108-temporary-work-coordinated p-697e132e7c3bb0be7991295f (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 3. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst anders werd beëindigd dan door
ontslag met een opzeggingstermijn of door ontslag om dringende reden is de duur van de vervanging be-
perkt tot een periode van drie maanden, die ingaat bij de beëindiging van de overeenkomst. Verlengingen
met een totale duur van maximaal drie maanden zijn echter mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-b99aed30b8f780e8b9797567 (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
Artikel 4
```

### nar-cao-108-temporary-work-coordinated p-a6f2b79b98802f35ed2504c8 (cited by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 1. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag
met een opzeggingstermijn en wanneer deze vervanging gebeurt door middel van uitzendarbeid, is de
duur van de vervanging beperkt tot een periode van zes maanden, die ingaat bij de beëindiging van de
overeenkomst. Verlenging met een duur van zes maanden is mogelijk.
```

### nar-cao-108-temporary-work-coordinated p-c588ff0035509590c9845079 (context by lk-c2556e80-ae06-4775-a81e-ff9336f64cff)

```text
§ 2. Bij tijdelijke vervanging van een werknemer wiens arbeidsovereenkomst werd beëindigd door ontslag om
dringende reden en wanneer deze vervanging gebeurt door middel van uitzendarbeid, is de duur van de
vervanging beperkt tot een periode van zes maanden, die ingaat bij de beëindiging van de overeenkomst.
Verlenging met een duur van zes maanden is mogelijk.
```

### pc124-barema-b-2026-02-01 p-41f9bc2b728af4408dbd4550 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
1,0000 7,1500 0,0619* 0,1000* 0,1579
2,0000 14,3000 0,1238* 0,2000* 0,3158
3,0000 14,3000 0,1857* 0,3000* 0,4737
4,0000 14,3000 0,2476* 0,4000* 0,6316
5,0000 14,3000 0,3095* 0,5000* 0,7895
6,0000 14,3000 0,3714* 0,6000* 0,9474
7,0000 14,9000 0,4333* 0,7000* 1,1053
8,0000 15,5000 0,4952* 0,8000* 1,2632
```

### pc124-barema-b-2026-02-01 p-79957891e2a623ed46d076e8 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
9,0000 16,1500 0,5571* 0,9000* 1,4211
10,0000 16,8000 0,6190 1,0000 1,5790
11,0000 17,3500 0,6809 1,1000 1,7369
12,0000 17,9000 0,7428 1,2000 1,8948
13,0000 18,4500 0,8047 1,3000 2,0527
14,0000 19,0000 0,8666 1,4000 2,2106
15,0000 19,5000 0,9285 1,5000 2,3685
16,0000 20,0000 0,9904 1,6000 2,5264
17,0000 21,1000 1,0523 1,7000 2,6843
18,0000 22,2000 1,1142 1,8000 2,8422
19,0000 22,7500 1,1761 1,9000 3,0001
20,0000 23,3000 1,2380 2,0000 3,1580
21,0000 23,8000 1,2999 2,1000 3,3159
22,0000 24,3000 1,3618 2,2000 3,4738
23,0000 24,9000 1,4237 2,3000 3,6317
24,0000 25,5000 1,4856 2,4000 3,7896
25,0000 26,0000 1,5475 2,5000 3,9475
26,0000 26,5000 1,6094 2,6000 4,1054
27,0000 27,0000 1,6713 2,7000 4,2633
28,0000 27,5000 1,7332 2,8000 4,4212
```

### pc124-barema-b-2026-02-01 p-82bf36008540b385a5f796e3 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
29,0000 28,0000 1,7951 2,9000 4,5791
30,0000 28,5000 1,8570 3,0000 4,7370
31,0000 29,0000 1,9189 3,1000 4,8949
32,0000 29,5000 1,9808 3,2000 5,0528
33,0000 30,2500 2,0427 3,3000 5,2107
34,0000 31,0000 2,1046 3,4000 5,3686
35,0000 32,0000 2,1665 3,5000 5,5265
36,0000 33,0000 2,2284 3,6000 5,6844
37,0000 33,0000 2,2903 3,7000 5,8423
38,0000 33,0000 2,3522 3,8000 6,0002
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
```

### pc124-barema-b-2026-02-01 p-9bcba660b8f3d47691ad240b (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
39,0000 33,5000 2,4141 3,9000 6,1581
40,0000 34,0000 2,4760 4,0000 6,3160
41,0000 34,5000 2,5379 4,1000 6,4739
42,0000 35,0000 2,5998 4,2000 6,6318
43,0000 36,0000 2,6617 4,3000 6,7897
44,0000 37,0000 2,7236 4,4000 6,9476
45,0000 37,7500 2,7855 4,5000 7,1055
46,0000 38,5000 2,8474 4,6000 7,2634
47,0000 39,0000 2,9093 4,7000 7,4213
48,0000 39,5000 2,9712 4,8000 7,5792
49,0000 40,0000 3,0331 4,9000 7,7371
50,0000 40,5000 3,0950 5,0000 7,8950
51,0000 41,0000 3,1569 5,1000 8,0529
52,0000 41,5000 3,2188 5,2000 8,2108
53,0000 42,0000 3,2807 5,3000 8,3687
54,0000 42,5000 3,3426 5,4000 8,5266
55,0000 43,0000 3,4045 5,5000 8,6845
56,0000 43,5000 3,4664 5,6000 8,8424
```

### pc124-barema-b-2026-02-01 p-a9b4e5aecc6b478bdba86f78 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
57,0000 44,5000 3,5283 5,7000 9,0003
58,0000 45,5000 3,5902 5,8000 9,1582
59,0000 45,5000 3,6521 5,9000 9,3161
60,0000 45,5000 4,0560 6,3600 9,4740
61,0000 46,7500 4,1236 6,4660 9,6319
62,0000 48,0000 4,1912 6,5720 9,7898
63,0000 48,0000 4,2588 6,6780 9,9477
64,0000 48,0000 4,3264 6,7840 10,1056
65,0000 48,0000 4,3940 6,8900 10,2635
66,0000 48,0000 4,4616 6,9960 10,4214
67,0000 48,0000 4,5292 7,1020 10,5793
68,0000 48,0000 4,5968 7,2080 10,7372
69,0000 49,5000 4,6644 7,3140 10,8951
70,0000 51,0000 4,7320 7,4200 11,0530
71,0000 51,0000 4,7996 7,5260 11,2109
72,0000 51,0000 4,8672 7,6320 11,3688
73,0000 52,0000 4,9348 7,7380 11,5267
74,0000 53,0000 5,0024 7,8440 11,6846
75,0000 53,0000 5,0700 7,9500 11,8425
76,0000 53,0000 5,1376 8,0560 12,0004
```

### pc124-barema-b-2026-02-01 p-48f594680d0669478015a577 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
77,0000 54,5000 5,2052 8,1620 12,1583
78,0000 56,0000 5,4600 8,4630 12,3162
79,0000 56,0000 5,5300 8,5715 12,4741
80,0000 56,0000 5,6000 8,6800 12,6320
81,0000 57,5000 5,6700 8,7885 12,7899
82,0000 59,0000 5,7400 8,8970 12,9478
83,0000 59,0000 5,8100 9,0055 13,1057
84,0000 59,0000 5,8800 9,1140 13,2636
```

### pc124-barema-b-2026-02-01 p-ba363d14391a0769709a6175 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
85,0000 59,0000 5,9500 9,2225 13,4215
86,0000 59,0000 6,0200 9,3310 13,5794
87,0000 60,0000 6,0900 9,4395 13,7373
88,0000 61,0000 6,1600 9,5480 13,8952
89,0000 61,0000 6,2300 9,6565 14,0531
90,0000 61,0000 6,3000 9,7650 14,2110
91,0000 61,0000 6,3700 9,8735 14,3689
92,0000 61,0000 6,4400 9,9820 14,5268
93,0000 62,0000 6,5100 10,0905 14,6847
94,0000 63,0000 6,5800 10,1990 14,8426
95,0000 63,0000 6,6500 10,3075 15,0005
96,0000 63,0000 6,7200 10,4160 15,1584
97,0000 64,0000 6,7900 10,5245 15,3163
98,0000 65,0000 6,8600 10,6330 15,4742
99,0000 65,0000 6,9300 10,7415 15,6321
100,0000 65,0000 7,0000 10,8500 15,7900
101,0000 65,0000 7,0700 10,9585 15,9479
102,0000 65,0000 7,1400 11,0670 16,1058
103,0000 66,0000 7,2100 11,1755 16,2637
104,0000 67,0000 7,5296 11,5440 16,4216
```

### pc124-barema-b-2026-02-01 p-f3e75c22e84083708091b13a (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
105,0000 68,0000 7,6020 11,6550 16,5795
106,0000 69,0000 7,6744 11,7660 16,7374
107,0000 69,0000 7,7468 11,8770 16,8953
108,0000 69,0000 7,8192 11,9880 17,0532
109,0000 69,0000 7,8916 12,0990 17,2111
110,0000 69,0000 7,9640 12,2100 17,3690
111,0000 69,0000 8,0364 12,3210 17,5269
112,0000 69,0000 8,1088 12,4320 17,6848
113,0000 71,0000 8,1812 12,5430 17,8427
114,0000 73,0000 8,2536 12,6540 18,0006
115,0000 73,0000 8,3260 12,7650 18,1585
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
```

### pc124-barema-b-2026-02-01 p-954638b85775d01466dce50e (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
116,0000 73,0000 8,3984 12,8760 18,3164
117,0000 73,0000 8,4708 12,9870 18,4743
118,0000 73,0000 8,5432 13,0980 18,6322
119,0000 73,0000 8,6156 13,2090 18,7901
120,0000 73,0000 8,6880 13,3200 18,9480
121,0000 74,5000 8,7604 13,4310 19,1059
122,0000 76,0000 8,8328 13,5420 19,2638
123,0000 76,0000 8,9052 13,6530 19,4217
124,0000 76,0000 8,9776 13,7640 19,5796
125,0000 76,0000 9,0500 13,8750 19,7375
126,0000 76,0000 9,1224 13,9860 19,8954
127,0000 76,0000 9,1948 14,0970 20,0533
128,0000 76,0000 9,2672 14,2080 20,2112
129,0000 77,5000 9,3396 14,3190 20,3691
130,0000 79,0000 10,0490 15,1060 20,5270
131,0000 80,5000 10,1263 15,2222 20,6849
132,0000 82,0000 10,2036 15,3384 20,8428
```

### pc124-barema-b-2026-02-01 p-591cf406484acf078e008459 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
133,0000 82,0000 10,2809 15,4546 21,0007
134,0000 82,0000 10,3582 15,5708 21,1586
135,0000 82,0000 10,4355 15,6870 21,3165
136,0000 82,0000 10,5128 15,8032 21,4744
137,0000 82,0000 10,5901 15,9194 21,6323
138,0000 82,0000 10,6674 16,0356 21,7902
139,0000 83,5000 10,7447 16,1518 21,9481
140,0000 85,0000 10,8220 16,2680 22,1060
141,0000 85,0000 10,8993 16,3842 22,2639
142,0000 85,0000 10,9766 16,5004 22,4218
143,0000 85,0000 11,0539 16,6166 22,5797
144,0000 85,0000 11,1312 16,7328 22,7376
145,0000 85,0000 11,2085 16,8490 22,8955
146,0000 85,0000 11,2858 16,9652 23,0534
147,0000 86,5000 11,3631 17,0814 23,2113
148,0000 88,0000 11,4404 17,1976 23,3692
149,0000 88,0000 11,5177 17,3138 23,5271
150,0000 88,0000 11,5950 17,4300 23,6850
151,0000 88,0000 11,6723 17,5462 23,8429
152,0000 88,0000 11,7496 17,6624 24,0008
```

### pc124-barema-b-2026-02-01 p-673198e057bcd65bd5d3cbc9 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
153,0000 88,0000 11,8269 17,7786 24,1587
154,0000 88,0000 11,9042 17,8948 24,3166
155,0000 91,0000 11,9815 18,0110 24,4745
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
156,0000 94,0000 12,7608 18,8604 24,6324
157,0000 94,0000 12,8426 18,9813 24,7903
158,0000 94,0000 12,9244 19,1022 24,9482
159,0000 94,0000 13,0062 19,2231 25,1061
160,0000 94,0000 13,0880 19,3440 25,2640
```

### pc124-barema-b-2026-02-01 p-6c8d051bd67bc89e2621d178 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
161,0000 94,0000 13,1698 19,4649 25,4219
162,0000 94,0000 13,2516 19,5858 25,5798
163,0000 96,0000 13,3334 19,7067 25,7377
164,0000 98,0000 13,4152 19,8276 25,8956
165,0000 98,0000 13,4970 19,9485 26,0535
166,0000 98,0000 13,5788 20,0694 26,2114
167,0000 98,0000 13,6606 20,1903 26,3693
168,0000 98,0000 13,7424 20,3112 26,5272
169,0000 99,5000 13,8242 20,4321 26,6851
170,0000 101,0000 13,9060 20,5530 26,8430
171,0000 101,0000 13,9878 20,6739 27,0009
172,0000 101,0000 14,0696 20,7948 27,1588
173,0000 101,0000 14,1514 20,9157 27,3167
174,0000 101,0000 14,2332 21,0366 27,4746
175,0000 102,5000 14,3150 21,1575 27,6325
176,0000 104,0000 14,3968 21,2784 27,7904
177,0000 104,0000 14,4786 21,3993 27,9483
178,0000 104,0000 14,5604 21,5202 28,1062
179,0000 104,0000 14,6422 21,6411 28,2641
180,0000 104,0000 14,7240 21,7620 28,4220
```

### pc124-barema-b-2026-02-01 p-793f29a23ca0b6beb7460cdb (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
181,0000 104,0000 14,8058 21,8829 28,5799
182,0000 104,0000 14,8876 22,0038 28,7378
183,0000 105,5000 14,9694 22,1247 28,8957
184,0000 107,0000 15,0512 22,2456 29,0536
185,0000 107,0000 15,1330 22,3665 29,2115
186,0000 107,0000 15,2148 22,4874 29,3694
187,0000 107,0000 15,2966 22,6083 29,5273
188,0000 107,0000 15,3784 22,7292 29,6852
189,0000 107,0000 15,4602 22,8501 29,8431
190,0000 107,0000 15,5420 22,9710 30,0010
191,0000 108,5000 15,6238 23,0919 30,1589
192,0000 110,0000 15,7056 23,2128 30,3168
193,0000 110,0000 15,7874 23,3337 30,4747
194,0000 110,0000 15,8692 23,4546 30,6326
195,0000 110,0000 15,9510 23,5755 30,7905
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
```

### pc124-barema-b-2026-02-01 p-6574bb8cbbcff977c408477c (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
196,0000 110,0000 16,0328 23,6964 30,9484
197,0000 110,0000 16,1146 23,8173 31,1063
198,0000 110,0000 16,1964 23,9382 31,2642
199,0000 111,5000 16,2782 24,0591 31,4221
200,0000 113,0000 16,3600 24,1800 31,5800
201,0000 113,0000 16,4418 24,3009 31,7379
202,0000 113,0000 16,5236 24,4218 31,8958
203,0000 113,0000 16,6054 24,5427 32,0537
204,0000 113,0000 16,6872 24,6636 32,2116
205,0000 113,0000 16,7690 24,7845 32,3695
206,0000 113,0000 16,8508 24,9054 32,5274
207,0000 114,5000 16,9326 25,0263 32,6853
208,0000 116,0000 17,5552 25,7088 32,8432
```

### pc124-barema-b-2026-02-01 p-6edce93f855e1fdfea07fdec (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
209,0000 117,5000 17,6396 25,8324 33,0011
210,0000 119,0000 17,7240 25,9560 33,1590
211,0000 119,0000 17,8084 26,0796 33,3169
212,0000 119,0000 17,8928 26,2032 33,4748
213,0000 119,0000 17,9772 26,3268 33,6327
214,0000 119,0000 18,0616 26,4504 33,7906
215,0000 119,0000 18,1460 26,5740 33,9485
216,0000 119,0000 18,2304 26,6976 34,1064
217,0000 121,0000 18,3148 26,8212 34,2643
218,0000 123,0000 18,3992 26,9448 34,4222
219,0000 123,0000 18,4836 27,0684 34,5801
220,0000 123,0000 18,5680 27,1920 34,7380
221,0000 123,0000 18,6524 27,3156 34,8959
222,0000 123,0000 18,7368 27,4392 35,0538
223,0000 124,5000 18,8212 27,5628 35,2117
224,0000 126,0000 18,9056 27,6864 35,3696
225,0000 126,0000 18,9900 27,8100 35,5275
226,0000 126,0000 19,0744 27,9336 35,6854
227,0000 126,0000 19,1588 28,0572 35,8433
228,0000 126,0000 19,2432 28,1808 36,0012
```

### pc124-barema-b-2026-02-01 p-a97418fae241b67ae94f16ab (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
229,0000 126,0000 19,3276 28,3044 36,1591
230,0000 126,0000 19,4120 28,4280 36,3170
231,0000 127,5000 19,4964 28,5516 36,4749
232,0000 129,0000 19,5808 28,6752 36,6328
233,0000 129,0000 19,6652 28,7988 36,7907
234,0000 129,0000 19,7496 28,9224 36,9486
235,0000 129,0000 19,8340 29,0460 37,1065
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
236,0000 129,0000 19,9184 29,1696 37,2644
```

### pc124-barema-b-2026-02-01 p-6c80dcf120b61694b61a7f09 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
237,0000 129,0000 20,0028 29,2932 37,4223
238,0000 129,0000 20,0872 29,4168 37,5802
239,0000 130,5000 20,1716 29,5404 37,7381
240,0000 132,0000 20,2560 29,6640 37,8960
241,0000 132,0000 20,3404 29,7876 38,0539
242,0000 132,0000 20,4248 29,9112 38,2118
243,0000 132,0000 20,5092 30,0348 38,3697
244,0000 132,0000 20,5936 30,1584 38,5276
245,0000 133,5000 20,6780 30,2820 38,6855
246,0000 135,0000 20,7624 30,4056 38,8434
247,0000 135,0000 20,8468 30,5292 39,0013
248,0000 135,0000 20,9312 30,6528 39,1592
249,0000 135,0000 21,0156 30,7764 39,3171
250,0000 135,0000 21,1000 30,9000 39,4750
251,0000 135,0000 21,1844 31,0236 39,6329
252,0000 135,0000 21,2688 31,1472 39,7908
253,0000 136,5000 21,3532 31,2708 39,9487
254,0000 138,0000 21,4376 31,3944 40,1066
255,0000 138,0000 21,5220 31,5180 40,2645
256,0000 138,0000 21,6064 31,6416 40,4224
```

### pc124-barema-b-2026-02-01 p-bf08a80364551377f3d64ce0 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
257,0000 138,0000 21,6908 31,7652 40,5803
258,0000 138,0000 21,7752 31,8888 40,7382
259,0000 139,5000 21,8596 32,0124 40,8961
260,0000 141,0000 22,5680 32,7860 41,0540
261,0000 143,0000 22,6548 32,9121 41,2119
262,0000 145,0000 22,7416 33,0382 41,3698
263,0000 145,0000 22,8284 33,1643 41,5277
264,0000 145,0000 22,9152 33,2904 41,6856
265,0000 145,0000 23,0020 33,4165 41,8435
266,0000 145,0000 23,0888 33,5426 42,0014
267,0000 145,0000 23,1756 33,6687 42,1593
268,0000 145,0000 23,2624 33,7948 42,3172
269,0000 146,5000 23,3492 33,9209 42,4751
270,0000 148,0000 23,4360 34,0470 42,6330
271,0000 148,0000 23,5228 34,1731 42,7909
272,0000 148,0000 23,6096 34,2992 42,9488
273,0000 148,0000 23,6964 34,4253 43,1067
274,0000 148,0000 23,7832 34,5514 43,2646
275,0000 149,5000 23,8700 34,6775 43,4225
CONSTRUCTION/BOUW - PC/CP 124
```

### pc124-barema-b-2026-02-01 p-97c45b44e5d9cad22459afb5 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
276,0000 151,0000 23,9568 34,8036 43,5804
277,0000 151,0000 24,0436 34,9297 43,7383
278,0000 151,0000 24,1304 35,0558 43,8962
279,0000 151,0000 24,2172 35,1819 44,0541
280,0000 151,0000 24,3040 35,3080 44,2120
281,0000 151,0000 24,3908 35,4341 44,3699
282,0000 151,0000 24,4776 35,5602 44,5278
283,0000 152,5000 24,5644 35,6863 44,6857
284,0000 154,0000 24,6512 35,8124 44,8436
```

### pc124-barema-b-2026-02-01 p-ec913d022a68deec6a3f4a41 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
285,0000 154,0000 24,7380 35,9385 45,0015
286,0000 154,0000 24,8248 36,0646 45,1594
287,0000 154,0000 24,9116 36,1907 45,3173
288,0000 154,0000 24,9984 36,3168 45,4752
289,0000 154,0000 25,0852 36,4429 45,6331
290,0000 154,0000 25,1720 36,5690 45,7910
291,0000 154,0000 25,2588 36,6951 45,9489
292,0000 154,0000 25,3456 36,8212 46,1068
293,0000 154,0000 25,4324 36,9473 46,2647
294,0000 154,0000 25,5192 37,0734 46,4226
295,0000 154,0000 25,6060 37,1995 46,5805
296,0000 154,0000 25,6928 37,3256 46,7384
297,0000 154,0000 25,7796 37,4517 46,8963
298,0000 154,0000 25,8664 37,5778 47,0542
299,0000 154,0000 25,9532 37,7039 47,2121
300,0000 154,0000 26,0400 37,8300 47,3700
301,0000 154,0000 26,1268 37,9561 47,5279
302,0000 154,0000 26,2136 38,0822 47,6858
303,0000 154,0000 26,3004 38,2083 47,8437
304,0000 154,0000 26,3872 38,3344 48,0016
```

### pc124-barema-b-2026-02-01 p-b021eeb544e287aacd4e1067 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
305,0000 154,0000 26,4740 38,4605 48,1595
306,0000 154,0000 26,5608 38,5866 48,3174
307,0000 154,0000 26,6476 38,7127 48,4753
308,0000 154,0000 26,7344 38,8388 48,6332
309,0000 154,0000 26,8212 38,9649 48,7911
310,0000 154,0000 26,9080 39,0910 48,9490
311,0000 154,0000 26,9948 39,2171 49,1069
312,0000 154,0000 27,0816 39,3432 49,2648
313,0000 154,0000 27,1684 39,4693 49,4227
314,0000 154,0000 27,2552 39,5954 49,5806
315,0000 154,0000 27,3420 39,7215 49,7385
CONSTRUCTION/BOUW - PC/CP 124
Terugbetaling reiskosten
Remboursement frais de transport
Nieuw barema geldig vanaf 1 februari 2026
Nouveau barème valable à partir du 1er février 2026
Barema B - Arbeiders die zich met andere vervoermiddelen verplaatsen
Barème B - Ouvriers se déplaçant par tous autres moyens
remboursement frais de indemnité de mobilité / mobiliteitsvergoeding
déplacement/ terugbetaling chauffeur seul/ chauffeur chauffeur de personnel/
```

### pc124-barema-b-2026-02-01 p-8916542a499a0ed487181ae2 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
distance totale réelle par reiskosten passager/ passagier alleen chauffeur van personeel
jour en km / werkelijke montant par semaine/
totale afstand per dag in km bedrag per week montant par jour/ bedrag per dag
316,0000 154,0000 27,4288 39,8476 49,8964
317,0000 154,0000 27,5156 39,9737 50,0543
318,0000 154,0000 27,6024 40,0998 50,2122
319,0000 154,0000 27,6892 40,2259 50,3701
320,0000 154,0000 27,7760 40,3520 50,5280
321,0000 154,0000 27,8628 40,4781 50,6859
322,0000 154,0000 27,9496 40,6042 50,8438
323,0000 154,0000 28,0364 40,7303 51,0017
324,0000 154,0000 28,1232 40,8564 51,1596
325,0000 154,0000 28,2100 40,9825 51,3175
326,0000 154,0000 28,2968 41,1086 51,4754
327,0000 154,0000 28,3836 41,2347 51,6333
328,0000 154,0000 28,4704 41,3608 51,7912
329,0000 154,0000 28,5572 41,4869 51,9491
330,0000 154,0000 28,6440 41,6130 52,1070
331,0000 154,0000 28,7308 41,7391 52,2649
332,0000 154,0000 28,8176 41,8652 52,4228
```

### pc124-travel-cao-2019-binding-2020-09-06 p-d7f0a0db5d684e3ca911dec5 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 3. Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het basisbedrag van de mobiliteitsvergoeding vastgesteld in functie van de werkelijke totale afstand die per dag wordt afgelegd, overeenkomstig de hieronder vermelde tabel. Het per dag verschuldigde bedrag van de mobiliteitsvergoeding wordt bekomen door het basisbedrag te vermenigvuldigen met het totaal aantal werkelijk afgelegde kilometers.
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0619 EUR 0 à 59 km 0,0619 EUR
60 tot 77 km 0,0676 EUR 60 à 77 km 0,0676 EUR
78 tot 103 km 0,0700 EUR 78 à 103 km 0,0700 EUR
104 tot 129 km 0,0724 EUR 104 à 129 km 0,0724 EUR
130 tot 155 km 0,0773 EUR 130 à 155 km 0,0773 EUR
156 tot 207 km 0,0818 EUR 156 à 207 km 0,0818 EUR
208 tot 259 km 0,0844 EUR 208 à 259 km 0,0844 EUR
260 km en meer 0,0868 EUR 260 km et plus 0,0868 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e44829585be2fbef060941d4 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 4. In afwijking op § 3 zijn de basisbedragen van de mobiliteitsvergoeding voor de arbeiders die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatsen naar de werf en voor wie geen collectief vervoer mogelijk is, als volgt vastgesteld :
Werkelijke totale afgelegde afstand per dag Mobiliteitsvergoeding per km heen en terug Distance totale réellement parcourue par jour Indemnité de mobilité par km aller et retour
0 tot 59 km 0,0650 EUR 0 à 59 km 0,0650 EUR
60 tot 77 km 0,0710 EUR 60 à 77 km 0,0710 EUR
78 tot 103 km 0,0735 EUR 78 à 103 km 0,0735 EUR
104 tot 129 km 0,0760 EUR 104 à 129 km 0,0760 EUR
130 tot 155 km 0,0812 EUR 130 à 155 km 0,0812 EUR
156 tot 207 km 0,0859 EUR 156 à 207 km 0,0859 EUR
208 tot 259 km 0,0886 EUR 208 à 259 km 0,0886 EUR
260 km en meer 0,0911 EUR 260 km et plus 0,0911 EUR
```

### pc124-travel-cao-2019-binding-2020-09-06 p-4aea565dda6372420894a8dd (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 5. In afwijking op §§ 3 en 4 heeft de arbeider die personeel naar en van de werkplaats vervoert, buiten de werkuren met een voertuig ter beschikking gesteld door de werkgever, gelet op de afstanden die moeten worden afgelegd en de bijzondere onkosten eigen aan de werkgever, recht ten titel van forfaitaire compensatie op een gecorrigeerde mobiliteitsvergoeding. Deze is gelijk aan 0,1579 EUR per werkelijk afgelegde kilometer vanaf de eerste kilometer. Bestaande onkostenvergoedingen die minstens gelijkwaardig zijn blijven van kracht.
Indien de reistijd per rit de 2 uur overschrijdt, zijn er twee chauffeurs.
De chauffeur die in opdracht van de werkgever personeel naar de plaats van tewerkstelling vervoert en/of terug met een voertuig van de werkgever, ontvangt de mobiliteitsvergoeding "chauffeur" voor de volledige rit, dus ook voor het traject dat hij alleen rijdt.
```

### pc124-travel-cao-binding-2024-09-01 p-f10d37be0057b8e753a4cd24 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten (registratienummer : 156421/CO/124) te wijzigen.
HOOFDSTUK II. - Wijzigende bepalingen
```

### pc124-travel-cao-binding-2024-09-01 p-6891b8ffff0f71a68f016629 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 3. In artikel 5, § 4 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt de tabel met de basisbedragen van de mobiliteitsvergoeding voor de arbeider die op vraag van de werkgever met een bedrijfsvoertuig zich alleen verplaatst naar de werf en voor wie geen collectief vervoer mogelijk is, vervangen door de volgende tabel :
Werkelijke totale afgelegde afstand per dag/
Distance totale réellement parcourue par jour Mobiliteitsvergoeding per km heen en terug/
Indemnité de mobilité par km aller et retour
0 tot/à 59 km 0,1000 EUR
60 tot/à 77 km 0,1060 EUR
78 tot/à 103 km 0,1085 EUR
104 tot/à 129 km 0,1110 EUR
130 tot/à 155 km 0,1162 EUR
156 tot/à 207 km 0,1209 EUR
208 tot/à 259 km 0,1236 EUR
260 km en meer/et plus 0,1261 EUR
```

### pc124-travel-cao-binding-2024-09-01 p-c9161992e2d90cd627b15edb (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 4. Artikel 6 van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. Het bedrag van de fietsvergoeding per werkelijk afgelegde kilometer is gelijk aan het bedrag per kilometer bepaald overeenkomstig artikel 6 van de collectieve arbeidsovereenkomst nr. 164 betreffende de tegemoetkoming van de werkgever voor de verplaatsingen per fiets van de werknemer tussen zijn woonplaats en zijn plaats van tewerkstelling, gesloten op 24 januari 2023 in de Nationale Arbeidsraad.".
```

### pc124-travel-cao-2019-binding-2020-09-06 p-c40548867028329640005dea (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 6. De bestuurder die geen personeel vervoert en niet voldoet aan de voorwaarden bepaald in § 4, ontvangt de mobiliteitsvergoeding "passagier" zoals bepaald in § 3.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-cced9b5fcab7ed9996a0ea7d (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 6. De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van de terugbetaling van de reiskosten en de mobiliteitsvergoeding bedoeld in de artikelen 4 en 5 van deze collectieve arbeidsovereenkomst. De fietsvergoeding bedraagt 0,24 EUR per werkelijk afgelegde kilometer.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-85a59317d3973ab6969be3e4 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 4. De terugbetaling van de reiskosten gebeurt vanaf de eerste kilometer.
Voor de arbeiders die zich met de trein verplaatsten, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema A. Dit barema bepaalt het wekelijks verschuldigd bedrag per afstand in kilometer, zoals vermeld op de treinkaart of op de website van de NMBS.
Voor de arbeiders die zich op eigen kracht met een ander vervoermiddel dan de trein verplaatsen, is het bedrag van de terugbetaling van de reiskosten opgenomen in barema B. Dit barema bepaalt het wekelijks verschuldigd bedrag voor de werkelijke totale afstand die per dag wordt afgelegd.
Bij elke wijziging van de tarieven van het spoorwegvervoer wordt het bedrag van de terugbetaling van de reiskosten vermeld in de barema's A en B aangepast. De nieuwe barema's maken telkens het voorwerp uit van een document dat, na akkoord van de ondertekenende partijen van deze collectieve arbeidsovereenkomst, wordt neergelegd op de Griffie van de Administratie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Ingeval de arbeider voor zijn verplaatsing gebruik maakt van meerdere vervoermiddelen (trein, autobus, persoonlijk vervoermiddel, enz.), moet de tegemoetkoming afzonderlijk berekend worden voor het traject dat de arbeider per trein aflegt (barema A) en voor het traject dat hij met andere vervoermiddelen aflegt (barema B), en worden de aldus bekomen bedragen opgeteld.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-64c733c503a868bb4f127292 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 5. § 1. Voor zover de werkelijke totale afstand die per dag wordt afgelegd minstens 10 kilometers bedraagt, is de mobiliteitsvergoeding verschuldigd voor alle werkelijk afgelegde kilometers.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-954001785c527da755c820e5 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 2. Voor de arbeiders die zich met de trein verplaatsen, is het dagbedrag van de mobiliteitsvergoeding gelijk aan 0,0870 EUR vermenigvuldigd met het aantal kilometers vermeld op de treinkaart of op de website van de NMBS.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8f1e22026bff8b2811e48e85 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 6 september 2020.
FILIP
Van Koningswege :
De Minister van Werk,
N. MUYLLE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 30 september 2019
Tegemoetkoming in de reiskosten
(Overeenkomst geregistreerd op 16 januari 2020 onder het nummer 156421/CO/124)
```

### pc124-travel-cao-2019-binding-2020-09-06 p-e039303bf87e4359f6a75525 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" verstaat men : de arbeiders en arbeidsters tewerkgesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
De bepalingen van deze collectieve arbeidsovereenkomst betreffende de toekenning van een mobiliteitsvergoeding zijn eveneens van toepassing op de jongeren tewerkgesteld met een overeenkomst in een stelsel van duaal leren.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-8aa3cbef3ac35284d294b7b9 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 2. § 1. De verplaatsingen die de arbeiders moeten doen tussen hun woonplaats en de sociale zetel of de plaats van tewerkstelling, dienen te gebeuren op eigen kracht, uitgezonderd indien de werkgever voor deze verplaatsingen een voertuig ter beschikking stelt.
```

### pc124-travel-cao-binding-2024-09-01 p-764f2e088b03c8b93b717d9d (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 5. Artikel 10, 1ste lid van de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten, wordt vervangen door de volgende bepaling :
"De arbeider die op jaarbasis (januari-december) een mobiliteitsvergoeding ontvangt voor in totaal 30 000 km of meer, heeft recht op een "mobiliteitsdag", op te nemen in onderling akkoord met de werkgever.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-travel-cao-binding-2024-09-01 p-ec08af7588c73f51f927e13e (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 6. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2023.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 30 september 2019 betreffende de tegemoetkoming in de reiskosten die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 1 september 2024.
De Minister van Werk,
P.-Y. DERMAGNE
```

### pc124-travel-cao-binding-2024-09-01 p-c35d901a488c4c48d9861cb4 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2025-01-07&lg_txt=n&numac_search=2024007948 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 7 januari 2025
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-cao-2026-02-05-travel p-5b1e1b74edfb9dc667719693 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Artikel 2. Deze collectieve arbeidsovereen- Article 2. La présente convention collective de
kornst heeft tot doel de collectieve arbeids- travail a pour but de modifier la convention
overeenkomst van 30 september 2019 collective de travail du 30 septembre 2019
betreffende de tegemoetkoming in de reiskosten relative à l'intervention dans les frais de
(registratienummer: 156421/CO/124) te déplacement (numéro d'enregistrement
wijzigen. 156421/CO/124).
Hootdstuk 2 - Wijzigende bepalingen Chapitre 2 - Dispositions modificatives
Artikel3. Artikel 1 van de voormelde collectieve Article 3. L'article 1er de la convention collective
arbeidsovereenkomst van 30 september 2019 de travail précitée du 30 septembre 2019 relative
betreffende de tegemoetkoming in de à l'intervention dans les frais de déplacement,
reiskosten, wordt aangevuld met een 4 lid, dat
e
est complété par un 4ième alinéa, rédigé comme
als volgt luidt: suit:
"De verplaatsingen van en naar de plaats waar "Les déplacements de et vers les lieux où des
geprogrammeerde winteropleidingen worden formations hivernales planifiées sont
gegeven, geven aanleiding tot tussenkomsten dispensées, donnent lieu aux interventions
(terugbetaling reiskosten en mobiliteits- (remboursement des frais de déplacement et
vergoeding) overeenkomstig de regels en indemnité de mobilité) conformément aux
voorwaarden zoals bepaald in deze collectieve règles et conditions fixées par la présente
```

### pc124-cao-2026-02-05-travel p-06bbf511c15d67ac256e6d15 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
arbeidsovereen komst." convention collective de travail."
Mobiliteit - cao - 05/02/2026 CCT- Mobilité - 1
Artikel4. Artikel6 van de voormelde collectieve Article 4. L'article 6 de la la convention
arbeidsovereenkomst van 30 september 2019 collective de travail précitée du
betreffende de tegemoetkoming in de 30 septembre 2019 relative à l'intervention dans
reiskosten, zoals gewijzigd door de collectieve les frais de déplacement, tel que modifié par la
arbeidsovereenkomst van 26 juni 2023 convention collective de travail du 26 juin 2023
(registratienummer: 181686/CO/124), wordt (numéro d'enregistrement: 181686/CO/124),
vervangen door de volgende bepalingen: est remplacé par les dispositions suivantes:
"Artikel 6. De arbeider die zich met de fiets "Article 6. Le travailleur qui se déplace à vélo
verplaatst, ontvangt een fietsvergoeding in reçoit une indemnité de déplacement à
plaats van de terugbetaling van de reiskosten en bicyclette au lieu d'un remboursement des frais
de mobiliteitsvergoeding bedoeld in de artikelen de déplacement et de l'indemnité de mobilité
4 en 5 van deze collectieve arbeidsovereen- visés aux articles 4 et 5 de cette convention
komst. De fietsvergoeding bedraagt 0,32 euro collective de travail. L'indemnité de déplace-
per werkelijk afgelegde kilometer. ment à bicyclette s'élève à 0,32 euros par
kilomètre effectivement parcouru.
ln afwijldng op het vorige lid is het bedrag van de Par dérogation à l'alinéa précédent, le montant
fietsvergoeding gelijk aan het bedrag per de l'indemnité de déplacement à bicyclette est
kilometer bepaald overeenkomstig artikel 6 van égal au montant par kilomètre fixé
```

### pc124-cao-2026-02-05-travel p-3de8125b7bcca19d74ec9788 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
de collectieve arbeidsovereenkomst nr. 164 conformément à l'article 6 de la convention
betreffende de tegemoetkoming van de collective de travail n° 164, conclu par le Conseil
werkgever voor de verplaatsingen per fiets van national du Travail le 24 janvier 2023,
de werknemer tussen zijn woonplaats en zijn concernant l'intervention de l'employeur pour
plaats van tewerkstelling, gesloten op 24 januari les déplacements effectués à vélo par le
2023 in de Nationale Arbeidsraad, wanneer dit travailleur entre son domicile et son lieu de
bedrag hoger zou zijn dan het in vorige lid travail, si ce montant serait supérieur au
bepaalde bedrag." montantfixé à l'alinéa précédent."
```

### pc124-cao-2026-02-05-travel p-b408f177a0c7fc3829e14a26 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Artikel 5. Artikel 10, 1e lid van de voormelde Article 5. L'article 10, alinéa 1 de la convention
collectieve arbeidsovereenkomst van collective de travail précitée du
30 september 2019 betreffende de 30 septembre 2019 relative à l'intervention dans
tegemoetkoming in de reiskosten, zoals les frais de déplacement, tel que modifié par la
gewijzigd door de collectieve arbeids- convention collective de travail du 26 juin 2023
overeenkomst van 26 juni 2023 (registratie- (numéro d'enregistrement: 181686/CO/124),
nummer: 181686/CO/124), wordt vervangen est remplacé par la disposition suivante:
door de volgende bepaling:
"De arbeider die op jaarbasis (jan uari- "L'ouvrier qui sur base annuelle (janvier-
december) een mobiliteitsvergoeding ontvangt décembre) reçoit une indemnité de mobilité
voor in totaal 28.500 km of meer, heeft recht op pour un total de 28.500 km ou plus, a droit à un
een "mobiliteitsdag", op te nemen in onderling «jour mobilité », à prendre en accord avec
akkoord met de werkgever." l'employeur."
Hoofdstul< 3 - Geldigheidsduur Chapitre 3 - Durée de validité
```

### pc124-cao-2026-02-05-travel p-d8aa833bce7307c9268be136 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Artikel 6. Deze collectieve arbeidsovereen- Article 6. La présente CCT entre en vigueur le
komst treedt in werking op 1 januari 2026. 1er janvier 2026.
ln afwijking op het vorige lid, treedt artikel4 van Par dérogation à l'alinéa précédent, l'article 4 de
deze collectieve arbeidsovereenkomst in la présente convention collective de travail entre
werking op 1 oktober 2026. en vigueur le t " octobre 2026.
Mobiliteit - cao - 05/02/2026 - CCT- Mobilité 2
De geldigheidsduur en opzegmodaliteiten van La durée de validité et les modalités de
deze collectieve arbeidsovereenkomst zijn dénonciation de la présente convention
dezelfde als deze van de voormelde collectieve collective de travail sont identiques à celles de
arbeidsovereenkomst van 30 september 2019 la convention collective de travail précitée du
betreffende de tegemoetkoming in de reiskosten 30 septembre 2019 relative à l'intervention dans
die zij wijzigt. les frais de déplacement qu'elle modifie.
Mobiliteit - cao - 05/02/2026 - CCT - Mobilité - 3
```

### pc124-travel-cao-2019-binding-2020-09-06 p-b89727b6d49ff2e7e3191202 (cited by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
§ 2. De werkgever moet tussenkomen in de kosten die de arbeider daarvoor maakt. Deze tussenkomst omvat een terugbetaling van de reiskosten berekend op basis van de tarieven van het spoorwegvervoer wanneer de arbeider zich op eigen kracht verplaatst. Ze wordt aangevuld met een mobiliteitsvergoeding die de arbeider eveneens geniet wanneer hij zich verplaatst met een voertuig dat de werkgever ter beschikking stelt.
De arbeider die zich met de fiets verplaatst, ontvangt een fietsvergoeding in plaats van een terugbetaling van de reiskosten en de mobiliteitsvergoeding.
Wanneer de werkgever voor de verplaatsingen een voertuig ter beschikking stelt, genieten de arbeiders van een terugbetaling van de reiskosten zoals hierna bepaald voor de eventuele verplaatsing tussen hun woonplaats en de opstapplaats en van de mobiliteitsvergoeding over het ganse traject. Onder "opstapplaat"s wordt verstaan : de op ondernemingsniveau afgesproken plaats van waaruit en tot waar de arbeider gebruik maakt van het voertuig dat de werkgever ter beschikking stelt.
```

### pc124-travel-cao-2019-binding-2020-09-06 p-07202676326dc00d245a7580 (context by lk-b8a1565d-56d8-401f-b010-ab69549d513a)

```text
Art. 3. Het bedrag van de tussenkomsten van de werkgever wordt bepaald op basis van het aantal werkelijk afgelegde kilometers. De wijze en de modaliteiten van de berekening van de werkelijk afgelegde afstand worden in overleg op ondernemingsniveau vastgesteld. Voor verplaatsingen met de trein geldt als werkelijk afgelegde afstand steeds het aantal kilometer vermeld op de treinkaart of op de website van de NMBS (afstand te raadplegen via de module "Welk biljet of abonnement past bij mij?" onder "Biljetten en abonnementen" op www.belgiantrain.be).
Indien de berekeningswijze niet is vastgelegd op ondernemingsniveau of bij betwisting, wordt het aantal te vergoeden kilometers bepaald met toepassing van de routeplanner Google Maps beschikbaar op het internet (https://www.google.be/maps). Bij het gebruik van deze routeplanner moet rekening gehouden worden met het reëel afgelegde traject.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-abb01d0f12b8298090ad777c (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 6. De bij artikel 1 van deze overeenkomst bedoelde arbeiders voldoen aan de verplichting een basisveiligheidsopleiding te hebben gevolgd indien ze het bewijs leveren dat :
- ze reeds in het bezit zijn van een geldig VCAcertificaat; of
- dat ze reeds in het bezit zijn van een door Constructiv afgegeven of gevalideerd getuigschrift waaruit blijkt dat de gevolgde basisveiligheidsopleiding voldoet aan de voorwaarden bepaald door artikel 3 van deze overeenkomst; of
- ze in de afgelopen 15 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan; of
- ze reeds een door Constructiv gevalideerde veiligheidsopleiding voor de bouw hebben gevolgd; of
- ze voldoen aan de voorwaarden van artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van de uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124).
```

### pc124-basic-safety-cao-binding-2023-02-17 p-54e9b07bb94761a21a63fa0b (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 7. § 1. Wanneer de basisveiligheidsopleiding in een ander Europese Unie-land is gevolgd, wordt deze gelijkgesteld met de in het kader van deze overeenkomst georganiseerde opleiding indien deze heeft geleid tot een geldig VCA-certificaat en daarvan een bewijs wordt voorgelegd.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-8ac3abfd0ba41c0e74324dbd (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 2. Wanneer een basisveiligheidsopleiding in een ander Europese Unie-land niet heeft geleid tot een VCA-certificaat, moet deze opleiding de deelnemers de nodige basiskennis en -vaardigheden bezorgen inzake preventie en bescherming op bouwplaatsen, meer bepaald in verband met :
- de wettelijke principes en hiërarchie van preventiemaatregelen;
- het belang van risicoanalyse voor aanvang van werken;
- de mogelijke preventieve maatregelen bij risico's op de bouwplaats;
- het veiligstellen van de werkplek en desgevallend de installatie;
- de gebods-, verbods- en waarschuwingsborden;
- de aangepaste persoonlijke beschermingsmiddelen voor het uitvoeren van een taak;
- het veilig werken met hefwerktuigen, aanslagmaterieel, vaste en draagbare machines, alsook met handgereedschap;
- de noodzakelijke preventiemaatregelen bij het uitvoeren van werkzaamheden op hoogte;
- de pictogrammen van producten met gevaarlijke eigenschappen;
- de risico's en de preventiemaatregelen bij het werken met producten met gevaarlijke eigenschappen;
- de preventiemaatregelen met betrekking tot risico's van elektrische werfinstallaties;
- de juiste handelswijze in geval van een brand op de bouwplaats;
- de noodprocedures op de bouwplaats;
- het belang van gedrag, orde en netheid op het veilig werken op de bouwplaats.
Wanneer deze voorwaarden zijn geattesteerd door de erkende opleider die de opleiding heeft verstrekt of door het overkoepelend orgaan of door een preventie-instituut in het Europese Unie-land waar de werknemer gewoonlijk werkzaam is, en daarvan een bewijs is voorgelegd, wordt deze opleiding gelijkgesteld met een door deze overeenkomst georganiseerde opleiding.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-be96b5989740ebfad73651cb (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 3. Wanneer de in een ander land van de Europese Unie gevolgde basisveiligheidsopleiding niet voldoet aan de door § 2 van dit artikel bepaalde voorwaarden of wanneer het bewijs daarvan niet is voorgelegd of wanneer een van de door artikel 6 van deze overeenkomst voorziene gelijkstellingen niet kan worden ingeroepen, moet een basisveiligheidsopleiding die voldoet aan de voorwaarden van deze overeenkomst door de werknemer worden gevolgd binnen de maand die volgt op het begin van de tewerkstelling op een bouwplaats. Naargelang het geval wordt deze basisveiligheidsopleiding verstrekt volgens de regels van artikel 4 (bouwplaatsen waar een veiligheidscoördinator verplicht is) of artikel 5 (andere bouwplaatsen waarvoor een veiligheidscoördinator niet verplicht is) van deze overeenkomst.
HOOFDSTUK III. - Specifieke bepalingen voor sectorintreders
```

### pc124-basic-safety-cao-binding-2023-02-17 p-c7980e7aac062f34d613907a (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 8. Vanaf de bij artikel 13 vastgestelde datum zullen de sectorintreders de basisveiligheidsopleiding moeten hebben gevolgd binnen de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.
In afwijking van vorig lid, wanneer het begin van de tewerkstelling op de bouwplaats plaats grijpt in de maanden juli of augustus, moet de basisveiligheidsopleiding ten laatste op 30 september gevolgd zijn.
Deze bepaling doet geen afbreuk aan de regels die staan bij artikel 3 van de collectieve arbeidsovereenkomst van 4 december 2014 tot vaststelling van de voorwaarden en modaliteiten van uitzendarbeid in het bouwbedrijf (registratienr. 125614/CO/124) die integraal van toepassing blijven.
HOOFDSTUK IV. - Basisveiligheidsopleiding beter aangepast aan de sector
```

### pc124-basic-safety-cao-binding-2023-02-17 p-e9ec1e765e8492caca75ca2b (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2023200455
Publicatie van 24 april 2023
2023200455
```

### pc124-basic-safety-cao-binding-2023-02-17 p-16f45454e1bbba0147a397d8 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
17 FEBRUARI 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-basic-safety-cao-binding-2023-02-17 p-073fd42fb36d3093f47ed18f (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 mei 2022, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de basisveiligheidsopleidingen.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-a43633d23f1dcaf078e8eba9 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 11. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is gemachtigd alle aanvullende maatregelen te nemen die niet in deze overeenkomst zijn vastgesteld, of deze nader te omschrijven.
In het bijzonder is het aan dit comité om aan te geven hoe de voltooiing van deze basisveiligheidsopleiding zal moeten worden aangetoond.
HOOFDSTUK V. - Overgangs- en slotbepalingen
```

### pc124-basic-safety-cao-binding-2023-02-17 p-7ef5f5aecb9df77b3b37590c (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 12. Deze overeenkomst wordt gesloten voor onbepaalde duur met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten. Zij treedt in werking op 1 april 2022.
Ze kan worden opgezegd door één der partijen met inachtneming van een opzeggingstermijn van 6 maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-cafe608f19836975f51d89ce (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 13. Om alle personen op wie de bepalingen van deze overeenkomst van toepassing zijn de gelegenheid te geven aan deze nieuwe verplichting te voldoen, geldt een overgangsperiode van 6 maanden vanaf de inwerkingtreding van deze overeenkomst.
Indien het om objectieve en/of praktische organisatorische redenen voor de betrokkenen niet mogelijk is uiterlijk binnen de 6 maanden zoals bedoeld in vorig lid aan de overeenkomst te voldoen, kan deze termijn in overleg met de syndicale afvaardiging met maximaal 6 maanden worden verlengd. Voor bedrijven die niet over een syndicale afvaardiging beschikken, kan deze termijn mits melding aan Constructiv met maximaal 6 maanden worden verlengd. Dit uitstel mag in geen geval langer duren dan tot 31 maart 2023.
```

### pc124-basic-safety-cao-binding-2023-02-17 p-08546f96345aea0ace976af8 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 17 februari 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 mei 2022
Basisveiligheidsopleidingen (Overeenkomst geregistreerd op 18 juli 2022 onder het nummer 174204/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-basic-safety-cao-binding-2023-02-17 p-3e3e7cc14ac054ace4ce94e7 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers van de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren en op de arbeiders die zij tewerkstellen.
In deze collectieve arbeidsovereenkomst verstaat men onder :
- "arbeiders" : de arbeiders en arbeidsters;
- "Constructiv" : het fonds voor bestaanszekerheid opgericht voor de bouwsector (PC 124).
```

### pc124-basic-safety-cao-binding-2023-02-17 p-3e5edb304551f208e3752f96 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 2. § 1. Deze overeenkomst heeft tot doel de bijzondere regelgevingsbepalingen vast te stellen betreffende de basisveiligheidsopleidingen voor de arbeiders bedoeld bij artikel 1 van deze overeenkomst.
```

### pc124-cao-2022-05-12-basic-safety p-23ba29215566651968521fb0 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
of door het overkoepelend orgaan of door een par l'organisme coupole ou par un Institut de
preventie-instituut in het EU-land waar de prévention du pays de l'Union européenne dans
werknemer gewoonlijk werkzaam is, en daarvan lequel le travailleur est habituellement occupé et
een bewijs is voorgelegd, wordt deze opleiding que la preuve en est apportée, cette formation est
gelijkgesteld met een door deze overeenkomst assimilée aux formations organisées par cette
georganiseerde opleiding. convention.
```

### pc124-cao-2022-05-12-basic-safety p-b14f8248f188cd10de314836 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 3. Wanneer de in een ander land van de EU § 3. Lorsque la formation à la sécurité de base
gevolgde basisveiligheidsopleiding niet voldoet aan suivie dans un autre pays de l'Union européenne ne
de door § 2 van dit artikel bepaalde voorwaarden of répond pas aux conditions définies au § 2 de cet
wanneer het bewijs daarvan niet is voorgelegd of article ou que la preuve n'en a pas été apportée ou
wanneer een van de door artikel 6 van deze qu'une des dispenses prévues par l'article 6 de
overeenkomst voorziene gelijkstellingen niet kan cette convention ne peut être invoquée, une
worden ingeroepen, moet een basisveiligheids- formation à la sécurité de base répondant aux
opleiding die voldoet aan de voorwaarden van deze conditions prévues dans cette convention doit être
overeenkomst door de werknemer worden gevolgd suivie par le travailleur dans le mois suivant le début
binnen de maand die volgt op het begin van de de l'occupation sur un chantier. Selon le cas, cette
tewerkstelling op een bouwplaats. Naargelang het formation à la sécurité de base sera dispensée
Basisveiligheidsopleidingen - CAO -12/05/2022 - CCT - Formations à la sécurité de base - 4
geval wordt deze basisveiligheidsopleiding verstrekt conformément aux règles fixées à l'article 4
volgens de regels van artikel 4 (bouwplaatsen waar (chantier où un coordinateur de sécurité est
een veiligheidscoördinator verplicht is) of artikel 5 obligatoire) ou à l'article 5 (autres chantiers pour
(andere bouwplaatsen waarvoor een lesquels un coordinateur de sécurité n'est pas
veiligheidscoördinator niet verplicht is) van deze obligatoire) de cette convention.
overeenkomst.
Hoofdstuk 3 - Specifieke bepalingen voor Chapitre 3 - Dispositions spécifiques pour
sectorintreders les entrants dans le secteur
```

### pc124-cao-2022-05-12-basic-safety p-069cab15d631b3b09edfecee (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Artikel 8. Vanaf de bij artikel 13 vastgestelde Article 8. A partir de la date fixée à l'article 13, les
datum zullen de sectorintreders de entrants dans le secteur devront avoir suivi la
basisveiligheidsopleiding moeten hebben gevolgd formation à la sécurité de base dans le mois
binnen de maand die volgt op het begin van hun suivant le début de leur occupation sur un chantier.
tewerkstelling op een bouwplaats.
In afwijking van vorig lid, wanneer het begin van de Par dérogation à l'alinéa précédent, lorsque le
tewerkstelling op de bouwplaats plaats grijpt in de début de l'occupation sur chantier a lieu pendant
maanden juli of augustus, moet de les mois de juillet ou août, la formation à la sécurité
basisveiligheidsopleiding ten laatste op 30 de base doit avoir été suivie pour le 30 septembre
september gevolgd zijn. au plus tard.
Deze bepaling doet geen afbreuk aan de regels die Cette disposition ne porte pas préjudice aux règles
staan bij artikel 3 van de collectieve prévues par l'article 3 de la convention collective
arbeidsovereenkomst van 4 december 2014 tot de travail du 4 décembre 2014 fixant les conditions
vaststelling van de voorwaarden en modaliteiten et les modalités du travail intérimaire dans la
van uitzendarbeid in het bouwbedrijf (registratienr. construction (n° d'enregistrement 125614/CO/124)
125614/CO/124) die integraal van toepassing qui restent intégralement d'application.
blijven.
Hoofdstuk 4 - Basisveiligheidsopleiding Chapitre 4 - Formation à la sécurité de
beter aangepast aan de sector base mieux adaptée au secteur
```

### pc124-basic-safety-cao-binding-2023-02-17 p-c97fa6069e0c752861bd8cb8 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 5. Voor de overige bouwplaatsen ontwikkelt Constructiv een opleidingsprogramma voor de in artikel 1 bedoelde bedrijven om een bevoegde interne persoon in staat te stellen een basisveiligheidsopleiding te geven die voldoet aan de voorwaarden gesteld bij artikelen 3 en/of 9 van deze overeenkomst.
Om de kwaliteit van deze interne basisveiligheidsopleiding te vrijwaren is de interne preventieadviseur, daar waar mogelijk en van toepassing, één van de mogelijke bevoegde personen om deze opleiding te geven. In elk geval zal de kwaliteit van de basisveiligheidsopleiding door Constructiv worden gevrijwaard.
Deze interne basisveiligheidsopleiding, die wordt verzorgd door een bevoegde interne persoon, met behulp van het opleidingsprogramma zoals bedoeld in het eerste lid, moet een totale duur van ten minste 8 uur hebben.
Een onderneming bedoeld bij artikel 1 die deze basisveiligheidsopleidingen niet intern wil of kan organiseren, richt zich tot een opleidingscentrum erkend door het beheerscomité bedoeld bij artikel 23 van de statuten van Constructiv.
Afdeling 4. - Vrijstellingen - gelijkstellingen en assimilaties
```

### pc124-basic-safety-cao-binding-2024-02-21 p-e93b822744bb31839a0ecbea (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 3. Artikel 4 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervolledigd :
"Conform artikel 50quater van het koninklijk besluit van 25 januari 2001, moeten de door vorige lid geviseerde opleidingscentra een kwaliteitsborgingssysteem toepassen.".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-c3964d893c86fb56cd8f344a (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 4. § 1. In artikel 6 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt 3de bullet vervangen door volgende bepaling :
O "ze in de afgelopen 10 jaar ten minste 5 jaar ervaring in de bouwsector hebben opgedaan, of".
```

### pc124-basic-safety-cao-binding-2024-02-21 p-f9a7648cdb89092beb297a46 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 2. Vanaf 15 april 2023 moeten de arbeiders tewerkgesteld in bedrijven, bedoeld in artikel 1, die aan de voorwaarden van de oude 3de bullet voldeden (5 jaar binnen 15 jaar), maar niet aan de nieuwe voorwaarde (5 jaar binnen 10 jaar), een basisveiligheidsopleiding volgen.
```

### pc124-basic-safety-cao-binding-2024-02-21 p-c08b3b04c5ff1bf98a1fe0d0 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 5. § 1. Tweede lid van artikel 8 van de collectieve arbeidsovereenkomst van 12 mei 2022 wordt door volgende bepaling vervangen :
"Vanaf 15 april 2023, zullen de sector intreders de basisveiligheidsopleiding gevolgd moeten hebben indien mogelijk vooraleer de werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van de maand die volgt op het begin van hun tewerkstelling op een bouwplaats.".
```

### pc124-safety-cao-binding-2026-09-03 p-01bdb63b39dc6afd25f4a582 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 2. Deze overeenkomst is gesloten overeenkomstig de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk, die de kaderrichtlijn 89/391/EEG van de Raad van 12 juni 1989 betreffende de tenuitvoerlegging van maatregelen ter bevordering van de verbetering van de veiligheid en de gezondheid van de werknemers op het werk, in Belgisch recht omzet.
```

### pc124-safety-cao-binding-2026-09-03 p-fce8c08416647bd6887a55cc (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 3. Een nieuw hoofdstuk IVbis met de titel "Verplichte opfrissing van de (basis)veiligheidsopleiding" wordt toegevoegd aan de bovengenoemde collectieve arbeidsovereenkomst van 12 mei 2022.
```

### pc124-safety-cao-binding-2026-09-03 p-2b788659ecdcd1bef4cfc351 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 4. In dit nieuwe hoofdstuk IVbis worden de artikelen 11/1, 11/2 en 11/3 toegevoegd, die als volgt luiden :
"Art. 11/1. § 1. Vanaf 1 april 2026 zijn de arbeiders bedoeld in artikel 1 van deze collectieve overeenkomst verplicht om, naar analogie met de verplichte hernieuwing van VCA-diploma's, een opfrissing van de (basis)veiligheidsopleiding te volgen.
```

### royal-decree-2001-01-25 p-919cede66e6cf5a677f21423 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 2. De werknemers die werkzaamheden uitvoeren op een tijdelijke of mobiele bouwplaats worden vermoed te
beschikken over de in dit artikel bedoelde basisveiligheidsopleiding, indien één van de volgende voorwaarden is
vervuld:
1° ofwel beschikken zij over een attest waaruit blijkt dat zij de kennis bedoeld in § 1 hebben verworven door het
volgen van een andere opleiding;
2° ofwel kunnen zij aantonen dat zij in de afgelopen tien jaar tenminste vijf jaar ervaring hebben verworven
Pagina 16 van 37 Copyright Belgisch S taatsblad 18-04-2023
door het uitvoeren van werkzaamheden op een tijdelijke of mobiele bouwplaats.
```

### royal-decree-2001-01-25 p-c991d05c6ff8dd53b9f60246 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 3. De in § 1 bedoelde opleiding wordt aan de werknemer verstrekt, indien mogelijk vooraleer de
werkzaamheden op de tijdelijke of mobiele bouwplaats aan te vatten, en in elk geval, binnen een termijn van één
maand nadat deze werknemer de werkzaamheden heeft aangevat.
De basisveiligheidsopleiding wordt op regelmatige tijdstippen herhaald, tenzij de werkgever kan aantonen dat de
kennis van de werknemers actueel blijft, door middel van regelmatige of continue opleiding en
informatieverstrekking, en door praktijkervaring.
```

### royal-decree-2001-01-25 p-7d9f59110285e28a51b491d7 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 4. In elk geval zorgt de werkgever ervoor dat de werknemers, voorafgaand aan de tewerkstelling op de
bouwplaats, de nodige informatie over de risico's en preventiemaatregelen verbonden aan het werken op een
tijdelijke of mobiele bouwplaats hebben ontvangen en kan hij aantonen dat de werknemers deze informatie wel
degelijk hebben ontvangen en begrepen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-17981b81b30bf843149fd866 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 50ter. [1 De bepaling van artikel 50bis doet geen afbreuk aan de strengere regels of praktijken die van
toepassing zijn:
1° in een bepaalde sector of onderneming;
2° op de werknemers van een opdrachtgever die werkzaamheden verrichten op een tijdelijke of mobiele
bouwplaats die zich bevindt in de inrichting van de opdrachtgever.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### pc124-basic-safety-cao-binding-2024-02-21 p-6ee794f8fcc2a2ba34ab52df (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
§ 2. Eerste lid van artikel 8 vervalt op 15 april 2023.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-224633bbed8d3ab9f5692e2f (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 6. Een artikel 8bis wordt op het einde van hoofdstuk IV (Veiligheidsregels) van de collectieve arbeidsovereenkomst van 11 september 2014 - Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf ingevoegd. Dit artikel luidt als volgt :
"Art. 8bis. De bepalingen van dit hoofdstuk doen geen afbreuk aan de bepalingen over de basisveiligheidsopleidingen bepaald door de collectieve arbeidsovereenkomst van 12 mei 2022 en door het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK V. - Wijziging aan de collectieve arbeidsovereenkomst van 12 mei 2022
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-5564e5bcf0aaf1a7edf03b8c (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 7. Een artikel 8bis wordt in hoofdstuk III (Specifieke bepalingen voor sectorintreders) van de collectieve arbeidsovereenkomst van 12 mei 2022 - Basisveiligheidsopleidingen toegevoegd. Dit artikel luidt als volgt :
"Art. 8bis. Voor de studenten die op zaterdag worden tewerkgesteld conform de regels bepaald door artikel 53bis van de collectieve arbeidsovereenkomst van 22 december 2005 - Arbeidstijdorganisatie, moet de basisveiligheidsopleiding gevolgd worden binnen de 5 werkdagen zoals door bepaald door het arbeidsregime van deze student, onverminderd de bepalingen van het koninklijk besluit van 7 april 2023 (opleiding basisveiligheid tijdelijke en mobiele bouwplaatsen).".
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-19d76d8d6c7e89ed79ec3554 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9, lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 8. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 juli 2023. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 25 december 2023.
De Minister van Werk,
P.-Y. DERMAGNE
```

### royal-decree-2001-01-25 p-b9ec8569322046c04afae798 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 50sexies. [1 Teneinde hun eigen welzijn op het werk alsook dat van de andere op de tijdelijke of mobiele
bouwplaats aanwezige personen te vrijwaren, volgen de zelfstandigen en de werkgevers, die zelf een
beroepsactiviteit op de bouwplaats uitoefenen, eveneens de in artikel 50bis bedoelde basisveiligheidsopleiding en
kunnen zij op elk ogenblik aantonen dat de door hen gevolgde opleiding beantwoordt aan de in artikel 50bis, § 1,
derde lid, beoogde doelstellingen.
De vermoedens bedoeld in artikel 50bis, § 2 zijn eveneens van toepassing op de zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-7aa60028a47ea8f1f503c0e7 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 50septies. [1 De verplichtingen met betrekking tot de basisveiligheidsopleiding bedoeld in artikel 50bis, § 1
tot § 3 en artikel 50sexies zijn niet van toepassing op de volgende personen die kunnen aantonen dat er wordt
voldaan aan vergelijkbare voorwaarden inzake de basisveiligheidsopleiding voor veilig en gezond werken op
tijdelijke of mobiele bouwplaatsen vastgesteld in een andere lidstaat van de Europese Unie:
1° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie ten aanzien van hun
werknemers;
2° de werkgevers die gevestigd zijn in een andere lidstaat van de Europese Unie en die zelf een
beroepsactiviteit op de bouwplaats uitoefenen;
3° de zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie.
Indien werkgevers die zelf een beroepsactiviteit op de bouwplaats uitoefenen, werknemers van werkgevers of
zelfstandigen die gevestigd zijn in een andere lidstaat van de Europese Unie er voor kiezen, geheel of gedeeltelijk,
Pagina 17 van 37 Copyright Belgisch S taatsblad 18-04-2023
een basisveiligheidsopleiding te volgen die georganiseerd wordt door een in artikel 50quinquies, derde lid
bedoelde vormingsinstelling worden zij bij de toepassing van de bepalingen vastgesteld in een collectieve
arbeidsovereenkomst, zoals bedoeld in artikel 50quinquies, op dezelfde wijze behandeld als de Belgische
werkgever, werknemers en zelfstandigen.]1
----------
(1)<Ingevoegd bij KB 2023-04-07/02, art. 1, 012; Inwerkingtreding : 15-04-2023>
```

### royal-decree-2001-01-25 p-690f0c25662182ebc683aafa (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 51. In geval van gelijktijdige of achtereenvolgende aanwezigheid op eenzelfde bouwplaats van minstens
twee aannemers, met inbegrip van de zelfstandigen, moeten deze samenwerken bij de uitvoering van de
maatregelen inzake het welzijn van de werknemers bij de uitvoering van hun werk.
Rekening houdend met de aard van de activiteiten, coördineren de aannemers hun optreden met het oog op de
voorkoming van en de bescherming tegen beroepsrisico's.
Wanneer het gaat om werkgevers moeten deze hun respectievelijke werknemers en hun vertegenwoordigers
over deze risico's en de preventiemaatregelen inlichten.
```

### pc124-safety-cao-binding-2026-09-03 p-5dabd3bbccf46c2a792afb9f (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 11/3. Het beheerscomité bedoeld in artikel 23 van de statuten van Constructiv is belast met de taak om te analyseren hoe gedetacheerde werknemers kunnen worden geïntegreerd in deze verplichte bijscholings- of opfrissingscursus.".
```

### pc124-safety-cao-binding-2026-09-03 p-c5490138f5b76d2b59951341 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Art. 5. Deze overeenkomst wordt gesloten voor onbepaalde duur. Zij treedt in werking op 1 april 2026. Zij is onderworpen aan dezelfde opzeggingsmodaliteiten als de collectieve arbeidsovereenkomst die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 3 september 2026.
De Minister van Werk,
D. CLARINVAL
```

### pc124-safety-cao-binding-2026-09-03 p-49ad5a807ce57d98bbe5bb28 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2026-09-28&lg_txt=N&numac_search=2026202192 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 28 september 2026
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-safety-cao-binding-2026-09-03 p-09950557de83032859c83924 (cited by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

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
Inhoudstafel van 0 x
Zoeken
Lijst
Numac : 2026202192
Publicatie van 28 september 2026
2026202192
```

### pc124-safety-cao-binding-2026-09-03 p-580f556e467b26436cc9acf9 (context by lk-9c22cd0e-38b7-4367-9da8-55d17be233e9)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
3 SEPTEMBER 2026. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 19 maart 2026, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 mei 2022 over de basisveiligheidsopleidingen (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-cao-2011-10-13-conditions p-e5fcf6d48d2a7c74efde7579 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
specialisten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 4
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2011-10-13-conditions p-d3936c8a1bdd2e370c1b1b37 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personeel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
Allerlei: boorders (putten); kraanmannen; machi- Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en méer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-cao-2011-10-13-conditions p-f1e6c10349f3f1f41e70674e (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie Ill s'ils possèdent une expérience de 3
ais zij ten minste 3 jaren ervaring hebben. ans au moins.
```

### pc124-cao-2011-10-13-conditions p-87499f1d8f7595fc555fdee2 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 10. Categorie IV Article 10. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan vareen naar gelang van de beschouwde beroe- suivant les métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, ais zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail —5
a
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
```

### pc124-cao-2014-06-12-worker-categories p-3acc66e2a51a845db13ece8e (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
- Algemene bouwwerken: asfaltwerkers; asfalthak- - Travaux généraux de construction: asphalteurs;
kers en asfalt-profielmeters van koolwaterstof- bétonneurs-spécialistes; boiseurs de galeries;
beton; bestuurders van mixer-wagen; bestuurders boute-feux; carreleurs; charpentiers; charpentiers-
van een voertuig met grindzuiger; betonpolijsters- coffreurs; conducteurs de camion-mixer; conduc-
special isten; betonwerkerspecialisten; bevloer- teurs de véhicule avec aspirateur de grenailles;
ders; bouwslopers-specialisten; bestuurders van couvreurs en ardoises ou en tuiles; cimentiers;
stamp- en trilmachines voor wegenwerken; bouw- débiteurs-appareilleurs de pierres opérant de m-
beeldhouwers; behangers; cementeerders; gidsen anière autonome selon plan; démolisseurs-spé-
van de bedienaar van grondwerkmachines; gips- cialistes; enrocheurs; ferrailleurs; forgerons, gui-
vormers en kartonneerders; glazenmakers voor des de l'opérateur d'engin de travaux de terrasse-
gewoon of kunstglas en spiegelplaatsers; heiers; ment; maçons; marbriers; menuisiers; menuisiers
ijzervlechters; kasseiers; lei- of pannendekkers; d'escaliers; menuisiers de volets mécaniques; mi-
leggers-nivelleerders van waterleidingen; loodgie- neurs; monteurs d'échafaudages; monteurs d'ins-
ters-zinkbewerkers; marmerhouwers, marmer- tallation d'aération; monteurs d'isolation thermi-
moeleerders en -plaatsers; metselaars; mijnleg- que; mosaïstes; mouleurs-cartonniers; mouleurs
gers; mijnontstekers; monteerders van verluch- de marbre; niveleurs-poseurs de rails; niveleurs-
tingsinstallaties; monteerders van thermische iso- poseurs de bordures pour les travaux routiers;
latie; mozaïekbewerkers; nivelleerders-spoorleg- niveleurs-poseurs de tuyaux d'égouts et d'ava-
gers; nivelleerders en leggers van kantstenen loirs; niveleurs-poseurs de conduites d'eau; pa-
voor wegenwerken; paklaagzetters; parketleg- veurs; peintres; piloteurs; placeurs de marbre;
```

### pc124-cao-2014-06-12-worker-categories p-816e27f930a336af4d77439a (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
gers; plafonneerders; putgravers-beschoeiers; plafonneurs; plombiers-zingueurs; polisseurs de
rioolkolkleggers-nivelleerders; rioolleggers-nivel- béton spécialisés; poseurs de dalles; poseurs de
leerders; rolluikmakers; smeden; schrijnwerkers; miroiterie; poseurs de parquets; préposés à la
steigermakers; schilders; steenhouwers van witte conduite de la dameuse ou vibreuse pour les tra-
of blauwe steen; tegelleggers; timmerlieden; tim- vaux routiers; puisatiers-blindeurs; ratisseurs et
merlieden-bekisters; timmerlieden voor galerijen; latteurs de béton hydrocarboné; rejointoyeurs;
trapmakers; voegers; wittesteenzagers; zelfstan- scieurs de pierre blanche; sculpteurs du bâtiment;
dig werkende zager-bereider van stenen volgens tailleurs de pierre blanche ou bleue; tapissiers; vi-
plan; triers; vitriers d'art;
- Werken in samengeperste lucht: sasmeester - Travaux dans l'air comprimé: chefs de sas (pour
(voor het versassen van personnel); aangestelden l'éclusage du personnel); opérateurs de l'érecteur;
voor de erektor; ringplaatsers; duikers; placeurs d'anneaux; scaphandriers;
- Allerlei: boorders (putten); kraanmannen; machi- - Divers: foreurs (puits); grutiers; machinistes d'en-
nisten van mechanische werktuigen; machinisten gins mécaniques; machinistes de locomotives;
van locomotieven; mecaniciens voor het onder- mécaniciens d'entretien, monteurs de paratonner-
houd; monteerders van pylonen; peilers; plaatsers res; monteurs de pylônes; sondeurs.
van bliksemafleiders.
De bestuurders van motorvoertuigen met een nuttig Les chauffeurs de véhicules automobiles de 18 ton-
draagvermogen van 18 ton en meer worden gelijk- nes et plus de charge utile sont assimilés à des ou-
gesteld met arbeiders van de categorie III. De be- vriers de la catégorie III. Les chauffeurs des autres
```

### pc124-cao-2014-06-12-worker-categories p-7207cce3b408a1f752c3ca3c (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
stuurders van de andere vrachtwagens worden even- camions sont également assimilés à des ouvriers de
eens gelijkgesteld met arbeiders van de categorie III la catégorie III s'ils possèdent une expérience de 3
als zij ten minste 3 jaren ervaring hebben. ans au moins.
Arbeiderscategorieën — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 4
```

### pc124-cao-2014-06-12-worker-categories p-329bf2281c057d8c08e6b249 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 9. Categorie IV Article 9. Catégorie IV
Tot de categorie IV behoren de arbeiders wier be- Appartiennent à la catégorie IV, les ouvriers possé-
roepsbekwaamheid kennelijk hoger ligt dan die van dant des aptitudes nettement supérieures à celles
de arbeiders van categorie III. des ouvriers de la catégorie III.
Hun aantal ten opzichte van het totaal der arbeiders Leur nombre par rapport à l'effectif total peut varier
kan varièren naar gelang van de beschouwde beroe- suivant les' métiers en cause, entre autres:
pen, onder meer:
a) in de ruwbouwondernemingen kan het aantal ar- a) dans les entreprises de gros oeuvre, le nombre
beiders van de categorie IV de verhouding van één d'ouvriers de la catégorie IV peut excéder la pro-
op vijf tewerkgestelde arbeiders overtreffen, onge- portion d'un ouvrier par tranche de cinq ouvriers oc-
acht de beroepsbekwaamheid van deze laatsten. cupés, quelle que soit la qualification professionnelle
de ceux-ci.
De arbeiders die de onderstaande machines bestu- Toutefois, les ouvriers qui conduisent les engins
ren, dienen evenwel, wanneer deze machines een mentionnés ci-après, dès lors que ces engins dé-
vermogen ontwikkelen van minstens 50 PK, het loon veloppent une puissance de 50 CV au moins, ont à
van de arbeider van categorie IV te krijgen, als zij recevoir le salaire de l'ouvrier de la catégorie IV s'ils
minstens twee jaar praktijk hebben (de praktijk- ont une expérience pratique de deux années au
periode wordt tot één jaar teruggebracht voor arbei- moins (cette période de pratique est réduite à un an
ders die in centra voor bestuurders van machines pour les ouvriers ayant terminé avec succès les
van burgerlijke bouwkunde erkend door het Fonds cours d'un cycle de formation ou de formation accé-
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-ef249b10-115b-424c-9502-a48d47669865)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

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
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23729
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 12 juin 2014 Collectieve arbeidsovereenkomst van 12 juni 2014
Catégories d’ouvriers Arbeiderscategorieën
(Convention enregistrée le 25 septembre 2014 (Overeenkomst geregistreerd op 25 september 2014
sous le numéro 123570/CO/124) onder het nummer 123570/CO/124)
CHAPITRE Ier. — Champ d’application HOOFDSTUK I. — Toepassingsgebied
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing
aux employeurs des entreprises ressortissant à la Commission paritaire op de werkgevers van de ondernemingen die ressorteren onder het
de la construction et aux ouvriers qu’ils occupent. Paritair Comité voor het bouwbedrijf en op de arbeiders die zij
tewerkstellen.
On entend par ″ouvriers″ : les ouvriers et les ouvrières occupés en Onder ″arbeiders″ verstaat men : de arbeiders en arbeidsters tewerk-
vertu d’un contrat de travail d’ouvrier, visé à l’article 2 de la loi du gesteld krachtens een arbeidsovereenkomst voor werklieden, bedoeld
3 juillet 1978 relative aux contrats de travail. in artikel 2 van de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-ef249b10-115b-424c-9502-a48d47669865, lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 14. Les chefs d’équipe. Art. 14. De ploegbazen.
Le chef d’équipe est celui qui est aidé de plusieurs ouvriers et qui Onder ″ploegbaas″ wordt verstaan : de arbeider die geholpen wordt
surveille un travail requérant sa participation manuelle. door verschillende arbeiders en die toezicht houdt op de uit te voeren
werken waarbij hij handenarbeid pleegt te verrichten.
Le chef d’équipe a droit à un salaire horaire dépassant d’au moins De ploegbaas heeft recht op een uurloon dat ten minste 10 pct. hoger
10 p.c. celui correspondant à sa propre qualification professionnelle. ligt dan datgene wat overeenkomt met zijn eigen beroepsbekwaam-
heid.
Dans le cas du chef d’une équipe composée d’ouvriers de qualifica- Wanneer het een ploegbaas betreft die aan het hoofd staat van een
tions professionnelles différentes, le salaire dû à ce chef d’équipe ne ploeg bestaande uit arbeiders met verschillende beroepsbekwaamhe-
peut être inférieur au salaire conventionnel de l’ouvrier de la qualifi- den dan mag het aan deze ploegbaas verschuldigde loon niet lager
cation professionnelle la plus élevée, majoré de 10 p.c. liggen dan het regelingsloon van de arbeider met de hoogste beroeps-
bekwaamheid, verhoogd met 10 pct.
CHAPITRE V. — Durée de validité HOOFDSTUK V. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-ef249b10-115b-424c-9502-a48d47669865, lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 15. La présente convention collective de travail entre en vigueur Art. 15. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er juillet 2014 et remplace les chapitres III, IV et IX de la convention 1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve
collective de travail du 13 octobre 2011 relative aux conditions de travail arbeidsovereenkomst van 13 oktober 2011 betreffende de arbeidsvoor-
(numéro d’enregistrement : 106851/CO/124). waarden (registratienummer : 106851/CO/124).
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat
peut, en tout temps, être mise en concordance avec les dispositions ze te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par une des parties, moyennant un préavis de Zij kan door één der partijen worden opgezegd met in achtneming
six mois. La dénonciation est signifiée par lettre recommandée, adressée van een opzeggingstermijn van zes maanden. De opzegging wordt
au président de la Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
van het Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 10 avril 2015. Gezien om te worden gevoegd bij het koninklijk besluit van
10 april 2015.
Le Ministre de l’Emploi, De Minister van Werk,
K. PEETERS K. PEETERS
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-96e003066a128ab2a4de4261 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 7bis. De opleidingskosten, verplaatsingskosten, examenkosten Art. 7bis. Les coûts de formation, de déplacement, d’examen et
en administratieve kosten van de opleidingen en de bijkomende administratifs des formations et des formations complémentaires
opleidingen van vakbekwaamheid chauffeurs (code 95), moeten gedra- d’aptitude professionnelle des chauffeurs (code 95), doivent être
gen worden door de werkgever.″. supportés par l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-627ec4fcdbb885d3c86f02c3 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. Degene die deze opleiding in 2019 heeft gevolgd, kan le 1er septembre 2019. Celui qui a suivi cette formation en 2019 peut
een aanvraag tot terugbetaling vanaf 1 oktober indienen. introduire une demande de remboursement du coût à partir du
1er octobre.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende diverse arbeidsvoorwaarden die zij wijzigt. relative aux conditions de travail diverses qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/201008] [2020/201008]
6 MAART 2020. — Koninklijk besluit waarbij algemeen verbindend 6 MARS 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 30 sep- collective de travail du 30 septembre 2019, conclue au sein de la
tember 2019, gesloten in het Paritair Comité voor het bouwbedrijf, Commission paritaire de la construction, modifiant la convention
tot wijziging van de collectieve arbeidsovereenkomst van collective de travail du 12 juin 2014 relative aux catégories
12 juni 2014 betreffende de arbeiderscategorieën (1) d’ouvriers (1)
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-9a63ae6a49cbc3c1df1ce297 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-17104f53c206fbaf2713a53e (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE 33849
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende diverse arbeidsvoorwaarden (Overeenkomst geregis- relative aux conditions de travail diverses (Convention enregistrée le
treerd op 14 november 2019 onder het nummer 155211/CO/124) 14 novembre 2019 sous le numéro 155211/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-22999a4469bac289f2390aff (context by lk-ef249b10-115b-424c-9502-a48d47669865)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ba8afcf862e55dadc8dc80f5 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 30 september 2019, du 30 septembre 2019, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van Commission paritaire de la construction, modifiant la convention
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de collective de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
33850 BELGISCH STAATSBLAD — 13.05.2020 — MONITEUR BELGE
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-13d771029f473ad6c454af37 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering Art. 2. Le ministre qui a l’Emploi dans ses attributions est chargé de
van dit besluit. l’exécution du présent arrêté.
Gegeven te Brussel, 6 maart 2020. Donné à Bruxelles, le 6 mars 2020.
FILIP PHILIPPE
Van Koningswege : Par le Roi :
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
Nota Note
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 30 september 2019 Convention collective de travail du 30 septembre 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 juni 2014 Modification de la convention collective de travail du 12 juin 2014
betreffende de arbeiderscatego-rieën (Overeenkomst geregistreerd op relative aux catégories d’ouvriers (Convention enregistrée le 14 novem-
14 november 2019 onder het nummer 155214/CO/124) bre 2019 sous le numéro 155214/CO/124)
HOOFDSTUK I. — Toepassingsgebied CHAPITRE Ier. — Champ d’application
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-ad5c41d5de691f84b0cb7a60 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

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

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-a76bfce169f3edcfbba54941 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Elle a pour but de modifier la convention collective de travail
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de du 12 juin 2014 relative aux catégories d’ouvriers (numéro d’enregis-
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- trement : 123570/CO/124).
gen.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-97e942f67aa2d19acfc56197 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 3. Artikel 5 (categorie I A) van de voormelde collectieve Art. 3. L’article 5 (catégorie I A) de la convention collective de travail
arbeidsovereenkomst van 12 juni 2014 betreffende de arbeiderscatego- précitée du 12 juin 2014 relative aux catégories d’ouvriers, est complété
rieën wordt aangevuld met het volgende streepje : par le tiret suivant :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé une ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation) duelle en entreprise″ (FPIe via Bruxelles Formation) et un ″Plan
en een ″Plan Formation-Insertion″ (PFI via FOREM). Na 6 maanden Formation-Insertion″ (PFI via le FOREM). Après 6 mois, leur salaire
bedraagt hun loon minimaal dat van categorie II. Binnen een periode s’élève à au moins celui de la catégorie II. Dans une période de
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar maximum 24 mois à compter de l’embauche, ils passent à la catégorie
categorie II A (zelfde werkgever). Naar het oordeel van de werkgever II A (même employeur). Cette période de 24 mois peut être réduite à
kan de periode van 24 maanden verminderd worden.″. l’appréciation de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-cao-binding-2020-03-06-worker-categories-155214 p-0fea81d1ee1ffa7ef86d4108 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. La présente convention collective de travail entre en vigueur
1 september 2019. le 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 6 mars 2020.
6 maart 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
autonome selon plan; démolisseurs-spécialistes; enrocheurs; fer- beeldhouwers; behangers; cementeerders; gidsen van de bedienaar van
railleurs; forgerons, guides de l’opérateur d’engin de travaux de grondwerkmachines; gipsvormers en kartonneerders; glazenmakers
terrassement; maçons; marbriers; menuisiers; menuisiers d’escaliers; voor gewoon of kunstglas en spiegelplaatsers; heiers; ijzervlechters;
menuisiers de volets mécaniques; mineurs; monteurs d’échafaudages; kasseiers; lei- of pannendekkers; leggers-nivelleerders van waterleidin-
monteurs d’installation d’aération; monteurs d’isolation thermique; gen; loodgieters-zinkbewerkers; marmerhouwers, marmermoeleerders
mosaïstes; mouleurs-cartonniers; mouleurs de marbre; niveleurs- en -plaatsers; metselaars; mijnleggers; mijnontstekers; monteerders van
poseurs de rails; niveleurs-poseurs de bordures pour les travaux verluchtingsinstallaties; monteerders van thermische isolatie; mozaïek-
routiers; niveleurs-poseurs de tuyaux d’égouts et d’avaloirs; niveleurs- bewerkers; nivelleerders-spoorleggers; nivelleerders en leggers van
poseurs de conduites d’eau; paveurs; peintres; piloteurs; placeurs de kantstenen voor wegenwerken; paklaagzetters; parketleggers; plafon-
marbre; plafonneurs; plombiers-zingueurs; polisseurs de béton spécia- neerders; putgravers-beschoeiers; rioolkolkleggers-nivelleerders;
lisés; poseurs de dalles; poseurs de miroiterie; poseurs de parquets; rioolleggers-nivelleerders; rolluikmakers; smeden; schrijnwerkers; stei-
préposés à la conduite de la dameuse ou vibreuse pour les travaux germakers; schilders; steenhouwers van witte of blauwe steen; tegel-
routiers; puisatiers-blindeurs; ratisseurs et latteurs de béton hydrocar- leggers; timmerlieden; timmerlieden-bekisters; timmerlieden voor gale-
boné; rejointoyeurs; scieurs de pierre blanche; sculpteurs du bâtiment; rijen; trapmakers; voegers; wittesteenzagers; zelfstandig werkende
tailleurs de pierre blanche ou bleue; tapissiers; vitriers; vitriers d’art; zager-bereider van stenen volgens plan;
- Travaux dans l’air comprimé : chefs de sas (pour l’éclusage du - Werken in samengeperste lucht : sasmeester (voor het versassen van
personnel); opérateurs de l’érecteur; placeurs d’anneaux; scaphan- personnel); aangestelden voor de erektor; ringplaatsers; duikers;
driers;
- Divers : foreurs (puits); grutiers; machinistes d’engins mécaniques; - Allerlei : boorders (putten); kraanmannen; machinisten van mecha-
machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
paratonnerres; monteurs de pylônes; sondeurs. het onderhoud; monteerders van pylonen; peilers; plaatsers van
bliksemafleiders.
Les chauffeurs de véhicules automobiles de 18 tonnes et plus de De bestuurders van motorvoertuigen met een nuttig draagvermogen
charge utile sont assimilés à des ouvriers de la catégorie III. Les chauf- van 18 ton en meer worden gelijkgesteld met arbeiders van de
feurs des autres camions sont également assimilés à des ouvriers de la categorie III. De bestuurders van de andere vrachtwagens worden
catégorie III s’ils possèdent une expérience de 3 ans au moins. eveneens gelijkgesteld met arbeiders van de categorie III als zij ten
minste 3 jaar ervaring hebben.
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23731
```

### pc124-worker-categories-cao-binding-2015-04-10 p-ae9af0b546140dc8994fe9d5 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 9. Catégorie IV. Art. 9. Categorie IV.
Appartiennent à la catégorie IV, les ouvriers possé- dant des Tot de categorie IV behoren de arbeiders wier beroepsbekwaamheid
aptitudes nettement supérieures à celles des ouvriers de la catégorie III. kennelijk hoger ligt dan die van de arbeiders van categorie III.
Leur nombre par rapport à l’effectif total peut varier suivant les Hun aantal ten opzichte van het totaal der arbeiders kan variëren
métiers en cause, entre autres : naar gelang van de beschouwde beroepen, onder meer :
a) dans les entreprises de gros œuvre, le nombre d’ouvriers de la a) in de ruwbouwondernemingen kan het aantal arbeiders van de
catégorie IV peut excéder la pro- portion d’un ouvrier par tranche de categorie IV de verhouding van één op vijf tewerkgestelde arbeiders
cinq ouvriers occupés, quelle que soit la qualification professionnelle de overtreffen, ongeacht de beroepsbekwaamheid van deze laatsten.
ceux-ci.
Toutefois, les ouvriers qui conduisent les engins mentionnés ci-après, De arbeiders die de onderstaande machines besturen, dienen even-
dès lors que ces engins développent une puissance de 50 CV au moins, wel, wanneer deze machines een vermogen ontwikkelen van minstens
ont à recevoir le salaire de l’ouvrier de la catégorie IV s’ils ont une 50 PK, het loon van de arbeider van categorie IV te krijgen, als zij
expérience pratique de deux années au moins (cette période de pratique minstens twee jaar praktijk hebben (de praktijkperiode wordt tot één
est réduite à un an pour les ouvriers ayant terminé avec succès les cours jaar teruggebracht voor arbeiders die in centra voor bestuurders van
d’un cycle de formation ou de formation accélérée dans les centres pour machines van burgerlijke bouwkunde erkend door het ″Fonds voor
conducteurs d’engins de génie civil agréés par le ″Fonds de formation vakopleiding voor het bouwbedrijf″, met succes vakcursussen of
professionnelle de la construction″) : cursussen voor versnelde beroepsopleiding hebben gevolgd) :
- asphalt-plants avec prédoseur et silos; - asfaltgietmachines met doseerinrichting en silo’s;
- compacteurs sur pneus à ballaster, automoteurs ou à tracter; - drukwalsen op ballast banden, motorisch aangedreven of gesleept;
- dumpers diesel; - dieseldumpers;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3026227a0bdd2e02567efd58 (context by lk-ef249b10-115b-424c-9502-a48d47669865, lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
deze loonbijslag.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-940480ddfdeba0f123422c75 (cited by lk-ef249b10-115b-424c-9502-a48d47669865, lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 11. Degré de qualification professionnelle pour les ouvriers Art. 11. Graad van beroepsbekwaamheid van de arbeiders die
exerçant certaines tâches ou fonctions inhérentes au travail du béton zekere taken of functies eigen aan het werk van stortklaar beton
préparé uitvoeren
Les tâches et fonctions des ouvriers qui s’occupent de la fabrication De taken en functies van de arbeiders die zich bezig houden met de
et/ou du transport du béton préparé ainsi que de l’entretien sont bereiding of het vervoer van stortklaar beton en met het onderhoud
rémunérées au niveau de la qualification figurant en regard de chacune worden beloond aan het niveau dat tegenover hun kwalificatie staat :
d’elles :
a) ouvriers occupés à la fabrication et/ou au transport du béton a) arbeiders die zich bezighouden met de bereiding en/of vervoer
préparé : van stortklaar beton :
- catégorie I : préposés au nettoyage des cours, locaux, réfectoires, - categorie I : werklui belast met het schoonmaken van binnenplaat-
sanitaires, passerelles et garages; sen, lokalen, eetzalen, sanitair, transportbanden en garages;
- catégorie II : chargeurs, déchargeurs; - categorie II : laders, lossers;
- catégorie III : aide à la production, aide aux pompes, aide - categorie III : hulp bij de productie, hulp bij de pomp, hulplaborant,
laborantin, nouveaux entrants dans le métier de chauffeur camion- nieuwkomers in het beroep van betonmixerchauffeur en pomp-
mixer et de préposé aux pompes; bedienaar;
- catégorie IV : chauffeur camions-mixer et préposé aux pompes, - categorie IV : betonmixerchauffeur en pompbedienaar, na 1 jaar
après 1 an d’expérience dans ce métier, à condition d’avoir obtenu ervaring in dit beroep op voorwaarde dat het attest van betonmixer-
l’attestation de chauffeur camion-mixer et/ou préposé aux pompes. chauffeur en/of pompbedienaar werd behaald. De nieuwkomers die
Les nouveaux entrants qui, au cours de leur première année d’expé- gedurende hun eerste jaar ervaring in deze functie niet werden
rience dans cette fonction, n’ont pas été inscrits à cette formation afin ingeschreven in de opleiding om het bedoelde attest te halen, gaan
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (cited by lk-ef249b10-115b-424c-9502-a48d47669865, lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
d’obtenir l’attestation visée, passent automatiquement dans la catégo- automatisch over naar categorie IV;
rie IV;
- catégorie IV : chauffeur de bulldozer, grutier, doseur, dispatcher, - categorie IV : chauffeur bulldozer, kraanmachinist, doseerder,
laborantin qualifié avec un certificat reconnu en connaissance de base dispatcher, geschoolde laborant met een erkend certificaat in de
de la technologie du béton; basiskennis in de betontechnologie;
- personnel de maîtrise : voir l’article 13; - leidinggevend personeel: zie artikel 13;
MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD 23733
b) ouvriers occupés à l’entretien : b) arbeiders voor het onderhoud :
- catégorie III au moins (à déterminer par l’entreprise, selon les - minstens categorie III (te bepalen door de onderneming naar gelang
capacités) : mécanicien débutant, graisseur; de bekwaamheid) : beginnend mecanicien, invetter;
- catégorie IV : mécanicien, mécanicien général; - categorie IV : mecanicien, algemeen mecanicien;
- catégorie IV au moins (à déterminer par l’entreprise, selon les - minstens categorie IV (te bepalen door de onderneming naar gelang
capacités) : mécanicien bivalent, mécanicien électricien, mécanicien de bekwaamheid) : bivalent mecanicien, mecanicien elektricien, meca-
diéséliste; nicien dieselist;
- personnel de maîtrise : voir article 13; - leidinggevend personeel: zie artikel 13;
c) motoristes bateliers : catégorie IV (cf. avenant dragage). c) schippermotoristen : categorie IV (cf. aanvullende overeenkomst
baggerwerken).
CHAPITRE III. — Appréciation du degré de qualification HOOFDSTUK III. — Beoordeling van de beroepsbekwaamheid
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
- excavateurs à godets sur chenilles, diesel ou électriques; - emmergraafmachines op rupsbanden, diesel of elektrisch;
- grues-portique; - portaalkranen;
- grues-tour d’une capacité minimum de 50 tonnes/mètre; - torenkranen met een minimumcapaciteit van 50 ton/meter;
- machines racleuses pour revêtement hydrocarboné; - wegenschaafmachines voor koolwaterstofverhardingen;
- motor-scrapers diesel à 2 ou 3 essieux, autochargeurs, diesel- - dieselmotorscrapers met 2 of 3 assen, zelfladers, diesel of elektrisch;
électriques;
- niveleuses automotrices diesel; - nivelleermachines met dieselmotor;
- pelles mécaniques, excavateurs à grappin ou draglines, sur - lepelexcavatoren, grijpers of draglines, op rupsbanden, elektrisch,
chenilles, électriques, diesel ou die- sel-électrique; diesel of dieselelektrisch;
- pelles mécaniques, excavateurs à grappin ou draglines sur châssis- - lepelexcavatoren, grijpers of draglines op vrachtwagen gemonteerd;
camion;
- pelles mécaniques et excavateurs à commande hydraulique sur - hydraulische bediende lepelexcavatoren en graaf- machines, op
chenilles ou sur châssis-camion; rupsbanden of op vrachtwagen ge- monteerd;
- pelleteuses et chargeurs diesel, sur chenilles ou sur pneus; - grondverplaatsers en dieselladers, op rupsbanden of luchtbanden;
- pushers dozers sur pneus; - duwtractoren op luchtbanden;
- rouleaux compresseurs diesel tricycles ou tandem à bandages lisses, - dieselwalsrollen (type ″driewieler″ of ″tandem″) met gladde
vibrants à bandages lisses automoteurs; loopvlakken, motorisch aangedreven trilwalsen met gladde loop-
vlakken;
- tracteurs sur chenilles équipés avec angledozer ou bulldozer à - trekkers op rupsbanden uitgerust met hydraulisch bediende
commande hydraulique, diesel, à transmission mécanique ou power angledozer of bulldozer, diesel, met handbediende of automatische
```

### pc124-worker-categories-cao-binding-2015-04-10 p-0f1e3e103e7956f293c9072e (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
shift; overbrenging;
- vibro-finisseuses avec correcteur pour routes en béton; - trilafwerkmachines met effenaar voor betonwegen;
- vibro-finisseuses pour revêtements hydrocarbonés, avec et sans - trilafwerkmachines voor koolwatersofverhardingen, met of zonder
tapis d’alimentation, avec et sans trémie; toevoerband, met of zonder laadtrechter;
- vibro-finisseuses pour routes en béton de ciment. - trilafwerkmachines voor cementbetonwegen.
Sont également considérés comme des ouvriers de la catégorie IV : Worden eveneens beschouwd als arbeiders van de categorie IV :
- ouvriers polyvalents; - polyvalente arbeiders;
- fumistes; - ovenmetsers;
- les conducteurs de grue sur pneus dont les pneus sont indispen- - de bestuurders van kranen op luchtbanden waarvan de lucht-
sables pour l’exécution de travaux sur chantier; banden noodzakelijk zijn voor de uitvoering van de werken op de
bouwplaats;
- les mécaniciens d’atelier travaillant soit en atelier, soit au dépannage - de werkhuismecaniciens werkzaam in het werkhuis of die herstel-
sur chantier; lingen uitvoeren op de bouwplaats;
- les mécaniciens capables d’entretenir et de réparer les véhicules, les - de mecaniciens die voertuigen kunnen onderhouden en herstellen,
soudeurs, les électriciens occupés dans les ateliers de réparation et de lassers, de elektriciens die tewerkgesteld zijn in de reparatie- en
d’entretien des entreprises ainsi que les électriciens-installateurs occu- onderhoudswerkplaatsen van de ondernemingen evenals de elektriciens-
pés par les entreprises du gros œuvre, qui participent à l’installation des installateurs die tewerkgesteld worden door de ruwbouwondernemin-
chantiers et à leur entretien, pour autant qu’ils répondent aux gen die meewerken aan de inrichting en het onderhoud van bouw-
conditions prescrites aux articles 9 et 10; plaatsen, voorzover zij voldoen aan de in de artikelen 9 en 10 gestelde
voorwaarden;
```

### pc124-worker-categories-cao-binding-2015-04-10 p-6707a7a4d48794e1501d1322 (cited by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
- les opérateurs de goudronneuse sur camion avec rampe de - de bedienaars van teersproeimachines op vrachtwagen voor
répartition pour enduisage; bestrijking;
23732 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
b) dans les entreprises s’occupant de la couverture des constructions, b) in de dakbedekkingsondernemingen kan het aantal arbeiders van
le nombre d’ouvriers de la catégorie IV peut excéder la proportion d’un de categorie IV de verhouding van één op drie tewerkgestelde
ouvrier par tranche de trois ouvriers occupés, quelle que soit la arbeiders overtreffen, ongeacht de beroepsbekwaamheid van deze
qualification professionnelle de ceux-ci; laatsten;
c) dans les entreprises s’occupant d’installations sanitaires, d’instal- c) in de ondernemingen voor het plaatsen van sanitaire installaties,
lations de chauffage au gaz, de plomberie et de zinguerie, le nombre gasverwarmingsinstallaties, de ondernemingen van lood- en zink-
d’ouvriers de la catégorie IV peut excéder la proportion d’un ouvrier bewerking, kan het aantal arbeiders van de categorie IV de verhouding
par tranche de quatre ouvriers occupés, quelle que soit la qualification van één op vier tewerkgestelde arbeiders overschrijden, ongeacht de
professionnelle de ceux-ci; beroepsbekwaamheid van deze laatsten;
d) dans les entreprises de carrelage : tous les ouvriers dénommés d) in de tegelzettersondernemingen, al de zogenaamde ″tegelplaatsers-
″carreleurs-poseurs de faïence″; plaatsers van gleiswerk″;
e) dans les entreprises s’occupant d’installations de chauffage central, e) in de ondernemingen voor het plaatsen van centrale verwarmingsin-
ventilation et tuyauterie industrielles : tous les monteurs-soudeurs; stallaties, nijverheidsventilatie en -leidingen : al de monteerders-lassers;
f) dans les entreprises s’occupant de plafonnage, cimentage, rejoin- f) in de ondernemingen voor stukadoors-, cement- en voegwerk en in
toyage et dans celles occupant des ornemanistes et staffeurs : les die waar ornemanisten en stafwerkers tewerkgesteld zijn : de geschoolde
ouvriers qualifiés dénommés ″plafonneurs-traceurs de moulures″ et arbeiders ″stukadoorsafschrijvers van lijstwerk″ en ″similistukadoors″
″plafonneurs de simili″. genaamd.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-a8bfbbfc7c06081c7f3e16f7 (context by lk-ef249b10-115b-424c-9502-a48d47669865)

```text
Par ″traceur de moulures″ on entend : l’ouvrier capable de prendre Onder ″afschrijver van lijstwerk″ wordt verstaan : de arbeider die de
toutes les dispositions nécessaires pour tracer et exécuter lui-même des nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te
moulures; voeren en hiertoe al het nodige te doen;
g) dans les entreprises de démolition et/ou de retrait d’asbeste ou de g) in de ondernemingen voor afbraak en/of verwijdering van asbest
matériaux contenant de l’asbeste : les ouvriers qui peuvent préparer le of van asbesthoudende materialen : de arbeiders die zelfstandig de
chantier d’une manière indépendante. werkplaats kunnen klaarmaken.
```

### pc124-cao-2014-06-12-working-time-organisation p-3ba6f49fd6a07bba27b9ac7d (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
wanneer de vrije keuze van de arbeider niet wordt d'intervenir auprès de l'employeur si la liberté de
gerespecteerd, bij de werkgever tussen te komen. choix de l'ouvrier n'est pas respectée.
```

### pc124-cao-2014-06-12-working-time-organisation p-d447cf6b7daa9813f1402742 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Artikel 6 § 1. In uitvoering van artikel 26bis van de Article 6 § ler. En exécution de l'article 26bis de la
arbeidswet van 16 maart 1971, wordt de inhaalpe- loi du 16 mars 1971 sur le travail, la période de
riode voor de overschrijdingen van de arbeidsduur récupération des dépassements de la durée du
op één jaar gebracht. travail est portée à une année.
De inhaalperiode van één jaar wordt vastgesteld La période annuelle de récupération est fixée du
van 1 april tot 31 maart. 1 er avril au 31 mars.
```

### pc124-cao-2014-06-12-working-time-organisation p-806bca6eb584aedca571d9e1 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
§ 2. In afwijking van paragraaf 1, wordt de § 2. Par dérogation au paragraphe 1 er, la période
inhaalperiode van één jaar vastgesteld van 1 juli tot annuelle de récupération est fixée du 1er juillet au
30 juni vbor de ondernemingen waarvan de 30 juin pour l'es entreprises dont l'activité consiste
activiteit bestaat uit het uitvoeren van: en l'exécution:
• het aanleggen van installaties voor verwar- • de travaux d'installation de chauffage, de
ming, luchtverversing en klimaatregeling; ventilation et de conditionnement d'air;
• het aanleggen van sanitaire installaties • de travaux d'installations sanitaires.
Afdelinq 1. Toetredinqsmodaliteiten Section 1. Modalités d'adhésion
```

### pc124-cao-2014-06-12-working-time-organisation p-45152e490aad215039e3c6a2 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Artikel 7. § 1. De werkgever gebruikt, afhankelijk Article 7. § 1'. L'employeur utilise, selon le cas, le
van het geval, het toetredingsformulier met ais formulaire d'adhésion intitulé "acte d'adhésion" ou
opschrift "toetredingsakte" of "collectieve "convention collective d'adhésion", dont les
toetredingsovereenkomst" waarvan de modellen bij modèles sont joints en annexe à cette CCT.
deze overeenkomst zijn gevoegd
```

### labour-act-1971 p-e680b244339027f674172ea0 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 26. <KBN225 07-12-1983,art. 5> § 1. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen door de werknemers van de onderneming overschreden worden voor het verrichten van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de arbeidsuren onontbeerlijk is om een ernstige belemmering van de normale werking van het bedrijf te voorkomen;
3° arbeid die door een onvoorziene noodzakelijkheid wordt vereist mits het voorafgaande akkoord van de vakbondsafvaardiging van de onderneming of indien men in de onmogelijkheid is om het akkoord te vragen, mits mededeling achteraf; de door de Koning aangewezen ambtenaar wordt in beide gevallen op de hoogte gebracht.
§ 2. De grenzen vastgesteld bij of krachtens de bepalingen van deze afdeling mogen worden overschreden voor de uitvoering voor rekening van een derde van :
1° arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° dringende arbeid aan machines of materieel.
§ 3. De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 26bis.<KBN 07-12-1983, art. 6> (§ 1. De overschrijdingen bedoeld in de artikelen 22, 1° en 2°, 23, 24, 25, en 26, § 1, 3°, en § 2, zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt.
Die bepaling is eveneens van toepassing op de overschrijdingen begaan in strijd met de bepalingen van deze wet of van andere wetsbepalingen.
De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :
- door de Koning;
- door een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités;
- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >
(Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.) <W 1998-12-04/31, art. 5, 1°, 019; Inwerkingtreding : 27-12-1998>
In geval van toepassing van de door artikel 20bis bepaalde afwijking, is de periode bedoeld in het eerste lid, voor de toepassing van de artikelen 25 en 26, dezelfde als de periode vastgesteld door de collectieve arbeidsovereenkomst of het arbeidsreglement.
Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26, § 1, 1° en 2°.
De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en de rustdagen toegekend met toepassing van artikel 29, § 4, van deze wet, gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid.
[1 Achtste lid opgeheven.]1
Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen.) <W 1994-12-21/31, art. 79, 011; Inwerkingtreding : 02-01-1995>
[1 § 1bis. [2 In de loop van de in paragraaf 1 bedoelde referteperiode mag op geen enkel ogenblik de totale duur van de verrichte arbeid de toegelaten gemiddelde arbeidsduur over dezelfde referteperiode, vermenigvuldigd met het aantal weken of delen van een week die reeds in deze referteperiode verlopen zijn, overschrijden met meer dan 143 uren.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
[3 ...]3.]2]1
§ 2. De bij artikel 22, 3°, bedoelde overschrijdingen zijn enkel toegelaten op voorwaarde dat de inhaalrust die overeenstemt met de overschrijdingen van de bij artikel 19 vastgestelde grens van de wekelijkse arbeidsduur, toegekend worden binnen dertien weken die volgen op die overschrijdingen.
§ 2bis. [1 Op vraag van de werknemer worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26, § 1, 3°, niet aangerekend bij de berekening van het gemiddelde bedoeld in paragraaf 1 en niet in aanmerking genomen voor de naleving van de grens bedoeld bij paragraaf 1bis.
De werknemer moet deze vraag gesteld hebben nog voor de betaalperiode gedurende welke de prestaties werden verricht, verlopen is.
Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning. In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Bij de toepassing van deze procedures, zal bijzondere aandacht besteed worden aan de werkgelegenheid, de gezondheid en veiligheid van de werknemers en de kwaliteit van de arbeid.]1
§ 3. (In geval van toepassing van de artikelen 25 en 26, § 2, en voor zover er niet gelijktijdig gebruik wordt gemaakt van de afwijking bedoeld bij artikel 20bis, mag het gemiddelde over de bij paragraaf 1 bepaalde periode overschreden worden ten belope van 65 uren of met een bij de Koning vastgesteld hoger aantal uren, op voorwaarde dat de inhaalrust toegekend wordt binnen drie maanden of binnen een door de Koning vastgestelde langere periode, volgend op de bij § 1 bedoelde periode waarin de overschrijding is gebeurd). <W 1985-01-22/30, art. 80, 002>
```

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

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
Inhoudstafel van 6 mei 2015
Numac : 2015012066
2015012066
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 juni 2014
Modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf
(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-c67069f03f4c64ca2eed270d (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de wet van 17 augustus 2013 over de modernisering van het arbeidsrecht uit te voeren en de volgende collectieve arbeidsovereenkomsten te wijzigen :
- collectieve arbeidsovereenkomst van 22 december 2005 betreffende de arbeidstijdorganisatie (registratienummer 78810/CO/124);
- collectieve arbeidsovereenkomst van 27 november 2008 tot vaststelling van nadere regels inzake de toepassing van de voorziene beschikbaarheidstijd voor bepaalde ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (registratienummer 91407/CO/124).
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-34a058fb3bd2964a419154f7 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel artikel 26bis van de arbeidswet van 16 maart 1971 uit te voeren in de ondernemingen bedoeld in artikel 1.
HOOFDSTUK II. - Uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-ba5e042e084085cb3b25d937 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 3. In uitvoering van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 wordt de interne grens opgetrokken tot 280 uren tijdens de referteperiode voor arbeiders tewerkgesteld aan de in artikel 1 geviseerde werken.
De referteperiode wordt bepaald conform artikel 5 van de collectieve arbeidsovereenkomst van 29 september 2005 - uitvoering van artikel 26bis van de arbeidswet van 16 maart 1971 (registratienummer 77062/CO/124).
HOOFDSTUK III. - Slotbepalingen
```

### pc124-overtime-art-26bis-cao-2019-09-30-binding-2020-03-06 p-bb4a46d57ffa38260883c5c8 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 4. Deze collectieve arbeidsovereenkomst wordt gesloten voor een onbepaalde tijd. Zij treedt in werking op 1 juli 2019. Zij kan worden opgezegd door één der partijen met een opzegtermijn van zes maanden betekend bij een ter post aangetekende brief gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 6 maart 2020.
De Minister van Werk,
N. MUYLLE
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur i
[... 4163 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-331e98202154f4e01629c650 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
artikel 16 of 30 bedoelde krediet. l’article 16 ou à l’article 30.
Afdeling 3. — Naleving van de gemiddelde arbeidsduur Section 3. — Respect de la durée moyenne de travail
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-e0ddf197ba9800c0ac6be6ce (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 48. De gemiddelde wekelijkse arbeidsduur van 40 uur moet Art. 48. La durée hebdomadaire moyenne de travail de 40 heures doit
worden nageleefd over een ononderbroken periode van 12 maanden. être respectée sur une période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze periode in zijn L’employeur détermine le début et la fin de cette période dans son
toepassingsakte; indien hij dit nalaat, wordt de periode vastgesteld van acte d’application; à défaut, la période est fixée du 1er avril au
1 april tot 31 maart van het volgende jaar. 31 mars de l’année suivante.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-fc12b9c569aa799b85f42eb4 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 49. De bijkomende uren van het bij artikel 16 of bij artikel 30 Art. 49. Les heures complémentaires du crédit hebdomadaire visé
bedoelde weekkrediet worden betaald aan het normale tarief van het aux articles 16 ou 30 sont rémunérées au taux normal du salaire horaire
uurloon van de betrokken arbeider. de l’ouvrier concerné.
Het loon voor deze bijkomende uren wordt betaald op het ogenblik La rémunération de ces heures complémentaires est payée au
dat de in artikel 17 of 32, §§ 2 en 3 bedoelde volledige rustdagen moment de l’octroi des jours complets de repos visés aux articles 17
worden toegekend. ou 32, § 2 et 3.
```

### labour-act-1971 p-51ce779de9f4a93954cf8def (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 25bis.[1 § 1. Op initiatief van de werknemer en met zijn akkoord kunnen de grenzen vastgesteld door of krachtens deze afdeling worden overschreden met maximum [2 360 uren]2 per kalenderjaar. Deze overschrijding is slechts mogelijk in de mate dat de werkgever deze uren wenst te laten presteren.
[2 ...]2.
§ 2. [2 Het akkoord van de werknemer wordt uitdrukkelijk, voorafgaand, schriftelijk en voor een bepaalde duur van een jaar vastgesteld. Het akkoord wordt telkens stilzwijgend verlengd voor een nieuwe periode van een jaar. Het akkoord kan te allen tijde door elke partij schriftelijk worden opgezegd mits naleving van een opzeggingstermijn van een maand die ingaat de dag na de opzegging.
De werkgever kan de werknemer niet verplichten dergelijk akkoord te aanvaarden noch hem onderwerpen aan een nadelige behandeling omwille van zijn weigering om dergelijk akkoord te aanvaarden]2.]1
[2 § 3. Het overloon bepaald bij artikel 29, § 1, is niet van toepassing op 240 uren van de 360 uren bedoeld in paragraaf 1.
§ 4. Dit artikel is niet van toepassing op de werknemers die hun arbeidsprestaties verminderen in het kader van hoofdstuk IV, afdeling 5, van de herstelwet van 22 januari 1985 houdende sociale bepalingen.
Een deeltijdse werknemer, buiten het kader van hoofdstuk IV, afdeling 5, van de voormelde herstelwet van 22 januari 1985, kan slechts toepassing maken van dit artikel wanneer zich een tijdelijke vermeerdering van werk voordoet en op voorwaarde dat hij al minstens drie jaar werkt op basis van een deeltijdse arbeidsovereenkomst als bedoeld in artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
Het tweede lid geldt niet voor deeltijdse werknemers die op de datum van bekendmaking in het Belgisch Staatsblad van de wet van 18 mei 2026 houdende wijzigingen met betrekking tot de regeling van de vrijwillige overuren en van het Sociaal Strafwetboek verbonden waren door een akkoord als bedoeld in dit artikel met de desbetreffende werkgever.]2
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 4, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2026-05-18/09, art. 2, 051; Inwerkingtreding : 01-04-2026>
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-abe90738442a7e1dcdafcbee (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 4. De procedure van de toetredingsakte of van de toetredingsovereenkomsten die door artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald, moet nageleefd worden om de interne grens in toepassing van artikel 26bis, § 1bis van de arbeidswet van 16 maart 1971 van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-fdecc95ae80dc6e03d970048 (cited by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 5. § 1. Zijn de overuren gebaseerd op artikel 25 (buitengewone vermeerdering van werk) of artikel 26, § 1, 3° (arbeid die door een onvoorziene noodzakelijkheid wordt vereist) van de arbeidswet van 16 maart 1971, dan moet de procedure van de toetredingsakte of van de toetredingsovereenkomsten die door de artikelen 7 en volgende van deze collectieve arbeidsovereenkomst wordt bepaald nageleefd worden om de interne grens en/of het aantal uren waarvoor de arbeider kan kiezen om niet te recupereren bij toepassing van artikel 26bis, § 2bis van dezelfde wet van 91 uur tot 143 uur maximum per jaar te verhogen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ad8134cffde1053909ca2b1b (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
§ 2. Zijn niet begrepen in dit maximum van 91 uur (143 uur in geval van toetreding) per jaar waarvoor de arbeider kan kiezen om af te zien van inhaalrust, de uren gebaseerd op artikel 7 van het koninklijk besluit nr. 213 van 26 september 1983.
Niettemin, wanneer de onderneming gebruik maakt van artikel 7 van het voormelde koninklijk besluit nr. 213, en de arbeider, naast de toepassing van deze arbeidsregeling, ook overschrijdingen kent van de normale arbeidsduurgrenzen in toepassing van de artikelen 25 en/of 26, § 1, 3° van de Arbeidswet van 16 maart 1971, bedraagt het aantal uren waarvoor de arbeider kan kiezen om af te zien van inhaalrust maximaal 180 uur per jaar.
Het blijft de vrije keuze van de arbeider om al dan niet af te zien van inhaalrust voor deze uren.
De syndicale delegatie heeft de bevoegdheid om wanneer de vrije keuze van de arbeider niet wordt gerespecteerd, bij de werkgever tussen te komen.
```

### labour-act-1971 p-eb6a6fa9842a591b0eed81f4 (context by lk-accad90c-c18d-4d1d-b9e5-b9cfd1d8ab5a)

```text
Art. 34. Jeugdige werknemers mogen niet meer dan vier en een half uur ononderbroken arbeid verrichten.
Wanneer de arbeidstijd op een dag meer dan vier en een half uur bedraagt, wordt een half uur rust gegeven. Bedraagt hij meer dan zes uur, dan duurt de rusttijd een uur, waarvan een half uur ineens moet worden genomen.
De Koning kan bijzondere regelingen ten aanzien van de voorgeschreven rust treffen, zonder de duur ervan te verminderen. Hij kan niettemin, met instemming van het bevoegde paritair comité, de rusttijd van een uur tot een half uur verminderen, wanneer zulks om technische redenen noodzakelijk is, inzonderheid wanneer ploegenarbeid wordt verricht.
```

### pc124-cao-2023-06-26-working-time-organisation p-c5a96c0153c34f6189fde5f2 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
II het sectoraal akkoord van 26 juni 2023, Il de l'accord sectoriel du 26 juin 2023,
II de arbeidswet van 16 maart 1971, Il de la loi du 16 mars 1971 sur le travail,
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 1
41 de wet van 17 maart 1987 en de collectieve 41 de la loi du 17 mars 1987 et de la convention
arbeidsovereenkomst nr. 42 van 2 juni 1987 collective de travail n° 42 du 2 juin 1987
betreffende de invoering van nieuwe arbeids- relatives à l'instauration de nouveaux régimes
regelingen in de ondernemingen. de travail dans les entreprises.
Hoofdstuk 3 - Wijzigingen van de cao van Chapitre 3 - Modifications à la CCTdu 22
22 december 2005 décembre 2005
```

### pc124-cao-2023-06-26-working-time-organisation p-85244ef82725765788e7f837 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 4. Artikel 53bis van de cao van 22 Article 4. L'article 53bis de la CCT du 22 décembre
december 2005 (Arbeidstijdorganisatie), 2005 (Organisation du temps de travail), inséré
ingevoegd bij de cao van 12 juni 2014 par la CCTdu 12 juin 2014 (Modernisation du droit
(Modernisering van het arbeidsrecht en wijziging du travail et modification de différentes CCT
van verschillende CAO's over arbeidstijd- relatives à l'organisation du temps de travail dans
organisatie in de ondernemingen die ressorteren les entreprises qui ressortissent à la Commission
onder het Paritair Comité voor het Bouwbedrijf) paritaire de la construction), est remplacé par la
wordt vervangen door de volgende bepaling: disposition suivante:
"Artikel 53bis. Bij afwijking van artikel4,2° van de "Article 53bis. Par dérogation à l'article 4, 2° de la
wet van 6 april 1960 betreffende de uitvoering loi du 6 avril 1960 concernant l'exécution de
van bouwwerken, is het toegestaan om in de travaux de construction, il est permis dans les
ondernemingen zoals bedoeld in artikel 1 op entreprises visées à l'article I'" d'occuper des
zaterdag studenten te werk te stellen. Deze étudiants le samedi. Cette occupation s'effectue
tewerkstelling heeft plaats overeenkomstig de conformément aux règles relatives à l'occupation
regels betreffende de tewerkstelling van des étudiants, notamment en ce qui concerne la
studenten, meer bepaald met betrekking tot de réglementation de la sécurité. Une CCT distincte
veiligheidsreglementering. Een afzonderlijke CAO détermine les règles de procédure et les
regelt de procedureregels en de bijzondere modalités particulières relatives à cette
voorwaarden voor deze tewerkstelling." occupation."
ArtikelS. Artikel 54 van de cao van 22 december Article 5. L'article 54 de la CCT du 22 décembre
```

### pc124-cao-2023-06-26-working-time-organisation p-05855a55006c11c994b3134c (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
2005 (Arbeidstijdorganisatie), vervangen bij de 2005 (Organisation du temps de travail), remplacé
cao van 8 oktober 2009 (Wijziging van de cao van par la CCT du 8 octobre 2009 (Modification de la
22 december 2005 betreffende de CCTdu 22 décembre 2005 relative à l'organisation
arbeidstijdorganisatie registratienummer du temps de travail - n° d'enregistrement
96322/CO/124) wordt aangevuld met het 96322/CO/124), est complété par l'alinéa
volgende lid: suivant:
"Via een specifieke machtiging kan ook "Moyennant une autorisation spécifique, il peut
afgeweken worden van de verplichte rust op aussi être dérogé au repos obligatoire du samedi
zaterdag voor levering van bouwmaterialen pour la livraison de matériaux de construction (à
(levering stortklaar beton uitgezonderd). De l'exception de la livraison de béton prêt à
specifieke machtiging wordt verleend via dezelfde l'emploi). L'autorisation spécifique est accordée
procedure en onder dezelfde voorwaarden als via la même procédure et aux mêmes conditions
voor de arbeiders die op zaterdag ten dienste que pour les ouvriers qui sont au service de la
staan van het cliënteel, zoals bepaald in het 2e en clientèle le samedi, comme le prévoit les alinéas 2
3e lid van dit artikel. De arbeiders die ten dienste et 3 de cet article. Les ouvriers qui sont au service
staan van het cliënteel op zaterdag en de la clientèle le samedi et qui sont occupés dans
tewerkgesteld in bedrijven, bedoeld in artikel l, des entreprises, visées à l'article l, qui livrent
die effectief op zaterdag leveren, moeten effectivement le samedi, doivent recevoir au
minimaal het loon van categorie II ontvangen." moins le salaire de la catégorie Il.''
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 2
```

### pc124-cao-2023-06-26-working-time-organisation p-e7ddbc5d0e4d0221750d8750 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 7. Een artikel 8bis wordt in Hoofdstuk 3 Article 7. Un article 8bis est ajouté dans le
(Specifieke bepalingen voor sectorintreders) van Chapitre 3 (Dispositions spécifiques pour les
de CAO van 12 mei 2022 entrants dans le secteur) de la CCTdu 12 mai 2022
Basisveiligheidsopleidingen toegevoegd. Dit - Formations à la sécurité de base. Cet article est
artikelluidt als volgt: libellé comme suit:
"Artikel 8bis. Voor de studenten die op zaterdag "Article 8bis. Pour les étudiants qui sont occupés
worden tewerkgesteld conform de regels bepaald le samedi conformément aux règles fixées par
door artikel 53bis van de CAO van 22 december l'article 53bis de la CCT du 22 décembre 2005 -
2005 Arbeidstijdorganisatie, moet de Organisation du temps de travail, la formation à la
basisveiligheidsopleiding gevolgd worden binnen sécurité de base doit être suivie par l'étudiant
de 5 werkdagen zoals door bepaald door het de dans les 5 jours de travail tels que déterminés par
arbeidsregime van deze student, onverminderd le régime de travail de cet étudiant, sans préjudice
de bepalingen van het 1<8 van 7 april 2023 des dispositions de l' AR du 7 avril 2023 (formation
(opleiding basisveiligheid tijdelijke en mobiele de base à la sécurité concernant les chantiers
bouwplaatsen)." temporaires et mobiles)."
Hoofdstuk 6 - Geldigheidsduur Chapitre 6 - Dispositions finales
```

### pc124-cao-2023-06-26-working-time-organisation p-d7e5b08b518595318aebcd1b (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une durée
onbepaalde duur. Ze treedt in werking op 1 juli indéterminée. Elle entre en vigueur le 1er juillet
2023. Zij kan door één der partijen worden 2023. Elle peut être dénoncée par l'une des
opgezegd met in achtneming van een parties, moyennant un préavis de six mois. La
opzeggingstermijn van zes maanden. De dénonciation est signifiée par lettre
opzegging wordt betekend bij aangetekend recommandée au Président de la Commission
schrijven, gericht aan de Voorzitter van het paritaire de la construction.
Paritair Comité voor het Bouwbedrijf.
Arbeidstijdorganisatie - CAO - 26/06/20234 - CCT - Organisation du temps de travail - 3
```

### pc124-cao-2014-09-11-student-saturday-work p-59bd38a22bc02cf974aaf1cd (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 1. Deze CAO is van toepassing op Article 1 er . Cette CCT s'applique aux
werkgevers van de ondernemingen die employeurs des entreprises ressortissant à la
ressorteren onder het Paritair Comité voor het Commission paritaire de la Construction et aux
Bouwbedrijf en op de arbeiders die zij ouvriers qu'ils occupent.
tewerkstellen.
Onder "arbeiders" wordt verstaan de arbeiders Par "ouvriers", on entend les ouvriers et les
en de arbeidsters. ouvrières.
Hoofdstuk 2 — Doel van de CAO Chapitre 2 — Objet de la CCT
```

### pc124-cao-2014-09-11-student-saturday-work p-3cb87b3b8dbfc86ed9efded3 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 2. Deze CAO heeft tot doel artikel 53bis Article 2. Cette CCT a pour objet de mettre en
van de CAO van 22 december 2005 oeuvre l'article 53bis de la CCT du 22 décembre
(arbeidstijdorganisatie) uit te voeren. Dit artikel 2005 (organisation du temps de travail). Cet
wordt in Hoofdstuk 7 van deze CAO door artikel article a été ajouté dans le Chapitre 7 de cette
12 van de CAO van 12 juni 2014 CCT par l'article 12 de la CCT du 12 juin 2014
(modernisering van het arbeidsrecht) (modernisation du droit du travail).
toegevoegd.
```

### pc124-cao-2014-09-11-student-saturday-work p-c04d81409493c53a50f6ece7 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 3. Deze CAO is gesloten onder meer in Article 3. Cette CCT est notamment conclue en
toepassing van de bepalingen van: exécution des dispositions:
• het sectoraal akkoord van 10 april 2014, • de l'accord sectoriel du 10 avril 2014,
• de arbeidswet van 16 maart 1971, • de la loi du 16 mars 1971 sur le travail,
• de wet van 17 maart 1987 en de collectieve • de la loi du 17 mars 1987 et de la
arbeidsovereenkomst nr. 42 van 2 juni 1987 convention collective de travail n° 42 du 2
betreffende de invoering van nieuwe juin 1987 relatives à l'instauration de
arbeidsregelingen in de ondernemingen, nouveaux régimes de travail dans les
entreprises,
• het koninklijk besluit van 3 mei 1999 • de l'arrêté royal du 3 mai 1999 relatif à la
betreffende de bescherming van de protection des jeunes au travail,
jongeren op het werk,
• de CAO van 22 december 2005 betreffende • de la CCT du 22 décembre 2005 relative à
de arbeidstijdorganisatie (registratienummer l'organisation du temps de travail (n°
78810/C0/124); d'enregistrement 78810/C0/124);
• de CAO van 12 juni 2014 — modernisering • de la CCT du 12 juin 2014 — modernisation
van het arbeidsrecht (registratienummer du droit du travail (n° d'enregistrement
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 1
/C0/124). /C0/124).
Hoofdstuk 3. Voorafgaande formaliteiten Chapitre 3. Formalités préalables
```

### pc124-cao-2014-09-11-student-saturday-work p-7501ccc4566278d7b99bb676 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 4. De in artikel 1 van deze Article 4. L'employeur visé à l'article 1 er de
overeenkomst bedoelde werkgever die cette convention qui souhaite occuper des
studenten op zaterdag wenst tewerk te stellen étudiants le samedi conformément à l'article
overeenkomstig artikel 53bis van de CAO van 53bis de la CCT du 22 décembre 2005 est tenu
22 december 2005 is ertoe gehouden de d'en informer par écrit le Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction. Une
Bouwbedrijf schriftelijk hiervan op de hoogte te copie de ce courrier est également
brengen. Een kopie van deze brief wordt ook communiquée à la délégation syndicale lorsque
bezorgd aan de syndicale afvaardiging wanneer celle-ci existe dans l'entreprise.
die bestaat in het bedrijf.
Hoofdstuk 4. Veiligheidsregels Chapitre 4. Règles en matière de
sécurité
```

### pc124-cao-2014-09-11-student-saturday-work p-140dbe4cb05ef28e3466cd5e (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 5. Volgens de geldende veiligheidsre- Article 5. Conformément aux réglementations
glementering mogen studenten niet worden en vigueur en matière de sécurité, les étudiants
tewerkgesteld aan niet-toegestane activiteiten ne peuvent pas être occupé à des activités non
op basis van de Codex Welzijn (koninklijk autorisées sur la base du code du bien-être
besluit van 3 mei 1999 betreffende de (arrêté royal du 3 mai 1999 relatif à la protection
bescherming van jongeren op het werk). des jeunes au travail).
```

### pc124-cao-2014-09-11-student-saturday-work p-cf18eb95d7fe5f774b8531f3 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 6. V66r de eerste tewerkstelling wordt Article 6. Avant la première occupation, une
een risicoanalyse uitgevoerd op basis van de analyse des risques basée sur la description de
functiebeschrijving (toolboxmeeting). Het la fonction (toolbox meeting) est effectuée.
uitvoeren van deze risicoanalyse wordt L'accomplissement de cette analyse des
bewezen door een document ondertekend door risques est attesté par un document signé par
de student. l'étudiant.
```

### pc124-cao-2014-09-11-student-saturday-work p-189c3f2443bd948b13928702 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 7. Studenten mogen niet worden Article 7. Les étudiants ne peuvent pas être
tewerkgesteld op zaterdag wanneer er occupés le samedi lorsqu'il y a du chômage
effectieve tijdelijke werkloosheid wegens temporaire effectif pour cause économique
economische reden is in de week van en durant la semaine et celle qui suit ce samedi.
volgend op die zaterdag.
Hoofdstuk 5 — Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-09-11-student-saturday-work p-737caa05983cc18140f14dab (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 8. Deze CAO is gesloten voor een Article 8. Cette CCT est conclue pour une
onbepaalde duur. Ze treedt in werking op 1 durée indéterminée. Elle entre en vigueur le
september 2014. Zij kan door één der partijen 1 er septembre 2014. Elle peut être dénoncée
worden opgezegd met inachtneming van een par l'une des parties, moyennant un préavis de
opzeggingstermijn van zes maanden. De six mois, signifié par lettre recommandée au
opzegging wordt betekend bij aangetekend Président de la Commission paritaire de la
schrijven, gericht aan de Voorzitter van het construction.
Paritair Comité voor het Bouwbedrijf.
Studentenarbeid op zaterdag — CAO — 11/09/2014 — CCT — Travail des étudiants le samedi - 2
```

### pc124-cao-2023-06-26-working-time-organisation p-2a3a71b513e730ef08f43759 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 6. Een artikel 8bis wordt op het einde van Article 6. Un article 8bis est ajouté à la fin du
Hoofdstuk 4 (Veiligheidsregels) van de cao van 11 Chapitre 4 (Règles en matière de sécurité) de la
september 2014 - Studentenarbeid op zaterdag in CCT du 11 septembre 2014 - Travail des étudiants
de ondernemingen die ressorteren onder het le samedi dans les entreprises qui ressortissent à
Paritair Comité voor het Bouwbedrijf ingevoegd. la Commission paritaire de la construction. Cet
Dit artikelluidt als volgt: article est libellé comme suit:
"Artikel 8bis. De bepalingen van dit hoofdstuk "Article 8bis. Les dispositions de ce chapitre ne
doen geen afbreuk aan de bepalingen over de portent pas préjudice aux règles relatives aux
basisveiligheidsopleidingen bepaald door de CAO formations à la sécurité de base qui sont fixées par
van 12 mei 2022 en door het KB van 7 april 2023 la CCT du 12 mai 2022 et par l' AR du 7 avril 2023
(opleiding basisveiligheid tijdelijke en mobiele (formation de base à la sécurité concernant les
bouwplaatsen)." chantiers temporaires et mobiles)."
Hoofdstuk 5 - Wijzigingen aan de cao van Chapitre 5 - Modification à la CCT du 12 mai
12 mei 2022 2022
```

### pc124-cao-2023-06-26-working-time-organisation p-149e2b740d8f833b8d880bba (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Hoofdstuk 4 - Wijziging van de cao van 11 Chapitre 4 - Modification à la CCTdu 11
september 2014 septembre 2014
```

### construction-works-act-1960 p-0c102377645fc933f9e8f671 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 3. Deze wet is niet van toepassing op :
1° De werken uitgevoerd door de meester van het werk zelf, alleen of slechts bijgestaan door zijn echtgenote of bloed- of aanverwanten tot en met de 4° graad;
2° De gelegenheidswerken die uitgevoerd worden met een medewerking welke verleend wordt om niet hetzij als onderlinge hulp bij het bouwen, het verbeteren of het onderhoud van de eigen woning, hetzij uit sociaal dienstbetoon;
3° De gelegenheidswerken van huishoudelijke aard, waarvan de waarde, duur en herhaling de door de Koning vast te stellen maxima niet overschrijden;
4° De werken die als bijkomende bedrijvigheid worden uitgevoerd in een onderneming waarvan de hoofdzakelijke bedrijvigheid niet bestaat in de onder het eerste artikel van deze wet genoemde werken, voor zover zij door het personeel van die onderneming worden uitgevoerd (en het geen werken betreft voor rekening van derden;) <KBN5 23-10-1978, art. 21.>5° de prestaties die door de zelfstandige arbeider alleen of bijgestaan door gezinsleden-helpers verricht worden, zo hij ingeschreven is in het handels- of ambachtsregister als aannemer of zich als zodanig aan het publiek voorstelt door middel van een uithangbord, van publiciteit of op een andere wijze.
```

### construction-works-act-1960 p-986609faabbe7913c762783c (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 4.De werken waarop deze wet van toepassing is mogen niet uitgevoerd worden :
1°[1 ...]1
2° 's zaterdags of gedurende het gedeelte van de zaterdag tijdens hetwelk, door of krachtens de wet of bij toepassing van een bij koninklijk besluit algemeen verbindend verklaarde (in het paritair comité gesloten collectieve arbeidsovereenkomst) aan de werknemers van de bouwnijverheid of van een tak ervan rust is toegestaan; <KB 01-03-1971, art. 11>
3° 's zondags;
4° op een feestdag of een dag ter vervanging voor de welke belanghebbende zijn loon ontvangt bij toepassing of krachtens (de wet van 4 januari 1974 betreffende de feestdagen.) <KBN5 23-10-1978, art. 22.>
----------
(1)<W 2026-05-18/10, art. 19, 005; Inwerkingtreding : 01-06-2026>
```

### construction-works-act-1960 p-971950b6d9bd33b7075df9f9 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 4bis.
<Opgeheven bij W 2026-05-18/10, art. 20, 005; Inwerkingtreding : 01-06-2026>
```

### labour-act-2026-05-18 p-0e2672651bd0c1030ac0dcd7 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 18. Hoofdstuk 7 van de wet van 3 oktober 2022 houdende diverse arbeidsbepalingen, dat de artikelen 27 en 28 bevat, wordt opgeheven.
Onderafdeling 4. - Wijziging van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### labour-act-2026-05-18 p-f3bbac31fd30bbde2ace9ece (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 19. In artikel 4 van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken wordt de bepaling onder 1° opgeheven.
```

### labour-act-2026-05-18 p-85e756603e1922d816b60b99 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 20. Artikel 4bis van dezelfde wet, ingevoegd bij koninklijk besluit van 23 oktober 1978, wordt opgeheven.
Onderafdeling 5. - Wijziging van het koninklijk besluit van 30 mei 1960 getroffen in uitvoering van de wet van 6 april 1960 betreffende de uitvoering van bouwwerken
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2508c7e43975513fcf6270e4 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
25 DECEMBER 2023. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-9afaa515fc4c689bd0e3cc7a (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 26 juni 2023, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-4ff111a395ef8108b12423c4 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 25 december 2023.
FILIP
Van Koningswege :
De Minister van Werk,
P.-Y. DERMAGNE
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 26 juni 2023
Wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 21 augustus 2023 onder het nummer 181723/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-1f72a6da27d5c68e8eb46933 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
10 APRIL 2015. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 11 september 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-e2d5154369938452177b1a6f (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 11 september 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-saturday-student-work-cao-2014-09-11-binding-2015-04-10 p-e948fc1dd49f57e764ab5dbd (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 10 april 2015.
FILIP
Van Koningswege :
De Minister van Werk,
K. PEETERS
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 11 september 2014
Studentenarbeid op zaterdag in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf (Overeenkomst geregistreerd op 25 september 2014 onder het nummer 123592/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 12. Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :
1° toezicht op de bedrijfsruimte;
2° schoonmaken, herstellen en onderhouden, in zover deze werkzaamheden voor de regelmatige voortzetting van het bedrijf nodig zijn, alsmede de werkzaamheden buiten de produktie, die nodig zijn voor de regelmatige hervatting van het bedrijf de volgende dag;
3° arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
4° dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;
5° arbeid om beschadiging van grondstoffen of voortbrengselen te voorkomen.
De werkzaamheden bedoeld in het eerste lid mogen zowel door de werknemers van het bedrijf als door andere werknemers worden uitgevoerd.
De bepalingen van dit artikel doen geen afbreuk aan die van de artikelen 76 en 77 van de wetten op de mijnen, groeven en graverijen, gecoördineerd bij koninklijk besluit van 15 september 1919.
```

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-2041d9f2eef38fbfa6259bbb (context by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2024-01-23&lg_txt=n&numac_search=2023206413 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 23 januari 2024
Naar boven
Algemene informatie
Gebruiksvoorwaarden
Nuttige links
FOD Justitie
Openbaar Ministerie
Rechtbanken en Hoven
Hof van Cassatie
Copyright © 2024 Belgische Federale Overheidsdiensten
```

### pc124-working-time-organisation-cao-2023-06-26-binding-2023-12-25 p-170e5d5eb1ec0ea4b82c41d5 (cited by lk-fa755712-94ea-4aa6-a70c-e3400a200bcf)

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
Inhoudstafel van 23 januari 2024
Numac : 2023206413
2023206413
```

### pc124-worker-categories-cao-binding-2015-04-10 p-bcf32a6264ab20ddcd18d31a (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 5. Catégorie I A. Art. 5. Categorie I A.
Appartiennent à la catégorie I A : Tot de categorie I A behoren :
- les ouvriers visés à l’article 4 qui selon l’appréciation de l’employeur - de arbeiders bedoeld in artikel 4 die naar het oordeel van de
ont une aptitude supérieure à la moyenne; werkgever blijk geven van een meer dan gemiddelde bekwaamheid;
- les ouvriers qui entament leur carrière professionnelle et qui ont - de arbeiders die hun beroepsloopbaan beginnen en die een
décroché un diplôme construction après avoir suivi l’enseignement à bouwdiploma na voltijds onderwijs hebben behaald. Na 6 maanden
temps plein. Après 6 mois, leur salaire s’élève à au moins celui de la bedraagt hun loon minimaal dat van categorie II. Binnen een periode
catégorie II. Dans une période de maximum 24 mois à compter de van maximum 24 maanden vanaf de aanwerving, gaan zij over naar
l’embauche, ils passent à la catégorie II A (même employeur). Cette categorie II A (zelfde werkgever). Naar het oordeel van de werkgever
période de 24 mois peut être réduite à l’appréciation de l’employeur. kan de periode van 24 maanden verminderd worden.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7947a0d752725f55200be318 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 6. Catégorie II. Art. 6. Categorie II.
Appartiennent à la catégorie II, les ouvriers qui ne possèdent pas la Tot de categorie II behoren de arbeiders die niet volledig vertrouwd
connaissance complète d’un des métiers énumérés aux articles 8 et 9. zijn met één der in de artikelen 8 en 9 opgesomde beroepen.
Appartiennent également à la présente catégorie : les ouvriers qui, Behoren verder tot deze categorie : de arbeiders die bij de uitvoering
dans l’exécution de leur travail coutumier, font preuve d’une certaine van hun gewoon werk enige vaardigheid aan de dag leggen.
habileté.
23730 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
Sont notamment exercées par des ouvriers de la catégorie II les Onder meer worden volgende taken door de arbeiders van
fonctions suivantes : categorie II uitgeoefend :
- Travaux généraux de construction : aide-fumistes; aide-maçons; - Algemene bouwwerken : aanstampers van kasseiwerken; bestuur-
aide-mineurs; aide-plafonneurs; bétonneurs ordinaires; dameurs de ders van betonmengmachines; dekapeerders met zandstraal; gasfitters;
pavage; décapeurs au jet de sable; démolisseurs; dresseurs de joints gewone betonwerkers; gewone polijsters van beton; grondwerkers;
derrière la dameuse (travaux routiers); gaziers; goudronneurs; nive- helpermetselaars; helpers-mijnleggers; helpers-ovenmetsers; helpers-
leurs et préparateurs du coffre (travaux routiers); polisseurs de béton plafonneerders; marmerpolijsters; nivelleerders-voorbereiders der bekis-
ordinaires; préparateurs d’asphalte coulé; préposés à la conduite de la ting (wegenwerken); slopers; spoorleggers; teerders; voegleggers bij
bétonnière; polisseurs de marbre; poseurs de rails; terrassiers; stampmachines (wegenwerken); voorbereiders van gegoten asfalt;
- Travaux dans l’air comprimé : fixeurs de boulons; mateurs de - Werken in samengeperste lucht : boutenklinkers; cementspuiters;
plomb; projecteurs de ciment; loodmateerders;
- Démolition et/ou retrait d’asbeste ou de matériaux contenant de - Afbraak en/of verwijdering van asbest of van asbesthoudende
l’asbeste : les ouvriers qui utilisent des moyens de protection spécifi- materialen : arbeiders die specifieke beschermingsmiddelen gebruiken
```

### pc124-worker-categories-cao-binding-2015-04-10 p-b9e32635c48d9dbfaa44adcd (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
ques et qui sont exposés à l’asbeste; en die blootgesteld zijn aan het asbestrisico;
- Divers : charretiers; chauffeurs de machines à va- peur fixes ou - Allerlei : bedieners van eenvoudige hijstoestellen; stokers van vaste
mobiles; préposés aux appareils simples de levage. of beweegbare stoommachines; voerlui.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-7f1d17a2c7c0ae515dcf59c8 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 7. Catégorie II A. Art. 7. Categorie II A.
Appartiennent à la catégorie II A, les ouvriers visés à l’article 6 qui Tot de categorie II A behoren de arbeiders bedoeld in artikel 6 die
selon l’appréciation de l’employeur ont une aptitude supérieure à la naar het oordeel van de werkgever blijk geven van een meer dan
moyenne. gemiddelde bekwaamheid.
Dans les entreprises de marbrerie et de taille de pierre bleue et In de ondernemingen van marmerbewerking en in de ondernemin-
blanche, les ouvriers tels que visés à l’article 6 sont considérés comme gen waar witte en blauwe steen wordt gehouwen, worden de arbeiders
des ouvriers de la catégorie Il A. zoals bedoeld in artikel 6 beschouwd als arbeiders van de catego-
rie II A.
Les chauffeurs de véhicules automobiles utilitaires de moins de De chauffeurs van bedrijfsvoertuigen met een laad- vermogen van
18 tonnes de charge utile sont considérés comme des ouvriers de la minder dan 18 ton worden beschouwd als arbeiders van de catego-
catégorie II A. rie II A.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-1422bea9150c247e10453058 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124).
gen.
BELGISCH STAATSBLAD — 22.12.2022 — MONITEUR BELGE 98919
HOOFDSTUK II. — Wijzigende bepalingen CHAPITRE II. — Dispositions modificatives
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-d5274df2ba7ffa17e903f607 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-aa3f24ea4fc3ae1b631f8777 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
tekende sociale partners de opdracht aan Constructiv een standaard signataires chargent Constructiv de l’élaboration d’un formulaire
evaluatieformulier op te maken, te bekrachtigen door de werkgroep standard d’évaluation, à valider par le groupe de travail amiante pour
asbest tegen uiterlijk 31 maart 2022. le 31 mars 2022 au plus tard.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-7ed1494b280638212ee21ad5 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-4f2e07555a145042635f2497 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 5. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 5. Cette convention collective de travail entre en vigueur le 1er
1 december 2021. décembre 2021.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-edac956af605e33e22b2572b (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-db02e47b4ea6e71e7522cf8d (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-e179d7d73ca70c0243586f34 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van de Minister van Werk, Sur la proposition du Ministre du Travail,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-6ea26f519e1685aa3a5966e0 (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 20 januari 2022, du 20 janvier 2022, reprise en annexe, conclue au sein de la Commission
gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van paritaire de la construction, modifiant la convention collective de
de collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de travail du 12 juin 2014 relative aux catégories d’ouvriers.
arbeiderscategorieën.
```

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-24216094460bde8cffb9b40e (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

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

### pc124-worker-categories-amendment-cao-binding-2022-10-14 p-f55e6a8b622e2d2ada6db90b (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 8. Catégorie III. Art. 8. Categorie III.
Appartiennent à la catégorie III, les ouvriers qui possèdent la Tot de categorie III behoren de arbeiders die hun vak grondig
connaissance approfondie d’un métier qui ne s’acquiert qu’à la faveur kennen, welke kennis slechts verworven wordt dankzij een ernstige
d’un apprentissage sérieux, soit à l’atelier ou sur un chantier, soit dans leertijd in de werkplaats, op de bouwplaats of in een vakschool, en dit
une école professionnelle et exercent celui-ci depuis trois ans au moins vak sedert ten minste drie jaar met een normale vaardigheid en een
avec une habileté et un rendement normal. normaal rendement uitoefenen.
Cette période de trois ans peut être réduite, selon l’appréciation de Dit driejarig tijdvak kan naar het oordeel van de werkgever worden
l’employeur : verminderd :
- pour les ouvriers porteurs d’un diplôme de fin d’études d’une école - voor de arbeiders die in het bezit zijn van een einddiploma,
professionnelle; uitgereikt door een vakschool;
- pour les ouvriers affectés à la démolition et au retrait de l’asbeste ou - voor de afbrekers en verwijderaars van asbest of van asbest-
de matériaux contenant de l’asbeste. houdende materialen.
Sont notamment exercés par des ouvriers de la catégorie III, Voor zover aan bovenvermelde eisen is voldaan, worden onder meer
pour autant que soient remplies les conditions formulées ci-dessus, volgende taken en beroepen door arbeiders van de categorie III
les fonctions et métiers suivants : uitgeoefend :
- Travaux généraux de construction : asphalteurs; bétonneurs- - Algemene bouwwerken : asfaltwerkers; asfalthakkers en asfalt-
spécialistes; boiseurs de galeries; boute-feux; carreleurs; charpentiers; profielmeters van koolwaterstofbeton; bestuurders van mixer-wagen;
charpentierscoffreurs; conducteurs de camion-mixer; conducteurs de bestuurders van een voertuig met grindzuiger; betonpolijstersspecialis-
véhicule avec aspirateur de grenailles; couvreurs en ardoises ou en ten; betonwerkerspecialisten; bevloerders; bouwslopers-specialisten;
tuiles; cimentiers; débiteurs-appareilleurs de pierres opérant de manière bestuurders van stamp- en trilmachines voor wegenwerken; bouw-
```

### pc124-worker-categories-cao-binding-2015-04-10 p-58984f4370748d1aac169c9d (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 3. Une convention complémentaire régit certaines des condi- Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoor-
tions de travail des ouvriers occupés à bord du matériel de dragage, waarden van de aan boord van het baggermaterieel tewerkgestelde
ainsi que des ouvriers occupés à la déverse après confection des digues, arbeiders, alsmede van de arbeiders die na het aanleggen van de dijken
à l’exclusion de ceux occupés à la préparation de la déverse et au op het stort zijn tewerkgesteld, met uitzondering van diegenen die
surhaussement des digues. tewerkgesteld zijn aan de voorbereiding van het stort en aan het
ophogen van de dijken.
Une autre convention complémentaire régit certaines des conditions Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoor-
de travail des ouvriers occupés dans les centrales à béton qui waarden van de arbeiders tewerkgesteld in de betoncentrales die
produisent et fournissent du béton préparé à des tiers. stortklaar beton produceren en leveren aan derden.
Les cas non visés par ces conventions complémentaires tombent sous Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen,
l’application de la présente convention collective de travail. geldt de huidige collectieve arbeidsovereenkomst.
CHAPITRE II. — Catégories d’ouvriers : définitions HOOFDSTUK II. — Categorieën van arbeiders : definities
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3dfae0d117c38193d269bd3f (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 4. Catégorie I. Art. 4. Categorie I.
Appartiennent à la catégorie I : Tot de categorie I behoren :
- les ouvriers qui sont chargés de l’exécution de travaux très simples, - de arbeiders die instaan voor de uitvoering van zeer eenvoudige
tels que le déblai du chantier, le nettoyage des bâtiments et des werken, zoals de opruiming van de bouwplaats, het reinigen van de
baraques, ainsi que de l’exécution de travaux ne nécessitant aucune gebouwen en van de keet, alsmede de uitvoering van werken waarvoor
spécialisation, tels que la manutention du matériel et des matériaux; geen enkele specialisatie vereist is, zoals voor het verplaatsen van
materieel en materialen;
- les ouvriers qui entament leur carrière professionnelle et qui ne - de arbeiders die hun beroepsloopbaan beginnen en die geen
disposent pas d’un diplôme construction après avoir suivi l’enseigne- bouwdiploma na voltijds onderwijs hebben behaald, alsook diegenen
ment à temps plein, ainsi que ceux qui ont suivi avec fruit une die een opleiding gevolgd hebben met vrucht in het kader van het
formation dans le cadre de l’apprentissage industriel et l’apprentissage industrieel leerlingenwezen en de alternerende bouwopleiding. Voor
construction. Après 9 mois tout au plus, l’employeur évalue le degré de deze arbeiders evalueert de werkgever uiterlijk na 9 maanden de graad
compétence professionnelle qu’ont atteint ces ouvriers et augmente leur van beroepsbekwaamheid en verhoogt, in geval van gunstige evaluatie,
salaire dans le cas d’une évaluation positive, jusqu’au moins celui de la het loon tot minimaal dat van categorie I A.
catégorie I A.
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-b80b0175dcfeb138466ecbfc (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 2. Deze collectieve arbeidsovereenkomst heeft tot doel de Art. 2. Cette convention collective de travail a pour but de modifier
collectieve arbeidsovereenkomst van 12 juni 2014 betreffende de la convention collective de travail du 12 juin 2014 relative aux
arbeiderscategorieën (registratienummer : 123570/CO/124) te wijzi- catégories d’ouvriers (numéro d’enregistrement : 123570/CO/124). Elle
gen. Zij vult de wijzigende bepaling aan, ingevoegd bij de collectieve complète la disposition modificative, insérée par la convention collec-
arbeidsovereenkomst van 30 september 2019 (registratienum- tive de travail du 30 septembre 2019 (numéro d’enregistre-
mer : 155214/CO/124), met de regeling van individuele beroepsoplei- ment : 155214/CO/124), par le régime de formation professionnelle
ding van toepassing voor de Duitstalige Gemeenschap. individuelle applicable pour la Communauté germanophone.
HOOFDSTUK II. — Wijzigende bepaling CHAPITRE II. — Disposition modificative
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-7f56deffafe90406ae35edb6 (cited by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 3. In artikel 5 (categorie IA) van de voormelde collectieve Art. 3. Dans l’article 5 (catégorie IA) de la convention collective de
arbeidsovereenkomst van 12 juni 2014, zoals aangevuld door de travail précitée du 12 juin 2014, complétée par la convention collective
voormelde collectieve arbeidsovereenkomst van 30 september 2019, de travail précitée du 30 septembre 2019, le dernier tiret est remplacé
wordt het laatste streepje vervangen door de volgende bepaling : par la disposition suivante :
″- de arbeiders die aangeworven worden na het voltooien van een ″- les ouvriers engagés après avoir terminé un ″individuele beroep-
″individuele beroepsopleiding″ (IBO via VDAB), een ″formation pro- sopleiding″ (IBO via VDAB), une ″formation professionnelle indivi-
fessionnelle individuelle en entreprise″ (FPIe via Bruxelles Formation), duelle en entreprise″ (FPIe via Bruxelles Formation), un ″Plan Formation-
een ″Plan Formation-Insertion″ (PFI via FOREM) en een ″Individuelle Insertion″ (PFI via le FOREM) et un ″Individuelle Berufsausbilding im
Berufsausbilding im Unternehmen″ (IBU via ADG). Na 6 maanden Unternehmen″ (IBU via le ADG). Après 6 mois, leur salaire s’élève à au
bedraagt hun loon minimaal dat van categorie II. Binnen een periode moins celui de la catégorie II. Dans une période de maximum 24 mois
van maximum 24 maanden vanaf de aanwerving, gaan zij over naar à compter de l’embauche, ils passent à la catégorie IIA (même
categorie IIA (zelfde werkgever). Naar het oordeel van de werkgever employeur). Cette période de 24 mois peut être réduite à l’appréciation
kan de periode van 24 maanden verminderd worden.″. de l’employeur.″.
HOOFDSTUK III. — Geldigheidsduur CHAPITRE III. — Durée de validité
```

### pc124-worker-categories-amendment-cao-binding-2020-06-22 p-f966896ab3450af27f52254d (context by lk-0149e3cd-1bcb-4103-b00b-7ddd83bbf387)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 4. Cette convention collective de travail entre en vigueur le
1 september 2019. 1er septembre 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de Sa durée de validité et ses modalités de dénonciation sont identiques
voormelde collectieve arbeidsovereenkomst van 12 juni 2014 betref- à celles de la convention collective de travail précitée du 12 juin 2014
fende de arbeiderscategorieën die zij wijzigt. relative aux catégories d’ouvriers qu’elle modifie.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 22 juin 2020.
22 juni 2020.
De Minister van Werk, La Ministre de l’Emploi,
N. MUYLLE N. MUYLLE
*
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
[2020/202322] [2020/202322]
22 JUNI 2020. — Koninklijk besluit waarbij algemeen verbindend 22 JUIN 2020. — Arrêté royal rendant obligatoire la convention
wordt verklaard de collectieve arbeidsovereenkomst van 12 decem- collective de travail du 12 décembre 2019, conclue au sein de la
ber 2019, gesloten in het Paritair Comité voor de zeevisserij, Commission paritaire de la pêche maritime, relative à la concréti-
betreffende de invulling van de loonnorm 2019-2020 voor de sation de la norme salariale 2019-2020 pour les marins pêcheurs (1)
zeevissers (1)
FILIP, Koning der Belgen, PHILIPPE, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-d14b29893114de825791bf1c (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 12 — Duur van de overeenkomst — Article 12 — Durée de la convention —
opzeggings- en opheffingsprocedure procédure de dénonciation et d'abrogation
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-20e05e9cb495fc4d3db1dc71 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Deze collectieve arbeidsovereenkomst treedt § 1 La présente convention collective de travail
in werking op 1 januari 2027 en wordt gesloten entre en vigueur le 1er janvier 2027 et est conclue
voor onbepaalde duur, met dien verstande dat pour une durée indéterminée, étant entendu que
het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw van toepassing is sinds 1 januari 2023 en Construction s'applique depuis le 1er janvier 2023
de globale patronale bijdrage pas met ingang van et la cotisation patronale globale ne sera
1 januari 2030 zal worden opgetrokken van augmentée qu'à compter du 1er janvier 2030, de
2,23% naar 3,264% van het referteloon. 2,23 % à 3,264% du salaire de référence.
Deze collectieve arbeidsovereenkomst vervangt La présente convention collective de travail
de collectieve arbeidsovereenkomst van 13 remplace la convention collective de travail du 13
maart 2025 betreffende het sectoraal aanvullend mars 2025 relative au régime de pension
pensioenstelsel voor de bedienden complémentaire sectoriel pour les Employés
ondernemingsactiviteit bouw (registratienummer Activité d'entreprise Construction (numéro
192922/CO/200) die de collectieve d'enregistrement 192922/CO/200), laquelle a
arbeidsovereenkomst van 8 december 2022 tot remplacé la convention collective de travail du
invoering van een sectoraal aanvullend 8 décembre 2022 instaurant un régime de
pensioenstelsel voor de bedienden pension complémentaire sectoriel pour les
ondernemingsactiviteit bouw (registratienummer Employés Activité d'entreprise Construction
177842/CO/200), zoals gewijzigd door de (numéro d'enregistrement 177842/CO/200) telle
collectieve arbeidsovereenkomst van 14 que modifiée par la convention collective de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cba0f2e6063c52bce540eb86 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
september 2023 (registratienummer travail du 14 septembre 2023 (numéro
182603/CO/200), heeft vervangen. d'enregistrement 182603/CO/200).
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-8f3919dd0a8e22e4fa039d3a (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
met DmfA bezoldigingscode 15, zoals dit du 1er janvier 2026, le code de rémunération
uitdrukkelijk blijkt uit de betrokken kwartaalstaat DmfA 15, tel qu'il ressort explicitement du compte
voor de RSZ/DmfA-aangifte, maal 1,0368. trimestriel correspondant de la déclaration
ONSS/DmfA, multiplié par 1,0368.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-ab0b838a214a797928c31556 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 Met ingang van 1 januari 2026 wordt de § 2 À compter du 1er janvier 2026, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar sera portée à 2,23 % du salaire de référence.
2,23 % van het referteloon.
Deze globale patronale bijdrage wordt opgedeeld Cette cotisation patronale globale est répartie
(i) de patronale bijdrage voor de (i) une cotisation patronale en vue du
financiering van de pensioentoezegging financement de l'engagement de
ter dekking van de pensioenbijdrage, de pension pour couvrir la cotisation
bijdrage voor de aanleg van een buffer pension, la cotisation pour la
binnen het Afzonderlijk Vermogen création d'un buffer au sein du
Pensioen Bedienden Patrimoine distinct Pension
Ondernemingsactiviteit Bouw van Employés Activité d'entreprise
Pensio B OFP en de bijzondere RSZ- Construction de Pensio B OFP et la
bijdrage van 8,86%,is gelijk aan 2,105% cotisation spéciale de l'ONSS de
van het referteloon; 8,86 %, qui correspond à 2,105 % du
(ii) de patronale bijdrage voor de salaire de référence.
financiering van de (ii) une cotisation patronale en vue du
solidariteitstoezegging ter dekking van financement de l'engagement de
de solidariteitsbijdrage is gelijk aan solidarité pour couvrir la contribution
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-47bbd3a7c17c287176b6a4df (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
0,085% van het referteloon; de solidarité égale à 0,085 % du
(iii) de bijdrage ter dekking van de salaire de référence ;
beheerskosten, gelijk aan 0,04% van het (iii) la cotisation visant à couvrir les frais
referteloon. de gestion qui équivaut à 0,04 % du
salaire de référence.
De vermenigvuldiging met de factor 1,0368 La multiplication par le facteur 1,0368 sera
krijgt uitvoering door de bovenstaande mise en œuvre en augmentant les
percentages overeenkomstig te verhogen. pourcentages susmentionnés en
conséquence.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-1f8a014c2760647168a0b9fe (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§3 Met ingang van 1 januari 2030 wordt de §3 A compter du 1er janvier 2030, la cotisation
globale patronale bijdrage voor elke actieve patronale globale pour chaque Affilié actif à la
aangeslotene bij het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw opgetrokken naar est portée à 3,264% du salaire de référence.
3,264% van het referteloon.
Cette cotisation patronale globale est composée
Deze globale patronale bijdrage wordt opgedeeld de :
(i) de patronale bijdrage voor de (i) la contribution patronale destinée
financiering van de pensioentoezegging au financement de l'engagement
ter dekking van de pensioenbijdrage, de de pension, couvrant la cotisation
bijdrage voor de aanleg van een buffer de pension, la cotisation pour la
binnen het Afzonderlijk Vermogen constitution d'un buffer au sein du
Pensioen Bedienden Ondernemings­ Patrimoine Distinct Pension
activiteit Bouw van Pensio B OFP en de Employés Activité d'entreprise
bijzondere RSZ-bijdrage van 8,86%, Construction de Pensio B OFP,
gelijk aan 3,099% van het referteloon; ainsi que la cotisation spéciale
(ii) de patronale bijdrage voor de ONSS de 8,86 %, égale à 3,099%
financiering van de du salaire de référence ;
solidariteitstoezegging ter dekking van (ii) la cotisation patronale destinée au
de solidariteitsbijdrage, gelijk aan financement de l'engagement de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a24bb84b648cc0942eee5680 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
0,125% van het referteloon; solidarité, couvrant la cotisation |
(iii) de bijdrage ter dekking van de de solidarité, égale à 0,125% du
beheerskosten, gelijk aan 0,040% van salaire de référence ;
het referteloon. (iii) la cotisation couvrant les frais de
gestion, égale à 0,040% du
De vermenigvuldiging met de factor 1,0368 salaire de référence.
krijgt uitvoering door de bovenstaande
percentages overeenkomstig te verhogen. La multiplication par le facteur de
1,0368 intervient en augmentant
les pourcentages susmentionnés
en conséquence.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-3647d7327c7525892c4163f3 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 11 — Financiering, bijdragen en Article 11 — Financement, contributions et
inningsmodaliteiten modalités de perception
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-063297d32076a83f64240b35 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Met ingang van 1 januari 2023 tot 1 januari § 1 Du 1er janvier 2023 au 1er janvier 2026, la
2026 gebeurde de financiering van het SAP PCS Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw via een était financée au moyen d'une cotisation
globale patronale bijdrage die voor elke actieve patronale globale égale, pour chaque affilié actif
aangeslotene bij het SAP Bedienden à la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw gelijk is aan 1,28 % Construction, à 1,28 % du salaire de référence
van het referteloon (ter dekking van de (visant à couvrir la cotisation pension, la
pensioenbijdrage, de bijdrage voor de aanleg van cotisation pour la création d'un buffer au sein du
een buffer binnen het Afzonderlijk Vermogen Patrimoine distinct Pension Employés Activité
Pensioen Bedienden Ondernemingsactiviteit d'entreprise Construction de Pensio B OFP pour
Bouw van Pensio B OFP om toekomstige éviter les déficits de financement futurs, et la
financieringstekorten te vermijden en de cotisation spéciale de l'ONSS de 8,86 %), auquel
bijzondere RSZ-bijdrage van 8,86%), s'ajoute 0,02 % du salaire de référence afin de
vermeerderd met 0,02% van het referteloon ter couvrir les frais de gestion.
dekking van de beheerskosten.
Het referteloon is gelijk aan het aan de sociale Le salaire de référence correspond au salaire
zekerheidsbijdragen onderworpen brutoloon brut soumis aux cotisations de sécurité sociale
aangegeven met DmfA bezoldigingscodes 1, 3 déclaré sous les codes de rémunération DmfA 1,
en 4, alsook vanaf 1 januari 2024 met DmfA 3 et 4, ainsi que, à compter du 1er janvier 2024,
bezoldigingscode 14, en vanaf 1 januari 2026 du code de rémunération DmfA 14, et à compter
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-edca98aa201a71aacd95fb29 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§4 De globale patronale bijdrage zal door de
Rijksdienst voor Sociale Zekerheid (RSZ),
overeenkomstig artikel 7 van de wet van 7januari § 4 La cotisation patronale globale sera perçue
1958 betreffende de Fondsen voor par l'Office national de la sécurité sociale (ONSS)
bestaanszekerheid, worden geïnd bij alle conformément à l'article 7 de la loi du
Werkgevers die onder het toepassingsgebied 7 janvier 1958 concernant les Fonds de Sécurité
vallen van het SAP Bedienden d'Existence, auprès de tous les Employeurs
Ondernemingsactiviteit Bouw. Hiertoe wordt door couverts par le champ d'application de la PCS
de Inrichter een beheersovereenkomst gesloten Employés Activité d'entreprise Construction. Une
met de Rijksdienst voor Sociale Zekerheid. convention de gestion est conclue entre
l'Organisateur et l'Office national de la sécurité
Voor de inning van de voormelde patronale sociale à cette fin.
bijdrage wordt gebruik gemaakt van de
gedifferentieerde RSZ-inningstechniek waarbij Pour la perception de la contribution patronale
de bijdrage voor het SAP Bedienden susmentionnée, la technique de perception
Ondernemingsactiviteit Bouw wordt différenciée de l'ONSS est appliquée, qui
afgescheiden van de andere trimestriële distingue la contribution pour la PCS Employés
bijdragen bestemd voor het fonds voor Activité d'entreprise Construction des autres
bestaanszekerheid Sociaal Fonds PC 200. contributions trimestrielles destinées au fonds de
sécurité d'existence Fonds social CP 200.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-294b97c21be2e9dfba9738c7 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 2 — Toepassingsgebied Article 2 — Champ d'application
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-56c6a4dc6f2e490119210b0b (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Deze collectieve arbeidsovereenkomst is van § 1 La présente convention collective de travail
toepassing op de Werkgevers die vallen onder de s'applique aux Employeurs relevant de la
bevoegdheid van PC 200 en de PC 200 compétence de la CP 200 et aux Employés
Bedienden die deze Werkgevers tewerkstellen, CP 200 occupés par ces Employeurs, à condition
op voorwaarde dat: que :
— de betrokken Werkgever voor alle — l'Employeur concerné, pour l'ensemble
arbeiders of een deel van de arbeiders ou une partie des ouvriers qu'il occupe,
die hij tewerkstelt valt onder de relève de la compétence de la CP 124 ;
bevoegdheid van PC 124; — les Employés CP 200 soient entièrement
— de PC 200 Bedienden volledig of deels ou partiellement occupés au sein de
tewerkgesteld zijn in de l'Activité d'entreprise Construction ; et
Ondernemingsactiviteit Bouw; en — les Employés CP 200 soient occupés par
— de PC 200 Bedienden door de betrokken l'Employeur concerné au sein d'une
Werkgever tewerkgesteld worden in een Unité technique d'exploitation dans
Technische Bedrijfseenheid waarin deze laquelle cet Employeur occupe
Werkgever ook arbeiders tewerkstelt également des ouvriers relevant de la
waarvoor hij valt onder de bevoegdheid compétence de la CP 124.
van PC 124.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cec5043b1dace2500185e9de (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De vaststelling of, en welk deel van, de PC § 2 La constatation que les Employés CP 200
200 Bedienden moeten beschouwd worden als doivent être considérés comme des Employés
Bedienden Ondernemingsactiviteit Bouw gebeurt Activité d'entreprise Construction ainsi que la
op basis van de regels bepaald in artikel 2 § 3 en détermination de la proportion d'entre eux
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-77d789586b49dca879abe93e (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 10 — Uitsluiting uit het Article 10 — Exclusion du champ d'application
toepassingsgebied van het SAP Bedienden de la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw ('buiten Construction (« hors champ d'application ») -
toepassing') — geen mogelijkheid tot opting- pas de possibilité d'opting-out
out
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-212644ae86c257db1a758f26 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 De Werkgevers, die voor al hun Bedienden § 1 Les Employeurs qui, au 1er janvier 2023 au
Ondernemingsactiviteit Bouw uiterlijk op 1 januari plus tard, prévoient déjà pour leurs Employés
2023 in de betrokken Technische Bedrijfseenheid Activité d'entreprise Construction de l'Unité
reeds voorzien in een of meerdere aanvullende technique d'exploitation concernée un ou
pensioenstelsels op ondernemingsniveau die plusieurs régimes de pension complémentaire au
minstens gelijkwaardig zijn aan het SAP niveau de l'entreprise au moins équivalent à la
Bedienden Ondernemingsactiviteit Bouw, PCS Employés Activité d'entreprise
worden uitgesloten uit het toepassingsgebied van Construction, sont exclus du champ d'application
het SAP Bedienden Ondernemingsactiviteit de la PCS Employés Activité d'entreprise
Bouw, overeenkomstig de regels zoals Construction conformément aux règles énoncées
vastgelegd in Bijlage 2 bij deze collectieve à l'Annexe 2 de la présente convention collective
arbeidsovereenkomst. de travail.
Daarnaast kunnen Werkgevers, die op of na 1 En outre, les Employeurs, qui sont établis le
januari 2023 worden opgericht of pas vanaf of na 1er janvier 2023 ou après cette date, ou qui,
1 januari 2023 ten gevolge van gewijzigde seulement à partir du 1er janvier 2023 ou après
omstandigheden (zoals o.m. een fusie, een cette date, en raison d'un changement de
splitsing, een overname of een andere transactie, circonstances (par ex. une fusion, une scission,
een wijziging van paritair comité, een wijziging une acquisition ou autre opération, un
van activiteiten, ...) hetzij (i) voor het eerst changement de commission paritaire, un
ressorteren onder PC 200 voor hun Bedienden changement d'activité, etc.), soit (i) relèvent pour
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-d39e9c653779cc2fff0a7bfd (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Ondernemingsactiviteit Bouw, hetzij (ii) voor het la première fois de la CP 200 pour leurs
eerst Bedienden Ondernemingsactiviteit Bouw Employés Activité d'entreprise Construction, soit
tewerkstellen, hetzij (iii) voor het eerst (ii) occupent pour la première fois des Employés
ressorteren onder PC 124 voor een deel van hun Activité d'entreprise Construction, ou (iii) relèvent
arbeiders, ook worden uitgesloten uit het pour la première fois de la CP 124 pour une partie
toepassingsgebied van het SAP Bedienden de leurs ouvriers, peuvent également être exclus
Ondernemingsactiviteit Bouw, op voorwaarde dat du champ d'application de la PCS Employés
zij aantonen dat zij op dat moment voor al hun Activité d'entreprise Construction, à condition
Bedienden Ondernemingsactiviteit Bouw in de qu'ils prouvent qu'ils prévoient, à ce moment-là,
betrokken Technische Bedrijfseenheid voorzien à tous leurs Employés Activité d'entreprise
in een of meerdere aanvullende pensioenstelsels Construction de l'Unité technique d'exploitation
op ondernemingsniveau die minstens concernée un ou plusieurs régimes de pension
gelijkwaardig zijn aan het SAP Bedienden complémentaire au niveau de l'entreprise au
Ondernemingsactiviteit Bouw. moins équivalents à la PCS Employés Activité
d'entreprise Construction.
De voorwaarden en modaliteiten om uitgesloten Les conditions et modalités permettant de sortir
te worden en te blijven uit het toepassingsgebied et de rester en dehors du champ d'application de
van het SAP Bedienden Ondernemingsactiviteit la PCS Employés Activité d'entreprise
Bouw ('buiten toepassing') worden verder Construction (« hors champ d'application ») sont
vastgelegd in Bijlage 2 bij deze collectieve décrites plus en détail à l'Annexe 2 de la présente
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-047a6285a04879ef815737bd (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
arbeidsovereenkomst, die integraal deel uitmaakt convention collective de travail, qui fait partie
van deze collectieve arbeidsovereenkomst. intégrante de la présente convention collective de
travail.
Deze Werkgevers en de Bedienden En conséquence, ces Employeurs et les
Ondernemingsactiviteit Bouw die zij Employés Activité d'entreprise Construction qu'ils
tewerkstellen in de betrokken Technische occupent dans l'Unité technique d'exploitation
Bedrijfseenheid nemen bijgevolg niet deel aan concernée ne participeront pas à la PCS
het SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction,
Bouw, in zoverre en voor zolang de dans la mesure où et pour autant que les régimes
ondernemingspensioenstelsels van de betrokken de pension d'entreprise des Employeurs
Werkgevers te allen tijde gelijkwaardig zijn aan concernés soient à tout moment équivalents à la
het SAP Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise Construction
Bouw en de betrokken Werkgevers (blijven) et que les Employeurs concernés
voldoen aan de voorwaarden van 'buiten remplissent/continuent à remplir les conditions
toepassing', zoals vastgelegd in Bijlage 2 bij deze relatives au « hors champ d'application », telles
collectieve arbeidsovereenkomst. que définies à l'Annexe 2 de la présente
convention collective de travail.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-e53c27ad57d4a82fd7794064 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De Werkgevers die op basis van artikel 10,§1 §2 Les Employeurs qui, sur la base de
worden vrijgesteld van deelname aan het SAP l'article 10, § 1er, sont exemptés de participer à la
Bedienden Ondernemingsactiviteit Bouw, PCS Employés Activité d'entreprise
kunnen nadien op eender welk moment beslissen Construction, peuvent décider à tout moment de
om voor de toekomst voor hun Bedienden rejoindre la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw in de betrokken Construction pour leurs Employés Activité
Technische Bedrijfseenheid toch deel te nemen d'entreprise Construction de l'Unité technique
aan het SAP Bedienden Ondernemingsactiviteit d'exploitation concernée.
Bouw.
Zij dienen in dat geval hun wens tot deelname Dans ce cas, ils doivent informer l'Organisateur
aan het SAP Bedienden Ondernemingsactiviteit de leur souhait de participer à la PCS Employés
Bouw te melden aan de Inrichter, volgens de Activité d'entreprise Construction, selon les
modaliteiten die worden vastgelegd in Bijlage 2 modalités prévues à l'Annexe 2 de la présente
bij deze collectieve arbeidsovereenkomst. De convention collective de travail. La participation à
deelname aan het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw zal ingaan vanaf Construction prendra effet à partir du premier
het eerstvolgend kwartaal na de bevestiging van trimestre suivant la confirmation de la
deelname door de Inrichter aan de betrokken participation par l'Organisateur à l'Employeur
Werkgever. concerné.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-555d7bad06ba0b993abbab95 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Elke Werkgever, die overeenkomstig artikel 2 §1 Tout Employeur qui, conformément à
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b23f22a64757d705221c3f0e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 1 van deze Bijlage, gebruik wil blijven maken l'article 2, § 1er, de la présente Annexe, souhaite
van de mogelijkheid om vanaf 1 januari 2026 continuer à faire usage de la possibilité de rester
verder buiten het toepassingsgebied van het en dehors du champ d'application de la PCS
SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction
Bouw te vallen, moest ten laatste op 15 à compter du 1er janvier 2026 devait envoyer la
september 2025 per aangetekend schrijven de déclaration de l'Employeur et l'attestation
verklaring van de Werkgever en het actuarieel actuarielle - établies selon les modèles joints à la
attest — opgesteld volgens de modellen présente Annexe - par courrier recommandé à
bijgevoegd aan deze Bijlage - opsturen naar de l'Organisateur (Fonds de Sécurité d'Existence
Inrichter (Fonds voor Bestaanszekerheid voor de pour les Pensions complémentaires de la
Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep construction - fbzp-fsep Constructiv, rue Royale
Constructiv, Koningsstraat 132, bus 3, 1000 132, bte 3, 1000 Bruxelles), au plus tard le 15
Brussel). De datum op de poststempel geldt als septembre 2025. La date du cachet de la poste
bewijs van verzending. tient lieu de preuve d'envoi.
Dit verzoek tot uitsluiting was eenmalig en Cette demande d'exclusion était unique et les
verklaringen en attesten die na 15 september déclarations et les attestations soumises après le
2025 werden ingediend zullen niet meer in 15 septembre 2025 ne seront pas prises en
aanmerking worden genomen. considération.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et des attestations
eventuele stavingstukken en na eventueel et des éventuelles pièces justificatives, et après
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b2f3aba0e4c280fbb706c47a (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
onderzoek beslist de Inrichter over het buiten enquête éventuelle, l'Organisateur décide du
toepassingsgebied gedekt door deze « hors champ d'application » couvert par ces
documenten en zal de Inrichter dit officieel aan de documents et confirme officiellement sa décision
betrokken Werkgever bevestigen binnen de 2 auprès de l'Employeur concerné dans les deux
maanden na ontvangst van de verklaring van de mois suivant la réception de la déclaration de
Werkgever en het actuarieel attest. l'Employeur et de l'attestation actuarielle.
De Werkgevers die naar aanleiding van de Les Employeurs qui, à la suite de l'introduction de
invoering van het SAP Bedienden la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw per 1 januari 2023, Construction au 1er janvier 2023 ou par la suite,
of nadien, officieel uitgesloten werden uit het ont été officiellement exclus du champ
toepassingsgebied van het SAP Bedienden d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw, maar uiterlijk op d'entreprise Construction, mais qui n'ont pas
15 september 2025 geen (geldig) verzoek tot introduit de demande de prolongation de
verdere uitsluiting (met verklaring van de l'exclusion (valable) (accompagnée d'une
Werkgever en actuarieel attest) hebben déclaration de l'employeur et d'une attestation
ingediend bij de Inrichter, zijn vanaf 1 januari actuarielle) auprès de l'Organisateur au 15
2026 niet langer uitgesloten uit het septembre 2025 au plus tard, ne seront plus
toepassingsgebied van het SAP Bedienden exclus du champ d'application de la PCS
Ondernemingsactiviteit Bouw. Employés Activité d'entreprise Construction à
compter du 1er janvier 2026. À compter du
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-db508fe915b8d15a1d889412 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
De betrokken Werkgevers vallen vanaf 1 januari 1erjanvier 2026, les Employeurs concernés
2026 onder het toepassingsgebied van het SAP tomberont alors sous le champ d'application de la
Bedienden Ondernemingsactiviteit Bouw en hun PCS Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw zullen et leurs Employés Activité d'entreprise
aangesloten worden aan het SAP Bedienden Construction seront affiliés à la PCS Employés
Ondernemingsactiviteit Bouw vanaf het eerste Activité d'entreprise Construction à partir du
kwartaal van 2026. premier trimestre de 2026. Ces Employeurs
Deze Werkgevers blijven er wel toe gehouden restent tenus de constituer une pension
om tot en met 2025 te zorgen voor verdere complémentaire jusqu'en 2025 inclus pour les
aanvullende pensioenopbouw voor de betrokken Employés Activité d'entreprise Construction
Bedienden Ondernemingsactiviteit Bouw in het concernés par le plan d'entreprise (PE) existant.
bestaande (BT) ondernemingsstelsel.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-358107861f2df3b01858c6e7 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 Elke Werkgever, die overeenkomstig artikel 2 § 2 Chaque Employeur qui, conformément à
```

### pc200-pension-binding-royal-decree-2025-08-29 p-c65b2a08fd4d86685d7a3de6 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Art. 4. Procedure om vrijgesteld te worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw ("buiten toepassing")
```

### pc200-pension-binding-royal-decree-2025-08-29 p-53df2c7a5c3642992b1c948f (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 1. Elke Werkgever, die overeenkomstig artikel 2, § 1 van deze Bijlage, gebruik wil blijven maken van de mogelijkheid om vanaf 1 januari 2026 verder buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet ten laatste op 15 september 2025 per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd aan deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel). De datum op de poststempel geldt als bewijs van verzending.
Dit verzoek tot uitsluiting is eenmalig en verklaringen en attesten die na 15 september 2025 werden ingediend zullen niet meer in aanmerking worden genomen.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over het "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na ontvangst van de verklaring van de Werkgever en het actuarieel attest.
De Werkgevers die naar aanleiding van de invoering van het SAP Bedienden Ondernemingsactiviteit Bouw per 1 januari 2023, of nadien, officieel uitgesloten werden uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw, maar uiterlijk op 15 september 2025 geen (geldig) verzoek tot verdere uitsluiting (met verklaring van de Werkgever en actuarieel attest) hebben ingediend bij de Inrichter, zijn vanaf 1 januari 2026 niet langer uitgesloten uit het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw. De betrokken Werkgevers vallen vanaf 1 januari 2026 onder het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw en hun Bedienden Ondernemingsactiviteit Bouw zullen aangesloten worden aan het SAP Bedienden Ondernemingsactiviteit Bouw vanaf het eerste kwartaal van 2026. Deze Werkgevers blijven er wel toe gehouden om tot en met 2025 te zorgen voor verdere aanvullende pensioenopbouw voor de betrokken Bedienden Ondernemingsactiviteit Bouw in het bestaande (BT) ondernemingsstelsel.
```

### pc200-pension-binding-royal-decree-2025-08-29 p-35a283af671aea619a1675b6 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 2. De Werkgever, die nadien overeenkomstig artikel 2, § 2 van deze Bijlage toepassing wil maken van de mogelijkheid om buiten het toepassingsgebied van het SAP Bedienden Ondernemingsactiviteit Bouw te vallen, moet hetzij zo snel mogelijk na de oprichting of de juridische wijziging, hetzij zo snel mogelijk na het moment waarop de Werkgever (i) voor het eerst ressorteert onder PC 200 voor zijn Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders, per aangetekend schrijven de verklaring van de Werkgever en het actuarieel attest - opgesteld volgens de modellen bijgevoegd bij deze Bijlage - opsturen naar de Inrichter ("Fonds voor Bestaanszekerheid voor de Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep Constructiv", Koningsstraat 132, bus 3, 1000 Brussel).
De betrokken Werkgever moet in dit aangetekend schrijven ook toelichten en aantonen dat hij aan de voorwaarden voldoet die zijn opgenomen in artikel 2, § 2 van deze Bijlage (zoals onder meer naargelang van toepassing de details omtrent de oprichting, de betrokken juridische wijziging of gewijzigde omstandigheden,...) en de nodige stavingstukken toevoegen (zoals onder andere een kopie van de publicatie van de oprichting of de juridische wijziging in de bijlagen van het Belgisch Staatsblad).
Teneinde onmiddellijk na de oprichting of de juridische wijziging, hetzij na de eerste tewerkstelling van Bedienden Ondernemingsactiviteit Bouw die vallen onder het toepassingsgebied van CAO SAP Bedienden Ondernemingsactiviteit Bouw, vrijgesteld te kunnen worden van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw, moet de Inrichter al de bovenvermelde documenten (aangetekend schrijven met de verklaring van de Werkgever, het actuarieel attest en de stavingstukken) hebben ontvangen tegen hetzij uiterlijk 6 maanden na de oprichting of juridische wijziging, hetzij 6 maanden na de datum waarop de Werkgever voor het eerst (i) voor het eerst ressorteert onder PC 200 voor hun Bedienden Ondernemingsactiviteit Bouw, of (ii) voor het eerst Bedienden Ondernemingsactiviteit Bouw tewerkstelt, of (iii) voor het eerst ressorteert onder PC 124 voor een deel van zijn arbeiders. De datum op de poststempel geldt als bewijs van verzending.
Aan de hand van de verklaringen en attesten en eventuele stavingstukken en na eventueel onderzoek beslist de Inrichter over de ingangsdatum van "buiten toepassingsgebied" gedekt door deze documenten en zal de Inrichter dit officieel aan de betrokken Werkgever bevestigen binnen de 2 maanden na de ontvangst van de verklaring van de Werkgever en het actuarieel attest.
Indien de RSZ, overeenkomstig artikel 11, § 3 van de CAO SAP Bedienden Ondernemingsactiviteit Bouw in de tussentijd reeds de patronale bijdragen ter financiering van het CAO SAP Bedienden Ondernemingsactiviteit Bouw zou geïnd hebben bij deze Werkgever (die vervolgens op basis van dit artikel vrijgesteld is van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw), dan zal de Inrichter de RSZ op de hoogte brengen dat de betrokken Werkgever is vrijgesteld van deelname aan het SAP Bedienden Ondernemingsactiviteit Bouw en zal dit rechtgezet worden via een annulatie in de DmfA op basis van de informatie die door de Inrichter aan de RSZ werd verstrekt.
Dit verzoek van de Werkgever tot uitsluiting is eenmalig en verklaringen en attesten die na de voormelde periode van 6 maanden werden ingediend zullen niet meer in aanmerking worden genomen.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-e889901ee4ad9db77bd74f92 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§ 1 van deze Bijlage, gebruik wil blijven maken l'article 2 § 1 de la présente Annexe, souhaite
van de mogelijkheid om vanaf 1 januari 2030 continuer à faire usage de la possibilité de rester
verder buiten het toepassingsgebied van het en-dehors du champ d'application de la PCS
SAP Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction
Bouw te vallen, moet ten laatste op 14 à compter du 1er janvier 2030, doit envoyer, au
september 2029 per aangetekend schrijven de plus tard le 14 septembre 2029, par courrier
verklaring van de Werkgever en het actuarieel recommandé, la déclaration de l'Employeur, ainsi
attest — opgesteld volgens de modellen que l'attestation actuarielle — établies selon les
bijgevoegd aan deze Bijlage - opsturen naar de modèles annexés à la présente Annexe — à
Inrichter (Fonds voor Bestaanszekerheid voor de l'Organisateur (Fonds de sécurité d'existence
Aanvullende Pensioenen Bouwbedrijf - fbzp-fsep pour les pensions complémentaires de la
Constructiv, Koningsstraat 132, bus 3, 1000 construction — fbzp-fsep Constructiv, Rue Royale
Brussel). De datum op de poststempel geldt als 132, boîte 3, 1000 Bruxelles). La date du cachet
bewijs van verzending. de la poste faisant foi de la date d'envoi.
Dit verzoek tot uitsluiting is eenmalig en Cette demande d'exclusion est unique et les
verklaringen en attesten die na 14 september déclarations et attestations introduites après le
2029 worden ingediend zullen niet meer in 14 septembre 2029 ne seront plus prises en
aanmerking worden genomen. considération.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et attestations, ainsi
eventuele stavingstukken en na eventueel que des éventuelles pièces justificatives et après
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a669585a5e9f571a842fd73e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
onderzoek beslist de Inrichter over het buiten un éventuel examen, l'Organisateur statue sur
toepassingsgebied gedekt door deze l'exclusion du champ d'application couverte par
documenten en zal de Inrichter dit officieel aan de ces documents et la confirmera officiellement à
betrokken Werkgever bevestigen binnen de 2 l'Employeur concerné dans les 2 mois suivant la
maanden na ontvangst van de verklaring van de réception de la déclaration de l'Employeur et de
Werkgever en het actuarieel attest. l'attestation actuarielle.
De Werkgevers die naar aanleiding van de Les Employeurs qui, à l'occasion de l'instauration
invoering van het SAP Bedienden de la PCS Employés Activité d'entreprise
Ondernemingsactiviteit Bouw per 1 januari 2023, Construction au 1er janvier 2023 ou
of nadien, officieel uitgesloten werden uit het postérieurement, ont été officiellement exclus du
toepassingsgebied van het SAP Bedienden champ d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw, maar uiterlijk op d'entreprise Construction mais qui n'ont introduit,
14 september 2029 geen (geldig) verzoek tot au plus tard le 14 septembre 2029, aucune
verdere uitsluiting (met verklaring van de demande (valable) de maintien de l'exclusion
Werkgever en actuarieel attest) hebben (accompagnée de la déclaration de l'Employeur
ingediend bij de Inrichter, zijn vanaf 1 januari et de l'attestation actuarielle) auprès de
2030 niet langer uitgesloten uit het l'Organisateur, ne seront plus exclus du champ
toepassingsgebied van het SAP Bedienden d'application de la PCS Employés Activité
Ondernemingsactiviteit Bouw. De betrokken d'entreprise Construction à compter du 1er janvier
Werkgevers vallen in dat geval vanaf 1 januari 2030. Les Employeurs concernés relèveront,
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-4b8adb3a81eb57f3d1810f29 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
2030 onder het toepassingsgebied van het SAP dans ce cas, du champ d'application de la PCS
Bedienden Ondernemingsactiviteit Bouw en hun Employés Activité d'entreprise Construction à
Bedienden Ondernemingsactiviteit Bouw zullen compter du 1er janvier 2030 et leurs Employés
aangesloten worden aan het SAP Bedienden Activité d'entreprise Construction seront affiliés à
Ondernemingsactiviteit Bouw vanaf het eerste la PCS Employés Activité d'entreprise
kwartaal van 2030. Construction à partir du premier trimestre 2030.
Deze Werkgevers blijven er wel toe gehouden Ces Employeurs restent toutefois tenus
om tot en met 2029 te zorgen voor verdere d'assurer, jusqu'à 2029 inclus, la poursuite de la
aanvullende pensioenopbouw voor de betrokken constitution de pension complémentaire pour les
Bedienden Ondernemingsactiviteit Bouw in het Employés Activité d'entreprise Construction
bestaande (BT) ondernemingsstelsel. concernés dans le régime d'entreprise existant
(HCA).
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-0bef9524b6c170a8af0c5ea1 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
aangetekend schrijven ook toelichten en concerné doit également expliquer et démontrer
aantonen dat hij aan de voorwaarden voldoet die qu'il remplit les conditions prévues à l'article 2,
zijn opgenomen in artikel 2 §2 van deze Bijlage § 2, de la présente Annexe (telles que, entre
(zoals o.m. naargelang van toepassing de details autres, selon le cas, les détails concernant la
omtrent de oprichting, de betrokken juridische constitution, la modification juridique ou le
wijziging of gewijzigde omstandigheden, ...) en changement de circonstances concernés, etc.) et
de nodige stavingstukken toevoegen (zoals o.a. joindre les pièces justificatives nécessaires
een kopie van de publicatie van de oprichting of (telles que, notamment, une copie de la
de juridische wijziging in de bijlagen van het publication de la constitution ou de la modification
Belgisch Staatsblad). juridique dans les Annexes du Moniteur belge).
Teneinde onmiddellijk na de oprichting of de Afin d'être immédiatement exempté de la
juridische wijziging, hetzij na de eerste participation à la PCS Employés Activité
tewerkstelling van Bedienden d'entreprise Construction soit après la
Ondernemingsactiviteit Bouw die vallen onder constitution ou la modification juridique, soit
het toepassingsgebied van CAO SAP Bedienden après la première occupation d'Employés Activité
Ondernemingsactiviteit Bouw, vrijgesteld te d'entreprise Construction qui relèvent de la PCS
kunnen worden van deelname aan het SAP Employés Activité d'entreprise Construction,
Bedienden Ondernemingsactiviteit Bouw, moet l'Organisateur doit avoir reçu tous les documents
de Inrichter al de bovenvermelde documenten susmentionnés (courrier recommandé avec la
(aangetekend schrijven met de verklaring van de déclaration de l'Employeur, attestation actuarielle
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-62ab2042dfe3d3da7bd415ef (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Werkgever, het actuarieel attest en de et pièces justificatives) au plus tard six mois
stavingstukken) hebben ontvangen tegen hetzij après la constitution ou la modification juridique,
uiterlijk 6 maanden na de oprichting of juridische ou six mois après la date à laquelle l'Employeur
wijziging, hetzij 6 maanden na de datum waarop relève pour la première fois (i) de la CP 200 pour
de Werkgever (i) voor het eerst ressorteert onder ses Employés Activité d'entreprise Construction,
PC 200 voor hun Bedienden ou (ii) emploie pour la première fois des
Ondernemingsactiviteit Bouw, of (ii) voor het Employés Activité d'entreprise Construction, ou
eerst Bedienden Ondernemingsactiviteit Bouw (iii) relève pour la première fois de la CP 124 pour
tewerkstelt, of (iii) voor het eerst ressorteert une partie de ses ouvriers. La date du cachet de
onder PC 124 voor een deel van zijn arbeiders. la poste tient lieu de preuve d'envoi.
De datum op de poststempel geldt als bewijs van
verzending.
Aan de hand van de verklaringen en attesten en Sur la base des déclarations et des attestations
eventuele stavingstukken en na eventueel et des éventuelles pièces justificatives, et après
onderzoek beslist de Inrichter over de enquête éventuelle, l'Organisateur décide de la
ingangsdatum van buiten toepassingsgebied date d'entrée en vigueur du « hors champ
gedekt door deze documenten en zal de Inrichter d'application » couvert par ces documents et
dit officieel aan de betrokken Werkgever confirme officiellement sa décision auprès de
bevestigen binnen de 2 maanden na de l'Employeur concerné dans les 2 mois suivant la
ontvangst van de verklaring van de Werkgever en réception de la déclaration de l'Employeur et de
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-cf5f51c4ce5d4262bd1f9d27 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
het actuarieel attest. l'attestation actuarielle.
Indien de RSZ, overeenkomstig artikel 11 §3 van Si, conformément à l'article 11, § 3, de la CCT
de CAO SAP Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise
Bouw in de tussentijd reeds de patronale Construction, l'ONSS a déjà perçu les cotisations
bijdragen ter financiering van het CAO SAP patronales de financement de la CCT PCS
Bedienden Ondernemingsactiviteit Bouw zou Employés Activité d'entreprise Construction
geïnd hebben bij deze Werkgever (die auprès de cet employeur (qui est alors exempté
vervolgens op basis van dit artikel vrijgesteld is de participation à la PCS Employés Activité
van deelname aan het SAP Bedienden d'entreprise Construction sur la base de cet
Ondernemingsactiviteit Bouw), dan zal de article), alors l'Organisateur informera l'ONSS
Inrichter de RSZ op de hoogte brengen dat de que l'Employeur concerné est exempté de
betrokken Werkgever is vrijgesteld van participer à la PCS Employés Activité
deelname aan het SAP Bedienden d'entreprise Construction et ce point sera rectifié
Ondernemingsactiviteit Bouw en zal dit par une annulation dans la DmfA sur la base des
rechtgezet worden via een annulatie in de DmfA informations fournies par l'Organisateur à
op basis van de informatie die door de Inrichter l'ONSS.
aan de RSZ werd verstrekt.
Dit verzoek van de Werkgever tot uitsluiting is Cette demande d'exclusion formulée par
eenmalig en verklaringen en attesten die na de l'Employeur est unique et les déclarations et les
voormelde periode van 6 maanden werden attestations soumises ultérieurement à la période
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a8c4bb1607adeaea6efb0285 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 6 — Einde vrijstelling van deelname aan Article 6 — Fin de l'exemption de participation
het SAP Bedienden Ondernemingsactiviteit à la PCS Employés Activité d'entreprise
Bouw Construction
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-a38172373ca3ebed19c52cd7 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§1 Wanneer het ondernemingspensioenstelsel § 1 Si le régime de pension d'entreprise n'est plus
niet meer minstens gelijkwaardig is aan het SAP au moins équivalent à la PCS Employés Activité
Bedienden Ondernemingsactiviteit Bouw in de d'entreprise Construction au sens de l'article 3 de
zin zoals bepaald in artikel 3 van deze Bijlage of la présente Annexe ou si l'Employeur ne
de Werkgever nalaat de gevraagde attesten en présente pas les attestations et déclarations
verklaringen over te maken binnen de bepaalde demandées dans le délai imparti, l'Employeur
termijn, valt de betrokken Werkgever vooralsnog concerné relèvera alors du champ d'application
onder het toepassingsgebied van het SAP de la PCS Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit Bouw en Construction et ses Employés Activité
zullen zijn Bedienden Ondernemingsactiviteit d'entreprise Construction seront affiliés à la PCS
Bouw aangesloten worden aan het SAP Employés Activité d'entreprise Construction à
Bedienden Ondernemingsactiviteit Bouw vanaf partir du premier trimestre suivant le trimestre au
het eerste kwartaal volgend op het kwartaal dat cours duquel l'Employeur concerné ne propose
de betrokken Werkgever niet meer beschikt over plus de régime de pension d'entreprise
een gelijkwaardig ondernemingspensioenstelsel équivalent ou n'a pas fourni les attestations et
of heeft nagelaten de nodige attesten en déclarations demandées à l'Organisateur.
verklaringen te bezorgen aan de Inrichter.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-9337d89e3d93aa061183faf0 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De Werkgevers, die conform de voorwaarden §2 Les Employeurs qui, conformément aux
en modaliteiten van deze Bijlage buiten het conditions de la présente Annexe, ne relèvent
toepassingsgebied vallen van het SAP pas du champ d'application de la PCS Employés
Bedienden Ondernemingsactiviteit Bouw, Activité d'entreprise Construction, peuvent à tout
kunnen nadien op eender welk moment beslissen moment décider, pour l'avenir, de rejoindre la
om voor hun Bedienden Ondernemingsactiviteit PCS Employés Activité d'entreprise Construction
Bouw voor de toekomst toch deel te nemen aan pour leurs Employés Activité d'entreprise
het SAP Bedienden Ondernemingsactiviteit Construction. Pour ce faire, ils doivent informer
Bouw. Zij dienen hiertoe hun wens tot deelname par écrit l'Organisateur de leur souhait de
aan het SAP Bedienden Ondernemingsactiviteit rejoindre la PCS Employés Activité d'entreprise
Bouw schriftelijk te melden aan de Inrichter. De Construction. L'Organisateur confirmera cette
Inrichter zal deze aanvraag schriftelijk bevestigen demande par écrit à l'Employeur demandeur. La
aan de aanvragende Werkgever. De deelname participation à la PCS Employés Activité
aan het SAP Bedienden Ondernemingsactiviteit d'entreprise Construction prendra effet à partir du
Bouw zal ingaan vanaf het eerstvolgend kwartaal premier trimestre suivant la confirmation de
volgend op de bevestiging van de Inrichter aan l'Organisateur à l'Employeur concerné.
de betrokken Werkgever.
indien op het moment van de overstap naar het Si, au moment de la transition vers la PCS
SAP Bedienden Ondernemingsactiviteit Bouw Employés Activité d'entreprise Construction,
sommige Bedienden Ondernemingsactiviteit certains Employés Activité d'entreprise
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-4a4a916576a43037bec0af48 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§3 De Werkgever, die na 1 januari 2023 §3 Un Employeur qui souhaite, après le 1er
overeenkomstig en in de gevallen bedoeld in janvier 2023, faire usage de la possibilité de sortir
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-250a0f1c8211629ea5f626e8 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
artikel 2 §2 van deze Bijlage toepassing wil du champ d'application de la PCS Employés
maken van de mogelijkheid om buiten het Activité d'entreprise Construction, conformément
toepassingsgebied van het SAP Bedienden et dans les cas visés à l'article 2, § 2, de la
Ondernemingsactiviteit Bouw te vallen, moet présente Annexe, doit envoyer la déclaration de
hetzij zo snel mogelijk na de oprichting of de l'Employeur ainsi que l'attestation actuarielle -
juridische wijziging, hetzij zo snel mogelijk na het établies selon les modèles joints à la présente
moment waarop de Werkgever (i) voor het eerst Annexe - par courrier recommandé à
ressorteert onder PC 200 voor zijn Bedienden l'Organisateur (Fonds de Sécurité d'Existence
Ondernemingsactiviteit Bouw, of (ii) voor het pour les Pensions complémentaires de la
eerst Bedienden Ondernemingsactiviteit Bouw construction - fbzp-fsep Constructiv, rue Royale
tewerkstelt, of (iii) voor het eerst ressorteert 132, bte 3, 1000 Bruxelles) dans les plus brefs
onder PC 124 voor een deel van zijn arbeiders, délais après sa constitution ou sa modification
per aangetekend schrijven de verklaring van de juridique, ou dès que possible après le moment
Werkgever en het actuarieel attest - opgesteld où l'Employeur (i) relève pour la première fois de
volgens de modellen bijgevoegd bij deze Bijlage la CP 200 pour ses Employés Activité
- opsturen naar de Inrichter (Fonds voor d'entreprise Construction ou (ii) emploie pour la
Bestaanszekerheid voor de Aanvullende première fois des Employés Activité d'entreprise
Pensioenen Bouwbedrijf - fbzp-fsep Constructiv, Construction, ou (iii) relève pour la première fois
Koningsstraat 132, bus 3, 1000 Brussel). de la CP 124 pour certains de ses ouvriers.
De betrokken Werkgever moet in dit Dans ce courrier recommandé, l'Employeur
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-9c98af5a9ebec5a6a72b540e (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
ingediend zullen niet meer in aanmerking worden de six mois susmentionnée ne seront pas prises
genomen. en considération.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-f58c76e1917d07297e74801d (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§4 De verklaring van de Werkgever en het § 4 La déclaration de l'Employeur et l'attestation
actuarieel attest zullen slechts geldig zijn indien actuarielle ne sont valables que si elles sont
deze zijn opgesteld volgens de modellen, zoals établies selon les modèles figurant dans la
opgenomen in deze Bijlage 2. Tevens moeten présente Annexe 2. Tous les documents doivent
alle documenten correct en volledig ingevuld, également être correctement et entièrement
gedateerd en ondertekend zijn door de complétés, datés et signés par l'Employeur ou
Werkgever respectievelijk de verantwoordelijke par la personne responsable de la fonction
voor de actuariële functie van de actuarielle de l'organisme de pension ou des
pensioeninstelling(en) die de organismes de pension qui exécute(nt) le(s)
ondernemingspensioenstelsels régime(s) de pension d'entreprise et être soumis
uitvoert/uitvoeren en tijdig worden ingediend. dans les délais.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-b6dfea6f8e8cf791e4d7071b (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
betrekking hebben op de d'entreprise Construction ;
pensioentoezegging van het SAP
Bedienden Ondernemingsactiviteit
Bouw;
— Patrimoine distinct Solidarité
— Afzonderlijk Vermogen Solidariteit
Employés Activité d'entreprise
Bedienden Ondernemingsactiviteit
Construction : le patrimoine distinct au
Bouw: het afzonderlijk vermogen in de
zin van de wet van 27 oktober 2006 sens de la loi du 27 octobre 2006 relative
betreffende het toezicht op de au contrôle des institutions de retraite
instellingen voor professionnelle (« LIRP »), créé au sein
bedrijfspensioenvoorziening ("WIBP"), de Pensio B OFP (institution de retraite
ingericht in Pensio B OFP (instelling voor professionnelle agréée le
bedrijfspensioenvoorziening, vergund op 18 décembre 2007, ayant pour numéro
18 december 2007, met d'identification attribué par la FSMA :
identificatienummer toegekend door de 50.584 et pour numéro d'entreprise :
FSMA: 50.584 en met ondernemings- 0888.025.595, dont le siège social est
nummer: 0888.025.595, met maat­ établi rue Royale 132, bte 3 à
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-eefaf5dffe36716782f5ac8f (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
schappelijke zetel te 1000 Brussel, 1000 Bruxelles), constitué des actifs et
Koningsstraat 132-bus 3), dat bestaat uit des obligations relatifs à l'engagement
de activa en de verplichtingen die de solidarité de la PCS Employés Activité
betrekking hebben op de
d'entreprise Construction ;
solidariteitstoezegging van het SAP
Bedienden Ondernemingsactiviteit
Bouw;
— Employés Activité d'entreprise
— Bedienden Ondernemingsactiviteit
Construction : les employés de la
Bouw: de PC 200 Bedienden, die
CP 200 occupés dans l'Activité
werkzaam zijn in de
d'entreprise Construction (à l'exception
Ondernemingsactiviteit Bouw (met
des étudiants, des apprentis et des
uitsluiting van de studenten, leerlingen
personnes occupés sous contrat flexi-
en personen tewerkgesteld met een flexi-
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-671068625ca0e5aecba7370e (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
job) et se trouvant dans une situation
job overeenkomst) en zich in een
comparable à celle des ouvriers occupés
vergelijkbare situatie bevinden als de
dans l'Activité d'entreprise Construction
arbeiders die werkzaam zijn in de
(c'est-à-dire les ouvriers qui relèvent de
Ondernemingsactiviteit Bouw (d.i. de
la CP 124) avec lesquels ils « reflètent »
arbeiders die onder PC 124 ressorteren)
aux fins de la pension complémentaire
met wie zij voor doeleinden van het
au sens de l'article 14 de la LPC, et qui
aanvullend pensioen 'spiegelen' in de zin
sont affectés à cette sous-catégorie
van artikel 14 WAP, en die
spécifique conformément aux règles de
overeenkomstig de regels van deze
la présente convention collective de
collectieve arbeidsovereenkomst worden
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-f32c1a66d0edaadc0a6bc5de (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 4 - Definities
Voor de toepassing van het Pensioenreglement, Pour l'application du Règlement de pension, les
hebben de begrippen met een hoofdletter de termes avec une majuscule ont la signification qui
betekenis eraan gegeven in dit artikel. leur est donnée dans cet article.
4.1 Aangeslotene: de definitie van 4.1 Affilié : la définition de l'Affilié englobe les
Aangeslotene omvat volgende drie categorieën: trois catégories suivantes :
Actieve Aangeslotene: de Bediende Affilié actif : l'Employé Activité d'entreprise
Ondernemingsactiviteit Bouw die de Construction qui remplit et continue à remplir les
aansluitingsvoorwaarden van artikel 5 van het conditions d'affiliation de l'article 5 du Règlement
Pensioenreglement vervult en blijft vervullen. de pension.
Passieve Aangeslotene: de Actieve Affilié passif : l'Affilié actif qui, lors de sa Sortie, a
Aangeslotene die, bij zijn Uittreding, Verworven obtenu des Réserves acquises et a décidé de
Reserves verkregen heeft en die beslist heeft om laisser ses Réserves acquises dans le Fonds de
zijn Verworven Reserves in het Pensioenfonds te pension.
laten.
Gepensioneerde Aangeslotene: de gewezen Affilié pensionné : l'ancien Affilié actif et l'ancien
Actieve en de gewezen Passieve Aangeslotene Affilié passif qui reçoivent une allocation
die een trimestriële rente-uitkering ontvangen in trimestrielle sous forme de rente en exécution du
uitvoering van het Pensioenreglement. Règlement de pension.
4.2 Aanvullend Pensioenkapitaal: het 4.2 Capital-pension complémentaire
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-5bf217861ff6c319cdc5c581 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
voordeel bepaald in artikel 8.1 van het l'avantage défini à l'article 8.1 du Règlement de
Pensioenreglement. pension.
4.3 Actuaris: de actuariële functie van het 4.3 Actuaire : la fonction actuarielle du Fonds
Pensioenfonds. de pension.
4.4 Afzonderlijk Vermogen Pensioen 4.4 Patrimoine distinct Pension Employés
Bedienden Ondernemingsactiviteit Bouw: het Activité d'entreprise Construction : le patrimoine
afzonderlijk vermogen in de zin van de wet van distinct au sens de la loi du 27 octobre 2006
27 oktober 2006 betreffende het toezicht op de relative au contrôle des institutions de retraite
instellingen voor bedrijfspensioenvoorziening, professionnelle, composé des actifs et des
dat bestaat uit de activa en de verplichtingen die obligations relatives à l'engagement de pension
betrekking hebben op de pensioentoezegging de la Pension Complémentaire Sectorielle
van het Sectoraal Aanvullend Pensioenstelsel instaurée en faveur des Employés Activité
ingericht ten gunste van de Bedienden d'entreprise Construction.
Ondernemingsactiviteit Bouw.
4.5 Bediende: een werknemer verbonden 4.5 Employé : un travailleur engagé dans le
krachtens een arbeidsovereenkomst voor cadre d'un contrat de travail pour employés, tel
bedienden, zoals bepaald in de toepasselijke que déterminé dans la législation applicable.
wetgeving ter zake. Voor alle duidelijkheid wordt Dans un souci de clarté, il est précisé que les
gepreciseerd dat personen tewerkgesteld als personnes occupées en tant que travailleurs
uitzendkracht, via uitzendarbeid of intérimaires, par le biais du travail intérimaire ou
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-86221c310e2c0b28f74ef348 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
terbeschikkingstelling, alsook deze de la mise à disposition, ainsi que celles
tewerkgesteld krachtens een overeenkomst voor occupées en vertu d'un contrat de travail
studentenarbeid, leerovereenkomst of étudiant, d'un contrat d'apprentissage ou d'un
leerverbintenis, niet beschouwd worden als engagement d'apprentissage, ne sont pas
Bediende. considérées comme un Employé.
4.6 Bediende Ondernemingsactiviteit Bouw: 4.6 Employés Activité d'entreprise Construction :
de Bedienden, die vallen onder de bevoegdheid les Employés relevant de la compétence de la
van het Aanvullend Paritair Comité voor de Commission paritaire auxiliaire pour employés
Bedienden (PC 200) en die werkzaam zijn in de (CP 200) occupés dans l'Activité d'entreprise
Ondernemingsactiviteit Bouw en zich in een Construction et se trouvant dans une situation
vergelijkbare situatie bevinden als de arbeiders comparable à celle des ouvriers occupés dans
die werkzaam zijn in de Ondernemingsactiviteit l'Activité d'entreprise Construction avec lesquels
Bouw met wie zij voor doeleinden van het ils « reflètent » aux fins de la pension
aanvullend pensioen 'spiegelen' in de zin van complémentaire au sens de l'article 14 de la LPC,
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-e57483a16828f75e13908c17 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
artikel 14 WAP, en die vallen onder de CAO SAP relevant de la CCT PCS Employés Activité
Bedienden Ondernemingsactiviteit Bouw en die d'entreprise Construction et qui sont affectés à
overeenkomstig de regels van de CAO SAP cette sous-catégorie spécifique conformément
Bedienden Ondernemingsactiviteit Bouw worden aux règles de la CCT PCS Employés Activité
toegewezen aan deze specifieke subcategorie. d'entreprise Construction.
4.7 Begunstigde: de perso(o)n(en) die 4.7 Bénéficiaire : la (les) personne(s) qui,
overeenkomstig artikel 10.2 van het conformément à l'article 10.2 du Règlement de
Pensioenreglement aanspraak kan/kunnen pension, peut (peuvent) prétendre à un Capital-
maken op een Kapitaal-Overlijden in geval van décès en cas de décès d'un Affilié actif ou passif.
overlijden van een Actieve of Passieve
Aangeslotene.
4.8 Buffer: het positief verschil tussen het 4.8 Buffer : la différence positive entre, d'une
vermogen van het Afzonderlijk Vermogen part, les avoirs du Patrimoine distinct Pension
Pensioen Bedienden Ondernemingsactiviteit Employés Activité d'entreprise Construction du
Bouw in het Pensioenfonds enerzijds en Fonds de pension et, d'autre part, (i) les montants
anderzijds (i) de bedragen ingeschreven op de inscrits sur les Comptes individuels des Affiliés et
Individuele Rekeningen van de Aangeslotenen (ii) les Capitaux constitutifs des Bénéficiaires de
en (ii) de Vestigingskapitalen van de la rente.
Rentegenieters.
4.9 Date du paiement : les dates définies aux
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-3a546bffe5d66704b3b9faeb (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
artikel 10, worden aangesloten bij het SAP conformément à l'article 10, sont affiliés à la PCS
Bedienden Ondernemingsactiviteit Bouw. Employés Activité d'entreprise Construction.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-8149afe93b56b3e1586bb292 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§2 De hiervoor vermelde Bedienden §2 Les Employés Activité d'entreprise
Ondernemingsactiviteit Bouw blijven Construction susmentionnés restent affiliés à la
aangesloten aan het SAP Bedienden PCS Employés Activité d'entreprise Construction
Ondernemingsactiviteit Bouw tot aan hun jusqu'à leur sortie, leur départ à la pension ou leur
uittreding, pensionering of overlijden. Bedienden décès. Les Employés Activité d'entreprise
Ondernemingsactiviteit Bouw, die hun wettelijk Construction qui ont pris leur pension légale
(vervroegd) pensioen hebben opgenomen, maar (anticipée), mais qui continuent à être (ou sont à
verder of opnieuw tewerkgesteld worden met een nouveau) occupés en vertu d'un contrat de travail
arbeidsovereenkomst gesloten met een conclu avec un Employeur, tel que visé à
Werkgever, zoals bedoeld in artikel 4 § 1 in het l'article 4, § 1er dans le cadre du « travail autorisé
kader van 'toegelaten arbeid voor pour les pensionnés », ne restent pas ou ne
gepensioneerden', blijven of worden niet deviennent pas affiliés à la PCS Employés
aangesloten bij het SAP Bedienden Activité d'entreprise Construction, conformément
Ondernemingsactiviteit Bouw, overeenkomstig à l'article 13 de la LPC.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-0198ac9adb1eb5f3d5b4b274 (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
artikel 13 WAP.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-65e0358fb916c5177d95d412 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
§3 In afwijking van §1, worden de Bedienden §3 Par dérogation au § 1er, les Employés Activité
Ondernemingsactiviteit Bouw die: d'entreprise construction qui :
verbonden zijn via een - sont liés par un contrat de travail à un
arbeidsovereenkomst met een Employeur tel que visé à l'article 1er, qui,
Werkgever, zoals bedoeld in artikel 1, à la suite d'une exclusion initiale du champ
die na een initiële uitsluiting uit het d'application de la PCS Employés Activité
toepassingsgebied van het SAP d'entreprise Construction, ont choisi de
Bedienden Ondernemingsactiviteit Bouw participer à la PCS Employés Activité
heeft geopteerd voor deelname aan het d'entreprise Construction, conformément
SAP Bedienden Ondernemingsactiviteit à l'article 6, §2, de l'Annexe 2 de la
Bouw, overeenkomstig artikel 6 §2 van présente convention collective de travail ;
de Bijlage 2 bij deze collectieve
arbeidsovereenkomst;
die gebruik hebben gemaakt van hun - ont exercé leur droit de refus légal
wettelijk weigeringsrecht conformément à l'article 16, § 3, de la
overeenkomstig artikel 16 §3WAP, zoals LPC, comme prévu à l'article 6, § 2, de
voorzien in artikel 6 §2 van de Bijlage 2 l'Annexe 2 de la présente convention
bij deze collectieve arbeids­ collective;
overeenkomst;
niet aangesloten bij het SAP Bedienden ne sont pas affiliés à la PCS Employés Activité
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-9221864127ca7a4f748319b0 (cited by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Ondernemingsactiviteit Bouw en dit tot zolang dit d'entreprise Construction, tant que ce droit de
weigeringsrecht verder uitwerking heeft. refus s'applique.
```

### pc200-cao-2026-10-08-construction-white-collar-pension p-09b7f5ad96af42a767fdc97e (context by lk-25e0b00a-01a3-4001-b60d-e2f51e5399d4)

```text
Artikel 5 — Aanduiding van de Inrichter Article 5 — Désignation de l'Organisateur
```

### royal-decree-2007-12-27-gazette p-4c965ae89185548123f35deb (context by lk-d47495fe-b508-4f65-9416-4c7abe7e7631)

```text
Art. 28. L’Office national de Sécurité sociale peut accorder dispense Art. 28. De Rijksdienst voor Sociale Zekerheid kan gehele vrijstel-
totale de la majoration, qui vient s’ajouter à la retenue encore à verser, ling verlenen van de bijslag die komt bovenop de alsnog te betalen
prévue par l’article 30bis, § 5, de la loi du 27 juin 1969 précitée, lorsque inhouding, bepaald in artikel 30bis, § 5, van vermelde wet van
l’entrepreneur ou les sous-traitants ne sont pas débiteurs de cotisations 27 juni 1969, wanneer de aannemer en de onderaannemers geen
de sécurité sociale. schuldenaar zijn van bijdragen voor sociale zekerheid.
Dispense de 50 p.c. de ladite majoration peut être accordée lorsque le Vrijstelling van 50 pct. van deze opslag kan worden verleend
non-paiement est la conséquence de circonstances exceptionnelles. wanneer de niet-betaling het gevolg is van uitzonderlijke omstandig-
heden.
```

### royal-decree-2007-12-27-gazette p-7092b0b16fc1422e3b900667 (cited by lk-d47495fe-b508-4f65-9416-4c7abe7e7631)

```text
Art. 29. L’Office national de Sécurité sociale peut exonérer l’entre- Art. 29. De Rijksdienst voor Sociale Zekerheid kan de aannemer of
preneur ou celui qui y est assimilé et les sous-traitants du paiement des diegene die met hem wordt gelijkgesteld en de onderaannemers
sommes appliquées en vertu de l’article 30bis, § 8, de la loi du vrijstellen van betaling van de sommen die krachtens artikel 30bis, § 8,
27 juin 1969 précitée à l’article 1er, lorsqu’ils établissent qu’ils ont été van de in artikel 1 vermelde wet van 27 juni 1969, worden toegepast,
dans l’impossibilité de remplir leurs obligations dans les délais en wanneer zij aantonen dat zij in de onmogelijkheid verkeerden hun
raison d’un cas de force majeure dûment justifié. verplichtingen binnen een redelijke termijn na te komen ingevolge een
geval van verantwoorde overmacht.
L’exonération peut également être accordée lorsqu’il s’agit d’une De vrijstelling kan ook worden toegekend wanneer het gaat om een
première infraction à cette disposition dans le chef du contrevenant et eerste overtreding op die bepalingen ten name van de overtreders en
pour autant qu’en rapport avec les travaux non renseignés conformé- voor zover geen enkele inbreuk op de wetgeving inzake sociale
ment au prescrit de l’article 30bis, § 7, de la loi précitée, aucune zekerheid of inzake werkloosheid of op de sociale wetgeving werd
infraction à la législation de la sécurité sociale ou du chômage ou à la vastgesteld die verband houdt met de werken die niet overeenkomstig
législation sociale n’a été constatée. artikel 30bis, § 7, van de genoemde wet werden gemeld.
La somme appliquée en vertu de l’article 30bis, § 8, de ladite loi, peut De krachtens artikel 30bis, § 8, van die wet toegepaste som kan tot
être diminuée de 50 p.c. lorsque le non-respect de l’obligation de 50 pct. worden verminderd wanneer de niet-naleving van de verplich-
l’entrepreneur ou celui qui y est assimilé et du sous-traitant qui a fait ting van de aannemer of diegene die met hem wordt gelijkgesteld en de
appel à un autre sous-traitant peut être considéré comme exceptionnel onderaannemer die een beroep heeft gedaan op een andere onderaan-
et qu’ils se sont conformés aux obligations prescrites par la loi du nemer als uitzonderlijk kan worden beschouwd en voor zover ze de
27 juin 1969 et ses arrêtés d’exécution, ainsi qu’aux obligations verplichtingen naleven die zijn voorgeschreven door de wet van
prescrites par l’arrêté royal du 5 novembre 2002 instaurant une 27 juni 1969 en de desbetreffende uitvoeringsbesluiten, alsook de
```

### royal-decree-2007-12-27-gazette p-022b0220d004bc4ce915502a (context by lk-d47495fe-b508-4f65-9416-4c7abe7e7631)

```text
déclaration immédiate de l’emploi, en application de l’article 38 de la verplichtingen voorgeschreven door het koninklijk besluit van 5 novem-
loi du 26 juillet 1996 portant modernisation de la sécurité sociale et ber 2002 tot invoering van een onmiddellijke aangifte van tewerkstel-
assurant la viabilité des régimes légaux des pensions. ling, met toepassing van artikel 38 van de wet van 26 juli 1996 tot
modernisering van de sociale zekerheid en tot vrijwaring van de
leefbaarheid van de wettelijke pensioenstelsels.
CHAPITRE V. — Communication de travaux HOOFDSTUK V. — Melding van werken
à l’Office national de Sécurité sociale aan de Rijksdienst voor Sociale Zekerheid
```

### royal-decree-2007-12-27 p-a6ed944058d8be9e80fc7d9b (context by lk-d47495fe-b508-4f65-9416-4c7abe7e7631)

```text
Art. 42. Het koninklijk besluit van 26 december 1998 tot uitvoering van de artikelen 400, 401, 403, 404 en 406
van het Wetboek van de inkomstenbelastingen 1992 en van artikel 30bis van de wet van 27 juni 1969 tot
herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders,
wordt opgeheven.
HOOFDSTUK IX. - Inwerkingtreding.
```

### royal-decree-2007-12-27 p-0daa2fb36853f22c49081309 (cited by lk-d47495fe-b508-4f65-9416-4c7abe7e7631)

```text
Art. 43. Dit besluit treedt in werking op 1 januari 2008 met uitsluiting van de artikelen 2, § 5, 3, laatste lid, en 9, §
1, laatste lid, die slechts van toepassing zijn op de aanvragen die worden ingediend vanaf de datum van
oprichting van de centrale registratiecommissie als bedoeld in het genoemde artikel 9, § 1, laatste lid.
```

### royal-decree-2007-12-27 p-9c6eb27dab8ed6bcdf683428 (context by lk-d47495fe-b508-4f65-9416-4c7abe7e7631)

```text
Art. 44. Onze Minister die bevoegd is voor Financiën, Onze Minister die bevoegd is voor de Kruispuntbank van
Ondernemingen, Onze Minister die bevoegd is voor Sociale Zaken, Onze Minister die bevoegd is voor de
Ondernemingsloketten en Onze Minister die bevoegd is voor Werk zijn, ieder wat hem betreft, belast met de
uitvoering van dit besluit.
Pagina 9 van 9 Copyright Belgisch S taatsblad 18-02-2026
```

### royal-decree-2024-07-17 p-2810d4244fa75833f90fb5bd (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Artikel 1. Artikel 42, derde lid, van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen wordt aangevuld met een bepaling, luidende:
"- in geval van de toepassing van de inhoudingsplicht conform artikel 15/1 van het koninklijk besluit nr. 38: de dag waarop het bedrag bedoeld in artikel 15/1, § 6, van het koninklijk besluit nr. 38 op het krediet van de bankrekening van het Rijksinstituut werd gebracht.".
```

### royal-decree-2024-07-17 p-b9d6773462014da9695788aa (cited by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Art. 2. Hoofdstuk IIbis van hetzelfde besluit, opgeheven bij besluit van 15 december 2019, wordt hersteld als volgt:
"HOOFDSTUK IIbis. Bepalingen omtrent de inhoudingsplicht en de gegevensverwerking in de strijd tegen sociale fraude.
Afdeling 1. - Inleidende bepaling
Art. 53bis/1. Voor de toepassing van dit hoofdstuk wordt verstaan onder:
1° "de aannemer": de aannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
2° "de onderaannemer": de onderaannemer bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38;
3° "sociale schulden": de sociale schulden bedoeld in artikel 15/1, § 1, van het koninklijk besluit nr. 38.
Afdeling 2. - Inhoudingsplicht
Onderafdeling 1. - Modaliteiten van de overschrijving
Art. 53bis/2. De betaling van het bedrag dat conform artikel 15/1, § 6, van het koninklijk besluit nr. 38 wordt ingehouden, gebeurt op hetzelfde tijdstip als de betaling aan de aannemer of onderaannemer en uitsluitend door overschrijving op de bankrekening van het Rijksinstituut.
Gelijktijdig met de in het eerste lid bedoelde overschrijving, bezorgt degene, die de inhouding moet doorvoeren, aan het Rijksinstituut alle inlichtingen nodig voor de aanrekening van die storting, te weten:
- het ondernemingsnummer van de in het vorige lid bedoelde aannemer of onderaannemer;
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking heeft en
- een afschrift van de factuur waarop de inhouding betrekking heeft.
Het Rijksinstituut kan desgevallend bijkomende inlichtingen of de voorlegging van documenten vragen waaruit moet blijken dat het bepaalde in artikel 15/1, § 6, van het koninklijk besluit nr. 38 correct werd toegepast.
Onderafdeling 2. - Toewijzing aan en verdeling onder de sociale verzekeringsfondsen van het overgeschreven bedrag
Art. 53bis/3. § 1. Indien het overgeschreven bedrag gelijk is aan of meer bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving naar dat sociaal verzekeringsfonds, ten belope van het bedrag van de sociale schulden.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds ten belope van het bedrag van de sociale schulden bij dat sociaal verzekeringsfonds.
§ 2. Indien het overgeschreven bedrag minder bedraagt dan het bedrag van de sociale schulden verschuldigd door de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, gebeurt de overschrijving als volgt:
```

### royal-decree-2024-07-17 p-443122627e71cf3172e5c7c5 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
- Indien de aannemer of onderaannemer slechts sociale schulden heeft bij één sociaal verzekeringsfonds gebeurt de overschrijving van het ontvangen bedrag naar dat sociaal verzekeringsfonds.
- Indien de aannemer of onderaannemer sociale schulden heeft bij meerdere sociale verzekeringsfondsen, gebeurt de overschrijving naar elk betrokken sociaal verzekeringsfonds naar evenredigheid van het bedrag van zijn vordering.
§ 3. De overschrijving bedoeld in de vorige paragrafen gebeurt door het Rijksinstituut binnen de 10 werkdagen na ontvangst van de bedragen en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid. Deze termijn wordt met tien werkdagen verlengd indien het Rijksinstituut bijkomende inlichtingen of de voorlegging van documenten opvraagt overeenkomstig artikel 53bis/2, derde lid.
Onderafdeling 3. - Teruggave van het overgeschreven bedrag
Art. 53bis/4. § 1. Indien het overgeschreven bedrag niet of niet volledig wordt aangewend voor de aanzuivering van de sociale schulden, geeft het Rijksinstituut de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd, daarvan kennis binnen een termijn van twee maanden te rekenen vanaf de ontvangst van het overgeschreven bedrag en van de inlichtingen bedoeld in artikel 53bis/2, tweede lid.
Deze kennisgeving vermeldt de mogelijkheid en de modaliteiten voor de aannemer of onderaannemer in wiens hoofde de inhouding werd doorgevoerd om een aanvraag tot teruggave van het overschot van de overgeschreven bedragen in te dienen.
De aanvraag tot teruggave geschiedt door middel van een formulier waarvan het model wordt vastgesteld door het Rijksinstituut.
Het formulier vermeldt:
- de naam, het adres, het ondernemingsnummer en rekeningnummer van degene in wiens hoofde de inhouding werd doorgevoerd en
- de datum, het nummer en het bedrag, exclusief belasting over de toegevoegde waarde, van de factuur waarop de inhouding betrekking had.
§ 2. Het in de eerste paragraaf bedoelde bedrag wordt zo snel mogelijk en uiterlijk binnen een termijn van twee maanden te rekenen vanaf de regelmatig ingediende aanvraag tot teruggave, door het Rijksinstituut aan de aanvrager overgemaakt op het door hem meegedeelde rekeningnummer.
Deze termijn kan evenwel niet aanvangen wanneer er een gerechtelijk onderzoek, een strafprocedure of een inspectieonderzoek lopende is.
Afdeling 3. - Gegevensverwerking
Art. 53bis/5. Voor de toepassing van de artikelen 15/1, 17bis, § § 1ter, 1quater en 1quinquies, 23bis/1, 23bis/2 en 23bis/3, van het koninklijk besluit nr. 38 neemt het Rijksinstituut de rol op van verwerkingsverantwoordelijke bedoeld in artikel 4, 7), van de Verordening (EU) 2016/679 van het Europees parlement en de raad van 27 april 2016 betreffende de bescherming van natuurlijke personen in verband met de verwerking van persoonsgegevens en betreffende het vrije verkeer van die gegevens en tot intrekking van Richtlijn 95/46/EG (algemene verordening gegevensbescherming) van de gegevens waarover zij beschikken of die haar worden meegedeeld krachtens artikel 5, § 1, van dezelfde verordening.".
```

### rsz-withholding-contractors-clients-notice p-3607327f989652af0f0cda81 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
volgnummer voor het contract) de onderaannemers via de webapplicatie kunnen toevoegen.
Een handleiding voor het aanmaken, invullen, of raadplegen van de ‘Aangifte van Werken’ is
beschikbaar op de portaalsite van de Sociale Zekerheid.
b. Sancties bij het niet of laattijdig aangeven van werken
De aannemer die de verplichting om werken te melden niet naleeft, is aan de RSZ een som verschuldigd
die gelijk is aan 5% van het totale bedrag van de werken, exclusief btw, die niet gemeld werden.
De onderaannemer die nalaat om aan de aannemer schriftelijk te signaleren dat hij een beroep doet
op één of meerdere onderaannemers is zelf aan de RSZ een som verschuldigd die gelijk is aan 5% van
het totale bedrag van de werken, exclusief btw, die hij toevertrouwd heeft aan de eigen
onderaannemer(s).
Indien de som die van de aannemer gevorderd wordt, veroorzaakt werd door een fout van een
onderaannemer, wordt deze som verminderd met het bedrag dat door de betrokken onderaannemer
voor deze fout daadwerkelijk betaald werd aan de RSZ.
4Indien het om werken gaat die oorspronkelijk aan de voorwaarden voor de vrijstelling van melding beantwoordden maar in de loop van de uitvoering van
de werken één van de voorwaarden voor de uitzondering aangeduid in punt II) niet meer wordt nageleefd, moet de aannemer de RSZ onmiddellijk van het
bestaan van deze werken op de hoogte brengen. De elektronische aangifte biedt de mogelijkheid om aan te duiden dat bij de aanvang der werken de
beide voorwaarden om van de aangifte der werken te worden vrijgesteld, vervuld waren. Deze procedure zal het mogelijk maken om de aangifte van
werken niet te beschouwen als zijnde te laat gebeurd.
3
III. Verplichting tot inhouding op factuur
```

### rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560 (cited by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
1. Begrippen
a. Verplichting tot inhouding op factuur
Opdrachtgevers, aannemers en onderaannemers die de geviseerde activiteiten (laten) uitvoeren,
moeten nagaan of hun aannemers of onderaannemers sociale schulden hebben (bij RSZ, PDOK/FBZB,
of RSVZ) of fiscale schulden (bij FOD Financiën). Als dat het geval is, moeten zij een bepaald
percentage van het bedrag van hun facturen inhouden en storten, respectievelijk, op de daarvoor
bedoelde rekening ‘Retenue Sociale Inhoudingen’ (in geval van sociale schulden) of op de daarvoor
bedoelde rekening van de FOD Financiën (in geval van fiscale schulden).
b. Sociale schulden
Er is sprake van ‘sociale schulden’:
➢ Ten aanzien van de Rijksdienst voor Sociale Zekerheid (RSZ)
• De onderneming heeft niet alle vereiste DmfA-aangiften ingediend, tot en met die voor het
voorlaatste afgelopen kwartaal (30bis en 30ter);
en/of
• De onderneming is de RSZ een bedrag van meer dan 2.500 euro schuldig in de vorm van
bijdragen, opslagen, forfaitaire vergoedingen, verwijlintresten of gerechtskosten (30bis en 30ter);
en/of
• De werkgever die onder de bevoegdheid van het Paritair Comité van het Bouwbedrijf (PC 124)
valt en die in het overeenkomstig kwartaal van het voorgaande kalenderjaar geen bijdragen
verschuldigd was, heeft de voorschotten, voorzien in artikel 34bis, §1 en 2 van het koninklijk besluit
```

### rsz-withholding-contractors-clients-notice p-85f1c8ef13552b5c7be1d1cf (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
van 28 november 1969, niet correct betaald5 (30bis – bouw);
en/of
• De onderneming (al dan niet geïdentificeerd bij de RSZ als werkgever) is hoofdelijk aansprakelijk
gesteld in toepassing van §3 en 4 van artikel 30bis of §2 en 4 van artikel 30ter en heeft de
gevorderde bedragen niet betaald binnen de 30 dagen na het verzenden van een aangetekende
ingebrekestelling (30bis en 30ter).
➢ Ten aanzien van de Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels
(PDOK)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité van het bouwbedrijf (PC
124)
• voor dewelke niet alle gegevens met betrekking tot de brutovergoedingen van de werknemers tot
en met het voorlaatste vervallen kwartaal in het bezit zijn van het PDOK;
en/of
• die meer dan € 70,00 aan bijdragen verschuldigd is in het stelsel van weerverlet- en
getrouwheidszegels.
• Een buitenlandse onderneming die niet geïdentificeerd is als actieve werkgever in België, maar die
een buitenlands identificatienummer heeft en die onder het toepassingsgebied van PC 124 valt
wat betreft de betaling van een bijdrage voor weerverlet – en de getrouwheidszegels.
➢ Ten aanzien van het Fonds voor Bestaanszekerheid van de Bewaking (FBZB)
• De onderneming, vallend onder de bevoegdheid van het Paritair Comité voor de bewakings- en/of
```

### rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Fiscaal luik FOD Financiën 15% Het bedrag van de
inhouding op een factuur
RSZ en/of Fonds
35% (excl. btw) is beperkt tot
Sociaal luik (PDOK/FBZB)
maximaal 50% voor beide
RSVZ 15% luiken.
U kunt deze gegevens ook op een grotere schaal, voor een lijst van ondernemingen, raadplegen via
de webservice BillRetainment.
De controle van de sociale en fiscale situatie van een onderneming voor geviseerde activiteiten moet
worden uitgevoerd op het moment van de ondertekening van het contract en bij elke betaling van
een factuur.
b. Mogelijke resultaten bij het raadplegen van sociale en fiscale schulden
• Groen scherm/noObligation: de situatie is in orde, dus er moet geen inhouding op de factuur
worden toegepast;
• Rood scherm/Obligation: de situatie is niet in orde, dus de inhouding op de factuur moet worden
toegepast volgens het weergegeven percentage;
• Grijs scherm/NotInDomain: de informatie wordt opgevraagd voor een onderneming die niet onder
het toepassingsgebied valt, er moet dus geen inhouding op de factuur worden toegepast;
• Technische foutmelding: er is een probleem opgetreden bij het analyseren van de gegevens,
```

### rsz-withholding-contractors-clients-notice p-3b47ea8befe15ace3cfdb5c0 (cited by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
probeer het later opnieuw.
6 De administratieve boetes voor laattijdige en valse aansluiting en de eventueel gemaakte kosten zullen in een latere fase worden behandeld.
5
c. Voorbereiding van de inhouding en betaling
Voor het sociale luik:
Wanneer u de webapplicatie CheckInhoudingsplicht of de webservice BillRetainment consulteert ter
verificatie van de verplichting tot inhouding op factuur, kan u de betaling van de inhouding voor sociale
schulden voorbereiden. Nadat u alle stappen heeft doorlopen, krijgt u een gestructureerde
mededeling. Vermeld deze gestructureerde mededeling bij de betaling van de inhouding, zodat de
betaling automatisch verwerkt kan worden en de situatie van de betrokken onderneming sneller
bijgewerkt kan worden.
De inhouding op factuur voor het sociale luik moet onmiddellijk, op hetzelfde moment als de betaling
van de factuur, gestort worden op de daarvoor bedoelde rekening ‘Inhoudingen’: BE76 6790 0001 9295;
BIC: GEBABEBB. De onderneming waarop de inhouding op factuur van toepassing is, ontvangt via e-
Box Enterprise of per post een melding van uw inhouding op factuur.
Voor het fiscale luik:
Wanneer de inhoudingsplicht op factuur voor fiscale schulden wordt weergegeven, moet een
inhouding van 15% worden toegepast op de factuur van de onderneming (excl. btw) en rechtstreeks
worden overgemaakt aan de FOD Financiën, Algemene Administratie van de Inning en Invordering,
Inningscentrum (IBAN : BE63 6792 0036 4008 - BIC : GEBABEBB).
```

### rsz-withholding-contractors-clients-notice p-1d100a31c61619d1b7775d90 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Meer informatie over de procedure inzake het toepassen van de inhoudingsplicht in het geval van
fiscale schulden kan u terugvinden op de website van de FOD Financiën. Gebruik de mededeling
vermeld in het attest dat door de FOD Financiën wordt afgeleverd.
d. Geldigheidsduur en bijwerking van het statuut
De gepubliceerde statuten voor sociale en fiscale schulden worden maandelijks bijgewerkt op elke
vrijdag die volgt op de laatste donderdag van de maand.
Het statuut dat aangeeft dat de inhouding niet verplicht is (groen/noObligation) en het statuut dat
aangeeft dat de onderneming niet onder het toepassingsgebied valt (grijs/NotInDomain) worden
steeds vergezeld van een geldigheidsdatum die verstrijkt bij de volgende maandelijkse bijwerking.
Het statuut dat aangeeft dat de inhouding wel verplicht is (rood/Obligation), is steeds geldig op het
moment van de consultatie. Ondernemingen die sociale of fiscale schulden hebben, kunnen deze
namelijk op gelijk welk ogenblik vereffenen of een uitstel van betaling verkrijgen dat nauwkeurig
nageleefd wordt.
e. Attest voor het beperken van de inhouding op factuur
Voor het sociale luik:
De artikelen 30bis en 30ter § 4 lid 6 en 7 bepalen dat wanneer er een inhoudingsplicht is op de factuur
en het bedrag van deze factuur hoger ligt dan of gelijk is aan € 7.143,00, de betrokken aannemer of
onderaannemer van de RSZ een attest kan verkrijgen waarin verduidelijkt wordt wat het bedrag van
de sociale schulden is zodat desgevallend de inhouding beperkt wordt tot het bedrag van de sociale
schulden die bestaan op het ogenblik van de betaling van de factuur.
```

### rsz-withholding-billretainment-webservice-page p-fd0292d3d485ef0ff2ee2896 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Stappen voorafgaand aan de integratie van de REST-webservice
Zoals bij elke REST-API (Representational State Transfer API), moet u vóór de integratie van de REST-webservice in uw IT-systeem een aantal stappen doorlopen:
Registreer uw onderneming op dit portaal en stel een Hoofdtoegangsbeheerder aan.
Configureer het REST-kanaal in Chaman.
Vraag een toegangstoken aan.
Gebruik het toegangstoken voor de oproepen.
Raadpleeg de REST Documentation-website (in het Engels) Nieuw venster voor technische informatie over deze stappen.
```

### rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5 (cited by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Functies van de REST-webservice
Met de REST-webservice BillRetainment kunt u voor een lijst van bedrijven de beslissingen controleren om de inhoudingsplicht voor socialezekerheidsschulden toe te passen.
U doet uw opzoekingen op basis van:
een ondernemingsnummer,
een intracommunautair btw-nummer of
een andere officiële buitenlandse identificatie.
De webservice biedt u:
retainmentObligations/search: het raadplegen van beslissingen inzake de verplichting tot inhouding op factuur voor sociale en fiscale schulden voor een lijst van ondernemingen die vallen onder het toepassingsgebied van de artikelen 30bis en 30ter van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders, artikel 15/1 van het koninklijk besluit nr. 38 van 27 juli 1967 houdende inrichting van het sociaal statuut der zelfstandigen, en de artikelen 53 t.e.m. 59 van het WMGI met inbegrip van de koninklijke besluiten ter uitvoering van deze bepalingen, en
paymentPreparations: het voorbereiden van de betaling van het bedrag van de inhouding op factuur voor sociale schulden. Gebruik bij de betaling van de sociale inhouding op de rekening ‘Retenue Sociale Inhoudingen’ (IBAN: BE76 6790 0001 9295; BIC: GEBABEBB) de gestructureerde mededeling die automatisch gegenereerd wordt.
```

### rsz-withholding-billretainment-webservice-page p-039bf7209f2c87cc5e06d2a7 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Versies van de REST-webservice voor Inhoudingsplicht
Versie 2.1
Documentatie OpenAPI Nieuw venster
Testscenario’s Testscenario’s .pdf - Nieuw venster
```

### royal-decree-2024-07-17 p-766c0766bd9dd4bf0b59f471 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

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
Dossiernummer : 2024071709
Naar boven
Naar boven
```

### royal-decree-2024-07-17 p-2dd29c1cbcebe8f1d9358d0a (cited by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Titel
2024203814
17 JULI 2024. - Koninklijk besluit tot wijziging van het koninklijk besluit van 19 december 1967 houdende algemeen reglement in uitvoering van het koninklijk besluit nr. 38 van 27 juli 1967, houdende inrichting van het sociaal statuut der zelfstandigen
Bron: Sociale Zekerheid
Publicatie: 26 juli 2024
Nummer: 2024203814
bladzijde: 88719
Dossiernummer: 2024-07-17/09
Inwerkingtreding : 1 juli 2024
Deze tekst wijzigt de volgende tekst:
1967121910
```

### royal-decree-2024-07-17 p-add1de60db2972367b73b541 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Inhoudstafel
```

### royal-decree-2024-07-17 p-f0991cc899676379ce52ffa8 (cited by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Art. 3. Dit besluit treedt in werking op dezelfde dag als Hoofdstuk 1 van Titel 5 van de programmawet van 22 december 2023.
```

### royal-decree-2024-07-17 p-125f455513a26d5cf6a4e462 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Art. 4. De minister bevoegd voor Zelfstandigen en de minister bevoegd voor Sociale Zaken zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### programme-act-2023-12-22 p-9456777709dcfcc56f039770 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Art. 76. In artikel III.29, § 1, van hetzelfde wetboek worden de bepalingen 8° /1 en 8° /2 ingevoegd, luidende:
"8° /1 de naam en voornaam van de werkende vennoten;
8° /2 de naam en voornaam van de helpers;".
Afdeling 3. - Inwerkingtreding en overgangsbepalingen
```

### programme-act-2023-12-22 p-c9a192b1149e2e4c883e550f (cited by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Art. 77. Dit hoofdstuk treedt in werking op een door de Koning te bepalen datum vastgesteld na overleg in de Ministerraad, en uiterlijk op 1 juli 2024.
```

### programme-act-2023-12-22 p-5294aead765ac16d3fcd1313 (context by lk-0a6a177c-f1c1-483c-a511-6c40fd52a9ca)

```text
Art. 78. § 1. De vennootschap waarin een persoon een activiteit aanvat als werkend vennoot tijdens het semester van inwerkingtreding van artikel 23bis/1, is gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de werkende vennoten die hun activiteit reeds uitoefenden in een vennootschap op het ogenblik van de inwerkingtreding van artikel 23bis/1, is deze vennootschap gehouden om de inlichtingen met betrekking tot de werkende vennoten door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
§ 2. De zelfstandige die bijgestaan wordt door een helper die een activiteit als helper aanvat tijdens het semester van inwerkingtreding van artikel 23bis/2, is ertoe gehouden om de inlichtingen bedoeld in voornoemd artikel betreffende deze persoon, door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
Voor de helpers die hun activiteit reeds uitoefenden op het ogenblik van de inwerkingtreding van artikel 23bis/2, is de zelfstandige ertoe gehouden om de inlichtingen met betrekking tot de helpers door te sturen vóór het einde van het semester van de inwerkingtreding van voornoemd artikel.
HOOFDSTUK 2. - Mentaal welzijn op het werk voor zelfstandigen
Afdeling 1. - Wijziging van het koninklijk besluit nr. 38 houdende inrichting van het sociaal statuut der zelfstandigen
```

