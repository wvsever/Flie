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
  "seconds": 10.6,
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

## lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac

- inputSha256: `da46a4a8921b0fbd30ef7ec298b60f2c6e27528e25f566e35227b48cd6b305aa`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-70c79e3e4807ca3e0aedd08a (context), work-rules-act-1965/p-6351960701595729fabbfa77 (cited), work-rules-act-1965/p-a063ae74e768efe03f789929 (context), labour-act-2026-05-18/p-d7136951964ac595320683ee (context), labour-act-2026-05-18/p-1b288f306174d95be2235327 (cited), labour-act-2026-05-18/p-01bfd71e158239e41c9a7a2a (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (context), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-0397a79e945492870dc25f2a (context), work-rules-act-1965/p-10d5d216c57db84506d3ed7b (cited), work-rules-act-1965/p-b02893c9d9d5bcbbfb842842 (cited), work-rules-act-1965/p-68d67576153180eaabb523d6 (context), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (cited), work-rules-act-1965/p-6570aad551552c3a6f6946f0 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-3187d811727ce7eb439c21fa (context), labour-act-1971/p-66070b577cdd04f21eae9bf8 (cited), labour-act-1971/p-c3741880a08baa1469c4a2ee (context), labour-act-1971/p-a588de5e5dd15054a87adbce (context), labour-act-1971/p-a6d7aa774c8c5d647972f888 (cited), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (context), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (cited), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-6c388900dec589d2c7826aa3 (context), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (cited), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-01ba7b6a12d3087cc7c7d0ba (context), pc124-cao-2005-12-22-working-time/p-c53ebad1717a1858902885b9 (cited), pc124-cao-2005-12-22-working-time/p-b911134c2289928506339b79 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-8e000a28c493bd99444e71f2 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (cited), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (cited), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (cited), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (context), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-849202d769a2bd0bd21c1405 (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), diverse-provisions-act-2006-12-27-i/p-672dc2c672910a1c08ea2a29 (context), diverse-provisions-act-2006-12-27-i/p-788a66f170b4c1bff6b79ec1 (cited), diverse-provisions-act-2006-12-27-i/p-dca3684febf459b6d397ca07 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac","kind":"deadline","title":"Work Rules Act art. 11: with a works council, drafts of work rules are posted and discussed 15 to 30 days later; agreed rules take effect 15 days after agreement unless another date is set (derogating routes listed as exceptions)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Ingeval er een ondernemingsraad bestaat, stelt deze het reglement op en brengt de wijzigingen in een bestaand reglement aan."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Deze ontwerpen worden door de werkgever aan elk lid van de ondernemingsraad medegedeeld."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Zij worden bovendien tegelijk ter kennis van de werknemers gebracht door aanplakking op een zichtbare en toegankelijke plaats binnen de onderneming."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"ten vroegste vijftien dagen en uiterlijk dertig dagen na de dag van de aanplakking wordt bijeengeroepen."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"wordt het desbetreffende geschil uiterlijk vijftien dagen na de dag van de vergadering van de ondernemingsraad"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Indien het daarin niet slaagt, wordt het geschil door het paritair comit"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"treedt vijftien dagen na de datum van het akkoord of van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld."},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"(1)<W 2026-05-18/10, art. 3, 032; Inwerkingtreding : 01-06-2026>"},{"id":"e10","sourceId":"labour-act-2026-05-18","passageId":"p-1b288f306174d95be2235327","quote":"In dezelfde wet wordt artikel 11, negende lid, aangevuld met de volgende zinnen:"},{"id":"e11","sourceId":"labour-act-2026-05-18","passageId":"p-1b288f306174d95be2235327","quote":"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Zijn beslissing is enkel geldig wanneer zij ten minste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen."},{"id":"e14","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van"},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-6351960701595729fabbfa77","quote":"Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd"},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:"},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"In afwijking van de artikelen 11 en 12, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990"},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Dienst van de collectieve arbeidsbetrekkingen"},{"id":"e19","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"In afwijking van de artikelen 11 en 12 worden de bepalingen van een collectieve arbeidsovereenkomst waarbij een regeling van flexibele uurroosters wordt ingevoerd in de zin van artikel 20bis van de arbeidswet van 16 maart 1971, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e20","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"voor zover deze collectieve arbeidsovereenkomst alle bij artikel 6, 1"},{"id":"e21","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"mag, in afwijking van de artikelen 11 en 12, de werkgever het arbeidsreglement aanpassen"},{"id":"e22","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12 van deze wet"},{"id":"e23","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"die de referteperiodes verlengen bedoeld bij de artikelen 26bis van de arbeidswet van 16 maart 1971 en 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e24","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie"},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst"},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids"},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving."},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving."},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst"},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e41","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26"},{"id":"e42","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e43","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde"},{"id":"e44","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8f4ee4c3eddcd42a66f77c33","quote":"arbeidsweek is een alternatief voor de regeling die"},{"id":"e45","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"gebruiken het ad hoc-toetredingsformulier met het"},{"id":"e46","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel-"},{"id":"e47","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"formulier een document dat de verschillende uur-"},{"id":"e48","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b329a3d546e3e5d554a6434c","quote":"over de aanvragen tôt goedkeuring van de toetre-"},{"id":"e49","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"geen beslissing wordt genomen, wordt de toetre-"},{"id":"e50","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"dingsovereenkomst of -akte als goedgekeurd be-"},{"id":"e51","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"Artikel 47 § 1. De werkgever voegt de uurroosters"},{"id":"e52","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"bij zijn arbeidsreglement. Die toevoeging brengt,"},{"id":"e53","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"tijdens de toepassingsduur, van rechtswege de"},{"id":"e54","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"wijziging van het arbeidsreglement mee."},{"id":"e55","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"aanplakking in de gebouwen van de onderneming"},{"id":"e56","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"of op de bouwplaatsen, ingelicht over het"},{"id":"e57","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"Artikel 7. § 1. Onder voorbehoud van de bijzonde-"},{"id":"e58","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"eenkomstig de wet van 8 april 1965 tôt instelling"},{"id":"e59","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e60","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij"},{"id":"e61","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling."},{"id":"e62","sourceId":"diverse-provisions-act-2006-12-27-i","passageId":"p-788a66f170b4c1bff6b79ec1","quote":"In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten in uitvoering van en conform met de bepalingen van dit hoofdstuk, die het arbeidsreglement wijzigen, in dit reglement ingeschreven zodra deze collectieve arbeidsovereenkomst werd neergelegd"},{"id":"e63","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e64","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e65","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e66","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e67","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e68","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e69","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e70","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"The works council, where one exists, and the employer.","evidenceIds":["e1","e2"]},"action":{"text":"The works council draws up and amends the work rules; the employer communicates every draft to each council member and at the same time posts it in a visible, accessible place in the undertaking.","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"Disagreements go to the official designated by the King (within 15 days after the meeting), then to the competent joint committee, which decides by a 75 % majority of each side; from 1 June 2026 (Act of 18 May 2026, art. 3, in force under its art. 27) a lighter majority applies to drafts extending the working-time framework or introducing a schedule outside it. Under the lighter rule the votes of all present representatives of one representative employers' organisation and of one representative workers' organisation suffice; it also covers a draft that introduces a schedule where the existing work rules set no framework.","evidenceIds":["e5","e6","e8","e9","e10","e11","e12","e13","e14","e15"]}],"exceptions":[{"text":"Art. 14: the rules of arts. 11 to 13 are not binding (1°) for a temporary change of the work-rules provisions on the start and end of the ordinary working day and the rest periods following a derogation from the general working-time regime, for which the employer instead posts in the premises, at least 24 hours ahead, a dated and signed notice stating the date the change takes effect, and (2°) for changes to the factual entries listed there (see lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb).","evidenceIds":["e16","e60","e61"]},{"text":"Art. 12bis: in derogation from arts. 11 and 12, the provisions of a collective agreement introducing a work regime under NAR collective agreement no. 46 of 23 March 1990 (night work) that amend the work rules are inserted in the work rules from the deposit of that agreement at the registry.","evidenceIds":["e17","e18"]},{"text":"Art. 12ter § 1: in derogation from arts. 11 and 12, the provisions of a collective agreement introducing flexible schedules within the meaning of Labour Act art. 20bis are inserted from its deposit, provided it contains all entries required by art. 6, 1°, fourth paragraph; § 3: if a joint-body agreement does not meet that condition but clearly sets the working time, its calculation and the difference between alternative and normal schedules, the employer may adapt the work rules in derogation from arts. 11 and 12, at the earliest from its deposit; § 4: otherwise a joint-body agreement may lay down its own amendment procedure derogating from arts. 11 and 12.","evidenceIds":["e19","e20","e21","e22"]},{"text":"Art. 12ter/1: in derogation from arts. 11 and 12, the provisions of a collective agreement extending the reference periods of Labour Act art. 26bis and art. 11bis of the Act of 3 July 1978 are inserted in the work rules from its deposit, in so far as needed to comply with art. 6.","evidenceIds":["e23"]},{"text":"Art. 6/1 § 3: in derogation from arts. 11 and 12, the provisions of a company-level collective agreement under Labour Act art. 20ter (flexitime) that amend the work rules are inserted from its deposit, provided it contains all entries of art. 6/1 § 1 (see lk-88434593-6337-457f-91b4-3de21c9dd3c0).","evidenceIds":["e24"]},{"text":"Labour Act art. 20bis/1 § 4: in derogation from arts. 11 and 12 of the Work Rules Act, the provisions of a collective agreement introducing the four-day full-time regime of that article that amend the work rules are inserted from the registration of that agreement.","evidenceIds":["e26","e27"]},{"text":"Labour Act art. 26bis § 2bis: the 91 hours a calendar year worked under Labour Act art. 25 or art. 26 § 1, 3°, that at the worker's request are not counted for the average may be raised to 130 or 143 hours by procedures set by the King, in which the King may allow derogations from arts. 11 and 12 of the Work Rules Act; whether and how any royal decree uses this was not checked.","evidenceIds":["e41","e42","e25"]},{"text":"Act of 27 December 2006 containing various provisions (I), art. 209 (chapter XI, 'Plus Minus Conto'): in derogation from arts. 11 and 12, the provisions of a collective agreement concluded under and in conformity with that chapter that amend the work rules are entered in the work rules as soon as that agreement has been deposited at the registry of the FPS Employment. The chapter applies only to firms meeting the cumulative characteristics of its art. 204 and a sector regime made generally binding (art. 208); whether any construction firm falls within it was not checked.","evidenceIds":["e62"]},{"text":"Labour Act art. 38 § 1 (from 1 June 2026, Act of 18 May 2026, art. 16; Justel footnote 2): a night-work regime is introduced either by a collective agreement concluded between the employer and all organisations represented in the union delegation in the firm, or under arts. 11 and 12 of the Work Rules Act; in derogation from arts. 11 and 12, the provisions of such a collective agreement that amend the work rules are inserted in the work rules from its deposit at the registry. What counts as a night-work regime is set by the King (art. 38 § 4); that decree was not checked.","evidenceIds":["e28","e29","e35"]},{"text":"Labour Act art. 38 § 2 (same date): in firms of the distribution and related sectors, including e-commerce, within the meaning of art. 35 § 2, a night-work regime may be introduced by a collective agreement (not limited to one concluded with all union-delegation organisations) or under arts. 11 and 12; the agreement's provisions amending the work rules are inserted from its deposit, in derogation from arts. 11 and 12. In other firms, a night-work regime for logistics and support services connected with e-commerce may be introduced by a collective agreement whose provisions amending the work rules are likewise inserted from its deposit.","evidenceIds":["e30","e31","e32","e33","e35"]},{"text":"Labour Act art. 36, third paragraph (from 1 June 2026, Act of 18 May 2026, art. 14; Justel footnote 1): for logistics and support services connected with e-commerce in movable goods, work between 20:00 and 06:00 that is not a night-work regime under art. 38 may be introduced by a collective agreement whose provisions amending the work rules are inserted from its deposit, in derogation from arts. 11 and 12. Outside that route, the hours and schedule of such a 20:00-06:00 regime are set through arts. 11 and 12 (art. 36, first paragraph).","evidenceIds":["e38","e39","e36","e40"]},{"text":"PC 124 collective agreement of 22 December 2005 on working-time organisation (78810/CO/124; in force 1 January 2006, art. 58), for a firm in its scope that adheres to its sector regime of the flexible working week (chapter 4, section 2, which art. 14 calls an alternative to the regime of Labour Act art. 20bis) or of 10 hours a day (chapter 5) (art. 38): adhesion is made with an adhesion act (firms without a union delegation and with fewer than 50 RSZ-declared workers on 30 June of the previous year, after an 8-day observations register, arts. 40 § 2 and 42) or a collective adhesion agreement (art. 40 § 3, art. 43), with a document listing the schedules that may be applied (art. 40 § 4), and is approved by the Restricted Committee or deemed approved if it does not decide within the art. 45 period (arts. 44 to 46). Art. 47 § 1 (sub-section 'Uitvoering') then has the employer join the schedules to its work rules; this addition changes the work rules by right ('van rechtswege') during the application period. Art. 47 § 2 requires the workers to be informed beforehand, by posting in the firm's buildings or on the building sites, of the weekly schedule resulting from the use of the art. 16 or 30 credit. Art. 7 § 1 otherwise makes schedule changes follow the Work Rules Act, subject to the agreement's special provisions. The agreement was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2). Under art. 32 of the Act of 5 December 1968 it is generally binding from its entry into force on 1 January 2006, less than a year before publication, for all PC 124 employers and workers within its scope (art. 31 of that Act). Not established: which Work Rules Act provision (for example art. 12ter § 4) it relies on, since the agreement names none (see lk-d445b94b-bfe1-4c69-9563-b626e44319d0 and lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99).","evidenceIds":["e43","e44","e45","e46","e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e63","e64","e65","e66","e67","e68","e69","e70"]}],"timing":[{"text":"The council meeting is convened at the earliest 15 and at the latest 30 days after the day of posting.","evidenceIds":["e4"]},{"text":"Work rules based on an agreement or a joint committee decision take effect 15 days after the agreement or decision, unless another date is set.","evidenceIds":["e7"]},{"text":"Labour Act art. 36, second paragraph, and art. 38 § 2, third paragraph (from 1 June 2026): where a 20:00-06:00 regime that is not a night-work regime, or, in the distribution and related sectors, a night-work regime, is introduced through arts. 11 and 12 and the official, in the conciliation attempt of art. 11, sixth paragraph (or art. 12, seventh paragraph), finds that it is a lawful regime, he informs the employer and, where applicable, the chair of the works council; the work rules then take effect on the 8th day after that notification, not 15 days after an agreement. How this fits the other steps of art. 11 is not stated in the texts read.","evidenceIds":["e37","e34","e40","e35"]}],"quantities":[{"text":"15 to 30 days after posting; 15 days to entry into force unless another date is set; 8th day after the official's notification under Labour Act arts. 36 and 38 § 2; at least 24 hours' notice under art. 14, 1°; 91 hours (raisable to 130 or 143) under Labour Act art. 26bis § 2bis.","evidenceIds":["e4","e7","e37","e34","e61","e41","e42"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-6351960701595729fabbfa77.","Most PC 124 companies without a works council follow art. 12 instead (see the separate art. 12 proposition).","For Flie: a change of standard working hours or site start times written into the work rules through this art. 11 procedure is not in force until it ends; temporary changes under art. 14 and changes inserted from the deposit or registration of a collective agreement under arts. 6/1 § 3, 12bis, 12ter or 12ter/1 of this Act, Labour Act art. 20bis/1 § 4, art. 36, third paragraph, or art. 38 §§ 1 and 2, or art. 209 of the Act of 27 December 2006 (I) follow their own rules; a night or 20:00-06:00 regime found lawful by the official under Labour Act art. 36 or 38 § 2 takes effect on the 8th day after the official's notification; switching to an alternative schedule already in the work rules under art. 14bis needs a separate 7-day notice; and schedules joined to the work rules after an approved adhesion to a sector regime of the PC 124 agreement of 22 December 2005 change the work rules by right for the application period (art. 47 § 1). These are the routes identified in the archived texts; the list is not complete and a route not listed is not thereby excluded. Flie does not decide which route applies.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-12: the exceptions list was empty although other provisions derogate from art. 11; added with quotes, consistent with the art. 12 record lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, Work Rules Act arts. 14, 12bis, 12ter §§ 1, 3, 4, 12ter/1 and 6/1 § 3, Labour Act arts. 20bis/1 § 4, 26bis § 2bis, 36 and 38 §§ 1-2 (labour-act-1971, Justel text updated to 1 June 2026, arts. 36 and 38 as replaced by the Act of 18 May 2026, arts. 14 and 16, in force 1 June 2026, read only as consolidated by Justel) and the PC 124 agreement of 22 December 2005 adhesion route (arts. 7 § 1, 14, 38, 40, 42 to 47, 58; made generally binding by the royal decree of 24 September 2006, archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24). Also added art. 209 of the Act of 27 December 2006 (I) (Plus Minus Conto), which the art. 12 record does not list. Added the 8th-day entry into force after the official's finding of lawfulness (Labour Act art. 36, second paragraph; art. 38 § 2, third paragraph, which refer to art. 11, sixth paragraph), the art. 14, 1° 24-hour notice and a Flie note; the title now keeps 'unless another date is set'. The prior consultation of Labour Act art. 38 § 3 and the conditions of art. 38 § 5 were not added.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e9","e12","e35","e40"],"note":"Latest start among the parts: the lighter majority in the joint committee (art. 11 Work Rules Act, Act of 18 May 2026, art. 3) and the night-work exceptions (Labour Act arts. 36 and 38, arts. 14 and 16 of the same act) apply from 1 June 2026. The basic procedure of art. 11 and the other exceptions are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0

- inputSha256: `1e539edbceaf5577b687be098dc4ba2b5e7ea28fa6a79ca658a0a4a4b5dc0da7`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-6351960701595729fabbfa77 (context), work-rules-act-1965/p-a063ae74e768efe03f789929 (cited), work-rules-act-1965/p-10d5d216c57db84506d3ed7b (cited), labour-act-2026-05-18/p-1b288f306174d95be2235327 (context), labour-act-2026-05-18/p-01bfd71e158239e41c9a7a2a (cited), labour-act-2026-05-18/p-8ed9b49468cac45d1f9fe135 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (context), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-0397a79e945492870dc25f2a (context), work-rules-act-1965/p-b02893c9d9d5bcbbfb842842 (cited), work-rules-act-1965/p-68d67576153180eaabb523d6 (context), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (cited), work-rules-act-1965/p-6570aad551552c3a6f6946f0 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-3187d811727ce7eb439c21fa (context), labour-act-1971/p-66070b577cdd04f21eae9bf8 (cited), labour-act-1971/p-c3741880a08baa1469c4a2ee (context), labour-act-1971/p-a588de5e5dd15054a87adbce (context), labour-act-1971/p-a6d7aa774c8c5d647972f888 (cited), labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (context), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (cited), pc124-cao-2005-12-22-working-time/p-b86231c5b42aec4efa9d70cb (context), pc124-cao-2005-12-22-working-time/p-914ef690f303c9b0135d8c17 (cited), pc124-cao-2005-12-22-working-time/p-27762598926a4a6086a1fe8e (context), pc124-cao-2005-12-22-working-time/p-6c388900dec589d2c7826aa3 (context), pc124-cao-2005-12-22-working-time/p-8f4ee4c3eddcd42a66f77c33 (cited), pc124-cao-2005-12-22-working-time/p-63d3123d63bc90c984f5ded3 (context), pc124-cao-2005-12-22-working-time/p-15d624a7b82bc7bb327799d3 (context), pc124-cao-2005-12-22-working-time/p-084acffcfe1b269ad170f585 (cited), pc124-cao-2005-12-22-working-time/p-b0d2593af847ed46c9083ad6 (context), pc124-cao-2005-12-22-working-time/p-01ba7b6a12d3087cc7c7d0ba (context), pc124-cao-2005-12-22-working-time/p-c53ebad1717a1858902885b9 (cited), pc124-cao-2005-12-22-working-time/p-b911134c2289928506339b79 (context), pc124-cao-2005-12-22-working-time/p-d5ababe5f83bce3283636483 (cited), pc124-cao-2005-12-22-working-time/p-8c773676840b4835506e28fe (context), pc124-cao-2005-12-22-working-time/p-8e000a28c493bd99444e71f2 (context), pc124-cao-2005-12-22-working-time/p-b329a3d546e3e5d554a6434c (cited), pc124-cao-2005-12-22-working-time/p-c9193ac3896d8796b5a6f5c2 (context), pc124-cao-2005-12-22-working-time/p-d4115ea9d46aa56f7158a392 (context), pc124-cao-2005-12-22-working-time/p-a69b4039acd31f4d4a276269 (cited), pc124-cao-2005-12-22-working-time/p-a3dc2c4bcb7313d4faed831d (cited), pc124-cao-2005-12-22-working-time/p-e5361f062f926b56d3ab0dac (cited), pc124-cao-2005-12-22-working-time/p-ac96c6fd42bc4b2bc5562810 (context), pc124-cao-2005-12-22-working-time/p-fae96c201b46df57eaa899fc (context), pc124-cao-2005-12-22-working-time/p-849202d769a2bd0bd21c1405 (cited), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0","kind":"deadline","title":"Work Rules Act art. 12: without a works council, draft work rules are posted with a 15-day observations register; without remarks they take effect on the 15th day after posting","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Wanneer er geen ondernemingsraad bestaat, wordt elk ontwerp van reglement of van wijziging in een bestaand reglement opgesteld door de werkgever, die het door aanplakking ter kennis van de werknemers moet brengen."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Elke werknemer kan bovendien een afschrift van de tekst van dat ontwerp ontvangen."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Gedurende een termijn van vijftien dagen te rekenen van de dag van de aanplakking, houdt de werkgever een register ter beschikking van de werknemers"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Hun naam mag niet medegedeeld of ruchtbaar gemaakt worden."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Zodra die termijn is verstreken, zendt de werkgever het register ter inzage aan de voornoemde ambtenaar."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"treedt het nieuwe reglement of de wijziging in het bestaande reglement de vijftiende dag na die van de aanplakking in werking."},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"doet hij deze binnen vier dagen kennen aan de werkgever, die ze door aanplakking ter kennis van de werknemers brengt. Deze ambtenaar tracht binnen een termijn van dertig dagen de uiteenlopende standpunten te verzoenen."},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Indien hij daarin slaagt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de achtste dag na die van de verzoening in werking."},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"treedt vijftien dagen na de datum van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld."},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"(1)<W 2026-05-18/10, art. 4, 032; Inwerkingtreding : 01-06-2026>"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Zijn beslissing is enkel geldig wanneer zij tenminste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen."},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van"},{"id":"e13","sourceId":"labour-act-2026-05-18","passageId":"p-01bfd71e158239e41c9a7a2a","quote":"artikel 12, elfde lid, aangevuld met de volgende zinnen:"},{"id":"e14","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Gedurende dezelfde termijn van vijftien dagen kunnen de werknemers of hun afgevaardigden bedoeld in het vorige lid, hun opmerkingen ook bij een behoorlijk ondertekend schrijven toezenden aan de ambtenaar door de Koning aangewezen krachtens artikel 21."},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd"},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster"},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"maakt de door de Koning aangewezen ambtenaar de zaak aanhangig bij de Nationale Arbeidsraad."},{"id":"e19","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"Voor de ondernemingen die gewoonlijk gemiddeld minder dan 50 werknemers tewerkstellen en die geen vakbondsafvaardiging hebben opgericht, moet deze ambtenaar in het proces-verbaal van niet-verzoening"},{"id":"e20","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:"},{"id":"e21","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"In afwijking van de artikelen 11 en 12, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990"},{"id":"e22","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Dienst van de collectieve arbeidsbetrekkingen"},{"id":"e23","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"In afwijking van de artikelen 11 en 12 worden de bepalingen van een collectieve arbeidsovereenkomst waarbij een regeling van flexibele uurroosters wordt ingevoerd in de zin van artikel 20bis van de arbeidswet van 16 maart 1971, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e24","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"voor zover deze collectieve arbeidsovereenkomst alle bij artikel 6, 1"},{"id":"e25","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"mag, in afwijking van de artikelen 11 en 12, de werkgever het arbeidsreglement aanpassen"},{"id":"e26","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12 van deze wet"},{"id":"e27","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"die de referteperiodes verlengen bedoeld bij de artikelen 26bis van de arbeidswet van 16 maart 1971 en 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e28","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e29","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"In het kader van deze procedures kan de Koning toelaten om af te wijken van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e30","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen"},{"id":"e31","sourceId":"labour-act-1971","passageId":"p-66070b577cdd04f21eae9bf8","quote":"ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie"},{"id":"e32","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e33","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e34","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst"},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids"},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving."},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-a6d7aa774c8c5d647972f888","quote":"(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e40","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e41","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving."},{"id":"e42","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst"},{"id":"e43","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e44","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e45","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"worden 91 uren per kalenderjaar, gepresteerd overeenkomstig artikel 25 of artikel 26"},{"id":"e46","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Deze 91 uren kunnen worden verhoogd tot 130 uren of tot 143 uren volgens de procedures vastgesteld door de Koning."},{"id":"e47","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-914ef690f303c9b0135d8c17","quote":"hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde"},{"id":"e48","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-8f4ee4c3eddcd42a66f77c33","quote":"arbeidsweek is een alternatief voor de regeling die"},{"id":"e49","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-084acffcfe1b269ad170f585","quote":"gebruiken het ad hoc-toetredingsformulier met het"},{"id":"e50","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c53ebad1717a1858902885b9","quote":"§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel-"},{"id":"e51","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-d5ababe5f83bce3283636483","quote":"formulier een document dat de verschillende uur-"},{"id":"e52","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-b329a3d546e3e5d554a6434c","quote":"over de aanvragen tôt goedkeuring van de toetre-"},{"id":"e53","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"geen beslissing wordt genomen, wordt de toetre-"},{"id":"e54","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a69b4039acd31f4d4a276269","quote":"dingsovereenkomst of -akte als goedgekeurd be-"},{"id":"e55","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"Artikel 47 § 1. De werkgever voegt de uurroosters"},{"id":"e56","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"bij zijn arbeidsreglement. Die toevoeging brengt,"},{"id":"e57","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"tijdens de toepassingsduur, van rechtswege de"},{"id":"e58","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-a3dc2c4bcb7313d4faed831d","quote":"wijziging van het arbeidsreglement mee."},{"id":"e59","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"aanplakking in de gebouwen van de onderneming"},{"id":"e60","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-e5361f062f926b56d3ab0dac","quote":"of op de bouwplaatsen, ingelicht over het"},{"id":"e61","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"Artikel 7. § 1. Onder voorbehoud van de bijzonde-"},{"id":"e62","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-849202d769a2bd0bd21c1405","quote":"eenkomstig de wet van 8 april 1965 tôt instelling"},{"id":"e63","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e64","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e65","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e66","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e67","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e68","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e69","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e70","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e71","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"An employer without a works council.","evidenceIds":["e1"]},"action":{"text":"Draws up each draft of or amendment to the work rules, posts it for the workers, gives any worker a copy on request, keeps an observations register available for 15 days, then sends the register to the designated official.","evidenceIds":["e1","e2","e3","e5"]},"conditions":[{"text":"Workers or their delegates may also send their observations within the same 15 days by duly signed letter to the official designated by the King under art. 21; their names may not be disclosed.","evidenceIds":["e15","e4"]},{"text":"If there are observations, the official passes them to the employer within four days, the employer posts them, and the official tries to conciliate within 30 days; failing that the dispute goes to the competent joint committee (or, where a sector has no joint committee, the official refers it to the National Labour Council, which designates the joint committee of firms with a similar activity), which makes a last conciliation attempt and otherwise decides. For firms usually employing fewer than 50 workers on average without a union delegation, the official's minutes of non-conciliation on a dispute about the Labour Act art. 20bis derogation or the art. 26bis extension of the reference period must record the employer's reasons and the workers' observations. The joint committee's decision is valid only with at least 75 % of the votes cast by each side; from 1 June 2026 (Act of 18 May 2026, art. 4, in force under its art. 27; Justel footnote 1) a lighter rule applies to a draft amendment of existing work rules that extends the working-time framework of art. 6 § 1, 1°, introduces a schedule outside it or, where the existing rules set no framework, introduces a schedule: the votes of at least all present representatives of one representative employers' organisation and of one representative workers' organisation suffice. The lighter rule is worded only for amendments of existing work rules, not for a first set of work rules.","evidenceIds":["e7","e18","e19","e11","e12","e16","e17","e10","e13","e14"]}],"exceptions":[{"text":"Art. 14: the rules of arts. 11 to 13 are not binding for the temporary changes and factual entries listed there (see lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb).","evidenceIds":["e20"]},{"text":"Art. 12bis: in derogation from arts. 11 and 12, the provisions of a collective agreement introducing a work regime under NAR collective agreement no. 46 of 23 March 1990 (night work) that amend the work rules are inserted in the work rules from the deposit of that agreement at the registry.","evidenceIds":["e21","e22"]},{"text":"Art. 12ter § 1: in derogation from arts. 11 and 12, the provisions of a collective agreement introducing flexible schedules within the meaning of Labour Act art. 20bis are inserted from its deposit, provided it contains all entries required by art. 6, 1°, fourth paragraph; § 3: if a joint-body agreement does not meet that condition but clearly sets the working time, its calculation and the difference between alternative and normal schedules, the employer may adapt the work rules in derogation from arts. 11 and 12, at the earliest from its deposit; § 4: otherwise a joint-body agreement may lay down its own amendment procedure derogating from arts. 11 and 12.","evidenceIds":["e23","e24","e25","e26"]},{"text":"Art. 12ter/1: in derogation from arts. 11 and 12, the provisions of a collective agreement extending the reference periods of Labour Act art. 26bis and art. 11bis of the Act of 3 July 1978 are inserted in the work rules from its deposit, in so far as needed to comply with art. 6.","evidenceIds":["e27"]},{"text":"Art. 6/1 § 3: in derogation from arts. 11 and 12, the provisions of a company-level collective agreement under Labour Act art. 20ter (flexitime) that amend the work rules are inserted from its deposit, provided it contains all entries of art. 6/1 § 1 (see lk-88434593-6337-457f-91b4-3de21c9dd3c0).","evidenceIds":["e28"]},{"text":"Labour Act art. 20bis/1 § 4: in derogation from arts. 11 and 12 of the Work Rules Act, the provisions of a collective agreement introducing the four-day full-time regime of that article that amend the work rules are inserted from the registration of that agreement.","evidenceIds":["e30","e31"]},{"text":"Labour Act art. 26bis § 2bis: the 91 hours a calendar year worked under Labour Act art. 25 or art. 26 § 1, 3°, that at the worker's request are not counted for the average may be raised to 130 or 143 hours by procedures set by the King, in which the King may allow derogations from arts. 11 and 12 of the Work Rules Act; whether and how any royal decree uses this was not checked.","evidenceIds":["e45","e46","e29"]},{"text":"Labour Act art. 38 § 1 (from 1 June 2026, Act of 18 May 2026, art. 16; Justel footnote 2): a night-work regime is introduced either by a collective agreement concluded between the employer and all organisations represented in the union delegation in the firm, or under arts. 11 and 12 of the Work Rules Act; in derogation from arts. 11 and 12, the provisions of such a collective agreement that amend the work rules are inserted in the work rules from its deposit at the registry. What counts as a night-work regime is set by the King (art. 38 § 4); that decree was not checked.","evidenceIds":["e32","e33","e39"]},{"text":"Labour Act art. 38 § 2 (same date): in firms of the distribution and related sectors, including e-commerce, within the meaning of art. 35 § 2, a night-work regime may be introduced by a collective agreement (not limited to one concluded with all union-delegation organisations) or under arts. 11 and 12; the agreement's provisions amending the work rules are inserted from its deposit, in derogation from arts. 11 and 12. In other firms, a night-work regime for logistics and support services connected with e-commerce may be introduced by a collective agreement whose provisions amending the work rules are likewise inserted from its deposit.","evidenceIds":["e34","e35","e36","e37","e39"]},{"text":"Labour Act art. 36, third paragraph (from 1 June 2026, Act of 18 May 2026, art. 14; Justel footnote 1): for logistics and support services connected with e-commerce in movable goods, work between 20:00 and 06:00 that is not a night-work regime under art. 38 may be introduced by a collective agreement whose provisions amending the work rules are inserted from its deposit, in derogation from arts. 11 and 12. Outside that route, the hours and schedule of such a 20:00-06:00 regime are set through arts. 11 and 12 (art. 36, first paragraph).","evidenceIds":["e42","e43","e40","e44"]},{"text":"PC 124 collective agreement of 22 December 2005 on working-time organisation (78810/CO/124; in force 1 January 2006, art. 58), for a firm in its scope that adheres to its sector regime of the flexible working week (chapter 4, section 2, which art. 14 calls an alternative to the regime of Labour Act art. 20bis) or of 10 hours a day (chapter 5) (art. 38): adhesion is made with an adhesion act (firms without a union delegation and with fewer than 50 RSZ-declared workers on 30 June of the previous year, after an 8-day observations register, arts. 40 § 2 and 42) or a collective adhesion agreement (art. 40 § 3, art. 43), with a document listing the schedules that may be applied (art. 40 § 4), and is approved by the Restricted Committee or deemed approved if it does not decide within the art. 45 period (arts. 44 to 46). Art. 47 § 1 (sub-section 'Uitvoering') then has the employer join the schedules to its work rules; this addition changes the work rules by right ('van rechtswege') during the application period. Art. 47 § 2 requires the workers to be informed beforehand, by posting in the firm's buildings or on the building sites, of the weekly schedule resulting from the use of the art. 16 or 30 credit. Art. 7 § 1 otherwise makes schedule changes follow the Work Rules Act, subject to the agreement's special provisions. The agreement was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2). Under art. 32 of the Act of 5 December 1968 it is generally binding from its entry into force on 1 January 2006, less than a year before publication, for all PC 124 employers and workers within its scope (art. 31 of that Act). Not established: which Work Rules Act provision (for example art. 12ter § 4) it relies on, since the agreement names none (see lk-d445b94b-bfe1-4c69-9563-b626e44319d0 and lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99).","evidenceIds":["e47","e48","e49","e50","e51","e52","e53","e54","e55","e56","e57","e58","e59","e60","e61","e62","e63","e64","e65","e66","e67","e68","e69","e70","e71"]}],"timing":[{"text":"No observations: the new rules or amendment take effect on the 15th day after posting.","evidenceIds":["e6"]},{"text":"Successful conciliation: in force on the 8th day after conciliation; joint committee decision: 15 days after the decision unless another date is set.","evidenceIds":["e8","e9"]},{"text":"Labour Act art. 36, second paragraph, and art. 38 § 2, third paragraph (from 1 June 2026): where a 20:00-06:00 regime that is not a night-work regime, or, in the distribution and related sectors, a night-work regime, is introduced through arts. 11 and 12 and the official, in the conciliation attempt of art. 12, seventh paragraph (or art. 11, sixth paragraph), finds that it is a lawful regime, he informs the employer (and any works-council chair); the work rules then take effect on the 8th day after that notification. How this relates to the 8th day after a successful conciliation in art. 12 is not stated in the texts read.","evidenceIds":["e41","e38","e44","e39"]}],"quantities":[{"text":"15-day register period; 4 days; 30-day conciliation; 75 % of the votes of each side in the joint committee; 8th day after the official's notification under Labour Act arts. 36 and 38 § 2; 91 hours (raisable to 130 or 143) under Labour Act art. 26bis § 2bis.","evidenceIds":["e3","e7","e11","e41","e38","e45","e46"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-a063ae74e768efe03f789929.","Related: lk-41d7f90f-e68a-42f6-949e-f2c8878c3fb6 (PC 124 agreement of 12 June 2014: adhesion-act procedure with an 8-day register for raising the Labour Act art. 26bis § 2bis quota of hours not counted for the average from 91 to at most 143 a year), which follows its own CAO procedure; lk-d445b94b-bfe1-4c69-9563-b626e44319d0 and lk-fea31cde-b1f1-4c21-9ec0-2116db9b1c99 (adhesion form and 8-day register under the PC 124 agreement of 22 December 2005 for its sector flexible-week and 10-hour regimes).","For Flie: a change of standard working hours or sites' start times written into the work rules through this art. 12 procedure is not in force until the procedure ends; temporary changes under art. 14 and changes inserted from the deposit or registration of a collective agreement under arts. 6/1 § 3, 12bis, 12ter or 12ter/1 of this Act or Labour Act art. 20bis/1 § 4, art. 36, third paragraph, or art. 38 §§ 1 and 2 follow their own rules, a night or 20:00-06:00 regime found lawful by the official under Labour Act art. 36 or 38 § 2 takes effect on the 8th day after the official's notification, and switching to an alternative schedule already in the work rules under art. 14bis needs a separate 7-day notice, and schedules joined to the work rules after an approved adhesion to a sector regime of the PC 124 agreement of 22 December 2005 change the work rules by right for the application period (art. 47 § 1). These are the routes identified in the archived Work Rules Act, Labour Act and PC 124 working-time agreements; other statutory or sector routes may exist, so the list is not complete and a route not listed here is not thereby excluded. Flie does not decide which route applies.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-11: the exceptions list was empty although the Act and the Labour Act provide other routes for amending the work rules; arts. 14, 12bis, 12ter §§ 1, 3, 4, 12ter/1 and 6/1 § 3 of this Act and Labour Act arts. 20bis/1 § 4 and 26bis § 2bis (labour-act-1971, Justel text updated to 1 June 2026) were added with quotes, the Flie note was narrowed, the letter route to the official is now quoted, and the 2026 lighter-majority rule is limited to draft amendments of existing work rules as its wording says. The NAR referral and the small-firm minutes content were added. The list of derogations is from the archived texts read; other laws may contain further ones.","LR5 improvement 2026-12-11: added from the archived Labour Act (labour-act-1971, Justel text updated to 1 June 2026, arts. 36 and 38 as replaced by the Act of 18 May 2026, arts. 14 and 16, in force 1 June 2026) the routes that bypass arts. 11 and 12 for night-work regimes (art. 38 § 1, second paragraph, and § 2) and for e-commerce work between 20:00 and 06:00 (art. 36, third paragraph), and the entry into force on the 8th day after the official's notification that the regime is lawful (art. 36, second paragraph; art. 38 § 2, third paragraph); the art. 26bis § 2bis hours are now described as hours worked under art. 25 or 26 § 1, 3°, not as voluntary hours. The prior consultation of art. 38 § 3 and the conditions of art. 38 § 5 were not added here. The Act of 18 May 2026 itself was read only as consolidated by Justel.","LR5 improvement 2026-12-11: added as an exception the route of the PC 124 agreement of 22 December 2005 (pc124-cao-2005-12-22-working-time, arts. 7 § 1, 14, 38, 40, 42 to 47 and 58), under which an approved adhesion's schedules change the work rules by right (art. 47 § 1). The archived amending PC 124 agreements of 8 October 2009 (replaces art. 54), 12 June 2014 (inserts art. 53bis; its own adhesion procedure concerns the art. 26bis § 2bis quota) and 26 June 2023 (replaces art. 53bis, supplements art. 54) do not repeal or amend arts. 38 to 47. It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24; the archived royal decree of 13 June 2010 makes the 2009 amending agreement generally binding. The description of lk-41d7f90f was corrected (it concerns the 2014 adhesion for the 143-hour quota, not the 2005 sector regime), and the Flie note now states that the listed routes are those found in the archived texts and may not be complete.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e10","e14","e39","e44"],"note":"Latest start among the parts: the lighter majority in the joint committee (art. 12 Work Rules Act, Act of 18 May 2026, art. 4) and the night-work exceptions (Labour Act arts. 36 and 38, arts. 14 and 16 of the same act) apply from 1 June 2026. The basic procedure of art. 12 and the other exceptions are older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7adc52ab-5c89-44bd-9265-a70d04946de3

- inputSha256: `fca8ed3baf66897dfda0d69d611f87193285f662e1476e928825121c1dad337d`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-b02893c9d9d5bcbbfb842842 (context), work-rules-act-1965/p-68d67576153180eaabb523d6 (cited), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (context), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), work-rules-act-1965/p-6351960701595729fabbfa77 (context), work-rules-act-1965/p-a063ae74e768efe03f789929 (cited), work-rules-act-1965/p-10d5d216c57db84506d3ed7b (context), employment-competitiveness-act-1996-07-26/p-7f52df6beb161628fb21c586 (context), employment-competitiveness-act-1996-07-26/p-3109fb071461ab8f338e1e84 (cited), employment-competitiveness-act-1996-07-26/p-a93b9d7d2cb5b0b7c2dbbeab (context), employment-competitiveness-act-1996-07-26/p-9b98c5e13ff09d6c2bcaedaa (context), employment-competitiveness-act-1996-07-26/p-9c613b790b105f0c04bdf611 (cited), employment-competitiveness-act-1996-07-26/p-7d544809b76eb4e626d4b14f (context), employment-competitiveness-act-1996-07-26/p-68543fbab7bba94f9ebd98fb (context), employment-competitiveness-act-1996-07-26/p-4b2195e033e123ece9a7d14a (cited), employment-competitiveness-act-1996-07-26/p-ffbe4d680e14e798b6ddb3ae (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7adc52ab-5c89-44bd-9265-a70d04946de3","kind":"prohibition","title":"Work Rules Act art. 12quater: no dismissal for six months of a worker who entered observations on flexible hours or a longer reference period in the work-rules register; else six months' pay","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-68d67576153180eaabb523d6","quote":"De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-68d67576153180eaabb523d6","quote":"opmerkingen heeft gemaakt in het register bepaald bij artikel 12, derde lid, van deze wet, gedurende een periode van zes maanden die aanvangt op het ogenblik waarop de opmerkingen ingeschreven werden in het register"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-68d67576153180eaabb523d6","quote":"behalve om redenen die vreemd zijn aan het inschrijven van deze opmerkingen."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-68d67576153180eaabb523d6","quote":"De werkgever dient te bewijzen dat zulke redenen voorhanden zijn."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-68d67576153180eaabb523d6","quote":"moet de werkgever een forfaitaire vergoeding betalen gelijk aan het loon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-68d67576153180eaabb523d6","quote":"artikel 20bis, "},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-68d67576153180eaabb523d6","quote":"en artikel 26bis, "},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"- of bij ontstentenis, door het arbeidsreglement (....) <W 1996-07-26/32, art. 38, 015; Inwerkingtreding : onbepaald >"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-a063ae74e768efe03f789929","quote":"indien het geschil betrekking heeft op de toepassing van de afwijking bedoeld in artikel 20bis of op de verlenging van de referentieperiode van een trimester, bedoeld in artikel 26bis van de arbeidswet van 16 maart 1971"},{"id":"e12","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-3109fb071461ab8f338e1e84","quote":"worden de woorden \"in de ondernemingen die gewoonlijk gemiddeld minder dan vijftig werknemers tewerkstellen en die geen vakbondsafvaardiging hebben opgericht\" geschrapt."},{"id":"e13","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-9c613b790b105f0c04bdf611","quote":"De artikelen 37 tot 41 treden in werking zes maanden na de inwerkingtreding van dit hoofdstuk."},{"id":"e14","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-4b2195e033e123ece9a7d14a","quote":"De hoofdstukken V tot en met VII treden in werking op de door de Koning bepaalde datum en ten laatste op 1 mei 1997."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38,"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"<W 1998-12-04/31, art. 5, 1"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"May not act to end unilaterally the employment contract of a worker who entered observations in the art. 12 register in the context of Labour Act art. 20bis § 1, last paragraph, and art. 26bis § 1, third paragraph; on the current consolidated Labour Act these are a work-rules adaptation for new schedules under the art. 20bis flexible-hours derogation and the extension of the quarterly reference period, which may be made by work rules failing a collective agreement, except where the extension applies to night workers (those usually employed in a regime referred to in Labour Act art. 38 § 4): for them only the King or a collective agreement declared generally binding by the King may extend the period (art. 26bis § 1, fourth paragraph, inserted by the Act of 4 December 1998, art. 5, in force 27 December 1998 per the Justel note), so no work-rules draft on that extension, and no register observation on it, arises for them.","evidenceIds":["e1","e2","e6","e7","e8","e9","e10","e11","e15","e16","e17"]},"exceptions":[{"text":"Dismissal for reasons unrelated to the observations, which the employer must prove.","evidenceIds":["e3","e4"]}],"timing":[{"text":"Six months from the moment the observations were entered in the register.","evidenceIds":["e2"]},{"text":"The deletion of the small-firm restriction on extending the reference period by work rules (Act of 26 July 1996, art. 38, in Title III, chapter V) entered into force six months after that chapter (art. 42), which entered into force on a date set by the King and at the latest on 1 May 1997 (art. 51); it is therefore in force at the latest from 1 November 1997. The royal decree fixing the earlier date, if any, is not archived.","evidenceIds":["e12","e13","e14"]}],"quantities":[{"text":"Otherwise a lump-sum indemnity equal to six months' pay, on top of any termination indemnities.","evidenceIds":["e5"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-68d67576153180eaabb523d6.","For Flie: if an observations register were ever kept in Flie, the entry date would start this protection period; Flie keeps no such register today.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-11: art. 12quater refers to Labour Act art. 20bis § 1, last paragraph, and art. 26bis § 1, third paragraph, in the wording of the Act of 21 December 1994, which is not archived. In the archived current Labour Act (labour-act-1971, Justel text updated to 1 June 2026), the last paragraph of art. 20bis § 1 (marked as from the Act of 21 December 1994, art. 78; only the first paragraph and 1° carry the 2017 replacement mark) still requires new schedules to be written into the work rules, and the third paragraph of art. 26bis § 1 still allows the reference period to be extended 'bij ontstentenis, door het arbeidsreglement'; the Act of 26 July 1996, art. 38 (archived), only deleted the restriction of that route to firms under 50 workers without a union delegation, and Justel marks its entry into force as 'onbepaald'. Work Rules Act art. 12, ninth paragraph, names the same two situations. The protection is therefore read as covering observations on a work-rules draft in either situation ('en' read as covering either), but whether the paragraph references still point to exactly the provisions meant in 1994 was not verified against the 1994 wording; treat the reach as unvalidated.","LR5 improvement 2026-12-11: Justel's 'onbepaald' annotation is not the legal value; arts. 42 and 51 of the archived Act of 26 July 1996 (employment-competitiveness-act-1996-07-26, p-9c613b790b105f0c04bdf611 and p-4b2195e033e123ece9a7d14a) fix a latest entry-into-force date for its art. 38, now recorded under timing.","LR5 improvement 2026-12-11: added the night-worker limit of Labour Act art. 26bis § 1, fourth paragraph (p-121770d601780853e9c32a7a): the reference period can be extended for night workers only by the King or a generally binding collective agreement, not by work rules. The Act of 4 December 1998 itself was not read; its date and entry into force are as annotated by Justel.","Research proposition reviewed by Opus against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e18","e13","e14"],"note":"Latest amendment shown for the quoted parts: art. 20bis Labour Act, amended with effect from 1 February 2017. The protection of art. 12quater Work Rules Act itself was inserted with effect from 2 January 1995, and the wider use of work rules for the reference period applied at the latest from 1 November 1997 (Act of 26 July 1996, arts. 38, 42 and 51). An earlier wording of the same rule may have applied before 1 February 2017."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ab893221-553c-472a-8697-85318077aa24

- inputSha256: `8a8c9f7badb0540b05b4c256fcfad58c2fdf6821753c9a24b0ac46747cc6d509`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (context), work-rules-act-1965/p-7fd53ed5abc9ae7491e10405 (cited), work-rules-act-1965/p-920ef5bdbb166703e504bb67 (context), employment-competitiveness-act-1996-07-26/p-329cf198c26aa16203ec8405 (context), employment-competitiveness-act-1996-07-26/p-9b98c5e13ff09d6c2bcaedaa (cited), employment-competitiveness-act-1996-07-26/p-9c613b790b105f0c04bdf611 (cited), employment-competitiveness-act-1996-07-26/p-7d544809b76eb4e626d4b14f (context), employment-competitiveness-act-1996-07-26/p-68543fbab7bba94f9ebd98fb (context), employment-competitiveness-act-1996-07-26/p-4b2195e033e123ece9a7d14a (cited), employment-competitiveness-act-1996-07-26/p-ffbe4d680e14e798b6ddb3ae (context), employment-competitiveness-act-1996-07-26/p-958c1015e01558683561458a (context), employment-competitiveness-act-1996-07-26/p-2a6ddc46e9f1c1d0e452be0a (cited), employment-competitiveness-act-1996-07-26/p-7f52df6beb161628fb21c586 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ab893221-553c-472a-8697-85318077aa24","kind":"obligation","title":"Publication of the work rules: notice of where they can be consulted, access for every worker at any time, a copy for each worker, a copy kept at every place of work and a copy to the inspector within eight days (Work Rules Act art. 15)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"Een bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"Iedere werknemer moet, op elk ogenblik en zonder tussenpersoon, inzage kunnen nemen van het definitieve reglement en de wijzigingen er aan, in een gemakkelijk toegankelijke plaats."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"De werkgever geeft hem bovendien een afschrift ervan"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"indien de werknemer een student is in de zin van artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laat de werkgever hem een ontvangstbewijs ondertekenen"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"De werkgever houdt eveneens op iedere plaats waar hij werknemers tewerkstelt een afschrift van het arbeidsreglement bij."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"De Koning kan de nadere regelen voor het naleven van deze verplichting bepalen."},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"Bovendien zendt de werkgever binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan, een afschrift daarvan aan de ambtenaar door de Koning aangewezen krachtens artikel 21."},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comit"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis,"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"<W 1996-07-26/32, art. 41, 010; Inwerkingtreding : onbepaald >"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt."},{"id":"e12","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-9b98c5e13ff09d6c2bcaedaa","quote":"Artikel 15, laatste lid, laatste zin, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, ingevoegd door de wet van 21 december 1994, wordt vervangen door de volgende bepaling :"},{"id":"e13","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-9c613b790b105f0c04bdf611","quote":"De artikelen 37 tot 41 treden in werking zes maanden na de inwerkingtreding van dit hoofdstuk."},{"id":"e14","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-4b2195e033e123ece9a7d14a","quote":"De hoofdstukken V tot en met VII treden in werking op de door de Koning bepaalde datum en ten laatste op 1 mei 1997."},{"id":"e15","sourceId":"employment-competitiveness-act-1996-07-26","passageId":"p-2a6ddc46e9f1c1d0e452be0a","quote":"HOOFDSTUK V. - Annualisering."},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"van de Arbeidswet van 16 maart 1971 of bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen"},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"<W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>"}],"actor":{"text":"Employer covered by the Work Rules Act.","evidenceIds":["e3"]},"action":{"text":"Posts a notice stating where the work rules can be consulted, lets every worker consult the final rules and their amendments, gives each worker a copy, keeps a copy at every place where it employs workers and sends a copy to the official designated under art. 21.","evidenceIds":["e1","e2","e3","e5","e7"]},"conditions":[{"text":"The notice is posted in a visible and accessible place; consultation is possible at any moment, without an intermediary, in an easily accessible place.","evidenceIds":["e1","e2"]},{"text":"The notices and the draft rules or draft amendments prescribed by arts. 11 to 14bis are posted at the same place.","evidenceIds":["e11"]},{"text":"If the worker is a student within the meaning of art. 120 of the Employment Contracts Act of 3 July 1978, the employer has the student sign a receipt.","evidenceIds":["e4"]},{"text":"A copy also goes to the chair of the competent joint committee when art. 20bis of the Labour Act (flexible schedules) is applied, or when the work rules are used to extend the reference period of art. 26bis, § 1 of the Labour Act or of art. 11bis of the Employment Contracts Act of 3 July 1978.","evidenceIds":["e8","e9","e16"]},{"text":"The King may set detailed rules for keeping a copy at each place of work.","evidenceIds":["e6"]}],"timing":[{"text":"The copy to the designated official (and, where applicable, to the joint committee chair) is sent within eight days after the rules or their amendments enter into force.","evidenceIds":["e7","e8"]},{"text":"The consolidated text marks an amendment by the Act of 26 July 1996 (art. 41) to this article with entry into force 'onbepaald' (undetermined). That art. 41 replaced only the last sentence of the last paragraph (the copy to the chair of the joint committee). It stands in chapter V of the 1996 Act: arts. 37 to 41 enter into force six months after chapter V, and chapter V on a date set by the King and at the latest on 1 May 1997.","evidenceIds":["e10","e12","e13","e14","e15"]}],"quantities":[{"text":"Eight days.","evidenceIds":["e7"]}],"limitations":["Research package rq-7dcfe4fadca89533de970d30f743e923 (p-7fd53ed5abc9ae7491e10405).","Archived Justel consolidated text of the Act of 8 April 1965 establishing work rules (work-rules-act-1965, LEGISLATION, registry VERIFIED; Justel header: published 5 May 1965, in force 1 June 1965, text updated to 1 June 2026). Amendments after that date and the authentic Belgian Official Gazette text were not checked. The extraction replaces some characters (section sign, degree sign, accents) with placeholders.","9 December 2026, archived texts: the Act of 26 July 1996 promoting employment and safeguarding competitiveness (employment-competitiveness-act-1996-07-26, Justel, text updated to 15 December 2025) was read. Its art. 41 concerns only the sentence on the copy to the chair of the joint committee; the rest of art. 15 is not touched by the 'onbepaald' note. On arts. 42 and 51 that sentence entered into force at the latest six months after 1 May 1997, that is by 1 November 1997 (calculated from the two quoted rules); the royal decree that may have set an earlier date for chapter V is not saved, so the exact date is not established. Justel's 'onbepaald' reflects that the Act itself states no calendar date.","Whether a temporary construction site is a 'place where the employer employs workers' requiring a copy, whether an electronic copy satisfies the copy and consultation duties, and any royal decree under the sixth paragraph were not checked.","For Flie: the work rules could be made viewable in the app as a convenience, but Flie must not present this as meeting the posting, copy or site-copy duties.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-07-01","evidenceIds":["e17","e13","e14"],"note":"Latest dated amendment shown in art. 15 Work Rules Act (1 July 2003, on public services and referenced texts). The duties in this record are older. The amendment marked 'onbepaald' (Act of 26 July 1996, art. 41) was in force at the latest on 1 November 1997, because arts. 42 and 51 of that act set a latest date. An earlier wording may have applied before 1 July 2003."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6

- inputSha256: `4ef566d29b2c831883adb94a4d4bbc0c2f564169105a6a44bf492a85edf4a749`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-68d67576153180eaabb523d6 (context), work-rules-act-1965/p-32bab221b13f5525e0fd6f06 (cited), work-rules-act-1965/p-14934ed1853f7af5150a274c (cited), work-rules-act-1965/p-0397a79e945492870dc25f2a (cited), work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (context), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (cited), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context)

```json
{"schemaVersion":"1.2.0","id":"lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6","kind":"obligation","title":"Work Rules Act art. 13: work rules and amendments are dated and signed by the employer and contain an attestation that the workers were properly consulted","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-32bab221b13f5525e0fd6f06","quote":"Het reglement en de wijzigingen in het bestaande reglement worden gedagtekend en ondertekend door de werkgever."},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-32bab221b13f5525e0fd6f06","quote":"Ingeval artikel 11 wordt toegepast, draagt het reglement of de wijziging in het bestaande reglement ook de handtekening van ten minste twee leden van de ondernemingsraad, die de werknemers vertegenwoordigen."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-32bab221b13f5525e0fd6f06","quote":"Het reglement of de wijziging in het bestaande reglement moet het attest bevatten van de regelmatige raadpleging der werknemers."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling."},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft."},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"in geval van wijziging in de reglementsbepalingen betreffende:"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-14934ed1853f7af5150a274c","quote":"o) de dagen ter vervanging van de feestdagen;"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"p) (de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie.)"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement."},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-0397a79e945492870dc25f2a","quote":"<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-b02ac756b6b83d0db22bbfa4","quote":"de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie"}],"actor":{"text":"The employer.","evidenceIds":["e1"]},"action":{"text":"Dates and signs the work rules and each amendment, which must contain an attestation of the regular consultation of the workers.","evidenceIds":["e1","e3"]},"conditions":[{"text":"Where a works council drew up the rules (art. 11), at least two council members representing the workers also sign.","evidenceIds":["e2"]}],"exceptions":[{"text":"Art. 14, 1°: the rules of arts. 11, 12 and 13 do not bind for a temporary change of the work-rules provisions on the start and end of the ordinary working day and the rest periods made under a derogation from the general working-time scheme set by the working-time legislation. Instead, the employer informs the workers concerned at least twenty-four hours in advance by a notice posted in the premises; the notice is dated and signed and states the date the changed scheme takes effect.","evidenceIds":["e4","e5","e6","e7"]},{"text":"Art. 14, 2°: the rules of arts. 11, 12 and 13 do not bind for changes to the work-rules entries listed in a) to v), among them o) the days replacing public holidays and p) the duration and allocation rules of annual holidays (or the reference to the statutory rules) and the dates of the collective annual holiday; the other items (insurer, funds, inspection addresses, names of works-council, committee and union-delegation members, first aid, termination procedure, applicable CAOs and others) are in the cited passages.","evidenceIds":["e4","e8","e9","e10"]},{"text":"Art. 14, 3° (inserted by the Act of 17 July 2023, in force 1 January 2024): the rules of arts. 11, 12 and 13 do not bind for inserting or changing the entry of art. 6, § 1, 10°, c), the formalities the worker must follow when incapacity for illness or accident occurs during annual holidays.","evidenceIds":["e4","e11","e12","e13"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-32bab221b13f5525e0fd6f06.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","LR5 improvement 2026-12-11: the art. 14 exceptions (p-14934ed1853f7af5150a274c, p-0397a79e945492870dc25f2a; art. 6, § 1, 10°, c) in p-b02ac756b6b83d0db22bbfa4) were added: the art. 13 dating, signing and attestation duty does not bind the art. 14 cases. The 24-hour notice regime is also recorded in lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb; the collective-agreement insertion routes that bypass arts. 11 and 12 are in lk-ffd0e074-058b-4a32-af04-7b59c8050628. Whether arts. 11 and 12 themselves are otherwise required is not stated here.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from work-rules-act-1965 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: an outdated remark was removed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e12"],"note":"Latest start among the parts: the exception of art. 14, 3° Work Rules Act was added by the Act of 17 July 2023, art. 4, in force on 1 January 2024. The signing and attestation duty of art. 13 is older."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde

- inputSha256: `9c09f82fcf9679218051f256859686a088d8eadb82852bc64f332ce5eab7c409`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-0397a79e945492870dc25f2a (context), work-rules-act-1965/p-83fbcc521b5b16f817cf2bb6 (cited), work-rules-act-1965/p-7fd53ed5abc9ae7491e10405 (cited), work-rules-act-1965/p-920ef5bdbb166703e504bb67 (context), labour-act-1971/p-ad623f544f59068205dde56b (context), labour-act-1971/p-3187d811727ce7eb439c21fa (cited), labour-act-1971/p-66070b577cdd04f21eae9bf8 (context), work-rules-act-1965/p-b849f16b65bd55ee87954a50 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (cited), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (context), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-486dd6ab912ed2a5e57e6811 (cited), labour-act-1971/p-cc64248a0e5facaae025e8a0 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context), work-rules-act-1965/p-d1bcc3a4e4236332f1665a9b (context), work-rules-act-1965/p-86bb215dad2be0dd37caae26 (cited), work-rules-act-1965/p-6ff3396d430c1d2b7d62871b (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-fdb0b025ce4eb15762f41169 (context), labour-act-1971/p-5159e3ed5a47f964ed97d39d (cited), labour-act-1971/p-267d9e455235e379c9137f5f (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-061adcc0428125625676735f (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-4c6755daf3ddabd1c4e30fa6 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-06a7ed563dfa6e815a3e71f2 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-bbca4ea927b4351ad55967ff (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-95efa71ecbf6996162f5d611 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-331e98202154f4e01629c650 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5ddb4ada2ad459da8b3afead (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-6ba13dbf3f90aa4f3e23ad1e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7c01af376eb7e157d3a945 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b0665986d6383a1879dfd4a3 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-badb52f22fad658b3165838c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-85285b7dac88069920fbc1ed (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-f4ba973c8d0872ff68229ba0 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-728b18771bc62a5ca8288666 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde","kind":"obligation","title":"Employer posts a dated and signed notice at least seven days before replacing the normal schedule by an alternative work-rules schedule under art. 20bis of the Labour Act, and keeps it until six months after the averaging period (Work Rules Act art. 14bis)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht."},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft."},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is."},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-83fbcc521b5b16f817cf2bb6","quote":"Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd."},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-7fd53ed5abc9ae7491e10405","quote":"De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden."},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid."},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;"},{"id":"e12","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-486dd6ab912ed2a5e57e6811","quote":"Afdeling 2. - Arbeidsduur."},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e28","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"Deze wet is niet van toepassing op:"},{"id":"e29","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;"},{"id":"e30","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;"},{"id":"e31","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst."},{"id":"e32","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie"},{"id":"e33","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;"},{"id":"e34","sourceId":"work-rules-act-1965","passageId":"p-86bb215dad2be0dd37caae26","quote":"de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen."},{"id":"e35","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e36","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e37","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week."},{"id":"e38","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26."},{"id":"e39","sourceId":"labour-act-1971","passageId":"p-5159e3ed5a47f964ed97d39d","quote":"<W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e40","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-4c6755daf3ddabd1c4e30fa6","quote":"alternatief voor de regeling die door artikel 20bis van de arbeidswet van"},{"id":"e41","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-95efa71ecbf6996162f5d611","quote":"§ 2. De arbeiders worden voorafgaandelijk, via aanplakking in de"},{"id":"e42","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-95efa71ecbf6996162f5d611","quote":"gebouwen van de onderneming of op de bouwplaatsen, ingelicht over"},{"id":"e43","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-6ba13dbf3f90aa4f3e23ad1e","quote":"termijn voor de bekendmaking ten minste 24 uren vooraf."},{"id":"e44","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-badb52f22fad658b3165838c","quote":"de toepassing van de algemene regeling van de flexibele arbeidsweek,"},{"id":"e45","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e46","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-f4ba973c8d0872ff68229ba0","quote":"de in artikel 1 bedoelde werknemers die voltijds zijn tewerkgesteld."},{"id":"e47","sourceId":"labour-act-1971","passageId":"p-3187d811727ce7eb439c21fa","quote":"(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"Employer that, applying art. 20bis of the Labour Act of 16 March 1971 (flexible schedules), wants to replace the normal work schedule by one of the alternative schedules included in its work rules.","evidenceIds":["e1"]},"action":{"text":"Informs the workers concerned of the replacement by a notice posted in the premises of the establishment.","evidenceIds":["e2"]},"conditions":[{"text":"The notice is dated and signed and states the date from which the chosen schedule applies and the period during which it applies.","evidenceIds":["e4"]},{"text":"The notice is posted at the same place as the notice stating where the work rules can be consulted (art. 15).","evidenceIds":["e6"]},{"text":"The alternative schedules must already be in the work rules: where art. 20bis of the Labour Act is applied, the work rules state the average weekly working time and the hours to be worked over the reference period, the start and end of the averaging period, and the start, end and rest breaks of each alternative schedule (art. 6 of the Work Rules Act).","evidenceIds":["e11","e10","e12"]},{"text":"Art. 20bis of the Labour Act lets the work rules or a collective agreement exceed the limits of art. 19, with at most two hours above or below the daily schedule and five hours above or below the weekly schedule, and never more than nine hours a day or forty-five hours a week (for young workers at most eight and forty, see exceptions).","evidenceIds":["e7","e8","e9","e13","e14","e37"]}],"exceptions":[{"text":"The notice duty presupposes that art. 20bis of the Labour Act can be applied. Chapter III of that Act, sections 1, 2 and 4 to 7 (art. 20bis is in section 2) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22"]},{"text":"Sections 2 and 4 to 7 of chapter III of the Labour Act also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e15","e23","e24"]},{"text":"The King may make the provisions named in art. 3 of the Labour Act apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e25","e26","e27"]},{"text":"The Work Rules Act itself (art. 2) does not apply to, among others, defence and police staff, domestic-service contracts, family undertakings where usually only blood relatives, relatives by marriage or foster children work under the sole authority of the father, mother or guardian, sea-fishing and air-transport crews, doctors, dentists, pharmacists and their trainee students, and PWA (local employment agency) workers.","evidenceIds":["e28","e29","e30","e31","e32","e33","e34"]},{"text":"Young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21) have their own limit in chapter III, section 3: at most eight hours a day and forty hours a week. The King may set a higher daily and weekly limit, up to ten hours a day and fifty hours a week, only where art. 26 applies (art. 31, in this wording since 1 May 1995; see lk-70c8b821-a27d-49c7-8788-86fe44aad10c). Art. 20bis lets only the limits of art. 19 be exceeded, so an alternative schedule above eight hours a day or forty hours a week cannot be applied to them, even with the notice.","evidenceIds":["e35","e36","e37","e38","e39","e7"]},{"text":"PC 124, full-time manual workers (agreement of 22 December 2005, 78810/CO/124, generally binding by the royal decree of 24 September 2006): the sectoral flexible week is an alternative to art. 20bis (art. 14), with its own limits and its own notice, and the 10-hour regime of arts. 29 to 35 has the same notice rule. Workers are informed of the schedule beforehand by posting in the premises or on the building sites (art. 47, § 2), and the agreement asks at least 24 hours' notice of a schedule change except in exceptional situations (art. 7, § 2; see lk-b18f1288-1abf-4994-9411-b8616a268719 and lk-d1a54e9d-2830-4d28-8511-f8f2046ec70d). An employer that applies art. 20bis itself, which art. 12 leaves open, keeps to the seven days of art. 14bis.","evidenceIds":["e40","e41","e42","e43","e44","e45","e46"]}],"timing":[{"text":"At least seven days before the replacement.","evidenceIds":["e2"]},{"text":"The notice stays posted for as long as the alternative schedule applies.","evidenceIds":["e3"]},{"text":"The notice is kept until six months after the end of the period over which the average weekly working time must be respected.","evidenceIds":["e5"]}],"quantities":[{"text":"Seven days of notice; retention of six months after the averaging period ends.","evidenceIds":["e2","e5"]},{"text":"Art. 20bis of the Labour Act: at most nine hours a day and forty-five hours a week; for young workers at most eight hours a day and forty hours a week (art. 31).","evidenceIds":["e8","e9","e37"]}],"limitations":["Research package rq-7dcfe4fadca89533de970d30f743e923 (p-83fbcc521b5b16f817cf2bb6). Art. 15 (p-7fd53ed5abc9ae7491e10405, same package) is cited for the place of posting.","Archived Justel consolidated text of the Act of 8 April 1965 establishing work rules (work-rules-act-1965, LEGISLATION, registry VERIFIED; Justel header: published 5 May 1965, in force 1 June 1965, text updated to 1 June 2026). Amendments after that date and the authentic Belgian Official Gazette text were not checked. The extraction replaces some characters (section sign, degree sign, accents) with placeholders.","9 December 2026 follow-up: art. 20bis, § 1 of the Labour Act (labour-act-1971) and the part of art. 6 of the Work Rules Act on alternative schedules were read and are now in the claims. Art. 14, 1° (p-14934ed1853f7af5150a274c, outside the package) separately allows a 24-hour posted notice for a temporary change of start and end times following a derogation from the general working-time rules; that regime is covered by lk-a0505f3f-0a2a-4e21-9e85-c0d41919ebbb. Part-time workers on a variable schedule have their own notice of, as a rule, seven working days (lk-429928d6-6cc8-4a85-93ea-a513fdabc641).","The text requires a notice posted in the premises of the establishment; whether a notice shown in an app or sent electronically, or one posted only at the head office and not on the construction site, satisfies this was not established.","For Flie: a planner who switches a team to an alternative schedule could be reminded of the seven-day notice and the retention period; Flie cannot claim that an in-app message replaces the posted notice.","No royal decree under arts. 3, 3bis, 3quater or 4 of the Labour Act or art. 3 of the Work Rules Act, which can extend or narrow these exclusions, was checked. Whether a royal decree sets a higher limit for young workers under art. 31 was not checked either.","That the seven days of art. 14bis are not shortened by the 24 hours of the PC 124 agreement is read from art. 14bis, which allows no shorter term by agreement; the agreement does not say how the two relate.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2017-02-01","evidenceIds":["e47"],"note":"Latest start among the parts the record uses: art. 20bis of the Labour Act on alternative schedules, last amended by art. 2 of the Act of 5 March 2017, in force 1 February 2017. The exclusions in arts. 3 to 4 of that Act, art. 31 on young workers, the Work Rules Act provisions and the PC 124 agreement of 22 December 2005 (from 1 January 2006) all start earlier, so an earlier wording applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-ffd0e074-058b-4a32-af04-7b59c8050628

- inputSha256: `5abd664744a847497cd0a34628bef9ce000dc8aa66c1d03c9943df5efb67cf00`
- dependencyDigests: `{}`
- passages: work-rules-act-1965/p-a063ae74e768efe03f789929 (context), work-rules-act-1965/p-10d5d216c57db84506d3ed7b (cited), work-rules-act-1965/p-b02893c9d9d5bcbbfb842842 (cited), work-rules-act-1965/p-68d67576153180eaabb523d6 (context), work-rules-act-1965/p-48a6757a7bf9ea857c74271e (context), work-rules-act-1965/p-53e118b1a4f71c40a5cc9329 (cited), work-rules-act-1965/p-6570aad551552c3a6f6946f0 (context), labour-act-2026-05-18/p-14ab15153e444c56e1c751bc (context), labour-act-2026-05-18/p-d7136951964ac595320683ee (cited), labour-act-2026-05-18/p-1b288f306174d95be2235327 (context), work-rules-act-1965/p-b849f16b65bd55ee87954a50 (context), work-rules-act-1965/p-7d86ce5d023ec0adfa04ea80 (cited), work-rules-act-1965/p-b02ac756b6b83d0db22bbfa4 (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ffd0e074-058b-4a32-af04-7b59c8050628","kind":"exception","title":"Work Rules Act arts. 6/1 § 3, 12bis, 12ter and 12ter/1: collective agreements on night work, flexible hours, flexitime or longer reference periods amend the work rules from their deposit","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"In afwijking van de artikelen 11 en 12, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 46"},{"id":"e2","sourceId":"work-rules-act-1965","passageId":"p-10d5d216c57db84506d3ed7b","quote":"in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst"},{"id":"e3","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"waarbij een regeling van flexibele uurroosters wordt ingevoerd in de zin van artikel 20bis van de arbeidswet van 16 maart 1971"},{"id":"e4","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"voor zover deze collectieve arbeidsovereenkomst alle bij artikel 6, 1"},{"id":"e5","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"mag, in afwijking van de artikelen 11 en 12, de werkgever het arbeidsreglement aanpassen"},{"id":"e6","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12"},{"id":"e7","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"die de referteperiodes verlengen bedoeld bij de artikelen 26bis van de arbeidswet van 16 maart 1971 en 11bis van de wet van 3 juli 1978"},{"id":"e8","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"voor zover deze invoeging nodig is ter naleving van het bepaalde in artikel 6.]1"},{"id":"e9","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen"},{"id":"e10","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971"},{"id":"e11","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"op voorwaarde dat alle vermeldingen bepaald bij"},{"id":"e12","sourceId":"labour-act-2026-05-18","passageId":"p-d7136951964ac595320683ee","quote":"wordt het eerste lid vervangen als volgt:"},{"id":"e13","sourceId":"work-rules-act-1965","passageId":"p-7d86ce5d023ec0adfa04ea80","quote":"In geval van toepassing van de bij artikel 20bis van de arbeidswet van 16 maart 1971 bedoelde afwijking, moet het daarenboven melding maken van"},{"id":"e14","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e15","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"en dit ten vroegste vanaf het ogenblik van neerlegging"},{"id":"e16","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"Indien de collectieve arbeidsovereenkomst gesloten is in een paritair orgaan en niet voldoet aan de bij § 1 bepaalde voorwaarden, maar duidelijk de arbeidsduur, de berekening ervan en het verschil tussen de alternatieve uurroosters en de gewone uurroosters bepaalt"},{"id":"e17","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"voorwaarden vastgelegd in § 1]1 niet is voldaan, mag de collectieve arbeidsovereenkomst, gesloten in een paritair orgaan en waarbij een regeling van flexibele uurroosters wordt ingevoerd zoals bepaald in artikel 20bis van de arbeidswet van 16 maart 1971, een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12 van deze wet om het in overeenstemming te brengen met het bepaalde in artikel 6, 1°, vierde lid van deze wet."},{"id":"e18","sourceId":"work-rules-act-1965","passageId":"p-b02893c9d9d5bcbbfb842842","quote":"(1)<W 2017-03-05/03, art. 8, 025; Inwerkingtreding : 01-02-2017>"},{"id":"e19","sourceId":"work-rules-act-1965","passageId":"p-53e118b1a4f71c40a5cc9329","quote":"(1)<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>"}],"actor":{"text":"Employers bound by the relevant collective agreements.","evidenceIds":["e1","e3"]},"action":{"text":"The work rules are amended without the art. 11 or 12 procedure: provisions of a CAO introducing night-work arrangements under national CAO no. 46, flexible hours under art. 20bis Labour Act, flexitime under art. 20ter, or longer reference periods under art. 26bis Labour Act / art. 11bis Employment Contracts Act are inserted into the work rules from the CAO's deposit at the registry.","evidenceIds":["e1","e2","e3","e7","e9"]},"conditions":[{"text":"For art. 20bis flexible hours the CAO must contain all entries required by art. 6, 1°, fourth paragraph; for art. 20ter flexitime (art. 6/1 § 3) the CAO must be concluded at company level and contain all the entries of art. 6/1 § 1; for longer reference periods, only as far as insertion is needed to comply with art. 6.","evidenceIds":["e4","e10","e11","e8"]},{"text":"The 'fourth paragraph' of art. 6, § 1, 1° that art. 12ter refers to is, in the consolidated text, the paragraph with the entries for the art. 20bis derogation (average weekly working time, reference period, alternative schedules): it follows the paragraphs on the hours or framework, on shifts and on variable part-time schedules. The Act of 18 May 2026, art. 2, replaced only the first paragraph of 1° from 1 June 2026, so the reference still points to those entries.","evidenceIds":["e12","e13","e14"]}],"exceptions":[{"text":"If a joint-committee CAO on flexible hours lacks those entries but clearly sets working time, its calculation and the difference between alternative and normal schedules, the employer may adapt the work rules itself to art. 6, 1°, fourth paragraph, at the earliest from the CAO's deposit (art. 12ter, § 3).","evidenceIds":["e5","e16","e15"]},{"text":"Separately, whenever the conditions of art. 12ter, § 1 are not met, a joint-committee CAO introducing flexible hours under art. 20bis of the Labour Act may lay down its own procedure, departing from arts. 11 and 12, for amending the work rules to bring them into line with art. 6, 1°, fourth paragraph (art. 12ter, § 4); that paragraph does not require the CAO to set clearly the working time, its calculation and the difference between the schedules.","evidenceIds":["e6","e17"]}],"limitations":["Research package rq-2a0589ff89ac2bfe5fef88f2045f4438; passages cited: p-10d5d216c57db84506d3ed7b, p-53e118b1a4f71c40a5cc9329, p-b02893c9d9d5bcbbfb842842.","Whether a PC 124 sectoral CAO (for example the 10-hour-day regime) falls under art. 12ter was not checked; see lk-27b5c5f7-98e2-4dc6-b86a-d15e68f5da12 and lk-7bc9df00-84f8-451b-ac49-becd3d3b838f for that regime's own adhesion procedure.","Archived consolidated Justel text of the Act of 8 April 1965 establishing work rules (legislation; Justel text updated to 1 June 2026). The passages have no recorded versionId. Later amendments, the authentic Belgian Official Gazette wording and current applicability were not verified.","The saved Justel page renders some characters (section sign, degree sign, accented letters) as U+FFFD replacement characters in the extraction; evidence quotes keep the extracted text exactly and avoid those characters where possible.","LR5 improvement 2026-12-11: art. 12ter, § 3 now says 'at the earliest from the deposit'. The Labour Act holds parallel derogations from Work Rules Act arts. 11 and 12 that are not covered here: art. 20bis/1, § 4 (four-day-week CAO inserted from its registration; inserted by the Act of 3 October 2022, in force 20 November 2022; p-66070b577cdd04f21eae9bf8), art. 36, third paragraph (CAO on work between 20h and 6h for e-commerce logistics, inserted from its deposit; p-68390c1a6cd21b2ae1e8f0d2) and art. 38, §§ 1 and 2 (night-work CAOs, inserted from their deposit; p-a6d7aa774c8c5d647972f888), arts. 36 and 38 as replaced by the Act of 18 May 2026 (W 2026-05-18/10, arts. 14 and 16, in force 1 June 2026).","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e12","e14","e18","e19"],"note":"Latest start among the parts: the record describes art. 6, § 1, 1° Work Rules Act as amended by art. 2 of the Act of 18 May 2026, in force on 1 June 2026 (art. 27). The four routes themselves already applied in this form from 1 February 2017, when arts. 6/1 and 12ter were last changed; the night-work route dates from 1991."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52

- inputSha256: `a2a44bda4d5f60c5456eab8cdb3b6490e880f51be176ec920c512f4921b971a8`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-58507b0d92d4972d5cb7cae8 (context), working-time-definitions-royal-decree-2001/p-0a65b2d00d68638a4ec1e2ac (cited), working-time-definitions-royal-decree-2001/p-515e720f7f4f9fc6d97859a3 (context), working-time-definitions-royal-decree-2001/p-7d34726c0c99748eabbf6b6f (context), working-time-definitions-royal-decree-2001/p-9bd427fcd0d3fead26eb1c77 (cited), working-time-definitions-royal-decree-2001/p-8c3f8bee1a54d24470a2503d (context), bad-weather-wages-royal-decree-1981/p-1c438d3f4110a625f0872ad3 (cited), bad-weather-wages-royal-decree-1981/p-5e7e9c625e2bc683e8b5e800 (cited), bad-weather-wages-royal-decree-1981/p-90bc8687ca550c35b7a6d66a (cited), bad-weather-wages-royal-decree-1981/p-f20c12e46c9d7c8f42ffd19e (cited), rsz-dmfa-working-time-codification/p-2acf779e02f5e3d7af1e1f17 (context), rsz-dmfa-working-time-codification/p-0d3b82aeb947f93f35941e04 (cited), rsz-dmfa-working-time-codification/p-86134ec69646b0ed06219fce (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-1fb56fdf832ee502b54b5b18 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-29a693436467980c32bf0ae8 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-a8853fa094cd01972aa43f72 (context), pc124-cao-2019-02-14-stamps/p-66e26472dc0a3b144dce0a0c (context), pc124-cao-2019-02-14-stamps/p-7e97273d9b6875796b1c1dc1 (cited), pc124-cao-2019-02-14-stamps/p-1687a4f55f54c881ed9763ce (context), bad-weather-wages-royal-decree-1981/p-f9dcd3047ed98ece95fd9a82 (context), bad-weather-wages-royal-decree-1981/p-5753c1e1abfaa2c7cc0efbff (cited), bad-weather-wages-royal-decree-1981/p-dd8beaf8bb54f8208a2d809b (context), bad-weather-wages-royal-decree-1981/p-8f2e3f52dbab2158457bad7f (context), pc124-cao-2019-02-14-stamps/p-3394423aebe19728bd0da889 (context), pc124-cao-2019-02-14-stamps/p-09f29ea23ef097b3738792f7 (cited), pc124-stamps-cao-binding-2014-04-28/p-3225c4af9b6ef6a930554311 (cited), pc124-stamps-cao-binding-2014-04-28/p-e95e3a7d1f0bdd36b33230ed (cited), pc124-stamps-cao-binding-2014-04-28/p-f9b1e9865fdddb8948c9df9f (context), pc124-stamps-cao-binding-2014-04-28/p-2adc7c8aee3ca2770448b434 (cited), pc124-stamps-cao-binding-2014-04-28/p-4a2c0a2ca99ff4acae8d7bf9 (context), pc124-stamps-cao-binding-2014-04-28/p-d10d46e958a471bce2ddb2db (cited), pc124-stamps-cao-binding-2014-04-28/p-f5040f5c90ba411d942d3ec3 (context), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (cited), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (cited), pc124-stamps-cao-binding-2019-06-23/p-f46e3b0039289c694e3cc7de (context), pc124-stamps-cao-binding-2019-06-23/p-63c2236f55a7abc8e29c95ce (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (context), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), working-time-definitions-royal-decree-2001/p-1b994f21f1c9887cb802b504 (context), working-time-definitions-royal-decree-2001/p-35f3e7f1003edaec5652d066 (cited), working-time-definitions-royal-decree-2001/p-21c7c44e016d185fa760d358 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52","kind":"definition","title":"Royal decree of 10 June 2001 art. 23: absences with guaranteed day wage (incapacity, other reasons) and the construction 'first day of bad weather' paid at half the normal wage under the royal decree of 16 December 1981","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-9275e5e6-e8a5-4d49-9016-a2778f4aa1dd"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"\"afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid\" : de afwezigheid op het werk wegens onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"\"afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid\" : de afwezigheid op het werk wegens het niet of niet tijdig aanvatten of voortzetten van het werk"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"\"afwezigheid eerste dag wegens slecht weer bouwbedrijf\" : de afwezigheid op het werk waarvoor aan de werknemer"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"in toepassing van artikel 2 van het koninklijk besluit van 16 december 1981 betreffende het loon van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, de helft van het normaal loon wordt betaald, indien hij het werk waaraan hij bezig was niet kan verder zetten."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9bd427fcd0d3fead26eb1c77","quote":"De \" afwezigheid eerste dag wegens slecht weer bouwbedrijf \" wordt als dusdanig gedefinieerd aangezien voor deze dagen een onvolledig loon betaald wordt."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9bd427fcd0d3fead26eb1c77","quote":"Ofschoon arbeidsrechtelijk geen onderscheid gemaakt wordt naargelang de reden van afwezigheid waarvoor het gewaarborgd dagloon verschuldigd is, worden ten behoeve van de sociale zekerheid een drietal soorten"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-0a65b2d00d68638a4ec1e2ac","quote":"in afwijking van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e9","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever"},{"id":"e10","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5e7e9c625e2bc683e8b5e800","quote":"het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt."},{"id":"e11","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-90bc8687ca550c35b7a6d66a","quote":"De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt"},{"id":"e12","sourceId":"rsz-dmfa-working-time-codification","passageId":"p-0d3b82aeb947f93f35941e04","quote":"U mag deze code enkel gebruiken voor dagen waarop de werkzaamheden reeds een aanvang hebben genomen."},{"id":"e13","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-29a693436467980c32bf0ae8","quote":"toekenning van de weerverletzegels aan hun"},{"id":"e14","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-29a693436467980c32bf0ae8","quote":"2,10 %, waarvan 2% bestemd is voor de"},{"id":"e15","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"valorisatie van de weerverletzegels zijn niet van"},{"id":"e16","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"buitenlandse werkgever blijft wel gehouden de"},{"id":"e17","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"toekenning van een volledig gewaarborgd dagloon"},{"id":"e18","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-7e97273d9b6875796b1c1dc1","quote":"garanderen bij onderbreking van de arbeidsdag"},{"id":"e19","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comit"},{"id":"e20","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-5753c1e1abfaa2c7cc0efbff","quote":"ressorteren met de volgende normale activiteit:"},{"id":"e21","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken"},{"id":"e22","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-1c438d3f4110a625f0872ad3","quote":"maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten."},{"id":"e23","sourceId":"bad-weather-wages-royal-decree-1981","passageId":"p-f20c12e46c9d7c8f42ffd19e","quote":"De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:"},{"id":"e24","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"Artikel 2. Artikel 1, § 2 van de voormelde cao van"},{"id":"e25","sourceId":"pc124-cao-2019-02-14-stamps","passageId":"p-09f29ea23ef097b3738792f7","quote":"12 september 2013 wordt vervangen door de"},{"id":"e26","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-e95e3a7d1f0bdd36b33230ed","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e27","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-3225c4af9b6ef6a930554311","quote":"28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013"},{"id":"e28","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-2adc7c8aee3ca2770448b434","quote":"Inhoudstafel van 19 augustus 2014"},{"id":"e29","sourceId":"pc124-stamps-cao-binding-2014-04-28","passageId":"p-d10d46e958a471bce2ddb2db","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013."},{"id":"e30","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-c2837441aa5b614180ada3f4","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019"},{"id":"e31","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-12025d501fb8151fe7cfe714","quote":"23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019"},{"id":"e32","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-63c2236f55a7abc8e29c95ce","quote":"Inhoudstafel van 11 juli 2019"},{"id":"e33","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."},{"id":"e34","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e35","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e36","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-35f3e7f1003edaec5652d066","quote":"Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1"}],"actor":{"text":"Employers declaring absences covered by the guaranteed day wage; for the construction bad-weather half wage, employers and workers of undertakings under joint committee 124 whose normal activity is one listed in art. 1 of the royal decree of 16 December 1981.","evidenceIds":["e1","e4","e19","e20"]},"action":{"text":"Distinguish three kinds: guaranteed day wage for incapacity (illness or accident), guaranteed day wage for another reason (not starting or continuing work, or not in time), both paid under art. 27 of the Employment Contracts Act as if the day's task had been completed, and the construction 'first day of bad weather', for which half the normal wage is paid under art. 2 of the royal decree of 16 December 1981 when the worker cannot continue the work he was doing.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"According to the Report, labour law makes no distinction by reason, but social security does; the bad-weather first day is defined separately because an incomplete wage is paid.","evidenceIds":["e6","e7"]},{"text":"Under art. 1bis of the royal decree of 16 December 1981, a worker who is fit for work when leaving for work and finds on arriving at the site that he can start his normal task, but who, except in case of strike, cannot continue the work he was doing because of bad weather, is entitled to the wage he would have earned had he completed his day's task. Under art. 2 the employer may pay half the normal wage for the hours not worked only if the Construction Workers' Subsistence Fund pays the complement. The employer or his delegate decides whether the bad weather suspends the work (art. 3).","evidenceIds":["e21","e22","e9","e10","e11"]},{"text":"RSZ guidance (DmfA instructions 2026/4, not law): code 4 'afwezigheid eerste dag wegens slecht weer bouwbedrijf' may be used only for days on which the work had already started.","evidenceIds":["e12"]},{"text":"PC 124 agreements (CAO): employers in category A, construction code 024, or category B, code 054, owe the Construction Workers' Subsistence Fund a contribution of 2.10 pct., of which 2 pct. serves to grant bad-weather stamps ('weerverletzegels') to their workers (agreement of 12 September 2013, art. 3). The rules on the payment of contributions and the issue and valuation of bad-weather stamps do not apply to foreign employers and the workers they employ temporarily in Belgium; such an employer stays bound by the general Belgian statutory provisions that guarantee a full guaranteed day wage when the working day is interrupted by bad weather (art. 1, § 2 of the agreement of 12 September 2013, as replaced by art. 2 of the agreement of 14 February 2019). The agreement of 12 September 2013 (117345/CO/124) was made generally binding by the royal decree of 28 April 2014 (Belgian Official Gazette of 19 August 2014) and the amendment of 14 February 2019 (151099/CO/124) by the royal decree of 23 June 2019 (Belgian Official Gazette of 11 July 2019). Under art. 32 of the Act of 5 December 1968 each is generally binding from its entry into force, on 1 September 2013 and 1 January 2019, less than a year before publication.","evidenceIds":["e14","e13","e15","e16","e17","e18","e24","e25","e26","e27","e28","e29","e30","e31","e32","e33","e34","e35"]}],"exceptions":[{"text":"The construction bad-weather first day derogates from art. 27 of the Employment Contracts Act.","evidenceIds":["e8","e5"]},{"text":"The employer is released from the art. 2 payment when, on the day concerned, the worker fails to follow the instructions given to him on stopping work, resuming work, remaining at the employer's disposal or carrying out the tasks referred to in art. 3, second paragraph (art. 4 of the royal decree of 16 December 1981).","evidenceIds":["e23"]}],"quantities":[{"text":"Half the normal wage for the construction bad-weather first day.","evidenceIds":["e5"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-0a65b2d00d68638a4ec1e2ac, p-9bd427fcd0d3fead26eb1c77).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: the royal decree of 16 December 1981 (bad-weather-wages-royal-decree-1981) was read. Its art. 2 covers the hours lost on a day on which work had begun and could not be continued; the decree itself does not use the words 'first day', which appear only in the 2001 label. The RSZ instruction for code 4 reads the same way (guidance, not law). So 'first day' is the day on which the work is interrupted; later whole days without work fall under temporary unemployment for bad weather (art. 50 of the Employment Contracts Act), not under this definition.","9 December 2026, archived texts: the PC 124 agreement of 12 September 2013 on loyalty and bad-weather stamps (pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps) and its amendment of 14 February 2019 (pc124-cao-2019-02-14-stamps) were read; both are two-column scans, so the quotes are short Dutch line fragments. The royal decrees that make them generally binding are archived with the agreements annexed (pc124-stamps-cao-binding-2014-04-28 and pc124-stamps-cao-binding-2019-06-23). No saved agreement says in terms that the bad-weather stamp is the 'complement' of art. 2 of the royal decree of 16 December 1981; the 2019 clause points that way, since an employer outside the stamp scheme owes the full day wage for the interrupted day. Whether the 2013 agreement is still in force unchanged, and the value of the stamp for a worker, were not established. The agreement of 5 February 2026 on supplementary unemployment allowances (pc124-cao-2026-02-05-supplementary-unemployment-allowances), which the download list names for this point, concerns another payment: its 'wettelijke vergoeding' is the supplement of art. 51, § 8 of the Employment Contracts Act for days of temporary unemployment (EUR 2 a day, arts. 13 and 14, p-9746cc2ea87a082b13778d73 and neighbouring passages), not the half wage of the interrupted day.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: a bad-weather stop on site could be recorded as its own absence type for the payroll export; Flie must not decide whether the weather made work impossible (the employer decides) or compute the half wage.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","LR5 improvement 2026-12-10: the actor now carries the scope of art. 1 of the royal decree of 16 December 1981 (e19, e20); the second condition adds the worker's right to the full day wage under its art. 1bis (e21, e22); art. 4 (employer released from the art. 2 payment when the worker disregards instructions) is added as an exception (e23); the foreign-employer clause is cited as art. 1, § 2 of the agreement of 12 September 2013 as replaced by art. 2 of the agreement of 14 February 2019 (e24, e25) and limited to the bad-weather stamp rules."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-01-01","evidenceIds":["e33","e36"],"note":"Latest start among the parts of this record: the rule for foreign employers in art. 1, § 2 of the PC 124 agreement of 12 September 2013, as replaced by the agreement of 14 February 2019, in force on 1 January 2019. The main rule is older: art. 23 of the royal decree of 10 June 2001 applies from 1 January 2003 and shows no later amendment. The date of the RSZ instruction on code 4 (guidance, not law) is not known."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b

- inputSha256: `f97af0d0ec0e58cb8cffbebd340519280b89efe1fc1663175c2c3dfdbfac77ee`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-9ca659de096cfdfe95754c5d (context), working-time-definitions-royal-decree-2001/p-552098d552bba887c88bed4a (cited), working-time-definitions-royal-decree-2001/p-a909060b424871d0979ccf92 (context), working-time-definitions-royal-decree-2001/p-58507b0d92d4972d5cb7cae8 (cited), working-time-definitions-royal-decree-2001/p-0a65b2d00d68638a4ec1e2ac (context), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (context), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (cited), working-time-definitions-royal-decree-2001/p-7d34726c0c99748eabbf6b6f (context), royal-decree-1974-04-18/p-1a3a0aea0b02f5cc1199aad9 (context), royal-decree-1974-04-18/p-eaa5a941b4d0181223921aff (cited), royal-decree-1974-04-18/p-8644b7f4f5d8ce5d4fd1e20e (context), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-1ea2a507e3b9dcb48af084cb (context), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-b060974586b762e32d80d022 (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-83181012a7fff3f224768663 (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-1fe24f168e6365ff68bd7a4c (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-50c6858ad1242728934af20a (context), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-59fc50737c7e2bce64c8bf48 (cited), pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24/p-8a5e4cfb121c67da9d3099f1 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context)

```json
{"schemaVersion":"1.2.0","id":"lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b","kind":"definition","title":"Royal decree of 10 June 2001 art. 20: public holiday during the employment contract (paid absence under the Public Holidays Act) and public holiday after the contract ends (wage due under art. 14 of the royal decree of 18 April 1974)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"\"de feestdag tijdens de arbeidsovereenkomst\" : de afwezigheid op het werk overeenkomstig de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen, met behoud van het normaal loon"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"aan de werknemer loon verschuldigd is in toepassing van artikel 14 van het koninklijk besluit van 18 april 1974"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"met uitzondering van de feestdag bedoeld in artikel 22;"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-58507b0d92d4972d5cb7cae8","quote":"die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is in toepassing van artikel 13"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-dbe47cd5b70a99de4907cc79","quote":"In de voormelde artikelen worden een viertal soorten feestdagen onderscheiden"},{"id":"e6","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid"},{"id":"e7","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid"},{"id":"e8","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"is de bepaling van het eerste lid niet van toepassing wanneer de werknemer de arbeidsovereenkomst"},{"id":"e9","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een"},{"id":"e10","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"zonder onderbreking die aan hem is toe te schrijven"},{"id":"e11","sourceId":"royal-decree-1974-04-18","passageId":"p-eaa5a941b4d0181223921aff","quote":"Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt. Deze dagen worden mee in aanmerking genomen voor de bepaling van de duur van de periode van tewerkstelling."},{"id":"e12","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-58507b0d92d4972d5cb7cae8","quote":"artikel 13, § 2, van het koninklijk besluit van 18 april 1974"},{"id":"e13","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-552098d552bba887c88bed4a","quote":"met behoud van het normaal loon in toepassing van de artikelen 9, 11, 12 en 13, § 1, van het koninklijk besluit van 18 april 1974"},{"id":"e14","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-b060974586b762e32d80d022","quote":"de werkgevers en de arbeiders van de ondernemingen die onder de"},{"id":"e15","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-b060974586b762e32d80d022","quote":"bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren."},{"id":"e16","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-83181012a7fff3f224768663","quote":"1 januari en Kerstmis worden de periodes van veertien en dertig dagen,"},{"id":"e17","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-83181012a7fff3f224768663","quote":"wet van 4 januari 1974 betreffende de feestdagen, op zestig dagen\ngebracht."},{"id":"e18","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-1fe24f168e6365ff68bd7a4c","quote":"Deze collectieve arbeidsovereenkomst treedt in werking op"},{"id":"e19","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-1fe24f168e6365ff68bd7a4c","quote":"1 mei 2008 en is dus voor het eerst van toepassing voor de feestdag van"},{"id":"e20","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-1fe24f168e6365ff68bd7a4c","quote":"Zij wordt gesloten voor een onbepaalde tijd met dien verstand dat ze"},{"id":"e21","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-59fc50737c7e2bce64c8bf48","quote":"overgenomen collectieve arbeidsovereenkomst van 10 april 2008,"},{"id":"e22","sourceId":"pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24","passageId":"p-8a5e4cfb121c67da9d3099f1","quote":"6264 MONITEUR BELGE — 28.01.2009 − Ed. 2 — BELGISCH STAATSBLAD"},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e24","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003"}],"actor":{"text":"Employers declaring public holidays for social security.","evidenceIds":["e1"]},"action":{"text":"Declare a public holiday during the contract as an absence under the Public Holidays Act of 4 January 1974 with the normal wage, and a public holiday after the end of the contract as a day for which the employer owes wage under art. 14 of the royal decree of 18 April 1974 (for PC 124 workers with a longer period for 25 December and 1 January, see exceptions).","evidenceIds":["e1","e2","e16","e17"]},"conditions":[{"text":"The Report distinguishes four kinds: public holiday during the contract, replacement day (art. 21), public holiday or replacement day during temporary unemployment (art. 22) and public holiday after the end of the contract.","evidenceIds":["e5"]},{"text":"Art. 14 of the royal decree of 18 April 1974 (subject to the exceptions below): the employer still owes the wage for one public holiday falling in the fourteen days after the end of the contract where the worker stayed in service, without interruption attributable to the worker, for fifteen days to one month, and for the public holidays falling in the thirty days after the end where the worker stayed in service, without such interruption, for more than one month. Days on which work is usually not done do not interrupt these periods and count towards their length.","evidenceIds":["e7","e6","e10","e11"]}],"exceptions":[{"text":"A public holiday or replacement day falling in a period of temporary unemployment for which the employer owes wage under art. 13, § 2 of the royal decree of 18 April 1974 is defined separately (art. 22); art. 20, 1° covers the absence with normal wage under arts. 9, 11, 12 and 13, § 1 of that decree.","evidenceIds":["e3","e4","e12","e13"]},{"text":"Art. 14 does not apply where the worker ends the contract without urgent reason or the employer ends it for urgent reason (except an end following a strike), and the duty stops as soon as the worker starts working for a new employer.","evidenceIds":["e8","e9"]},{"text":"Construction (PC 124), workers (arbeiders) only: for the pay for the public holidays of 1 January and Christmas, the periods of 14 and 30 days of art. 14, first paragraph, 1° and 2°, are 60 days (art. 2 of the collective agreement of 10 April 2008, no. 87941/CO/124, made generally binding by the royal decree of 24 October 2008). The agreement changes only these periods: the length-of-service conditions, the limit of one holiday for 15 days to one month of service and the exceptions of art. 14 stay as they are, and the other public holidays keep the 14 and 30 days. See lk-29e349ed-9058-46d9-b9e7-bf8926cee4be.","evidenceIds":["e14","e15","e16","e17","e21"]}],"timing":[{"text":"The PC 124 agreement is in force from 1 May 2008 (first applied to Christmas 2008) for an indefinite period. Its royal decree was published in the Belgian Official Gazette of 28 January 2009; the general binding force runs from 1 May 2008, less than one year before that publication (art. 32 of the Act of 5 December 1968).","evidenceIds":["e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"One public holiday within fourteen days after the end (service of fifteen days to one month); all public holidays within thirty days after the end (service of more than one month). In PC 124, for workers (arbeiders) and only for 25 December and 1 January: 60 days in both cases.","evidenceIds":["e7","e6","e16","e17"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-552098d552bba887c88bed4a, p-dbe47cd5b70a99de4907cc79). Art. 22 (p-58507b0d92d4972d5cb7cae8) lies outside the package and is cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: art. 14 of the royal decree of 18 April 1974 (royal-decree-1974-04-18) was read and is now in the claims. The Public Holidays Act itself (public-holidays-act-1974) was not re-read for the wage during the contract; the amount of the holiday wage is not set out here.","PC 124 agreement no. 87941/CO/124: no later agreement that ends or replaces it was found in the archive; a notice of termination was not checked. It does not cover white-collar employees (bedienden). Art. 20, 2° names only art. 14 of the royal decree of 18 April 1974; that a holiday paid in the longer PC 124 period is declared in the same way follows from the agreement changing the periods of that article, but no text read says so expressly.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: public holidays and holidays falling in temporary unemployment could be separate calendar or absence types in exports; Flie must not compute holiday pay.","LR5 improvement 2026-12-11: the art. 14 condition now states the uninterrupted-service requirement and the counting of days usually not worked, and the art. 22 exception names art. 13, § 2 (art. 20, 1° covers art. 13, § 1).","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from working-time-definitions-royal-decree-2001 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2008-05-01","evidenceIds":["e19","e22","e23","e24"],"note":"Latest start of the parts stated: the 60 days for PC 124 workers, from 1 May 2008 (art. 3 of the agreement of 10 April 2008). Its royal decree was published on 28 January 2009, less than one year later, so under art. 32 of the Act of 5 December 1968 it binds generally from the same day. The general rule is older: the royal decree of 10 June 2001 is in force from 1 January 2003 and the quoted art. 14 of the royal decree of 18 April 1974 dates from 29 June 1999."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-486ae3d4-ff65-45b0-969e-d76bc17de046

- inputSha256: `c36ce779d07f8fcc90f9cf690db4490a645ff8aa9e253e47e0ef663bfcd3e96e`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-02c9c0178dd6473ace0dd9b4 (context), working-time-definitions-royal-decree-2001/p-05cd652aaa4b3a4292c36500 (cited), working-time-definitions-royal-decree-2001/p-ba2aad478cc481ede5624fe7 (cited), working-time-definitions-royal-decree-2001/p-847b83319552133cb977c80f (context), working-time-definitions-royal-decree-2001/p-9ab7cc90974acad637eb8c05 (cited), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (cited), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (context), working-time-definitions-royal-decree-2001/p-2d14446d5496aa26a5d2f123 (context), working-time-definitions-royal-decree-2001/p-332ed8e7de355e7016f93c8a (cited), working-time-definitions-royal-decree-2001/p-bcf6620a77a44ab2732e4f4b (context), working-time-definitions-royal-decree-2001/p-8863390b3ad52f16fd46a5b0 (context), working-time-definitions-royal-decree-2001/p-1b994f21f1c9887cb802b504 (context), working-time-definitions-royal-decree-2001/p-35f3e7f1003edaec5652d066 (cited), working-time-definitions-royal-decree-2001/p-21c7c44e016d185fa760d358 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-486ae3d4-ff65-45b0-969e-d76bc17de046","kind":"definition","title":"Royal decree of 10 June 2001 art. 2: working-time data in hours, days and/or periods; a continuous shift across two calendar days counts as one day; the Report expects full-time work in days and part-time work in hours and days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"De arbeidstijdgegevens kunnen in uren en/of in dagen en/of in periodes worden vastgesteld."},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"indien de aaneensluitende arbeidsprestatie gespreid is over twee kalenderdagen, de op elkaar aansluitende daggedeelten van beide kalenderdagen;"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"Dit artikel bepaalt de wijze waarop arbeidstijd uitgedrukt wordt"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"Aangezien voor de voltijdse werknemers de arbeidstijd in dagen zal vermeld worden"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"[Voor de deeltijdse werknemers zal de arbeidstijd in uren en dagen vermeld worden]."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-9ab7cc90974acad637eb8c05","quote":"de datum waarop de arbeidsrelatie aanvangt ongeacht de datum waarop de overeenkomst gesloten wordt."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Over hoeveel dagen en over welke dagen van de week deze uren gespreid zijn, wordt aangeduid in het in artikel 8 gedefinieerde werkrooster."},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"De werkgever dient deze tijdelijke wijziging van de gemiddelde wekelijkse arbeidsduur niet aan te geven; zij zal niettemin blijken uit de opgave van het werkrooster voor een bepaalde tijdseenheid."},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"wordt verstaan de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet."},{"id":"e10","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"de tijdsspanne gelijk aan één vierentwintigste van een dag en/of de vergelijkbare tijdsspanne die in de betrokken onderneming of bedrijfstak als tijdseenheid wordt aangewend;"},{"id":"e11","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-05cd652aaa4b3a4292c36500","quote":"het ononderbroken tijdvak begrensd door een begin- en einddatum waarbinnen een bepaalde gebeurtenis zich voordoet."},{"id":"e12","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-332ed8e7de355e7016f93c8a","quote":"Onder \" voltijdse werknemer \" wordt verstaan :"},{"id":"e13","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-332ed8e7de355e7016f93c8a","quote":"de werknemer die tewerkgesteld is krachtens een arbeidsregeling in toepassing van het koninklijk besluit nr. 179 van 30 december 1982 betreffende de experimenten voor aanpassing van de arbeidstijd in de ondernemingen met het oog op een herverdeling van de beschikbare arbeid of in toepassing van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en die recht heeft op een loon dat overeenstemt met het loon van de maatpersoon;"},{"id":"e14","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-332ed8e7de355e7016f93c8a","quote":"de leerkracht tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap of door een orgaan waaraan de Gemeenschap haar bevoegdheden als inrichtende macht heeft opgedragen, krachtens een arbeidsregeling die normaal gemiddeld per week een aantal uren omvat dat gelijk is aan dat van een volledig lesrooster."},{"id":"e15","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ba2aad478cc481ede5624fe7","quote":"Onder \" begindatum van de arbeidsovereenkomst \" wordt verstaan de datum waarop de arbeidsovereenkomst in werking treedt."},{"id":"e16","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-35f3e7f1003edaec5652d066","quote":"Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1"}],"actor":{"text":"Employers declaring working-time data for employees in the social-security schemes.","evidenceIds":["e3"]},"action":{"text":"Working-time data can be established in hours and/or days and/or periods (art. 2 permits these units; it is not an instruction). For that purpose an hour is one twenty-fourth of a day and/or the comparable time unit used in the company or sector; a day is the calendar day or, for a continuous shift spread over two calendar days, the adjoining parts of both days; a period is the uninterrupted span between a start and an end date within which an event occurs.","evidenceIds":["e1","e2","e10","e11"]},"conditions":[{"text":"According to the Report, working time of full-time workers is stated in days and that of part-time workers in hours and days; the work schedule (art. 8) shows over which days of the week the hours are spread.","evidenceIds":["e4","e5","e7"]},{"text":"Art. 9 defines a full-time worker as (1°) the worker whose normal contractual working time equals the maximum legal working time applicable in the company, (2°) a worker employed under a work scheme under royal decree no. 179 of 30 December 1982 or the Act of 17 March 1987 and CAO no. 42 who is entitled to the reference person's wage, or (3°) certain teachers with a full timetable. The Report on art. 9 restates only 1°.","evidenceIds":["e12","e9","e13","e14"]},{"text":"Art. 3: the start date of the employment contract is the date the contract takes effect; the Report on art. 3 explains this as the date the working relationship begins, whatever the date the contract was concluded.","evidenceIds":["e15","e6"]}],"exceptions":[{"text":"According to the Report, a temporary change in the average weekly working time compensated by catch-up rest days in the schedule is not declared as such; it appears from the schedule declared for the period.","evidenceIds":["e8"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-9ab7cc90974acad637eb8c05, p-3d7e94dbbc22c8ec3682e51b, report on arts. 2 to 11). Art. 2 (p-05cd652aaa4b3a4292c36500) lies outside the package and is cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: a time record that crosses midnight would be one day under this definition for social-security reporting; how Flie groups night shifts for payroll exports is a design choice that the payroll provider must confirm.","LR5 improvement 2026-12-11: the action now states art. 2 as permissive with its hour, day and period definitions; the full-time and start-date conditions now cite operative arts. 9 (p-332ed8e7de355e7016f93c8a) and 3 (p-ba2aad478cc481ede5624fe7), which lie outside the research package and are cited as context, instead of the Report alone.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from working-time-definitions-royal-decree-2001 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: wording about the record's editing history was shortened; no legal content changed."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e16"],"note":"The royal decree of 10 June 2001 is in force from 1 January 2003 (note under art. 70). Justel shows no later amendment of arts. 2, 3 and 9. The other quotes from this decree come from the Report to the King, which was published with it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b

- inputSha256: `8fd8f5ce1407d6788f635b4315e55d1fd2d57ba2f49d687ec881a19993a4c0eb`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-7075ec7f0a738456d2069621 (context), working-time-definitions-royal-decree-2001/p-8f8c9cd6ff9171d075425776 (cited), working-time-definitions-royal-decree-2001/p-0e66122979d603b3a634418c (context), working-time-definitions-royal-decree-2001/p-c2141e9ee0b1ee7942b44545 (context), working-time-definitions-royal-decree-2001/p-02c9c0178dd6473ace0dd9b4 (cited), working-time-definitions-royal-decree-2001/p-05cd652aaa4b3a4292c36500 (context), working-time-definitions-royal-decree-2001/p-7969b13e5276744cd56138c7 (context), working-time-definitions-royal-decree-2001/p-847b83319552133cb977c80f (cited), working-time-definitions-royal-decree-2001/p-9ab7cc90974acad637eb8c05 (context), working-time-definitions-royal-decree-2001/p-1b994f21f1c9887cb802b504 (cited), working-time-definitions-royal-decree-2001/p-35f3e7f1003edaec5652d066 (cited), working-time-definitions-royal-decree-2001/p-21c7c44e016d185fa760d358 (context), working-time-definitions-royal-decree-2001/p-c0522192dfb581fabeba0be0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b","kind":"definition","title":"Royal decree of 10 June 2001: uniform working-time definitions for the employee social-security schemes and contribution collection, applicable to employers and employees under the Act of 27 June 1969, in force 1 January 2003 (arts. 1 and 70)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Inwerkingtreding : 1 januari 2003"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"Publicatie: 31 juli 2001"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-8f8c9cd6ff9171d075425776","quote":"tekstbijwerking tot 09-03-2022"},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"Dit besluit is van toepassing in de volgende regelingen van sociale zekerheid"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"Dit besluit vindt toepassing op de werknemers en werkgevers."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"de zeven takken van het algemene werknemersstelsel (arbeidsongevallen, beroepsziekten, gezinsbijslagen, jaarlijkse vakantie, rust- en overlevingspensioenen, werkloosheid en verplichte verzekering voor geneeskundige verzorging en uitkeringen)."},{"id":"e7","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"het stelsel der zelfstandigen;"},{"id":"e8","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"De eenvormige definiëring strekt zich niet uit tot voormelde regelingen."},{"id":"e9","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-847b83319552133cb977c80f","quote":"Ratione personae strekt onderstaand besluit zich uit tot de werknemers die door een arbeidsovereenkomst verbonden zijn en op wie de wet van 27 juni 1969 toepassing vindt."},{"id":"e10","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-35f3e7f1003edaec5652d066","quote":"Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1"},{"id":"e13","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"De definities inzake arbeidstijdgegevens die voorkomen in de regelingen opgesomd in artikel 1 en niet overeenstemmen met de in dit besluit opgenomen definities, worden met ingang van de inwerkingtreding van dit besluit van rechtswege vervangen door deze definities."},{"id":"e14","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"De Koning kan afwijkingen bepalen op de in dit besluit genomen definities."},{"id":"e15","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-1b994f21f1c9887cb802b504","quote":"Afwijkingen op de in dit besluit genomen definities zijn slechts toegelaten na het met redenen omkleed advies van het Algemeen Coördinatiecomité bij de Kruispuntbank van de sociale zekerheid en van de Nationale Arbeidsraad."},{"id":"e16","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"alsook de derde die in de plaats treedt van de werkgever voor de verplichtingen betreffende de inschrijving, aangifte en betaling van de bijdragen wanneer een gedeelte van het loon door tussenkomst van een derde wordt betaald aan de onder 1° vermelde personen."},{"id":"e17","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-02c9c0178dd6473ace0dd9b4","quote":"Worden voor de toepassing van dit besluit geacht werknemers of werkgevers te zijn en partij te zijn bij een arbeidsovereenkomst, de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969"}],"actor":{"text":"Employers and employees bound by an employment contract to whom the Act of 27 June 1969 on employee social security applies. Also treated as employer: the third party that takes over the registration, declaration and payment duties when part of the wage is paid through it. Also treated as employees or employers bound by an employment contract: persons made subject to the scheme by art. 1, § 1, second paragraph, of that Act (art. 1, § 2).","evidenceIds":["e5","e9","e16","e17"]},"action":{"text":"Working-time data used in the employee social-security schemes and in the levying and collection of their contributions are expressed with the uniform definitions of the decree.","evidenceIds":["e4","e6"]},"exceptions":[{"text":"According to the Report to the King, the self-employed scheme (and overseas social security and social assistance) are outside the uniform definitions.","evidenceIds":["e7","e8"]},{"text":"Art. 69: definitions of working-time data in the schemes listed in art. 1 that do not match the decree's are replaced by operation of law from its entry into force; the King may set derogations from the decree's definitions, only after the reasoned advice of the General Coordination Committee at the Crossroads Bank for Social Security and of the National Labour Council. Whether any such derogation exists was not checked.","evidenceIds":["e13","e14","e15"]}],"timing":[{"text":"Published 31 July 2001; in force 1 January 2003 (date set by royal decree of 5 November 2002); archived text updated to 9 March 2022.","evidenceIds":["e1","e2","e3","e10"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-8f8c9cd6ff9171d075425776 title, p-847b83319552133cb977c80f report on art. 1). Art. 1 (p-02c9c0178dd6473ace0dd9b4) and art. 70 (p-35f3e7f1003edaec5652d066) lie outside the package and are cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","RSZ guidance, not a condition of the decree (DmfA instructions 2026/4, source rsz-dmfa-working-time-codification, passage p-d5e68ef6): for the quarterly declaration the working-time data are grouped into codes, the components of a code are added together, and a day or period is declared under one code only.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026 follow-up: the RSZ instructions on the codification of working-time data are archived as rsz-dmfa-working-time-codification (instructions 2026/4, guidance, not law) and were read. For Flie: absence and time categories exported to a payroll provider could be labelled with these definitions, but the DmfA codes group several definitions (code 1 alone covers normal work, guaranteed-wage absences, public holidays and paid technical breakdown), so a one-to-one mapping from a Flie category to a code does not exist and the payroll provider decides the declaration.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","LR5 improvement 2026-12-11: art. 69 (p-1b994f21f1c9887cb802b504, outside the research package, cited as context) was added as an exception.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from working-time-definitions-royal-decree-2001 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the assimilated persons of art. 1, § 2, were added, a quotation was completed and guidance was moved out of the conditions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e10","e1"],"note":"The royal decree of 10 June 2001 is in force from 1 January 2003 (note under art. 70 and Justel header). Justel shows no later amendment of arts. 1 and 69. The other quotes from this decree come from the Report to the King, which was published with it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8

- inputSha256: `f2ce869a09a124f5c06f0d8399f59de6b2b94234d35b5320789b4d314cb0c9f9`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-f6f4b9a26ef103030c9e2bb1 (context), working-time-definitions-royal-decree-2001/p-299dd06ab047d426246b020a (cited), working-time-definitions-royal-decree-2001/p-b5ec3f819ddf83464bb3c20c (context), working-time-definitions-royal-decree-2001/p-6ee9a9d11cedd3aa16bafe17 (context), working-time-definitions-royal-decree-2001/p-ebf5eac054d4e8cd8e2d0e45 (cited), working-time-definitions-royal-decree-2001/p-44ecc03c887f0a7defe74706 (context), nar-cao-103-ter-time-credit-2016/p-9e7b6fa983e68e72bbc3621e (context), nar-cao-103-ter-time-credit-2016/p-6590c246d1289ad4bc439c76 (cited), nar-cao-103-ter-time-credit-2016/p-c09bef9f41c4e620185f7067 (context), nar-cao-103-ter-time-credit-2016/p-b7918bd69837e98f0fb8cee1 (context), nar-cao-103-ter-time-credit-2016/p-bb2392f458b69b0f5e03c7fd (cited), nar-cao-103-ter-time-credit-2016/p-878c7a2f4491f14db9f834b4 (context), nar-cao-103-ter-time-credit-2016/p-c0035d9d8d96efa7e0ce0f83 (cited), nar-cao-103-ter-time-credit-2016/p-96092f50b423e70841d9f9ab (cited), nar-cao-103-ter-time-credit-2016/p-cc612d4201ccec59adf1ebc0 (cited), nar-cao-103-ter-time-credit-2016/p-4a468ba7561632d622f9115d (context), nar-cao-103-ter-time-credit-2016/p-cc90467a45925ffb3c1032ca (cited), nar-cao-103-ter-time-credit-2016/p-1cac6f71d59588c1525e0e37 (context), nar-cao-103-4-time-credit-2018/p-eec6c1dd88caea9bc5a7e7cf (context), nar-cao-103-4-time-credit-2018/p-ca5678f62b5e2a07fbfe4e76 (cited), nar-cao-103-4-time-credit-2018/p-9b73c7bfd9c6ec3c3d235937 (context), nar-cao-103-7-time-credit-2025/p-f47d47ecc07b1fc2c0b46f74 (context), nar-cao-103-7-time-credit-2025/p-32b465a5cd8b5d24dc2b4989 (cited), nar-cao-103-7-time-credit-2025/p-2449bae6abd94feee0f54343 (context), nar-cao-103-7-time-credit-2025/p-e163678376f4b668ef142113 (context), nar-cao-103-7-time-credit-2025/p-911c62e57844221cc6989c19 (cited), nar-cao-103-7-time-credit-2025/p-50a5c30e4fa5c56bda77ad12 (context), nar-cao-103-ter-time-credit-2016/p-f4d6fa10f89883e8a12febf7 (context), nar-cao-103-ter-time-credit-2016/p-43f08295d7bfd743192173f0 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8","kind":"definition","title":"Royal decree of 10 June 2001 art. 62: partial career break is the temporary reduction of work under the career-break rules of the Recovery Act of 22 January 1985, CAO no. 56 and related decrees, for which an interruption allowance can be paid","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-299dd06ab047d426246b020a","quote":"Onder \" gedeeltelijke beroepsloopbaanonderbreking \" wordt verstaan de tijdelijke vermindering van de arbeidsprestaties, waarop de werknemer recht heeft krachtens hoofdstuk IV, afdeling V, onderafdeling 3"},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-299dd06ab047d426246b020a","quote":"de collectieve arbeidsovereenkomst nr. 56 tot instelling van een beperkt recht op onderbreking van de beroepsloopbaan"},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-299dd06ab047d426246b020a","quote":"het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loopbaanonderbreking voor bijstand of verzorging van een zwaar ziek gezins- of familielid."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-299dd06ab047d426246b020a","quote":"<KB 2002-11-05/43, art. 7, 002; Inwerkingtreding : 01-01-2003>"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"\" gedeeltelijke beroepsloopbaanonderbreking \" (artikel 62)."},{"id":"e6","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-ebf5eac054d4e8cd8e2d0e45","quote":"waarvoor een onderbrekingsuitkering kan toegekend worden"},{"id":"e7","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-6590c246d1289ad4bc439c76","quote":"Artikel 3 van de collectieve arbeidsovereenkomst nr. 103 wordt"},{"id":"e8","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-6590c246d1289ad4bc439c76","quote":"trekking tot het ongemotiveerd tijdskrediet van onderhavige collectieve arbeidsovereenkomst"},{"id":"e9","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-bb2392f458b69b0f5e03c7fd","quote":"het recht op uitkeringen, dat geregeld wordt in het koninklijk besluit, en het recht op afwezig-"},{"id":"e10","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-bb2392f458b69b0f5e03c7fd","quote":"heid voor zorgmotieven, dat geregeld wordt bij collectieve arbeidsovereenkomst;"},{"id":"e11","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-96092f50b423e70841d9f9ab","quote":"vermindering van de arbeidsprestaties ingevolge de herstelwet van 22 januari 1985"},{"id":"e12","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-96092f50b423e70841d9f9ab","quote":"ties met motief, ingevolge de artikelen 100 en 102 van de herstelwet van 22 januari"},{"id":"e13","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc90467a45925ffb3c1032ca","quote":"de arbeidsprestaties tot een halftijdse betrekking in werking treedt en uiterlijk op 1 april 2017."},{"id":"e14","sourceId":"nar-cao-103-4-time-credit-2018","passageId":"p-ca5678f62b5e2a07fbfe4e76","quote":"voor dat zorgmotief, geregeld door de collectieve arbeidsovereenkomst, in over-"},{"id":"e15","sourceId":"nar-cao-103-4-time-credit-2018","passageId":"p-ca5678f62b5e2a07fbfe4e76","quote":"eenstemming te brengen met het recht op de uitkeringen, geregeld door het koninklijk be-"},{"id":"e16","sourceId":"nar-cao-103-7-time-credit-2025","passageId":"p-32b465a5cd8b5d24dc2b4989","quote":"12 december 2001 tot uitvoering van hoofdstuk IV van de wet van 10 augustus 2001 betref-"},{"id":"e17","sourceId":"nar-cao-103-7-time-credit-2025","passageId":"p-32b465a5cd8b5d24dc2b4989","quote":"koord, de voorwaarden van het bijkomend recht op onderbrekingsuitkeringen aanpast;"},{"id":"e18","sourceId":"nar-cao-103-7-time-credit-2025","passageId":"p-911c62e57844221cc6989c19","quote":"Zij treedt in werking op 1 januari 2026 voor aanvragen die vanaf 1 januari 2026 bij de werkge-"},{"id":"e19","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-c0035d9d8d96efa7e0ce0f83","quote":"§ 1 Op de maximumduur van de 51 of 36 maanden tijdskrediet met motief als bedoeld in"},{"id":"e20","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-96092f50b423e70841d9f9ab","quote":"De eerste 12 maanden\nvan het tijdskrediet of loopbaanonderbreking zonder motief dat al werd genomen in vol-\ntijds equivalenten worden niet aangerekend."},{"id":"e21","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-96092f50b423e70841d9f9ab","quote":"worden proportioneel verrekend."},{"id":"e22","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-96092f50b423e70841d9f9ab","quote":"den in kalendermaanden verrekend."},{"id":"e23","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc612d4201ccec59adf1ebc0","quote":"§ 2. Op de maximumduur van 51 of 36 maanden tijdskrediet, als bedoeld in artikel 4, wor-\nden niet in mindering gebracht de perioden van schorsing of vermindering van de ar-\nbeidsprestaties ingevolge:"},{"id":"e24","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc612d4201ccec59adf1ebc0","quote":"het koninklijk besluit van 22 maart 1995 inzake palliatief verlof"},{"id":"e25","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc612d4201ccec59adf1ebc0","quote":"de collectieve arbeidsovereenkomst nr. 64 van 29 april 1997 tot instelling van een\nrecht op ouderschapsverlof;"},{"id":"e26","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc612d4201ccec59adf1ebc0","quote":"het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouder-\nschapsverlof in het kader van de onderbreking van de beroepsloopbaan;"},{"id":"e27","sourceId":"nar-cao-103-ter-time-credit-2016","passageId":"p-cc612d4201ccec59adf1ebc0","quote":"het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loop-\nbaanonderbreking voor bijstand of verzorging van een zwaar ziek gezins- of familie-\nlid."},{"id":"e28","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-299dd06ab047d426246b020a","quote":"het koninklijk besluit van 29 oktober 1997"}],"actor":{"text":"Employers of a worker who reduces working time under a career-break right.","evidenceIds":["e1"]},"action":{"text":"Declare as partial career break the temporary reduction of work to which the worker is entitled under the listed career-break rules (Recovery Act of 22 January 1985, Act of 26 July 1996, CAO no. 56, parental leave decree of 29 October 1997, decree of 10 August 1998 on care for a seriously ill relative).","evidenceIds":["e1","e2","e3"]},"conditions":[{"text":"According to the Report, arts. 61 and 62 cover working time not borne by unemployment insurance but for which an interruption allowance can be granted.","evidenceIds":["e5","e6"]},{"text":"Time credit and career reduction under National Labour Council agreement no. 103 rest on two texts: the agreement gives the right to be absent or to reduce work, and the royal decree of 12 December 2001 implementing chapter IV of the Act of 10 August 2001 governs the allowance, which agreement no. 103/7 calls 'onderbrekingsuitkeringen'. Neither that Act nor that decree is among the bases art. 62 lists by name. Agreement no. 103 ter repealed time credit without a reason (art. 3 of no. 103).","evidenceIds":["e1","e2","e3","e9","e10","e14","e15","e16","e17","e7","e8"]},{"text":"Agreement no. 103, in its art. 7 as replaced by no. 103 ter, counts periods of suspension or reduction of work under the Recovery Act of 22 January 1985 (arts. 100 and 102) against the maximum duration of time credit with a reason, as periods under a scheme other than the agreement's own: periods without a reason proportionally, periods with a reason in calendar months. The first 12 months of time credit or career break without a reason, in full-time equivalents, are not counted (§ 1).","evidenceIds":["e11","e12","e19","e20","e21","e22"]},{"text":"Under art. 7, § 2 of agreement no. 103 (as replaced by no. 103 ter) palliative leave (royal decree of 22 March 1995), parental leave (agreement no. 64 and royal decree of 29 October 1997) and leave to assist or care for a seriously ill household or family member (royal decree of 10 August 1998) are not deducted from the maximum duration of time credit. The last two royal decrees are also bases of partial career break under art. 62.","evidenceIds":["e23","e24","e25","e26","e27","e3","e28"]}],"timing":[{"text":"Last amended by royal decree of 5 November 2002 with effect from 1 January 2003.","evidenceIds":["e4"]},{"text":"Agreement no. 103 ter of 20 December 2016 took effect when the amending royal decree did and at the latest on 1 April 2017; no. 103/7 of 21 October 2025 applies to requests submitted to the employer from 1 January 2026.","evidenceIds":["e13","e18"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-299dd06ab047d426246b020a). Research package rq-aab06618621564e72f7a608365cdb8d6 (p-ebf5eac054d4e8cd8e2d0e45, report on arts. 51 to 68).","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022). The extraction replaces some characters with placeholders.","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","9 December 2026, later saved texts: National Labour Council agreement no. 103 of 27 June 2012 on time credit, career reduction and landing jobs was read in its coordination with no. 103bis (nar-cao-103-time-credit-coordinated) and in the amending agreements saved later: no. 103 ter of 20 December 2016, no. 103/4 of 29 January 2018, no. 103/5 of 7 October 2020, no. 103/6 of 27 September 2022 (in force 1 October 2022) and no. 103/7 of 21 October 2025 (all CAO, registry VERIFIED; no coordinated text after no. 103bis is saved, so the current wording of an article has to be put together from the amendments). They settle that time credit is a scheme of its own: the right to absence comes from the agreement, the allowance from the royal decree of 12 December 2001 implementing chapter IV of the Act of 10 August 2001, and art. 7 of the agreement (replaced by no. 103 ter; the earlier wording is at p-e81351336c195d8909f87164 of the coordinated text) treats suspension or reduction under arts. 100 and 102 of the Recovery Act as periods under another scheme, and its § 2 leaves palliative leave, parental leave and leave to care for a seriously ill relative out of the deduction. Art. 62 of the decree names the Recovery Act sub-sections 3 and 3bis, the Act of 26 July 1996, agreement no. 56 and two royal decrees; it names neither agreement no. 77bis or no. 103, nor the Act of 10 August 2001 or the decree of 12 December 2001, and its list was last changed in 2002. They do not settle whether a career reduction under agreement no. 103 is nevertheless a 'partial career break' in the sense of art. 62: that depends on whether chapter IV of the Act of 10 August 2001 sits in the Recovery Act sub-sections the article cites, and neither that Act, nor those sub-sections, nor the decree of 12 December 2001 is saved. Art. 62 itself is the definition; the conditions on agreement no. 103 describe that agreement and are context, not part of the definition. The saved RSZ working-time codification (rsz-dmfa-working-time-codification, not law) does not mention time credit, and the RVA information sheet on the C4 certificate (rva-infosheet-e14-c4-unemployment-certificate, guidance, not law) names 'tijdskrediet of loopbaanonderbreking' side by side without saying how a reduction is declared to the RSZ, so the declaration stays open. Agreement no. 103/7 also gives a landing job from 55 with 25 years of career to workers of an employer under the joint committee for construction who hold an occupational physician's certificate that they can no longer continue their activity (new art. 8, § 3, d); this is noted for the construction audience and not analysed here.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: a worker on partial career break has fewer planned hours; Flie could hold the reduced schedule but not the allowance.","Research proposition read against the saved texts, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-01-01","evidenceIds":["e18","e13","e4"],"note":"Latest start among the parts the record uses: agreement no. 103/7 on time credit, for requests to the employer from 1 January 2026. The definition of partial career break itself (art. 62 of the royal decree of 10 June 2001) has this wording since 1 January 2003, and art. 7 of agreement no. 103 since 1 April 2017 at the latest, so the main rule applied well before the date used here."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-83dfe980-c30e-483e-b95a-086a252d2f25

- inputSha256: `dfc20400731ce7d0c1b4af4ed29541f8c596dac869c5bfc658820b0821ae7d64`
- dependencyDigests: `{}`
- passages: working-time-definitions-royal-decree-2001/p-a331e187f5534daea7832beb (context), working-time-definitions-royal-decree-2001/p-78fab3dd20fbb2c9120fbab0 (cited), working-time-definitions-royal-decree-2001/p-e51c226f33daf4fc40a64a83 (cited), working-time-definitions-royal-decree-2001/p-9ab7cc90974acad637eb8c05 (context), working-time-definitions-royal-decree-2001/p-3d7e94dbbc22c8ec3682e51b (cited), working-time-definitions-royal-decree-2001/p-dbe47cd5b70a99de4907cc79 (context), working-time-definitions-royal-decree-2001/p-13c143207afd57d27809decd (cited), working-time-definitions-royal-decree-2001/p-b1cad0f7818ebb8c9a53a793 (cited), working-time-definitions-royal-decree-2001/p-eca7d7ddde11eee40b17c6e8 (context), working-time-definitions-royal-decree-2001/p-1b994f21f1c9887cb802b504 (context), working-time-definitions-royal-decree-2001/p-35f3e7f1003edaec5652d066 (cited), working-time-definitions-royal-decree-2001/p-21c7c44e016d185fa760d358 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-83dfe980-c30e-483e-b95a-086a252d2f25","kind":"definition","title":"Royal decree of 10 June 2001 art. 12: 'normal actual work' is contractual work paid at the normal wage, excluding extra work with or without catch-up rest under arts. 13 to 15","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-78fab3dd20fbb2c9120fbab0","quote":"Onder \" normale werkelijke arbeid \" wordt verstaan het verrichten van prestaties zoals voorzien in de arbeidsovereenkomst, waarvoor normaal loon verschuldigd is, met uitzondering van de in de artikelen 13, 14 en 15 bedoelde prestaties."},{"id":"e2","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Met \" normale werkelijke arbeid \" wordt bedoeld : prestaties die geen aanleiding geven tot overloon, noch tot inhaalrust."},{"id":"e3","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Meerprestaties daarentegen worden hier gedefinieerd als zijnde de prestaties die aanleiding geven tot overloon en/of inhaalrust."},{"id":"e4","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Niettemin wordt voorgesteld dat de werkgever in dit geval toch aangifte doet van deze meerprestaties"},{"id":"e5","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-3d7e94dbbc22c8ec3682e51b","quote":"Op het moment van het risico moeten de betrokken sectoren kunnen nagaan voor hoeveel arbeidstijd de betrokkene nog ten laste is van de werkgever."},{"id":"e24","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-e51c226f33daf4fc40a64a83","quote":"Onder \" meerprestaties zonder inhaalrust \" wordt verstaan het verrichten van prestaties in toepassing van de artikelen 26, § 1, 1° en 2°, en 26bis, § 2bis, van de arbeidswet van 16 maart 1971, waarvoor overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet."},{"id":"e25","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-13c143207afd57d27809decd","quote":"Onder \" meerprestaties mits inhaalrust \" wordt verstaan het verrichten van prestaties in toepassing van de artikelen 22, 3°, 24, 25 en 26, § 1, 3°, en § 2, van de arbeidswet van 16 maart 1971, waarvoor overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet."},{"id":"e26","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-b1cad0f7818ebb8c9a53a793","quote":"Onder \" andere meerprestaties mits inhaalrust \" wordt verstaan het verrichten van prestaties in toepassing van de artikelen 20, 20bis, 22, 1° en 2°, en 23 van de arbeidswet van 16 maart 1971, waarvoor geen overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet."},{"id":"e27","sourceId":"working-time-definitions-royal-decree-2001","passageId":"p-35f3e7f1003edaec5652d066","quote":"Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1"}],"actor":{"text":"Employers declaring working-time data for social security.","evidenceIds":["e1"]},"action":{"text":"Classify as 'normal actual work' the work provided for in the employment contract for which the normal wage is due, excluding the extra work defined in arts. 13, 14 and 15.","evidenceIds":["e1"]},"conditions":[{"text":"Extra work is work giving rise to overtime pay and/or catch-up rest (Report to the King).","evidenceIds":["e2","e3"]},{"text":"Art. 13, extra work without catch-up rest: work under Labour Act arts. 26, § 1, 1° and 2°, and 26bis, § 2bis, for which overtime pay is due under art. 29 of that Act.","evidenceIds":["e24"]},{"text":"Art. 14, extra work with catch-up rest: work under Labour Act arts. 22, 3°, 24, 25 and 26, § 1, 3°, and § 2, for which overtime pay is due under art. 29 of that Act.","evidenceIds":["e25"]},{"text":"Art. 15, other extra work with catch-up rest: work under Labour Act arts. 20, 20bis, 22, 1° and 2°, and 23, for which no overtime pay is due under art. 29 of that Act.","evidenceIds":["e26"]},{"text":"The Report proposes that the employer also declares extra work under arts. 14 and 15, so that the sectors can see how much working time is still at the employer's charge when a risk occurs.","evidenceIds":["e4","e5"]}],"limitations":["Research package rq-8d33ec191640bdf194a54664130a5145 (p-78fab3dd20fbb2c9120fbab0, p-3d7e94dbbc22c8ec3682e51b). Arts. 13 to 15 (p-e51c226f33daf4fc40a64a83, p-13c143207afd57d27809decd, p-b1cad0f7818ebb8c9a53a793) lie outside the package and are cited as context.","Archived Justel consolidated text of the royal decree of 10 June 2001 on uniform definitions of working-time data for social security (working-time-definitions-royal-decree-2001, LEGISLATION, registry VERIFIED; Justel header: published 31 July 2001, in force 1 January 2003, text updated to 9 March 2022).","The decree defines working-time data for the employee social-security schemes (art. 1); it does not by itself create a right to leave or wage or a duty on the employer. The laws it cites were not read here unless stated.","The Report to the King (Verslag aan de Koning) is published with the decree on the Justel page; it explains the 2001 text and is not itself a normative provision. Its article references follow the original 2001 numbering (for example art. 24, the waiting day, repealed in 2016, and paternity leave cited as art. 34).","The working-time rules themselves are in their own records: overtime pay (Labour Act art. 29, §§ 1-2) in lk-09806f46-470f-4bb7-a006-ce4ceb6e07c5, its conversion into rest (art. 29, § 4) in lk-87c586d0-25f8-400c-b930-b7d4cfa1e6e3, voluntary overtime (art. 25bis) in lk-fc876204-834e-4308-a492-f7c53de4dfde, and the construction scheme of royal decree no. 213, art. 7, § 1, with its limits of 180 hours a year and one and a half hours a day, in lk-23560af8-4e3f-4cb3-9bfb-c9de7e21f77e.","Arts. 13 to 15 do not mention art. 25bis of the Labour Act or royal decree no. 213, and art. 15 lists arts. 20, 20bis, 22, 1° and 2°, and 23 but not arts. 20bis/1, 20ter and 20quater. How voluntary overtime, extra hours under royal decree no. 213 and work under those regimes are classified for the declaration is not stated in the decree and stays unknown.","9 December 2026, archived texts: according to docs/texts-to-download.md, Justel's page of the royal decree of 10 June 2001 was retrieved again on 9 December 2026 and is still updated only to 9 March 2022, so the archived copy is Justel's latest consolidated version; an amendment that Justel has not yet consolidated cannot be excluded.","For Flie: approved hours could be split into normal and extra work in exports, but whether an hour is overtime, and with or without catch-up rest, is decided under the Labour Act, PC 124 agreements and the payroll provider, not by this definition.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-1971, royal-decree-213-1983 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the record now states only arts. 12 to 15 of the decree; the rules of the Labour Act and royal decree no. 213 are linked instead of restated."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2003-01-01","evidenceIds":["e27"],"note":"The royal decree of 10 June 2001 is in force from 1 January 2003 (note under art. 70). Justel shows no later amendment of arts. 12 to 15. The other quotes from this decree come from the Report to the King, which was published with it."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### work-rules-act-1965 p-70c79e3e4807ca3e0aedd08a (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac)

```text
Art. 10. (§ 1.) Het arbeidsreglement mag ook alle andere bepalingen bevatten, waarover de werkgever en de werknemers een akkoord gesloten hebben, onverminderd de geldende wettelijke bepalingen. <W 2006-07-20/39, art. 245, 016; Inwerkingtreding : 28-07-2006>
De bepalingen van een arbeidsreglement die de regeling van individuele geschillen aan scheidsrechters toevertrouwen zijn evenwel nietig.). <W 005-12-1968, art. 65>
(§ 2. Het arbeidsreglement kan de periodes vermelden tijdens dewelke de werknemer, op vraag van de werkgever, al dan niet telewerk mag verrichten als bedoeld in de collectieve arbeidsovereenkomst betreffende het telewerk, gesloten in de schoot van de Nationale Arbeidsraad of bij reglementaire bepalingen die zijn vastgesteld conform artikel 119.1, § 2, tweede lid, van de wet van 3 juli 1978 betreffende arbeidsovereenkomsten.) <W 2006-07-20/39, art. 245, 016; Inwerkingtreding : 28-07-2006>
Afdeling 3. - Opstellen en wijzigen van het arbeidsreglement.
```

### work-rules-act-1965 p-6351960701595729fabbfa77 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3)

```text
Art. 11.Ingeval er een ondernemingsraad bestaat, stelt deze het reglement op en brengt de wijzigingen in een bestaand reglement aan.
De leden van de ondernemingsraad hebben het recht, aan de ondernemingsraad ontwerpen van reglement of van wijziging in een bestaand reglement voor te stellen.
Deze ontwerpen worden door de werkgever aan elk lid van de ondernemingsraad medegedeeld.
Zij worden bovendien tegelijk ter kennis van de werknemers gebracht door aanplakking op een zichtbare en toegankelijke plaats binnen de onderneming.
Deze ontwerpen worden door toedoen van de voorzitter op de agenda geplaatst van de ondernemingsraad, die ten vroegste vijftien dagen en uiterlijk dertig dagen na de dag van de aanplakking wordt bijeengeroepen.
Bij gebreke van overeenstemming in de ondernemingsraad over bepalingen van het reglement, wordt het desbetreffende geschil uiterlijk vijftien dagen na de dag van de vergadering van de ondernemingsraad, waarop het gebrek aan overeenstemming definitief is vastgesteld, door de voorzitter ter kennis gebracht van de ambtenaar door de Koning aangewezen krachtens artikel 21. Deze tracht binnen een termijn van dertig dagen de uiteenlopende standpunten te verzoenen.
Indien hij daarin niet slaagt, wordt het geschil binnen vijftien dagen na het proces-verbaal van niet-verzoening, door de voorzitter van de ondernemingsraad bij het bevoegde paritair comité aanhangig gemaakt.
Tijdens een eerstvolgende vergadering doet het paritair comité een laatste verzoeningspoging.
Indien het daarin niet slaagt, wordt het geschil door het paritair comité beslecht. Zijn beslissing is enkel geldig wanneer zij ten minste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen. [1 Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.]1
Indien er voor een bedrijfstak geen paritair comité bestaat, maakt de Minister, tot wiens bevoegdheid de arbeid behoort en die door de voorzitter van de ondernemingsraad van het geschil in kennis is gesteld, de zaak aanhangig bij de Nationale Arbeidsraad.
Deze wijst, ten einde uitspraak te doen over het geschil, het paritair comité aan, waaronder de ondernemingen ressorteren die een soortgelijke activiteit hebben.
Binnen acht dagen na de uitspraak wordt de beslissing van het paritair comité door de secretaris ter kennis gebracht van de werkgever en van ieder lid van de ondernemingsraad.
Het arbeidsreglement dat berust op een akkoord of dat eventueel ingevolge een beslissing van het paritair comité gewijzigd is, treedt vijftien dagen na de datum van het akkoord of van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld.
----------
(1)<W 2026-05-18/10, art. 3, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-a063ae74e768efe03f789929 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 12.Wanneer er geen ondernemingsraad bestaat, wordt elk ontwerp van reglement of van wijziging in een bestaand reglement opgesteld door de werkgever, die het door aanplakking ter kennis van de werknemers moet brengen.
Elke werknemer kan bovendien een afschrift van de tekst van dat ontwerp ontvangen.
(Gedurende een termijn van vijftien dagen te rekenen van de dag van de aanplakking, houdt de werkgever een register ter beschikking van de werknemers waarin zij, individueel of door toedoen van een personeelsafvaardiging of door toedoen van de vakbondsafvaardiging, hun opmerkingen kunnen optekenen.
Gedurende dezelfde termijn van vijftien dagen kunnen de werknemers of hun afgevaardigden bedoeld in het vorige lid, hun opmerkingen ook bij een behoorlijk ondertekend schrijven toezenden aan de ambtenaar door de Koning aangewezen krachtens artikel 21. Hun naam mag niet medegedeeld of ruchtbaar gemaakt worden.) <W 1994-12-21/31, art. 82, 1°, 008; Inwerkingtreding : 02-01-1995>
Zodra die termijn is verstreken, zendt de werkgever het register ter inzage aan de voornoemde ambtenaar.
Indien hem geen enkele opmerking is medegedeeld en indien in het register geen enkele opmerking voorkomt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de vijftiende dag na die van de aanplakking in werking.
Indien hem opmerkingen zijn medegedeeld of indien in het register opmerkingen van de werknemers voorkomen doet hij deze binnen vier dagen kennen aan de werkgever, die ze door aanplakking ter kennis van de werknemers brengt. Deze ambtenaar tracht binnen een termijn van dertig dagen de uiteenlopende standpunten te verzoenen.
Indien hij daarin slaagt, treedt het nieuwe reglement of de wijziging in het bestaande reglement de achtste dag na die van de verzoening in werking.
(Indien hij daarin niet slaagt, zendt de door de Koning aangewezen ambtenaar onmiddellijk een afschrift van het proces-verbaal van niet-verzoening over aan de Voorzitter van het bevoegd paritair comité. Voor de ondernemingen die gewoonlijk gemiddeld minder dan 50 werknemers tewerkstellen en die geen vakbondsafvaardiging hebben opgericht, moet deze ambtenaar in het proces-verbaal van niet-verzoening, indien het geschil betrekking heeft op de toepassing van de afwijking bedoeld in artikel 20bis of op de verlenging van de referentieperiode van een trimester, bedoeld in artikel 26bis van de arbeidswet van 16 maart 1971, melding maken enerzijds van de door de werkgever aangevoerde motieven die de invoering van deze afwijking of van deze verlenging rechtvaardigen en van de door de werkgever vermelde positieve gevolgen voor de werkgelegenheid of voor de vermindering van de periodes van volledige schorsing van de uitvoering van de arbeidsovereenkomst en van de regeling van gedeeltelijke arbeid geregeld door of krachtens artikel 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomst, en anderzijds van de opmerkingen van de werknemers die hetzij opgetekend zijn in dat register van de opmerkingen, hetzij hem rechtstreeks toegezonden zijn, hetzij gemaakt zijn tijdens de verzoeningspogingen betreffende deze afwijkingen of deze verlenging.) <W 1994-12-21/31, art. 82, 2°, 008; Inwerkingtreding : 02-01-1995>
Tijdens een eerstvolgende vergadering doet het paritair comité een laatste verzoeningspoging.
Indien het daarin niet slaagt, wordt het geschil door het paritair comité beslecht. Zijn beslissing is enkel geldig wanneer zij tenminste 75 pct. der stemmen door ieder der partijen uitgebracht, heeft bekomen. [1 Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.]1
(Indien voor een bedrijfstak geen paritair comité bestaat, maakt de door de Koning aangewezen ambtenaar de zaak aanhangig bij de Nationale Arbeidsraad.) <W 1994-12-21/31, art. 82, 3°, 008; Inwerkingtreding : 02-01-1995>
Deze wijst, ten einde uitspraak te doen over het geschil, het paritair comité aan waaronder de ondernemingen ressorteren die een soortgelijke activiteit hebben.
Binnen acht dagen na de uitspraak wordt de beslissing van het paritair comité door de secretaris ter kennis gebracht van de werkgever.
Het arbeidsreglement dat eventueel is gewijzigd ingevolge een beslissing van het paritair comité, treedt vijftien dagen na de datum van de beslissing in werking, tenzij een andere datum voor de inwerkingtreding is vastgesteld.
----------
(1)<W 2026-05-18/10, art. 4, 032; Inwerkingtreding : 01-06-2026>
```

### labour-act-2026-05-18 p-d7136951964ac595320683ee (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 2. In artikel 6, § 1, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, laatstelijk gewijzigd bij de wet van 3 oktober 2022, wordt het eerste lid vervangen als volgt:
"hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur."
Onderafdeling 2. - Invoering van de uurroosters in het arbeidsreglement
```

### labour-act-2026-05-18 p-1b288f306174d95be2235327 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 3. In dezelfde wet wordt artikel 11, negende lid, aangevuld met de volgende zinnen:
"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.".
```

### labour-act-2026-05-18 p-01bfd71e158239e41c9a7a2a (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 4. In dezelfde wet wordt wordt artikel 12, elfde lid, aangevuld met de volgende zinnen:
"Wanneer het ontwerp van wijziging van het bestaand arbeidsreglement betrekking heeft op een uitbreiding van het vastgestelde kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, of op de invoering van een uurrooster dat zich buiten dit kader situeert, is zijn beslissing evenwel geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen. Als in het bestaand arbeidsreglement geen kader van de gewone arbeidstijd, als bedoeld in artikel 6, § 1, 1°, eerste lid, is vastgesteld en het ontwerp van wijziging van dit arbeidsreglement betrekking heeft op de invoering van een uurrooster, is zijn beslissing eveneens geldig wanneer zij de stemmen van minstens alle aanwezige vertegenwoordigers van één representatieve werkgeversorganisatie en van minstens alle aanwezige vertegenwoordigers van één representatieve werknemersorganisatie heeft bekomen.".
Afdeling 2. - Wijziging van de minimale wekelijkse arbeidsduur
```

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### work-rules-act-1965 p-32bab221b13f5525e0fd6f06 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6)

```text
Art. 13. Het reglement en de wijzigingen in het bestaande reglement worden gedagtekend en ondertekend door de werkgever.
Ingeval artikel 11 wordt toegepast, draagt het reglement of de wijziging in het bestaande reglement ook de handtekening van ten minste twee leden van de ondernemingsraad, die de werknemers vertegenwoordigen.
Het reglement of de wijziging in het bestaande reglement moet het attest bevatten van de regelmatige raadpleging der werknemers.
```

### work-rules-act-1965 p-14934ed1853f7af5150a274c (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6)

```text
Art. 14.De in de artikelen 11, 12 en 13 voorgeschreven regels zijn niet verbindend:
1° wanneer het gaat om een tijdelijke wijziging van de reglementsbepalingen betreffende de aanvang en het einde van de gewone arbeidsdag, alsmede de rusttijden en zulks ingevolge een afwijking van de bij de wetgeving op de arbeidsduur vastgelegde algemene arbeidsregeling.
De werkgever die gebruik maakt van de bij 1° hierboven bedoelde afwijking, moet ten minste vierentwintig uur vooraf bij een in de lokalen van de inrichting aangeplakt bericht de betrokken werknemers in kennis stellen van de wijziging der regeling.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de wijziging der regeling waarop het betrekking heeft.
2° in geval van wijziging in de reglementsbepalingen betreffende:
a) de organisatie van de geneeskundige, farmaceutische en verplegingsdienst waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
b) de naam en het adres van de kas voor gezinsbijslag waarbij de werkgever is aangesloten;
c) de naam en het adres van de verlofkas waarbij de werkgever is aangesloten;
d) de naam en het adres van de verzekeringsmaatschappij of van de gemeenschappelijke kas waarbij de werkgever is aangesloten voor de schadeloosstelling van arbeidsongevallen;
e) het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers;
f) de naam van het hoofd van de dienst voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
g) de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
h) de namen van de leden van de ondernemingsraad;
i) de namen van de leden van de syndicale afvaardiging;
j) de naam van de geneesheer (geneesheren), belast met de geneeskundige, farmaceutische en verplegingsdienst, waar de door een arbeidsongeval getroffene zich moet laten verzorgen;
k) de naam en het adres van de met de farmaceutische dienst belaste apothekers en van het ziekenhuis of van de kliniek waar de door een arbeidsongeval getroffene zich zal moeten laten verzorgen wanneer zijn toestand het vereist;
l) de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
m) de plaats waar de volgens hetzelfde reglement vereiste verbandkist zich bevindt;
n) de organisatie van de bij datzelfde reglement voorgeschreven medische diensten en vaccinaties;
o) de dagen ter vervanging van de feestdagen;
```

### work-rules-act-1965 p-0397a79e945492870dc25f2a (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
p) (de duur van de jaarlijkse vakantie alsook de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake en de data van de jaarlijkse collectieve vakantie.) <W 2000-08-12/62, art. 200, 013; Inwerkingtreding : 10-09-2000>
(q) [3 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijnen waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]3
r) [4 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]4
[2 s) de elementen bedoeld in artikel 32noniesdecies van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers bij de uitvoering van hun werk.]2
(t) de informatie rond het bestaan van een uitgangscontrole in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende de diefstalpreventie en de uitgangscontroles van werknemers bij het verlaten van de onderneming of de werkplaats, en de aanwijzing van de bewakingsonderneming(en) of de interne bewakingsdienst(en) die met die controle belast zijn.) <W 2006-12-27/32, art. 203, 017; Inwerkingtreding : 07-01-2007>
(u) de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie.) <W 2007-06-03/81, art. 25, 020; Inwerkingtreding : 02-08-2007>
[1 v) de door de werkgever, in het kader van de collectieve arbeidsovereenkomst gesloten in de Nationale Arbeidsraad betreffende het voeren van een preventief alcohol en drugbeleid in de onderneming, vastgestelde uitgangspunten en doelstellingen van het alcohol- en drugbeleid in de onderneming en de beleids- of intentieverklaring voor het beleid;]1
[5 3° in geval van invoeging of wijziging van de in artikel 6, § 1, 10°, c) bedoelde vermelding in het arbeidsreglement.]5
----------
(1)<W 2009-05-06/03, art. 59, 021; Inwerkingtreding : 29-05-2009>
(2)<W 2014-02-28/21, art. 33, 024; Inwerkingtreding : 01-09-2014>
(3)<W 2022-10-07/09, art. 16, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 17, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2023-07-17/08, art. 4, 030; Inwerkingtreding : 01-01-2024>
```

### work-rules-act-1965 p-10d5d216c57db84506d3ed7b (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 12bis. <ingevoegd bij W 1990-12-29/30, art. 136, 005; Inwerkingtreding : 1991-01-19> In afwijking van de artikelen 11 en 12, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling overeenkomstig de bepalingen van de collectieve arbeidsovereenkomst nr. 46 van 23 maart 1990 gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties, alsook voor andere vormen van arbeid met nachtprestaties, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Dienst van de collectieve arbeidsbetrekkingen van het Ministerie van Tewerkstelling en Arbeid.
```

### work-rules-act-1965 p-b02893c9d9d5bcbbfb842842 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 12ter.<ingevoegd bij W 2007-05-17/48, art. 21; Inwerkingtreding : 19-06-2007> § 1. [1 In afwijking van de artikelen 11 en 12 worden de bepalingen van een collectieve arbeidsovereenkomst waarbij een regeling van flexibele uurroosters wordt ingevoerd in de zin van artikel 20bis van de arbeidswet van 16 maart 1971, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg, voor zover deze collectieve arbeidsovereenkomst alle bij artikel 6, 1°, vierde lid opgelegde vermeldingen bevat.]1
§ 2. [1 ...]1
§ 3. [1 Indien de collectieve arbeidsovereenkomst gesloten is in een paritair orgaan en niet voldoet aan de bij § 1 bepaalde voorwaarden, maar duidelijk de arbeidsduur, de berekening ervan en het verschil tussen de alternatieve uurroosters en de gewone uurroosters bepaalt, mag, in afwijking van de artikelen 11 en 12, de werkgever het arbeidsreglement aanpassen om het in overeenstemming te brengen met het bepaalde in artikel 6, 1°, vierde lid, en dit ten vroegste vanaf het ogenblik van neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.]1
§ 4. Wanneer aan de [1 voorwaarden vastgelegd in § 1]1 niet is voldaan, mag de collectieve arbeidsovereenkomst, gesloten in een paritair orgaan en waarbij een regeling van flexibele uurroosters wordt ingevoerd zoals bepaald in artikel 20bis van de arbeidswet van 16 maart 1971, een procedure tot wijziging van het arbeidsreglement voorzien die afwijkt van de artikelen 11 en 12 van deze wet om het in overeenstemming te brengen met het bepaalde in artikel 6, 1°, vierde lid van deze wet.
----------
(1)<W 2017-03-05/03, art. 8, 025; Inwerkingtreding : 01-02-2017>
Art. 12ter/1.[1 In afwijking van de artikelen 11 en 12, worden de bepalingen van een collectieve arbeidsovereenkomst, gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, die de referteperiodes verlengen bedoeld bij de artikelen 26bis van de arbeidswet van 16 maart 1971 en 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de algemene directie Collectieve Arbeidsbetrekkingen van de federale overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, voor zover deze invoeging nodig is ter naleving van het bepaalde in artikel 6.]1
----------
(1)<Ingevoegd bij W 2013-08-17/26, art. 2, 023; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8> >
```

### work-rules-act-1965 p-68d67576153180eaabb523d6 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 12quater. (oud art. 12ter) <Ingevoegd bij W 1994-12-21/31, art. 83; Inwerkingtreding : 02-01-1995> De werkgever mag geen handeling stellen die ertoe strekt eenzijdig een einde te maken aan de arbeidsovereenkomst van de werknemer die in het kader van de bepalingen van artikel 20bis, § 1, laatste lid, en artikel 26bis, § 1, derde lid, opmerkingen heeft gemaakt in het register bepaald bij artikel 12, derde lid, van deze wet, gedurende een periode van zes maanden die aanvangt op het ogenblik waarop de opmerkingen ingeschreven werden in het register, behalve om redenen die vreemd zijn aan het inschrijven van deze opmerkingen. <W 2007-05-17/48, art. 21, 019; Inwerkingtreding : 19-06-2007>
De werkgever dient te bewijzen dat zulke redenen voorhanden zijn.
Zo de ingeroepen reden tot staving van het ontslag niet beantwoordt aan he bepaalde in het eerste lid of bij ontstentenis van reden, moet de werkgever een forfaitaire vergoeding betalen gelijk aan het loon voor zes maanden, onverminderd de vergoedingen verschuldigd in geval van verbreking van de arbeidsovereenkomst.
```

### work-rules-act-1965 p-48a6757a7bf9ea857c74271e (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
[7 20° de procedure voor het onderhouden van contact met arbeidsongeschikte werknemers bedoeld in artikel I.4-71/2 van de codex over het welzijn op het werk.]7
(§ 2. Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst kan, voor de toepassing van § 1, in voorkomend geval verwezen worden naar de teksten die van toepassing zijn.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
----------
(1)<W 2017-03-05/03, art. 56, 025; Inwerkingtreding : 01-10-2017>
(2)<W 2022-10-07/09, art. 13, 028; Inwerkingtreding : 10-11-2022>
(3)<W 2022-10-07/09, art. 14, 028; Inwerkingtreding : 10-11-2022>
(4)<W 2022-10-07/09, art. 15, 028; Inwerkingtreding : 10-11-2022>
(5)<W 2022-10-03/06, art. 2, 029; Inwerkingtreding : 20-11-2022>
(6)<W 2023-07-17/08, art. 3, 030; Inwerkingtreding : 01-01-2024>
(7)<W 2025-12-19/20, art. 31, 031; Inwerkingtreding : 01-01-2026>
(8)<W 2026-05-18/10, art. 2, 032; Inwerkingtreding : 01-06-2026>
```

### work-rules-act-1965 p-53e118b1a4f71c40a5cc9329 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 6/1. [1 § 1. In geval van toepassing van een glijdend rooster overeenkomstig artikel 20ter van de arbeidswet van 16 maart 1971, moet het arbeidsreglement daarenboven het volgende vermelden :
a) het begin en het einde van de stamtijd en de glijtijd en de duur van de rustpauzes;
b) de maximale dagelijkse en wekelijkse arbeidsduur;
c) de gemiddelde dagelijkse arbeidsduur;
d) het begin en het einde van de periode waarbinnen de wekelijkse arbeidsduur gemiddeld moet worden nageleefd;
e) de nadere regels en voorwaarden van recuperatie tijdens de referteperiode van de uren die meer of minder werden gepresteerd dan de gemiddelde wekelijkse arbeidsduur;
f) de specifieke sancties in geval van niet-naleving door de werknemer van de regels die van toepassing zijn op het glijdend uurrooster.
§ 2. De vermeldingen in het arbeidsreglement moeten worden aangevuld door een bijlage bij het arbeidsreglement die het geheel van regels herneemt die van toepassing zijn op het glijdend uurrooster. Deze bijlage maakt integraal deel uit van het arbeidsreglement.
§ 3. In afwijking van de artikelen 11 en 12 worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten op het niveau van de onderneming krachtens artikel 20ter van de arbeidswet van 16 maart 1971, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg, op voorwaarde dat alle vermeldingen bepaald bij § 1 hierin opgenomen zijn.]1
----------
(1)<Ingevoegd bij W 2017-03-05/03, art. 74, 025; Inwerkingtreding : 01-02-2017>
```

### work-rules-act-1965 p-6570aad551552c3a6f6946f0 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 6/2. [1 Voor de werknemers tewerkgesteld in het kader van een wisselend weekregime overeenkomstig artikel 20quater van de arbeidswet van 16 maart 1971, moet het arbeidsreglement, in afwijking van artikel 6, § 1, 1°, eerste lid, het kader voor de toepassing van het wisselend weekregime vaststellen dat de volgende elementen bevat:
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de cyclus;
2° de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
3° het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
4° de minimale en maximale dagelijkse arbeidsduur;
5° de minimale en maximale wekelijkse arbeidsduur.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 8, 029; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3)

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

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3)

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

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-3187d811727ce7eb439c21fa (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde; excerpt; retrieve the complete passage with source.passages)

```text
Art. 20bis.<W 1985-01-22/30, art. 76, 002> (§ 1. [1 De grenzen vastgesteld bij artikel 19 kunnen worden overschreden door middel van het arbeidsreglement of een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.]1
Het arbeidsreglement en, in voorkomend geval, de collectieve arbeidsovereenkomst vermelden ten minste :
1° [1 De gemiddelde wekelijkse arbeidsduur alsmede het aantal arbeidsuren dat moet worden gepresteerd over de referteperiode waarvan de duur een kalenderjaar bedraagt, tenzij een andere periode van twaalf opeenvolgende maanden wordt vastgesteld. Van deze referteperiode van een kalenderjaar of van een andere vastgestelde periode van twaalf opeenvolgende maanden, kan niet worden afgeweken, noch bij arbeidsreglement, noch bij collectieve arbeidsovereenkomst;]1
2° het aantal uren dat beneden of boven de dagelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd twee uren mogen overschrijden en zonder dat de dagelijkse arbeidsduur negen uren mag overschrijden;
3° het aantal uren dat beneden of boven de wekelijkse grens van de arbeid, zoals vastgesteld in het uurrooster vermeld in het arbeidsreglement, mag worden gepresteerd, zonder dat de uren die meer of minder worden gepresteerd vijf uren mogen overschrijden en zonder dat de wekelijkse arbeidsduur vijfenveertig uren mag overschrijden.
De nieuwe uurroosters die voortvloeien uit de toepassing van het eerste lid moeten het voorwerp uitmaken van een aanpassing van het arbeidsreglement overeenkomstig de beginselen van het tweede lid volgens de bepalingen van artikel 6, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.) <W 1994-12-21/31, art. 78, 011; Inwerkingtreding : 02-01-1995>
§ 2. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomsten voorzien in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten komen als arbeidsduur in aanmerking voor de berekening van de arbeidsduur die over een jaar moet worden nageleefd.
§ 3. Bij de berekening van de jaarlijkse arbeidsduur wordt geen rekening gehouden met de overschrijdingen van de bij artikel 19 vastgestelde grenzen die voortvloeien uit de toepassing van artikel 26, § 1, 1° en 2°.
(§ 4. Het aantal arbeidsuren dat over een jaar moet worden gepresteerd kan ten belope van 65 uren per kalenderjaar worden overschreden in geval van toepassing van de artikelen 25 en 26, § 1, 3°.
Deze overschrijding kan enkel toegestaan worden door een in het paritair comité gesloten collectieve arbeidsovereenkomst, wanneer het niet mogelijk is om over te gaan tot bijkomende aanwervingen.) <W 1993-06-10/32, art. 10, 009; Inwerkingtreding : 10-07-1993>
----------
(1)<W 2017-03-05/03, art. 2, 038; Inwerkingtreding : 01-02-2017>
Art. 20bis/1. [1 § 1. Het arbeidsreglement, kan toestaan dat de dagelijkse grens van de arbeidsduur van een voltijdse werknemer op 9 en een half uur wordt gebracht indien hij zijn normale voltijdse prestaties verricht gedurende vier dagen per week. Indien de normale voltijdse arbeidsprestaties georganiseerd zijn op een manier waarbij de effectieve wekelijkse arbeidsduur 38 uren te boven gaat met een maximum van 40 uren, kan uitsluitend een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, toestaan dat voormelde dagelijkse grens gebracht wordt op een aantal uren gelijk aan de effectieve wekelijkse arbeidsduur gedeeld door vier voor de werknemer die zijn normale voltijdse prestaties verricht gedurende vier dagen per week.
De afwijking op de dagelijkse grens van de arbeidsduur bedoeld in het eerste lid kan slechts worden toegepast na het voorafgaandelijke schriftelijke verzoek van de werknemer en na het sluiten van de overeenkomst bedoeld in het vierde lid. Het verzoek heeft betrekking op een periode van maximum zes maanden en is hernieuwbaar.
Het verzoek van de werknemer, bedoeld in het tweede lid, of een afschrift ervan, moet zich, gedurende de periode waarop het betrekking heeft, bevinden op de plaats waar het arbeidsreglement kan worden geraadpleegd met toepassing van artikel 15 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen. Nadien moet het door 
[... 1826 characters after]
```

### labour-act-1971 p-66070b577cdd04f21eae9bf8 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
De werkgever stelt geen handelingen die ertoe strekken eenzijdig een einde te maken aan de dienstbetrekking van de werknemer die een verzoek verricht bedoeld in § 1, tweede lid, behalve om redenen die vreemd zijn aan het verzoek.
§ 3. De werknemer die in toepassing van dit artikel zijn normale voltijdse prestaties verricht gedurende vier dagen per week kan geen vrijwillige overuren presteren overeenkomstig artikel 25bis van deze wet op de andere dagen van de week.
§ 4. In afwijking van de artikelen 11 en 12 van voormelde wet van 8 april 1965, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten ter invoering van een arbeidsregeling bedoeld in dit artikel, die het arbeidsreglement wijzigen, in het arbeids-reglement ingevoegd vanaf de registratie van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<Ingevoegd bij W 2022-10-03/06, art. 5, 047; Inwerkingtreding : 20-11-2022>
```

### labour-act-1971 p-c3741880a08baa1469c4a2ee (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 20ter. [1 § 1. Een collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, of het arbeidsreglement kan de invoering toelaten van een glijdend uurrooster dat de overschrijding van de bij artikel 19 vastgestelde grenzen toestaat.
Het glijdend uurrooster bevat vaste periodes waarbinnen de werknemer verplicht aanwezig en ter beschikking van de werkgever moet zijn in de zin van artikel 19 en variabele periodes waarbinnen de werknemer zelf het begin en het einde van zijn werkdag en van zijn pauzes kiest, zonder afbreuk te doen aan een effectieve arbeidsorganisatie.
§ 2. De collectieve arbeidsovereenkomst of, in voorkomend geval, het arbeidsreglement vermelden minstens :
1° de gemiddelde wekelijkse arbeidsduur die moet worden nageleefd binnen de referteperiode die drie kalendermaanden bedraagt tenzij de collectieve arbeidsovereenkomst of het arbeidsreglement een andere duur bepaalt zonder evenwel een jaar te mogen overschrijden;
2° de uren van verplichte aanwezigheid van de werknemer in de onderneming, hierna genoemd de stamtijd;
3° de uren van de variabele periodes, hierna genoemd glijtijd, waarbinnen de werknemer zelf zijn aankomst, vertrek en pauzes bepaalt. De dagelijkse arbeidsduur kan negen uur niet overschrijden;
4° het aantal uren dat kan worden gepresteerd onder of boven de grens van de gemiddelde wekelijkse arbeidsduur vastgelegd in de onderneming zonder dat de wekelijkse arbeidsduur 45 uren mag overschrijden;
5° het aantal uren dat meer of minder werd gepresteerd dan de gemiddelde wekelijkse arbeidsduur en dat op het einde van de referteperiode het voorwerp kan uitmaken van een overdracht, zonder dat dit aantal hoger mag zijn dan twaalf uren.
De twaalf uren bedoeld in de bepaling onder 5° kunnen worden verhoogd bij collectieve arbeidsovereenkomst.
§ 3. De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen en de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gelden als arbeidsduur voor de berekening van de arbeidsduur die moet worden gerespecteerd binnen de referteperiode; deze dagen worden gelijkgesteld rekening houdend met de gemiddelde dagelijkse arbeidsduur vermeld in het arbeidsreglement;
§ 4. De grenzen vastgesteld in § 2, 3° en 4°, kunnen worden overschreden in geval van toepassing van de artikelen 25, 25bis en 26.
Als de werknemer op het einde van de referteperiode meer of minder uren heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur als gevolg van het zich voordoen van een geval van overmacht die de werknemer verhindert om tijdens een deel van de referteperiode te werken, zal de recuperatie van deze uren kunnen gebeuren binnen de drie maanden die volgen op het einde van de referteperiode.
§ 5. Bij de toepassing van een glijdend uurrooster voorziet de werkgever in een systeem van tijdsopvolging dat voor elke betrokken werknemer volgende gegevens bevat :
- de identiteit van de werknemer;
- per dag de duur van zijn arbeidsprestaties;
- en wanneer het een deeltijdse werknemer met een vast werkrooster betreft, het begin en einde van zijn prestaties alsook zijn rustpauzes.
Het systeem van tijdsopvolging houdt deze gegevens bij gedurende de lopende referteperiode en kan worden geconsulteerd door elke werknemer die wordt tewerkgesteld op basis van een glijdend rooster, evenals door de ambtenaar aangewezen door de Koning.
De gegevens die opgetekend worden door het systeem van tijdsopvolging moeten bewaard worden gedurende een periode van vijf jaar na afloop van de dag waarop de gegevens betrekking hebben.
De werkgever zorgt ervoor dat de werknemer kennis kan nemen van het precieze aantal uren dat hij binnen de referteperiode bedoeld in § 2, 1°, op basis van een glijdend rooster, meer of minder heeft gepresteerd dan de gemiddelde wekelijkse arbeidsduur van het glijdend rooster.]1
----------
```

### labour-act-1971 p-a588de5e5dd15054a87adbce (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 37.
<Opgeheven bij W 2026-05-18/10, art. 15, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 3. - Het invoeren van een arbeidsregeling met nachtprestaties.
```

### labour-act-1971 p-a6d7aa774c8c5d647972f888 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 38.[2 § 1. Een arbeidsregeling met nachtprestaties wordt ingevoerd hetzij door een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités gesloten tussen de werkgever en alle organisaties die vertegenwoordigd zijn in de vakbondsafvaardiging in de onderneming, hetzij volgens de bepalingen van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
§ 2. In afwijking van paragraaf 1, kan in de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, als bedoeld in artikel 35, paragraaf 2, een arbeidsregeling met nachtprestaties worden ingevoerd hetzij door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, hetzij volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965.
In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van de collectieve arbeidsovereenkomst bedoeld in het eerste lid en die het arbeidsreglement wijzigen, in dit arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene directie van de Collectieve Arbeidsbetrekkingen binnen de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal overleg.
Indien een arbeidsregeling met nachtprestaties overeenkomstig het eerste lid wordt ingevoerd volgens de bepalingen van de artikelen 11 en 12 van de voormelde wet van 8 april 1965, en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
In de ondernemingen die niet vallen onder de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel, een arbeids-regeling met nachtprestaties in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]2.
§ 3. Alvorens de procedures te beginnen bepaald in de §§ 1 en 2, is de werkgever ertoe gehouden de werknemersvertegenwoordigers te raadplegen betreffende de noodzakelijke aanpassingen van de arbeidsvoorwaarden van de werknemers tewerkgesteld in arbeidsregelingen bedoeld in § 4.
De Koning bepaalt over welke onderwerpen deze raadplegingen tenminste moeten gaan.
Deze raadplegingen gebeuren in de ondernemingsraad, of bij ontstentenis daarvan, met de vakbondsafvaardiging. Bij ontstentenis van ondernemingsraad en van vakbondsafvaardiging, hebben zij plaats met het personeel.
[2 ...]2.
§ 4. De Koning bepaalt wat moet worden verstaan onder een arbeidsregeling met nachtprestaties.
§ 5. Een arbeidsregeling met nachtprestaties, ingevoerd overeenkomstig de [2 bepalingen van de paragrafen 1 en 2]2 kan maar worden toegepast indien de werkgever de bepalingen respecteert van de collectieve arbeidsovereenkomsten, gesloten in de Nationale Arbeidsraad, betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties en van de collectieve arbeidsovereenkomsten die in uitvoering van deze overeenkomsten zijn gesloten.
§ 6. De Koning kan een andere procedure vastleggen voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. Deze procedure laat toe de vermeldingen die zijn opgenomen in het arbeidsreglement te wijzigen zo deze werkgevers onderworpen zijn aan de bepalingen van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Hij kan voor de werkgevers die niet vallen onder het toepassingsgebied van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités eveneens voorwaarden vastleggen die gelijkwaardig zijn aan deze die zijn vastgelegd door de bepalingen van de in de Nationale Arbeidsraad gesloten collectieve arbeidsovereenkomsten betreffende de begeleidingsmaatregelen voor ploegenarbeid met nachtprestaties alsook voor andere vormen van arbeid met nachtprestaties.
----------
(1)<W 2017-12-25/01, art. 55, 039; Inwerkingtreding : 01-01-2018>
(2)<W 2026-05-18/10, art. 16, 050; Inwerkingtreding : 01-06-2026>
Afdeling V. - <Ingevoegd bij W 1997-02-17/47, art. 3; Inwerkingtreding : 08-04-1998> Het naleven van de uurroosters
```

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 38bis.<Ingevoegd bij W 1997-02-17/47, art. 3, 017; Inwerkingtreding : 08-04-1998> Het is verboden arbeid te doen of te laten verrichten buiten de arbeidstijd vastgesteld in het arbeidsreglement of in het bericht bedoeld in artikel 14, 1°, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen bij toepassing van artikel 25 van deze wet [3 of in de overeenkomst bedoeld in artikel 20quater, van deze wet]3 [2 of buiten de stamtijd en glijtijd in geval van toepassing van artikel 20ter]2.
Het eerste lid is niet van toepassing :
1° in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval;
2° in geval van dringende arbeid aan machines of materieel voor zover de uitvoering ervan buiten de normale arbeidsuren onontbeerlijk is;
3° in geval van arbeid die door een onvoorziene noodzakelijkheid wordt vereist, mits de bij artikel 26, § 1, 3°, bedoelde procedure wordt gerespecteerd;
4° voor het uitvoeren van werken van inventarissen en balansen op voorwaarde dat er per werknemer en per kalenderjaar niet meer dan zeven dagen wordt gewerkt;
5° in ondernemingen voor scheepsherstellingen en -onderhoud;
6° voor het uitvoeren van werken van vervoer, laden en lossen;
7° in geval van toepassing van de afwijking bedoeld bij artikel 24, § 2, van deze wet;
[1 8° in geval van de overschrijding van de grenzen van de arbeidsduur in toepassing van artikel 25bis.]1
----------
(1)<W 2017-03-05/03, art. 7, 038; Inwerkingtreding : 01-02-2017>
(2)<W 2017-03-05/03, art. 70, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2022-10-03/06, art. 7, 047; Inwerkingtreding : 20-11-2022>
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
- het paritair comité voor de bedienden uit de internationale handel, het vervoer en de logistiek;
- het paritair comité voor de grote kleinhandelszaken;
- het paritair comité voor de warenhuizen, en die
2° al naargelang het geval, een van de volgende activiteiten uitoefenen:
- de kleinhandel.
Onder kleinhandel wordt verstaan: het gewoonlijk produceren of aankopen en doorverkopen van goederen onder eigen naam en voor eigen rekening aan consumenten, aan particulieren en, behalve voor wat de dagbladhandelaars, nachtwinkels en winkels in tankstations betreft, op voorwaarde dat dit geheel of gedeeltelijk online gebeurt;
- de groothandel.
Onder groothandel wordt verstaan: de aankoop en de verkoop van goederen, hetzij aan handelaars die de goederen op hun beurt gaan doorverkopen, hetzij aan beroepsgebruikers, zijnde aan natuurlijke personen of rechtspersonen die deze goederen gaan gebruiken in het kader van hun beroep, voor de uitoefening van hun activiteit;
- de logistieke activiteiten voor rekening van derden.
Onder logistieke activiteiten wordt verstaan: ontvangst, opslag, weging, verpakking, etikettering, voorbereiding van bestellingen, beheer van voorraden of verzending van grondstoffen, goederen of producten in de verschillende stadia van hun economische cyclus, zonder dat er nieuwe halfafgewerkte of afgewerkte grondstoffen, goederen of producten worden voortgebracht;
- de elektronische handel.
Onder elektronische handel wordt verstaan: de handel die behoort tot de klein- en groothandel en die verloopt via het internet;
a) bpost.
§ 6. Vanaf 1 april 2027, maar uiterlijk op 30 september 2027, bezorgen de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad op eigen initiatief een evaluatierapport aan de minister van Werk over de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°. Na ontvangst van een dergelijk evaluatierapport kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, deze definitie wijzigen.
Onverminderd het eerste lid, kan de Koning, bij besluit vastgesteld na overleg in de Ministerraad, vanaf 1 oktober 2027, de definitie van de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedoeld in paragraaf 5, 2°, eveneens wijzigen na het advies van de Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad te hebben ingewonnen. De Centrale Raad voor het Bedrijfsleven en de Nationale Arbeidsraad bezorgen hun advies binnen de twee maanden na het verzoek, bij gebreke waarvan er niettemin zal worden doorgegaan]1.
----------
(1)<W 2026-05-18/10, art. 12, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 2. [1 Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4.]1
----------
(1)<W 2026-05-18/10, art. 13, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### pc124-cao-2005-12-22-working-time p-b86231c5b42aec4efa9d70cb (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 2 De in §1 voorgeschreven regel, geldt onder § 2 La règle définie au § 1 e r s'applique notamment
meer voor: à:
• het loon verloren wegens de carensdag zoals • la rémunération perdue en raison du jour de
bepaald in artikel 52, §1, tweede lid van de wet carence prévu à l'article 52, § 1 e r , deuxième
van 3 juli 1978 betreffende de arbeidsovereen- alinéa, de la loi du 3 juillet 1978 relative aux
komsten; contrats de travail;
• het loon verschuldigd voor een afwezigheids- • la rémunération due pour un jour d'absence
dag bedoeld bij artikel 30 van voornoemde wet visé à l'article 30 de la loi du 3 juillet 1978
van 3 juli 1978 (kort verzuim); précitée (petits chômages);
• het loon verschuldigd voor een feestdag over- • la rémunération due pour un jour férié en
eenkomstig artikel 14 van de wet van 4 januari application de l'article 14 de la loi du 4 janvier
1974 betreffende de feestdagen. 1974 relative aux jours fériés.
```

### pc124-cao-2005-12-22-working-time p-914ef690f303c9b0135d8c17 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 38. Tijdens de toepassing van een in Article 38. Pendant la durée d'application d'un
hoofdstuk 4, afdeling 2, of hoofdstuk 5 bedoelde régime de travail visé au chapitre 4, section 2 ou
arbeidsregeling, moet de in artikel 1 bedoelde on- au chapitre 5, l'entreprise visée à l'article 1 e r
dememing zich ertoe verbinden het tewerkstel- s'engage à maintenir le niveau de l'emploi dans
lingspeil in de onderneming te behouden geduren- l'entreprise durant la période d'application.
de de toepassingsperiode.
Afdelina 2 Toetredinqsprocedure Section 2. Procédure d'adhésion
Onderafdelinq 1. ToetredinQsmodaliteiten Sous-section 1. Modalités d'adhésion
```

### pc124-cao-2005-12-22-working-time p-27762598926a4a6086a1fe8e (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 39. De toetreding gebeurt voor een période Article 39. L'adhésion s'opère pour une durée
die minimum 1 en maximum 2 toepassingsperio- comportant au minimum une période d'application
den bevat. Onder toepassingsperiode van de rege- et au maximum deux périodes d'application Par
ling, verstaat men de bij artikel 48 bedoelde onon- période d'application du régime, on entend la
derbroken période van 12 maanden. période ininterrompue de 12 mois visée à l'article
48.
CAO 22/12/2005 10 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-6c388900dec589d2c7826aa3 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 13. De sectorale regeling van de flexibele Article 13. Le régime sectoriel de la semaine de
arbeidsweek die door deze collectieve arbeids- travail flexible a pour objectifs de réduire le nombre
overeenkomst wordt geregeld, beoogt de de journées de chômage temporaire et de limiter le
vermindering van het aantal dagen tijdelijke werk- recours aux heures supplémentaires, en
loosheid en de beperking van de overuren, door aménageant les horaires de travail sur une base
een flexibele aanpassing van de uurregelingen. flexible.
```

### pc124-cao-2005-12-22-working-time p-8f4ee4c3eddcd42a66f77c33 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 14. De sectorale regeling van de flexibele Article 14. Le régime sectoriel de la semaine de
arbeidsweek is een alternatief voor de regeling die travail flexible est une alternative au régime
door artikel 20bis van de arbeidswet van 16 maart organisé par l'article 20bis de la loi du 16 mars
1971 wordt georganiseerd. 1971 sur le travail.
```

### pc124-cao-2005-12-22-working-time p-63d3123d63bc90c984f5ded3 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 15. De toepassing van de sectorale Article 15. L'utilisation du régime sectoriel de la
regeling van de flexibele arbeidsweek impliceert semaine de travail flexible entraîne renonciation,
dat gedurende de toepassingsperiode afstand durant la période d'application, à l'application du
wordt gedaan van de toepassing van de in artikel régime général visé à l'article 12.
12 bedoelde algemene regeling.
Onderafdeling 2 Biikomende uren Sous-section 2. Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time p-15d624a7b82bc7bb327799d3 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 40. § 1. De werkgever die tôt de sectorale Article 40. § 1 e r . L'employeur qui adhère au
regeling toetreedt gebruikt, afhankelijk van het régime sectoriel utilise, selon le cas, le formulaire
geval, het toetredingsformulier met als opschrift d'adhésion intitulé "acte d'adhésion" ou
"toetredingsakte" of "collectieve toetredings- "convention collective d'adhésion", dont les
overeenkomst" waarvan de modellen bij deze modèles sont joints en annexe à la présente
overeenkomst zijn gevoegd. convention.
```

### pc124-cao-2005-12-22-working-time p-084acffcfe1b269ad170f585 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 2. De ondernemingen die geen vakbondsafvaar- § 2. Les entreprises qui n'ont pas de délégation
diging hebben en op 30 juni van het aan de toetre- syndicale et qui occupent moins de 50 travailleurs,
ding voorafgaande jaar minder dan 50 aan de déclarés à l'O.N.S.S. au 30 juin de l'année qui
R.S.Z. aangegeven werknemers tewerkstellen, précède celle de l'adhésion, utilisent le formulaire
gebruiken het ad hoc-toetredingsformulier met het d'adhésion ad hoc intitulé "acte d'adhésion".
opschrift "toetredingsakte"
```

### pc124-cao-2005-12-22-working-time p-b0d2593af847ed46c9083ad6 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 3. De andere ondernemingen gebruiken het ad § 3. Les autres entreprises utilisent le formulaire
hoc-toetredingsformulier met het opschrift "collec- d'adhésion ad hoc intitulé "convention collective
tieve toetredingsovereenkomst" d'adhésion
```

### pc124-cao-2005-12-22-working-time p-01ba7b6a12d3087cc7c7d0ba (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
artikel 40, paragraaf 2, overhandigt de werkgever l'article 40, paragraphe 2, l'employeur communique
elke arbeider een kopie van de behoorlijk ingevul- à chacun de ses ouvriers une copie de l'acte
de toetredingsakte. d'adhésion dûment complété.
De werkgever bezorgt zijn arbeiders tevens de L'employeur met également à la disposition de ses
tekst van het deel van deze collectieve arbeids- ouvriers le texte de la partie de la présente
overeenkomst dat betrekking heeft op de organisa- convention collective de travail qui se rapporte à
tie van de regeling waartoe de onderneming wenst l'organisation du régime auquel l'entreprise sou-
toe te treden. haite adhérer.
```

### pc124-cao-2005-12-22-working-time p-c53ebad1717a1858902885b9 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 2. Gedurende 8 dagen vanaf de bij Hd 1 bedoel- § 2. Pendant 8 jours à dater de la communication
de overhandiging, houdt de werkgever een register visée à l'alinéa 1 e r , l'employeur tient à la
ter beschikking van de arbeiders waarin ze hun disposition des ouvriers un registre où ceux-ci
opmerkingen kunnen optekenen. peuvent consigner leurs observations.
Gedurende deze termijn van 8 dagen kan de ar- Pendant ce même délai de 8 jours, l'ouvrier ou son
beider of zijn vertegenwoordiger eveneens zijn représentant peut également communiquer les
opmerkingen meedelen aan het districtshoofd van observations au chef de district de l'Inspection des
de Inspectie der Sociale Wetten van de plaats lois sociales du lieu d'établissement de l'entreprise.
waar de onderneming gevestigd is. De naam van Le nom de l'ouvrier ne peut être ni communiqué, ni
de arbeider mag niet meegedeeld of ruchtbaar divulgué.
gemaakt worden.
```

### pc124-cao-2005-12-22-working-time p-b911134c2289928506339b79 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 3. Na afloop van de bij paragraaf 2 bedoelde § 3. Au terme du délai de 8 jours visé au
termijn van 8 dagen: paragraphe 2, l'employeur:
• tekent en dagtekent de werkgever de toetre- • signe et date l'acte d'adhésion;
dingsakte;
CAO 22/12/2005 11 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
• stuurt de werkgever deze toetredingsakte • communique cet acte d'adhésion ainsi que le
evenals het bij hetzelfde lid bedoelde register registre d'observations, visé au même alinéa,
met opmerkingen naar de Voorzitter van het au Président de la Commission paritaire de la
Paritair Comité voor het Bouwbedrijf. construction.
De bij lid 1 bedoelde documenten worden in twee La communication des documents visés à l'alinéa
exemplaren verstuurd waarbij de kopie door de 1 e r se fait en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
```

### pc124-cao-2005-12-22-working-time p-d5ababe5f83bce3283636483 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 4. De werkgever voegt bij zijn toetredings- § 4. L'employeur joint à son formulaire d'adhésion
formulier een document dat de verschillende uur- un document comportant les différents horaires de
roosters bevat die in toepassing van de sectorale travail susceptibles d'être appliqués dans
regeling van de flexibele arbeidsweek in de onder- l'entreprise.
neming kunnen worden toegepast.
```

### pc124-cao-2005-12-22-working-time p-8c773676840b4835506e28fe (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 42. § 1. In de ondernemingen bedoeld bij Article 42. § 1 e r . Pour les entreprises visées à
```

### pc124-cao-2005-12-22-working-time p-8e000a28c493bd99444e71f2 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 2. De werkgever stuurt de overeenkomstig de § 2. L'employeur communique au Président de la
bepalingen van lid 1 en 2 van paragraaf 1 onderte- Commission paritaire de la construction la
kende collectieve toetredingsovereenkomst naar convention collective d'adhésion signée confor-
de Voorzitter van het Paritair Comité voor het mément aux dispositions des alinéas 2 et 3 du
Bouwbedrijf. Deze overeenkomst wordt in twee paragraphe 1er. Cette convention est
exemplaren opgestuurd, waarbij de kopie door de communiquée en double exemplaire, la copie étant
werkgever voor eensluidend met het origineel is certifiée conforme à l'original par l'employeur.
verklaard.
Afdelinp 2. Goedkeurinqsprocedure Sous-section 2. Procédure d'approbation
```

### pc124-cao-2005-12-22-working-time p-b329a3d546e3e5d554a6434c (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 44. Het bestaan van het Beperkt Comité, Article 44. L'existence du Comité restreint, institué
bij artikel 56 van de collectieve arbeidsovereen- au sein de la Commission paritaire de la
komst van *11 mei 1995 betreffende de bevordering construction par l'article 56 de la convention
van de tewerkstelling in 1995-1996 opgericht bin- collective de travail du 11 mai 1995 relative à la
nen het Paritair Comité voor het Bouwbedrijf, wordt promotion de l'emploi en 1995 et 1996, est
voor de geldigheidsduur van deze collectieve ar- prolongée pour la durée de validité de cette
beidsovereenkomst verlengd. Dit Comité beslist convention collective. Ce Comité se prononce sur
over de aanvragen tôt goedkeuring van de toetre- les demandes d'approbation des actes et
dingsakten en -overeenkomsten tôt de sectorale conventions d'adhésion aux régimes sectoriels.
regelingen.
CAO 22/12/2005 12 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-c9193ac3896d8796b5a6f5c2 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 45. § 1. Het Beperkt Comité spreekt zich uit Article 45. § 1 e r . Le Comité restreint se prononce
bij gemotiveerde beslissing. par décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des mem-
van de aanwezige leden, binnen een termijn van bres présents, dans un délai de six semaines à
zes weken vanaf de datum waarop de Voorzitter dater du jour de la réception, par le Président de la
van het Paritair comité het volledige dossier heeft Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Be- Sur demande motivée d'un membre du Comité
perkt Comité, kan de bij lid 1 bedoelde termijn van restreint, le délai de six semaines visé à l'alinéa 1 e '
zes weken met twee weken worden verlengd. De peut être prolongé d'une période de deux semai-
Voorzitter van het Paritair comité brengt de werk- nes. Le Président de la Commission paritaire in-
gever op de hoogte van de verlenging van de ter- forme l'employeur de la prolongation du délai.
mijn.
```

### pc124-cao-2005-12-22-working-time p-d4115ea9d46aa56f7158a392 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tôt het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### pc124-cao-2005-12-22-working-time p-a69b4039acd31f4d4a276269 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 46. De Voorzitter van het Paritair comité Article 46. Le président de la Commission paritaire
brengt de werkgever binnen 8 dagen op de hoogte informe l'employeur dans les 8 jours de la décision
van de beslissing van het beperkt comité. arrêtée par le Comité restreint.
Indien binnen de in artikel 45 bedoelde termijn A défaut d'une décision dans le délai visé à l'article
geen beslissing wordt genomen, wordt de toetre- 45, la convention d'adhésion ou l'acte d'adhésion
dingsovereenkomst of -akte als goedgekeurd be- est considéré comme ayant été approuvé.
schouwd.
In geval van een gemotiveerde weigering tôt goed- En cas de refus motivé d'approbation dans le délai
keuring binnen de in artikel 45 bedoelde termijn, visé à l'article 45, la convention ou l'acte d'adhé-
kan de toetredingsovereenkomst of -akte niet wor- sion ne peuvent être considérés comme ayant été
den beschouwd als opgesteld in uitvoering van établis en exécution de cette convention.
huidige overeenkomst.
Onderafdelina 3 Uitvoehna Sous-section 3. Mise en oeuvre
```

### pc124-cao-2005-12-22-working-time p-a3dc2c4bcb7313d4faed831d (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 47 § 1. De werkgever voegt de uurroosters Article 47. § 1 e r . L'employeur joint les horaires de
bij zijn arbeidsreglement. Die toevoeging brengt, travail à son règlement de travail. Cet ajout
tijdens de toepassingsduur, van rechtswege de entraîne de plein droit modification du règlement
wijziging van het arbeidsreglement mee. de travail pendant la période d'application.
```

### pc124-cao-2005-12-22-working-time p-e5361f062f926b56d3ab0dac (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 2. De arbeiders worden voorafgaandelijk, via § 2. Les ouvriers sont préalablement informés, par
aanplakking in de gebouwen van de onderneming la voie d'affichage dans les locaux de l'entreprise
of op de bouwplaatsen, ingelicht over het ou sur les chantiers, de l'horaire hebdomadaire de
wekelijkse uurrooster dat voortvloeit uit het gebruik travail résultant de l'utilisation du crédit visé à
van het bij artikel 16 of 30 bedoelde krediet. l'article 16 ou à l'article 30.
CAO 22/12/2005 13 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Afdeling 3. Naleving van de gemiddelde Section 3. Respect de la durée moyenne de travail
arbeidsduur
```

### pc124-cao-2005-12-22-working-time p-ac96c6fd42bc4b2bc5562810 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 48. De gemiddelde wekelijkse arbeidsduur Article 48. La durée hebdomadaire moyenne de
van 40 uur moet worden nageleefd over een travail de 40 heures doit être respectée sur une
ononderbroken période van 12 maanden. période ininterrompue de 12 mois.
De werkgever bepaalt begin en einde van deze L'employeur détermine le début et la fin de cette
période in zijn toepassingsakte; indien hij dit période dans son acte d'application; à défaut, la
nalaat, wordt de période vastgesteld van 1 april tôt période est fixée du 1 e r avril au 31 mars de l'année
31 maart van het volgende jaar. suivante.
```

### pc124-cao-2005-12-22-working-time p-fae96c201b46df57eaa899fc (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 6. Mits naleving van de toepasselijke pro- Article 6. Dans le respect des procédures
cédures kan de werkgever de productietijd, de applicables, l'employeur peut adapter le temps de
werktijd en de in de onderneming toegepaste uur- production, la durée du travail et les horaires de
regelingen aanpassen aan de schommelingen in travail appliqués dans l'entreprise en fonction des
de activiteit van de onderneming. variations dans l'activité de l'entreprise.
```

### pc124-cao-2005-12-22-working-time p-849202d769a2bd0bd21c1405 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 7. § 1. Onder voorbehoud van de bijzonde- Article 7. § 1 e r . Sous réserve des dispositions
re bepalingen van deze collectieve arbeids- particulières prévues dans cette convention
overeenkomst worden de wijzigingen in de uurre- collective de travail, les modifications aux horaires
gelingen van de onderneming doorgevoerd over- de travail applicables dans l'entreprise s'effectuent
eenkomstig de wet van 8 april 1965 tôt instelling conformément aux dispositions de la loi du 8 avril
van de arbeidsreglementen. 1965 sur le règlement de travail.
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
§ 2 De termijn voor de bekendmaking in geval van § 2. Le délai d'avertissement en cas de
wijziging van uurregeling moet ook in het arbeids- changement d'horaire de travail doit également
reglement van de onderneming worden opgeno- être repris dans le règlement de travail de
men. Behoudens uitzonderlijke situaties bedraagt l'entreprise. Sauf situations exceptionnelles, le
de termijn voor de bekendmaking ten minste 24 délai d'avertissement est d'au moins 24 heures à
uren vooraf. l'avance.
Hoofdstuk 2 - Gewoon arbeidsregime Chapitre 2 - Régime normal de travail
8 uren perdag 8 heures par jour
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 57. De collectieve arbeidsovereenkomst Article 57. La convention collective de travail du 5
van 5 juli 2001 betreffende de organisatie van de juillet 2001 portant organisation du régime sectoriel
sectorale regeling van de flexibele arbeidsweek, de la semaine flexible, prolongée pour une durée
verlengd voor een jaar van 1 juli 2005 tôt 30 juni d'un an du 1 e r juillet 2005 au 30 juin 2006, par la
2006 door de collectieve arbeidsovereenkomst van convention collective de travail du 24 juin 2005 est
24 juni 2005, wordt opgeheven op de datum van abrogée à la date d'entrée en vigueur de la cette
inwerkingtreding van deze collectieve arbeidsover- convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldig- Elle reste toutefois d'application pendant la durée
heidsduur tôt 31 december 2007 voor aile goedge- de validité jusqu'au 31 décembre 2007 pour toutes
keurde toetredingen die vôôr 2 december 2005 les adhésions approuvées qui ont été introduites
werden ingediend. avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectie- La prolongation d'un acte ou d'une convention
ve toetredingsovereenkomst gebeurt overeenkom- collective d'adhésion s'effectue conformément aux
stig de bepalingen van deze collectieve arbeids- dispositions de cette convention collective de
overeenkomst. travail.
```

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 58. Deze collectieve arbeidsovereenkomst Article 58. La présente convention collective de
treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est
gesloten voor een onbepaalde tijd. conclue pour une durée indéterminée.
Zij kan worden opgezegd door één der partijen met Elle peut être dénoncée par chacune des parties
een opzegtermijn van zes maanden betekend bij moyennant un préavis de six mois notifié par lettre
een ter post aangetekende brief gericht aan de recommandée adressée au Président de la
Voorzitter van het Paritair Comité voor het Commission paritaire de la construction.
Bouwbedrijf.
CAO 22/12/2005 17 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
PARITAIR COMITÉ VOOR HET BOUWBEDRIJF
COLLECTIEVE TOETREDINGSOVEREENKOMST TOT DE
SECTORALE REGELING VAN DE 10 UREN PER DAG1
2
Collectieve toetredingsovereenkomst van van
de onderneming
Deze toetredingsovereenkomst moet behoorlijk ingevuld, gedateerd en ondertekend, in
dubbel exemplaar (origineel en een door de werkgever voor eensluidend verkiaarde kopie),
voor goedkeuring door het Beperkt Comité van het Paritair Comité voor het Bouwbedrijf
worden verstuurd naar:
```

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### diverse-provisions-act-2006-12-27-i p-672dc2c672910a1c08ea2a29 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac)

```text
(1)<W 2017-03-05/03, art. 31, 030; Inwerkingtreding : 01-02-2017>
```

### diverse-provisions-act-2006-12-27-i p-788a66f170b4c1bff6b79ec1 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac)

```text
Art. 209. In afwijking van de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, worden de bepalingen van de collectieve arbeidsovereenkomst, gesloten in uitvoering van en conform met de bepalingen van dit hoofdstuk, die het arbeidsreglement wijzigen, in dit reglement ingeschreven zodra deze collectieve arbeidsovereenkomst werd neergelegd bij de griffie van de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg.
Afdeling 3. - Loon.
```

### diverse-provisions-act-2006-12-27-i p-dca3684febf459b6d397ca07 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac)

```text
Art. 210. Ingeval van toepassing van een regime uitgewerkt in het kader van dit hoofdstuk, zal het loon van de werknemers worden betaald overeenkomstig artikel 9ter van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
De werknemer zal maandelijks worden geïnformeerd over de staat van zijn prestaties in verhouding tot de gemiddelde wekelijkse arbeidsduur die hij gehouden is te presteren. Het document in uitvoering van deze alinea is een sociaal document in de zin van het koninklijk besluit nr. 5 van 23 oktober 1978 betreffende het bijhouden van sociale documenten.
De Koning stelt de toepassingsmodaliteiten van dit artikel vast.
Afdeling 4. - Controle en verjaring.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
72200 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
FEDERALE OVERHEIDSDIENST WERKGELEGENHEID, SERVICE PUBLIC FEDERAL EMPLOI,
ARBEID EN SOCIAAL OVERLEG TRAVAIL ET CONCERTATION SOCIALE
N. 2006 — 5091 [C − 2006/12428] F. 2006 — 5091 [C − 2006/12428]
24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen 24 SEPTEMBRE 2006. — Arrêté royal rendant obligatoire la conven-
verbindend wordt verklaard de collectieve arbeidsovereenkomst tion collective de travail du 22 décembre 2005, conclue au sein de la
van 22 december 2005, gesloten in het Paritair Comité voor het Commission paritaire de la construction, relative à l’organisation
bouwbedrijf, betreffende de arbeidstijdorganisatie (1) du temps de travail (1)
ALBERT II, Koning der Belgen, ALBERT II, Roi des Belges,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet. A tous, présents et à venir, Salut.
Gelet op de wet van 5 december 1968 betreffende de collectieve Vu la loi du 5 décembre 1968 sur les conventions collectives de travail
arbeidsovereenkomsten en de paritaire comités, inzonderheid op et les commissions paritaires, notamment l’article 28;
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 2. Onze Minister van Werk is belast met de uitvoering van dit Art. 2. Notre Ministre de l’Emploi est chargé de l’exécution du
besluit. présent arrêté.
Gegeven te Brussel, 24 september 2006. Donné à Bruxelles, le 24 septembre 2006.
ALBERT ALBERT
Van Koningswege : Par le Roi :
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
Nota’s Notes
(1) Verwijzing naar het Belgisch Staatsblad : (1) Référence au Moniteur belge :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969. Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969.
Bijlage Annexe
Paritair Comité voor het bouwbedrijf Commission paritaire de la construction
Collectieve arbeidsovereenkomst van 22 december 2005 Convention collective de travail du 22 décembre 2005
Arbeidstijdorganisatie (Overeenkomst geregistreerd Organisation du temps de travail (Convention enregistrée
op 23 februari 2006 onder het nummer 78810/CO/124) le 23 février 2006 sous le numéro 78810/CO/124)
HOOFDSTUK I. — Algemene beginselen CHAPITRE Ier. — Principes généraux
er
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-5c2a9c8f-ea53-46e0-a27c-35bd080df9ac, lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0, lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### labour-act-2026-05-18 p-8ed9b49468cac45d1f9fe135 (context by lk-5d513030-cd9f-43d8-b5c0-69ab269a5ff0)

```text
Art. 5. In artikel 11bis, vijfde en zesde lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, ingevoegd bij de wet van 22 december 1989, wordt het woord "derde" telkens vervangen door het woord "tiende".
```

### labour-act-1971 p-ad623f544f59068205dde56b (context by lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 20. § 1. De dagelijkse grens van de arbeidsduur kan op negen uren worden gebracht wanneer de arbeidstijdregeling per week een halve, een hele of meer dan een rustdag behalve de zondag, omvat.
§ 2. Ze kan op tien uren worden gebracht voor de werknemers die wegens de afstand van de werkplaats niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
Onder werknemers die niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren, wordt verstaan degenen die gedurende meer dan veertien uren moeten van huis zijn.
De berekening van de uren afwezigheid geschiedt vanaf de woon- of verblijfplaats op basis van de dienstregelingen der gemeenschappelijke vervoermiddelen die de werknemer ter beschikking staan.
De Koning kan de dagelijkse grens waarvan sprake in het eerste lid van deze paragraaf wijzigen. Hij kan eveneens de erin bepaalde regeling uitbreiden tot alle werknemers van een werf of van een werkplaats wanneer de meerderheid van de aldaar tewerkgestelde werknemers niet elke dag naar hun woon- of verblijfplaats kunnen terugkeren.
```

### employment-competitiveness-act-1996-07-26 p-7f52df6beb161628fb21c586 (context by lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 37. In artikel 20bis, § 1, eerste lid, van de arbeidswet van 16 maart 1971, ingevoegd door de wet van 22 januari 1985 en gewijzigd door de wet van 21 december 1994, worden de woorden "het arbeidsreglement in de ondernemingen die gewoonlijk gemiddeld minder dan vijftig werknemers tewerkstellen en die geen vakbondsafvaardiging hebben opgericht," vervangen door de woorden ", bij ontstentenis, het arbeidsreglement".
```

### employment-competitiveness-act-1996-07-26 p-3109fb071461ab8f338e1e84 (cited by lk-7adc52ab-5c89-44bd-9265-a70d04946de3)

```text
Art. 38. In artikel 26bis, § 1, derde lid, van dezelfde wet, ingevoegd door het koninklijk besluit nr. 225 van 7 december 1983 en gewijzigd door de wet van 21 december 1994, worden de woorden "in de ondernemingen die gewoonlijk gemiddeld minder dan vijftig werknemers tewerkstellen en die geen vakbondsafvaardiging hebben opgericht" geschrapt.
```

### employment-competitiveness-act-1996-07-26 p-a93b9d7d2cb5b0b7c2dbbeab (context by lk-7adc52ab-5c89-44bd-9265-a70d04946de3)

```text
Art. 39. Artikel 26ter van dezelfde wet, ingevoegd door de wet van 21 december 1994, wordt opgeheven.
```

### employment-competitiveness-act-1996-07-26 p-9b98c5e13ff09d6c2bcaedaa (cited by lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 41. Artikel 15, laatste lid, laatste zin, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, ingevoegd door de wet van 21 december 1994, wordt vervangen door de volgende bepaling :
"Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comité, wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis, § 1, van de Arbeidswet van 16 maart 1971 of bij artikel 1bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen."
```

### employment-competitiveness-act-1996-07-26 p-9c613b790b105f0c04bdf611 (cited by lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 42. De artikelen 37 tot 41 treden in werking zes maanden na de inwerkingtreding van dit hoofdstuk.
HOOFDSTUK VI. - Deeltijdse arbeid.
```

### employment-competitiveness-act-1996-07-26 p-7d544809b76eb4e626d4b14f (context by lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 43. Artikel 157 van de programmawet van 22 december 1989 wordt aangevuld met volgende bepaling : "De Koning kan in andere gelijkwaardige modaliteiten voorzien".
```

### employment-competitiveness-act-1996-07-26 p-68543fbab7bba94f9ebd98fb (context by lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 50. Artikel 38 van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid wordt vervangen door de volgende bepaling :
"Art. 38. - Artikel 35 van de wet van 29 juni 1981 houdende de algemene beginselen van de Sociale Zekerheid voor werknemers wordt aangevuld met wat volgt :
De Koning kan bij een in Ministerraad overlegd besluit en volgens de voorwaarden die Hij bepaalt, aan de werkgevers van de non-profit sector die Hij bepaalt een forfaitaire vermindering van de patronale bijdrage toekennen ten belope van maximum 9 300 frank per werknemer en per kwartaal :
- voor de werknemers onderworpen aan het geheel van de stelsels beoogd in artikel 21 van deze wet;
- voor de werknemers die de Staat, de Gemeenschappen, de Gewesten, de provincies, de aan de provincies ondergeschikte instellingen, de gemeenten, de aan de gemeenten ondergeschikte instellingen, de verenigingen van gemeenten en de instellingen van openbaar nut aanwerven met een arbeidsovereenkomst."
HOOFDSTUK X. - Algemene bepalingen.
```

### employment-competitiveness-act-1996-07-26 p-4b2195e033e123ece9a7d14a (cited by lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 51. De hoofdstukken V tot en met VII treden in werking op de door de Koning bepaalde datum en ten laatste op 1 mei 1997.
```

### employment-competitiveness-act-1996-07-26 p-ffbe4d680e14e798b6ddb3ae (context by lk-7adc52ab-5c89-44bd-9265-a70d04946de3, lk-ab893221-553c-472a-8697-85318077aa24)

```text
Parlementaire werkzaamheden
Gewone zitting 1995-1996 : Kamer van volksvertegenwoordigers. Parlementaire stukken. - Wetsontwerp, nr. 609/1. - Amendementen, nr. 609/2 tot 8. - Verslag, nr. 609/9. - Tekst aangenomen door de Commissie, nr. 609/10. - Amendementen, nr. 609/11 tot 14. - Advies van de Raad van State, nr. 609/15. Amendementen, nr. 609/16. - Tekst aangenomen in plenaire vergadering en overgezonden aan de Senaat, nr. 609/17. - Beslissingen van de Parlementaire Overlegcommissie, nr. 82/9-1995 (B.Z.). Parlementaire Handelingen. - Bespreking en aanneming. Vergaderingen van 10, 12, 13 en 15 juli 1996. Senaat. Parlementaire stukken. - Ontwerp overgezonden door de Kamer van volksvertegenwoordigers, nr. 1-386/1. - Amendementen, nr. 1-386/2 en 3. - Verslagen, nr. 1-386/4 en 5. - Tekst aangenomen door de Commissie, nr.1-386/6. - Amendementen, nrs.1-386/7 tot 9. - Beslissing om niet te amenderen, nr. 1-386/10. - Beslissingen van de Parlementaire Overlegcommissie, (1995-1996) nr. 1-82/9. Parlementaire Handelingen. - Bespreking en aanneming. Vergaderingen van 22 tot 24 juli 1996.
```

### work-rules-act-1965 p-83fbcc521b5b16f817cf2bb6 (cited by lk-ab893221-553c-472a-8697-85318077aa24, lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 14bis. <W 1985-01-22/30, art. 87, 003> Wanneer de werkgever met toepassing van artikel 20bis van de arbeidswet van 16 maart 1971 de normale uurregeling wil vervangen door een van de andere uurregelingen opgenomen in het arbeidsreglement overeenkomstig artikel 6, 1°, vierde lid, c), moet hij deze vervanging ten minste zeven dagen vooraf ter kennis brengen van de betrokken werknemers door een in de lokalen van de inrichting aangeplakt bericht.
Dit bericht moet aangeplakt blijven zolang de alternatieve uurregeling van toepassing blijft.
Het bericht wordt gedagtekend en ondertekend; het vermeldt de datum van inwerkingtreding van de aangeduide uurregeling alsmede de periode tijdens welke ze van toepassing is.
Dit bericht moet bewaard worden tot zes maanden na het einde van de periode gedurende welke de wekelijkse arbeidsduur gemiddeld moet worden nageleefd.
HOOFDSTUK III. _ Bekendmaking van het arbeidsreglement.
```

### work-rules-act-1965 p-7fd53ed5abc9ae7491e10405 (cited by lk-ab893221-553c-472a-8697-85318077aa24, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 15. Een bericht met opgave van de plaats waar het arbeidsreglement kan worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.
(Het bericht met opgave van de plaats waar de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst kunnen worden geraadpleegd, moet worden aangeplakt op een zichtbare en toegankelijke plaats.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
De bij de artikelen 11 tot en met (14bis) voorgeschreven berichten en ontwerpen van reglementen of van wijziging in een bestaand reglement, moeten op dezelfde plaats worden aangeplakt. <W 1985-01-22/30, art. 88, 003>
Iedere werknemer moet, op elk ogenblik en zonder tussenpersoon, inzage kunnen nemen van het definitieve reglement en de wijzigingen er aan, in een gemakkelijk toegankelijke plaats. De werkgever geeft hem bovendien een afschrift ervan (en, indien de werknemer een student is in de zin van artikel 120 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, laat de werkgever hem een ontvangstbewijs ondertekenen.). <W 1995-03-21/32, art. 5, 009; Inwerkingtreding : 01-05-1995>
(De werknemers tewerkgesteld in een overheidsdienst moeten op een gemakkelijk toegankelijke plaats inzage kunnen hebben van de teksten waar het arbeidsreglement op basis van artikel 6, § 2 desgevallend naar verwijst.) <W 2002-12-18/55, art. 5, 015; Inwerkingtreding : 01-07-2003>
(De werkgever houdt eveneens op iedere plaats waar hij werknemers tewerkstelt een afschrift van het arbeidsreglement bij. De Koning kan de nadere regelen voor het naleven van deze verplichting bepalen.
Bovendien zendt de werkgever binnen acht dagen na de inwerkingtreding van het reglement en de wijzigingen ervan, een afschrift daarvan aan de ambtenaar door de Koning aangewezen krachtens artikel 21.) (Binnen dezelfde termijn wordt eveneens een afschrift gezonden aan de voorzitter van het bevoegde paritair comité, wanneer toepassing wordt gemaakt van artikel 20bis van de Arbeidswet van 16 maart 1971 of van de mogelijkheid om de referentieperiode zoals bepaald bij artikel 26bis, § 1, van de Arbeidswet van 16 maart 1971 of bij artikel 11bis van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten door het arbeidsreglement te verlengen.) <W 1992-06-26/30, art. 109, 006; Inwerkingtreding : 10-07-1992> <W 1996-07-26/32, art. 41, 010; Inwerkingtreding : onbepaald >
HOOFDSTUK IIIbis. - (Bijzondere regeling voor de overheidsdiensten waarop de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel van toepassing is.) <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003>
```

### work-rules-act-1965 p-920ef5bdbb166703e504bb67 (context by lk-ab893221-553c-472a-8697-85318077aa24, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 15bis. <W 2002-12-18/55, art. 6, 015; Inwerkingtreding : 01-07-2003> § 1. Dit hoofdstuk is van toepassing op de personen tewerkgesteld in de overheidsdiensten als bedoeld in artikel 1, 3°, van het koninklijk besluit van 28 september 1984.
§ 2. In dit hoofdstuk dient te worden verstaan onder :
1° "de wet van 19 december 1974" : de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
2° "het koninklijk besluit van 28 september 1984 : het koninklijk besluit van 28 september 1984 tot uitvoering van de wet van 19 december 1974 tot regeling van de betrekkingen tussen de overheid en de vakbonden van haar personeel;
3° "het gemeenschappelijk comité voor alle overheidsdiensten : het comité bedoeld in artikel 3, § 1, 3°, van de wet van 19 december 1974;
4° "het bevoegde onderhandelingscomité" : één van de onderhandelingscomités als bedoeld in artikel 5, § 1, van de wet van 19 december 1974;
5° "het bevoegde overlegcomité" : één van de overlegcomités opgericht krachtens artikel 10 van de wet van 19 december 1974.
```

### employment-competitiveness-act-1996-07-26 p-329cf198c26aa16203ec8405 (context by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 40. In artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, gewijzigd door de wet van 22 december 1989, worden de woorden "of, bij ontstentenis, het arbeidsreglement" ingevoegd na de woorden "paritaire comités".
```

### employment-competitiveness-act-1996-07-26 p-958c1015e01558683561458a (context by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 35. Indien wordt vastgesteld dat tewerkstellingsakkoorden gesloten met toepassing van dit hoofdstuk niet zijn nagekomen of indien wordt vastgesteld dat de netto-aangroei van het aantal werknemers (het gevolg is van de opslorping of de fusie van één of meerdere werkgevers of van de overdracht van personeel die in hoofde van de overdragende werkgever aanleiding gaf tot een vermindering van het arbeidsvolume in vergelijking met het kwartaal dat aan de overdracht voorafgaat,) is de werkgever gehouden tot terugbetaling van het geheel of een deel van de ten onrechte ontvangen voordelen. <W 1998-02-13/32, art. 29, 004; Inwerkingtreding : 01-01-1997>
(Lid 2 ingetrokken) <W 1998-02-13/32, art. 29, 004; Inwerkingtreding : 11-08-1996>
```

### employment-competitiveness-act-1996-07-26 p-2a6ddc46e9f1c1d0e452be0a (cited by lk-ab893221-553c-472a-8697-85318077aa24)

```text
Art. 36. Een werkgever die de vermindering geniet bedoeld in artikel 30, § 1, kan voor dezelfde werknemer gedurende dezelfde periode niet de vermindering genieten bedoeld in artikel 36 van het voornoemde koninklijk besluit van 24 december 1993 ter uitvoering van de wet van 6 januari 1989 tot vrijwaring van 's lands concurrentievermogen, noch de vrijstelling bedoeld in artikel 61 van de voornoemde wet van 21 december 1994 houdende sociale en diverse bepalingen.
Een werkgever die de vermindering geniet bedoeld in artikel 30, § 1, kan voor dezelfde werknemer gedurende dezelfde periode in voorkomend geval de vermindering genieten bedoeld in:
1° de bepalingen van artikel 35 van de wet van 29 juni 1981 houdende de algemene bepalingen van de sociale zekerheid voor werknemers;
2° de bepalingen van het koninklijk besluit nr. 483 van 22 december 1986 tot vermindering van de sociale-zekerheidsbijdragen van de werkgevers bij de indienstneming van dienstboden;
3° de bepalingen van het koninklijk besluit nr. 495 van 31 december 1986 tot invoering van een stelsel van alternerende tewerkstelling en opleiding voor jongeren tussen 18 en 25 jaar en tot tijdelijke verminderingen van de sociale-zekerheidsbijdragen van de werkgever, verschuldigd voor deze jongeren;
4° de bepalingen van het koninklijk besluit nr. 499 van 31 december 1986 tot regeling van de sociale zekerheid van sommige kansarme jongeren;
5° (Opgeheven) <W 1999-03-26/30, art. 26, 008; Inwerkingtreding : 01-04-1999>
6° de bepalingen van Hoofdstuk IV van de wet van 22 december 1995 houdende maatregelen tot uitvoering van het meerjarenplan voor werkgelegenheid.
De gelijktijdige toepassing van de verschillende verminderingen kan nooit tot gevolg hebben dat een werkgever voor dezelfde werknemer een vermindering van werkgeversbijdragen geniet die hoger is dan het bedrag van de werkgeversbijdragen voor sociale zekerheid, bedoeld in artikel 38, § 3, 1> tot 7° en 9°, en § 3bis, van de voornoemde wet van 29 juni 1981, zoals gewijzigd door de wet van 29 april 1996 houdende sociale bepalingen, voor het betrokken trimester.
HOOFDSTUK V. - Annualisering.
```

### work-rules-act-1965 p-7d86ce5d023ec0adfa04ea80 (cited by lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 6.(§ 1.) Het arbeidsreglement moet vermelden: <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
1° [8 hetzij de aanvang en het einde van de gewone arbeidsdag, het tijdstip en de duur van de rusttijden en de dagen van regelmatige onderbreking van de arbeid, hetzij het kader van de gewone arbeidstijd bestaande uit de volgende elementen:
a) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
b) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur;
d) de normale en de maximale wekelijkse arbeidsduur.]8
Wanneer in opeenvolgende ploegen wordt gewerkt, worden die vermeldingen voor elke ploeg afzonderlijk opgenomen. Het ogenblik en de wijze waarop de ploegen elkaar afwisselen worden bovendien aangegeven.
[1 Voor de deeltijdse werknemers tewerkgesteld in het kader van een variabel werkrooster, in de zin van artikel 11bis, derde lid, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, worden vermeld :
a) het dagelijks tijdvak waarbinnen arbeidsprestaties kunnen worden vastgesteld;
b) de dagen van de week waarop arbeidsprestaties kunnen worden vastgesteld;
c) de minimale en maximale dagelijkse arbeidsduur; wanneer ook de deeltijdse arbeidsregeling variabel is, wordt bovendien de minimale en maximale wekelijkse arbeidsduur vermeld;
d) de wijze waarop en de termijn waarbinnen de deeltijdse werknemers door middel van een bericht in kennis worden gesteld van hun werkroosters. Dit bericht bepaalt de individuele werkroosters en moet schriftelijk worden vastgesteld en gedateerd door de werkgever, zijn lasthebbers of aangestelden; het moet ten minste [5 zeven werkdagen]5 vooraf op een betrouwbare, geschikte en toegankelijke wijze ter kennis worden gebracht van de deeltijdse werknemers. De termijn van [5 zeven werkdagen]5 kan worden gewijzigd door een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst, zonder evenwel korter te mogen zijn dan [5 drie werkdagen]5.]1
(In geval van toepassing van de bij artikel 20bis van de arbeidswet van 16 maart 1971 bedoelde afwijking, moet het daarenboven melding maken van :
a) de gemiddelde wekelijkse arbeidsduur en het aantal arbeidsuren dat over (een referteperiode) moet worden gepresteerd; <W 1994-12-21/31, art. 80, 008; Inwerkingtreding : 02-01-1995>
b) het begin en het einde van de periode waarbinnen de wekelijkse arbeidstijd gemiddeld moet worden nageleefd;
c) de aanvang en het einde van de arbeidsdag, het tijdstip en de duur van de rusttijden van de uurregelingen die als alternatief gelden voor die bepaald in het eerste lid.) <W 1985-01-22/30, art. 86, 003>
Wat de ondergrondse werken in de mijnen, graverijen en groeven betreft, wordt de vermelding van de aanvang en van de gewone arbeidsdag vervangen door de vermelding van de uren waarop het afdalen en het opstijgen van elke ploeg een aanvang respectievelijk een einde neemt.
Met betrekking tot de werknemers die in de lokalen van de onderneming slechts aanwezig zijn om er grondstoffen en alle andere voorwerpen of documenten betreffende hun arbeid te nemen of om er de opbrengst van hun arbeid of enig ander document dienaangaande te brengen wordt de vermelding van de aanvang en van het einde van de gewone arbeidsdag vervangen door de vermelding van dag en uur waarop de lokalen toegankelijk zijn;
(Met betrekking tot de werknemers tewerkgesteld in een overheidsdienst die niet onder de toepassing valt van Hoofdstuk III, afdelingen 1 en 2, van de arbeidswet van 16 maart 1971 : de in voorkomend geval geldende variabele uurroosters met vermelding van de vastgestelde grenzen in dit verband en met verwijzing naar de betrokken teksten.) <W 2002-12-18/55, art. 4, 015; Inwerkingtreding : 01-07-2003>
2° de wijzen van meting van en controle op de arbeid met het oog op het bepalen van het loon;
```

### work-rules-act-1965 p-b02ac756b6b83d0db22bbfa4 (cited by lk-da68bd8d-8e9d-4374-ba68-6cb156673aa6, lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
3° de wijze, het tijdstip en de plaats van betaling van het loon;
4° a) [2 de procedure, met inbegrip van de formele vereisten en de opzegtermijnen, die de werkgever en de werknemer in acht moeten nemen indien de arbeidsrelatie wordt beëindigd alsook de termijn waarbinnen tegen ontslag in beroep kan worden gegaan of de verwijzing naar de wettelijke of reglementaire bepalingen die deze punten regelen;]2
b) de dringende redenen die de verbreking van de overeenkomst door de ene of de andere partij zonder opzegging rechtvaardigen, onder voorbehoud van de beoordelingsbevoegdheid van de rechtbanken;) <W 2000-08-12/62, art. 197, 013; Inwerkingtreding : 10-09-2000>
5° de rechten en plichten van het toezichthoudend personeel;
6° de straffen, het bedrag en de bestemming van de geldboeten en de tekortkomingen die zij bestraffen;
7° het beroep dat openstaat voor de werknemers die een klacht in te dienen of een opmerking te maken hebben in verband met de hun betekende straffen of die deze laatste betwisten;
8° de plaats waar de persoon te bereiken is, die overeenkomstig het Algemeen Reglement voor de arbeidsbescherming is aangewezen om de eerste hulp te verlenen;
9° de plaats waar de bij hetzelfde reglement vereiste verbandkist zich bevindt;
10° (a) de duur van de jaarlijkse vakantie evenals de nadere regelen voor toekenning van deze vakantie of de verwijzing naar de wettelijke bepalingen terzake;
b) de data van de jaarlijkse collectieve vakantie;) <W 2000-08-12/62, art. 198, 013; Inwerkingtreding : 10-09-2000>
[6 c) de door de werknemer na te leven formaliteiten wanneer een arbeidsongeschiktheid wegens ziekte of ongeval zich voordoet tijdens een periode van jaarlijkse vakantie, die worden bepaald in artikel 31/2 van de 3 juli 1978 betreffende de arbeidsovereenkomsten;"]6
11° de namen van de leden van de ondernemingsraad;
12° de namen van de leden van het comité voor veiligheid, gezondheid en verfraaiing van de werkplaatsen;
13° de namen van de leden van de syndicale afvaardiging;
14° de namen van de geneesheren, aangewezen buiten degenen die behoren tot een medische, farmaceutische of verplegingsdienst, tot wie de door een arbeidsongeval getroffene zich kan wenden, wanneer deze zijn verblijfplaats heeft buiten de streek waar de medische, farmaceutische en verplegingsdienst of de als vast erkende dokter gevestigd is;
15° het adres van de inspectiediensten waar kunnen worden bereikt de ambtenaren en beambten, belast met het toezicht op de toepassing van de wettelijke en reglementaire bepalingen in verband met de bescherming van de werknemers.
(16° [3 de vermelding van de collectieve arbeidsovereenkomsten en/of collectieve akkoorden gesloten in de onderneming en die van toepassing zijn op de werkomstandigheden en, wat betreft de collectieve arbeidsovereenkomsten die buiten de onderneming zijn gesloten, de vermelding van het bevoegde paritair orgaan waarin deze zijn gesloten;]3
(17° de identiteit van de verlener van een elektronische archiveringsdienst verantwoordelijk, bij toepassing van Titel III van de wet van 3 juni 2007 houdende diverse arbeidsbepalingen, voor de opslag van door middel van een elektronische handtekening aangegane arbeidsovereenkomsten en de elektronisch verstuurde en opgeslagen documenten in het kader van de individuele arbeidsrelatie tussen werkgever en werknemer evenals de wijze waarop de toegang van de werknemer tot deze elektronisch bij de dienstverlener opgeslagen documenten wordt gewaarborgd, ook na de beëindiging van de arbeidsrelatie;) <W 2007-06-03/81, art. 24, 020; Inwerkingtreding : 02-08-2007>
[4 18° het door de werkgever geboden recht op opleiding of de verwijzing naar de wettelijke of reglementaire bepalingen of collectieve arbeidsovereenkomsten die dit regelen;
19° de sociale zekerheidsinstelling die de sociale bijdragen in het kader van de arbeidsrelatie ontvangt;]4
```

### work-rules-act-1965 p-b849f16b65bd55ee87954a50 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde, lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Art. 5. Afzonderlijke arbeidsreglementen mogen worden opgemaakt voor de verschillende categorieën van werknemers en voor de verschillende afdelingen van de inrichting.
Afdeling 2. _ Inhoud.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

### labour-act-1971 p-486dd6ab912ed2a5e57e6811 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 18. De rusttijdregeling wordt bij verordening vastgesteld :
1° voor de door het Rijk beheerde bedrijven;
2° voor de spoor- en buurtspoorwegbedrijven; deze verordeningen behoeven goedkeuring van de Minister tot wiens bevoegdheid het Verkeerswezen behoort.
Afdeling 2. - Arbeidsduur.
```

### labour-act-1971 p-cc64248a0e5facaae025e8a0 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### work-rules-act-1965 p-d1bcc3a4e4236332f1665a9b (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Artikel 1.Deze wet is van toepassing op de werknemers en op de werkgevers.
Voor de toepassing van deze wet worden gelijkgesteld:
1° met werknemers: de personen die, anders dan krachtens een arbeidsovereenkomst, arbeid verrichten onder het gezag van een ander persoon [1 , behoudens de personen die prestaties verrichten in de zin van hoofdstuk 1 en 2 van titel 2 van de wet van 18 juli 2018 betreffende de economische relance en de versterking van de sociale cohesie, voor zover is voldaan aan de voorwaarden van artikel 26 van voormelde wet of de personen die prestaties leveren tot het verkrijgen van de vergoeding overeenkomstig artikel 90, eerste lid, 1° bis, van het Wetboek van de inkomstenbelastingen 1992]1 [2 , behoudens de personen die prestaties verrichten in de zin de wet van 24 december 2020 betreffende het verenigingswerk, voor zover is voldaan aan de voorwaarden van artikel 42 van voormelde wet]2;
2° met werkgevers: de personen die onder 1° genoemde personen tewerkstellen.
----------
(1)<W 2018-07-18/03, art. 37, 026; Inwerkingtreding : 20-02-2018>
(2)<W 2020-12-24/08, art. 53, 027; Inwerkingtreding : 01-01-2021>
```

### work-rules-act-1965 p-86bb215dad2be0dd37caae26 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 2. Deze wet is niet van toepassing op:
1° (de personeelsleden van Landsverdediging en de personeelsleden van de federale politie en van de korpsen van de lokale politie); <W 2002-12-18/55, art. 2, 015; Inwerkingtreding : 01-07-2003>
2° de personen die verbonden zijn krachtens een arbeidsovereenkomst voor dienstboden;
3° de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitende gezag van de vader, de moeder of de voogd;
4° het varend personeel van de visserijbedrijven en het varend personeel tewerkgesteld aan werken van vervoer in de lucht;
5° de doctors in de geneeskunde, tandartsen, apothekers en studenten-stagiairs die zich voorbereiden op de uitoefening van die beroepen.
(6° werknemers aangeworven in het kader van een PWA-arbeidsovereenkomst.) <W 1999-04-07/32, art. 22, 012; Inwerkingtreding : 01-01-2000>
```

### work-rules-act-1965 p-6ff3396d430c1d2b7d62871b (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 3. De Koning kan, op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad of, bij ontstentenis van een bevoegd paritair comité, op voorstel van de Nationale Arbeidsraad:
1° de bepalingen van de wet, hetzij zonder meer, hetzij met zekere aanpassingen, algemeen verbindend verklaren voor de in artikel 2 bedoelde personen;
2° de personen op wie zij van toepassing zijn, hetzij zonder meer, hetzij met inachtneming van zekere regels uitsluiten van de toepassing van de bepalingen van de wet.
Het paritair comité of de Nationale Arbeidsraad kunnen over het voorstel alleen dan op geldige wijze beraadslagen en beslissen, indien de helft van de leden die de werkgevers en de helft van de leden die de werknemers vertegenwoordigen, aanwezig zijn.
Het voorstel moet eenparig worden aangenomen door de aanwezige leden.
De voorzitters, ondervoorzitters, adviseurs, (...) en secretarissen zijn niet stemgerechtigd, met uitzondering van de ondervoorzitters van de Nationale Arbeidsraad. <KB 01-03-1971, art. 15>
HOOFDSTUK II. _ Arbeidsreglement.
Afdeling 1. _ Algemene bepalingen.
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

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

### labour-act-1971 p-fdb0b025ce4eb15762f41169 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 30. Voor de toepassing van deze afdeling wordt verstaan onder :
1° feestdagen : de feestdagen vastgesteld met toepassing van de wetgeving op de betaalde feestdagen;
2° overwerk : arbeid verricht boven het aantal arbeidsuren bepaald door of krachtens artikel 31, alsmede de arbeid die als overwerk wordt aangemerkt overeenkomstig artikel 29, § 2, ongeacht of de jeugdige werknemer al dan niet onder de toepassing van afdeling II valt.
(3° Arbeidsduur : de tijd gedurende welke de jeugdige werknemer ter beschikking is van één of meer werkgevers.) <W 1995-03-21/32, art. 6, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-061adcc0428125625676735f (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 13. De sectorale regeling van de flexibele arbeidsweek die door Art. 13. Le régime sectoriel de la semaine de travail flexible a pour
deze collectieve arbeidsovereenkomst wordt geregeld, beoogt de objectifs de réduire le nombre de journées de chômage temporaire et de
vermindering van het aantal dagen tijdelijke werkloosheid en de limiter le recours aux heures supplémentaires, en aménageant les
beperking van de overuren, door een flexibele aanpassing van de horaires de travail sur une base flexible.
uurregelingen.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-4c6755daf3ddabd1c4e30fa6 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 14. De sectorale regeling van de flexibele arbeidsweek is een Art. 14. Le régime sectoriel de la semaine de travail flexible est une
alternatief voor de regeling die door artikel 20bis van de arbeidswet van alternative au régime organisé par l’article 20bis de la loi du 16 mars 1971
16 maart 1971 wordt georganiseerd. sur le travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-06a7ed563dfa6e815a3e71f2 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 15. De toepassing van de sectorale regeling van de flexibele Art. 15. L’utilisation du régime sectoriel de la semaine de travail
arbeidsweek impliceert dat gedurende de toepassingsperiode afstand flexible entraîne renonciation, durant la période d’application, à
wordt gedaan van de toepassing van de in artikel 12 bedoelde l’application du régime général visé à l’article 12.
algemene regeling.
72202 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
Onderafdeling 2. — Bijkomende uren Sous-section 2. — Les heures complémentaires
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-bbca4ea927b4351ad55967ff (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 47. § 1. De werkgever voegt de uurroosters bij zijn arbeidsregle- Art. 47. § 1 . L’employeur joint les horaires de travail à son règlement
ment. Die toevoeging brengt, tijdens de toepassingsduur, van rechts- de travail. Cet ajout entraîne de plein droit modification du règlement
wege de wijziging van het arbeidsreglement mee. de travail pendant la période d’application.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-95efa71ecbf6996162f5d611 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
§ 2. De arbeiders worden voorafgaandelijk, via aanplakking in de § 2. Les ouvriers sont préalablement informés, par la voie d’affichage
gebouwen van de onderneming of op de bouwplaatsen, ingelicht over dans les locaux de l’entreprise ou sur les chantiers, de l’horaire
het wekelijkse uurrooster dat voortvloeit uit het gebruik van het bij hebdomadaire de travail résultant de l’utilisation du crédit visé à
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-331e98202154f4e01629c650 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
artikel 16 of 30 bedoelde krediet. l’article 16 ou à l’article 30.
Afdeling 3. — Naleving van de gemiddelde arbeidsduur Section 3. — Respect de la durée moyenne de travail
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5ddb4ada2ad459da8b3afead (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 7. § 1. Onder voorbehoud van de bijzondere bepalingen van deze Art. 7. § 1er. Sous réserve des dispositions particulières prévues dans
collectieve arbeidsovereenkomst worden de wijzigingen in de uurrege- cette convention collective de travail, les modifications aux horaires de
lingen van de onderneming doorgevoerd overeenkomstig de wet van travail applicables dans l’entreprise s’effectuent conformément aux
8 april 1965 tot instelling van de arbeidsreglementen. dispositions de la loi du 8 avril 1965 sur les règlements de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-6ba13dbf3f90aa4f3e23ad1e (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
§ 2. De termijn voor de bekendmaking in geval van wijziging van § 2. Le délai d’avertissement en cas de changement d’horaire de
uurregeling moet ook in het arbeidsreglement van de onderneming travail doit également être repris dans le règlement de travail de
worden opgenomen. Behoudens uitzonderlijke situaties bedraagt de l’entreprise. Sauf situations exceptionnelles, le délai d’avertissement est
termijn voor de bekendmaking ten minste 24 uren vooraf. d’au moins 24 heures à l’avance.
HOOFDSTUK II. — Gewoon arbeidsregime 8 uren per dag CHAPITRE II. — Régime normal de travail 8 heures par jour
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7c01af376eb7e157d3a945 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 8. De normale wekelijkse arbeidsduur is vastgesteld op 40 uren Art. 8. La durée hebdomadaire normale du travail est fixée à
en is verdeeld over de eerste vijf dagen van de week met verplichte rust 40 heures et est répartie sur les cinq premiers jours de la semaine avec
op zaterdag en op zondag. repos obligatoire le samedi et le dimanche.
HOOFDSTUK III. — 9 uren per dag CHAPITRE III. — 9 heures par jour
Uitvoering van artikel 7 van het koninklijk besluit nr. 213 mise en œuvre de l’article 7 de l’arrêté royal n° 213
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b0665986d6383a1879dfd4a3 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 11. De in toepassing van artikel 7 van het koninklijk besluit Art. 11. Les heures prestées conformément à l’article 7 de l’arrêté
nr. 213 van 26 september 1983 gepresteerde uren moeten afzonderlijk royal n° 213 du 26 septembre 1983 doivent figurer séparément sur le
worden ingeschreven op de loonafrekening van de betaalperiode décompte de paie afférant à la période de paie pendant laquelle elles
tijdens de welke zij werden gepresteerd. ont été prestées.
HOOFDSTUK IV. — 9 uren per dag - flexibele arbeidsweek CHAPITRE IV. — 9 heures par jour - semaine de travail flexible
Afdeling 1. — Algemene regeling Section 1re. — Régime général
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-badb52f22fad658b3165838c (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 12. Deze overeenkomst raakt niet aan het recht van de bij arti- Art. 12. Cette convention ne porte pas préjudice au droit qu’ont les
kel 1 van deze overeenkomst bedoelde ondernemingen te kiezen voor entreprises visées à l’article 1er d’opter pour une application du régime
de toepassing van de algemene regeling van de flexibele arbeidsweek, général de la semaine de travail flexible, tel qu’il est organisé par les
zoals georganiseerd door de bepalingen van artikel 20bis van de dispositions de l’article 20bis de la loi sur le travail du 16 mars 1971.
arbeidswet van 16 maart 1971.
Afdeling 2. — Sectorale regeling Section 2. — Régime sectoriel
Onderafdeling 1. — Principe Sous-section 1re. — Principe
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-85285b7dac88069920fbc1ed (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 4. De bepalingen van deze collectieve arbeidsovereenkomst doen Art. 4. Les dispositions de cette convention collective de travail ne
geen afbreuk aan de beschikbaarheidstijd zoals vastgesteld door het portent pas préjudice au temps de disponibilité tel que défini par
koninklijk besluit van 10 augustus 2005. l’arrêté royal du 10 août 2005.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-f4ba973c8d0872ff68229ba0 (cited by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 5. De bepalingen van deze overeenkomst zijn van toepassing op Art. 5. Les dispositions de cette convention s’appliquent aux
de in artikel 1 bedoelde werknemers die voltijds zijn tewerkgesteld. travailleurs visés à l’article 1er qui sont occupés dans un régime de
travail à temps plein.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-728b18771bc62a5ca8288666 (context by lk-f5ff5f6a-ae1c-4d32-b66b-272c8d9f0fde)

```text
Art. 6. Mits naleving van de toepasselijke procedures kan de Art. 6. Dans le respect des procédures applicables, l’employeur peut
werkgever de productietijd, de werktijd en de in de onderneming adapter le temps de production, la durée du travail et les horaires de
toegepaste uurregelingen aanpassen aan de schommelingen in de travail appliqués dans l’entreprise en fonction des variations dans
activiteit van de onderneming. l’activité de l’entreprise.
```

### labour-act-2026-05-18 p-14ab15153e444c56e1c751bc (context by lk-ffd0e074-058b-4a32-af04-7b59c8050628)

```text
Artikel 1. Deze wet regelt een aangelegenheid als bedoeld in artikel 74 van de Grondwet.
HOOFDSTUK 2. - Individuele arbeidsbetrekkingen
Afdeling 1. - Versoepelingen op het vlak van de arbeidsreglementen
Onderafdeling 1. - Versoepeling van de verplichte vermelding van de uurroosters in het arbeidsreglement
```

### working-time-definitions-royal-decree-2001 p-58507b0d92d4972d5cb7cae8 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 22. Onder " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " wordt verstaan de in de artikelen 20, 1°, en 21 bedoelde dag die gelegen is in een periode van tijdelijke werkloosheid en waarvoor de werkgever loon verschuldigd is in toepassing van artikel 13, § 2, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-0a65b2d00d68638a4ec1e2ac (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 23. Onder " afwezigheid met gewaarborgd dagloon " wordt verstaan :
1° "afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid" : de afwezigheid op het werk wegens onmogelijkheid voor de werknemer om zijn werk te verrichten ten gevolge van ziekte of ongeval, waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
2° "afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid" : de afwezigheid op het werk wegens het niet of niet tijdig aanvatten of voortzetten van het werk om een andere reden dan de in de 1° bedoelde, en waarvoor aan de werknemer in toepassing van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten het loon wordt betaald dat hem zou toegekomen zijn, indien hij zijn dagtaak normaal had kunnen volbrengen;
3° "afwezigheid eerste dag wegens slecht weer bouwbedrijf" : de afwezigheid op het werk waarvoor aan de werknemer, in afwijking van artikel 27 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten en in toepassing van artikel 2 van het koninklijk besluit van 16 december 1981 betreffende het loon van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, de helft van het normaal loon wordt betaald, indien hij het werk waaraan hij bezig was niet kan verder zetten.
```

### working-time-definitions-royal-decree-2001 p-515e720f7f4f9fc6d97859a3 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 24.
<Opgeheven bij W 2016-05-16/01, art. 20, 006; Inwerkingtreding : 02-06-2016>
```

### working-time-definitions-royal-decree-2001 p-7d34726c0c99748eabbf6b6f (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Ofschoon deze dagen zich situeren in een periode waarin betrokkene in principe ten laste is van de sociale zekerheid worden voor deze dagen geen uitkeringen toegekend aangezien de werkgever verplicht is loon te betalen voor deze dagen.
De sector werkloosheid en de sector geneeskundige verzorging en uitkeringen brengen deze wel in rekening voor de berekening van de wachttijd.
```

### working-time-definitions-royal-decree-2001 p-9bd427fcd0d3fead26eb1c77 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 23
Ofschoon arbeidsrechtelijk geen onderscheid gemaakt wordt naargelang de reden van afwezigheid waarvoor het gewaarborgd dagloon verschuldigd is, worden ten behoeve van de sociale zekerheid een drietal soorten " afwezigheden gedekt door gewaarborgd dagloon " onderscheiden : " afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid " (artikel 23, 1°), " afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid " (artikel 23, 2°) en " afwezigheid eerste dag wegens slecht weer bouwbedrijf " (artikel 23, 3°).
De Raad van State merkt op dat in artikel 27 van de wet van 3 juli 1978 niet uitgegaan wordt van de hypothese arbeidsongeschiktheid. Voor de toepassing van de sociale zekerheid dient echter een onderscheid gemaakt te worden naargelang de reden waarvoor het gewaarborgd dagloon verschuldigd is.
De " afwezigheid met gewaarborgd dagloon wegens arbeidsongeschiktheid " wordt als dusdanig gedefinieerd aangezien het arbeidstijd betreft die ten laste kan worden genomen door de arbeidsongevallenverzekering en waarvoor een specifieke terugbetalingsregeling geldt.
Indien de arbeidsongeschiktheid het gevolg is van een arbeidsongeval of een beroepsziekte, dan heeft de betrokkene voor de dag waarop het ongeval zich voordoet recht op een vergoeding gelijk aan het normaal loon (100 %) - in tegenstelling met de dagen die daarop volgen waarvoor de betrokkene recht heeft op een vergoeding gelijk aan 90 %.
De " afwezigheid eerste dag wegens slecht weer bouwbedrijf " wordt als dusdanig gedefinieerd aangezien voor deze dagen een onvolledig loon betaald wordt. Zij worden niet in aanmerking genomen door de arbeidsongevallen- en beroepsziekteverzekering voor de berekening van het gemiddeld dag/uurloon.
In artikel 23, 2° wordt bepaald wat begrepen wordt onder " afwezigheid met gewaarborgd dagloon wegens een andere reden dan arbeidsongeschiktheid ".
In het kader van de verlenging van de nabevallingsrust moet deze afwezigheid gekend zijn ten behoeve van de sector geneeskundige verzorging en uitkeringen. Het volstaat nochtans dat deze aangegeven worden samen met ander afwezigheden die voor deze doelstelling in aanmerking komen.
```

### working-time-definitions-royal-decree-2001 p-8c3f8bee1a54d24470a2503d (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 24
De in artikel 24 bedoelde carensdag wordt als dusdanig gedefinieerd ten behoeve van de sector werkloosheid en de sector geneeskundige verzorging en uitkeringen.
Voor de sector geneeskundige verzorging en uitkeringen is deze dag van belang in de gevallen waar tussenkomst verleend wordt tijdens een periode van arbeidsongeschiktheid van minder dan 14 dagen, bijvoorbeeld in geval van tijdelijke werkloosheid. In dat geval dienen ziekte-uitkeringen te worden toegekend voor alle niet bezoldigde dagen met inbegrip van de carensdag, op voorwaarde dat de sector zelf de carensdag niet toepast.
Binnen de werkloosheidsreglementering moet deze dag kunnen worden onderscheiden van de andere dagen voor de berekening van de inkomensgarantie-uitkering voor deeltijdse werknemers met behoud van rechten.
Artikelen 25 tot 30
Voormelde artikelen bevatten een aantal definities van arbeidstijd overeenstemmende met afwezigheid op het werk wegens arbeidsongeschiktheid.
Een aantal van deze afwezigheden zijn uitsluitend ten laste van de werkgever : " arbeidsongeschiktheid met gewaarborgd loon eerste week " (artikel 25) en " arbeidsongeschiktheid met gewaarborgd maandloon " (artikel 27).
De afwezigheden wegens arbeidsongeschiktheid zoals bepaald in de artikelen 26, 28, 29 en 30, kunnen geheel of gedeeltelijk ten laste worden genomen door de verplichte ziekte- en invaliditeitsverzekering voor werknemers, de arbeidsongevallen- of beroepsziekteverzekering.
De in artikel 26 gedefinieerde " arbeidsongeschiktheid met gewaarborgd loon tweede week " wordt afzonderlijk gedefinieerd omdat voor deze dagen een onvolledig loon betaald wordt. Zij worden niet in aanmerking genomen door de arbeidsongevallen- en beroepsziekteverzekering voor de berekening van het gemiddeld dag/uurloon.
Bovendien worden de dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week " in aanmerking genomen voor de opening en het behoud van het recht op arbeidsongeschiktheidsuitkeringen, ofschoon het gewaarborgd loon tweede week niet aan bijdragen onderworpen is.
Wat betreft de " arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. nr. 12bis of nr. 13bis " (artikel 28) wordt in de definiëring geen onderscheid gemaakt naargelang de oorzaak van de arbeidsongeschiktheid (ziekte/ongeval van gemeen recht, arbeidsongeval, beroepsziekte).
De aangifte van deze arbeidstijd door de werkgever moet de sectoren die deze ten laste kunnen nemen, de mogelijkheid bieden een beslissing te nemen inzake de toekenning van arbeidsongeschiktheidsuitkeringen of inzake terugbetaling van het voorschot aan de werkgever.
Deze sectoren hebben uiteraard behoefte aan de juridische kwalificatie van de oorzaak. Het is evenwel niet aangewezen deze oorzaak op te vragen aan de werkgever. De werkgever is van de uiteindelijke kwalificatie niet op de hoogte en medisch gezien is het trouwens niet eenvoudig om te bepalen of de arbeidsongeschiktheid toe te schrijven is aan een arbeidsongeval, een beroepsziekte, een andere oorzaak of aan een combinatie van beide.
Bovendien is mogelijk dat de juridische kwalificatie in de loop van de arbeidsongeschiktheidsperiode gewijzigd wordt.
```

### bad-weather-wages-royal-decree-1981 p-1c438d3f4110a625f0872ad3 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 1bis. (Ingevoegd bij <KB 1999-05-03/63, art. 1, Inwerkingtreding : 01-10-1999>) In afwijking van artikel 27, eerste lid, 2° van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, heeft recht op het loon dat hem zou zijn toegekomen indien hij zijn dagtaak normaal had kunnen volbrengen, de werkman die, op het ogenblik dat hij zich naar het werk begeeft geschikt is om te werken en die, op het ogenblik dat hij zich op de bouwplaats aanbiedt, vaststelt dat hij zijn normale arbeidstaak kan aanvatten, maar die, buiten het geval van staking, wegens het slechte weder, de arbeid waaraan hij bezig was, niet kan verder zetten.
```

### bad-weather-wages-royal-decree-1981 p-5e7e9c625e2bc683e8b5e800 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 2. <KB 1999-05-03/63, art. 2, 002; Inwerkingtreding : 01-10-1999> Wanneer de werkman die, op het ogenblik dat hij zich op het werk aanbiedt, geschikt is om te werken, tengevolge van slecht weder het werk waaraan hij bezig was niet kan verder zetten, mag de werkgever, in afwijking van de bepalingen van artikel 27, eerste lid van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten, het normaal loon voor de niet gepresteerde arbeidsuren voor de helft betalen, indien het complement ervan door het Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf uitgekeerd wordt.
```

### bad-weather-wages-royal-decree-1981 p-90bc8687ca550c35b7a6d66a (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 3. De werkgever of zijn afgevaardigde beslist of het slechte weder de schorsing van de arbeid medebrengt, welke aldus tot de in artikel 1 bedoelde betaling aanleiding geeft.
De in het eerste lid bedoelde personen beschikken over alle beoordelingsvrijheid, inzonderheid wat de vaststelling betreft van het ogenblik waarop het werk dient hervat en de verplichting welke de werkman kan worden opgelegd, zich te hunner beschikking te houden om iedere taak die hem in het raam van zijn arbeidsovereenkomst redelijkerwijze kan worden opgelegd, uit te voeren, hetzij op een beschutte plaats, hetzij na levering van een daartoe geschikte beschermingskledij.
```

### bad-weather-wages-royal-decree-1981 p-f20c12e46c9d7c8f42ffd19e (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 4. De werkgever is ontslagen van de in artikel 2 bedoelde betaling, wanneer de werkman tijdens de beschouwde dag nalaat zich te gedragen naar de onderrichtingen welke hem werden gegeven betreffende:
1° de stopzetting van het werk;
2° de hervatting van het werk;
3° het ter beschikking blijven van de werkgever;
4° de vervulling van de in artikel 3, tweede lid, bedoelde taken.
```

### rsz-dmfa-working-time-codification p-2acf779e02f5e3d7af1e1f17 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
sluiting van de onderneming ter bescherming van het leefmilieu;
feestdagen tijdens de arbeidsovereenkomst, feestdagen na beëindiging van de arbeidsovereenkomst en vervangingsdagen van een feestdag;
andere afwezigheid met behoud van normaal loon met RSZ-bijdragen (b.v. toegestane afwezigheid met behoud van loon, politiek verlof, ...);
wettelijke en bijkomende vakantie voor bedienden.
Deze code bevat alle dagen waarvoor er een loon wordt betaald waarop RSZ-bijdragen verschuldigd zijn, en die niet apart moeten worden opgegeven. Elke dag waarvoor u een loon heeft betaald en die u niet onder een andere code kan plaatsen, wordt in deze code gegroepeerd.
Ook de periode waarin het gaat om de verbreking van de arbeidsovereenkomst met betaling van een verbrekingsvergoeding wordt onder deze code aangegeven als volgt:
op de eerste tewerkstellingslijn de dagen die overeenstemmen met de periode van tewerkstelling;
op een tweede tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de verbrekingsvergoeding m.b.t. het kwartaal van de verbreking;
op een volgende tewerkstellingslijn de dagen die overeenstemmen met het gedeelte van de vergoeding m.b.t. de overige kwartalen van het lopende kalenderjaar;
enz. voor elk der latere kalenderjaren
De aanduiding van de periode waarop de vergoeding betrekking heeft (d.w.z. de begin- en einddatum van iedere tewerkstellingslijn), gebeurt dus altijd op het moment waarop de vergoeding zelf wordt aangegeven.
De periode gedekt door een verbrekingsvergoeding die in maandelijkse termijnen wordt uitbetaald en de periode gedekt door een inschakelingsvergoeding toegekend in het kader van een herstructurering, worden gespreid aangegeven over de verschillende kwartalen waarin de vergoeding wordt betaald. Indien de vergoeding dus meerdere kwartalen dekt, wordt per volledig kwartaal voor de begin- en einddatum van de tewerkstellingslijn de begin- en einddatum van dit kwartaal vermeld, zodat de begin- en einddatum van de periode gedekt door de verbrekingsvergoeding slechts voorkomen in respectievelijk het eerste en laatste kwartaal van de gedekte periode
Zoals reeds gezegd wordt een feestdag die de werkgever moet betalen en die valt na het einde van de arbeidsovereenkomst, steeds vermeld op de aangifte van het kwartaal waarin de arbeidsovereenkomst eindigt, zelfs als die feestdag in het daaropvolgende kw artaal valt
Wat betreft de afwezigheden met gewaarborgd loon is het belangrijk te noteren dat bij herval na een werkhervatting in geval van een ziekte van gemeen recht of een ongeval dat geen arbeidsongeval is, er slechts opnieuw gewaarborgd loon verschuldigd is indien de herneming ten minste veertien dagen duurt. Bij een arbeidsongeval en bij beroepsziekte daarentegen is er bij herval na een werkhervatting steeds opnieuw gewaarborgd loon verschuldigd
De wettelijke vakantiedagen die een bediende niet heeft kunnen opnemen omwille van arbeidsongeschiktheid, mogen niet onder deze code worden aangegeven. U moet ze aangeven met de indicatieve code voor de arbeidsongeschiktheid.
CODE 101
vaartdagen zeevarenden
Omwille van de bijzondere pensioenregeling van zeevarenden moet de werkgever de vaartdagen aangeven onder deze code en niet onder code 1. De standby-dagen, de bijwerkdagen en de dagen waarvoor een opzeggingsvergoeding verschuldigd is, blijven aangegeven onder prestatiecode 1.
CODE 102
opgenomen vakantiedagen zeevarenden
```

### rsz-dmfa-working-time-codification p-0d3b82aeb947f93f35941e04 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Omdat de vakantieregeling van zeevarenden op een zeer specifieke manier georganiseerd is, worden de opgenomen vakantiedagen aangegeven met een aparte prestatiecode 102. Het betreft slechts enkele aangevers.
CODE 2
wettelijke vakantie voor arbeiders
Hier vermeldt u de dagen wettelijke vakantie die de arbeider tijdens het kwartaal opnam. Het zijn de dagen gedekt door een vakantiecheque.
CODE 3
bijkomende vakantie voor arbeiders
Onder deze code worden de dagen aangegeven waarop de arbeider vakantie heeft genomen en die niet worden aangegeven onder code 2 of code 12. Het zijn dus door de werkgever betaalde dagen met loon waarop socialezekerheidsbijdragen verschuldigd zijn.
CODE 4
afwezigheid eerste dag wegens slecht weer bouwbedrijf
Het gaat hier om dagen waarvoor een onvolledig loon wordt uitbetaald. U mag deze code enkel gebruiken voor dagen waarop de werkzaamheden reeds een aanvang hebben genomen.
CODE 5
betaald educatief verlof
Het gaat hier om de dagen waarvoor de werkgever het loon betaalt en waarop de werknemer geniet van de regeling van het betaald educatief verlof. Binnen de wettelijk voorziene regels wordt het loon voor deze dagen door de bevoegde geregionaliseerde entiteit terugbetaald. Vanaf 1 april 2015 zal het contact tussen de werkgevers en de administratie met betrekking tot de aanvragen om terugbetaling nog enkel via deze weg gebeuren. Meer informatie en contactadressen zijn terug te vinden op de website FOD Werkgelegenheid, Arbeid en Sociaal Overleg.
Voor opleidingen met startdatum 1 september 2019, treedt het Vlaams equivalent in werking. Voor het Vlaams Opleidingsverlof (VOV) zal in de DmfA eveneens deze code moeten worden gebruikt om een tegemoetkoming te kunnen krijgen.
Vanaf het 1ste kwartaal 2020 moet daarbij ook in de zone 'Aantal uren Vlaams opleidingsverlof' het aantal uren afwezigheid om deze opleiding te volgen, meegegeven worden.
CODE 10
gewaarborgd loon tweede week;
feestdagen en vervangingsdagen tijdens periode van tijdelijke werkloosheid;
schorsing van de arbeidsovereenkomst voor een functie van rechter sociale zaken;
De dagen tijdelijke volledige arbeidsongeschiktheid ingevolge een arbeidsongeval of een beroepsziekte die recht geven op schadeloosstelling zijn niet in deze code vervat, maar worden aangegeven onder een specifieke indicatieve code.
```

### rsz-dmfa-working-time-codification p-86134ec69646b0ed06219fce (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
CODE 11
arbeidsongeschiktheid met aanvulling of voorschot overeenkomstig de C.A.O. 12bis/13bis
Hier gaat het:
om de dagen na de tweede week ziekte of ongeval van gemeen recht, waarvoor de werkgever een supplement betaalt bovenop de uitkering van de ziekteverzekering;
om de dagen na de eerste week in geval van arbeidsongeval of beroepsziekte, waarvoor de werkgever een supplement betaalt bovenop de uitkering in het kader van de arbeidsongevallen- of beroepsziekteverzekering.
De 7 dagen die volgen op de eerste zeven dagen arbeidsongeschiktheid ingevolge ziekte of ongeval van gemeen recht worden niet vermeld onder deze code, maar zoals gezegd onder code 10. Het gaat dan namelijk over dagen " arbeidsongeschiktheid met gewaarborgd loon tweede week".
CODE 12
vakantie krachtens algemeen verbindend verklaarde C.A.O.;
inhaalrust bouwbedrijf
Deze code bevat uitsluitend:
de niet door de werkgever betaalde vakantiedagen toegekend bij algemeen verbindend verklaarde CAO (=in de textielsector, de landbouwsector waarvan de hoofdactiviteit bestaat uit de teelt en eerste verwerking van vlas en/of hennep, de diamantsector en de binnenscheepvaart);
de dagen van inhaalrust die in de bouwsector worden toegekend in het kader van de arbeidsduurvermindering;
de door het fonds voor bestaanszekerheid betaalde inhaalrust in de sector van de handel in brandstoffen en in de diamantsector.
U mag deze code dan ook enkel gebruiken indien u actief bent in één van deze sectoren. Het gaat hier enkel om de dagen die de werknemer in het kwartaal effectief opnam.
In de "bijkomende informatie" onderaan, vindt u de datums waarop de inhaalrustdagen in de bouwsector vallen.
CODE 13
sociale promotie
Het gaat hier om een schorsing van de arbeidsovereenkomst wegens het volgen van cursussen sociale promotie.
CODE 14
aanvullende vakantiedagen bij activiteitsaanvang of -hervatting
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-1fb56fdf832ee502b54b5b18 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 2. De in artikel 1 bedoelde ondernemingen Article 2. Les entreprises et les agences d'intérim
en uitzendkantoren zijn het Fonds voor Bestaans- visées à l'article 1 er sont redevables au Fonds de
zekerheid van de Werklieden uit het Bouwbedrijf sécurité d'existence des ouvriers de la construction
een globale bijdrage van 9,12 % verschuldigd, d'une cotisation globale de 9,12% dont 9% sont
waarvan 9 % bestemd is voor de toekenning van destinés à l'octroi de timbres fidélité à leurs
getrouwheidszegels aan hun arbeiders en 0,12 % ouvriers et 0,12% à couvrir les frais de gestion.
om de beheerskosten te dekken.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-29a693436467980c32bf0ae8 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 3. De ondernemingen die bedoeld zijn Article 3. Les entreprises visées à l'article 1 er,
onder artikel 1, le lid, en die gerangschikt zijn in de alinéa 1, et classées dans la catégorie A, indice-
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries —2
categorie A, kengetal-bouw 024 of in de categorie construction 024 ou dans la catégorie B, indice-
B, kengetal-bouw 054, overeenkomstig artikel 5, 10 construction 054, conformément à l'article 5, 1° et
en 2° van de collectieve arbeidsovereenkomst van 2° de la convention collective de travail du 5 juillet
5 juli 2001 tot vaststelling van het bedrag van de 2001 fixant le montant de la cotisation au Fonds de
bijdrage aan het Fonds voor Bestaanszekerheid sécurité d'existence des ouvriers de la
van de Werklieden uit het Bouwbedrijf, zijn aan dit construction, sont en outre redevables à ce Fonds
Fonds bovendien een bijdrage verschuldigd van d'une cotisation de 2,10%, dont 2% sont destinés à
2,10 %, waarvan 2% bestemd is voor de l'octroi de timbres intempéries à leurs ouvriers et
toekenning van de weerverletzegels aan hun 0,10% à couvrir les frais de gestion.
arbeiders en 0,10% om de beheerskosten te
dekken.
Deze bijdrage is ook verschuldigd door de Cette cotisation est également due par les
uitzendkantoren voor de arbeiders die zij ter agences d'intérim pour les ouvriers qu'elles
beschikking stellen van gebruikers die mettent à la disposition d'utilisateurs classés dans
gerangschikt zijn in de categorie A, kengetal-bouw la catégorie A, indice-construction 024 ou dans la
024 of in de categorie B, kengetal-bouw 054, catégorie B, indice-construction 054, confor-
overeenkomstig artikel 5, 10 en 2° van de mément à l'article 5, 1° et 2° de la convention
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-a8853fa094cd01972aa43f72 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
collectieve arbeidsovereenkomst van 5 juli 2001 tot collective de travail du 5 juillet 2001 fixant le
vaststelling van het bedrag van de bijdrage aan het montant de la cotisation au Fonds de sécurité
Fonds voor Bestaanszekerheid van de Werklieden d'existence des ouvriers de la construction.
uit het Bouwbedrijf.
```

### pc124-cao-2019-02-14-stamps p-66e26472dc0a3b144dce0a0c (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de getrouwheidszegels zijn evenwel l'émission et la valorisation des timbres fidélité ne
niet van toepassing op de buitenlandse werkgever s'appliquent toutefois pas à l'employeur étranger
gevestigd in één van de Lidstaten van de établi dans l'un des États membres de l'Union
Europese Unie, en op de arbeiders die zij tijdelijk in européenne et aux ouvriers qu'il occupe
België tewerkstellen, wanneer deze arbeiders, voor temporairement en Belgique, lorsque ces ouvriers
de periode van tewerkstelling in België, reeds bénéficient déjà, pour la période de leur
voordelen genieten, die vergelijkbaar zijn met de occupation, d'avantages comparables aux timbres
getrouwheidszegels. fidélité.
Een vergelijkbare regeling aan de Un régime comparable aux timbres fidélité
getrouwheidszegels houdt in dat de werkgever, in implique que l'employeur est tenu, en application
toepassing van de regelingen van kracht in zijn des régimes en vigueur dans son pays, de payer
land, verplicht is om bovenop het normale loon een en plus du salaire normal, une prime (prime de fin
Ir-
premie te betalen (eindejaarspremie, kerstpremie d'année"ou 13e mois). En général, il s'agit d'une
of 13e maand). Gewoonlijk gaat het om een premie prime qui est octroyée chaque année et dont le
die jaarlijks wordt toegekend en waarvan het montant correspond environ à un mois de salaire.
bedrag ongeveer overeenstemt met een Les indemnités relatives aux vacances annuelles
maandwedde. Niet bedoeld zijn vergoedingen met des travailleurs et les indemnités de détachement
```

### pc124-cao-2019-02-14-stamps p-7e97273d9b6875796b1c1dc1 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
betrekking tot de jaarlijkse vakantie van de ne sont pas visées.
werknemer en detacheringsvergoedingen. II pC.IMC de Noé.C=
De bepalingen van deze overeenkomst over de Les dispositions de la présente convention
betaling van de bijdragen en de uitgifte en de concernant le paiement des cotisations et
valorisatie van de weerverletzegels zijn niet van l'émission et la valorisation des timbres
toepassing op buitenlandse werkgevers en op de intempéries ne s'appliquent pas aux employeurs
arbeiders die zij tijdelijk in België tewerkstellen. De étrangers et aux ouvriers qu'ils occupent
buitenlandse werkgever blijft wel gehouden de temporairement en Belgique. L'employeur étranqer
algemene Belgische wettelijke bepalingen die de reste tenu de respecter les dispositions légales
toekenning van een volledig gewaarborgd dagloon générales belges qui assurent l'octroi d'un salaire
garanderen bij onderbreking van de arbeidsdag journalier garanti de manière complète en cas
wegens weerverlet.'te 't..e."'\')(2.C \-c:cel'l .
II d'interruption d'une journée de travail suite à des
intempéries."
```

### pc124-cao-2019-02-14-stamps p-1687a4f55f54c881ed9763ce (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 3. Artikelivan de voormelde cao van 12 Article 3. L'article 1er de la CCT précitée du 12
september 2013 wordt aangevuld met een § 3 die septembre 2013, est complété avec un § 3 rédigé
als volgt luidt: comme suit:
"Een buitenlandse werkgever is gehouden zich in "Un employeur étranger est tenu de s'inscrire
te schrijven bij het in artikel 6 bedoelde auprès de l'organisme de perception visé à l'article
inningsorganisme. 6.
Een buitenlandse werkgever voldoet automatlsch Un employeur étranger satisfait à l'obligation
aan voormelde verplichting door het verrichten van précitée par le biais de la déclaration Limosa, en
de Limosa-aangifte, in toepassing van Hoofdstuk 8 application du Chapitre 8 du Titre IV de la Loi-
van Titel IV van de Programmawet (I) van 27 programme (I) du 27 décembre 2006, dans
december 2006, waarin "bouw" is aangeduid als laquelle il indique que la "construction" est la
aard van de diensten verricht in het kader van de nature des services effectués dans le cadre du
detachering in België en de vraag beantwoord is of détachement en Belgique et dans laquelle il
aan de arbeider een premie betaald wordt die répond également à la question de savoir si une
vergelijkbaar is met het in deze cao bedoelde prime comparable à l'avantage du timbre fidélité
voordeel van de getrouwheidszegel. visé par la présente CCT est versée à l'ouvrier.
Zegels buitenlandse werkgever -- CAO -14.02.2019 - CCT - Timbres employeur étranger - 2
Wanneer een buitenlandse werkgever een Lorsque un employeur étranger invoque un régime
vergelijkbare regeling inroept, beoordeelt het comparable, l'organisme de perception
voormelde inningsorganisme of die regeling al dan susmentionné juge si le régime est équivalent ou
```

### bad-weather-wages-royal-decree-1981 p-f9dcd3047ed98ece95fd9a82 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Tekst
```

### bad-weather-wages-royal-decree-1981 p-5753c1e1abfaa2c7cc0efbff (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 1. Dit besluit is van toepassing op de werkgevers en de werklieden van de ondernemingen, die onder het Paritair Comité voor het bouwbedrijf ressorteren met de volgende normale activiteit:
_ geregeld optrekken van gebouwen door ondernemingen en particulieren voor eigen rekening of voor de verkoop van deze gebouwen;
_ verhuren van materieel aan bouwondernemingen;
_ zee- en rivierwerken, met inbegrip van het vlot trekken van boten en schepen, alsmede het opruimen van wrakken;
_ baggerwerken;
_ grondwerken, met inbegrip van boren, diepboren, uitgraven van putten, draineren en verlagen van de grondwaterstand;
_ funderingswerken, met inbegrip van heipalen, paalplanken en grondverbeteringswerken door welk systeem ook;
_ werk aan wegen, vliegveldbanen, fietspaden, voegwerk, straatwerk en wegbebakening;
_ metsel- en betonwerk, leggen van riolen en het bouwen van fabrieksschoorstenen;
_ de fabricage en tevens het plaatsen van prefabelementen zo deze activiteiten hoofdzakelijk door de onderneming worden uitgevoerd;
_ het plaatsen van prefabelementen;
_ werken voor het restaureren, reinigen en wassen van gevels en monumenten;
_ slopings- en slechtingswerken;
_ werken van asfalteren en bitumeren;
_ werken van aanleg en onderhoud van spoorwegen;
_ werken van oprichting van steigers;
_ werken tot geschikt maken voor de aanleg van speelpleinen, sportterreinen, parken en tuinen, tenzij zulks de bijkomstige activiteit is van een onderneming, die onder het Paritair Comité voor het tuinbouwbedrijf ressorteert;
_ werken van aanlegging van allerlei ondergrondse leidingen zoals watervoorziening, electrische kabels;
_ plaatsen van afsluitingen;
_ het vervoer te water eventueel door één der hiervoren genoemde ondernemingen ter uitvoering van de gewone activiteit van deze onderneming;
```

### bad-weather-wages-royal-decree-1981 p-dd8beaf8bb54f8208a2d809b (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
_ voegwerken;
_ dakbedekkingen.
```

### bad-weather-wages-royal-decree-1981 p-8f2e3f52dbab2158457bad7f (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 5. Het koninklijk besluit van 27 december 1963 betreffende de bezoldiging van de werklieden uit het bouwbedrijf voor de ingevolge slecht weder verloren arbeidsuren, wordt opgeheven.
```

### pc124-cao-2019-02-14-stamps p-3394423aebe19728bd0da889 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 1. Deze CAO is van toepassing op de Article 1er. La présente CCT est applicable aux
werkgevers en de arbeiders van de employeurs et aux ouvriers des entreprises qui
ondernemingen die behoren tot het Paritair Comité ressortissent à la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Onder arbeiders wordt verstaan de arbeiders en de Par ouvriers, on entend les ouvriers et les
arbeidsters. ouvrières.
Deze cao heeft tot doel de cao van 12 september La présente CCT a pour but de modifier la CCT du
2013 betreffende de toekenning van 12 septembre 2013 relative à l'octroi des timbres
getrouwheidszegels en weerverletzegels fidélité et des timbres intempéries (numéro
(registratienummer: 117345/CO/124000) te d'enregistrement: 117345/CO/124000) afin de
wijzigen ten einde te bepalen dat buitenlandse déterminer que des employeurs étrangers satisfont
werkgevers door het verrichten van de Limosa- automatiquement à leur obligation de s'inscrire à
aangifte automatisch voldoen aan hun I'OPOC en faisant la déclaration Limosa.
inschrijvingsplicht bij POOK.
Hoofdstuk 2 ~ Wijzigende bepaling Chapitre 2 - Disposition modificative
```

### pc124-cao-2019-02-14-stamps p-09f29ea23ef097b3738792f7 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 2. Artikel 1, § 2 van de voormelde cao van Article 2. L'article 1er, §2 de la CCT précitée du 12
12 september 2013 wordt vervangen door de septembre 2013, est remplacés par les
volgende bepalingen: dispositions suivantes:
U§ 2. In overeenstemming met artikel 5 van de wet "§ 2. Conformément à l'article 5 de la loi du
van 5 maart 2002 tot omzetting van de richtlijn 5 mars 2002 transposant la directive 96/71/CE du
96/71/EG van het Europees Parlement en de Raad Parlement européen et du Conseil du
van 16 december 1996 betreffende de 16 décembre 1996 concernant le détachement de
terbeschikkingstelling van werknemers met het oog travailleurs effectué dans le cadre d'une prestation
op het verrichten van diensten, en tot invoering van de services et instaurant un régime simplifié pour
een vereenvoudigd stelsel betreffende het la tenue de documents sociaux par les entreprises
bijhouden van sociale documenten door qui détachent des travailleurs en Belgique, les
ondernemingen die in België werknemers ter timbres fidélité et les timbres intempéries visés par
beschikking stellen, maken de getrouwheidszegels la présente convention appartiennent aux
en weerverletzegels bedoeld bij deze overeen- conditions de travail et de salaire que doit
komst deel uit van de arbeids- en loonvoorwaarden respecter un employeur étranger qui occupe des
na te leven door een buitenlandse werkgever die in travailleurs étrangers en Belgique et dont l'activité
België gedetacheerde werknemers tewerkstelt en relève de la compétence de la Commission
wiens activiteit onder de bevoegdheid van het paritaire de la Construction.
Paritair Comité voor het Bouwbedrijf ressorteert.
Zegels buitenlandse werkgever -- CAO - 14.02.2019 - CCT - Timbres employeur étranger - 1
```

### pc124-stamps-cao-binding-2014-04-28 p-3225c4af9b6ef6a930554311 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
28 APRIL 2014. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2014-04-28 p-e95e3a7d1f0bdd36b33230ed (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 september 2013, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2014-04-28 p-f9b1e9865fdddb8948c9df9f (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 28 april 2014.
FILIP
Van Koningswege :
De Minister van Werk,
Mevr. M. DE CONINCK
_______
Nota
(1) Verwijzing naar het Belgisch Staatsblad :
Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Bijlage
Paritair Comité voor het bouwbedrijf
Collectieve arbeidsovereenkomst van 12 september 2013
Toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 11 oktober 2013 onder het nummer 117345/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2014-04-28 p-2adc7c8aee3ca2770448b434 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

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
Inhoudstafel van 19 augustus 2014
Numac : 2014201989
2014201989
```

### pc124-stamps-cao-binding-2014-04-28 p-4a2c0a2ca99ff4acae8d7bf9 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 25. De Patronale Dienst voor Organisatie en Kontrole van de Bestaanszekerheidsstelsels, vereniging zonder winstbejag, is onder de bij artikel 23 van de statuten van het "Fonds voor bestaanszekerheid van de werklieden uit het bouwbedrijf" gestelde voorwaarden, belast met de administratieve, boekhoudkundige en financiële organisatie van de verrichtingen die voortvloeien uit de toepassing van deze collectieve arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde betalingsinstellingen, de nodige rechtvaardigingsstaten met het oog op de toekenning van de bedragen die deze instellingen nodig hebben om hun verplichtingen na te komen.
HOOFDSTUK VIII. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2014-04-28 p-d10d46e958a471bce2ddb2db (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 26. Deze collectieve arbeidsovereenkomst treedt in werking op 1 september 2013. De nieuwe bepalingen over het opmaken en verzenden van de documenten van de zegels zijn van toepassing voor elke uitgifte van zegels vanaf die datum, ook met betrekking tot voorbije dienstjaren.
Deze overeenkomst vervangt de collectieve arbeidsovereenkomst van 13 september 2007 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 87528/CO/124).
Zij wordt gesloten voor een onbepaalde tijd met dien verstande dat ze te allen tijde kan worden aangepast aan bepalingen van andere in het Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsovereenkomsten.
Zij kan door één der partijen worden opgezegd met inachtneming van een opzeggingstermijn van twee jaar. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van 28 april 2014.
De Minister van Werk,
Mevr. M. DE CONINCK
```

### pc124-stamps-cao-binding-2014-04-28 p-f5040f5c90ba411d942d3ec3 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2014-08-19&lg_txt=n&numac_search=2014201989 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 19 augustus 2014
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

### pc124-stamps-cao-binding-2019-06-23 p-12025d501fb8151fe7cfe714 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (1)
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités, inzonderheid op artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### pc124-stamps-cao-binding-2019-06-23 p-c2837441aa5b614180ada3f4 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-stamps-cao-binding-2019-06-23 p-f46e3b0039289c694e3cc7de (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 2. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
Gegeven te Brussel, 23 juni 2019.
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
Collectieve arbeidsovereenkomst van 14 februari 2019
Wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (Overeenkomst geregistreerd op 22 maart 2019 onder het nummer 151099/CO/124)
HOOFDSTUK I. - Toepassingsgebied
```

### pc124-stamps-cao-binding-2019-06-23 p-63c2236f55a7abc8e29c95ce (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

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
Inhoudstafel van 11 juli 2019
Numac : 2019202458
2019202458
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2019-06-23 p-817354f82bc777940b4e16b2 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 september 2013 die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 juni 2019.
De Minister van Werk,
K. PEETERS
```

### pc124-stamps-cao-binding-2019-06-23 p-0471cc1b388e8664578b6ceb (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52)

```text
Links :
https://www.ejustice.just.fgov.be/cgi/article.pl?language=nl&sum_date=2019-07-11&lg_txt=n&numac_search=2019202458 Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 11 juli 2019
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

### working-time-definitions-royal-decree-2001 p-1b994f21f1c9887cb802b504 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b, lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 69. De definities inzake arbeidstijdgegevens die voorkomen in de regelingen opgesomd in artikel 1 en niet overeenstemmen met de in dit besluit opgenomen definities, worden met ingang van de inwerkingtreding van dit besluit van rechtswege vervangen door deze definities. De Koning kan afwijkingen bepalen op de in dit besluit genomen definities.
Afwijkingen op de in dit besluit genomen definities zijn slechts toegelaten na het met redenen omkleed advies van het Algemeen Coördinatiecomité bij de Kruispuntbank van de sociale zekerheid en van de Nationale Arbeidsraad.
```

### working-time-definitions-royal-decree-2001 p-35f3e7f1003edaec5652d066 (cited by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b, lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 70. Dit besluit treedt in werking op een door de Koning te bepalen datum.
(Nota : Inwerkingtreding vastgesteld op 01-01-2003 door KB 2002-11-05/41, art. 1)
```

### working-time-definitions-royal-decree-2001 p-21c7c44e016d185fa760d358 (context by lk-065ddfdb-a69e-4be7-8071-3813a7cb5d52, lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b, lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 71. Onze Minister van Werkgelegenheid, Onze Minister van Sociale Zaken en Pensioenen, zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
```

### working-time-definitions-royal-decree-2001 p-9ca659de096cfdfe95754c5d (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 19quater. [1 Onder "aanvullende vakantie" wordt verstaan de afwezigheid van het werk ingevolge schorsing van de uitvoering van de arbeidsovereenkomst wegens jaarlijkse vakantie bedoeld in artikel 17bis van de wetten betreffende de jaarlijkse vakantie van de werknemers gecoördineerd op 28 juni 1971.]1
----------
(1)<Ingevoegd bij W 2014-04-25/77, art. 32, 005; Inwerkingtreding : 01-04-2012>
```

### working-time-definitions-royal-decree-2001 p-552098d552bba887c88bed4a (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 20. Onder " feestdag " wordt verstaan :
1° "de feestdag tijdens de arbeidsovereenkomst" : de afwezigheid op het werk overeenkomstig de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen, met behoud van het normaal loon in toepassing van de artikelen 9, 11, 12 en 13, § 1, van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen, met uitzondering van de feestdag bedoeld in artikel 22;
2° "de feestdag na beëindiging van de arbeidsovereenkomst" : de dag waarvoor de werkgever na beëindiging van de arbeidsovereenkomst aan de werknemer loon verschuldigd is in toepassing van artikel 14 van het koninklijk besluit van 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de wet van 4 januari 1974 betreffende de feestdagen.
```

### working-time-definitions-royal-decree-2001 p-a909060b424871d0979ccf92 (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 21. Onder " vervangingsdag van een feestdag " wordt verstaan de afwezigheid op het werk ingevolge vervanging van een feestdag die samenvalt met een zondag of een gewone inactiviteitsdag, overeenkomstig de bepalingen van afdeling 2, hoofdstuk II van de wet van 4 januari 1974 betreffende de feestdagen, met uitzondering van de vervangingsdag bedoeld in artikel 22.
```

### working-time-definitions-royal-decree-2001 p-3d7e94dbbc22c8ec3682e51b (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b, lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Over hoeveel dagen en over welke dagen van de week deze uren gespreid zijn, wordt aangeduid in het in artikel 8 gedefinieerde werkrooster.
De hoeveelheid te presteren arbeid zoals aangeduid in het werkrooster voor een bepaald tijdvak stemt niet noodzakelijk overeen met het " normaal gemiddeld aantal uren per week ". Het werkrooster kan zodanig opgesteld zijn dat gedurende een bepaald tijdvak gemiddeld 40 uren per week gearbeid wordt terwijl het " normaal gemiddeld aantal uren per week " slechts 38 bedraagt. Door toekenning van inhaalrustdagen voorzien in het werkrooster blijft de gemiddelde wekelijkse arbeidsduur gehandhaafd. De werkgever dient deze tijdelijke wijziging van de gemiddelde wekelijkse arbeidsduur niet aan te geven; zij zal niettemin blijken uit de opgave van het werkrooster voor een bepaalde tijdseenheid.
De artikelen 9 en 10 definiëren wat begrepen wordt onder voltijdse en deeltijdse werknemer.
Onder " voltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet.
De maximale wettelijke arbeidsduur kan worden ingekort bij al dan niet algemeen verbindend verklaarde sectoriële cao, bij cao op het niveau van de onderneming, bij andere akkoorden of bij arbeidsreglement. In ondernemingen waar geen arbeidsreglement kan worden opgelegd kan de maximale wettelijke arbeidsduur worden ingekort voor een groep werknemers bij individuele overeenkomsten.
Onder " deeltijdse werknemer " wordt verstaan de werknemer wiens normale contractuele arbeidsduur gemiddeld lager is dan de arbeidsduur van de maatpersoon.
Tenslotte wordt in artikel 11 ten behoeve van een aantal sectoren de notie vaste arbeidsregeling gedefinieerd. De aangifte ervan is cruciaal om de sectoren toe te laten de nodige conversies te doen naar het totaal in aanmerking te nemen dagen.
Artikelen 12 tot 15
In deze artikelen worden een viertal soorten arbeidsprestaties gedefinieerd : " normale werkelijke arbeid " (artikel 12), " meerprestaties zonder inhaalrust " (artikel 13), " meerprestaties mits inhaalrust " (artikel 14) en " andere meerprestaties mits inhaalrust " (artikel 15).
Met " normale werkelijke arbeid " wordt bedoeld : prestaties die geen aanleiding geven tot overloon, noch tot inhaalrust.
Meerprestaties daarentegen worden hier gedefinieerd als zijnde de prestaties die aanleiding geven tot overloon en/of inhaalrust.
Binnen de meerprestaties die recht geven op overloon wordt een onderscheid gemaakt tussen " meerprestaties zonder inhaalrust " (b.v. dringende arbeid aan machines, arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval), en " meerprestaties mits inhaalrust " (b.v. werken aan inventarissen en balansen, voorbereidend werk of nawerk,...).
Tenslotte zijn er de " andere meerprestaties mits inhaalrust " waarvoor geen overloon verschuldigd is omdat deze deel uitmaken van een regeling van de arbeid, maar wél aanleiding geven tot inhaalrust (b.v. in het kader van ploegenarbeid).
De aangifte van de inhaalrust veronderstelt dat de in de artikelen 14 en 15 bedoelde meerprestaties onbetaald zijn en in principe niet aangegeven worden.
Niettemin wordt voorgesteld dat de werkgever in dit geval toch aangifte doet van deze meerprestaties en wel om de hierna vermelde reden.
Op het moment van het risico moeten de betrokken sectoren kunnen nagaan voor hoeveel arbeidstijd de betrokkene nog ten laste is van de werkgever.
```

### working-time-definitions-royal-decree-2001 p-dbe47cd5b70a99de4907cc79 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b, lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Artikel 16
De eerste bepaling van dit artikel definieert wat moet worden begrepen onder inhaalrust. Hierbij wordt geen onderscheid gemaakt naargelang deze inhaalrust toegekend wordt ingevolge de prestaties bedoeld in artikel 14, of ingevolge prestaties bedoeld in artikel 15.
Ten behoeve van de sociale zekerheid is het irrelevant onderscheid te maken binnen de inhaalrust naargelang de aard van de prestaties : in beide gevallen betreft het immers arbeidstijd, overeenstemmende met de in artikel 14 en/of 15 omschreven prestaties, die bezoldigd is en niet ten laste kan worden genomen door de sociale zekerheid.
De inhaalrustdagen waarop de werknemer recht heeft in het kader van een vermindering van de arbeidsduur (artikel 16, 3°), worden afzonderlijk gedefinieerd aangezien zij voor de vaststelling van het loon en voor de toekenning van sociale prestaties op een specifieke wijze behandeld worden. Anders dan de in artikel 16, 2° bedoelde inhaalrust zijn zij niet sowieso bezoldigd.
De afwezigheidsdagen die toegekend worden in de bouwsector op grond van het koninklijk besluit nr. 213 van 26 september 1983 of bij een binnen het paritair comité voor het bouwbedrijf afgesloten C.A.O. - in de huidige praktijk niet zelden verkeerdelijk als " vakantiedagen " gekwalificeerd - worden voortaan gedefinieerd als " inhaalrust bouwbedrijf " (artikel 16, 2°). Zij worden toegekend in het kader van een regeling van arbeidsduurvermindering.
In haar advies over het koninklijk besluit tot het in overeenstemming brengen van sommige koninklijke besluiten merkt de Raad van State op dat de wijzigingen ingevolge de eenvormige definiëring geen voldoende rechtsgrond vinden in artikel 39 van de wet van 26 juli 1996.
Nochtans heeft de Ministerraad met het oog op vereenvoudiging en harmonisering eertijds geopteerd de bestaande regeling inzake vrijstelling van sociale zekerheidsbijdragen te behouden, met dien verstande dat zowel de inhaalrustdagen-K.B. als de inhaalrustdagen-C.A.O. beschouwd worden als gelijkgestelde dagen.
Dit impliceert niet alleen dat bedoelde dagen eenvormig gedefinieerd worden; maar dat zij tevens in de bestaande reglementeringen gelijkgesteld worden.
Artikelen 17, 18 en 19
Voormelde artikelen definiëren wat begrepen wordt onder afwezigheid op het werk wegens jaarlijkse vakantie. Er wordt een onderscheid gemaakt tussen " wettelijke vakantie " (artikel 17), " vakantie krachtens algemeen verbindend verklaarde C.A.O. " (artikel 18) en " bijkomende vakantie " (artikel 19).
De wettelijke vakantie wordt als dusdanig gedefinieerd omwille van de verschillende betalingsbron naargelang het gaat om een arbeider of een bediende (vakantiekassen of werkgever).
Bovendien kunnen de wettelijke vakantiedagen - anders dan de aanvullende of bijkomende vakantie - in de onderscheiden reglementeringen niet beschouwd worden als een loutere afwezigheid met behoud van loon.
Zo bijvoorbeeld gelden specifieke regels wat betreft de uitputting ervan alvorens ten laste te vallen van de sociale zekerheid.
De vakantiedagen toegekend bij algemeen verbindend verklaarde C.A.O. o.b.v. van artikel 6 van de gecoördineerde wetten op de jaarlijkse vakantie worden afzonderlijk gedefinieerd in artikel 18.
Aangezien de kwalificatie van de Vacantex-vakantiedagen als conventioneel aanvullende vakantiedagen een loonkostenverhoging van ongeveer 1 % zou betekenen, werd eertijds geopteerd de bestaande regeling te behouden.
De in artikel 19 gedefinieerde vakantie wordt aangeduid met de notie " bijkomende vakantie " om verwarring te vermijden met de notie " aanvullende vakantie voor jeugdige werknemers " zoals omschreven in de gecoördineerde wetten op de jaarlijkse vakantie. Er wordt geen onderscheid gemaakt naargelang deze vakantie toegekend wordt bij C.A.O. al dan niet afgesloten in een paritair orgaan.
Artikelen 20, 21 en 22
In de voormelde artikelen worden een viertal soorten feestdagen onderscheiden : " de feestdag tijdens de arbeidsovereenkomst " (artikel 20, 1°), " de vervangingsdag van een feestdag " (artikel 21), " de feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " (artikel 22) en " de feestdag na beëindiging van de arbeidsovereenkomst " (artikel 20, 2°).
De vervangingsdag van een feestdag wordt afzonderlijk gedefinieerd aangezien de werkgever ertoe gehouden is het loon verder te betalen voor vervangingsdagen die zich situeren in de periode van dertig dagen die volgt op de aanvang van de schorsing van de arbeidsovereenkomst ingevolge ziekte of ongeval van gemeen recht, arbeidsongeval of beroepsziekte, of bevallingsrust. Voor deze dagen worden geen uitkeringen toegekend.
De " feestdag na beëindiging van de arbeidsovereenkomst " en de " feestdag of vervangingsdag tijdens een periode van tijdelijke werkloosheid " betreffen twee bijzondere types van dagen die ten behoeve van de sociale zekerheid onderscheiden worden van overige feestdagen en vervangingsdagen.
```

### royal-decree-1974-04-18 p-1a3a0aea0b02f5cc1199aad9 (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 13. <KB 1984-01-06/30, art. 1, 003> � 1. Onverminderd de toepassing van de bepalingen van dit hoofdstuk, blijft de werkgever ertoe gehouden het loon te betalen van de feestdag die samenvalt met een werkloosheidsdag en die valt tijdens een regeling van gedeeltelijke werkloosheid bij toepassing van de artikelen 49 tot 51 van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
� 2. (In afwijking op � 1, is het loon verschuldigd door de werkgever beperkt tot het brutoloon van de feestdag, verminderd met de sociale zekerheidsbijdragen bedoeld in artikel 38, � 2, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid der werknemers voor ��n, twee, drie, vier, vijf, zes, zeven, acht, negen feestdagen die met een werkloosheidsdag samenvallen vanaf respectievelijk de 26e, 51e, 76e, 101e, 126e, 151e, 176e, 201e en 226e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar of vanaf respectievelijk de 31e, 61e, 91e, 121e, 151e, 181e, 211e, 241e, 271e dag gedeeltelijke werkloosheid gedurende hetzelfde kalenderjaar wanneer het een arbeidsregeling van zes dagen per week betreft.) <KB 1989-03-23/30, art. 1, 004; Inwerkingtreding : 1989-01-01>
� 3. (opgeheven) <KB 1989-03-23/30, art. 2, 004; Inwerkingtreding : 1989-01-01>
```

### royal-decree-1974-04-18 p-eaa5a941b4d0181223921aff (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 14. <KB 1989-03-23/30, art. 3, 004; Inwerkingtreding : 1989-01-01> (De werkgever blijft gehouden tot betaling van :
1� het loon voor ��n feestdag die valt in de periode van veertien dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van vijftien dagen tot ��n maand in dienst van de onderneming is gebleven;
2� het loon voor de feestdagen die vallen in de periode van dertig dagen die volgt op het einde van de arbeidsovereenkomst of van de verrichting van de arbeid, voor zover de werknemer, zonder onderbreking die aan hem is toe te schrijven, gedurende een periode van meer dan ��n maand in dienst van de onderneming is gebleven.
Gelden niet als onderbreking van de in het eerste lid bedoelde perioden van tewerkstelling, de dagen waarop gewoonlijk niet wordt gewerkt. Deze dagen worden mee in aanmerking genomen voor de bepaling van de duur van de periode van tewerkstelling.) <KB 1999-05-25/48, art. 1, 005; Inwerkingtreding : 29-06-1999>
Behalve in het geval waarin de arbeidsovereenkomst zou be�indigd worden ten gevolge van een staking, is de bepaling van het eerste lid niet van toepassing wanneer de werknemer de arbeidsovereenkomst be�indigt zonder een dringende reden of wanneer de werkgever ze om een dringende reden be�indigt.
De verplichting tot betaling van het loon houdt in elk geval op zodra de werknemer begint te arbeiden voor een nieuwe werkgever.
```

### royal-decree-1974-04-18 p-8644b7f4f5d8ce5d4fd1e20e (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 15. De werknemer die voor een feestdag een vergoeding ontvangt op grond van de wetgeving betreffende de arbeidsongevallen of van die inzake de beroepsziekten, heeft alleen maar recht op het verschil tussen het loon, berekend overeenkomstig de bepalingen van hoofdstuk II, en de vergoeding die ter uitvoering van de voornoemde wetgevingen wordt betaald.
HOOFDSTUK IV. _ Slotbepalingen.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-1ea2a507e3b9dcb48af084cb (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 2. La Ministre qui a l’Emploi dans ses attributions est chargée Art. 2. De Minister bevoegd voor Werk is belast met de uitvoering
de l’exécution du présent arrêté. van dit besluit.
Donné à Bruxelles, le 24 octobre 2008. Gegeven te Brussel, 24 oktober 2008.
ALBERT ALBERT
Par le Roi : Van Koningswege :
La Vice-Première Ministre De Vice-Eerste Minister
et Ministre de l’Emploi et de l’Egalité des Chances, en Minister van Werk en Gelijke Kansen,
Mme J. MILQUET Mevr. J. MILQUET
Note Nota
(1) Référence au Moniteur belge : (1) Verwijzing naar het Belgisch Staatsblad :
Loi du 5 décembre 1968, Moniteur belge du 15 janvier 1969. Wet van 5 december 1968, Belgisch Staatsblad van 15 januari 1969.
Annexe Bijlage
Commission paritaire de la construction Paritair Comité voor het bouwbedrijf
Convention collective de travail du 10 avril 2008 Collectieve arbeidsovereenkomst van 10 april 2008
Payement du salaire affèrent aux jours fériés du 1er janvier et de Noël Betaling van loon voor de feestdagen van 1 januari en Kerstmis
(Convention enregistrée le 22 avril 2008 (Overeenkomst geregistreerd op 22 april 2008
sous le numéro 87941/CO/124) onder het nummer 87941/CO/124)
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-b060974586b762e32d80d022 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Article 1er. La présente convention collective de travail s’applique Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op
aux employeurs et aux ouvriers des entreprises ressortissant à la de werkgevers en de arbeiders van de ondernemingen die onder de
Commission paritaire de la construction. bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren.
L’on entend par ″ouvriers″ : les ouvriers et les ouvrières. Onder ″arbeiders″ wordt verstaan : de arbeiders en arbeidsters.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-83181012a7fff3f224768663 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 2. Pour le paiement du salaire afférent aux jours fériés du Art. 2. Voor de betaling van het loon van de feestdagen van
1er janvier et de Noël, les périodes de quatorze et de trente jours, fixées 1 januari en Kerstmis worden de periodes van veertien en dertig dagen,
par l’article 14, alinéa 1er, 1° et 2°, de l’arrêté royal du 18 avril 1974 bepaald in artikel 14, 1e lid, 1° en 2°, van het koninklijk besluit van
déterminant les modalités générales d’exécution de la loi du 4 jan- 18 april 1974 tot bepaling van de algemene wijze van uitvoering van de
vier 1974 relative aux jours fériés, sont portées à soixante jours. wet van 4 januari 1974 betreffende de feestdagen, op zestig dagen
gebracht.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-1fe24f168e6365ff68bd7a4c (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Art. 3. La présente convention collective de travail entre en vigueur Art. 3. Deze collectieve arbeidsovereenkomst treedt in werking op
le 1er mai 2008 et est donc applicable pour la première fois au paiement 1 mei 2008 en is dus voor het eerst van toepassing voor de feestdag van
du salaire afférent au jour férié de Noël 2008. Elle remplace la Kerstmis 2008. Zij vervangt de collectieve arbeidsovereenkomst van
convention collective de travail du 30 juin 1980 relative au paiement 30 juni 1980 betreffende de betaling van het loon voor de feestdagen
du salaire afférent aux jours fériés du 1er janvier et de Noël. van 1 januari en Kerstmis.
Elle est conclue pour une durée indéterminée, étant entendu qu’elle Zij wordt gesloten voor een onbepaalde tijd met dien verstand dat ze
peut, en tout temps, être mise en concordance avec les dispositions te allen tijde kan worden aangepast aan bepalingen van andere in het
d’autres conventions collectives de travail conclues au sein de la Paritair Comité voor het bouwbedrijf gesloten collectieve arbeidsover-
Commission paritaire de la construction. eenkomsten.
Elle peut être dénoncée par l’une des parties, moyennant un préavis Zij kan door één der partijen worden opgezegd met in achtneming
de six mois, signifié par lettre recommandée au président de la van een opzeggingstermijn van zes maanden. De opzegging wordt
Commission paritaire de la construction. betekend bij aangetekend schrijven, gericht aan de voorzitter van het
Paritair Comité voor het bouwbedrijf.
Vu pour être annexé à l’arrêté royal du 24 octobre 2008. Gezien om te worden gevoegd bij het koninklijk besluit van
24 oktober 2008.
La Vice-Première Ministre De Vice-Eerste Minister
et Ministre de l’Emploi et de l’Egalité des Chances, en Minister van Werk en Gelijke Kansen,
Mme J. MILQUET Mevr. J. MILQUET
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-50c6858ad1242728934af20a (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition de la Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
er
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-59fc50737c7e2bce64c8bf48 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
Article 1 . Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 10 avril 2008, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 10 april 2008,
paritaire de la construction, concernant le payement du salaire afférent gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de
aux jours fériés du 1er janvier et de Noël. betaling van loon voor de feestdagen van 1 januari en Kerstmis.
```

### pc124-cao-2008-04-10-new-year-christmas-pay-binding-royal-decree-2008-10-24 p-8a5e4cfb121c67da9d3099f1 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b)

```text
6264 MONITEUR BELGE — 28.01.2009 − Ed. 2 — BELGISCH STAATSBLAD
SERVICE PUBLIC FEDERAL EMPLOI, FEDERALE OVERHEIDSDIENST WERKGELEGENHEID,
TRAVAIL ET CONCERTATION SOCIALE ARBEID EN SOCIAAL OVERLEG
F. 2009 — 282 [C − 2008/13486] N. 2009 — 282 [C − 2008/13486]
24 OCTOBRE 2008. — Arrêté royal rendant obligatoire la convention 24 OKTOBER 2008. — Koninklijk besluit waarbij algemeen verbin-
collective de travail du 10 avril 2008, conclue au sein de la dend wordt verklaard de collectieve arbeidsovereenkomst van
Commission paritaire de la construction, concernant le payement 10 april 2008, gesloten in het Paritair Comité voor het bouwbedrijf,
du salaire afférent aux jours fériés du 1er janvier et de Noël (1) betreffende de betaling van loon voor de feestdagen van 1 januari en
Kerstmis (1)
ALBERT II, Roi des Belges, ALBERT II, Koning der Belgen,
A tous, présents et à venir, Salut. Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Vu la loi du 5 décembre 1968 sur les conventions collectives de travail Gelet op de wet van 5 december 1968 betreffende de collectieve
et les commissions paritaires, notamment l’article 28; arbeidsovereenkomsten en de paritaire comités, inzonderheid op
```

### working-time-definitions-royal-decree-2001 p-7075ec7f0a738456d2069621 (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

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
Dossiernummer : 2001061057
Naar boven
Naar boven
```

### working-time-definitions-royal-decree-2001 p-8f8c9cd6ff9171d075425776 (cited by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Titel
2001022461
10 JUNI 2001. - Koninklijk besluit tot eenvormige definiëring van begrippen met betrekking tot arbeidstijdgegevens ten behoeve van de sociale zekerheid, met toepassing van artikel 39 van de wet van 26 juli 1996 tot modernisering van de sociale zekerheid en tot vrijwaring van de leefbaarheid van de wettelijke pensioenstelsels. (NOTA : Raadpleging van vroegere versies vanaf 31-07-2001 en tekstbijwerking tot 09-03-2022)
Bron: Sociale Zaken - Volksgezondheid en Leefmilieu - Tewerkstelling en Arbeid
Publicatie: 31 juli 2001
Nummer: 2001022461
bladzijde: 25794
Dossiernummer: 2001-06-10/57
Inwerkingtreding : 1 januari 2003 (ART. (1))
Erratum :Publicatie van 14 september 2001, nummer 2001022638, bladzijde 30818, Errata beeld van de officiële publicatie
7 gearchiveerde versies
12 uitvoeringbesluiten
```

### working-time-definitions-royal-decree-2001 p-0e66122979d603b3a634418c (context by lk-25faa330-b355-4bd4-ba1d-5d5eaacee39b, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### working-time-definitions-royal-decree-2001 p-02c9c0178dd6473ace0dd9b4 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Artikel 1. § 1. Dit besluit is van toepassing in de volgende regelingen van sociale zekerheid :
1° alle regelingen opgesomd in artikel 21, § 1, van de wet van 29 juni 1981 houdende de algemene beginselen van de sociale zekerheid voor werknemers;
2° alle regelingen betreffende de heffing en de inning van de bijdragen en andere inkomsten die tot de financiering van voormelde regelingen bijdragen.
§ 2. Dit besluit vindt toepassing op de werknemers en werkgevers. Voor die toepassing wordt verstaan onder :
1° " werknemer " : de persoon die door een arbeidsovereenkomst met een werkgever verbonden is en op wie de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders toepassing vindt;
2° " werkgever " : de natuurlijke persoon of rechtspersoon die de onder 1° vermelde personen tewerkstelt, alsook de derde die in de plaats treedt van de werkgever voor de verplichtingen betreffende de inschrijving, aangifte en betaling van de bijdragen wanneer een gedeelte van het loon door tussenkomst van een derde wordt betaald aan de onder 1° vermelde personen.
Worden voor de toepassing van dit besluit geacht werknemers of werkgevers te zijn en partij te zijn bij een arbeidsovereenkomst, de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der arbeiders.
HOOFDSTUK II. - Algemene bepalingen.
```

### working-time-definitions-royal-decree-2001 p-05cd652aaa4b3a4292c36500 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 2. De arbeidstijdgegevens kunnen in uren en/of in dagen en/of in periodes worden vastgesteld.
Voor de toepassing van het eerste lid wordt verstaan onder :
1° " uur " : de tijdsspanne gelijk aan één vierentwintigste van een dag en/of de vergelijkbare tijdsspanne die in de betrokken onderneming of bedrijfstak als tijdseenheid wordt aangewend;
2° " dag " : de kalenderdag of, indien de aaneensluitende arbeidsprestatie gespreid is over twee kalenderdagen, de op elkaar aansluitende daggedeelten van beide kalenderdagen;
3° " periode " : het ononderbroken tijdvak begrensd door een begin- en einddatum waarbinnen een bepaalde gebeurtenis zich voordoet.
```

### working-time-definitions-royal-decree-2001 p-ba2aad478cc481ede5624fe7 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 3. Onder " begindatum van de arbeidsovereenkomst " wordt verstaan de datum waarop de arbeidsovereenkomst in werking treedt.
```

### working-time-definitions-royal-decree-2001 p-847b83319552133cb977c80f (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Artikel 1
Dit artikel bepaalt het materieel toepassingsgebied van het besluit, meer bepaald ten behoeve van welke sociale zekerheidsregelingen arbeidstijdgegevens eenvormig gedefinieerd worden.
De notie " sociale zekerheid " wordt hier beperkt opgevat en bevat :
- de regeling betreffende de heffing en de inning van de bijdragen;
- de zeven takken van het algemene werknemersstelsel (arbeidsongevallen, beroepsziekten, gezinsbijslagen, jaarlijkse vakantie, rust- en overlevingspensioenen, werkloosheid en verplichte verzekering voor geneeskundige verzorging en uitkeringen).
De wijziging van deze regelingen in functie van deze eenvormige definiëring maakt het voorwerp uit van twee afzonderlijke koninklijke besluiten en een ministerieel besluit tot het in overeenstemming brengen van de sociale zekerheid.
Behoren geenszins tot de " sociale zekerheid " bedoeld in artikel 1 :
- het stelsel der zelfstandigen;
- de overzeese sociale zekerheid;
- de sociale bijstandsregelingen.
De eenvormige definiëring strekt zich niet uit tot voormelde regelingen.
De Raad van State wijst op de rechtsonzekerheid die de toepassing van dit besluit kan meebrengen gelet op het materieel toepassingsgebied. Dit lijkt ons nochtans voldoende afgebakend aangezien het aansluit bij de regelingen bedoeld in artikel 2, eerste lid, 1°, a) en g) van de Kruispuntbankwet.
Ratione personae strekt onderstaand besluit zich uit tot de werknemers die door een arbeidsovereenkomst verbonden zijn en op wie de wet van 27 juni 1969 toepassing vindt.
Voor de toepassing van onderstaand besluit worden de personen waarvan de onderwerping aan het stelsel van de sociale zekerheid der werknemers volgt uit artikel 1, § 1, tweede lid, van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der arbeiders, geacht werknemers of werkgevers te zijn en geacht partij te zijn bij een arbeidsovereenkomst.
Deze bepaling heeft in de eerste plaats tot gevolg dat het personeel toepassingsgebied van onderstaand besluit volledig afgestemd wordt op het personeel toepassingsgebied van de wet van 27 juni 1969. Bovendien wordt zo vermeden dat in elk artikel moet worden verwezen naar de specifieke modaliteiten en regelgeving voor de personen waartoe de wet van 27 juni 1969 wordt uitgebreid.
```

### working-time-definitions-royal-decree-2001 p-9ab7cc90974acad637eb8c05 (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046, lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b, lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Artikel 2
Dit artikel bepaalt de wijze waarop arbeidstijd uitgedrukt wordt : niet alleen in " dagen ", maar ook in " uren " en " periodes ".
In de huidige reglementeringen zijn een aantal rekenregels voorzien voor de berekening van het aantal in aanmerking te nemen dagen.
Probleem hierbij is dat deze regels geconcipieerd zijn vanuit de optiek van een voltijdse tewerkstelling in een vijfdagenweek, terwijl een dergelijke tewerkstelling niet meer als regel kan beschouwd worden.
In de sectoriële reglementeringen worden een aantal rekenregels ingeschreven voor de vaststelling van het aantal in aanmerking te nemen dagen.
Aangezien voor de voltijdse werknemers de arbeidstijd in dagen zal vermeld worden, gebeurt de vaststelling van het in aanmerking te nemen dagen in functie van het aantal dagen van tewerkstelling voorzien in de arbeidsregeling (artikel 11), of indien het geen vast aantal dagen per week betreft, in functie van het aantal dagen van tewerkstelling van de maatpersoon (artikel 7, 2°).
[Voor de deeltijdse werknemers zal de arbeidstijd in uren en dagen vermeld worden].
Op het tekstvoorstel van de Raad van State tot aanpassing van artikel 2 wordt niet ingegaan aangezien het probleem van terminologische volledigheid in functie van het soort arbeidsverhouding zich eveneens stelt ten aanzien van andere begrippen en artikelen.
De voorgestelde wijze van aanpassing komt niet tegemoet aan de terminologische verscheidenheid in de huidige sectoriële reglementeringen.
Aangezien het onmogelijk is op dit punt exhaustief te zijn, alsook met het oog op de leesbaarheid van de bepalingen, werd geopteerd voor een algemene bepaling in artikel 1, § 2. Deze bepaling impliceert dat de gebruikte terminologie ruim geïnterpreteerd moet worden in functie van het soort arbeidsverhouding.
Op deze wijze wordt vermeden dat in elke artikel moet worden verwezen naar de specifieke modaliteiten voor de personen waartoe de wet van 27 juni 1969 wordt uitgebreid.
Artikelen 3 tot 11
Deze artikelen definiëren een aantal arbeidstijdgegevens die slechts éénmalig moeten aangegeven worden : de werkgever dient deze gegevens in principe niet opnieuw te herhalen bij een volgende periodieke aangifte.
Met " begindatum van de arbeidsovereenkomst " wordt bedoeld : de datum waarop de arbeidsrelatie aanvangt ongeacht de datum waarop de overeenkomst gesloten wordt.
De datum van het einde van de arbeidsovereenkomst zoals gedefinieerd in artikel 4 kan slechts worden opgegeven wanneer de arbeidsovereenkomst effectief beëindigd wordt.
De voorziene datum van het einde van de arbeidsovereenkomst zoals gedefinieerd in artikel 5 kan slechts worden opgegeven in geval van een arbeidsovereenkomst van bepaalde duur, of in geval van opzegging van een arbeidsovereenkomst van onbepaalde duur waarvan de opzeggingstermijn nog niet beëindigd is.
De artikelen 6 en 7 bepalen wat begrepen wordt onder gemiddelde wekelijkse arbeidsduur van respectievelijk de werknemer en de maatwerknemer.
Het betreft hier het gemiddeld aantal uren dat de betrokkene geacht wordt arbeid te verrichten, los van eventuele schorsingen van de arbeidsovereenkomst.
Voor voltijdse tewerkstellingen met een niet-vast aantal dagen per week, wordt de maatpersoon gedefinieerd als zijnde het aantal dagen waarop de werknemer geacht wordt arbeid te verrichten. De aangifte ervan is cruciaal om de sectoren toe te laten de nodige conversies te doen naar het totaal aantal in aanmerking te nemen dagen.
[Volledigheidshalve wordt opgemerkt dat voor de deeltijdse werknemers de arbeidstijdgegevens in uren en dagen worden aangegeven].
```

### working-time-definitions-royal-decree-2001 p-2d14446d5496aa26a5d2f123 (context by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 8. Onder " normaal werkrooster van de betrokken werknemer " wordt verstaan een rooster waarin aangeduid worden de dagen en uren waarop de betrokken werknemer normaal geacht wordt arbeid te verrichten en te rusten.
```

### working-time-definitions-royal-decree-2001 p-332ed8e7de355e7016f93c8a (cited by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 9. Onder " voltijdse werknemer " wordt verstaan :
1° de werknemer wiens normale contractuele arbeidsduur overeenstemt met de maximale arbeidsduur die in de onderneming geldt krachtens wet;
2° de werknemer die tewerkgesteld is krachtens een arbeidsregeling in toepassing van het koninklijk besluit nr. 179 van 30 december 1982 betreffende de experimenten voor aanpassing van de arbeidstijd in de ondernemingen met het oog op een herverdeling van de beschikbare arbeid of in toepassing van de wet van 17 maart 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en de collectieve arbeidsovereenkomst nr. 42 van 2 juni 1987 betreffende de invoering van nieuwe arbeidsregelingen in de ondernemingen en die recht heeft op een loon dat overeenstemt met het loon van de maatpersoon;
3° de leerkracht tewerkgesteld in een onderwijsinstelling, opgericht of gesubsidieerd door een Gemeenschap of door een orgaan waaraan de Gemeenschap haar bevoegdheden als inrichtende macht heeft opgedragen, krachtens een arbeidsregeling die normaal gemiddeld per week een aantal uren omvat dat gelijk is aan dat van een volledig lesrooster.
```

### working-time-definitions-royal-decree-2001 p-bcf6620a77a44ab2732e4f4b (context by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 10. Onverminderd artikel 9, 2°, wordt onder " deeltijdse werknemer " verstaan de werknemer wiens normale contractuele arbeidsduur gemiddeld lager is dan de arbeidsduur van de maatpersoon.
```

### working-time-definitions-royal-decree-2001 p-8863390b3ad52f16fd46a5b0 (context by lk-486ae3d4-ff65-45b0-969e-d76bc17de046)

```text
Art. 4. Onder " einddatum van de arbeidsovereenkomst " wordt verstaan de datum waarop de arbeidsovereenkomst ophoudt te bestaan.
```

### working-time-definitions-royal-decree-2001 p-c2141e9ee0b1ee7942b44545 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Tekst
HOOFDSTUK I. - Toepassingsgebied.
```

### working-time-definitions-royal-decree-2001 p-7969b13e5276744cd56138c7 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Voor voormelde soorten arbeidstijdgegevens wordt de werkgever beschouwd als zijnde de authentieke bron van informatie.
Daarnaast bestaat eveneens behoefte aan gegevens die geen betrekking hebben op de uitvoering, schorsing of beëindiging van de arbeidsovereenkomst en die ter beschikking zijn van een sociale zekerheidsinstelling (b.v. dagen gecontroleerde werkloosheid, dagen gedekt door een ZIV-uitkering,...) of een andere overheidsinstelling (b.v. afwezigheden wegens oproeping, wederoproeping, dienst gewetensbezwaarde,...).
Voor deze gegevens wordt de werkgever niet geacht de bron van informatie te zijn. Zij zijn niet opgenomen in onderstaand besluit.
Er dient te worden opgemerkt dat het aantal gedefinieerde arbeidstijdgegevens niet overeenstemt met het aantal codes voorzien in de aangifte - hetzij de trimestriële, hetzij bij wijze van bijlage bij de aangifte van een sociaal risico. Sommige definities zijn bedoeld met het oog op de aangifte ervan bij middel van bijlage bij de aangifte van een sociaal risico, niettegenstaande voor de trimestriële RSZ-aangifte geen aparte codes noodzakelijk zijn. Zo bijvoorbeeld worden verschillende soorten arbeidstijd gedekt door loon gedefinieerd (kort verzuim, dwingende reden, gewaarborgd dagloon, technische stoornis en sluiting leefmilieu), niettegenstaande deze onder één code aangegeven kunnen worden.
4. Onderzoek van de artikelen
```

### working-time-definitions-royal-decree-2001 p-c0522192dfb581fabeba0be0 (context by lk-4d056a14-e2c0-4a51-8a80-0464d1e6c23b)

```text
Art. 68. Onder " eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden " wordt verstaan het beëindigen van de arbeidsovereenkomst waarvoor de werkgever aan de werknemer een vergoeding verschuldigd is in toepassing van artikel 20 van de collectieve arbeidsovereenkomst nr. 5 van 24 mei 1971 betreffende het statuut van de syndicale afvaardiging van het personeel der ondernemingen.
```

### working-time-definitions-royal-decree-2001 p-f6f4b9a26ef103030c9e2bb1 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Art. 61. Onder " volledige beroepsloopbaanonderbreking " wordt verstaan de schorsing van de uitvoering van de arbeidsovereenkomst ingevolge de volledige onderbreking van de beroepsactiviteit waarop de werknemer recht heeft krachtens hoofdstuk IV, afdeling V, onderafdeling 2 (en onderafdeling 3bis), van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, de collectieve arbeidsovereenkomst nr. 56 tot instelling van een beperkt recht op onderbreking van de beroepsloopbaan, de wet van 26 juli 1996 tot bevordering van de werkgelegenheid tot preventieve vrijwaring van het concurrentievermogen, (het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan) of het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loopbaanonderbreking voor bijstand of verzorging van een zwaar ziek gezins- of familielid. <KB 2002-11-05/43, art. 6, 002; Inwerkingtreding : 01-01-2003>
```

### working-time-definitions-royal-decree-2001 p-299dd06ab047d426246b020a (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Art. 62. Onder " gedeeltelijke beroepsloopbaanonderbreking " wordt verstaan de tijdelijke vermindering van de arbeidsprestaties, waarop de werknemer recht heeft krachtens hoofdstuk IV, afdeling V, onderafdeling 3 (en onderafdeling 3bis), van de Herstelwet van 22 januari 1985 houdende sociale bepalingen, de wet van 26 juli 1996 tot bevordering van de werkgelegenheid tot preventieve vrijwaring van het concurrentievermogen, de collectieve arbeidsovereenkomst nr. 56 tot instelling van een beperkt recht op onderbreking van de beroepsloopbaan, (het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouderschapsverlof in het kader van de onderbreking van de beroepsloopbaan) of het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loopbaanonderbreking voor bijstand of verzorging van een zwaar ziek gezins- of familielid. <KB 2002-11-05/43, art. 7, 002; Inwerkingtreding : 01-01-2003>
```

### working-time-definitions-royal-decree-2001 p-b5ec3f819ddf83464bb3c20c (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Art. 63. Onder " halftijds brugpensioen " wordt verstaan de tijdelijke halvering van de arbeidsprestaties waarop de werknemer recht heeft krachtens de collectieve arbeidsovereenkomst nr. 55 van 13 juli 1993 tot instelling van een regeling van aanvullende vergoeding voor sommige oudere werknemers in geval van halvering van de arbeidsprestaties, de Sociale Programmawet van 30 maart 1994, de Wet van 3 april 1995 houdende maatregelen tot bevordering van de tewerkstelling, de Wet van 26 juli 1996 tot bevordering van de werkgelegenheid en tot preventieve vrijwaring van het concurrentievermogen, en de wet van 26 maart 1999 betreffende het Belgisch actieplan voor de werkgelegenheid 1998 en houdende diverse bepalingen.
HOOFDSTUK V. - Beëindiging van de arbeidsovereenkomst.
```

### working-time-definitions-royal-decree-2001 p-6ee9a9d11cedd3aa16bafe17 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 54 Arbeidsongevallenwet laat toe dat de statuten van een gemeenschappelijke kas bepalen dat de vergoedingen wegens tijdelijke arbeidsongeschiktheid voor een periode van ten hoogste 6 maanden rechtstreeks aan de getroffene worden betaald door de werkgever voor rekening van een gemeenschappelijke kas.
In dit geval moet de vergoeding ten laste van de werkgever worden gezien als een voorschot op een sociale zekerheidsuitkering die door de verzekeraar aan de werkgever terugbetaald wordt.
Aangezien de afrekening tussen de werkgever en de verzekeraar slechts na verloop van tijd gebeurt en de sector arbeidsongevallen deze informatie slechts laattijdig aan het netwerk kan aanbieden, wordt deze informatie in eerste instantie bij de werkgever opgevraagd.
" Afwezigheden zonder behoud van loon wegens arbeidsongeschiktheid of ingevolge profylactisch verlof " worden gedefinieerd in artikel 30. Het betreft hier arbeidstijd - die niet ten laste valt van de werkgever en waarvoor de betrokkene een uitkering kan ontvangen ten laste van de ziekte- en invaliditeitsverzekering, de arbeidsongevallen- of beroepsziekteverzekering.
Artikelen 31 tot 34
Deze artikelen betreffen arbeidstijd die geheel of gedeeltelijk ten laste kan worden genomen door de verplichte ziekte- en invaliditeitsverzekering of de beroepsziekteverzekering : nl. de " volledige werkverwijdering als maatregel van moederschapsbescherming " (artikel 31), " aangepaste arbeid met loonverlies " (artikel 32), " moederschapsrust " (artikel 33) en " vaderschapsverlof " (artikel 34).
Anders dan de in artikelen 25 tot 30 gedefinieerde afwezigheden betreft het hier arbeidstijd die ingevolge de wet van 22 december 1989 en de wet van 4 augustus 1996 niet meer kan beschouwd worden als zijnde " arbeidsongeschiktheid ".
Het moederschaps- en vaderschapsverlof zijn dagen die ten laste genomen worden door de sector geneeskundige verzorging en uitkeringen.
De arbeidstijd overeenstemmende met volledige werkverwijdering of aangepaste arbeid met loonverlies, betreft arbeidstijd die naargelang de situatie, door de sector geneeskundige verzorging en uitkeringen, door de sector arbeidsongevallen of door de sector beroepsziekten ten laste kan worden genomen.
De aangifte van deze arbeidstijd door de werkgever onder een tweetal codes moet de sector die deze ten laste kan nemen, de mogelijkheid bieden een beslissing te nemen inzake de toekenning van uitkeringen.
Wat betreft de " aangepaste arbeid met loonverlies " wordt een onderscheid gemaakt tussen deze in het kader van een maatregel van moederschapsbescherming en overige aangepaste arbeid met loonverlies.
Met uitzondering van aangepaste arbeid in het kader van moederschapsbescherming, dient de aard van het risico waaraan de betrokkene blootgesteld is, niet meegedeeld te worden aangezien het niet aangewezen is deze informatie aan de werkgever op te vragen.
In geval van moederschapsbescherming daarentegen dient de informatie wel aan de werkgever gevraagd te worden aangezien de maatregel uitgaat van de werkgever.
Artikelen 35 tot 38
De voormelde artikelen betreffen afwezigheden op het werk met behoud van loon om een andere reden dan wegens jaarlijkse vakantie, arbeidsongeschiktheid, moederschap, beëindiging van de arbeidsovereenkomst of inhaalrust.
Hieronder wordt o.a. begrepen : " kort verzuim " (artikel 35), " technische stoornis in de onderneming " (artikel 36), " dwingende redenen met behoud van loon " (artikel 37) en " sluiting van de onderneming ter bescherming van het leefmilieu " (artikel 38).
Afwezigheden om dwingende redenen met behoud van loon worden afzonderlijk gedefinieerd ten behoeve van de sector geneeskundige verzorging en uitkeringen met het oog op de verlenging van de nabevallingsrust.
Er wordt opgemerkt dat de afwezigheid om reden van " sluiting van de onderneming ter bescherming van het leefmilieu " of " technische stoornis in de onderneming " - anders dan de in artikelen 51 en 53 gedefinieerde arbeidstijd - niet ten laste kan worden genomen door de werkloosheidsverzekering.
Artikelen 39 tot 50
Deze artikelen bevatten een aantal definities van afwezigheden zonder behoud van loon die in principe niet ten laste worden genomen door de sociale zekerheid.
```

### working-time-definitions-royal-decree-2001 p-ebf5eac054d4e8cd8e2d0e45 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Hieronder wordt o.a. begrepen : " burgerplichten zonder behoud van loon " (artikel 39), " functie van rechter in sociale zaken " (artikel 40), " syndicale opdracht " (artikel 41), " staking " (artikel 42), " lock-out " (artikel 43), " sociale promotie " (artikel 44), " militieverplichtingen " (artikel 45), " verlof om dwingende redenen zonder behoud van loon " (artikel 46), " openbaar mandaat " (artikel 47), " verlof zonder wedde " (artikel 48) en " voorlopige hechtenis " (artikel 49) en " vrijheidsberoving " (artikel 50).
Er wordt opgemerkt dat de afwezigheid om reden van " staking " of " lock-out " deze betreft welke - anders dan de in artikel 56 gedefinieerde arbeidstijd - niet ten laste wordt genomen door de werkloosheidsverzekering.
Wat betreft de definiëring van het begrip " staking " in artikel 42 is dezelfde graad van precisie behouden als in de huidige reglementering.
Wat betreft de notie " militieverplichtingen " wordt geen onderscheid gemaakt naargelang de aard van de militaire verplichting (oproeping, wederoproeping, civiele bescherming,...) aangezien de werkgever hiervan niet de authentieke bron van informatie is.
De afwezigheid op het werk om reden van verblijf in een recruterings- en selectiecentrum wordt niet begrepen onder de in artikel 45 bedoelde " militieverplichtingen ". Deze afwezigheid wordt in dit besluit gekwalificeerd als " kort verzuim " zoals gedefinieerd in artikel 35.
Artikelen 51 tot 67
Het betreft hier arbeidstijd waarvoor de werknemer een werkloosheids- of onderbrekingsuitkering kan ontvangen.
De artikelen 51 tot 60 definiëren de arbeidstijd die ten laste kan worden genomen door de werkloosheidsverzekering : nl. " tijdelijke werkloosheid ingevolge overmacht " (artikel 51), " tijdelijke werkloosheid ingevolge medische overmacht " (artikel 52), " tijdelijke werkloosheid ingevolge technische stoornis " (artikel 53), " tijdelijke werkloosheid ingevolge slecht weer " (artikel 54), " tijdelijke werkloosheid ingevolge gebrek aan werk wegens economische redenen " (artikel 55), " tijdelijke werkloosheid ingevolge staking of lock-out " (artikel 56), " tijdelijke werkloosheid in geval van ontslag van beschermde werknemers " (artikel 57), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens jaarlijkse vakantie " (artikel 58), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens vakantie krachtens een algemeen verbindend verklaarde collectieve arbeidsovereenkomst " (artikel 59), " tijdelijke werkloosheid ingevolge sluiting van de onderneming wegens inhaalrust in het kader van een arbeidsduurvermindering " (artikel 60).
De aangifte ervan moet de sector de mogelijkheid bieden een beslissing te nemen inzake de toekenning ervan.
De artikelen 61 en 62 definiëren de arbeidstijd die niet ten laste is van de werkloosheidsverzekering, maar waarvoor een onderbrekingsuitkering kan toegekend worden : " volledige beroepsloopbaanonderbreking " (artikel 61), " gedeeltelijke beroepsloopbaanonderbreking " (artikel 62).
Artikelen 64 tot 68
Deze artikelen definiëren deze arbeidstijd gedurende dewelke de werknemer ten laste is van de werkgever in geval van beëindiging van de arbeidsovereenkomst door opzegging of verbreking : nl. " opzeggingstermijn " (artikel 64), " beëindiging van de arbeidsovereenkomst in gemeenschappelijk akkoord " (artikel 65), " onregelmatige beëindiging van de arbeidsovereenkomst " (artikel 66), " eenzijdige beëindiging van de arbeidsovereenkomst voor personeelsafgevaardigden " (artikel 67) en " eenzijdige beëindiging van de arbeidsovereenkomst voor syndicale afgevaardigden " (artikel 68).
Ofschoon een vijftal definities voorzien worden voor arbeidstijd n.a.v. beëindiging van de arbeidsovereenkomst, volstaat het dat de werkgever deze aangeeft onder twee codes.
Er wordt in de aangifte geen onderscheid gemaakt binnen de in artikelen 65, 66, 67 en 68 gedefinieerde arbeidstijd aangezien de sectoren deze op dezelfde wijze behandelen.
Er wordt opgemerkt dat de in artikel 68 bedoelde periode geacht wordt onmiddellijk in te gaan na het verstrijken van de in artikel 64 of 65 bedoelde periode.
De periodes gedekt door loon of door een vergoeding wegens onregelmatige verbreking van de arbeidsovereenkomst kunnen dus niet meer overlappen met de periode die wordt gedekt door een vergoeding aan beschermde werknemers.
```

### working-time-definitions-royal-decree-2001 p-44ecc03c887f0a7defe74706 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 69
Dit artikel bepaalt dat de in dit besluit gedefinieerde arbeidstijdgegevens van rechtswege vervangen worden in de regelingen opgenomen in artikel 1.
De Raad van State wijst op de rechtsonzekerheid die deze bepaling kan meebrengen aangezien het niet altijd even duidelijk zal zijn welk begrip in de plaats komt van een ander.
De begrippen opgenomen in onderstaand besluit worden geacht een multifunctioneel karakter te hebben en zijn zodanig gedefinieerd dat ze inhoudelijk een minimum lading dekken.
Het is dus in principe uitgesloten dat een begrip dat gedefinieerd wordt in onderstaand koninklijk besluit, in een sectoriële regeling in meer beperkte of ruime betekenis gehanteerd wordt, tenzij in de basisreglementering een afwijking of een mogelijkheid tot afwijken van het begrippenapparaat opgenomen wordt.
De Koning kan afwijkingen bepalen op de in dit besluit genomen definities.
Afwijkingen zijn slechts toegelaten na een met redenen omkleed advies van de Nationale Arbeidsraad en van het Algemeen Coördinatiecomité bij de Kruispuntbank, het orgaan waarin in onderling overleg tussen vertegenwoordigers van instellingen van sociale zekerheid de organisatie en de uitbouw van het netwerk wordt voorbereid en een oplossing gezocht wordt voor alle ermee verwante problemen.
De Raad van State merkt op dat de Koning in geen geval bevoegd is om af te wijken van het begrippenkader o.b.v. de respectievelijke sectoriële wettelijke machtigingen.
```

### nar-cao-103-ter-time-credit-2016 p-9e7b6fa983e68e72bbc3621e (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 2
```

### nar-cao-103-ter-time-credit-2016 p-6590c246d1289ad4bc439c76 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 3 van de collectieve arbeidsovereenkomst nr. 103 wordt
opgeheven.
cao nr. 103 ter
-4-
Commentaar
Ingevolge het Regeerakkoord van 10 oktober 2014 en in uitvoering
daarvan het koninklijk besluit van 30 december 2014 tot wijziging van het koninklijk besluit
van 12 december 2001 tot uitvoering van hoofdstuk IV van de wet van 10 augustus 2001
betreffende verzoening van werkgelegenheid en kwaliteit van het leven betreffende het stel-
sel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een
halftijdse betrekking, is een discrepantie ontstaan tussen het recht op uitkeringen, zoals ge-
regeld in voornoemd koninklijk besluit, enerzijds en het recht op loopbaanonderbreking of
vermindering, zoals geregeld in onderhavige collectieve arbeidsovereenkomst, anderzijds.
Vanuit de optiek die discrepantie tussen het recht op uitkeringen
en het recht op loopbaanonderbreking of vermindering op te heffen, werd artikel 3 met be-
trekking tot het ongemotiveerd tijdskrediet van onderhavige collectieve arbeidsovereenkomst
opgeheven. Omwille van de continuïteit, zijn voor de lopende stelsels overgangsbepalingen
voorzien in artikel 10 van de collectieve arbeidsovereenkomst nr. 103 ter.
```

### nar-cao-103-ter-time-credit-2016 p-c09bef9f41c4e620185f7067 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 3
```

### nar-cao-103-ter-time-credit-2016 p-b7918bd69837e98f0fb8cee1 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
arbeidsovereenkomsten en de paritaire comités;
Gelet op de herstelwet van 22 januari 1985 houdende sociale be-
palingen;
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereen-
komsten;
Gelet op de wet van 10 augustus 2001 betreffende verzoening van
werkgelegenheid en kwaliteit van het leven;
Gelet op het koninklijk besluit van 12 december 2001 tot uitvoering
van hoofdstuk IV van de wet van 10 augustus 2001 betreffende verzoening van werkgele-
genheid en kwaliteit van het leven betreffende het stelsel van tijdskrediet, loopbaanverminde-
ring en vermindering van de arbeidsprestaties tot een halftijdse betrekking;
Gelet op de collectieve arbeidsovereenkomst nr. 103 van 27 juni
2012 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en landingsbanen,
geregistreerd op 18 juli 2012 onder het nummer 110211/CO/300; gewijzigd door de collectie-
ve arbeidsovereenkomst nr. 103 bis van 27 april 2015, geregistreerd op 19 mei 2015 onder
het nummer 126894/CO/300;
Gelet op het koninklijk besluit van 30 december 2014 tot wijziging
van het koninklijk besluit van 12 december 2001 tot uitvoering van hoofdstuk IV van de wet
van 10 augustus 2001 betreffende verzoening van werkgelegenheid en kwaliteit van het le-
ven betreffende het stelsel van tijdskrediet, loopbaanvermindering en vermindering van de
```

### nar-cao-103-ter-time-credit-2016 p-bb2392f458b69b0f5e03c7fd (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
arbeidsprestaties tot een halftijdse betrekking;
Overwegende dat laatstgenoemd koninklijk besluit, in uitvoering
van het Regeerakkoord van 10 oktober 2014, de uitkering voor een niet-gemotiveerd tijds-
krediet heeft geschrapt en de voorwaarden om recht te hebben op een uitkering voor gemo-
tiveerd tijdskrediet voor zorg heeft aangepast waardoor een discrepantie is ontstaan tussen
het recht op uitkeringen, dat geregeld wordt in het koninklijk besluit, en het recht op afwezig-
heid voor zorgmotieven, dat geregeld wordt bij collectieve arbeidsovereenkomst;
-2-
Overwegende dat het voorontwerp van wet betreffende Werkbaar
en Wendbaar Werk van 28 oktober 2016 bepaalt dat het tijdskrediet met zorgmotief verder
wordt uitgebreid met 3 maanden van maximaal 48 tot 51 maanden;
Overwegende dat de ondertekende partijen omwille van de duide-
lijkheid en rechtszekerheid die discrepantie willen opheffen;
Overwegende dat voornoemd koninklijk besluit en het schrappen
van het niet-gemotiveerd tijdskrediet ook gevolgen heeft voor de verrekening op het totale
krediet waarop werknemers recht hebben en dat de ondertekende partijen hierin klaarheid
willen scheppen;
Overwegende dat het akkoord van de Groep van Tien van 17 de-
cember 2014, in het kader van de harmonisering van de statuten arbeiders – bedienden, in
een tweede fase de mogelijkheid voorzag de ontslagcompensatievergoeding voor de bere-
```

### nar-cao-103-ter-time-credit-2016 p-878c7a2f4491f14db9f834b4 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
kening van de tewerkstellingsvoorwaarde voor landingsbanen, gelijk te stellen;
Overwegende dat de ondertekende partijen hebben geoordeeld
dat het verschil in behandeling op vlak van tijdskrediet van werknemers die voltijds werken
door een combinatie van twee deeltijdse tewerkstellingen die samen een voltijdse tewerkstel-
ling vormen en die een 1/5de loopbaanvermindering wensen op te nemen, bij twee werkge-
vers ten opzichte van gewone voltijdse werknemers die dat wensen, niet verantwoord is;
Gelet op advies nr. 2.013 dat de Nationale Arbeidsraad op 20 de-
cember 2016 heeft uitgebracht;
Hebben de navolgende Interprofessionele organisaties van werk-
gevers en werknemers:
- het Verbond van Belgische Ondernemingen
- “l’Union des Classes moyennes”
- de Unie van Zelfstandige Ondernemers
- de Boerenbond
cao nr. 103 ter
-3-
- “la Fédération wallonne de l'Agriculture”
- de Unie van Socialprofitondernemingen
- het Algemeen Christelijk Vakverbond van België
- het Algemeen Belgisch Vakverbond
```

### nar-cao-103-ter-time-credit-2016 p-c0035d9d8d96efa7e0ce0f83 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 7 van de collectieve arbeidsovereenkomst nr. 103 wordt als
volgt vervangen:
“§ 1 Op de maximumduur van de 51 of 36 maanden tijdskrediet met motief als bedoeld in
```

### nar-cao-103-ter-time-credit-2016 p-96092f50b423e70841d9f9ab (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
artikel 4, worden chronologisch in mindering gebracht, de perioden van schorsing of
vermindering van de arbeidsprestaties ingevolge de herstelwet van 22 januari 1985
houdende sociale bepalingen, de artikelen 3 en 6 van de collectieve arbeidsovereen-
komst nr. 77 bis, artikel 3 van de collectieve arbeidsovereenkomst nr. 103 zoals van
toepassing voor de inwerkingtreding van de collectieve arbeidsovereenkomst nr. 103
ter en artikel 4 van de collectieve arbeidsovereenkomst nr. 103. De eerste 12 maanden
van het tijdskrediet of loopbaanonderbreking zonder motief dat al werd genomen in vol-
tijds equivalenten worden niet aangerekend.
De periodes van schorsing of vermindering van de arbeidspresta-
ties zonder motief, ingevolge de artikelen 100 en 102 van de herstelwet van 22 januari
1985 houdende sociale bepalingen, de artikelen 3 en 6 van de collectieve arbeidsover-
eenkomst nr. 77 bis en artikel 3 van de collectieve arbeidsovereenkomst nr. 103 zoals
van toepassing voor de inwerkingtreding van de collectieve arbeidsovereenkomst nr.
103 ter, worden proportioneel verrekend.
De periodes van schorsing of vermindering van de arbeidspresta-
ties met motief, ingevolge de artikelen 100 en 102 van de herstelwet van 22 januari
1985 houdende sociale bepalingen, de artikelen 3 en 6 van de collectieve arbeidsover-
eenkomst nr. 77 bis en artikel 4 van de collectieve arbeidsovereenkomst nr. 103, wor-
den in kalendermaanden verrekend.
```

### nar-cao-103-ter-time-credit-2016 p-cc612d4201ccec59adf1ebc0 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
§ 2. Op de maximumduur van 51 of 36 maanden tijdskrediet, als bedoeld in artikel 4, wor-
den niet in mindering gebracht de perioden van schorsing of vermindering van de ar-
beidsprestaties ingevolge:
- het koninklijk besluit van 22 maart 1995 inzake palliatief verlof en houdende uitvoe-
ring van artikel 100 bis, § 4 van de herstelwet van 22 januari 1985 houdende sociale
bepalingen en tot wijziging van het koninklijk besluit van 2 januari 1991 betreffende
de toekenning van onderbrekingsuitkeringen;
cao nr. 103 ter
- 11 -
- de collectieve arbeidsovereenkomst nr. 64 van 29 april 1997 tot instelling van een
recht op ouderschapsverlof;
- het koninklijk besluit van 29 oktober 1997 tot invoering van een recht op ouder-
schapsverlof in het kader van de onderbreking van de beroepsloopbaan;
- het koninklijk besluit van 10 augustus 1998 tot invoering van een recht op loop-
baanonderbreking voor bijstand of verzorging van een zwaar ziek gezins- of familie-
lid.”
Commentaar
```

### nar-cao-103-ter-time-credit-2016 p-4a468ba7561632d622f9115d (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
§5 In artikel 18 wordt de verwijzing naar artikel 4, § 2, 1) vervangen door “artikel 4, § 1”.
HOOFDSTUK IV - DATUM VAN INWERKINGTREDING EN DUUR VAN DE OVEREEN-
KOMST
```

### nar-cao-103-ter-time-credit-2016 p-cc90467a45925ffb3c1032ca (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 12
Deze overeenkomst is gesloten voor onbepaalde duur.
Ze treedt in werking op het tijdstip waarop het koninklijk besluit tot
wijziging van het koninklijk besluit van 12 december 2001 tot uitvoering van hoofdstuk IV van
de wet van 10 augustus 2001 betreffende verzoening van werkgelegenheid en kwaliteit van
het leven, betreffende het stelsel van tijdskrediet, loopbaanvermindering en vermindering van
de arbeidsprestaties tot een halftijdse betrekking in werking treedt en uiterlijk op 1 april 2017.
Deze overeenkomst heeft dezelfde geldigheidsduur en kan vol-
gens dezelfde termijnen en nadere regels worden herzien of opgezegd als de collectieve
arbeidsovereenkomst die ze wijzigt. Zij kan op verzoek van de meest gerede ondertekenen-
de partij worden geheel of gedeeltelijk herzien of opgezegd, met inachtneming van een op-
zeggingstermijn van zes maanden. De organisatie die het initiatief tot herziening of opzeg-
ging neemt, moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de
redenen ervan aangeven en amendementsvoorstellen indienen; de andere organisaties ver-
binden er zich toe deze binnen een maand na ontvangst ervan in de Nationale Arbeidsraad
te bespreken.
Gedaan te Brussel, op twintig december tweeduizend zestien.
Voor het Verbond van Belgische Ondernemingen
cao nr. 103 ter
- 18 -
```

### nar-cao-103-ter-time-credit-2016 p-1cac6f71d59588c1525e0e37 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Voor de Unie van Zelfstandige Ondernemers, “l’Union des Classes moyennes”
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
Voor de Unie van Socialprofitondernemingen
Voor het Algemeen Christelijk Vakverbond van België
Voor het Algemeen Belgisch Vakverbond
cao nr. 103 ter
- 19 -
Voor de Algemene Centrale der Liberale Vakbonden van België
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende
de collectieve arbeidsovereenkomsten en de paritaire comités, vraagt de Nationale Arbeids-
raad dat deze overeenkomst bij koninklijk besluit algemeen verbindend wordt verklaard.
------------------------------
cao nr. 103 ter
WIJZIGING VAN DE COMMENTAAR VAN DE COLLECTIEVE ARBEIDSOVEREEN-
KOMST NR. 103 VAN 27 JUNI 2012 TOT INVOERING VAN EEN STELSEL VAN TIJDS-
KREDIET, LOOPBAANVERMINDERING EN LANDINGSBANEN
Op 20 december 2016 hebben de in de Nationale Arbeidsraad
vertegenwoordigde werkgevers- en werknemersorganisaties een collectieve arbeidsover-
eenkomst gesloten tot wijziging van de collectieve arbeidsovereenkomst nr. 103 van 27 juni
```

### nar-cao-103-4-time-credit-2018 p-eec6c1dd88caea9bc5a7e7cf (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Gelet op de wet van 3 juli 1978 betreffende de arbeidsovereenkom-
sten;
Gelet op de wet van 10 augustus 2001 betreffende de verzoening
van werkgelegenheid en kwaliteit van het leven;
Gelet op het koninklijk besluit van 12 december 2001 tot uitvoering
van hoofdstuk IV van de wet van 10 augustus 2001 betreffende verzoening van werkgele-
genheid en kwaliteit van het leven betreffende het stelsel van tijdskrediet, loopbaanverminde-
ring en vermindering van de arbeidsprestaties tot een halftijdse betrekking;
Gelet op de collectieve arbeidsovereenkomst nr. 103 van 27 juni
2012 tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en landingsbanen,
geregistreerd op 18 juli 2012 onder het nummer 110211/CO/300, gewijzigd door de collectie-
ve arbeidsovereenkomst nr. 103 bis van 27 april 2015, geregistreerd op 19 mei 2015 onder
het nummer 126894/CO/300, gewijzigd door de collectieve arbeidsovereenkomst nr. 103 ter
van 20 december 2016, geregistreerd op 21 april 2017 onder het nummer 137275/CO/300;
Gelet op het advies nr. 2.072 dat de Nationale Arbeidsraad op 29 ja-
nuari 2018 heeft uitgebracht betreffende de uitbreiding van de notie “kind met een handicap”;
Overwegende dat de ondertekenende partijen die notie “kind met
een handicap” wensen uit te breiden teneinde de impact van de handicap van het kind in al
zijn dimensies in aanmerking te nemen, zowel wat zijn lichamelijke en geestelijke capacitei-
ten betreft, als wat zijn autonomie betreft, alsook de gevolgen voor zijn gezinsleden;
```

### nar-cao-103-4-time-credit-2018 p-ca5678f62b5e2a07fbfe4e76 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Overwegende dat het voornoemde koninklijk besluit van 12 decem-
ber 2001 de voorwaarden vastlegt van het recht op een uitkering voor tijdskrediet met motief
voor de verzorging van zijn gehandicapt kind en dient te worden aangepast om het recht op
afwezigheid voor dat zorgmotief, geregeld door de collectieve arbeidsovereenkomst, in over-
eenstemming te brengen met het recht op de uitkeringen, geregeld door het koninklijk be-
sluit.
-2-
Hebben de navolgende interprofessionele organisaties van werk-
gevers en van werknemers:
– Het Verbond van Belgische Ondernemingen
– De organisaties die de zelfstandigen en de kmo's vertegenwoordigen, die zijn erkend
overeenkomstig de wet van 24 april 2014 betreffende de organisatie van de vertegen-
woordiging van de zelfstandigen en de kmo's
– De Boerenbond
– “La fédération wallonne de l’Agriculture”
– De Unie van de socialprofitondernemingen
– Het Algemeen Christelijk Vakverbond van België
– Het Algemeen Belgisch Vakverbond
– De Algemene Centrale der Liberale Vakbonden van België
op 29 januari 2018 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereen-
```

### nar-cao-103-4-time-credit-2018 p-9b73c7bfd9c6ec3c3d235937 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
komst gesloten.
HOOFDSTUK I – STELSEL VAN TIJDSKREDIET MET MOTIEF
```

### nar-cao-103-7-time-credit-2025 p-f47d47ecc07b1fc2c0b46f74 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
nr. 103 bis van 27 april 2015, geregistreerd op 19 mei 2015 onder het nummer
126894/CO/300, nr.103 ter van 20 december 2016, geregistreerd op 24 januari 2017 onder
het nummer 137275/CO/300, nr. 103/4 van 29 januari 2018, geregistreerd op 9 maart 2018
onder het nummer 145212/CO/300, nr. 103/5 van 7 oktober 2020, geregistreerd op 15 oktober
2020 onder het nummer 161360/CO/300 en nr. 103/6 van 27 september 2022, geregistreerd
op 19 oktober 2022 onder het nummer 176056/CO/300;
Gelet op het regeerakkoord van 31 januari 2025 waarin het volgende wordt bepaald: "Voor
oudere werknemers blijft het mogelijk om op het einde van hun loopbaan via een landingsbaan
deeltijds te werken (1/2de of 4/5de) vanaf 55 jaar, voor zover zij vanaf 2025 een beroepsverleden
hebben van minstens 30 jaar van elk minstens 156 gewerkte dagen";
Gelet op het advies nr. 2.455 dat de Nationale Arbeidsraad op 15 juli 2025 heeft uitgebracht
en waarin hij zich uitspreekt over een ontwerp van koninklijk besluit tot wijziging van het ko-
ninklijk besluit van 12 december 2001 tot uitvoering van hoofdstuk IV van de wet van 10 au-
gustus 2001 betreffende verzoening van werkgelegenheid en kwaliteit van het leven betref-
fende het stelsel van tijdskrediet, loopbaanvermindering en vermindering van de arbeidspres-
taties tot een halftijdse betrekking;
Gelet op het zomerakkoord dat de regering op 21 juli 2025 heeft gesloten, waarin een aanpas-
sing van het regelgevend kader wordt aangekondigd en de voorstellen werden opgenomen
die de Nationale Arbeidsraad op 15 juli 2025 heeft gedaan in zijn advies nr. 2.455;
Gelet op het koninklijk besluit van 5 september 2025 tot wijziging van het koninklijk besluit van
```

### nar-cao-103-7-time-credit-2025 p-32b465a5cd8b5d24dc2b4989 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
12 december 2001 tot uitvoering van hoofdstuk IV van de wet van 10 augustus 2001 betref-
fende verzoening van werkgelegenheid en kwaliteit van het leven betreffende het stelsel van
tijdskrediet, loopbaanvermindering en vermindering van de arbeidsprestaties tot een halftijdse
betrekking;
Overwegende dat dat koninklijk besluit van 5 september 2025, in uitvoering van het regeerak-
koord, de voorwaarden van het bijkomend recht op onderbrekingsuitkeringen aanpast;
Overwegende het advies nr. 2.463 dat de Nationale Arbeidsraad heeft uitgebracht op 21 ok-
tober 2025;
Overwegende dat de sociale partners, ter wille van de coherentie, duidelijkheid en rechtsze-
kerheid, de verlenging van het beroepsleven willen bevorderen door rekening te houden met
de gebeurtenissen die de loopbaan van werknemers kenmerken, zonder hen herhaaldelijk te
benadelen;
Overwegende dat zij voornemens zijn de voorwaarden voor toegang tot een landingsbaan
bepaald door de collectieve arbeidsovereenkomst nr. 103 en de voorwaarden waaraan moet
worden voldaan om in aanmerking te komen voor het bijkomend recht op onderbrekingsuitke-
ringen bepaald door het bovengenoemde koninklijk besluit, op elkaar af te stemmen;
Overwegende dat de ondertekenende partijen bovendien het recht op de 1/5de loopbaanver-
mindering voor voltijdse werknemers die niet tewerkgesteld zijn in een stelsel van minstens vijf
dagen, mogelijk willen maken, onder voorbehoud van een collectieve arbeidsovereenkomst
op sector- of ondernemingsniveau, of van een schriftelijk akkoord waarin een regeling van
```

### nar-cao-103-7-time-credit-2025 p-2449bae6abd94feee0f54343 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
loopbaanvermindering wordt vastgesteld en de modaliteiten voor de opnamevorm van de ver-
minderde arbeidsprestaties worden geregeld;
Overwegende dat het daarom noodzakelijk is om de collectieve arbeidsovereenkomst nr. 103
tot invoering van een stelsel van tijdskrediet, loopbaanvermindering en landingsbanen aan te
passen;
Hebben de navolgende interprofessionele organisaties van werkgevers en van werknemers:
- Het Verbond van Belgische Ondernemingen
- De organisaties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en
Middelgrote Ondernemingen
- De Boerenbond
- "La Fédération wallonne de l’Agriculture"
- De Unie van socialprofitondernemingen
cao nr. 103/7 2
- Het Algemeen Christelijk Vakverbond van België
- Het Algemeen Belgisch Vakverbond
- De Algemene Centrale der Liberale Vakbonden van België
op 21 oktober 2025 in de Nationale Arbeidsraad de volgende collectieve arbeidsovereenkomst
gesloten.
```

### nar-cao-103-7-time-credit-2025 p-e163678376f4b668ef142113 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 13
De tweede paragraaf van artikel 22 wordt opgeheven. De daaropvolgende paragrafen worden
dienovereenkomstig hernummerd.
```

### nar-cao-103-7-time-credit-2025 p-911c62e57844221cc6989c19 (cited by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 14
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbepaalde tijd.
Zij treedt in werking op 1 januari 2026 voor aanvragen die vanaf 1 januari 2026 bij de werkge-
ver worden ingediend.
Zij kan op verzoek van de meest gerede ondertekenende partij geheel of gedeeltelijk worden
herzien of opgezegd met inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt, moet in een gewone brief
aan de voorzitter van de Nationale Arbeidsraad de redenen ervan aangeven en amendements-
voorstellen indienen. De andere organisaties verbinden zich ertoe deze binnen een maand na
ontvangst ervan in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op eenentwintig oktober tweeduizend vijfentwintig.
***
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de collectieve arbeidsover-
eenkomsten en de paritaire comités, vraagt de Nationale Arbeidsraad dat deze collectieve
arbeidsovereenkomst bij koninklijk besluit algemeen verbindend wordt verklaard.
***
cao nr. 103/7 13
Collectieve arbeidsovereenkomst nr. 103/7 van 21 oktober 2025 tot aanpassing van de
collectieve arbeidsovereenkomst nr. 103 van 27 juni 2012 tot invoering van een stelsel
van tijdskrediet, loopbaanvermindering en landingsbanen
```

### nar-cao-103-7-time-credit-2025 p-50a5c30e4fa5c56bda77ad12 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Voor het Verbond van Belgische Ondernemingen
M. DE JONGHE
Voor de Unie van Zelfstandige Ondernemers en "l’Union des Classes moyennes", organisa-
ties voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote
Ondernemingen
M. DEWEVRE
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
Chr. BOTTERMAN
Voor de Unie van socialprofitondernemingen
M. DE GOLS
Voor het Algemeen Christelijk Vakverbond van België
B. VANNETELBOSCH
Collectieve arbeidsovereenkomst nr. 103/7 van 21 oktober 2025 tot aanpassing van de
collectieve arbeidsovereenkomst nr. 103 van 27 juni 2012 tot invoering van een stelsel
van tijdskrediet, loopbaanvermindering en landingsbanen
Voor het Algemeen Belgisch Vakverbond
C. VANMOERKERKE
Voor de Algemene Centrale der Liberale Vakbonden van België
O. VALENTIN
***
```

### nar-cao-103-ter-time-credit-2016 p-f4d6fa10f89883e8a12febf7 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 7
```

### nar-cao-103-ter-time-credit-2016 p-43f08295d7bfd743192173f0 (context by lk-7b9c29e6-c8f4-4a20-83d7-d614aa2883f8)

```text
Artikel 7 van de collectieve arbeidsovereenkomst nr. 103 bepaalde
op welke manier het reeds opgenomen krediet uit het verleden moest worden aangerekend
op het huidige stelsel. Volgens voornoemde collectieve arbeidsovereenkomst, zoals verdui-
delijkt in de mededeling nr. 11 van 30 oktober 2012, moest het verleden eerst worden aange-
rekend op het niet-gemotiveerd tijdskrediet, en het overblijvend saldo op het gemotiveerd
tijdskrediet. In afwijking van dit algemeen principe, kon het verleden ook eerst worden aan-
gerekend op het gemotiveerd tijdskrediet, op voorwaarde dat de werknemer een onbetwist-
baar bewijs kon voorleggen dat wat in het verleden werd opgenomen, onder één van de be-
trokken motieven viel. Het overblijvend saldo van dit gemotiveerd tijdskrediet uit het verleden
werd vervolgens aangerekend op het niet-gemotiveerd tijdskrediet.
In toepassing van het koninklijk besluit van 30 december 2014
werden die verrekeningsregels aangepast voor wat de uitkeringen betreft. Ingevolge die re-
glementering worden vanaf 1 januari 2015, voor wat het recht op uitkeringen betreft, alle pe-
riodes die in het verleden worden genomen, zowel die met als zonder motief, afgetrokken
van de maximumduur van vergoeding van het tijdskrediet met motief. Ingevolge de bepa-
lingen in de collectieve arbeidsovereenkomst nr. 103, worden de periodes zonder motief af-
getrokken in maanden voltijds equivalent en de periodes met motief in kalendermaanden.
Zolang de collectieve arbeidsovereenkomst nr. 103 voor de zorg-
motieven geen uitbreiding tot 48 of 51 maanden voorzag, gebeurde de aftrek van de in het
verleden bekomen periodes op basis van de in de collectieve arbeidsovereenkomst voorzie-
```

### working-time-definitions-royal-decree-2001 p-a331e187f5534daea7832beb (context by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 11. <KB 2002-11-05/43, art. 1, 002; Inwerkingtreding : 01-01-2003> Onder " arbeidsregeling " wordt verstaan :
1° het aantal dagen per week gedurende dewelke de werknemer normaal geacht wordt arbeid te verrichten, voor zover de werknemer een vast aantal dagen per week werkt;
2° het gemiddeld aantal dagen per week gedurende dewelke de werknemer wordt geacht arbeid te verrichten, indien de werknemer niet een vast aantal dagen per week werkt.
```

### working-time-definitions-royal-decree-2001 p-78fab3dd20fbb2c9120fbab0 (cited by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 12. Onder " normale werkelijke arbeid " wordt verstaan het verrichten van prestaties zoals voorzien in de arbeidsovereenkomst, waarvoor normaal loon verschuldigd is, met uitzondering van de in de artikelen 13, 14 en 15 bedoelde prestaties.
```

### working-time-definitions-royal-decree-2001 p-e51c226f33daf4fc40a64a83 (cited by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 13. Onder " meerprestaties zonder inhaalrust " wordt verstaan het verrichten van prestaties in toepassing van de artikelen 26, § 1, 1° en 2°, en 26bis, § 2bis, van de arbeidswet van 16 maart 1971, waarvoor overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet.
```

### working-time-definitions-royal-decree-2001 p-13c143207afd57d27809decd (cited by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 14. Onder " meerprestaties mits inhaalrust " wordt verstaan het verrichten van prestaties in toepassing van de artikelen 22, 3°, 24, 25 en 26, § 1, 3°, en § 2, van de arbeidswet van 16 maart 1971, waarvoor overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet.
```

### working-time-definitions-royal-decree-2001 p-b1cad0f7818ebb8c9a53a793 (cited by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 15. Onder " andere meerprestaties mits inhaalrust " wordt verstaan het verrichten van prestaties in toepassing van de artikelen 20, 20bis, 22, 1° en 2°, en 23 van de arbeidswet van 16 maart 1971, waarvoor geen overloon verschuldigd is door of krachtens artikel 29 van dezelfde wet.
HOOFDSTUK IV. - Schorsing van de uitvoering van de arbeidsovereenkomst.
```

### working-time-definitions-royal-decree-2001 p-eca7d7ddde11eee40b17c6e8 (context by lk-83dfe980-c30e-483e-b95a-086a252d2f25)

```text
Art. 16. Onder " inhaalrust " wordt verstaan :
1° " inhaalrust, andere dan inhaalrust bouwbedrijf " : de afwezigheid van het werk, met uitzondering van de in 2° en 3° bedoelde inhaalrust, wegens rust overeenkomstig de artikelen 16, 26bis, 29, § 4, 32, § 2, en 33 van de arbeidswet of de bepalingen van de wet van 4 januari 1974 betreffende de feestdagen. Deze rust wordt toegekend ingevolge de in de artikelen 14 en 15 van dit besluit bedoelde prestaties;
2° " inhaalrust bouwbedrijf " : de afwezigheid van het werk wegens rust bedoeld in het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren of een binnen het paritair comité voor het bouwbedrijf afgesloten collectieve arbeidsovereenkomst met betrekking tot de arbeidsduurvermindering;
3° " inhaalrust in het kader van arbeidsduurvermindering " : de afwezigheid van het werk wegens rust toegekend in het kader van een regeling van vermindering van de arbeidsduur.
```

