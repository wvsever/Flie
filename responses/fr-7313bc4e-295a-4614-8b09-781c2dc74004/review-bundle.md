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
  "seconds": 12.2,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 5.2,
  "detail": "run by the remote factory executor at 5c6d7bce0d3a06f4c5e78dd56f4c8ebcbe383e82"
 }
]
```

## lk-06622683-8fe8-435f-9497-52d3f0bf22d9

- inputSha256: `fb411ba970b96b6554cf23e16d65c6dfe2697e99831dc9bcd889d7b0d6e3733c`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-5159e3ed5a47f964ed97d39d (context), labour-act-1971/p-267d9e455235e379c9137f5f (cited), labour-act-1971/p-d4ab5a3e7943bd6840216d67 (context), labour-act-1971/p-e91eee8a8c761096426c99ac (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (cited), labour-act-1971/p-a4d828ee38eeebc38b66f114 (context), labour-act-1971/p-c7f7c64dcd1660ca97aed747 (context), labour-act-1971/p-cb2041321b97f068b281ac6e (cited), labour-act-1971/p-a78e32927b256e29166ba5f4 (context), labour-act-1971/p-63a66554b15e01dd15b1e5db (context), labour-act-1971/p-ba68551f3619e2bbedddbe16 (cited), labour-act-1971/p-f35053acdc31aa97756e2642 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-06622683-8fe8-435f-9497-52d3f0bf22d9","kind":"prohibition","title":"Labour Act art. 32: young workers get an extra rest day next to Sunday; Sunday, additional rest day, holiday and overtime work only in listed cases with written notice to the official designated by the King within three days; more than one Sunday in two only with the official's prior authorisation","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"arbeid verrichten, behalve met voorafgaande toelating van de in"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"arbeid verricht om het hoofd te bieden aan een voorgekomen of dreigend ongeval;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"dringende arbeid aan machines of materieel en arbeid die door een onvoorziene noodzakelijkheid wordt vereist;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorie"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"In geen geval mogen jeugdige werknemers meer dan"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-267d9e455235e379c9137f5f","quote":"<W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-d0b525ae0915dfbbda2ec0e4","quote":"<W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993>"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-ba68551f3619e2bbedddbe16","quote":"Inwerkingtreding : 9 april 1971"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-cb2041321b97f068b281ac6e","quote":"Volgende werkzaamheden mogen 's zondags worden uitgevoerd in zoverre de normale exploitatie van het bedrijf het niet mogelijk maakt ze op een andere dag van de week uit te voeren :"}],"actor":{"text":"Employer of young workers (art. 2: minor workers aged 15 or over who are no longer subject to full-time compulsory schooling; the King may make the youth provisions applicable to workers aged 18 to 21).","evidenceIds":["e1","e3","e6","e7"]},"action":{"text":"Grants young workers an additional rest day immediately before or after Sunday; may have them work on Sundays, additional rest days, public holidays or overtime only in the cases respectively referred to in art. 12, 3° (work to deal with an accident that has occurred or is imminent) and 4° (urgent work on machines or equipment and work required by unforeseen necessity), work that art. 12 allows on Sunday only in so far as the normal operation of the undertaking does not make it possible on another day of the week, and in art. 26 (overtime), and then notifies the official designated by the King in writing within three days.","evidenceIds":["e1","e2","e3","e8","e9","e15"]},"conditions":[{"text":"In no case may young workers work more than one Sunday in two, except with the prior authorisation of the official designated by the King (§ 3); the text says 'in geen geval', so the cap applies to work under § 1 and to work the King allows under § 2 alike.","evidenceIds":["e4","e11"]}],"exceptions":[{"text":"The King may allow Sunday and holiday work, within the limits set by or under section I of the Act and the legislation on paid holidays and if necessary under conditions He sets, in certain sectors, undertakings or occupations, for the execution of certain works or for certain categories of young workers (§ 2).","evidenceIds":["e5","e10"]}],"timing":[{"text":"Written notice within three days.","evidenceIds":["e3"]}],"quantities":[{"text":"At most one Sunday in two without prior authorisation (the word for \"one\" has damaged characters in the extraction; quote cut).","evidenceIds":["e4"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Art. 12, 3° and 4° (cited) and art. 26 (overtime; its content is not described here) are the cases the article refers to; the reading that 'respectievelijk' ties Sunday, additional rest day and holiday work to art. 12, 3° and 4°, and overtime to art. 26, is a reading of the sentence, which the Act does not explain further. Art. 31 (8 hours a day and 40 hours a week for young workers, up to 10 and 50 by royal decree where art. 26 applies) is a neighbouring limit not described here.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1995-05-01","evidenceIds":["e12","e13","e14"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 32, Art. 2, Art. 12. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-109ac083-a305-425a-a366-743a8d0f4081

- inputSha256: `ac3cb24c8315aa2179cb01ddb8c7c21df9b32c64e52323d3492de2d894370ade`
- dependencyDigests: `{}`
- passages: labour-relations-commission-annual-report-2023/p-ea761e342d3be4ca35fd3495 (cited), labour-relations-commission-annual-report-2023/p-b9f9ef4a6e1ed2f1869562cf (cited), labour-relations-commission-annual-report-2023/p-f41d707a3b87d586a891fcb6 (context), labour-relations-commission-annual-report-2023/p-37d321e1b3a0b0cca9f045b3 (cited), labour-relations-commission-annual-report-2023/p-06af2bb9e340670d7f591f89 (cited), labour-relations-commission-annual-report-2023/p-71e905d61bbc49066f9a951c (cited), labour-relations-commission-annual-report-2023/p-113b852e81770eeee189942d (context), programme-act-2006-12-27/p-36b798a508a2a69aa05bf051 (cited), programme-act-2006-12-27/p-f5ea0ab9f4a550c0ddaf3a60 (cited), programme-act-2006-12-27/p-99ed02cb476a0226e91e353f (context), construction-labour-relations-royal-decree-2013-06-07/p-e724ae7986ec5754f147c238 (cited), construction-labour-relations-royal-decree-2013-06-07/p-0542dc753c47b2c702379999 (cited), construction-labour-relations-royal-decree-2013-06-07/p-7703eab45d89716f788bdc62 (context), construction-labour-relations-royal-decree-2013-06-07/p-fda8de635dd50658c7f425a3 (cited), construction-labour-relations-royal-decree-2013-06-07/p-46bc135223c6fec54420a15c (cited), construction-labour-relations-royal-decree-2013-06-07/p-dc00b2de2b37863536feddda (cited), construction-labour-relations-royal-decree-2013-06-07/p-4fa13276411003f21c80cdaa (context), programme-act-2006-12-27/p-7108203ffceec1c9d0494415 (context), joint-subcommittees-royal-decree-1985-03-13/p-bb3918a86ed5971323250df1 (context), joint-subcommittees-royal-decree-1985-03-13/p-9972530511d59e4ff1b0966e (cited), joint-subcommittees-royal-decree-1985-03-13/p-8965a4b8e62645e9a98440ca (context), joint-committees-royal-decree-1978-07-05/p-99f071de0f1f3e4e2a77b531 (context), joint-committees-royal-decree-1978-07-05/p-c4853f5050fa1c3503282af3 (cited), joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), cao-deposit-notice-2023-12-15/p-122d9885c548002599a6d196 (context), cao-deposit-notice-2023-12-15/p-75072585d51f96525ed93e55 (cited), cao-deposit-notice-2023-12-15/p-8d86f2bfe2c0534cf8c4a1f4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-109ac083-a305-425a-a366-743a8d0f4081","kind":"definition","title":"Royal decree of 7 June 2013 arts. 1-2 (under art. 337/2 § 3 Labour Relations Act): for labour relations in art. 20 § 2 RD No. 1 works within PC 124, PC 126, PC 111 or the electricians' joint subcommittee PSC 149.01 (not the other PC 149 subcommittees), nine construction-specific criteria a) to i) replace the nine statutory presumption criteria","jurisdiction":"BE","regulatoryIds":["REG-780d9ef1-f339-41fe-8732-1c158757b304","REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-ea761e342d3be4ca35fd3495","quote":"3.13. Koninklijk besluit van 7 juni 2013 tot uitvoering van artikel 337/2,"},{"id":"e2","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-b9f9ef4a6e1ed2f1869562cf","quote":"sommige onroerende werkzaamheden"},{"id":"e3","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"§2. Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op één van de activiteiten"},{"id":"e4","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"opgesomd in artikel 20, §2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de"},{"id":"e5","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"binnen het toepassingsgebied van één van de volgende bepalingen vallen:"},{"id":"e6","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;"},{"id":"e7","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal"},{"id":"e8","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"3. artikel 1, §1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de"},{"id":"e9","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-37d321e1b3a0b0cca9f045b3","quote":"machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan."},{"id":"e10","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"Artikel 2. De criteria bedoeld in artikel 337/2, §1, van de wet worden vervangen als volgt:"},{"id":"e11","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch"},{"id":"e12","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"3. bij ontstentenis van persoonlijke aansprakelijkheid, die geen betrekking heeft op bedrog, een zware"},{"id":"e13","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en"},{"id":"e14","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het"},{"id":"e15","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-06af2bb9e340670d7f591f89","quote":"d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de"},{"id":"e16","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"rekening gehouden worden met vaste voorschotten om materiaal en grondstoffen aan te kopen;"},{"id":"e17","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan"},{"id":"e18","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant,"},{"id":"e19","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"g) werken hoofdzakelijk of gewoonlijk voor één medecontractant;"},{"id":"e20","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of"},{"id":"e21","sourceId":"labour-relations-commission-annual-report-2023","passageId":"p-71e905d61bbc49066f9a951c","quote":"i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de"},{"id":"e22","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"en die de in de eerste paragraaf bepaalde criteria vervangen of aanvullen."},{"id":"e23","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"worden weerlegbaar vermoed een arbeidsovereenkomst te zijn wanneer uit de analyse van de arbeidsrelatie blijkt dat meer dan de helft van de hiernavolgende criteria zijn vervuld"},{"id":"e24","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-e724ae7986ec5754f147c238","quote":"Inhoudstafel van 25 juni 2013"},{"id":"e25","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-0542dc753c47b2c702379999","quote":"Koninklijk besluit tot uitvoering van artikel 337/2"},{"id":"e26","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op"},{"id":"e27","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"voor zover deze activiteit ook binnen het toepassingsgebied van"},{"id":"e28","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting"},{"id":"e29","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting"},{"id":"e30","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"van het koninklijk besluit van 5 juli 1978 tot oprichting"},{"id":"e31","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"van het koninklijk besluit van 13 maart 1985 tot oprichting"},{"id":"e32","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"De criteria bedoeld in artikel 337/2"},{"id":"e33","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch risico"},{"id":"e34","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en beslissingsmacht"},{"id":"e35","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het aankoop- en prijsbeleid"},{"id":"e36","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert."},{"id":"e37","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;"},{"id":"e38","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant"},{"id":"e39","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"g) werken hoofdzakelijk of gewoonlijk voor"},{"id":"e40","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of huurder is"},{"id":"e41","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant"},{"id":"e42","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-dc00b2de2b37863536feddda","quote":"Gegeven te Brussel, 7 juni 2013."},{"id":"e43","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"Dit hoofdstuk is niet van toepassing op de familiale arbeidsrelaties."},{"id":"e44","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"de arbeidsrelaties tussen bloedverwanten en aanverwanten tot de derde graad en tussen wettelijk samenwonenden"},{"id":"e45","sourceId":"programme-act-2006-12-27","passageId":"p-36b798a508a2a69aa05bf051","quote":"meer dan 50 procent van de aandelen bezitten van de bedoelde vennootschap."},{"id":"e47","sourceId":"programme-act-2006-12-27","passageId":"p-f5ea0ab9f4a550c0ddaf3a60","quote":"Wanneer blijkt dat meer dan de helft van de criteria, vermeld in de eerste paragraaf niet zijn vervuld, wordt de arbeidsrelatie, weerlegbaar vermoed een zelfstandigenovereenkomst te zijn."},{"id":"e48","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"4° artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn"},{"id":"e49","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-fda8de635dd50658c7f425a3","quote":"3° artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978"},{"id":"e50","sourceId":"joint-subcommittees-royal-decree-1985-03-13","passageId":"p-9972530511d59e4ff1b0966e","quote":"1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten,"},{"id":"e51","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c4853f5050fa1c3503282af3","quote":"§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :\n1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :"},{"id":"e52","sourceId":"cao-deposit-notice-2023-12-15","passageId":"p-75072585d51f96525ed93e55","quote":"PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE\nCollectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.\n- onderwerp : Nationaal akkoord 2023-2024\n- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen\n- registratienummer : 183590/CO/1490100."},{"id":"e53","sourceId":"construction-labour-relations-royal-decree-2013-06-07","passageId":"p-46bc135223c6fec54420a15c","quote":"i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de onderneming waarin de uitvoerder van de werken de hoedanigheid van werkende vennoot heeft."}],"actor":{"text":"Parties to a labour relationship (other than a family labour relationship, see exceptions) concerning one of the activities listed in art. 20 § 2 of Royal Decree No. 1 of 29 December 1992 on VAT, where that activity also falls within art. 1 of the royal decree of 18 May 1973 (Joint Committee for upholstery and woodworking, PC 126), art. 1 of the royal decree of 4 March 1975 (Joint Committee for construction, PC 124), art. 1 § 1, 1) of the royal decree of 5 July 1978 (Joint Committee for metal, machine and electrical construction, manual workers, PC 111), or art. 1, 1) of the royal decree of 13 March 1985 (only the joint subcommittee for electricians: installation and distribution, PSC 149.01), and the institutions assessing the relationship.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e25","e26","e27","e28","e29","e30","e31","e48","e49","e50","e51","e52"]},"action":{"text":"For these relationships the nine criteria of art. 337/2 § 1 of the Programme Act (I) of 27 December 2006 are replaced by nine criteria: a) no financial or economic risk for the person performing the work (for example no personal and substantial investment with own means, no personal and substantial share in profits and losses, or no personal liability other than for fraud, gross or habitual light fault); b) no responsibility or decision-making power over the undertaking's financial means; c) no decision-making power over purchasing and pricing policy or freedom to find customers, negotiate or conclude contracts; d) a guaranteed fixed payment regardless of results or volume of work (fixed advances to buy materials not counted); e) no possibility to hire staff or be replaced for the agreed work; f) not presenting oneself as an undertaking towards others, for example no logos, vehicle lettering, signboards or slogans; g) working mainly or habitually for one contracting party; h) working in premises outside the site or with materials one neither owns nor rents, or with vehicles, equipment or tools not owned or leased or made available by the other party; i) not working independently of the work teams of the other party or of the undertaking in which the person performing the work is a working partner.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e32","e33","e34","e35","e36","e37","e38","e39","e40","e41","e53"]},"conditions":[{"text":"Art. 337/2 § 3 allows the King to set specific criteria for sectors or professions that replace or complete the statutory criteria. Read with art. 337/2 § 1, the presumption of an employment contract still applies when more than half of the (replaced) criteria are met; the decree replaces only the criteria. Conversely, when more than half of the criteria are not met, the relationship is rebuttably presumed to be a self-employment agreement (art. 337/2 § 2).","evidenceIds":["e22","e23","e47"]}],"exceptions":[{"text":"Family labour relationships are outside the whole chapter of the Programme Act (I) (art. 337/1 § 3), so neither these criteria nor the art. 337/2 presumption apply to them: relationships between relatives by blood or marriage up to the third degree and between legal cohabitants, and relationships between a company and a natural person who is such a relative of, or legally cohabits with, the person who alone, or the persons who together, hold more than 50 percent of the company's shares.","evidenceIds":["e43","e44","e45"]}],"timing":[{"text":"Royal decree of 7 June 2013, published in the Official Gazette of 25 June 2013 (Numac 2013203501). It has no entry-into-force article, so it entered into force on the tenth day after publication, 5 July 2013 (derived from the general rule).","evidenceIds":["e24","e25","e42"]}],"quantities":[{"text":"Nine criteria, a) to i).","evidenceIds":["e10","e11","e21","e32","e33","e41"]}],"limitations":["Source: the decree as published in the Official Gazette of 25 June 2013 (construction-labour-relations-royal-decree-2013-06-07, Numac 2013203501), checked against the Administrative Commission for the regulation of the labour relationship's reproduction in its 2023 annual report (labour-relations-commission-annual-report-2023, section 3.13, PDF pages 45-46). The two texts of arts. 1 § 2 and 2 match except for typography in the reproduction: criterion c) reads 'aankoop en prijsbeleid' for 'aankoop- en prijsbeleid', criterion d) has a stray semicolon after 'prestaties', and its heading misprints the Programme Act's date as '287 december 2006'. The decree has no entry-into-force article; the tenth day after publication is 5 July 2013, which Justel's consolidated page (read on 9 December 2026, not archived) also shows. That Justel page shows no amending act, no archived versions and the same text, so no amendment after 2013 was found. The published Dutch text ends its preamble with the French formula 'Nous avons arrêté et arrêtons'; this changes nothing in substance.","Art. 1 § 1 (definitions of 'the law' and 'the undertaking', the latter including an undertaking in which the person performing the works holds shares) is context and is not proposed here. The criteria are paraphrased; criteria a) and d) are quoted only in part because they continue over several lines of the extracted text.","Which activities art. 20 § 2 RD No. 1 covers is in the archived vat-royal-decree-1-art-20 (text from 1 January 2024); of the joint-committee decrees, art. 1 § 1, 1) of the 1978 decree (joint-committees-royal-decree-1978-07-05, passage p-c4853f5050fa1c3503282af3) and art. 1, 1) of the 1985 decree (joint-subcommittees-royal-decree-1985-03-13, passage p-9972530511d59e4ff1b0966e) were read to identify the committees. Points 2 to 4 of art. 1 of the 1985 decree (coachwork, precious metals, metal trade) are not referred to. The committee numbers 111 and 149.01 are customary and do not stand in these decrees; the activity descriptions of the 1973 and 1975 decrees were not read.","The combination of this decree with the statutory presumption (more than half of the criteria) is a reading of art. 337/2 §§ 1 and 3 (see lk-6bb085be-f14a-4607-8377-04acd857dc07); the presumption remains rebuttable by any legal means.","For Flie: a subcontractor self-assessment aid for construction relationships within this scope should list these nine criteria instead of the statutory nine, and must not apply them to family labour relationships (art. 337/1 § 3). It stays an office-side warning aid; Flie must not present the result as a legal qualification or block an engagement on it.","LR5 improvement 2026-12-12: added the art. 337/1 § 3 exclusion of family labour relationships (p-36b798a508a2a69aa05bf051) as an exception and in the actor, the reverse presumption of self-employment of art. 337/2 § 2 as part of the condition. The presumption record lk-6bb085be-f14a-4607-8377-04acd857dc07 records the same exclusion; no typed relationship was added because this schema 1.1.0 record does not carry relationships.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."]}
```

## lk-292aa63b-f3f3-44cf-910e-240daf39896e

- inputSha256: `5d6fb6768e53e6b7c0f63bddf76c15cb8bb0fb8b82ad5b9ee5a7fa2808575f7d`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-1cb175964a2c8a4ba378d5e7 (context), pc124-cao-2005-12-22-working-time/p-6a4a6acde2616fc0174c6872 (cited), pc124-cao-2005-12-22-working-time/p-13b09560f1ab1d8787bbded3 (context), pc124-cao-2005-12-22-working-time/p-5e30c0204028d7a496562ce2 (context), pc124-cao-2005-12-22-working-time/p-5b4bec81a6f29b54a9e07fb5 (cited), pc124-cao-2005-12-22-working-time/p-ea9a12fc8486400494fa0966 (context), pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (context), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-292aa63b-f3f3-44cf-910e-240daf39896e","kind":"exception","title":"PC 124 working-time CAO 2005 art. 54 (original 2005 wording, replaced in 2009): Saturday work in building-materials trade with the worker's consent and joint-committee authorisation; equal compensatory rest the next week","actor":{"text":"Building-materials trading undertaking within PC 124 and its manual worker serving customers on Saturday.","evidenceIds":["e5","e6"]},"action":{"text":"May derogate from the mandatory Saturday rest (art. 8) for that worker, with the worker's agreement and authorisation of the joint committee requested from its chair via a signatory employers' organisation or directly on a special form; the worker employed on Saturday is entitled to compensatory rest equal to the Saturday hours, granted on a fixed day in the following week.","evidenceIds":["e1","e2","e3","e4","e7","e8","e9","e10","e11","e12","e13"]},"conditions":[{"text":"Worker consent and prior PC authorisation.","evidenceIds":["e1","e2"]}],"timing":[{"text":"Compensatory rest during the following week on a fixed day; CAO in force 1 January 2006.","evidenceIds":["e12","e14"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006, for art. 54 in this wording until it was replaced from 1 October 2009.","evidenceIds":["e15","e16","e17","e18","e19","e20","e21","e22","e23"]}],"quantities":[{"text":"Rest equal to the hours worked on Saturday.","evidenceIds":["e10","e11"]}],"limitations":["Research package rq-9e1edc5299b4526ed466fff784e030a6. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Art. 54 is cited here in its original 2005 wording, kept as a historical record; it is no longer the text in force. The CAO of 8 October 2009 (96322/CO/124, now archived as source pc124-cao-2009-10-08-working-time-amendment) replaced art. 54 with effect from 1 October 2009; the current wording is the subject of proposition lk-beeeaf8e-832c-4e0d-afe2-508c519f9396. The replacement keeps the worker's agreement, the Joint Committee authorisation and the request procedure (first and second paragraphs) in substance and changes the third paragraph: the compensatory rest of equal duration is granted either on a fixed day in the following week or, per block of 8 hours, as full days on a Monday. The CAO of 26 June 2023 (source pc124-cao-2023-06-26-working-time-organisation, art. 5) then adds a paragraph allowing Saturday delivery of building materials (ready-mixed concrete excepted) by specific authorisation under the same procedure and conditions, with at least the category II wage for workers serving customers in undertakings that actually deliver on Saturday (separate proposition lk-8d11ab0d-fdc4-4460-86a0-bbcbdcb0bed0). The CAO of 12 June 2014 inserts an art. 53bis on Saturday work by students (replaced in 2023). Flie records hours and schedules only; it computes no pay and approves no regime. No executable rule; empty collections do not imply absence.","Only for building-materials trade, not general construction sites. Art. 53 (spreading over six days by agreement for tide-dependent works, etc.) and art. 53bis (added 2014, Saturday students) are not covered. Art. 8 (e13) is context."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"Artikel 54. In akkoord met de arbeider en mits"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"machtiging van het Paritair Comité voor het"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"Bouwbedrijf, mag er afgeweken worden van de"},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"verplichte rust op zaterdag voor de arbeider die die"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"dag ten dienste staat van het cliënteel in de"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"ondernemingen voor de handel in bouwmaterialen."},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"De aanvraag tôt machtiging moet worden"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"een bijzonder formulier."},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"De werkman die op zaterdag wordt tewerkgesteld"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"heeft recht op een inhaalrust waarvan de duur"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"gelijk is aan de op zaterdag gepresteerde uren die"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-6a4a6acde2616fc0174c6872","quote":"op een vaste dag in de loop van de volgende week"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-5b4bec81a6f29b54a9e07fb5","quote":"eerste vijf dagen van de week met verplichte rust"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e21","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}]}
```

## lk-829e11ce-9176-4798-af73-aefd1c78b54d

- inputSha256: `122629a32a85f3a585d1d83ecf2082ebae7c88561fcbd41a8ae6a537c45e42db`
- dependencyDigests: `{}`
- passages: joint-committees-royal-decree-1978-07-05/p-ab82b7d3c741c795ad0fdce5 (context), joint-committees-royal-decree-1978-07-05/p-cd252bf94ee90b30bcd5f586 (cited), joint-committees-royal-decree-1978-07-05/p-c93f1bff823d20c04497c800 (cited), joint-committees-royal-decree-1978-07-05/p-33c70f62a610c81af3733292 (context), joint-committees-royal-decree-1978-07-05/p-7261c85e9c68e6560900f98c (cited), joint-committees-royal-decree-1978-07-05/p-13e62444c095453b7a842f99 (cited), joint-committees-royal-decree-1978-07-05/p-64d886f52bb30a8074e1d8a5 (context), joint-committees-royal-decree-1978-07-05/p-2d256f3b52ab01cb9aee596a (cited), joint-committees-royal-decree-1978-07-05/p-2155914f90f631dbfe8fa142 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-829e11ce-9176-4798-af73-aefd1c78b54d","kind":"definition","title":"Chemical industry committees include products for the building industry and chemical waste treatment","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten"},{"id":"e2","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c93f1bff823d20c04497c800","quote":"_ verf, vernis, email, plamuur, stopverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen, produkten voor het bouwbedrijf;"},{"id":"e3","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-c93f1bff823d20c04497c800","quote":"_ zeep, tensioactieva, reinigingsmiddelen, logen, huishoud- en onderhoudsprodukten;"},{"id":"e4","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-13e62444c095453b7a842f99","quote":"_ exploitatie, industri"},{"id":"e5","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-13e62444c095453b7a842f99","quote":"_ reinigen van opslagtanks door fysico-scheikundige en/of scheikundige proc"},{"id":"e6","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-7261c85e9c68e6560900f98c","quote":"afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;"},{"id":"e7","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-cd252bf94ee90b30bcd5f586","quote":"met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de apotheken en de tarificatiediensten of onder het Paritair Comité voor de groothandelaars-verdelers in geneesmiddelen"},{"id":"e8","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen"},{"id":"e9","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-2d256f3b52ab01cb9aee596a","quote":"geneesmiddelen voor mens of dier uitgesloten"},{"id":"e10","sourceId":"joint-committees-royal-decree-1978-07-05","passageId":"p-7261c85e9c68e6560900f98c","quote":"_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde met inbegrip van de produktie tegen maakloon en van de verpakking;"}],"actor":{"text":"Joint committees for the chemical industry (manual workers, § 1, 2) and for chemical-industry white-collar staff (§ 2, 2).","evidenceIds":["e1","e6"]},"action":{"text":"Cover undertakings producing, processing, packaging, trading and distributing chemical products; the example lists include paint, varnish, putty, sealants, wood and metal protection products and products for the building industry, cleaning products, treatment and recovery of waste by physico-chemical or chemical processes, and cleaning storage tanks by such processes.","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"exceptions":[{"text":"Manual workers (§ 1, 2): not the undertakings under the joint committee for pharmacies and tarification services or the joint committee for wholesale distributors of medicines.","evidenceIds":["e7"]},{"text":"White-collar staff (§ 2, 2): not the undertakings under the joint committee for large retail businesses, the joint committee for department stores or the joint committee for food businesses with many branches. The definition also excludes medicines for humans or animals from the chemical products, while its example list names the production of medicines for human and veterinary use.","evidenceIds":["e8","e9","e10"]}],"limitations":["Research package rq-adbc522a470c8578829b5f68f15146aa; reading of the royal decree of 5 July 1978 setting up certain joint committees (Gazette 28 July 1978, numac 1978070501), Justel consolidated text updated to 17 March 2015.","Archived metadata: entry into force 7 August 1978; latest amendment shown in force 15 August 2014. Later changes not verified; current applicability is unverified. Committee numbers (111, 116, 207, 209) do not appear in the text.","Joint-committee scope texts decide which committee's agreements bind an employer; Flie records the committee as the company's social secretariat gives it (ADR 0050) and decides none. Membership follows the undertaking's main activity and worker category, which this text alone cannot establish for a given company.","This mirrors the construction committee's exclusion of chemical products needing special chemical knowledge and of chemical waste treatment; the border for a specialist applicator is not settled by these texts.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."]}
```

## lk-82b534c6-49a5-4a90-9712-baf863dd9de5

- inputSha256: `dc1d1a9c9bb2fc97ce7ab5610118d9d7a1df4fcdeb9fac2866368d776a989c89`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-0f2c99baac6e50da0355314b (context), labour-act-1971/p-f5afdba6443e432595376d7d (cited), labour-act-1971/p-d9190caa9eae66e3b8b1bee8 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-82b534c6-49a5-4a90-9712-baf863dd9de5","kind":"obligation","title":"Labour Act art. 39: maternity leave: prenatal leave from six weeks before the expected birth (eight for multiples), compulsory rest from seven days before to nine weeks after birth, extensions and conversion into postnatal rest days","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Op verzoek van de werkneemster moet de werkgever haar verlof geven ten vroegste vanaf de zesde week v"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De werkneemster mag geen arbeid verrichten vanaf de zevende dag die de vermoedelijke datum van de bevalling voorafgaat tot het verstrijken van een periode van negen weken die begint te lopen op de dag van de bevalling."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Op haar verzoek wordt de arbeidsonderbreking na de negende week verlengd met een periode waarvan de duur gelijk is aan de duur van de periode waarin zij verder gearbeid heeft vanaf de zesde week"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Wanneer de werkneemster de arbeidsonderbreking na de negende week met ten minste twee weken kan verlengen, kunnen de laatste twee weken van de postnatale rustperiode op haar verzoek worden omgezet in verlofdagen van postnatale rust."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De werkneemster moet deze verlofdagen van postnatale rust opnemen volgens een planning die door haar wordt vastgesteld, binnen acht weken te rekenen vanaf het einde van de ononderbroken periode van postnatale rust."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"verlengd met een periode van (maximaal) twee weken."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De duur van deze verlenging mag vierentwintig weken niet overschrijden."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"een geneeskundig voorschrift waaruit deze datum blijkt. Zo de bevalling eerst plaats heeft na de door de geneesheer voorziene datum, wordt het verlof tot de werkelijke datum van de bevalling verlengd."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"<W 2018-12-19/31, art. 2, 042; Inwerkingtreding : 31-03-2019>"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"De periode van negen weken begint te lopen de dag na de dag van de bevalling wanneer de werkneemster de arbeid nog heeft aangevat op de dag van de bevalling."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Wanneer de werkneemster bevalt van een levenloos kind, wordt de arbeidsonderbreking toegekend op voorwaarde dat de zwangerschap minimaal honderdtachtig dagen heeft geduurd te rekenen van de verwekking."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-f5afdba6443e432595376d7d","quote":"Deze periode wordt, bij vroeggeboorte, verminderd met de dagen waarop arbeid verricht werd tijdens de periode van zeven dagen die de bevalling voorafgaat."}],"actor":{"text":"Employer of a pregnant employee (werkneemster) and the employee.","evidenceIds":["e1"]},"action":{"text":"On the employee's request the employer grants prenatal leave from at the earliest the sixth week before the expected birth (eighth week for a multiple birth); the employee may not work from the seventh day before the expected birth until the end of a period of nine weeks that starts on the day of the birth, or on the day after it if she had still started work on the day of the birth.","evidenceIds":["e1","e2","e10"]},"conditions":[{"text":"The employee provides a medical certificate of the expected date (seven weeks before, nine for multiples); if the birth is late the leave runs to the actual birth.","evidenceIds":["e8"]},{"text":"After the birth of a lifeless child the interruption of work is granted only if the pregnancy lasted at least 180 days from conception.","evidenceIds":["e11"]}],"exceptions":[{"text":"On request: extension after the ninth week by the prenatal weeks worked, reduced for a premature birth by the days worked in the seven days before the birth; up to two more weeks for multiples; extension for a newborn hospitalised after its first seven days, at most 24 weeks; where she can extend the break after the ninth week by at least two weeks, conversion of the last two weeks into postnatal rest days taken within eight weeks.","evidenceIds":["e3","e4","e5","e6","e7","e12"]}],"timing":[{"text":"Postnatal rest days taken within eight weeks after the uninterrupted postnatal period.","evidenceIds":["e5"]}],"quantities":[{"text":"6 (8) weeks prenatal; 7 days before and 9 weeks after compulsory; +2 weeks multiples; max 24 weeks hospitalisation extension; lifeless child: pregnancy of at least 180 days.","evidenceIds":["e1","e2","e6","e7","e11"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Benefits during leave are paid under health-insurance law, not this Act. Absence types in Flie (E2) should record leave without deciding entitlement. Conversion to leave for the father or co-parent is in a separate proposition. REG-f8914123 is used as the employment register entry; no dedicated leave entry exists.","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2019-03-31","evidenceIds":["e9"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 39. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd

- inputSha256: `f09cea19b67eae876daa1b01760571044e586799371b1dc055d904c89e607a77`
- dependencyDigests: `{}`
- passages: nar-cao-164-bicycle/p-dfb8e7d7d4c0d47a691f208f (context), nar-cao-164-bicycle/p-a18fc40941859168a257ac1b (cited), nar-cao-164-bicycle/p-dbc2d4f4cd65052ff1ba1273 (context), nar-cao-table-2026-04/p-482137d899c15f3fdcd0e7d8 (context), nar-cao-table-2026-04/p-5cfe90c14dd0bc08166ad85e (cited), nar-cao-table-2026-04/p-af8b63a82e21d27574bbec81 (cited), nar-cao-table-2026-04/p-64ea0d627b2b73178a3740d5 (context), nar-cao-164-bicycle/p-5e1ba367ed4f3aa9dadf7941 (context), nar-cao-164-bicycle/p-0c9564fdbaa76405f6ba9323 (cited), nar-cao-164-bicycle/p-73264091c900d1551d0133f1 (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd","kind":"reference","title":"NAR collective agreement no. 164 art. 10: concluded for an indefinite period, in force 1 May 2023, revision or termination with six months' notice","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Deze collectieve arbeidsovereenkomst wordt gesloten voor onbe-"},{"id":"e2","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Ze treedt in werking op 1 mei 2023."},{"id":"e3","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"den herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden."},{"id":"e4","sourceId":"nar-cao-164-bicycle","passageId":"p-a18fc40941859168a257ac1b","quote":"Ze treedt in werking op 1 mei 2023."},{"id":"e5","sourceId":"nar-cao-table-2026-04","passageId":"p-5cfe90c14dd0bc08166ad85e","quote":"164 24.01.2023 Cao betreffende de tegemoetkoming van de werkgever voor de 09.02.2023 Algemeen verbindend verklaard bij KB van 7"},{"id":"e6","sourceId":"nar-cao-table-2026-04","passageId":"p-af8b63a82e21d27574bbec81","quote":"verplaatsingen per fiets van de werknemer tussen zijn woonplaats april 2023 (BS van 19 mei 2023)"},{"id":"e7","sourceId":"nar-cao-164-bicycle","passageId":"p-0c9564fdbaa76405f6ba9323","quote":"§ 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werknemers en op de"},{"id":"e8","sourceId":"nar-cao-164-bicycle","passageId":"p-0c9564fdbaa76405f6ba9323","quote":"werkgevers die hen tewerkstellen."},{"id":"e9","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e10","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e11","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Signatory interprofessional organisations; since it was made generally binding, the agreement binds all employers and workers within its scope (see timing).","evidenceIds":["e1","e5","e6","e7","e8","e9"]},"action":{"text":"The agreement applies for an indefinite period and may be revised or terminated at the request of the most diligent signatory with six months' notice.","evidenceIds":["e1","e3"]},"timing":[{"text":"In force from 1 May 2023.","evidenceIds":["e2"]},{"text":"General binding force: according to the National Labour Council table of agreements (April 2026; a list, not law) the agreement was made generally binding by the royal decree of 7 April 2023 (Belgian Official Gazette of 19 May 2023). Under art. 32 of the Act of 5 December 1968 such a decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so on those dates from 1 May 2023.","evidenceIds":["e2","e5","e6","e10","e11"]}],"quantities":[{"text":"Six months' notice for revision or termination.","evidenceIds":["e3"]}],"limitations":["Research package rq-d4a20c2c26a20713a23372c75b6db4b7. Reading of the archived National Labour Council collective agreement no. 164 of 24 January 2023 (PDF). It is an interprofessional collective agreement, not legislation; the archived NAR table of agreements records a royal decree of 7 April 2023 (Gazette of 19 May 2023) making it generally binding (see timing). The decree itself is not archived and was not read.","PDF extraction splits sentences over lines with hyphenation; quotes are single extracted lines.","Whether it has been revised or terminated since was not verified. Signatory names in the passage are representatives of organisations and are not reproduced.","Sector or company agreements with a specific bicycle allowance take precedence (art. 2, § 2); for PC 124, art. 6 of the travel agreement of 30 September 2019 (156421/CO/124) gives a bicycle allowance per km actually travelled that replaces the travel refund and the mobility allowance: EUR 0.24 in the 2019 text, until 31 August 2023; from 1 September 2023 the amount per km of art. 6 of this agreement no. 164 (agreement of 26 June 2023, 181686/CO/124, art. 4, archived as pc124-travel-cao-binding-2024-09-01, passage p-c9161992e2d90cd627b15edb; royal decree of 1 September 2024, Gazette of 7 January 2025, so generally binding from 7 January 2024 under art. 32 of the Act of 5 December 1968); from 1 October 2026 EUR 0.32, or the amount of agreement no. 164 where that is higher (agreement of 5 February 2026, 198496/CO/124, arts. 4 and 6, archived as pc124-cao-2026-02-05-travel, passages p-06bbf511c15d67ac256e6d15, p-3de8125b7bcca19d74ec9788 and p-d8aa833bce7307c9268be136; no royal decree making it generally binding is archived). See lk-05d3cb71-2149-4869-a045-a379854792ff. No executable rule; Flie computes no pay. Empty collections do not imply absence."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2023-05-01","evidenceIds":["e4"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 10."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-89086708-f962-42dd-ad41-f5640f4891e1

- inputSha256: `334b076fc4ef47badf15fc8738cc7ca1a70b3941734a97ac6f4e6c8508905ffa`
- dependencyDigests: `{}`
- passages: holiday-royal-decree-2023-09-28/p-0404465a7ac9a9661b7e265c (cited), holiday-royal-decree-2023-09-28/p-bd6827b9b3b661ca8f3fab1f (cited), holiday-royal-decree-2023-09-28/p-c63f90f97839e0e02b7b7316 (context), holiday-royal-decree-2023-09-28/p-82b9c1a9382390ce2f57f661 (context), holiday-royal-decree-2023-09-28/p-455d52c16fc22e8f99cfd63a (context), holiday-royal-decree-2023-09-28/p-6820c2ee390f9b19f28d8d95 (cited), holiday-royal-decree-2023-09-28/p-bd1f6f19fab35994cfa9c27f (context), holiday-royal-decree-2023-09-28/p-bfcf92a98e2e2a957f464807 (cited), holiday-royal-decree-2023-09-28/p-ccb139501b9d650fe25c7ac1 (context), wage-protection-act-1965/p-60af25f9313e0b864898ba9a (context), wage-protection-act-1965/p-3f69170cd77c1eb8dee69627 (cited), wage-protection-act-1965/p-10b75928abddb5d21c000b01 (context), holiday-royal-decree-2023-09-28/p-9b4ebe04115c3db58f1b9e17 (cited), holiday-royal-decree-2023-09-28/p-26112325693922c2284629b5 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-89086708-f962-42dd-ad41-f5640f4891e1","kind":"deadline","title":"White-collar departure holiday pay: final correction in December or at the end of the contract, reported on the payslip","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan"},{"id":"e2","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag."},{"id":"e3","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers."},{"id":"e4","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-0404465a7ac9a9661b7e265c","quote":"In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen"},{"id":"e5","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-6820c2ee390f9b19f28d8d95","quote":"Er is een tweede berekeningsmoment of eindverrekening op het ogenblik van de loonafrekening die betrekking heeft op de periode van december of ten vroegste aan het einde van de arbeidsovereenkomst."},{"id":"e7","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bfcf92a98e2e2a957f464807","quote":"Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023."},{"id":"e8","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"mag niet meer bedragen dan één vijfde van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid."},{"id":"e9","sourceId":"wage-protection-act-1965","passageId":"p-3f69170cd77c1eb8dee69627","quote":"Deze beperking is echter niet van toepassing wanneer de werknemer bedrog heeft gepleegd"},{"id":"e10","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-9b4ebe04115c3db58f1b9e17","quote":"Hierbij moet de voorgenoemde wet van 12 april 1965 worden nageleefd en er mag niet meer dan een vijfde van het salaris worden ingehouden."},{"id":"e11","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-9b4ebe04115c3db58f1b9e17","quote":"Indien de limiet van één vijfde van het loon wordt overschreden, zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in één keer wordt gedaan."},{"id":"e12","sourceId":"holiday-royal-decree-2023-09-28","passageId":"p-bd6827b9b3b661ca8f3fab1f","quote":"Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest."}],"actor":{"text":"Employer of a white-collar worker who took holiday under a holiday certificate from a previous employer.","evidenceIds":["e1"]},"action":{"text":"Makes any corrections arising from the difference between the 10% single holiday pay paid during the holiday year, the days earned with the previous employer and the single holiday pay actually owed, net of what the previous employer already paid; informs the worker of the amount withheld or paid through the payslip.","evidenceIds":["e1","e2","e4"]},"conditions":[{"text":"Single holiday pay overpaid by the employer is treated as a cash advance under art. 23 of the Wage Protection Act. All deductions under that article together may therefore not exceed one fifth of the cash wage due at each payment, after tax, social security and supplementary social security deductions; art. 23, last paragraph, lifts this limit in some cases, among them fraud by the worker.","evidenceIds":["e3","e8","e9","e10"]},{"text":"According to the report to the King (explanation, not law), a deduction above the limit of one fifth is spread over two months, unless the employee expressly agrees to a single deduction.","evidenceIds":["e10","e11"]},{"text":"The deductions made under art. 48 may not exceed the holiday pay that this employer would have owed for the work done with other employers during the holiday service year, had that work been done in its service (art. 48, fifth paragraph).","evidenceIds":["e12"]}],"timing":[{"text":"In the month of December of the holiday year or, at the earliest, at the end of the employment contract (the report: the December pay settlement).","evidenceIds":["e1","e4","e5"]}],"quantities":[{"text":"Reference rate: single holiday pay of 10%.","evidenceIds":["e1"]},{"text":"Limit on deductions from wages under art. 23 of the Wage Protection Act: one fifth of the cash wage due at each payment.","evidenceIds":["e8"]}],"limitations":["Research package rq-7e804500f137ab6f83218e2e14cadece; reading of the royal decree of 28 September 2023 (Gazette 18 October 2023, numac 2023046064) as published on Justel, amending arts. 46, 48 and 49 of the royal decree of 30 March 1967; not a consolidated text.","Art. 4 gives effect from 1 January 2023, first applied to holiday year 2024 (holiday service year 2023). Later amendments and the current consolidated wording were not checked; current applicability is unverified.","These rules concern white-collar workers (bedienden) and their holiday pay paid by the employer; construction manual workers (PC 124) receive holiday pay through the holiday fund. Flie computes no holiday pay.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2024-01-01","evidenceIds":["e7"],"note":"First day of holiday year 2024. The amending royal decree of 28 September 2023 has effect from 1 January 2023, but it applies for the first time to holiday year 2024 (holiday service year 2023). An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba

- inputSha256: `c5a908b4dcb19362b6a95515bce8123fc3fabf9944df546ced990013c9681e42`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (context)

```json
{"schemaVersion":"1.2.0","id":"lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba","kind":"exception","title":"Labour Act art. 3: working and rest time chapter, sections 1, 2 and 4 to 7, does not apply to certain public-sector staff, family undertakings and seagoing fishing staff; sections 2 and 4 to 7 (not Sunday rest) do not apply to designated managers, domestic workers and sales representatives","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"zijn niet van toepassing op: <W 1998-12-04/31, art. 2, 1"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk, de provinci"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"behoudens indien zij tewerkgesteld zijn door instellingen die een industri"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de handelsvertegenwoordigers."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"die de zondagsrust betreffen, zijn bovendien niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"<W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>"}],"actor":{"text":"Labour Act, art. 3.","evidenceIds":["e1"]},"action":{"text":"Excludes from chapter III (working and rest time), sections 1, 2 and 4 to 7: staff of the State, provinces, municipalities and their public bodies (unless employed by bodies with an industrial or commercial activity or providing medical, prophylactic or hygiene care), family undertakings where usually only relatives or foster children work under the sole authority of the father, mother or guardian, and seagoing staff of fishing undertakings.","evidenceIds":["e1","e2","e3","e4","e9"]},"exceptions":[{"text":"Sections 2 and 4 to 7 (not the Sunday-rest section) also do not apply to employees designated by the King as holding a managerial or confidential post, domestic workers and commercial representatives (§ 3).","evidenceIds":["e5","e6","e7"]},{"text":"Sunday rest additionally does not apply to sailing crew employed in transport by water (except workers under an employment contract for inland-waterway boatmen) and to workers employed in educational institutions (§ 2).","evidenceIds":["e8","e10","e11"]}],"limitations":["Research package rq-20e643e5175f2231c924e4357ca54307; reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026 (archived copy saved from Chrome).","The consolidation is dated 1 June 2026; amendments after that date (for example any further changes by the Act of 18 May 2026 or later acts) were not checked. The effective date of each quoted wording is only as shown in the inline Justel amendment notes; current applicability is unverified.","The list of managerial and confidential posts is in a royal decree (royal decree of 10 February 1965) that is not in this source. A site manager is not excluded unless designated in that list; Flie should not infer the exclusion.","The archived Justel HTML contains legacy-encoded characters (for example § and °) rendered as U+FFFD by the current extractor; evidence quotes keep the extracted characters exactly. Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Art. 3, § 1, 3° covers family undertakings where 'gewoonlijk' (usually) only relatives work. The § 3 categories (designated managers, domestic workers, commercial representatives) remain under section 1 (Sunday rest), and art. 3 excludes none of the groups from section 3 (young workers). Compared with the archived Act of 18 May 2026 (labour-act-2026-05-18, the amending Act, not a consolidation): its arts. 11 to 16 change only arts. 35 to 38 of the Labour Act, and the cited consolidation already carries those changes (version 050, in force 1 June 2026), so the cited wording is unchanged by it."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-08-07","evidenceIds":["e12"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-aca334ac-29b9-4559-a386-dd809d26d3bd

- inputSha256: `344b86ebfe30a56c3a657cd84e3c7bf8b606ddb1e278ca7e5f6cfc731fc20ba1`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-fdd7b7d5a130a168f1ee3102 (context), labour-act-1971/p-68390c1a6cd21b2ae1e8f0d2 (cited), labour-act-1971/p-a588de5e5dd15054a87adbce (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (context), labour-act-1971/p-dc7862084523992b76d447dc (context), labour-act-2026-05-18/p-ddac4ba095c1cfb9a5c6b7ed (context), labour-act-2026-05-18/p-c7941fd8be18b89d8707f501 (cited), labour-act-2026-05-18/p-478bf5d4b733f9310fa538a1 (context), labour-act-2026-05-18/p-250ab31043426718e7776434 (context), labour-act-2026-05-18/p-94b09e92752bfb1c2f3c20f0 (cited), labour-act-2026-05-18/p-a47df46bb34311e45e98aa51 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aca334ac-29b9-4559-a386-dd809d26d3bd","kind":"obligation","title":"Labour Act art. 36 (from 1 June 2026): a schedule with work between 20:00 and 06:00 that is not a night-work regime is set through the work-rules amendment procedure","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-68390c1a6cd21b2ae1e8f0d2","quote":"<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de handelsvertegenwoordigers."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"zijn niet van toepassing op de huisarbeiders."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e22","sourceId":"labour-act-2026-05-18","passageId":"p-c7941fd8be18b89d8707f501","quote":"Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026."},{"id":"e23","sourceId":"labour-act-2026-05-18","passageId":"p-94b09e92752bfb1c2f3c20f0","quote":"Artikel 36 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut"}],"actor":{"text":"Employer introducing a schedule with work between 20:00 and 06:00 that is not a night-work regime under art. 38.","evidenceIds":["e1"]},"action":{"text":"Sets those hours and the schedule through the procedure of arts. 11 and 12 of the Work Rules Act of 8 April 1965.","evidenceIds":["e1"]},"exceptions":[{"text":"Without prejudice to that procedure, for logistics and support services linked to e-commerce in movable goods, such work between 20:00 and 06:00 may be introduced by a collective agreement, whose provisions enter the work rules on filing at the registry (third paragraph).","evidenceIds":["e4"]},{"text":"Scope exclusions: chapter III, sections 1, 2 and 4 to 7 (art. 36 is in section 4, night work) do not apply to staff of the State, provinces, municipalities, their public bodies and institutions of public utility (art. 3, § 1, 1°, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care), family undertakings where usually only relatives by blood or marriage or foster children work under the sole authority of the father, mother or guardian (art. 3, § 1, 3°), fishing-vessel crews (art. 3, § 1, 5°), homeworkers (art. 3bis), physicians, veterinarians, dentists, specialists in training and their student trainees (art. 3ter) and air-transport flying crew (art. 3quater); sections 2 and 4 to 7 also do not apply to managerial or confidential posts designated by the King, domestic workers and commercial representatives (art. 3, § 3). The King may declare the provisions applicable to homeworkers and flying crew (arts. 3bis and 3quater), and may extend or limit the exclusions of art. 3 (art. 4).","evidenceIds":["e6","e7","e8","e9","e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e21","e24"]}],"timing":[{"text":"Article as replaced by the Act of 18 May 2026, art. 14, in force 1 June 2026 (art. 27 of that Act and the Justel annotation).","evidenceIds":["e3","e22","e23"]},{"text":"Where the official, during conciliation, finds the regime lawful, the work rules enter into force on the eighth day after notification.","evidenceIds":["e2"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Current wording from the Act of 18 May 2026, art. 14 (in force 1 June 2026, art. 27 of that Act); the archived Act (labour-act-2026-05-18) contains no transitional rule for art. 36 in its section on night work. What counts as a night-work regime under art. 38, § 4 is set by royal decree (16 April 1998 per REG-f8914123), not read here.","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2026-06-01","evidenceIds":["e5"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 36. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44

- inputSha256: `e6cb7eba4e6c7eecdc1cf281f362a8e2c7c3d05404cb3a60919fd48e7baa0a18`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-nl/p-c3355ff245fb9072e9d36945 (context), fps-employment-posting-sheet-pc124-nl/p-5d9494253d6f689d89c7d723 (cited), fps-employment-posting-sheet-pc124-nl/p-36b75fa9459c564933688621 (context), pc124-cao-2014-06-12-worker-categories/p-962be97e12d8f45b9f0182ed (context), pc124-cao-2014-06-12-worker-categories/p-ca6dbb4d9fe132dc1a568a3e (cited), pc124-cao-2014-06-12-worker-categories/p-56e50e519d099be439f396ce (cited), pc124-cao-2014-06-12-worker-categories/p-3e7cdf1ddc1ea52ae0cf3913 (cited), pc124-cao-2014-06-12-worker-categories/p-f7c24ccf32523a0794b6c081 (context), fps-employment-posting-sheet-pc124-en/p-f7e1aa2f4aacb1961feeb337 (context), fps-employment-posting-sheet-pc124-en/p-0f121f79560c13055d43ef34 (cited), fps-employment-posting-sheet-pc124-en/p-5de34b6f9f8ab9ab550d87ac (context), pc124-cao-2014-06-12-worker-categories/p-4450e199c96195c8fbfb7918 (context), pc124-cao-2014-06-12-worker-categories/p-217e707b42c30b48cca0c5cc (cited), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), pc124-worker-categories-cao-binding-2015-04-10/p-940480ddfdeba0f123422c75 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-b99871078c21f47b7dc24b1d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-0fc211e347dba439be36ab2a (context), pc124-worker-categories-cao-binding-2015-04-10/p-3026227a0bdd2e02567efd58 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f0d4151a0fc2f7ae704f606d (context), pc124-worker-categories-cao-binding-2015-04-10/p-b256d3d1dc83811d2733949d (cited), pc124-worker-categories-cao-binding-2015-04-10/p-e66567acab60cdc8a8565a3b (context), pc124-worker-categories-cao-binding-2015-04-10/p-66cde40cb009c8bfec8c7e1c (context), pc124-worker-categories-cao-binding-2015-04-10/p-0f1e3e103e7956f293c9072e (cited), pc124-worker-categories-cao-binding-2015-04-10/p-6707a7a4d48794e1501d1322 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44","kind":"obligation","title":"PC 124 worker categories (agreement 123570, art. 11): in ready-mixed concrete work, the tasks and functions of manual workers preparing and/or transporting ready-mixed concrete and doing the related maintenance are paid at the level of the qualification listed against each of them (categories I to IV; maintenance entries 'at least' category III or IV), binding from 1 July 2014","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-5d9494253d6f689d89c7d723","quote":"stortklaar beton en met het onderhoud worden beloond aan het niveau dat tegenover hun kwalificatie"},{"id":"e2","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"de la qualification figurant en regard de chacune d'el-"},{"id":"e3","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie I: préposés au nettoyage des cours, lo-"},{"id":"e4","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"catégorie II: chargeurs, déchargeurs;"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie III: aide à la production, aide aux pom-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"- catégorie IV: chauffeur camions-mixer et préposé"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"gaan automatisch over naar categorie IV;"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"- catégorie IV: chauffeur de bulldozer, grutier, do-"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"b) ouvriers occupés à l'entretien:"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-56e50e519d099be439f396ce","quote":"- catégorie IV: mécanicien, mécanicien général;"},{"id":"e11","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-3e7cdf1ddc1ea52ae0cf3913","quote":"c) motoristes bateliers: catégories IV (cf. avenant"},{"id":"e12","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-0f121f79560c13055d43ef34","quote":"Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period."},{"id":"e13","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-217e707b42c30b48cca0c5cc","quote":"Artikel 15. Deze CAO treedt in werking op 1 juli 2014"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e16","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e17","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e18","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e19","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e20","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e21","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-ca6dbb4d9fe132dc1a568a3e","quote":"aan het niveau dat tegenover hun kwalificatie staat:"},{"id":"e22","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"minstens categorie III (te bepalen door de onderneming naar gelang"},{"id":"e23","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b99871078c21f47b7dc24b1d","quote":"minstens categorie IV (te bepalen door de onderneming naar gelang"},{"id":"e24","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-940480ddfdeba0f123422c75","quote":"Art. 11. Degré de qualification professionnelle pour les ouvriers Art. 11. Graad van beroepsbekwaamheid van de arbeiders die\nexerçant certaines tâches ou fonctions inhérentes au travail du béton zekere taken of functies eigen aan het werk van stortklaar beton\npréparé uitvoeren"},{"id":"e25","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-b256d3d1dc83811d2733949d","quote":"machinistes de locomotives; mécaniciens d’entretien; monteurs de nische werktuigen; machinisten van locomotieven; mecaniciens voor"},{"id":"e26","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-0f1e3e103e7956f293c9072e","quote":"- les mécaniciens d’atelier travaillant soit en atelier, soit au dépannage - de werkhuismecaniciens werkzaam in het werkhuis of die herstel-\nsur chantier; lingen uitvoeren op de bouwplaats;"}],"actor":{"text":"Employer of PC 124 manual workers who carry out tasks or functions inherent to ready-mixed concrete work: preparing and/or transporting ready-mixed concrete, or the maintenance that belongs to that work.","evidenceIds":["e1","e24"]},"action":{"text":"Pays the tasks and functions of those workers at the level of the qualification listed against each of them in art. 11 of agreement 123570 (as published in the Gazette annex of the binding royal decree).","evidenceIds":["e1","e21","e2","e24"]},"conditions":[{"text":"(a) Production and transport: category I cleaners of yards, premises, canteens, sanitary facilities, walkways or conveyor belts and garages; category II loaders and unloaders; category III production helper, pump helper, assistant laboratory technician and newcomers to the jobs of mixer-truck driver and pump operator; category IV mixer-truck driver and pump operator after one year of experience if the certificate was obtained (newcomers not enrolled in that training during their first year move to category IV automatically); category IV bulldozer driver, crane operator, batcher, dispatcher and qualified laboratory technician with a recognised certificate. Supervisory staff: see art. 13.","evidenceIds":["e3","e4","e5","e6","e7","e8"]},{"text":"(b) Maintenance belonging to ready-mixed concrete work: at least category III beginner mechanic and greaser; category IV mechanic and general mechanic; at least category IV bivalent mechanic, mechanic-electrician and diesel mechanic. For both 'at least' groups the exact category above the minimum is to be determined by the undertaking according to ability (the agreement: 'te bepalen door de onderneming naar gelang de bekwaamheid'). Supervisory staff: see art. 13.","evidenceIds":["e9","e10","e22","e23","e24"]},{"text":"(c) Skipper-motorists: category IV (see the amendment on dredging works).","evidenceIds":["e11"]}],"exceptions":[{"text":"Maintenance work in other PC 124 activities is not classified by art. 11 but by the general articles of the agreement: art. 8 lists maintenance mechanics among the category III workers, and art. 9 counts workshop mechanics, and under its conditions mechanics able to maintain and repair vehicles, as category IV.","evidenceIds":["e24","e25","e26"]}],"timing":[{"text":"Job classification agreement in effect from 1 July 2014 for an indefinite period.","evidenceIds":["e12","e13"]},{"text":"Binding force: agreement 123570/CO/124 was made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015), which reproduces the agreement as annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication: 123570 therefore binds generally from its start on 1 July 2014.","evidenceIds":["e14","e15","e16","e17","e18","e19","e20"]}],"limitations":["Split from lk-123d339b-82fa-437d-aedb-84ce656e4e37. The original record held the art. 11 task list, art. 11bis and art. 12 of the PC 124 worker-categories agreement as one bundle.","Primary source: the agreement of 12 June 2014 on worker categories (123570/CO/124, source pc124-cao-2014-06-12-worker-categories), made generally binding by the royal decree of 10 April 2015 (Gazette of 29 April 2015, source pc124-worker-categories-cao-binding-2015-04-10, which reproduces the agreement as annex), and, for art. 11bis, the amending agreement 172483/CO/124 and its binding decree of 14 October 2022 (Gazette of 22 December 2022). The FPS Employment posting sheets (guidance, not law) are secondary context only.","Under art. 32 of the Act of 5 December 1968 the effective dates of general binding force follow from applying the Act to the dates in the decrees; the decrees themselves do not state them. Amendments after 2022 were not searched for. Research proposition only: not legal advice, no executable rule; empty arrays do not establish the absence of further conditions or exceptions.","Where the Dutch and French texts of the category I cleaning list differ ('transportbanden' against 'passerelles') both are given. The English posting sheet says only that the tasks are paid 'at the rate that suits their qualification'; the French and Dutch sheets and the agreement refer to the level listed against each task. The classification decides the minimum wage; disputes about classification are not addressed. The archived amendments of 2019, 2020 and 2022 do not change the art. 11 task list.","The first paragraph of art. 11 names 'het onderhoud' / 'l'entretien' without repeating ready-mixed concrete; that the maintenance list belongs to ready-mixed concrete work follows from the heading of the article ('zekere taken of functies eigen aan het werk van stortklaar beton') and from the general classification of maintenance mechanics in arts. 8 and 9.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"SPLIT_FROM","target":"lk-123d339b-82fa-437d-aedb-84ce656e4e37","evidenceIds":["e1"],"note":"Atomic successor for the art. 11 task list (ready-mixed concrete and maintenance classification); the art. 11bis extension and the art. 12 competence rule became lk-e9100432-4505-45e0-8f68-dbe1270807b8 and lk-1ebedf97-2274-421c-8fa6-6f38d5cd7d1d."}]}
```

## lk-af825911-9d79-4342-8805-891ef5b0d19a

- inputSha256: `5b62b498529ccdaa592a122a6b69f8d7284749bdcbb9664d4fa457230b45cc11`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-8a5e742519652ba0b24b6d24 (context), labour-act-1971/p-8dd885806e7bf645e3bb084c (cited), labour-act-1971/p-0f2c99baac6e50da0355314b (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (context), labour-act-1971/p-9e1182be0002e35ce54b3fa4 (context), labour-act-1971/p-051d7c6f27c4f5134aa12dda (cited), labour-act-1971/p-d2468476d92d8240d8cc36be (context)

```json
{"schemaVersion":"1.2.0","id":"lk-af825911-9d79-4342-8805-891ef5b0d19a","kind":"threshold","title":"Labour Act art. 38ter: employees within its scope have at least 11 consecutive hours of rest in every 24 hours, and a 35-hour weekly break with Sunday or catch-up rest; derogations, scope exclusions (arts. 3 to 3quater) and a 12-hour rule for young workers (art. 34ter) apply","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"hebben in elk tijdvak van vierentwintig uur tussen de be"},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"recht op ten minste elf opeenvolgende uren rust."},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"voor werkzaamheden die gekenmerkt worden door opgesplitste werkperiodes;"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"in geval van continu-arbeid of van arbeid in opeenvolgende ploegen en uitsluitend in het geval van wisseling van ploegen; het is evenwel verboden om een werknemer in twee opeenvolgende ploegen tewerk te stellen;"},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"in de gevallen bedoeld bij een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"zodanig dat de werknemer geniet van een werkonderbreking van vijfendertig opeenvolgende uren."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"hetzij een werkonderbreking van zeventig opeenvolgende uren gedurende een periode van twee weken genieten."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"in de gevallen bedoeld bij artikel 26;"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"Deze periode van twee weken kan bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst worden verlengd, op voorwaarde dat de werkonderbreking in dezelfde verhouding wordt verlengd."},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;"},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de handelsvertegenwoordigers."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"zijn niet van toepassing op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding"},{"id":"e20","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e21","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"moet uit ten minste twaalf opeenvolgende uren rust bestaan."},{"id":"e22","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"<W 2006-07-20/39, art. 249, 026; Inwerkingtreding : 07-08-2006>"},{"id":"e23","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"<Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006>"},{"id":"e24","sourceId":"labour-act-1971","passageId":"p-8dd885806e7bf645e3bb084c","quote":"<W 1998-12-04/31, art. 8, 2°, 019; Inwerkingtreding : 27-12-1998>"},{"id":"e25","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"<W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>"},{"id":"e26","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002>"},{"id":"e27","sourceId":"labour-act-1971","passageId":"p-051d7c6f27c4f5134aa12dda","quote":"<Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998>"},{"id":"e28","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut"}],"actor":{"text":"Employees covered by chapter III, section 6 of the Labour Act (not the groups excluded by arts. 3, 3bis, 3ter and 3quater; see exceptions), and their employers.","evidenceIds":["e1","e2","e10","e14"]},"action":{"text":"In every 24-hour period employees are entitled to at least eleven consecutive hours of rest between ending and resuming work; this rest is added to Sunday rest or catch-up rest so that the worker has a break of 35 consecutive hours.","evidenceIds":["e1","e2","e6"]},"exceptions":[{"text":"Derogations from the 11-hour rest (§ 2), which also apply to the 35-hour break (§ 3, second paragraph): art. 26 cases; split work periods; continuous or shift work at shift changes only (never two consecutive shifts); cases in a generally binding collective agreement.","evidenceIds":["e3","e4","e5","e8"]},{"text":"Transport workers may instead have 70 consecutive hours in a period of two weeks; a collective agreement made generally binding by the King may extend that two-week period if the break is extended in the same proportion.","evidenceIds":["e7","e9"]},{"text":"Scope exclusions: chapter III, sections 1, 2 and 4 to 7 (which include art. 38ter) do not apply to staff of the State, provinces, municipalities, their public bodies and institutions of public utility (art. 3, § 1, 1°, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care), family undertakings where usually only relatives by blood or marriage or foster children work under the sole authority of the father, mother or guardian (art. 3, § 1, 3°), fishing-vessel crews (art. 3, § 1, 5°), homeworkers (art. 3bis), physicians, veterinarians, dentists, specialists in training and their student trainees (art. 3ter) and air-transport flying crew (art. 3quater); sections 2 and 4 to 7 also do not apply to managerial or confidential posts designated by the King, domestic workers and commercial representatives (art. 3, § 3). The King may extend the provisions to homeworkers and flying crew; see records lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba and lk-72064e21-63f7-4e94-a74c-ea15809960af.","evidenceIds":["e10","e11","e12","e13","e14","e15","e16","e17","e18","e19","e20","e28"]},{"text":"Young workers (section 3, art. 34ter): the time between ending and resuming work must be at least twelve consecutive hours of rest, so an 11-hour threshold must not be used for them; see record lk-d42723d8-a053-4efa-a1dd-b5f4099ef4ca. Who counts as a young worker is defined elsewhere in the Act and not restated here.","evidenceIds":["e21"]}],"quantities":[{"text":"11 consecutive hours per 24 h; 35 consecutive hours weekly; 70 hours per two weeks for transport (period extendable by generally binding collective agreement with a proportional break); young workers 12 consecutive hours (art. 34ter).","evidenceIds":["e2","e6","e7","e9","e21"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","Useful for warnings when consecutive shifts leave less than 11 hours; not a basis to block check-in.","No executable rule; empty collections do not imply absence. Not legal advice.","The art. 26 derogation is quoted in e8. The derogations of § 2 also apply to the 35-hour break (§ 3, second paragraph).","LR5 improvement 2026-12-11: narrowed the actor and title to employees within chapter III, section 6, and added as exceptions the scope exclusions of arts. 3 (§§ 1 and 3), 3bis, 3ter and 3quater (e10 to e20), the 12-hour rest for young workers under art. 34ter (e21) and the extension of the two-week transport period by generally binding collective agreement (e9). The words left out of § 1 by Justel ('De werknemers (...)') are not shown in the archive and were not checked. Negative scenario: a commercial representative or a homeworker is outside art. 38ter; a worker under the young-workers section needs 12 hours, not 11."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-08-07","evidenceIds":["e22","e23","e24","e25","e26","e27"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 3, Art. 3quater, Art. 38ter, Art. 3bis, Art. 3ter, Art. 34ter. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-ca3582d9-7def-4827-9915-ddbf7c47c311

- inputSha256: `337f2ca7d771ba82daf82722be09b500d0a0e4b202e528f34d9f9193e183ecee`
- dependencyDigests: `{}`
- passages: inasti-withholding-fr/p-40ecd8888463131791df2e9e (context), inasti-withholding-fr/p-69dc0b3e271b7290618c9d68 (cited), inasti-withholding-fr/p-76fa335e298d15b4d7d190f3 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-80441ba2c5f1825b1d9f9567 (context), embuild-antwerpen-rsvz-withholding-2026-10-30/p-5b021e0f261028693e46417c (cited), embuild-antwerpen-rsvz-withholding-2026-10-30/p-c3d029fc6cad0cc67570d7b6 (context), social-security-act-1969/p-2e81f493b150b2b7a3791242 (context), social-security-act-1969/p-07a31f6a647d23be01194a45 (cited), social-security-act-1969/p-d256381376ae461ceb970f84 (context), royal-decree-38-1967/p-a8382f1f93e77579d87b517e (context), royal-decree-38-1967/p-b318df032fa7a5a808cf9e5c (cited), royal-decree-38-1967/p-d12402609870d65fa559f543 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-ca3582d9-7def-4827-9915-ddbf7c47c311","kind":"financial","title":"Combined invoice withholding: RSZ/funds 35%, RSVZ 15%, together 50%; total across all regimes never exceeds 50% of the invoice excluding VAT","actor":{"text":"Principal or contractor applying invoice withholding as indicated by the official online service.","evidenceIds":["e1"]},"action":{"text":"Withhold 35% where only RSZ/OPOC/FSEG social debts exist, 15% where only self-employed social debts exist, and 50% where both apply (which implies no tax debts); the total of all withholdings never exceeds 50% of the invoice excluding VAT. The 35% part is limited, where applicable, to the amount of the contractor's debts at the moment of payment (see conditions).","evidenceIds":["e1","e2","e3","e4","e5","e6"]},"conditions":[{"text":"The 35% social-security withholding is limited, where applicable, to the amount of the contractor's or subcontractor's debts at the moment of payment (art. 30bis, § 4, third paragraph, Act of 27 June 1969). For an invoice of EUR 7,143 or more the payer asks the co-contractor for a certificate of the debt; if the co-contractor confirms that the debts exceed the withholding, or does not supply the certificate within one month of the request, 35% of the invoice amount is withheld.","evidenceIds":["e6","e7","e8"]},{"text":"The 15% self-employed withholding has no such limit in art. 15/1, § 6, of royal decree no. 38: the text requires 15% of the amount due excluding VAT and leaves to the King the repayment of any payment above the debts.","evidenceIds":["e9","e10"]}],"quantities":[{"text":"35% / 15% / 50%; overall maximum 50% of the invoice excluding VAT; the 35% part at most the contractor's debts at the moment of payment.","evidenceIds":["e1","e2","e4","e5","e6"]}],"limitations":["Research proposition only; empty arrays do not establish absence of conditions. No executable rule.","INASTI/RSVZ web page (French), administrative guidance, not law. It names the Programme Act of 22 December 2023 (arts. 65 to 78) and royal decree no. 38 of 27 July 1967 as sources; read art. 15/1 and art. 17bis of royal decree no. 38 and the implementing royal decree of 17 July 2024 before relying on any element.","Embuild Antwerpen news item of 30 October 2026: a trade federation's secondary commentary, not law and not an official administrative position.","Cross-check 2026-12-08: no 50% overall cap appears in royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) art. 15/1 (passages p-2568cc1f49a6be9966f4b97e to p-d1fd1bc5f33efbce48d7361d) or in royal-decree-2024-07-17. The cap is stated in RSZ guidance (rsz-withholding-overview p-bd351af719a370b01b85c3c9; rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b), which adds that the RSVZ status is sometimes (temporarily) 'neutralised' to stay within 50%; that neutralisation is the last indent of art. 15/1, § 1, 5° applied (see below). With the statutory rates of 35% (social-security-act-1969 art. 30bis, § 4, p-07a31f6a647d23be01194a45), 15% (recovery-code-art-55, p-0092b24d6492a5a0f04cfbbd) and 15% (art. 15/1, § 6), the possible combinations are 35, 15, 15, 50 (RSZ + tax), 50 (RSZ + RSVZ) and 30 (tax + RSVZ); the only combination above 50% (all three, 65%) is the one that indent removes (debtor with both a 30bis/30ter and an art. 55 Recovery Code debt, p-598ed73ca5f65638c93131da). The 50% maximum therefore follows from the archived texts, although no text states it as a cap. The online service, not Flie, indicates the percentage.","Contradiction: royal-decree-2024-07-17 art. 53bis/2 (passage p-b9d6773462014da9695788aa) says the withheld amount is paid exclusively by transfer to the RSVZ's bank account, whereas RSZ guidance (rsz-withholding-faq-other p-978d12cecfdd5777c072eb8b) says the social part, including the RSVZ part, must be paid to the RSZ account 'Retenue Sociale Inhoudingen' and cannot be paid directly to the RSVZ. No archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-08: check-inhoudingsplicht-service (p-da377294603a9bb0e83d0da3), the FOD Financiën and RSZ check-service page (not law, undated), names only FOD Financiën and/or RSZ as recipients of withheld amounts and refers to RSZ and RSVZ websites for social debts (p-cdd7d06a747d6d00ebdd8a10); this fits the RSZ guidance that the RSVZ part is paid through RSZ, but does not settle the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account).","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-234261845802ecc2b5a7d0f5) also says total withholding across all regimes can never exceed 50% of the invoice excluding VAT and that the online check computes the applicable percentage. Its table of combined percentages is an image that is not in the archived text, so the archived copy gives no RSZ, RSVZ-combined or tax percentages. This is a second, weaker source for the guidance cap and gives it no legal basis. securex-withholding-construction-cleaning-faq covers only the RSVZ 15% (p-266c7570c01f528f4a137106) and does not mention the 50% cap or the payment account.","Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text; p-a1c29d4f3fec3af9eb3cc400, p-234261845802ecc2b5a7d0f5) says the 15% is 'doorgestort aan het RSVZ', that the online check gives the account number and payment reference for a red status, and advises paying the withholding first and the balance afterwards; securex-withholding-construction-cleaning-faq (p-a1d5522ba97ace5ef7908e48) says only that the amount is paid 'rechtstreeks aan de administratie'. Neither names the account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (RSVZ account) and the RSZ guidance (RSZ account), and as private commentary they weigh less than the RSZ guidance. DLPA's 'withholding first, balance afterwards' is advice; art. 53bis/2 (p-b9d6773462014da9695788aa) requires payment at the same time as the payment to the (sub)contractor.","Cross-check 2026-12-08: liantis-rsvz-withholding (guidance, not law; p-f5c7e25726db037a69f898c1) says the principal withholds 15% of the invoice amount excluding VAT and pays it over to RSVZ, which passes it on to the (sub)contractor's social insurance fund, and that the application shows 15% (RSVZ debts only), 35% (RSZ debts) or 50% (both) in its 'Sociale zekerheid' section and computes the amount. oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-d082c6a7417e8b179ec0c412) says the base is 15% excluding VAT whether VAT is charged or reverse-charged (example: EUR 8,000 invoice, EUR 1,200 withheld, EUR 6,800 paid), paid at the same time as the invoice with the structured communication the online service generates, unique per withholding; INASTI then allocates the amounts among the funds and refunds any excess under chapter IIbis of the general regulation (royal-decree-2024-07-17). Neither names the bank account, so neither settles the conflict between royal-decree-2024-07-17 art. 53bis/2 (payment to the RSVZ account, p-b9d6773462014da9695788aa) and the RSZ guidance (payment through the RSZ account).","Cross-check 2026-12-08: oeccbb-inasti-withholding-2026-10-26 (guidance, not law; p-98a1ed4953bf72b9bf94de55), citing INASTI, gives a 50% overall cap on all withholdings excluding VAT; the online scenarios 35% (RSZ or fund debts), 15% (self-employed debts) and 50% (both, which implies no tax debts); and the coordination rule that an enterprise already designated for both RSZ (or the funds) and FOD Financiën is not designated for the self-employed status, which can be activated if it stops being red for one of them. OECCBB deduces that tax plus RSVZ debts give 15% + 15% = 30%, a scenario INASTI does not show, subject to the cap and to the percentage the service displays (example: EUR 20,000 invoice, EUR 7,000 RSZ plus EUR 3,000 RSVZ withheld). liantis-rsvz-withholding (p-f5c7e25726db037a69f898c1) gives the same 15/35/50% scenarios. The coordination rule matches royal-decree-38-1967 art. 15/1, § 1, 5°, last indent (p-598ed73ca5f65638c93131da); no archived text states the 50% cap as such, but it follows from the statutory rates (35% under social-security-act-1969 art. 30bis, § 4, p-07a31f6a647d23be01194a45; 15% under recovery-code-art-55, p-0092b24d6492a5a0f04cfbbd; 15% under art. 15/1, § 6) once that indent removes the only combination above 50%; the 30% tax-plus-RSVZ combination is OECCBB's deduction, consistent with the same rates but not shown by INASTI.","Basis of the 50% maximum: with rates of 35% (art. 30bis, § 4, social-security-act-1969 `p-07a31f6a647d23be01194a45`), 15% (Recovery Code art. 55, recovery-code-art-55 `p-0092b24d6492a5a0f04cfbbd`) and 15% (art. 15/1, § 6, royal-decree-38-1967 `p-b318df032fa7a5a808cf9e5c`), the last indent of art. 15/1, § 1, 5° (`p-598ed73ca5f65638c93131da`) removes the only combination above 50%, so the 50% maximum follows from the archived texts although no text states it as a cap; RSZ's 'neutralisation' ('Deze beperking vereist in sommige gevallen de (tijdelijke) neutralisatie van het statuut ten aanzien van het RSVZ (15%)', rsz-withholding-faq-other `p-978d12cecfdd5777c072eb8b`) is that indent applied.","Cross-check 2026-12-09 (RSZ notice, web page and OpenAPI file; guidance and a technical contract, not law; rsz-withholding-contractors-clients-notice p-45b42e3806f7a33108c54560, p-3b47ea8befe15ace3cfdb5c0; rsz-withholding-billretainment-webservice-page p-e98e921627d5e7089f18a3f5; rsz-withholding-billretainment-rest-openapi-v2, no indexed passage, member 'billretainmentV2.1 extern.yaml'): RSZ counts RSVZ debts among the 'sociale schulden', returns one social percentage (0, 15, 35 or 50) and one structured communication, and has the whole social withholding paid to the RSZ account 'Retenue Sociale Inhoudingen' (BE76 6790 0001 9295). These are three further RSZ sources on the guidance side of the conflict with royal-decree-2024-07-17 art. 53bis/2 (payment exclusively to the RSVZ account). Guidance against law: the conflict remains unsettled, and no archived amendment of art. 53bis/2 was found.","Cross-check 2026-12-09 (RSZ notice and OpenAPI file, not law; rsz-withholding-contractors-clients-notice p-842ff44eb86faa0df38fb5f9; rsz-withholding-billretainment-rest-openapi-v2, no indexed passage): the notice's table gives 15% (tax), 35% (RSZ and/or fund) and 15% (RSVZ) and says the withholding 'is beperkt tot maximaal 50% voor beide luiken'. The API returns a tax percentage of 0 or 15 and a single social percentage of 0, 15, 35 or 50, so 15 is the RSVZ-only case and 50 is RSZ plus RSVZ. The schema has no rule linking the two fields (50 + 15 = 65 is not excluded by the contract), so the cap rests on RSZ's status decisions and on art. 15/1, § 1, 5°, last indent, not on the API; this confirms the guidance and adds no legal basis.","Cross-check 2026-12-10 (Council of State advice 74.803 of 10 November 2023 on the preliminary draft, not law; council-of-state-advice-74803-programme-act-2023 passage p-ecee34de15814329a7994ff8): the Council describes the draft art. 15/1 as requiring the principal to withhold fifteen per cent 'en te storten aan het Rijksinstituut' (the RSVZ), and notes that, unlike arts. 30bis and 30ter of the Act of 27 June 1969, the withholding is 'niet beperkt tot het bedrag van de schulden' of the contractor. This only restates the draft wording that was enacted as art. 15/1, § 6 (payment to the RSVZ under rules set by the King); the advice predates the royal decree of 17 July 2024 and the RSZ guidance, says nothing about the bank account and takes no side in the account conflict, which stays unsettled.","Cross-check 2026-12-10 (RSZ test scenarios, technical guidance, not law; rsz-withholding-billretainment-test-scenarios-v2-1, version 2.1 of 13 March 2026, passages p-6fed2588a6f6b5177ef4b467 and p-d8a6a5ee0f7fb3907eebd075): RSZ's own simulation data apply the 50% cap by lowering the social part. Where RSZ, RSVZ and tax obligations all apply (scenario 1) the service returns a tax percentage of 15 and a social percentage of 35. Where RSZ and RSVZ apply without a tax obligation (scenario 2) it returns 0 and 50. Where only RSVZ and tax apply (scenario 10) it returns 15 and 15. This narrows the observation that the API schema alone would allow 50 + 15; it remains guidance, and the cap's legal basis is as stated above."],"jurisdiction":"BE","regulatoryIds":["REG-d2071c64-671b-403c-ba2f-cf46b0781181"],"evidence":[{"id":"e1","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Il existe uniquement une obligation de retenue pour des dettes sociales auprès de l’ONSS et/ou l’Office Patronal d’Organisation et de Contrôle des régimes de sécurité d’existence (OPOC) et/ou le Fonds de Sécurité d’Existence du Gardiennage (FSEG)."},{"id":"e2","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Il existe uniquement une obligation de retenue pour des dettes sociales dans le cadre du statut social des travailleurs indépendants."},{"id":"e3","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Ce scénario implique qu’il n’y a pas de dettes fiscales."},{"id":"e4","sourceId":"inasti-withholding-fr","passageId":"p-69dc0b3e271b7290618c9d68","quote":"Le montant total des retenues sur la facture (tous régimes confondus) ne peut dès lors jamais excéder 50 % du montant total de la facture (hors TVA)."},{"id":"e5","sourceId":"embuild-antwerpen-rsvz-withholding-2026-10-30","passageId":"p-5b021e0f261028693e46417c","quote":"De gezamenlijke inhoudingen voor RSVZ-, RSZ- en fiscale schulden bedragen maximaal 50% van het bedrag exclusief btw."},{"id":"e6","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling."},{"id":"e7","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft"},{"id":"e8","sourceId":"social-security-act-1969","passageId":"p-07a31f6a647d23be01194a45","quote":"Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst."},{"id":"e9","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"is verplicht bij die betaling 15\npct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden\nen te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen"},{"id":"e10","sourceId":"royal-decree-38-1967","passageId":"p-b318df032fa7a5a808cf9e5c","quote":"alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het\nbedrag van de sociale schulden overschrijden."}]}
```

## lk-cac3c222-329a-44f3-9796-ba332ae18595

- inputSha256: `1ef8e0bb17754118df5f6146cd5aa3650a02c97f609eabc1c21961e69635abbc`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-e680b244339027f674172ea0 (context), labour-act-1971/p-121770d601780853e9c32a7a (cited), labour-act-1971/p-b1b2620b0375fa0dd3c87764 (context), labour-act-1971/p-02f08231cffd1fe35e64f302 (context), labour-act-1971/p-0eee8e198ce7f5e34d6a54a9 (cited), labour-act-1971/p-1457fc4996abf1e76d9c1b92 (context), fod-waso-working-time-and-reduction/p-88a64ad87b5aa5b35c3e0337 (context), fod-waso-working-time-and-reduction/p-de9e5a1463245a42a8635da7 (cited), fod-waso-working-time-and-reduction/p-03ae110d663997c6f25dc841 (context), fod-waso-working-time-and-reduction/p-7633838c7183bddd99cde9c5 (context), fod-waso-working-time-and-reduction/p-ffc76f633abdf02364d7023e (cited), fod-waso-working-time-and-reduction/p-45faf50505d414e8c0bd5190 (cited), fod-waso-working-time-and-reduction/p-e0d25d476532a1335b17f056 (context), fod-waso-working-time-and-reduction/p-42a58ec7bd8e655b993ef0c0 (context), fod-waso-working-time-and-reduction/p-5096c8720dbebb96c8c05841 (cited), fod-waso-working-time-and-reduction/p-2d59a4bc3b89a2ae4a972a13 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cac3c222-329a-44f3-9796-ba332ae18595","kind":"threshold","title":"Labour Act art. 26bis § 1: exceedances under arts. 22, 1°-2°, 23, 24, 25 and 26, § 1, 3° and § 2 allowed only if the average over a quarter (extendable to one year) does not exceed an average of 40 hours a week (art. 28, § 4 also takes the working time of the collective agreement applicable in the company into account)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"zijn enkel toegelaten op voorwaarde dat gedurende een periode van een trimester, gemiddeld niet langer dan 40 uren per week wordt gewerkt."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De referteperiode van een trimester kan worden verlengd tot ten hoogste een jaar :"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"of bij ontstentenis, door het arbeidsreglement"},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Ze kan echter enkel worden verlengd door de Koning of door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst indien ze toepasselijk is op nachtarbeiders."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Om dit gemiddelde te berekenen, wordt geen rekening gehouden met de overschrijdingen van de in de artikelen 19 en 20 vastgestelde grenzen die voortvloeien uit de toepassing [2 van de artikelen 25bis en]2 26"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"gelden als arbeidsduur voor de berekening van de gemiddelde arbeidsduur, bedoeld in het eerste lid."},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"Onder trimester in de zin van dit artikel wordt verstaan de periode gedekt door de uitbetalingen waarvan de sluitingsdag in eenzelfde kalenderkwartaal is gelegen."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-121770d601780853e9c32a7a","quote":"De rustdagen bepaald bij de wet van 4 januari 1974 betreffende de feestdagen, alsmede door of krachtens een collectieve arbeidsovereenkomst, de periodes van schorsing van de uitvoering van de arbeidsovereenkomst bepaald in de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-0eee8e198ce7f5e34d6a54a9","quote":"die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard."},{"id":"e11","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-de9e5a1463245a42a8635da7","quote":"De grenzen van de arbeidsduur, vastgelegd bij sectorale collectieve arbeidsovereenkomst (al dan niet bij koninklijk besluit algemeen verbindend verklaard) of bij collectieve arbeidsovereenkomst in de onderneming, komen in de plaats van de wettelijke grenzen (Arbeidswet van 16 maart 1971, art. 28)."},{"id":"e12","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-ffc76f633abdf02364d7023e","quote":"Wekelijkse arbeidsduur\nbepaald in de wet of de CAO\n=\nMaximum aantal arbeidsuren"},{"id":"e13","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-45faf50505d414e8c0bd5190","quote":"De wekelijkse arbeidsduur is de effectieve wekelijkse arbeidsduur en niet deze die gemiddeld wordt toegepast (in een onderneming, waar de wekelijkse arbeidsduur op jaarbasis werd verminderd tot 38 uren door het toekennen van 12 bijkomende rustdagen blijft de effectieve wekelijkse arbeidsduur vastgesteld op 40 uren)."},{"id":"e14","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-ffc76f633abdf02364d7023e","quote":"de rust geregeld bij een collectieve arbeidsovereenkomst (onder meer deze toegekend in het kader van de vermindering van de arbeidstijd);"},{"id":"e15","sourceId":"fod-waso-working-time-and-reduction","passageId":"p-5096c8720dbebb96c8c05841","quote":"Sinds 1 januari 2003 is de maximale wekelijkse arbeidsduur verminderd tot 38 uur ingevolge de wet van 10 augustus 2001 betreffende de verzoening van werkgelegenheid en kwaliteit van het leven."}],"actor":{"text":"Employer whose employees exceed the working-time limits under arts. 22, 1° and 2°, 23, 24, 25 or 26, § 1, 3° and § 2 (art. 22, 3° falls under § 2 of this article; art. 26, § 1, 1° and 2° are not listed).","evidenceIds":["e1"]},"action":{"text":"Such exceedances are only allowed if, over a reference period of a quarter, the average working time does not exceed 40 hours a week.","evidenceIds":["e1"]},"conditions":[{"text":"Rest days fixed by the Public Holidays Act of 4 January 1974 and rest days fixed by or under a collective agreement, suspension periods of the employment contract under the Act of 3 July 1978 and rest days granted under art. 29, § 4 count as working time for the average.","evidenceIds":["e6","e8"]}],"exceptions":[{"text":"For the application of arts. 26bis and 29, account is taken of the working time fixed by the collective agreement applicable in the company, even if not made generally binding by royal decree (art. 28, § 4).","evidenceIds":["e9","e10"]},{"text":"According to the FPS Employment (guidance, not law), a limit set by a sector or company collective agreement takes the place of the statutory limit, and the hours allowed over the reference period are the number of weeks multiplied by the weekly working time fixed by the law or the agreement; the average to respect is then the lower weekly working time of the agreement instead of 40 hours. Where the reduction to an average of 38 hours was made by granting extra rest days, the FPS keeps the weekly working time at 40 hours, and the rest days granted under a collective agreement count as working time.","evidenceIds":["e11","e12","e13","e14"]},{"text":"The reference period may be extended to at most one year by royal decree, collective agreement or, failing that, the work rules; for night workers only by royal decree or a generally binding agreement. Voluntary overtime (art. 25bis) and art. 26, § 1, 1° and 2° are left out of the average.","evidenceIds":["e2","e3","e4","e5"]}],"timing":[{"text":"A quarter is the period covered by pay runs whose closing day falls in the same calendar quarter.","evidenceIds":["e7"]},{"text":"According to the FPS Employment (guidance, not law), the Act of 10 August 2001 reduced the maximum weekly working time to 38 hours from 1 January 2003, either as an average over a reference period with compensatory rest days or as an effective weekly duration.","evidenceIds":["e15"]}],"quantities":[{"text":"Average not exceeding 40 hours per week (subject to art. 28, § 4: the working time of the collective agreement applicable in the company is taken into account; per the FPS Employment a lower limit of that agreement replaces the 40 hours).","evidenceIds":["e1","e9","e11"]}],"limitations":["Research package rq-d10b393bac42c9a3d738159922fdc88e. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","The archived HTML contains legacy-encoded characters rendered as U+FFFD (for §, °, é and similar); quotes were chosen or cut so that they are exact extracted text.","The second paragraph of § 1 (not quoted) applies the same condition to exceedances committed in breach of the Act or other legal provisions; where art. 20bis is applied, the reference period for arts. 25 and 26 is the one set by the agreement or work rules (not quoted). Arts. 22 to 26 (the grounds for overtime) are not in this package; the internal limit and catch-up rest are separate propositions. The PC 124 recovery year (1 April to 31 March) recorded in REG-f8914123 rests on a sector agreement.","For PC 124 construction workers, sector collective agreements and royal decree no. 213 (construction) may set specific working-time, overtime and catch-up-rest rules; those texts are not cited here and must be checked separately. No executable rule; empty collections do not imply absence.","The same article qualifies this condition in passages not quoted here: § 1bis caps the running total of hours worked above the permitted average at 143 hours at any moment of the reference period (raisable by a generally binding agreement); § 2bis lets the worker ask that 91 hours a calendar year worked under art. 25 or art. 26, § 1, 3° are left out of the average and of the § 1bis limit (raisable to 130 or 143 hours by royal procedure); § 3 allows the average to be exceeded by 65 hours under arts. 25 and 26, § 2 if catch-up rest is given within three months. Read them before using the 40-hour average.","Art. 28, § 4: the Act says only that account is taken ('wordt rekening gehouden met') of the working time of the collective agreement for arts. 26bis and 29, and does not state in so many words that it replaces the 40-hour figure of art. 26bis, § 1; art. 29, § 2 separately names the lower limits fixed under art. 28 for overtime pay. That the lower limit of the agreement takes the place of the statutory limit is the reading of the FPS Employment (fod-waso-working-time-and-reduction, INSTRUCTION, not law); no case law was read. Do not use 40 hours as the limit for a company whose applicable collective agreement sets a lower working time without checking art. 28, § 4 with the company's advisor. The Act of 10 August 2001 (38-hour week) is not itself archived; its content is known here only from that FPS page, and how it relates to the 40 hours in the text of art. 26bis was not verified from the Act.","Art. 26bis, § 3 (65 hours above the average with catch-up rest within three months) applies only as far as art. 20bis is not used at the same time, and the King may set a higher number of hours or a longer period; read § 3 before relying on it."]}
```

## lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c

- inputSha256: `ee33fb42c6eac43ed1cd411ba9cbc44020aa64808551ac3a862c9a122927a328`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-8dd885806e7bf645e3bb084c (context), labour-act-1971/p-0f2c99baac6e50da0355314b (cited), labour-act-1971/p-f5afdba6443e432595376d7d (context), labour-act-1971/p-65c485e814289e2bfdea58c7 (context), labour-act-1971/p-09db5cdadd125c259465466a (cited), labour-act-1971/p-dd3a64de64dbd7a7f1c84725 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (cited), labour-act-1971/p-dc7862084523992b76d447dc (context)

```json
{"schemaVersion":"1.2.0","id":"lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c","kind":"obligation","title":"Labour Act art. 38quater: no more than six hours of work without a break; at least a 15-minute break by the sixth hour unless an agreement or royal decree sets the break","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"De werknemers mogen niet zonder onderbreking werken gedurende meer dan zes uren."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"Wanneer de arbeidstijd zes uren overschrijdt, wordt aan de werknemer een pauze toegekend. De duur en de nadere regelen voor toekenning van deze pauze worden vastgesteld bij collectieve arbeidsovereenkomst"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"wordt aan de werknemer minstens een kwartier pauze toegekend ten laatste op het ogenblik waarop de duur der prestaties 6 uren bereikt."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"Er kan worden afgeweken van de verplichtingen opgelegd door de bepalingen van dit artikel in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"De bepalingen van dit artikel doen geen afbreuk aan de toepassing van artikel 34."},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-0f2c99baac6e50da0355314b","quote":"<Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998>"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-09db5cdadd125c259465466a","quote":"Afdeling 7. - (Pauzes)."},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de personen tewerkgesteld door het Rijk, de provinciën, de gemeenten, de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut, behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders."},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 3. De bepalingen van hoofdstuk III, (afdelingen 2 en 4 tot 7), zijn bovendien niet van toepassing op:"},{"id":"e16","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"1° de door de Koning aangewezen werknemers die een leidende functie uitoefenen of een vertrouwenspost bekleden;\n2° de werknemers verbonden door een arbeidsovereenkomst voor dienstboden;\n3° de handelsvertegenwoordigers."},{"id":"e17","sourceId":"labour-act-1971","passageId":"p-0a57ed0212a3f3bb5ba3e222","quote":"geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen."},{"id":"e18","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders."},{"id":"e19","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."}],"actor":{"text":"Employer of employees whose working time exceeds six hours, within the scope of chapter III, section 7 of the Labour Act (see exceptions).","evidenceIds":["e1","e2","e7"]},"action":{"text":"Grants a break; employees may not work without interruption for more than six hours. Duration and arrangements are set by collective agreement (or royal decree for employers outside its scope); failing that, at least a quarter of an hour at the latest when six hours are reached.","evidenceIds":["e1","e2","e3"]},"exceptions":[{"text":"Derogation allowed for work dealing with an actual or imminent accident; young-worker rules of art. 34 remain applicable.","evidenceIds":["e4","e5"]},{"text":"Chapter III, sections 1, 2 and 4 to 7 (art. 38quater is section 7) do not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e7","e8","e9","e10","e11","e12","e13","e14"]},{"text":"Sections 2 and 4 to 7 of chapter III also do not apply to employees designated by the King who hold a managerial post or a position of trust, domestic workers and commercial representatives (art. 3, § 3).","evidenceIds":["e7","e15","e16"]},{"text":"The King may make the provisions named in art. 3 apply wholly or partly to the groups art. 3 excludes, or not apply to workers they cover (art. 4), and may make the excluded provisions apply wholly or partly to homeworkers (art. 3bis) and flying crew in air transport (art. 3quater).","evidenceIds":["e17","e18","e19"]}],"quantities":[{"text":"6 hours; minimum 15 minutes.","evidenceIds":["e1","e3"]}],"limitations":["Research package rq-6c131cd231e8e49d1aa64435be367f3c. Reading of the archived Justel consolidated Labour Act of 16 March 1971 (text updated to 1 June 2026); generally binding federal legislation. Effective period and current wording of this provision are not independently verified; check Justel and later amendments before relying on it.","Quotes are exact extracted text of the archived HTML; some were cut.","The PC 124 agreement on breaks, if any, was not checked.","The royal decrees that designate managerial posts and positions of trust, or that extend or limit the exclusions, were not read for this record.","No executable rule; empty collections do not imply absence. Not legal advice."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"1998-12-27","evidenceIds":["e6"],"note":"Start of the wording quoted in this record: the latest start date that the Justel consolidation shows for the quoted parts of Art. 38quater. An earlier wording may have applied before this date."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived consolidation; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-cda80e0d-c449-44a2-8530-05d4cb8c3912

- inputSha256: `e15dac64ccfc15e4cd22c9fdac8f2e0a4171a6bacff30aab88ee9f9e6b285b90`
- dependencyDigests: `{}`
- passages: fps-employment-posting-sheet-pc124-en/p-14733e0436cc99b12374fb3f (context), fps-employment-posting-sheet-pc124-en/p-95ab9ea4877946adec962547 (cited), fps-employment-posting-sheet-pc124-en/p-2cb38b130da36579074e2a84 (cited), fps-employment-posting-sheet-pc124-en/p-ef5f9b810ff069bcd23d08fe (context), pc124-cao-2014-06-12-working-time-organisation/p-bd70deb8bff18c17a1f207f3 (context), pc124-cao-2014-06-12-working-time-organisation/p-39e6e5878da28573cb26b6a5 (cited), pc124-cao-2014-06-12-working-time-organisation/p-c8b8171120786a44943da725 (cited), pc124-cao-2014-06-12-working-time-organisation/p-d2ca8b9298e38a1feaddaa38 (context), fps-employment-posting-sheet-pc124-en/p-03cd08522decc540d9ea85e1 (context), fps-employment-posting-sheet-pc124-en/p-d3ba914e4f618206b34dc402 (cited), fps-employment-posting-sheet-pc124-en/p-823cd0bd77979744e874afd0 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-cf7e33d11324c9a35fd44088 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-5149cec3fcd17412981dd2ce (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-3550dab3ca1ccd0acbd60be7 (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-f193eaf0f2bf28465df842aa (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-bd0ab8e30e9b7d33f0c5658b (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-246895c1c5b22ba6f459fa4a (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-ea50d0d064d82f29c550044f (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-78c6857f57648896d8929002 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-7608da496ba98b97c7b804da (cited), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-901c244c7e09e0ba09998904 (context), pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10/p-591fc85f3c2105a6185b3e34 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-cda80e0d-c449-44a2-8530-05d4cb8c3912","kind":"deadline","title":"PC 124 accession approval timing: select committee decides unanimously within six weeks of receiving a complete file, extendable by two weeks on a reasoned request","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-95ab9ea4877946adec962547","quote":"Art. 10. § 1. The select committee (Article 44 of the joint labour agreement of December 22, 2005)"},{"id":"e2","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-95ab9ea4877946adec962547","quote":"These decisions are taken by consensus of the members present, within a period of six weeks from"},{"id":"e3","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-95ab9ea4877946adec962547","quote":"Upon a reasoned request from a member of the committee, the period of six weeks referred to in the"},{"id":"e4","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-2cb38b130da36579074e2a84","quote":"§ 2. The file shall be complete when it contains all the documents and elements defined in this"},{"id":"e5","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"Le Comité restreint (article 44 de"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des"},{"id":"e7","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"membres présents, dans un délai de six semaines"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-39e6e5878da28573cb26b6a5","quote":"van zes weken met twee weken worden verlengd."},{"id":"e9","sourceId":"pc124-cao-2014-06-12-working-time-organisation","passageId":"p-c8b8171120786a44943da725","quote":"§ 2. Le dossier est complet lorsqu'il comporte tous"},{"id":"e10","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-d3ba914e4f618206b34dc402","quote":"CLA of 12 June 2014 (123 050) (R.D. 10/04/2015 – B.O.G.06/05/2015)"},{"id":"e11","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-5149cec3fcd17412981dd2ce","quote":"Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014"},{"id":"e12","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"Gegeven te Brussel, 10 april 2015."},{"id":"e13","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-3550dab3ca1ccd0acbd60be7","quote":"(Overeenkomst geregistreerd op 19 augustus 2014 onder het nummer 123050/CO/124)"},{"id":"e14","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-246895c1c5b22ba6f459fa4a","quote":"Deze beslissing wordt genomen bij eenparigheid van de aanwezige leden, binnen een termijn van zes weken vanaf de datum waarop de voorzitter van het paritair comité het volledige dossier heeft ontvangen, zoals omschreven in paragraaf 2."},{"id":"e15","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-7608da496ba98b97c7b804da","quote":"Ze treedt in werking op 1 januari 2014."},{"id":"e16","sourceId":"pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10","passageId":"p-591fc85f3c2105a6185b3e34","quote":"Inhoudstafel van 6 mei 2015"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"The select committee of Joint Committee 124 (art. 44 of the CLA of 22 December 2005).","evidenceIds":["e1","e5","e10"]},"action":{"text":"Delivers reasoned decisions on acts of accession and joint accession agreements by unanimity of the members present ('bij eenparigheid', 'à l'unanimité'; the English sheet says 'by consensus') within six weeks after the chairman receives the complete file.","evidenceIds":["e1","e2","e6","e7","e14"]},"conditions":[{"text":"A file is complete when it contains all documents and elements defined in the CLA.","evidenceIds":["e4","e9"]}],"timing":[{"text":"Six weeks, extendable by two weeks on a reasoned request of a committee member; the chairman informs the employer of the extension.","evidenceIds":["e2","e3","e7","e8"]},{"text":"Binding force: the agreement (123050/CO/124) is in force from 1 January 2014 and was made generally binding by the royal decree of 10 April 2015 (Gazette of 6 May 2015), whose annex reproduces art. 10. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication, so the agreement is generally binding from 6 May 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17","e18"]}],"limitations":["Research package rq-5b9b1c7013e48234863d6b173d10278e (batch P1-034).","LR5 improvement 2026-12-11: (1) the FPS sheet itself lists 'CLA of 12 June 2014 (123 050) (R.D. 10/04/2015 – B.O.G.06/05/2015)' (e10), naming a royal decree of 10 April 2015 (Belgian Official Gazette 6 May 2015) as the decree making the agreement generally binding; that decree is archived (pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10) and its annex reproduces art. 10; it binds generally from 6 May 2014 (see timing). (2) Overlap: the same art. 10 rule (unanimity of the members present, six weeks from the complete file, two-week extension) is stated from the deposited CAO text in lk-caec6365-8166-4c80-b551-83772d65952b, which also covers the 8-day notice, deemed approval and refusal; this record cites the FPS guidance sheet, the deposited text and the binding decree and adds the art. 10 § 2 completeness condition. The two are recorded as overlapping, not merged: their sources and scope differ.","Source: FPS Employment (FOD WASO) posting information sheet for joint committee 124, English version (latest modification 13/10/2026). Official guidance (INSTRUCTION), not law: it summarises collective labour agreements (CLAs) and royal decrees of joint committee 124. Check the underlying CLA text, the royal decree declaring it generally binding, its Gazette publication and later amendments before relying on this reading.","CLA of 12 June 2014 (123050) on modernisation of labour law and working-time organisation in PC 124, implementing Labour Act article 26bis and the royal decree of 11 September 2013, as summarised on the sheet.","The limited scope of the committee's review, notification within 8 days and tacit approval are covered by lk-f6ddf51a-e53a-4013-a041-9ae7c9b16dbf (batch P1-035, FR); EN p-ef5f9b810ff069bcd23d08fe and p-dc32bbda37c9cf0c4a27e6b9 are reported as duplicates.","Current applicability and effective period are unverified unless stated otherwise above. No executable rule; empty collections do not imply absence of conditions or exceptions.","Language versions: the French version of art. 10, § 1 (FR p-5836eaf6481baff6e70be4fd) says the decision is taken 'à l'unanimité des membres présents' (unanimously), where the English says 'by consensus of the members present'; the six weeks, the two-week extension and § 2 read the same.","Text update 2026-12-08: checked against the deposited text of agreement 123050/CO/124 (pc124-cao-2014-06-12-working-time-organisation), art. 10. The Dutch ('bij eenparigheid van de aanwezige leden') and the French ('à l'unanimité des membres présents') both require unanimity, as the French sheet says; the English sheet's 'by consensus' is a loose translation. Claim and title now say unanimity; six weeks, the two-week extension and § 2 are confirmed. Still open: later amendments of art. 10 were not fully checked (the article headings of the archived amending agreement of 26 June 2023, pc124-cao-2023-06-26-working-time-organisation, show a replaced art. 53bis and new arts. 8bis, not art. 10; other amendments were not searched for); art. 44 of the agreement of 22 December 2005, which sets up the select committee, was not read for this check."]}
```

## lk-d22cf733-6e6a-4910-9623-c402562fd82d

- inputSha256: `652d2ab4dde0738091ffffc02458f597cd8dc864ebf37be742e63377c0a40423`
- dependencyDigests: `{}`
- passages: pc124-cao-2011-10-13-conditions/p-ac0faafb8a5de6bd4f7f48a5 (context), pc124-cao-2011-10-13-conditions/p-7668530130a39db10013edce (cited), pc124-cao-2011-10-13-conditions/p-eff2cf0878af2d4201320838 (cited), pc124-cao-2011-10-13-conditions/p-8067b2b2f3dadbe5e6c624b2 (context), pc124-cao-2014-06-12-worker-categories/p-cdf6e9aff1e7d964f9ae0119 (context), pc124-cao-2014-06-12-worker-categories/p-97667117f5b89efadaa3cc46 (cited), pc124-cao-2014-06-12-worker-categories/p-962be97e12d8f45b9f0182ed (context), pc124-worker-categories-cao-binding-2015-04-10/p-56365ba80b77603adfd856eb (context), pc124-worker-categories-cao-binding-2015-04-10/p-643781e84eff6d4a22698310 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-11b8609f9cb61900f1cfb7d0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-f027bc07e4321f64ce4aee15 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d2909e4e07183525c5114f89 (context), pc124-worker-categories-cao-binding-2015-04-10/p-efaeb3e59ae2406a53feeb19 (context), pc124-worker-categories-cao-binding-2015-04-10/p-e0e0d220b057ce1e1d426af6 (cited), pc124-worker-categories-cao-binding-2015-04-10/p-d5a322884fb004722f7e3360 (context), pc124-worker-categories-cao-binding-2015-04-10/p-84506925f001df52996d2eb0 (context), pc124-worker-categories-cao-binding-2015-04-10/p-24e406a644ff851ff24c1896 (cited), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context), fps-employment-posting-sheet-pc124-nl/p-18eebf43e349d77f253fba54 (context), fps-employment-posting-sheet-pc124-nl/p-96d4ca69b9258b6768cb1cc8 (cited), fps-employment-posting-sheet-pc124-nl/p-efbf655ea85b73a369b7dbd2 (context), fps-employment-posting-sheet-pc124-en/p-7dea1eff90987b8f87f8804f (context), fps-employment-posting-sheet-pc124-en/p-f2ad57b0bf83df9a11db3621 (cited), fps-employment-posting-sheet-pc124-en/p-ab2d696b6c32661e6a9302ee (context), fps-employment-posting-sheet-pc124-fr/p-f7b9c11f4cdc795d4be71d6b (context), fps-employment-posting-sheet-pc124-fr/p-787f9032cfdcf1d377d914ac (cited), fps-employment-posting-sheet-pc124-fr/p-54741bc3473ecff206aaf3a2 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-d22cf733-6e6a-4910-9623-c402562fd82d","kind":"financial","title":"PC 124 skilled workers in joinery, marble and stone cutting, painting: wage supplement on the category III wage","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"Dans les entreprises de menuiserie et de charpentes"},{"id":"e2","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"ciation de l'employeur, obtenir un supplément de sa-"},{"id":"e3","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"recht hebben op een loonbijslag van tén minste 10%"},{"id":"e4","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-7668530130a39db10013edce","quote":"pierre bleue et blanche, les ouvriers qualifiés ont droit"},{"id":"e5","sourceId":"pc124-cao-2011-10-13-conditions","passageId":"p-eff2cf0878af2d4201320838","quote":"Dans les entreprises de peinture et décor, les ou-"},{"id":"e6","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"ling van de werkgever een loonbijslag bekomen."},{"id":"e7","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"recht hebben op een loonbijslag van ten minste 10%"},{"id":"e8","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"berekend op basis van het loon van de arbeider van"},{"id":"e9","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"Dans les entreprises de peinture et décor, les ou-"},{"id":"e10","sourceId":"pc124-cao-2014-06-12-worker-categories","passageId":"p-97667117f5b89efadaa3cc46","quote":"à un supplément de salaire. Ce supplément est cal-"},{"id":"e11","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"10 APRIL 2015. — Koninklijk besluit waarbij algemeen verbindend"},{"id":"e12","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-643781e84eff6d4a22698310","quote":"wordt verklaard de collectieve arbeidsovereenkomst van 12 juni 2014,"},{"id":"e13","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-f027bc07e4321f64ce4aee15","quote":"MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD"},{"id":"e14","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-e0e0d220b057ce1e1d426af6","quote":"onder het nummer 123570/CO/124)"},{"id":"e15","sourceId":"pc124-worker-categories-cao-binding-2015-04-10","passageId":"p-24e406a644ff851ff24c1896","quote":"1 juli 2014 en vervangt de hoofdstukken III, IV en IX van de collectieve"},{"id":"e16","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."},{"id":"e18","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-96d4ca69b9258b6768cb1cc8","quote":"beoordeling van de werkgever een loonbijslag bekomen."},{"id":"e19","sourceId":"fps-employment-posting-sheet-pc124-nl","passageId":"p-96d4ca69b9258b6768cb1cc8","quote":"kunnen evenwel recht hebben op een loonbijslag van tenminste 10%"},{"id":"e20","sourceId":"fps-employment-posting-sheet-pc124-en","passageId":"p-f2ad57b0bf83df9a11db3621","quote":"Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage"},{"id":"e21","sourceId":"fps-employment-posting-sheet-pc124-fr","passageId":"p-787f9032cfdcf1d377d914ac","quote":"Toutefois, les ouvriers dénommés \"premiers toupieurs\" peuvent avoir droit à un supplément de salaire"}],"actor":{"text":"Skilled (geschoolde/qualifiés) blue-collar workers in PC 124 joinery and carpentry, marble and blue/white stone cutting, and painting and decoration companies.","evidenceIds":["e1","e4","e5","e9"]},"action":{"text":"May receive (joinery, painting) or are entitled to (marble and stone cutting) a wage supplement calculated on the category III wage, with the amount set by the employer; 'first moulders' (eerste frezers/premiers toupilleurs) in joinery can be entitled to a supplement of at least 10% of the category III wage.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e10"]},"conditions":[{"text":"Joinery and painting: supplement at the employer's discretion; marble and stone cutting: entitlement, amount at the employer's discretion.","evidenceIds":["e2","e4","e6","e10"]}],"timing":[{"text":"Agreement 123570/CO/124 of 12 June 2014 was made generally binding by the royal decree of 10 April 2015 (Belgian Official Gazette of 29 April 2015), which reproduces the agreement as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement starts on 1 July 2014, less than a year before 29 April 2015, so it binds all PC 124 employers and workers from 1 July 2014.","evidenceIds":["e11","e12","e13","e14","e15","e16","e17"]}],"quantities":[{"text":"First moulders: at least 10% of the category III wage.","evidenceIds":["e3","e7"]}],"limitations":["Research package rq-9fe44f07af77be7f15c3159ce389f9f4 and rq-38520710fc24fdff4a0e9ef4b9fa5cf3. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 13 October 2011 on working conditions (106851/CO/124), in force 1 January 2011 for an indefinite period (Art. 35); made generally binding by the royal decree of 20 September 2012 archived as pc124-conditions-cao-2011-binding-2012-09-20-a (Belgian Official Gazette of 11 October 2012; Art. 1 names the agreement registered as 106851/CO/124). The copy pc124-conditions-cao-2011-binding-2012-09-20-b binds a different agreement (106850/CO/124, for 2009-2010) and is not relevant here. From 1 July 2014 its chapters 2, 5-8 were replaced by the 12 June 2014 wage-scales agreement, chapters 3, 4 and 9 by the 12 June 2014 worker-categories agreement and chapter 15 by the 12 June 2014 travel-cost agreement (all archived). PC 124 CAO of 12 June 2014 on worker categories (123570/CO/124), in force 1 July 2014 for an indefinite period; it replaced chapters 3, 4 and 9 of the 2011 agreement. The archived amendment of 30 September 2019 only adds a category I A case (Art. 5). The royal decree of 10 April 2015 making the 2014 worker-categories agreement generally binding is archived since 9 December 2026 (pc124-worker-categories-cao-binding-2015-04-10); later replacement was not verified.","2011 Art. 11 and 2014 Art. 10 have the same wording; the remaining sentences were read in neighbouring passages (2011 p-eff2cf0878af2d4201320838, 2014 p-962be97e12d8f45b9f0182ed).","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist.","Update 2026-12-09: the royal decree of 10 April 2015 is now archived as pc124-worker-categories-cao-binding-2015-04-10 (Gazette of 29 April 2015, pages 23728 to 23733, Dutch and French in two columns) and was read. It settles the open point on binding force: the first limitation was corrected and a timing entry with quotes from the decree and from art. 32 of the Act of 5 December 1968 was added. The start of general binding force (1 July 2014) follows from applying art. 32 to the dates in the decree and the agreement. The claims were not re-compared word for word with the Gazette annex; the articles cited here appear in it under the same numbers. The binding decrees for the amendments of 9 January 2020 (157427: royal decree of 22 June 2020, Gazette of 3 August 2020, pc124-worker-categories-amendment-cao-binding-2020-06-22) and of 20 January 2022 (172483: royal decree of 14 October 2022, Gazette of 22 December 2022, pc124-worker-categories-amendment-cao-binding-2022-10-14) are archived too. The amendment of 30 September 2019 (155214/CO/124, in force 1 September 2019) was made generally binding by the royal decree of 6 March 2020 (Gazette of 13 May 2020), archived as pc124-cao-binding-2020-03-06-worker-categories-155214 (passages p-ba8afcf862e55dadc8dc80f5, p-97e942f67aa2d19acfc56197 and p-0fea81d1ee1ffa7ef86d4108); under art. 32 of the Act of 5 December 1968 it is generally binding from 1 September 2019. None of the three amendments changes art. 10: those of 2019 and 2020 concern art. 5 (category I A), that of 2022 changes art. 6 (category II) and adds art. 11bis (asbestos removal). Amendments after 2022 were not searched for.","Merged from lk-2dcfed51-34cc-4c25-b9a4-a6b398bff6ec (FPS Employment posting sheets, guidance, not law): the sheets print this text as art. 11 of the agreement of 13 October 2011 (106851), whose chapter 3 was replaced from 1 July 2014 by the worker-categories agreement of 12 June 2014 (123570, art. 15 of that agreement); the rule now stands in the same words in art. 10 of 123570. The Dutch sheet says skilled workers 'kunnen' obtain a supplement 'volgens de beoordeling van de werkgever' and the 'eerste frezers' (EN 'first millers', FR 'premiers toupieurs'; called first moulders in this record) 'kunnen evenwel recht hebben' (may be entitled) to at least 10%; the French sheet says 'peuvent avoir droit'. The English sheet's 'are entitled' for skilled workers is a translation looseness. The sheets' 'carpentry and joinery' entry is the joinery case recorded here.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from collective-agreements-act-1968 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed."],"relationships":[{"type":"MERGED_FROM","target":"lk-2dcfed51-34cc-4c25-b9a4-a6b398bff6ec","evidenceIds":["e1","e3","e6","e7","e18","e19","e20","e21"],"note":"The duplicate stated the same joinery rule (employer-set discretionary supplement on the category III wage; first millers/moulders may be entitled to at least 10%) from the FPS Employment posting sheets (English, French, Dutch), as art. 11 of agreement 106851; this record states it from the deposited agreements and the binding decree. The duplicate adds only the comparison of the three sheet versions."}]}
```

## lk-dde67007-33be-4bfe-95bd-877b9ddb3d94

- inputSha256: `1dd0ae5af90ff280886e51f559c2d8cd28637fd79a8c122eb71c9b96cb70355f`
- dependencyDigests: `{}`
- passages: pc124-cao-2005-12-22-working-time/p-f1b48c3367ead4ddac11371f (cited), pc124-cao-2005-12-22-working-time/p-58aaff95c440fed03e42dc72 (cited), pc124-cao-2005-12-22-working-time/p-a0583a6602a169e2ac122523 (context), pc124-cao-2005-12-22-working-time/p-c5c056a7dfb5d1b566f24184 (cited), pc124-cao-2005-12-22-working-time/p-4722a4a5a9950d808c06d5d2 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-cfa653571ac8d1b9138c018e (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-b705527a45529e9b8f0c366d (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-9d7b8f1f72cfec6d4f68f80c (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-87feb53f60354fd0b4c92e82 (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-74f189313191ff89daab2d55 (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-66a1e38918ef52bef0ce542a (context), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-5c09db3f4534820de13fceff (cited), pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24/p-3edf293105fda25cbf24b70d (context), collective-agreements-act-1968/p-a7ce1092ff0d21bb87c13459 (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (cited), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dde67007-33be-4bfe-95bd-877b9ddb3d94","kind":"reference","title":"PC 124 working-time CAO 2005 arts. 57-58: in force 1 January 2006 for an indefinite period, six months' notice; 2001 flexible-week CAO repealed with transition to 31 December 2007","actor":{"text":"Signatory parties of the PC 124 CAO of 22 December 2005 and employers that adhered to the earlier sector flexible-week regime.","evidenceIds":["e1","e6"]},"action":{"text":"The CAO enters into force on 1 January 2006 for an indefinite period and can be terminated by any party with six months' notice by registered letter to the chair of PC 124. It repeals the CAO of 5 July 2001 on the sector flexible week (as extended by the CAO of 24 June 2005) from its entry into force. From the same date, art. 56 (context) also repeals the CAO of 6 December 1973 on working time and art. 2 of the CAO of 4 October 2001.","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8","e9","e14"]},"exceptions":[{"text":"The 2001 CAO stays applicable until 31 December 2007 for approved adhesions submitted before 2 December 2005; extensions of an adhesion follow the new CAO.","evidenceIds":["e10","e11","e12","e13"]}],"timing":[{"text":"1 January 2006 (entry into force); transition until 31 December 2007.","evidenceIds":["e2","e10"]},{"text":"General binding force: the agreement (78810/CO/124) was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), which reproduces it as its annex. Under art. 32 of the Act of 5 December 1968 a binding decree takes effect from the date the agreement enters into force, but never more than one year before its publication; the agreement entered into force on 1 January 2006, less than a year before 15 December 2006, so it binds all PC 124 employers and workers within its scope (art. 31 of that Act) from 1 January 2006.","evidenceIds":["e16","e17","e18","e19","e20","e21","e22","e23","e24"]}],"quantities":[{"text":"Notice period six months.","evidenceIds":["e5"]}],"limitations":["Research package rq-e4ff7df2c21778288b7252d8e79cad91. Deposited bilingual PC 124 CAO of 22 December 2005 on the organisation of working time (78810/CO/124; FOD WASO copy, authority CAO). It was made generally binding by the royal decree of 24 September 2006 (Belgian Official Gazette of 15 December 2006, Ed. 2), archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 (see timing). In force 1 January 2006 for an indefinite period (art. 58). The PDF interleaves Dutch and French columns line by line; quotes are exact Dutch line fragments including OCR errors (e.g. \"ondememingen\", \"tôt\", \"période\").","Art. 56 (e14) is a context passage. Whether the 2005 CAO was later terminated or replaced as a whole was not verified; the archived 2014 and 2023 PC 124 agreements amend rather than replace it (art. 53bis inserted in 2014 and replaced in 2023; art. 54 supplemented in 2023), and the amending CAO of 8 October 2009 (96322/CO/124, source pc124-cao-2009-10-08-working-time-amendment) replaces only art. 54 with effect from 1 October 2009, has the same period of validity and notice terms as the 2005 CAO (its art. 4) and does not change arts. 57-58. The royal decree of 13 June 2010 (source pc124-working-time-cao-binding-2010-06-13, Belgian Official Gazette 20 August 2010) makes only that amending CAO of 8 October 2009 generally binding, with effect from 1 October 2009 (art. 32 of the Act of 5 December 1968, source collective-agreements-act-1968); the CAO of 22 December 2005 itself was made generally binding by the royal decree of 24 September 2006 (see timing). Historical transition only; no executable rule. Empty collections do not imply absence.","LR5 improvement 2026-12-11: the art. 56 repeals moved from the conditions to the action; they are further repeals from the same date, not a condition of arts. 57-58.","LR5 improvement 2026-12-11: the FOD WASO posting sheet for PC 124 (source fps-employment-posting-sheet-pc124-en; guidance, not law; latest modification 13/10/2026; passages p-7a8c3d24f71275b4942f1c09 and p-f0e8a44a011b49a422cf011f) lists this agreement as 'CLA of 22 December 2005 (78810) (R.D.24/09/2006 - B.O.G.15/12/2006)', i.e. as made generally binding by a royal decree of 24 September 2006 (Belgian Official Gazette 15 December 2006). That decree is archived as pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 and confirms this (see timing)."],"jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"Artikel 58. Deze collectieve arbeidsovereenkomst"},{"id":"e2","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt"},{"id":"e3","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"gesloten voor een onbepaalde tijd."},{"id":"e4","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"Zij kan worden opgezegd door één der partijen met"},{"id":"e5","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"een opzegtermijn van zes maanden betekend bij"},{"id":"e6","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"Artikel 57. De collectieve arbeidsovereenkomst"},{"id":"e7","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"van 5 juli 2001 betreffende de organisatie van de"},{"id":"e8","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"sectorale regeling van de flexibele arbeidsweek,"},{"id":"e9","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"24 juni 2005, wordt opgeheven op de datum van"},{"id":"e10","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"heidsduur tôt 31 december 2007 voor aile goedge-"},{"id":"e11","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"keurde toetredingen die vôôr 2 december 2005"},{"id":"e12","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"Het verlengen van een toetredingsakte of collectie-"},{"id":"e13","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-f1b48c3367ead4ddac11371f","quote":"stig de bepalingen van deze collectieve arbeids-"},{"id":"e14","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-c5c056a7dfb5d1b566f24184","quote":"• collectieve arbeidsovereenkomst van 6 de-"},{"id":"e15","sourceId":"pc124-cao-2005-12-22-working-time","passageId":"p-58aaff95c440fed03e42dc72","quote":"treedt in werking op 1 januari 2006. Zij wordt travail entre en vigueur le 1 e ' janvier 2006. Elle est"},{"id":"e16","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE"},{"id":"e17","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-cfa653571ac8d1b9138c018e","quote":"24 SEPTEMBER 2006. — Koninklijk besluit waarbij algemeen"},{"id":"e18","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"Artikel 1. Algemeen verbindend wordt verklaard de als bijlage"},{"id":"e19","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-9d7b8f1f72cfec6d4f68f80c","quote":"overgenomen collectieve arbeidsovereenkomst van 22 december 2005,"},{"id":"e20","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-87feb53f60354fd0b4c92e82","quote":"op 23 februari 2006 onder het nummer 78810/CO/124)"},{"id":"e21","sourceId":"pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24","passageId":"p-5c09db3f4534820de13fceff","quote":"1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd."},{"id":"e22","sourceId":"collective-agreements-act-1968","passageId":"p-577d811dd337a771f8867700","quote":"De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald."},{"id":"e23","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e24","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2006-01-01","evidenceIds":["e15"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 58, Art. 57, Art. 56."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-24"}}
```

## lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39

- inputSha256: `e79a2f4ef5ad65585d9d0013d51ce3420149eab43c0faedcc6f7b64c20a6f2d2`
- dependencyDigests: `{}`
- passages: pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-1ef41c6bbcd5b0a7d417d581 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-ec04cd92792c0a37d686fd24 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-a53ae21f60efea458caa6e72 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-6d40a2ca2c7dfa47ef546b82 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-2b7d06506ac1239a240bde21 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-c3dd5a8375a28c03ad157055 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-e9a21578915f7b5af45d0d58 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-47f50c9971774ba4fd72f2c4 (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-fc784ce7de3cc8dd1b9a553d (context), pc124-stamps-cao-binding-2019-06-23/p-2ecbccdeb1170620c0bd7927 (context), pc124-stamps-cao-binding-2019-06-23/p-ab1a72d8fbd8ce333f618f10 (cited), pc124-stamps-cao-binding-2019-06-23/p-257c643c8b6e1dc4a214595e (cited), pc124-stamps-cao-binding-2019-06-23/p-817354f82bc777940b4e16b2 (cited), pc124-stamps-cao-binding-2019-06-23/p-0471cc1b388e8664578b6ceb (context), pc124-stamps-cao-binding-2019-06-23/p-63c2236f55a7abc8e29c95ce (cited), pc124-stamps-cao-binding-2019-06-23/p-12025d501fb8151fe7cfe714 (cited), pc124-stamps-cao-binding-2019-06-23/p-c2837441aa5b614180ada3f4 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-a24a7a61fae0f459a5eaca42 (context), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-d308309ef2168880dca3d9fc (cited), pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps/p-0581386d1353dbc92c6d1a6d (context), collective-agreements-act-1968/p-577d811dd337a771f8867700 (context), collective-agreements-act-1968/p-0bdd4ed71d11f396d4bbc92d (cited), collective-agreements-act-1968/p-6f9801d9ef90a1d85a94b6e4 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39","kind":"obligation","title":"PC 124 stamps: for workers posted to Belgium the stamp document goes to the foreign employer, who must hand it to the workers (since 1 January 2019 fidelity stamps only)","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635","REG-780d9ef1-f339-41fe-8732-1c158757b304"],"evidence":[{"id":"e1","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-ec04cd92792c0a37d686fd24","quote":"Article 14. Par dérogation à l'article précédent,"},{"id":"e2","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-a53ae21f60efea458caa6e72","quote":"naar Belgié werden gedetacheerd in dienst van"},{"id":"e3","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-a53ae21f60efea458caa6e72","quote":"1' alinéa est envoyé à l'employeur ou à son"},{"id":"e4","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-a53ae21f60efea458caa6e72","quote":"Belgique sont tenus de remettre le document aux"},{"id":"e5","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-a53ae21f60efea458caa6e72","quote":"ouvriers concernés au plus tard à la date indiquée"},{"id":"e6","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-1ef41c6bbcd5b0a7d417d581","quote":"2° 29 april volgend op het einde van het in artikel 2° le 29 avril suivant la fin de l'exercice fixé à"},{"id":"e7","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-2b7d06506ac1239a240bde21","quote":"10 31 oktober volgend op het einde van het in 10 le 31 octobre suivant la fin de l'exercice fixé à"},{"id":"e8","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-47f50c9971774ba4fd72f2c4","quote":"treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les"},{"id":"e9","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen."},{"id":"e10","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels."},{"id":"e11","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-ab1a72d8fbd8ce333f618f10","quote":"Een vergelijkbare regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen (eindejaarspremie, kerstpremie of 13de maand)."},{"id":"e12","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-257c643c8b6e1dc4a214595e","quote":"geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt."},{"id":"e13","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-817354f82bc777940b4e16b2","quote":"Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019."},{"id":"e14","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-63c2236f55a7abc8e29c95ce","quote":"Inhoudstafel van 11 juli 2019"},{"id":"e15","sourceId":"pc124-stamps-cao-binding-2019-06-23","passageId":"p-12025d501fb8151fe7cfe714","quote":"23 JUNI 2019. - Koninklijk besluit waarbij algemeen verbindend wordt verklaard de collectieve arbeidsovereenkomst van 14 februari 2019"},{"id":"e16","sourceId":"pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps","passageId":"p-d308309ef2168880dca3d9fc","quote":"2° 1 januari en 31 december van hetzelfde jaar,"},{"id":"e17","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt."},{"id":"e18","sourceId":"collective-agreements-act-1968","passageId":"p-0bdd4ed71d11f396d4bbc92d","quote":"Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken."}],"actor":{"text":"Foreign employers (or their representatives in Belgium) of blue-collar workers posted to Belgium during the stamp year.","evidenceIds":["e2"]},"action":{"text":"By derogation from the general rule, the stamp document (since 1 January 2019 only that for fidelity stamps, see exceptions) is sent to the foreign employer or its representative in Belgium, who must hand it to the workers concerned no later than the date set in Art. 13 for sending the documents.","evidenceIds":["e1","e2","e3","e4","e5","e6","e9","e13"]},"exceptions":[{"text":"Bad-weather stamps: since 1 January 2019 the provisions on paying the contributions and on issuing and cashing the stamps do not apply to foreign employers and the workers they employ temporarily in Belgium (art. 1 § 2 as replaced by the PC 124 agreement of 14 February 2019), so no bad-weather stamp document is issued for them.","evidenceIds":["e9","e13"]},{"text":"Fidelity stamps: since 1 January 2019 those provisions do not apply either to a foreign employer established in an EU member state and its workers temporarily employed in Belgium where the workers already receive, for their period of work in Belgium, benefits comparable to the fidelity stamps, that is a premium on top of normal pay that the employer must pay under the rules of its own country (art. 1 § 2). A finding by the collecting body that the exemption applies holds only as long as the Social Laws Inspectorate does not establish that no comparable premium is paid (art. 1 § 3).","evidenceIds":["e10","e11","e12","e13"]}],"timing":[{"text":"Fidelity stamps: no later than the Art. 13 date, 31 October after the end of the stamp year (1 July - 30 June).","evidenceIds":["e5","e7"]},{"text":"Bad-weather stamps, before the change of 1 January 2019 only: no later than the Art. 13 date, 29 April after the end of the stamp year (calendar year). The agreement of 14 February 2019 has no transitional rule, so the archived text does not settle whether the document for the 2018 stamp year still had to be handed over by 29 April 2019.","evidenceIds":["e5","e6","e16","e9","e13"]},{"text":"The agreement of 14 February 2019 (151099/CO/124) was made generally binding by the royal decree of 23 June 2019 (Belgian Official Gazette of 11 July 2019). Under art. 32 of the Act of 5 December 1968 it is generally binding from its entry into force on 1 January 2019, less than a year before publication.","evidenceIds":["e15","e14","e13","e17","e18"]}],"limitations":["Research package rq-df8bc8d1cbc9990a572981b67c22188f. The source is a PC 124 sectoral collective labour agreement (CAO/CCT), not legislation. PC 124 CAO of 12 September 2013 on fidelity and bad-weather stamps, in force 1 September 2013 for an indefinite period; made generally binding by the royal decree of 28 April 2014 archived as pc124-stamps-cao-binding-2014-04-28 (Belgian Official Gazette of 19 August 2014; Art. 1 read). Article 1 § 2 was replaced and § 3 added by the archived PC 124 CAO of 14 February 2019, in force 1 January 2019 and made generally binding by the royal decree of 23 June 2019 archived as pc124-stamps-cao-binding-2019-06-23 (Belgian Official Gazette of 11 July 2019; Art. 1 read); any later amendment of the articles cited was not verified. The contribution rates (9.12% and 2.10% in Art. 2-3) may have been changed by later agreements; not verified.","The Art. 13 dates are quoted from p-2b7d06506ac1239a240bde21 and p-1ef41c6bbcd5b0a7d417d581 (context, outside the package; in the extraction the list marker 1° reads '10'); the stamp years are defined in Art. 11.","Research proposition only: not legal advice and no executable rule. Empty arrays do not establish that no conditions, exceptions, timing or quantities exist."],"legalValidity":{"applicationFrom":{"status":"KNOWN","value":"2013-09-01","evidenceIds":["e8"],"note":"Start date that the text itself sets, or that Justel shows for it; the archived copy shows no later amendment for the quoted parts of Art. 14, Art. 11, Art. 10. Art. 1 § 2 was replaced from 1 January 2019, which ended the bad-weather part of the rule for foreign employers (see exceptions)."},"applicationUntil":{"status":"OPEN_ENDED","note":"No end date in the archived text; later amendments not checked."},"verifiedOn":"2026-12-23"}}
```

## lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd

- inputSha256: `5272a2c2dc105433ac1da33d403aa95a9f7ae70184ad2b11fb022075f3cce239`
- dependencyDigests: `{}`
- passages: labour-act-1971/p-a6e78a280b8b4f7b594cffef (context), labour-act-1971/p-56896541c7333c44d793c993 (cited), labour-act-1971/p-30572a674f52503287340477 (context), labour-act-1971/p-d0b525ae0915dfbbda2ec0e4 (context), labour-act-1971/p-a4d828ee38eeebc38b66f114 (cited), labour-act-1971/p-652c3ddbd48a1e971a078a4a (cited), labour-act-1971/p-f7e82da32a5c0b51abd959f6 (cited), labour-act-1971/p-f1b8c62efd02123abf4c32cf (cited), labour-act-1971/p-0a57ed0212a3f3bb5ba3e222 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd","kind":"obligation","title":"Labour Act art. 16: employees who work on Sunday under arts. 12 to 15 get catch-up rest within the following six days: a full day after more than four hours, at least half a day otherwise","jurisdiction":"BE","regulatoryIds":["REG-f8914123-76ae-408a-ad42-755998d8c635"],"evidence":[{"id":"e1","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen."},{"id":"e2","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd;"},{"id":"e3","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht."},{"id":"e4","sourceId":"labour-act-1971","passageId":"p-56896541c7333c44d793c993","quote":"De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid."},{"id":"e5","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"De bepalingen van hoofdstuk III, (afdelingen 1 en 2 en 4 tot7), zijn niet van toepassing op:"},{"id":"e6","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen tewerkgesteld door het Rijk"},{"id":"e7","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"het varend personeel van de visserijbedrijven"},{"id":"e8","sourceId":"labour-act-1971","passageId":"p-652c3ddbd48a1e971a078a4a","quote":"zijn niet van toepassing op de huisarbeiders."},{"id":"e9","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding"},{"id":"e10","sourceId":"labour-act-1971","passageId":"p-f1b8c62efd02123abf4c32cf","quote":"zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht."},{"id":"e11","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de personen die werkzaam zijn in een familieonderneming waar gewoonlijk alleen bloedverwanten, aanverwanten of pleegkinderen arbeid verrichten onder het uitsluitend gezag van de vader, de moeder of de voogd;"},{"id":"e12","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"behoudens indien zij tewerkgesteld zijn door instellingen die een industriële of commerciële activiteit uitoefenen of door instellingen die geneeskundige, profylactische of hygiënische verzorging verlenen;"},{"id":"e13","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"§ 2. De bepalingen van hoofdstuk III, afdeling 1, die de zondagsrust betreffen, zijn bovendien niet van toepassing op:\n1° het varend personeel tewerkgesteld aan werken van vervoer te water, met uitzondering van de werknemers die verbonden zijn door een arbeidsovereenkomst voor binnenschippers;\n2° de werknemers tewerkgesteld in onderwijsinstellingen."},{"id":"e14","sourceId":"labour-act-1971","passageId":"p-f7e82da32a5c0b51abd959f6","quote":"en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts."},{"id":"e15","sourceId":"labour-act-1971","passageId":"p-a4d828ee38eeebc38b66f114","quote":"de openbare instellingen die er onder ressorteren en de instellingen van openbaar nut"}],"actor":{"text":"Employees who do Sunday work under arts. 12, 13, 14 or 15 (the right); their employer grants the rest.","evidenceIds":["e1"]},"action":{"text":"Are entitled to catch-up rest for the Sunday work.","evidenceIds":["e1"]},"conditions":[{"text":"Half-day rest (Sunday work of four hours or less) is granted before or after 13:00, and on that day no more than five hours of work may be done.","evidenceIds":["e2","e3"]}],"exceptions":[{"text":"The King may prescribe another catch-up rest scheme, but may not change the duration set in the second paragraph except to set it at the actual duration of the Sunday work done.","evidenceIds":["e4"]},{"text":"Section 1 of chapter III, which holds art. 16, does not apply to: staff of the State, provinces, municipalities, their public bodies and institutions of public utility, except bodies with an industrial or commercial activity or giving medical, prophylactic or hygienic care; family undertakings where usually only relatives or foster children work under the sole authority of the father, the mother or the guardian; crews of fishing vessels (art. 3, § 1); crews on water transport, except workers with an employment contract for inland navigation, and workers in educational institutions (art. 3, § 2); homeworkers (art. 3bis); physicians, veterinarians, dentists, specialists in training and student trainees preparing for the professions of physician, veterinarian or dentist (art. 3ter); and flying crew in air transport (art. 3quater).","evidenceIds":["e5","e6","e7","e8","e9","e10","e11","e12","e13","e14","e15"]}],"timing":[{"text":"Within the six days following the Sunday concerned.","evidenceIds":["e1"]}],"quantities":[{"text":"A full day if the Sunday work lasted more than four hours; at least half a day if it lasted four hours or less; at most five hours of work on a half-rest day.","evidenceIds":["e2","e3"]}],"limitations":["Added 9 December 2026 outside the research queue: arts. 15 and 16 were not covered by the P1-035 Labour Act propositions. Reading of the Labour Act of 16 March 1971 (numac 1971031602), Justel consolidated text updated to 1 June 2026; the Act of 18 May 2026 amends only arts. 35 to 38, so these articles are unchanged by it.","Read the original.","Change 2026-12-09: quote e3 extended from \"of na 13 uur ...\" to the whole clause starting \"in dit laatste geval moet de inhaalrust worden verleend\", because the shorter quote did not carry the duty to grant the half-day rest nor the \"before\" alternative that the condition states; claims unchanged. Royal decree no. 213 art. 4 and the PC 124 rest-days agreements give their own catch-up rest for work on sector rest days (not Sundays); they do not prescribe another art. 16 scheme.","No royal decree prescribing another catch-up scheme under the third paragraph for construction (PC 124) is archived; sector rules or a collective agreement may change when the rest is taken. Young workers have their own catch-up rule in art. 33 (proposition lk-9159858f-fae9-474e-9543-e38d9e618a83).","Consult the original before review.","No executable rule; empty collections do not imply absence of further conditions or exceptions.","Evidence repair, 23 December 2026: an earlier extraction had decoded some characters in the quotations from labour-act-1971 wrongly. These quotations now carry the correct characters of the same archived file and passage; nothing else in their wording changed.","Change on 23 December 2026: the exclusions of arts. 3 to 3quater were added as an exception."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### labour-act-1971 p-5159e3ed5a47f964ed97d39d (context by lk-06622683-8fe8-435f-9497-52d3f0bf22d9)

```text
Art. 31. <W 1995-03-21/32, art. 7, 012; Inwerkingtreding : 01-05-1995> De arbeidsduur voor jeugdige werknemers mag niet meer bedragen dan acht uren per dag en veertig uren per week. De Koning kan op eensluidend advies van het paritair orgaan bedoeld in artikel 47, een hogere dagelijkse en wekelijkse grens vaststellen tot een maximum van tien uren per dag en vijftig uren per week bij toepassing van artikel 26.
```

### labour-act-1971 p-267d9e455235e379c9137f5f (cited by lk-06622683-8fe8-435f-9497-52d3f0bf22d9)

```text
Art. 32. § 1. (Buiten de zondagsrust moet aan jeugdige werknemers een bijkomende rustdag worden toegekend, onmiddellijk volgend op of voorafgaand aan de zondag.
Jeugdige werknemers mogen alleen arbeid op zondagen, bijkomende rustdagen en feestdagen en overwerk verrichten in de gevallen respectievelijk bedoeld in de artikelen 12, 3° en 4°, en 26.) <W 1995-03-21/32, art. 8, 012; Inwerkingtreding : 01-05-1995>
De werkgever die arbeid met toepassing van deze paragraaf doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
§ 2. Bovendien kan de Koning, binnen de grenzen bepaald door of krachtens afdeling I en de wetgeving op de betaalde feestdagen, toestaan dat arbeid op zon- en feestdag, zo nodig onder door Hem te stellen voorwaarden, wordt verricht in bepaalde bedrijfstakken, bedrijven of beroepen, voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
§ 3. In geen geval mogen jeugdige werknemers meer dan één zondag op twee arbeid verrichten, behalve met voorafgaande toelating van de in § 1, tweede lid, bedoelde ambtenaar.
```

### labour-act-1971 p-d4ab5a3e7943bd6840216d67 (context by lk-06622683-8fe8-435f-9497-52d3f0bf22d9)

```text
Art. 33. § 1. Jeugdige werknemers die overwerk verrichten, hebben recht op inhaalrust, waarvan de duur gelijk is aan die van het verrichte overwerk. De inhaalrust wordt op de arbeidsduur aangerekend.
Behoudens afwijking toegestaan door de in artikel 32, § 1, tweede lid, bedoelde ambtenaar wordt de inhaalrust ineens genomen vóór het einde van de week welke volgt op die waarin het overwerk is verricht.
§ 2. (Wanneer jeugdige werknemers op zondagen of op bijkomende rustdagen tewerkgesteld worden, mag de inhaalrust niet minder bedragen dan zesendertig opeenvolgende uren.
Jeugdige werknemers die arbeid op zondagen, bijkomende rustdagen of feestdagen verrichten, hebben recht op inhaalrust overeenkomstig het bepaalde respectievelijk in artikel 16 van deze wet wat betreft de zondagsrust en in de artikelen 11 en 12 van de wet van 4 januari 1974 betreffende de feestdagen.) <W 1995-03-21/32, art. 9, 012; Inwerkingtreding : 01-05-1995>
```

### labour-act-1971 p-e91eee8a8c761096426c99ac (context by lk-06622683-8fe8-435f-9497-52d3f0bf22d9)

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

### labour-act-1971 p-d0b525ae0915dfbbda2ec0e4 (cited by lk-06622683-8fe8-435f-9497-52d3f0bf22d9, lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba, lk-aca334ac-29b9-4559-a386-dd809d26d3bd, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 2. <W 1992-08-05/42, art. 6, 008; Inwerkingtreding : 01-02-1993> Voor de toepassing van deze wet wordt verstaan onder " jeugdige werknemers " : minderjarige werknemers die 15 jaar of ouder zijn en die niet meer onderworpen zijn aan de voltijdse leerplicht.
De Koning kan nochtans de bepalingen van deze wet die de jeugdige werknemers betreffen, zo nodig onder door Hem te stellen voorwaarden, toepasselijk maken op de werknemers tussen 18 en 21 jaar.
```

### labour-act-1971 p-a4d828ee38eeebc38b66f114 (cited by lk-06622683-8fe8-435f-9497-52d3f0bf22d9, lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba, lk-aca334ac-29b9-4559-a386-dd809d26d3bd, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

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

### labour-act-1971 p-c7f7c64dcd1660ca97aed747 (context by lk-06622683-8fe8-435f-9497-52d3f0bf22d9)

```text
Art. 11. Het is verboden werknemers 's zondags tewerk te stellen.
```

### labour-act-1971 p-cb2041321b97f068b281ac6e (cited by lk-06622683-8fe8-435f-9497-52d3f0bf22d9)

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

### labour-act-1971 p-a78e32927b256e29166ba5f4 (context by lk-06622683-8fe8-435f-9497-52d3f0bf22d9)

```text
Art. 13. De werknemers mogen 's zondags tewerkgesteld worden in de bedrijven of voor het uitvoeren van werken aangewezen door de Koning.
```

### labour-act-1971 p-63a66554b15e01dd15b1e5db (context by lk-06622683-8fe8-435f-9497-52d3f0bf22d9)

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
Dossiernummer : 1971031602
Naar boven
Naar boven
```

### labour-act-1971 p-ba68551f3619e2bbedddbe16 (cited by lk-06622683-8fe8-435f-9497-52d3f0bf22d9)

```text
Titel
1971031602
16 MAART 1971. - Arbeidswet(NOTA : Raadpleging van vroegere versies vanaf 24-01-1985 en tekstbijwerking tot 01-06-2026)
Bron: Tewerkstelling en Arbeid
Publicatie: 30 maart 1971
Nummer: 1971031602
bladzijde: 3931
Dossiernummer: 1971-03-16/02
Inwerkingtreding : 9 april 1971
Erratum :Publicatie van 12 oktober 1971, nummer 1971031605, ERRATUM
50 gearchiveerde versies
586 uitvoeringbesluiten
```

### labour-act-1971 p-f35053acdc31aa97756e2642 (context by lk-06622683-8fe8-435f-9497-52d3f0bf22d9)

```text
Inhoudstafel
HOOFDSTUK I. - Toepassingsgebied.
```

### labour-relations-commission-annual-report-2023 p-ea761e342d3be4ca35fd3495 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
De Administratieve Commissie ter regeling van de arbeidsrelatie JAARVERSLAG 2023
3.13. Koninklijk besluit van 7 juni 2013 tot uitvoering van artikel 337/2,
```

### labour-relations-commission-annual-report-2023 p-b9f9ef4a6e1ed2f1869562cf (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
§3, van de programmawet (I) van 287 december 2006 wat betreft de aard
van de arbeidsrelaties die bestaan in het kader van de uitoefening van
sommige onroerende werkzaamheden
```

### labour-relations-commission-annual-report-2023 p-f41d707a3b87d586a891fcb6 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 1. §1. Voor de toepassing van dit besluit moet worden verstaan onder:
1. “de wet“: de programmawet (I) van 27 december 2006;
2. “de onderneming“: de onderneming die de werken uitvoert of de onderneming die de werken uitvoert
en waarin de persoon die de werken uitvoert aandelen bezit.
```

### labour-relations-commission-annual-report-2023 p-37d321e1b3a0b0cca9f045b3 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
§2. Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op één van de activiteiten
opgesomd in artikel 20, §2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook
binnen het toepassingsgebied van één van de volgende bepalingen vallen:
1. artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming
en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
2. artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming
en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal
leden ervan;
3. artikel 1, §1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal
leden ervan;
4. artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de
benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-,
machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
```

### labour-relations-commission-annual-report-2023 p-06af2bb9e340670d7f591f89 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 2. De criteria bedoeld in artikel 337/2, §1, van de wet worden vervangen als volgt:
a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch
risico,zoals dit onder meer het geval is:
1. bij ontstentenis van een persoonlijke en substantiële investering in de onderneming met eigen
middelen, of,
2. bij ontstentenis van een persoonlijke en substantiële deelname in de winsten en de verliezen van
de onderneming, of,
3. bij ontstentenis van persoonlijke aansprakelijkheid, die geen betrekking heeft op bedrog, een zware
fout of een lichte gewoonlijke fout, in voorkomend geval met name beoordeeld in functie van het
bestek of van iedere andere verbintenis ten aanzien de gerealiseerde werken;
b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en
beslissingsmacht aangaande de financiële middelen van de onderneming, zoals dit onder meer het geval
is inzake de uitgaven, ontvangsten, investeringen of aanwending van de al dan niet eigen middelen van
de onderneming;
c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het
aankoop en prijsbeleid van de onderneming of van vrijheid in het identificeren van mogelijke klanten, het
onderhandelen of het afsluiten van contracten;
d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de
prestaties;
geleverd door diegene die de werkzaamheden uitvoert. Voor de toepassing van dit criterium mag geen
```

### labour-relations-commission-annual-report-2023 p-71e905d61bbc49066f9a951c (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
rekening gehouden worden met vaste voorschotten om materiaal en grondstoffen aan te kopen;
e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan
te werven of zich te laten vervangen;
45
JAARVERSLAG 2023 De Administratieve Commissie ter regeling van de arbeidsrelatie
f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant,
zoals met name het geval is wanneer geen gebruik wordt gemaakt van bepaalde zichtbare elementen die
kenmerkend zijn voor de onderneming, zoals logo’s, belettering op voertuigen, uithangborden of publicitaire
slogans;
g) werken hoofdzakelijk of gewoonlijk voor één medecontractant;
h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of
huurder is, zoals met name het geval is wanneer gewerkt wordt in ruimtes die aangewend worden als opslag-
of werkplaats, of met voertuigen, materieel of gereedschap waarvan de uitvoerder van de werken geen
eigenaar is, die hij niet heeft geleased of die hem door de medecontractant werden ter beschikking gesteld;
i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de
onderneming waarin de uitvoerder van de werken de hoedanigheid van werkende vennoot heeft.
```

### labour-relations-commission-annual-report-2023 p-113b852e81770eeee189942d (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 3. De Eerste Minister, de minister bevoegd voor Sociale Zaken, de minister bevoegd voor
Zelfstandigen en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering
van dit besluit.
46
```

### programme-act-2006-12-27 p-36b798a508a2a69aa05bf051 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Art. 337/1.[1 � 1. Dit hoofdstuk is van toepassing op de arbeidsrelaties die bestaan in het raam van :
1� de uitoefening van de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde;
2� de uitoefening van de activiteit die erin bestaat om voor rekening van derden alle soorten bewakings- en/of toezichtsdiensten uit te oefenen;
3� het vervoer van goederen en of personen voor rekening van derden, met uitzondering van de ambulancediensten en het vervoer van personen met een handicap;
4� De activiteiten die vallen onder het toepassingsgebied van het paritair comit� voor de schoonmaak, die nog niet beoogd worden in 1�.
� 2. De in de eerste paragraaf bepaalde lijst kan door de Koning worden uitgebreid, nadat het advies werd ingewonnen van :
1) het Directiecomit� van het Federaal aansturingsbureau van de sociale inlichtingen en opsporingsdienst zoals bepaald in artikel 6 van het Sociaal Strafwetboek,
2) de bevoegde paritaire comit�s of subcomit�s. Dit advies wordt gegeven door de Nationale Arbeidsraad wanneer verschillende paritaire comit�s bevoegd zijn. Bij ontstentenis van bevoegd of werkend paritair comit� of subcomit� wordt dit advies gegeven door de Nationale Arbeidsraad,
3) de Hoge Raad voor de Zelfstandigen en de K.M.O., die zijn advies uitbrengt na raadpleging van de betrokken sectoren en beroepen en als er een bestaat, de beroepsorde die of het beroepsinstituut dat voor het betrokken beroep door de wet is aangesteld.
Deze drie organen verstrekken hun adviezen binnen vier maanden nadat het verzoek werd gedaan door de Minister bevoegd voor Werk, de Minister bevoegd voor Sociale Zaken of de Minister bevoegd voor [2 het sociaal statuut der zelfstandigen]2.
Indien binnen de gestelde termijn geen eensluidend eenparig advies werd verstrekt, kan de Koning de betrokken sector(en), beroep(en), categorie(�n) van beroepen of beroepsactiviteit(en), slechts bij een besluit vastgesteld na overleg in de Ministerraad onder de toepassing van dit hoofdstuk brengen.
De in het tweede lid bedoelde ministers kunnen de in het eerste lid vermelde organen hetzij op hun eigen initiatief hetzij op vraag van het bevoegde paritaire comit� of subcomit�, de Nationale Arbeidsraad, de Hoge Raad voor de Zelfstandigen en de K.M.O.of van de organisaties die erin vertegenwoordigd zijn, verzoeken hun adviezen te verstrekken.
Indien de bevoegde ministers gelijktijdig meerdere verzoeken ontvangen om een advies te vragen aan de in het eerste lid vermelde organen, bepalen ze een kalender voor de indiening van de desbetreffende adviesaanvragen.
� 3. Dit hoofdstuk is niet van toepassing op de familiale arbeidsrelaties.
Wordt begrepen onder familiale arbeidsrelaties :
a) de arbeidsrelaties tussen bloedverwanten en aanverwanten tot de derde graad en tussen wettelijk samenwonenden zoals bedoeld in de wet van 23 november 1998 tot invoering van de wettelijke samenwoning;
b) de arbeidsrelaties tussen een vennootschap en een natuurlijk persoon, waarbij de natuurlijk persoon een bloedverwant of aanverwant is tot de derde graad van, of wettelijk samenwoont met, hetzij degene die alleen hetzij zij die samen, meer dan 50 procent van de aandelen bezitten van de bedoelde vennootschap.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 9, 015; Inwerkingtreding : 21-09-2012>
(2)<W 2019-05-07/07, art. 35, 036; Inwerkingtreding : 01-04-2019>
```

### programme-act-2006-12-27 p-f5ea0ab9f4a550c0ddaf3a60 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Art. 337/2. [1 � 1. De in artikel 337/1 bedoelde arbeidsrelaties, worden weerlegbaar vermoed een arbeidsovereenkomst te zijn wanneer uit de analyse van de arbeidsrelatie blijkt dat meer dan de helft van de hiernavolgende criteria zijn vervuld :
a) ontstentenis van enig financieel of economisch risico in hoofde van diegene die de werkzaamheden uitvoert, zoals dit onder meer het geval is :
- bij ontstentenis van een persoonlijke en substanti�le investering in de onderneming met eigen middelen, of,
- bij ontstentenis van een persoonlijke en substanti�le deelname in de winsten en de verliezen van de onderneming;
b) ontstentenis van verantwoordelijkheid en beslissingsmacht aangaande de financi�le middelen van de onderneming in hoofde van diegene die de werkzaamheden uitvoert;
c) ontstentenis van beslissingsmacht over het aankoopbeleid van de onderneming in hoofde van diegene die de werkzaamheden uitvoert;
d) ontstentenis van beslissingsmacht over het prijsbeleid van de onderneming in hoofde van diegene die de werkzaamheden uitvoert, behoudens wanneer de prijzen wettelijk zijn vastgelegd;
e) de ontstentenis van resultaatsverbintenis betreffende de overeengekomen arbeid;
f) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert;
g) het zelf geen werkgever zijn van persoonlijk en vrij aangeworven personeel of het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;
h) het zich niet voordoen als een onderneming ten overstaan van andere personen of hoofdzakelijk of gewoonlijk voor ��n medecontractant werken;
i) in ruimtes werken waarvan men niet de eigenaar of de huurder is of werken met materiaal dat ter beschikking wordt gesteld, gefinancierd of gewaarborgd door de medecontractant.
� 2. Wanneer blijkt dat meer dan de helft van de criteria, vermeld in de eerste paragraaf niet zijn vervuld, wordt de arbeidsrelatie, weerlegbaar vermoed een zelfstandigenovereenkomst te zijn.
Dit vermoeden kan worden weerlegd door alle middelen van recht, onder andere op basis van de in deze wet bepaalde algemene criteria.
� 3. De Koning kan volgens dezelfde procedure als deze bepaald in artikel 335, specifieke criteria bepalen die eigen zijn aan ��n of meerdere sectoren, ��n of meerdere beroepen of ��n meerdere categorie�n van beroepenof ��n of meerdere beroepsactiviteiten die Hij bepaalt, en die de in de eerste paragraaf bepaalde criteria vervangen of aanvullen.
Deze criteria dienen elementen te bevatten die verband houden met een socio-economische afhankelijkheid of juridische ondergeschiktheid.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 10, 015; Inwerkingtreding : 21-09-2012>
HOOFDSTUK V/2. [1 - Vermoeden betreffende de aard van de arbeidsrelatie voor de digitale platformen die opdrachten geven.]1
----------
```

### programme-act-2006-12-27 p-99ed02cb476a0226e91e353f (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
(1)<Ingevoegd bij W 2022-10-03/06, art. 14, 044; Inwerkingtreding : 01-01-2023>
```

### construction-labour-relations-royal-decree-2013-06-07 p-e724ae7986ec5754f147c238 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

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
Inhoudstafel van 25 juni 2013
Numac : 2013203501
2013203501
```

### construction-labour-relations-royal-decree-2013-06-07 p-0542dc753c47b2c702379999 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg
7 JUNI 2013. - Koninklijk besluit tot uitvoering van artikel 337/2, § 3, van de programmawet (I) van 27 december 2006 wat betreft de aard van de arbeidsrelaties die bestaan in het kader van de uitoefening van sommige onroerende werkzaamheden (1)
ALBERT II, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de programmawet (I) van 27 december 2006, artikel 337/2, § 3, ingevoegd bij de wet van 25 augustus 2012;
Gelet op het advies van de inspecteur van Financiën, gegeven op 4 maart 2013;
Gelet op het advies van het paritair comité voor de stoffering en de houtbewerking (PC 126), gegeven op 6 maart 2013;
Gelet op het advies van het paritair comité voor het bouwbedrijf (PC 124), gegeven op 14 maart 2013;
Gelet op het advies van het paritair comité voor de metaal-, machine- en elektrische bouw (PC 111), gegeven op 18 maart 2013;
Gelet op het advies van de Hoge Raad voor de Zelfstandigen en de K.M.O.'s, gegeven op 18 maart 2013;
Gelet op de akkoordbevinding van de Minister van Begroting, gegeven op 21 maart 2013;
Gelet op het advies van het Directiecomité van het Federaal aansturingsbureau van de sociale inlichtingen en opsporingsdienst, gegeven op 22 maart 2013;
Gelet op het advies van het paritair subcomité voor de elektriciens : installatie en distributie (PSC 149.01), gegeven op 27 maart 2013;
Gelet op advies 53.296/1 van de Raad van State, gegeven op 30 mei 2013 met toepassing van artikel 84, § 1, eerste lid, 1°, van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Op de voordracht van de Eerste Minister, de Minister van Sociale Zaken, de Minister van Zelfstandigen, de Minister van Werk en de Staatssecretaris voor de Bestrijding van sociale en fiscale fraude en op het advies van de in Raad vergaderde Ministers,
Nous avons arrêté et arrêtons :
```

### construction-labour-relations-royal-decree-2013-06-07 p-7703eab45d89716f788bdc62 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 1. § 1. Voor de toepassing van dit besluit moet worden verstaan onder :
1° « de wet » : de programmawet (I) van 27 december 2006;
2° « de onderneming » : de onderneming die de werken uitvoert of de onderneming die de werken uitvoert en waarin de persoon die de werken uitvoert aandelen bezit.
```

### construction-labour-relations-royal-decree-2013-06-07 p-fda8de635dd50658c7f425a3 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
§ 2. Dit besluit is van toepassing op de arbeidsrelaties die betrekking hebben op één van de activiteiten opgesomd in artikel 20, § 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de toegevoegde waarde, voor zover deze activiteit ook binnen het toepassingsgebied van één van de volgende bepalingen vallen :
1° artikel 1 van het koninklijk besluit van 18 mei 1973 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor de stoffering en de houtbewerking;
2° artikel 1 van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comité voor het bouwbedrijf en tot vaststelling van het aantal leden ervan;
3° artikel 1, § 1, 1), van het koninklijk besluit van 5 juli 1978 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van sommige paritaire comités en tot vaststelling van het aantal leden ervan;
4° artikel 1, 1), van het koninklijk besluit van 13 maart 1985 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van paritaire subcomités voor de sectors die aan de metaal-, machine- en elektrische bouw verwant zijn en tot vaststelling van het aantal leden ervan.
```

### construction-labour-relations-royal-decree-2013-06-07 p-46bc135223c6fec54420a15c (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Art. 2. De criteria bedoeld in artikel 337/2, § 1, van de wet worden vervangen als volgt :
a) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van enig financieel of economisch risico, zoals dit onder meer het geval is :
1° bij ontstentenis van een persoonlijke en substantiële investering in de onderneming met eigen middelen, of,
2° bij ontstentenis van een persoonlijke en substantiële deelname in de winsten en de verliezen van de onderneming, of,
3° bij ontstentenis van persoonlijke aansprakelijkheid, die geen betrekking heeft op bedrog, een zware fout of een lichte gewoonlijke fout, in voorkomend geval met name beoordeeld in functie van het bestek of van iedere andere verbintenis ten aanzien de gerealiseerde werken;
b) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van verantwoordelijkheid en beslissingsmacht aangaande de financiële middelen van de onderneming, zoals dit onder meer het geval is inzake de uitgaven, ontvangsten, investeringen of aanwending van de al dan niet eigen middelen van de onderneming;
c) ontstentenis, in hoofde van diegene die de werkzaamheden uitvoert, van beslissingsmacht over het aankoop- en prijsbeleid van de onderneming of van vrijheid in het identificeren van mogelijke klanten, het onderhandelen of het afsluiten van contracten;
d) de garantie op betaling van een vaste vergoeding, ongeacht de bedrijfsresultaten of de omvang van de prestaties geleverd door diegene die de werkzaamheden uitvoert. Voor de toepassing van dit criterium mag geen rekening gehouden worden met vaste voorschotten om materiaal en grondstoffen aan te kopen;
e) het ontbreken van de mogelijkheid om voor de uitvoering van het overeengekomen werk personeel aan te werven of zich te laten vervangen;
f) het zich niet voordoen als een onderneming ten overstaan van andere personen of van zijn medecontractant, zoals met name het geval is wanneer geen gebruik wordt gemaakt van bepaalde zichtbare elementen die kenmerkend zijn voor de onderneming, zoals logo's, belettering op voertuigen, uithangborden of publicitaire slogans;
g) werken hoofdzakelijk of gewoonlijk voor één medecontractant;
h) werken in ruimtes die zich buiten de werf bevinden of met materiaal waarvan men geen eigenaar of huurder is, zoals met name het geval is wanneer gewerkt wordt in ruimtes die aangewend worden als opslag- of werkplaats, of met voertuigen, materieel of gereedschap waarvan de uitvoerder van de werken geen eigenaar is, die hij niet heeft geleased of die hem door de medecontractant werden ter beschikking gesteld;
i) niet onafhankelijk werken ten overstaan van de werkploegen van de medecontractant of van de onderneming waarin de uitvoerder van de werken de hoedanigheid van werkende vennoot heeft.
```

### construction-labour-relations-royal-decree-2013-06-07 p-dc00b2de2b37863536feddda (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Art. 3. De Eerste Minister, de minister bevoegd voor Sociale Zaken, de minister bevoegd voor Zelfstandigen en de minister bevoegd voor Werk zijn, ieder wat hem betreft, belast met de uitvoering van dit besluit.
Gegeven te Brussel, 7 juni 2013.
ALBERT
Van Koningswege :
De Eerste Minister,
E. DI RUPO
De Minister van Sociale Zaken,
Mevr. L. ONKELINX
De Minister van Zelfstandigen,
Mevr. S. LARUELLE
De Minister van Werk,
Mevr. M. DE CONINCK
De Staatssecretaris voor de Bestrijding van sociale en fiscale fraude,
J. CROMBEZ
_______
Nota
(1) Verwijzingen naar het Belgisch Staatsblad :
Wet van 27 december 2006, Belgisch Staatsblad van 28 december 2006.
Wet van 25 augustus 2012, Belgisch Staatsblad van 11 september 2012.
```

### construction-labour-relations-royal-decree-2013-06-07 p-4fa13276411003f21c80cdaa (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Links :
https://www.ejustice.just.fgov.be/eli/besluit/2013/06/07/2013203501/staatsblad Link kopiëren
Beeld van het Belgisch Staatsblad (pdf) van 25 juni 2013
JUSTEL - Geconsolideerde wetgeving
```

### programme-act-2006-12-27 p-7108203ffceec1c9d0494415 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Art. 337.
<Opgeheven bij W 2012-08-25/07, art. 16, 015; Inwerkingtreding : 21-09-2012>
Hoofdstuk V/1. [1 Vermoeden betreffende de aard van de arbeidsrelatie.]1
----------
(1)<Ingevoegd bij W 2012-08-25/07, art. 8, 015; Inwerkingtreding : 21-09-2012>
```

### joint-subcommittees-royal-decree-1985-03-13 p-bb3918a86ed5971323250df1 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Tekst
```

### joint-subcommittees-royal-decree-1985-03-13 p-9972530511d59e4ff1b0966e (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 1.De hiernavolgende paritaire subcomités worden opgericht, bevoegd voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers.
1. Paritair Subcomité voor de elektriciens : installatie en distributie, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het bouwbedrijf, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de uitsluitende of hoofdzakelijke uitvoering van elektrische en elektronische montage- en installatiewerken, ook op voertuigen en schepen, met huishoudelijke, commerciële, industriële of wetenschappelijke bestemming in de volgende voornaamste gebieden : verlichting, drijfkracht, verwarming, produktiematerieel, overbrenging en omvorming van stroom op lage, hoge en zeer hoge spanning, telefonie en signalisatie, explosiemotoren, radio, zwakstroom, telefonie en telegrafie;
b) de groothandel (met inbegrip van de import-export) of kleinhandel in elektrische en elektronische toestellen, zelfs indien zij die toestellen bewerken, afwerken, onderhouden, herstellen of plaatsen, uitgezonderd deze toestellen welke specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen, de elektrische en de elektronische kantoormachines;
c) de radio- en teledistributie;
d) het plaatsen en/of het herstellen van geluids-, beeld-, signalisatie- en belichtingsinstallaties;
e) de installatie van veiligheidsapparaten.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
2. Paritair Subcomité voor het koetswerk, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw of het Paritair Comité voor het garagebedrijf, zich hoofdzakelijk bezighouden met :
a) de herstelling van plaatwerk en spuitwerk van het koetswerk van motorvoertuigen;
b) de ombouw, de herstelling of het rechten van chassis van al dan niet gemotoriseerde wegvoertuigen;
c) de constructie en de ombouw, in beperkte serie en buiten serie, van het koetswerk van al dan niet gemotoriseerde wegvoertuigen, van cabines, aanhangwagens en opleggers; onder beperkte serie en buiten serie moet begrepen worden de vervaardiging op niet-industriële basis.
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
3. Paritair Subcomité voor de edele metalen, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, zich hoofdzakelijk bezighouden met :
a) de fabricage van en de herstelling, onderhoud en/of handel (invoer, uitvoer, groot- en/of kleinhandel) van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
b) het vergulden, verzilveren, rhodiëren van alle horlogerieartikelen, juwelen, goud- en/of zilverwerk;
c) het polijsten van horlogerieartikelen, juwelen, goud- en/of zilverwerk;
d) de fabricage en de herstelling van de medailles in alle metalen;
e) het graveren op edele metalen;
f) het zetten van edelstenen.
```

### joint-subcommittees-royal-decree-1985-03-13 p-8965a4b8e62645e9a98440ca (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
4. Paritair Subcomité voor de metaalhandel, te weten, de ondernemingen die, met uitsluiting van die welke ressorteren onder het Paritair Comité voor de metaal-, machine- en elektrische bouw, het Paritair Comité voor het garagebedrijf, het Paritair Comité voor de warenhuizen of het Paritair Comité voor de grote kleinhandelszaken, zich hoofdzakelijk bezighouden met :
a) de groothandel (met inbegrip van de import-export) of de kleinhandel in de hieronder vermelde ontwerpen, zelfs indien zij deze voorwerpen en/of toestellen gewoonlijk bewerken, afwerken, onderhouden, herstellen of plaatsen, voor zover deze ondernemingen niet ressorteren onder het Paritair Subcomité voor de elektriciens : installatie en distributie of onder het Paritair Subcomité voor de edele metalen :
1° materieel voor de burgerlijke bouwkunde en/of voor intern transport,
2° fietsen,
3° landbouwmateriaal, met inbegrip van de landbouwtractoren,
4° elektrische en elektronische toestellen en materieel die specifiek bestemd zijn voor al dan niet gemotoriseerde wegvoertuigen,
5° mechanische, elektrische of elektronische kantoormachines,
6° evenals elk ander voorwerp in metaal en/of mechanisch toestel;
b) de handel in kroonluchters;
c) de handel in sanitair en centrale verwarming zonder plaatsing;
d) de exploitatie, met inbegrip van de herstelling of het onderhoud van verkoopautomaten, biljarten en andere elektrische of elektronische spelen.
e) [1 het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen voor ondernemingen die vallen onder de bevoegdheid van het Paritair Subcomité voor de metaalhandel of voor in het buitenland gevestigde ondernemingen, die een zelfde activiteit uitoefenen zoals bepaald in dit punt, op voorwaarde dat deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit. Onder het verrichten van één of meerdere handelingen met betrekking tot de behandeling of distributie van goederen wordt verstaan : het opslaan, het stouwen, het verzenden, het verpakken of herverpakken in kleinere eenheden, het merken of alle andere activiteiten gericht op de bewaring, de verkoop of de levering van goederen. Het paritair subcomité is niet bevoegd wanneer de onderneming hoofdzakelijk het vervoer voor rekening van derden verricht of wanneer zij valt onder de bevoegdheid van het Paritair Comité voor het havenbedrijf.]1
[1 Het paritair subcomité is niet bevoegd voor de ondernemingen gelijkgesteld met ondernemingen die voor rekening van derden uitsluitend logistieke activiteiten uitoefenen zoals bepaald in het bevoegdheidsgebied van het Paritair Comité voor het vervoer en de logistiek, behalve als deze activiteiten een onlosmakelijk onderdeel vormen van een handelsactiviteit.]1
----------
(1)<KB 2012-10-24/12, art. 1, 008; Inwerkingtreding : 23-12-2012>
```

### joint-committees-royal-decree-1978-07-05 p-99f071de0f1f3e4e2a77b531 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Tekst
```

### joint-committees-royal-decree-1978-07-05 p-c4853f5050fa1c3503282af3 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Artikel 1.Er worden paritaire comités opgericht van werkgevers en werknemers, waarvan de benaming en de bevoegdheid hieronder worden vastgesteld :
§ 1. Voor de werknemers die hoofdzakelijk handarbeid verrichten en hun werkgevers :
1. Paritair Comité voor de metaal-, machine- en elektrische bouw, te weten :
de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastische en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen, technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden (en de ondernemingen waarvan de hoofdactiviteit bestaat uit opslag en/of distributie van grondstoffen, goederen of producten voor rekening van ondernemingen die vallen onder de bevoegdheid van het Paritair Comité voor de metaal-, machine- en elektrische bouw of voor rekening van in het buitenland gevestigde ondernemingen die behoren tot de bedrijfstakken van de vervaardiging van producten van metaal, van machines, apparaten of werktuigen, van elektrische of elektronische apparaten of instrumenten of van transportmiddelen) (wanneer deze logistieke activiteiten een onlosmakelijk onderdeel vormen van een productieactiviteit). <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 1°, 010; Inwerkingtreding : 10-06-2007>
(In tegenstelling tot vorig lid, behoren niet tot het bevoegdheidsgebied van het Paritair Comité voor de metaal-, machine- en elektrische bouw, (...), de ondernemingen die onder de bevoegdheid vallen van het Paritair Comité voor het havenbedrijf, de ondernemingen die als hoofdactiviteit de metaalhandel hebben en de ondernemingen behorend tot het bevoegdheidsgebied van het Paritair Comité van de scheikundige nijverheid en wiens activiteit bestaat in distributie van scheikundige producten.) <KB 2003-01-10/33, art. 1, 008; Inwerkingtreding : 01-02-2003> <KB 2007-05-07/38, art. 1, 2°, 010; Inwerkingtreding : 10-06-2007>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
- ijzer- en staalvormgieterijen;
- draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
- smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
- plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metale ondermatrassen en matrassen;
(- de fabricage en tevens het plaatsen van metalen schrijnwerk , met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;) <KB 1982-05-10/02, art. 1, 003>
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammateriaal;
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriéele fabricages van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriëele technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken , lichte machinebouw;
```

### joint-committees-royal-decree-1978-07-05 p-ab82b7d3c741c795ad0fdce5 (context by lk-109ac083-a305-425a-a366-743a8d0f4081, lk-829e11ce-9176-4798-af73-aefd1c78b54d)

```text
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 1, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrisch materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing, van gloei, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf, geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, electronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen; metaalkleuren, overschilderen en verlakken in de oven; bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine- en elektrische bouw volgens technieken eigen aan de metaalverwerking;
```

### cao-deposit-notice-2023-12-15 p-122d9885c548002599a6d196 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Statuut van de vakbondsafvaardigingen
- vervanging van overeenkomst nummer 172506 van 21/01/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur
- registratienummer : 183585/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Wijziging en coördinatie van de statuten van het fonds voor bestaanszekerheid
- vervanging van overeenkomst nummer 173805 van 23/02/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur
- registratienummer : 183586/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nieuwe arbeidsregelingen
- vervanging van overeenkomst nummer 181239 van 03/07/2023
- geldigheidsduur : van 01/01/2024 tot 30/06/2025
- registratienummer : 183587/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vervoerskosten
```

### cao-deposit-notice-2023-12-15 p-75072585d51f96525ed93e55 (cited by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
- uitvoering van overeenkomst nummer 151392 van 23/04/2019
- vervanging van overeenkomst nummer 174155 van 30/03/2022
- geldigheidsduur : m.i.v. 01/01/2023, voor onbepaalde duur
- registratienummer : 183588/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Werkbaar werk en instroom
- vervanging van overeenkomst nummer 173806 van 23/02/2022
- geldigheidsduur : m.i.v. 01/01/2024, voor onbepaalde duur, behoudens andersluidende bepalingen
- registratienummer : 183589/CO/1490100.
PARITAIR SUBCOMITE VOOR DE ELEKTRICIENS: INSTALLATIE EN DISTRIBUTIE
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 18/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nationaal akkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, behoudens andersluidende bepalingen
- registratienummer : 183590/CO/1490100.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Nationaal akkoord 2023-2024
- geldigheidsduur : van 01/01/2023 tot 31/12/2024, met opzeggingsbeding
- registratienummer : 183591/CO/1420200.
```

### cao-deposit-notice-2023-12-15 p-8d86f2bfe2c0534cf8c4a1f4 (context by lk-109ac083-a305-425a-a366-743a8d0f4081)

```text
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Koopkrachtpremie
- geldigheidsduur : van 01/10/2023 tot 31/12/2024
- registratienummer : 183592/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Vervoerkosten
- vervanging van overeenkomst nummer 173490 van 18/01/2022
- uitvoering van overeenkomst nummer 183591 van 16/10/2023
- geldigheidsduur : m.i.v. 01/11/2023, voor onbepaalde duur
- registratienummer : 183593/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
- onderwerp : Wijziging en coördinatie van de statuten van het sociaal fonds
- vervanging van overeenkomst nummer 177363 van 08/12/2022
- geldigheidsduur : m.i.v. 01/09/2023, voor onbepaalde duur
- registratienummer : 183594/CO/1420200.
PARITAIR SUBCOMITE VOOR DE TERUGWINNING VAN LOMPEN
Collectieve arbeidsovereenkomst gesloten op 16/10/2023, neergelegd op 20/10/2023 en geregistreerd op 07/11/2023.
```

### pc124-cao-2005-12-22-working-time p-1cb175964a2c8a4ba378d5e7 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 53. De in artikel 8 bedoelde wekelijkse Article 53. La répartition de la durée
arbeidsduur mag worden gespreid over de zes hebdomadaire des prestations de travail visée à
dagen van de week volgens een akkoord tussen l'article 8 peut s'effectuer sur les six jours de la
de werkgever en de vakbondsafvaardiging in de semaine de commun accord entre l'employeur et la
volgende gevallen: délégation syndicale dans les cas suivants:
• werken die worden beïnvloed door de getijden; • les travaux subissant l'influence des marées;
• werken die, wegens hun bijzondere aard, on- • les travaux qui, en raison de leur nature
derhevig zijn aan onderbrekingen van verschil- particulière, subissent des interruptions de
lende duur; durée variable;
• werken die worden uitgevoerd door gespeciali- • les travaux effectués par des équipes
seerde ploegen voor het onderhoud en de her- spécialisées chargées de procéder à l'entretien
stelling van bedrijfsmaterieel. et à la réparation du matériel d'entreprise.
Bij ontstentenis van een vakbondsafvaardiging kan A défaut d'une délégation syndicale, la répartition
de spreiding bedoeld in lid 1 gebeuren volgens een visée à l'alinéa 1 e r s'effectue de commun accord
akkoord tussen de werkgever en de arbeider. entre l'employeur et l'ouvrier.
```

### pc124-cao-2005-12-22-working-time p-6a4a6acde2616fc0174c6872 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 54. In akkoord met de arbeider en mits Article 54. Avec l'accord de l'ouvrier et moyennant
machtiging van het Paritair Comité voor het l'autorisation de la Commission paritaire de la
Bouwbedrijf, mag er afgeweken worden van de Construction, il peut être dérogé au repos
verplichte rust op zaterdag voor de arbeider die die obligatoire du samedi pour l'ouvrier au service de
dag ten dienste staat van het cliënteel in de la clientèle ce jour dans les entreprises de négoce
ondernemingen voor de handel in bouwmaterialen. de matériaux de construction.
CAO 22/12/2005 15 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
De aanvraag tôt machtiging moet worden La demande d'autorisation doit être introduite
ingediend bij de voorzitter van net Paritair Comité auprès du président de la Commission paritaire de
voor net Bouwbedrijf door toedoen van een la construction à l'intervention d'une organisation
werkgeversorganisatie die deze collectieve patronale signataire de cette convention collective
arbeidsovereenkomst heeft ondertekend of door de de travail ou directement par l'entreprise
betrokken ondememing rechtstreeks bij middel van intéressée, à l'aide d'un formulaire spécial.
een bijzonder formulier.
De werkman die op zaterdag wordt tewerkgesteld L'ouvrier occupé le samedi a droit à un repos
heeft recht op een inhaalrust waarvan de duur compensatoire d'une durée équivalente aux
gelijk is aan de op zaterdag gepresteerde uren die heures prestées le samedi octroyée un jour fixe
op een vaste dag in de loop van de volgende week dans le courant de la semaine suivante.
wordt toegekend.
```

### pc124-cao-2005-12-22-working-time p-13b09560f1ab1d8787bbded3 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Hoofdstuk 8 - Verlegging van de grenzen Chapitre 8 - Elargissement des limites de
van het begin en het einde van de arbeids- début et de fin de la journée de travail
dag
```

### pc124-cao-2005-12-22-working-time p-5e30c0204028d7a496562ce2 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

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

### pc124-cao-2005-12-22-working-time p-5b4bec81a6f29b54a9e07fb5 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 8. De normale wekelijkse arbeidsduur is Article 8. La durée hebdomadaire normale du
vastgesteld op 40 uren en is verdeeld over de travail est fixée à 40 heures et est répartie sur les
eerste vijf dagen van de week met verplichte rust cinq premiers jours de la semaine avec repos
op zaterdag en op zondag. obligatoire le samedi et le dimanche.
CAO 22/12/2005 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
Hoofdstuk 3 - 9 uren per dag Chapitre 3 - 9 heures par jour.
Uitvoering van artikel 7 van KB nr 213 Mise en œuvre de l'article 7 de l'arrêté
royal n° 213
```

### pc124-cao-2005-12-22-working-time p-ea9a12fc8486400494fa0966 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e)

```text
Artikel 9. Overeenkomstig artikel 7 van koninklijk Article 9. Conformément à l'article 7 de l'arrêté
besluit nr 213 van 26 september 1983 kan de da- royal n° 213 du 26 septembre 1983, la durée du
gelijkse arbeidsduur worden vastgesteld op 9 uren. travail peut être portée à 9 heures par jour.
```

### pc124-cao-2005-12-22-working-time p-f1b48c3367ead4ddac11371f (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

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

### pc124-cao-2005-12-22-working-time p-58aaff95c440fed03e42dc72 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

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

### pc124-cao-2005-12-22-working-time p-a0583a6602a169e2ac122523 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
De Voorzitter van het Paritair Comité voor het Bouwbedrijf
Fonds voor Bestaanszekerheid van de Werklieden uit het Bouwbedrijf
Koningstraat 132 bus 1
1000 Brussel
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-cfa653571ac8d1b9138c018e (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-b705527a45529e9b8f0c366d (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
artikel 28;
Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf; Vu la demande de la Commission paritaire de la construction;
Op de voordracht van Onze Minister van Werk, Sur la proposition de Notre Ministre de l’Emploi,
Hebben Wij besloten en besluiten Wij : Nous avons arrêté et arrêtons :
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-9d7b8f1f72cfec6d4f68f80c (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage Article 1er. Est rendue obligatoire la convention collective de travail
overgenomen collectieve arbeidsovereenkomst van 22 december 2005, du 22 décembre 2005, reprise en annexe, conclue au sein de la
gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de Commission paritaire de la construction, relative à l’organisation du
arbeidstijdorganisatie. temps de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-87feb53f60354fd0b4c92e82 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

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

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-74f189313191ff89daab2d55 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op Article 1 . La présente convention collective de travail s’applique
de werkgevers en de arbeiders van de ondernemingen die onder de aux employeurs et aux ouvriers des entreprises qui ressortissent à la
bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteren. Commission paritaire de la construction.
Onder ″arbeiders″ wordt verstaan : de arbeiders en de arbeidsters. Par ″ouvriers″, on entend : les ouvriers et les ouvrières.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-66a1e38918ef52bef0ce542a (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
Art. 57. De collectieve arbeidsovereenkomst van 5 juli 2001 betref- Art. 57. La convention collective de travail du 5 juillet 2001 portant
fende de organisatie van de sectorale regeling van de flexibele organisation du régime sectoriel de la semaine flexible, prolongée pour
arbeidsweek, verlengd voor een jaar van 1 juli 2005 tot 30 juni 2006 door une durée d’un an du 1er juillet 2005 au 30 juin 2006, par la convention
de collectieve arbeidsovereenkomst van 24 juni 2005, wordt opgeheven collective de travail du 24 juin 2005 est abrogée à la date d’entrée en
op de datum van inwerkingtreding van deze collectieve arbeidsover- vigueur de la présente convention collective de travail.
eenkomst.
Zij blijft evenwel van toepassing tijdens de geldigheidsduur tot Elle reste toutefois d’application pendant la durée de validité
31 december 2007 voor alle goedgekeurde toetredingen die vóór jusqu’au 31 décembre 2007 pour toutes les adhésions approuvées qui
2 december 2005 werden ingediend. ont été introduites avant le 2 décembre 2005.
Het verlengen van een toetredingsakte of collectieve toetredingsover- La prolongation d’un acte ou d’une convention collective d’adhésion
eenkomst gebeurt overeenkomstig de bepalingen van deze collectieve s’effectue conformément aux dispositions de cette convention collective
arbeidsovereenkomst. de travail.
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-5c09db3f4534820de13fceff (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
Art. 58. Deze collectieve arbeidsovereenkomst treedt in werking op Art. 58. La présente convention collective de travail entre en vigueur
1 januari 2006. Zij wordt gesloten voor een onbepaalde tijd. le 1er janvier 2006. Elle est conclue pour une durée indéterminée.
Zij kan worden opgezegd door één van de partijen met een Elle peut être dénoncée par chacune des parties moyennant un
opzegtermijn van zes maanden betekend bij een ter post aangetekende préavis de six mois notifié par lettre recommandée adressée au
brief gericht aan de voorzitter van het Paritair Comité voor het président de la Commission paritaire de la construction.
bouwbedrijf.
Gezien om te worden gevoegd bij het koninklijk besluit van Vu pour être annexé à l’arrêté royal du 24 septembre 2006.
24 september 2006.
De Minister van Werk, Le Ministre de l’Emploi,
P. VANVELTHOVEN P. VANVELTHOVEN
72208 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72209
72210 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72211
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72212 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72213
72214 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
```

### pc124-cao-2005-12-22-working-time-binding-royal-decree-2006-09-24 p-3edf293105fda25cbf24b70d (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72215
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72216 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72217
72218 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72219
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72220 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72221
72222 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72223
Gezien om te worden gevoegd bij het koninklijk besluit van 24 september 2006.
De Minister van Werk,
P. VANVELTHOVEN
72224 BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE
BELGISCH STAATSBLAD — 15.12.2006 − Ed. 2 — MONITEUR BELGE 72225
```

### collective-agreements-act-1968 p-a7ce1092ff0d21bb87c13459 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
Art. 30. Het beschikkend gedeelte van de algemeen verbindend verklaarde overeenkomst wordt als bijlage bij het koninklijk besluit tot algemeen verbindend verklaring in het Belgisch Staatsblad bekendgemaakt.
Wanneer de overeenkomst in een taal is gesteld, geschiedt de bekendmaking ervan evenwel in het Nederlands en in het Frans.
```

### collective-agreements-act-1968 p-577d811dd337a771f8867700 (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-cda80e0d-c449-44a2-8530-05d4cb8c3912, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94, lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Art. 31. De algemeen verbindend verklaarde overeenkomst is bindend voor alle werkgevers en werknemers die behoren tot het ressort van het paritair orgaan en voor zover zij vallen onder de werkingssfeer zoals deze in de overeenkomst is bepaald.
```

### collective-agreements-act-1968 p-0bdd4ed71d11f396d4bbc92d (cited by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-cda80e0d-c449-44a2-8530-05d4cb8c3912, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94, lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Art. 32. Het koninklijk besluit tot algemeen verbindend verklaring heeft uitwerking met ingang van de datum waarop de overeenkomst in werking treedt. Het kan evenwel nooit meer dan één jaar vóór de bekendmaking ervan terugwerken.
```

### collective-agreements-act-1968 p-6f9801d9ef90a1d85a94b6e4 (context by lk-292aa63b-f3f3-44cf-910e-240daf39896e, lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd, lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-cda80e0d-c449-44a2-8530-05d4cb8c3912, lk-d22cf733-6e6a-4910-9623-c402562fd82d, lk-dde67007-33be-4bfe-95bd-877b9ddb3d94, lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Art. 33. Het koninklijk besluit tot algemeen verbindend verklaring van een overeenkomst voor bepaalde tijd houdt op uitwerking te hebben bij het verstrijken van die tijd.
Wanneer een overeenkomst voor onbepaalde tijd of voor bepaalde tijd met verlengingsbeding regelmatig wordt opgezegd, heft de Koning het besluit tot algemeen verbindend verklaring op met ingang van de datum waarop de overeenkomst een einde neemt.
```

### joint-committees-royal-decree-1978-07-05 p-cd252bf94ee90b30bcd5f586 (cited by lk-829e11ce-9176-4798-af73-aefd1c78b54d)

```text
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [1 wapens en munitie]1;
_ studiebureaus betreffende voornoemde bedrijfssectors.
(de ondernemingen, met uitzondering van deze die ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
- het verhuren van diensten en/of materieel voor het uitvoeren van allerlei hijswerken;
- het uitvoeren van allerlei hijswerken.) <KB 1991-12-12/32, art. 1, 005; Inwerkingtreding : 30-12-1991>
(2. Paritair Comité voor de scheikundige nijverheid te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de apotheken en de tarificatiediensten of onder het Paritair Comité voor de groothandelaars-verdelers in geneesmiddelen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.) <KB 1981-06-05/02, art. 1, 002>
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden :
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle chemische produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische chemie : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie, elektrothermie;
_ organische chemie en petrochemie;
_ produktie, synthese, biosynthese, cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde, met inbegrip van de produktie tegen maakloon en de verpakking;
```

### joint-committees-royal-decree-1978-07-05 p-c93f1bff823d20c04497c800 (cited by lk-829e11ce-9176-4798-af73-aefd1c78b54d)

```text
_ produktie van pesticiden, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten, verglaasde brandverf;
_ verf, vernis, email, plamuur, stopverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen, produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences, additieprodukten voor de menselijke voeding en voor het veevoeder, voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwater, kosmetische produkten, produkten voor de hygiëne en toiletprodukten, met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, logen, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen, kleefmiddelen;
_ kruit, springstoffen, vuurwerk, met inbegrip van de bijbenodigdheden, lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen, met inbegrip van de cellulosederivaten, doch met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden, zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en de verontreiniging;
```

### joint-committees-royal-decree-1978-07-05 p-33c70f62a610c81af3733292 (context by lk-829e11ce-9176-4798-af73-aefd1c78b54d)

```text
_ de studiebureaus die materies behandelen welke verband houden met de chemische nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, exclusief de centrales die energie voortbrengen;
_ chemische technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-chemische en/of chemische procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
(_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage in hoofdzaak , van kunstbloemen in plastiek;) <KB 1981-06-05/02, art. 2, 002>
_ reinigen van opslagtanks door fysico-chemische en/of chemische procédés.
(_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 3, 002>
§ 2. Voor de werknemers die hoofdzakelijk hoofdarbeid verrichten en hun werkgevers.
1. (Paritair Comité voor de bedienden der metaalfabrikatennijverheid, te weten: de ondernemingen welke hoofdzakelijk elementen in ijzerhoudend en non-ferrometaal, edelmetaal, thermoplastisch en thermoverhardende kunststoffen of hieruit samengestelde materialen en in elke andere vervangingsstof fabriceren, verwerken, bewerken, ineenzetten of slechts één dezer verrichtingen uitvoeren wanneer de aanwending van deze materialen technieken of kennis vereist eigen aan de metaal-, machine- en elektrische bouw, alsook de studiebureaus die hiermee verband houden, exclusief de personen en organismen die ressorteren onder het Paritair Comité voor de erkende controleorganismen.
De volgende bedrijfssectors worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden:
_ ijzer- en staalvormgieterijen;
_ draadtrekkerij, metaaltrekkerij, koudwalsen, profileren, kalanderen en de technieken die eraan verwant zijn;
_ smeden, persen, indrijven van grote stukken, vormgeving na verwarming, en aanverwante bedrijven waaronder profielijzers, kettingen en buizen, de ongelaste stalen buizen uitgezonderd;
_ plaatijzerbewerking en verschillende fabricages, zoals lichte en zware verpakkingen, plaatijzeren artikelen met industriële of niet-industriële bestemming, huishoudelijke toestellen, onderdelen voor het bouwbedrijf, metalen schrijnwerk, metalen meubelen, bedden, metalen ondermatrassen en matrassen;
_ de fabricage en tevens het plaatsen van metalen schrijnwerk, met uitzondering van de ondernemingen die met eigen personeel de plaatsing van meer dan de helft van hun jaarlijkse productie verrichten en op voorwaarde dat die plaatsing op de werven meer dan 35 pct. van de door het geheel van de werklieden van de onderneming gewerkte uren vereist;
_ bouw, montage en controle van bruggen, gebinten en liften;
_ ketelmakerij en ketels;
_ bouw van schepen en boten en de herstelling van zee- en binnenschepen, (...) <KB 1995-09-19/32, art. 4, 007; Inwerkingtreding : 27-10-1995>
_ spoorweg- en trammaterieel;
```

### joint-committees-royal-decree-1978-07-05 p-7261c85e9c68e6560900f98c (cited by lk-829e11ce-9176-4798-af73-aefd1c78b54d)

```text
_ stikstofhoudende meststoffen en produkten evenals de ervan afgeleide produkten;
_ elektrochemie en elektrothermie;
_ organische scheikunde en petrochemie;
_ produktie, synthese, biosynthese en cultuur van werkende stoffen voor therapeutisch gebruik;
_ produktie van geneesmiddelen voor de mensen- en dierengeneeskunde met inbegrip van de produktie tegen maakloon en van de verpakking;
_ produktie van pesticiden met inbegrip van de produktie tegen maakloon en van de verpakking;
_ kleurstoffen, pigmenten en verglaasde brandverf;
_ verf, vernis, email, plamuur, stofverf, drukinkt, afdichtingsmassa's, produkten voor de bescherming van hout en van metalen en produkten voor het bouwbedrijf;
_ vluchtige oliën, extracten, aromaten, essences en additieprodukten voor de menselijke voeding en voor het veevoeder voor zover zij het aanwenden van een scheikundig procédé noodzaken;
_ reukwerk, extracten van toiletwaters, kosmetische produkten, produkten voor de hygiëne en toiletprodukten met inbegrip van de produktie tegen maakloon en van de verpakking;
_ zeep, tensioactieva, reinigingsmiddelen, waspoeders, huishoud- en onderhoudsprodukten;
_ lijm, gelatine, hechtingsmiddelen en kleefmiddelen;
_ kruit, springstoffen, vuurwerk met inbegrip van de bijbenodigdheden en lucifers;
_ fotografische produkten en produkten voor films, lichtgevoelige oppervlakten, beeld- en klankdragers;
_ produktie van kunstmatige en synthetische plastische stoffen met inbegrip van de cellulosederivaten, maar met uitzondering van kunstmatige en synthetische vezels;
_ produktie van synthetische rubber, de vulkanisatie en het verzolen van autobanden zo deze activiteiten niet geintegreerd zijn in een garagebedrijf;
_ verwerking en bewerking van natuurlijk en synthetisch rubber en van de verbindingen ervan met de plastische stoffen;
_ distillatie van hout;
_ distillatie van steenkolenteer en van de derivaten van de carbonisatie van steenkolen;
_ verwerking van vetstoffen, andere dan voedingsstoffen;
```

### joint-committees-royal-decree-1978-07-05 p-13e62444c095453b7a842f99 (cited by lk-829e11ce-9176-4798-af73-aefd1c78b54d)

```text
_ samengeperste, vloeibaar gemaakte en opgeloste gassen, met uitzondering van petroleumprodukten;
_ kantoorprodukten en -benodigdheden;
_ extractie van plantaardige en dierlijke derivaten;
_ fabricage van minerale oliën en vetten, met uitzondering van de bedrijven welke onder de bevoegdheid van het Paritair Comité voor de petroleumnijverheid en -handel ressorteren;
_ laboratoria voor industriële analyse van produkten, van de hinder en van de verontreiniging;
_ de studiebureaus die materies behandelen welke verband houden met de scheikundige nijverheid;
_ alle toepassingen en afgeleide produkten van de kernnijverheid, de centrales die energie voortbrengen uitgezonderd;
_ scheikundige technologie;
_ exploitatie, industriële behandeling en terugwinning van afvalstoffen, nevenprodukten en bezinksels door fysico-scheikundige en/of scheikundige procédés;
_ verpakking in aërosols van produkten die niet voor de voeding bestemd zijn;
_ verwerking en/of bewerking van kunstmatige en synthetische plastische stoffen, met inbegrip van de fabricage, in hoofdzaak, van kunstbloemen in plastiek;
_ reinigen van opslagtanks door fysico-scheikundige en/of scheikundige procédés;
_ latexeren, voor zover deze activiteit niet vermeld is onder een ander paritair comité, het Aanvullend Paritair Comité voor de werklieden uitgezonderd.) <KB 1981-06-05/02, art. 4, 002>
----------
(1)<KB 2014-07-21/07, art. 1, 012; Inwerkingtreding : 15-08-2014>
(2)<KB 2015-02-26/16, art. 1, 013; Inwerkingtreding : 15-08-2014>
```

### joint-committees-royal-decree-1978-07-05 p-64d886f52bb30a8074e1d8a5 (context by lk-829e11ce-9176-4798-af73-aefd1c78b54d)

```text
Art. 2.Het aantal leden van de hierna opgesomde paritaire comités wordt als volgt vastgesteld :
1. [1 Het Paritair Comité voor de metaal-, machine- en elektrische bouw bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.]1
2. Het Paritair Comité voor de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
3. Het Paritair Comité voor de bedienden der metaalfabrikaten-nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
4. Het Paritair Comité voor de bedienden uit de scheikundige nijverheid bestaat uit tweeëntwintig gewone en tweeëntwintig plaatsvervangende leden.
----------
(1)<KB 2005-07-04/35, art. 1, 009; Inwerkingtreding : 06-12-2005>
```

### joint-committees-royal-decree-1978-07-05 p-2d256f3b52ab01cb9aee596a (cited by lk-829e11ce-9176-4798-af73-aefd1c78b54d)

```text
_ ritssluitingen;
_ metalen speelgoed;
_ fabricage van muziekinstrumenten;
_ galvanisatie, vernikkelen, chromeren, polijsten, emailleren, schilderen van machines, metalen stukken of elementen, metaalkleuren, overschilderen en verlakken in de oven, bedekken van metaal door indompeling, omvlechten, plastificeren en de technieken die daarvan zijn afgeleid;
_ verwerking en/of bewerking van plastische stoffen en aanverwante materialen voor het vervaardigen van produkten voor de metaal-, machine en elektrische bouw volgens technieken eigen aan de metaalverwerking;
_ fabricage van gewapende plastiek;
_ fabricage van elementen voor verluchtings- en luchtbehandelingsinstallaties;
_ installaties voor waterbehandeling, inbegrepen de waterzuiveringsinstallaties (het elektromechanisch gedeelte);
_ installaties voor afvalbehandeling (het elektromechanisch gedeelte);
_ industriële uurwerkmakerij en goudsmederij;
_ [2 wapens en munitie]2;
_ studiebureaus betreffende voornoemde bedrijfssectoren). <KB 1987-03-23/30, art. 1, 004; Inwerkingtreding : 25-04-1987>
(de ondernemingen, met uitzondering van die waarvan de arbeiders ressorteren onder het Paritair Comité voor het bouwbedrijf, waarvan de hoofdactiviteit bestaat uit :
_ het verhuren van diensten en/of matrieel voor het uitvoeren van allerlei hijswerken;
_ het uitvoeren van allerlei hijswerken.) <KB 1992-01-08/34, art. 1, 006; Inwerkingtreding : 31-01-1992>
(2. Paritair Comité voor de bedienden uit de scheikundige nijverheid, te weten :
met uitzondering van de ondernemingen die ressorteren onder het Paritair Comité voor de grote kleinhandelszaken, het Paritair Comité voor de warenhuizen, of het Paritair Comité voor de levensmiddelenbedrijven met talrijke bijhuizen, de ondernemingen die voor eigen rekening of voor rekening van derden zich bezighouden met de produktie, de verwerking, de bewerking, de verpakking, de handel en de distributie van scheikundige produkten, geneesmiddelen voor mens of dier uitgesloten, alsmede met de produktie van synthetische produkten en de verwerking en bewerking van deze produkten wanneer geen aan een andere bedrijfstak eigen techniek of vakkundigheid noodzakelijk is, alsook de studiebureaus die hiermee verband houden.
De volgende bedrijfssectoren worden bij wijze van voorbeeld geacht aan deze definitie te beantwoorden;
_ fabricage, verwerking, bewerking, verpakking en opslaan van alle scheikundige produkten, inbegrepen deze bekomen door het vergassen;
_ anorganische scheikunde : elementen, zuren, zouten en basen, anorganische meststoffen, alkaliën en hun derivaten;
```

### joint-committees-royal-decree-1978-07-05 p-2155914f90f631dbfe8fa142 (context by lk-829e11ce-9176-4798-af73-aefd1c78b54d)

```text
_ auto's, fietsen, vliegwezen en aanverwante bedrijven, waaronder de industriële fabricage van koetswerk, caravans, aanhangwagens en opleggers, alsmede de kinderwagens; de industriële fabricage veronderstelt de toepassing van industriële technieken zoals de produktie aan de lopende band of in serie, met uitsluiting van kleine series of buiten series, en in tegenstelling met de ambachtelijke technieken;
_ drijfkrachtmachines, pneumatische en hydraulische machines, compressors, pompen, ventilators, werktuigmachines, textielmachines, machines en werktuigen voor het vormen van thermoplastische en thermohardende kunststoffen of hieruit samengestelde materialen, diverse machines en al de onderdelen ervan, gereedschap;
_ diverse mechaniekconstructies zoals voor raderwerk, kranenmakerij, algemene mechaniek, bandwerk;
_ hef-, behandeling- en weegtoestellen;
_ machines, toestellen en installaties voor verschillende nijverheidstakken, lichte machinebouw;
_ materieel voor landbouw, tuinbouw en veeteelt;
_ (herstellen, onderhouden en controle van machines, apparaten, installaties en voertuigen voortgebracht door ondernemingen die afhangen van de metaal-, machine- en elektrische bouw, met uitzondering van die welke ressorteren onder het Paritair Comité voor het garagebedrijf of het Paritair Comité voor de handelsluchtvaart); <KB 2008-02-10/32, art. 2, 011; Inwerkingtreding : 28-02-2008>
_ werken voor verbetering;
_ revisie van benzine- en dieselmotoren;
_ messenmakerij;
_ kroonluchterfabricage;
_ fabricage van alle verlichtings- en signalisatieapparatuur, inclusief hun plaatsing wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk vervaardigt;
_ industrieel elektrische materieel, klein installatiematerieel, elektrische huishoudtoestellen, fabricage, zonder plaatsing van gloei-, fluor-, neon-, kwikdamp- en straallampen, lampbuizen en andere lampen;
_ het aanleggen van elektrische installaties, met inbegrip van de neonisten, wanneer de onderneming het materieel dat zij installeert zelf geheel of gedeeltelijk industrieel vervaardigt;
_ batterijen, accumulatoren;
_ telecommunicaties, elektronica voor industrieel of algemeen gebruik;
_ radio- en televisietoestellen en de onderdelen ervan;
_ meet- en laboratoriumtoestellen en soortgelijke toestellen;
_ optiektoestellen;
_ speciale medische uitrustingen, met uitzondering van die welke ressorteren onder het Paritair Comité voor de scheikundige nijverheid;
```

### labour-act-1971 p-0f2c99baac6e50da0355314b (cited by lk-82b534c6-49a5-4a90-9712-baf863dd9de5, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 38quater. <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998> § 1. De werknemers mogen niet zonder onderbreking werken gedurende meer dan zes uren.
De bepalingen van dit artikel doen geen afbreuk aan de toepassing van artikel 34.
§ 2. Wanneer de arbeidstijd zes uren overschrijdt, wordt aan de werknemer een pauze toegekend. De duur en de nadere regelen voor toekenning van deze pauze worden vastgesteld bij collectieve arbeidsovereenkomst gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités of door de Koning voor de werkgevers die niet onder het toepassingsgebied vallen van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités.
§ 3. Bij ontstentenis van een collectieve arbeidsovereenkomst gesloten in toepassing van § 2 of van een koninklijk besluit, wordt aan de werknemer minstens een kwartier pauze toegekend ten laatste op het ogenblik waarop de duur der prestaties 6 uren bereikt.
§ 4. Er kan worden afgeweken van de verplichtingen opgelegd door de bepalingen van dit artikel in geval van arbeid om het hoofd te bieden aan een voorgekomen of dreigend ongeval.
HOOFDSTUK IV. - Moederschapsbescherming.
```

### labour-act-1971 p-f5afdba6443e432595376d7d (cited by lk-82b534c6-49a5-4a90-9712-baf863dd9de5, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c; excerpt; retrieve the complete passage with source.passages)

```text
Art. 39.<W 2004-07-09/30, art. 289, 023; Inwerkingtreding : 01-07-2004; zie ook W 2004-07-09/30, art. 290> Op verzoek van de werkneemster moet de werkgever haar verlof geven ten vroegste vanaf de zesde week vóór de vermoedelijke datum van de bevalling of vanaf de achtste week vóór deze datum wanneer de geboorte van een meerling wordt verwacht. De werkneemster bezorgt hem ten laatste zeven weken vóór de vermoedelijke datum van de bevalling of negen weken vóór deze datum wanneer de geboorte van een meerling wordt verwacht, een geneeskundig voorschrift waaruit deze datum blijkt. Zo de bevalling eerst plaats heeft na de door de geneesheer voorziene datum, wordt het verlof tot de werkelijke datum van de bevalling verlengd.
[1 De werkneemster mag geen arbeid verrichten vanaf de zevende dag die de vermoedelijke datum van de bevalling voorafgaat tot het verstrijken van een periode van negen weken die begint te lopen op de dag van de bevalling. De periode van negen weken begint te lopen de dag na de dag van de bevalling wanneer de werkneemster de arbeid nog heeft aangevat op de dag van de bevalling.]1 [5 Wanneer de werkneemster bevalt van een levenloos kind, wordt de arbeidsonderbreking toegekend op voorwaarde dat de zwangerschap minimaal honderdtachtig dagen heeft geduurd te rekenen van de verwekking.]5
Op haar verzoek wordt de arbeidsonderbreking na de negende week verlengd met een periode waarvan de duur gelijk is aan de duur van de periode waarin zij verder gearbeid heeft vanaf de zesde week vóór de werkelijke datum van de bevalling of vanaf de achtste week wanneer de geboorte van een meerling wordt verwacht. Deze periode wordt, bij vroeggeboorte, verminderd met de dagen waarop arbeid verricht werd tijdens de periode van zeven dagen die de bevalling voorafgaat. [4 De Koning kan de periodes bepalen die met periodes van arbeid kunnen worden gelijkgesteld met het oog op de verlenging van de arbeidsonderbreking.]4 (Wanneer de werkneemster de arbeidsonderbreking na de negende week met ten minste twee weken kan verlengen, kunnen de laatste twee weken van de postnatale rustperiode op haar verzoek worden omgezet in verlofdagen van postnatale rust. De werkgever moet deze periode, in functie van het aantal dagen voorzien in het werkrooster van de werkneemster, omzetten in verlofdagen van postnatale rust. De werkneemster moet deze verlofdagen van postnatale rust opnemen volgens een planning die door haar wordt vastgesteld, binnen acht weken te rekenen vanaf het einde van de ononderbroken periode van postnatale rust. De Koning kan de nadere regels van de wijze waarop de werkneemster haar werkgever verwittigt van de omzetting en de planning bepalen en kan andere wijzen van omzetting uitwerken.) <W 2008-12-22/32, art. 129, 027; Inwerkingtreding : 01-04-2009; zie ook art. 132>
[6 ...]6
Ingeval van geboorte van een meerling, wordt op verzoek van de werkneemster de periode van arbeidsonderbreking na de negende week, eventueel verlengd overeenkomstig het bepaalde (in het derde en het vierde lid), verlengd met een periode van (maximaal) twee weken. <W 2006-07-20/39, art. 271, 2°, 026; Inwerkingtreding : 01-09-2006>
Wanneer het pasgeboren kind na de eerste zeven dagen te rekenen vanaf zijn geboorte in de verplegingsinrichting moet opgenomen blijven, kan op verzoek van de werkneemster de postnatale rustperiode verlengd worden met een duur gelijk aan de periode dat haar kind na die eerste zeven dagen in de verplegingsinrichting opgenomen blijft. De duur van deze verlenging mag vierentwintig weken niet overschrijden. Met dat doel bezorgt de werkneemster aan haar werkgever :
a) bij het einde van de postnatale rustperiode, een getuigschrift van de verplegingsinrichting waaruit blijkt dat het pasgeboren kind in de verplegingsinrichting opgenomen blijft na de eerste zeven dagen vanaf zijn geboorte en met vermelding van de duur van de opname;
b) in voorkomend geval een nieuw getuigschrift van de verplegingsinrichting bij het einde van de verlenging die voortvloeit uit het bepaalde in dit lid waaruit blijkt dat tijdens deze verlenging het pasgeboren kind de verplegingsinrichting nog niet heeft mogen verlaten en met vermelding van de duur van de opname.
[2 [4 De Koning bepaalt de duur alsmede de voorwaarden en de nadere regels waaronder, in geval van overlijden of hospitalisatie van de moeder, de schorsing van de uitvoering van de arbeidsovereenkomst of de afwezigheden bedoeld in dit artikel, worden omgezet in een verlof voor de werknemer die [7 de vader of de meemoeder]7 is of die voldoet aan de in artikel 30, § 2, [7 eerste tot zevende lid]7, van de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten bepaalde voorwaarden. De Koning kan in geval van omzetting van het moederschapsverlof een andere werknemer gelijkstellen met de werknemer die [7 de vader of de meemoeder]7 is.]4]2
[3 [4 Vanaf het ogenblik dat de werknemer zijn werkgever in kennis stelt van de omzetting van het moeder-schapsverlof, mag hij niet door de werkgever worden ontslagen totdat een periode van een maand is verstreken 
[... 2 characters]
e ingaat op het einde van het verlof, behalve om redenen die vreemd zijn aan dit verlof.]4
De werkgever draagt de bewijslast van deze redenen. [7 Op verzoek van de werknemer stelt de werkgever hem schriftelijk in kennis van deze redenen.]7
Indien de reden die wordt aangehaald ter staving van het ontslag, niet beantwoordt aan de voorschriften vermeld in het achtste lid of bij ontstentenis van een reden, zal de werkgever aan de werknemer een forfaitaire vergoeding betalen welke gelijk is aan het brutoloon voor zes maanden, onverminderd de vergoedingen, aan de werknemer verschuldigd in geval van verbreking van de arbeidsovereenkomst.
De Koning bepaalt de gevallen waarin de in het vorige lid bedoelde vergoeding niet verschuldigd is.]3
[7 Voor de toepassing van het zevende tot het tiende lid wordt gelijkgesteld met een ontslag door de werkgever tijdens de periode van bescherming zoals bedoeld in het zevende lid, elke handeling van de werkgever na afloop van deze periode die ertoe strekt eenzijdig een einde te maken aan de dienstbetrekking en waarvoor tijdens deze periode enige voorbereiding werd getroffen. Onder het treffen van enige voorbereiding wordt eveneens begrepen, het nemen van de ontslagbeslissing.]7
----------
(1)<W 2009-05-06/03, art. 53, 028; Inwerkingtreding : 01-03-2009>
(2)<W 2011-04-13/09, art. 4, 032; Inwerkingtreding : 20-05-2011>
(3)<W 2011-06-11/16, art. 2, 033; Inwerkingtreding : 30-07-2011>
(4)<W 2014-04-25/77, art. 12, 036; Inwerkingtreding : 16-06-2014>
(5)<W 2018-12-19/31, art. 2, 042; Inwerkingtreding : 31-03-2019>
```

### labour-act-1971 p-d9190caa9eae66e3b8b1bee8 (context by lk-82b534c6-49a5-4a90-9712-baf863dd9de5)

```text
(6)<W 2020-06-12/06, art. 3, 043; Inwerkingtreding : 01-03-2020>
(7)<W 2022-10-07/08, art. 3, 046; Inwerkingtreding : 10-11-2022>
```

### nar-cao-164-bicycle p-dfb8e7d7d4c0d47a691f208f (context by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd)

```text
Artikel 9
De interprofessionele organisaties die deze collectieve arbeidsover-
eenkomst ondertekenen, verbinden zich ertoe in de tweede helft van het jaar 2024 een eerste
evaluatie aan te vatten van de tenuitvoerlegging van de bepalingen van deze collectieve ar-
beidsovereenkomst.
Commentaar
Deze evaluatie heeft betrekking op de tenuitvoerlegging van de be-
palingen van deze collectieve arbeidsovereenkomst, en met name op de invloed ervan op het
vlak van de bevordering van het gebruik van de fiets voor het woon-werkverkeer, op de ge-
zondheid van de werknemers en op het aantal ongevallen op weg naar het werk en de ernst
daarvan, evenals op de door de regering geplande compensatiemaatregelen.
HOOFDSTUK IX – SLOTBEPALINGEN
```

### nar-cao-164-bicycle p-a18fc40941859168a257ac1b (cited by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd)

```text
Artikel 10
Deze collectieve arbeidsovereenkomst wordt gesloten voor onbe-
paalde tijd.
cao nr. 164
-7-
Ze treedt in werking op 1 mei 2023.
Ze kan op verzoek van de meest gerede ondertekenende partij wor-
den herzien of opgezegd, met inachtneming van een opzeggingstermijn van zes maanden.
De organisatie die het initiatief tot herziening of opzegging neemt,
moet in een gewone brief aan de voorzitter van de Nationale Arbeidsraad de redenen ervan
aangeven en amendementsvoorstellen indienen; de andere organisaties verbinden zich ertoe
die binnen een maand na ontvangst ervan, in de Nationale Arbeidsraad te bespreken.
Gedaan te Brussel, op vierentwintig januari tweeduizend drieën-
twintig.
Voor het Verbond van Belgische Ondernemingen
M.-N. VANDERHOVEN
Voor de Unie van Zelfstandige Ondernemers en “l’Union des Classes moyennes”, organisaties
voorgedragen door de Hoge Raad voor de Zelfstandigen en de Kleine en Middelgrote Onder-
nemingen
P. VAN WALLEGHEM
```

### nar-cao-164-bicycle p-dbc2d4f4cd65052ff1ba1273 (context by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd)

```text
Voor de Boerenbond, "la Fédération wallonne de l'Agriculture"
C. BOTTERMAN
Voor de Unie van socialprofitondernemingen
M. SAYGIN
cao nr. 164
-8-
Voor het Algemeen Christelijk Vakverbond van België
P. VAN den BERGH
Voor het Algemeen Belgisch Vakverbond
M. ULENS
Voor de Algemene Centrale der Liberale Vakbonden van België
O. VALENTIN
x x x
Gelet op artikel 28 van de wet van 5 december 1968 betreffende de
collectieve arbeidsovereenkomsten en de paritaire comités, vraagt de Nationale Arbeidsraad
dat deze overeenkomst bij koninklijk besluit algemeen verbindend wordt verklaard.
-------------------------
cao nr. 164
```

### nar-cao-table-2026-04 p-482137d899c15f3fdcd0e7d8 (context by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd)

```text
beroep en 35 jaar beroepsverleden aantonen, die een lange
loopbaan hebben, of die tewerkgesteld waren in een onderneming
in moeilijkheden of in herstructurering
156 15.07.2021 Cao tot vaststelling, voor 2021 en 2022, van het interprofessioneel 26.08.2021 Algemeen verbindend verklaard bij KB van 16
kader voor de aanpassing naar 55 jaar van de leeftijdsgrens, wat de september 2021 (BS van 28 oktober 2021)
toegang tot het recht op uitkeringen voor een landingsbaan betreft,
voor werknemers met een lange loopbaan, zwaar beroep of uit een
onderneming in moeilijkheden of herstructurering
157 15.07.2021 Cao tot vaststelling, van 1 januari 2023 tot 30 juni 2023, van het 26.08.2021 Algemeen verbindend verklaard bij KB van 16
interprofessioneel kader voor de aanpassing naar 55 jaar van de september 2021 (BS van 28 oktober 2021)
leeftijdsgrens, wat de toegang tot het recht op uitkeringen voor een
landingsbaan betreft, voor werknemers met een lange loopbaan,
die een zwaar beroep uitoefenen of tewerkgesteld zijn in een
onderneming in moeilijkheden of herstructurering
158 15.07.2021 Cao tot toewijzing van een deel van de loonmarge aan het 30.08.2021 Algemeen verbindend verklaard bij KB van 16
wegwerken van het onderscheid tussen arbeiders en bedienden september 2021 (BS van 4 oktober 2021)
inzake aanvullende pensioenen
61.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
```

### nar-cao-table-2026-04 p-5cfe90c14dd0bc08166ad85e (cited by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd)

```text
159 15.07.2021 Cao tot vaststelling van een regeling van volledige schorsing van 30.08.2021 Algemeen verbindend verklaard bij KB van 16
de uitvoering van de arbeidsovereenkomst en/of een regeling van september 2021 (BS van 4 oktober 2021)
gedeeltelijke arbeid bij gebrek aan werk wegens economische
oorzaken voor bedienden als gevolg van de sociaaleconomische
toestand ten gevolge van de coronacrisis
160 19.11.2021 Cao houdende invoering van een gerechtvaardigde afwezigheid 30.11.2021 Algemeen verbindend verklaard bij KB van 23
van het werk voor een Covid-19-test op basis van de Self december 2021 (BS van 25 maart 2022)
Assessment Testing Tool
161 27.09.2022 Cao betreffende het recht om een vorm van werk met meer 19.10.2022 Algemeen verbindend verklaard bij KB van 7
voorspelbare en zekere arbeidsvoorwaarden te vragen november 2022 (BS van 19 december 2022)
162 27.09.2022 Cao tot invoering van een recht om een flexibele werkregeling aan 19.10.2022 Algemeen verbindend verklaard bij KB van 7
te vragen november 2022 (BS van 19 december 2022)
162/1 24.01.2023 Cao tot wijziging van de cao nr. 162 van 27 september 2022 tot 09.02.2023 Algemeen verbindend verklaard bij KB van 7
invoering van een recht om een flexibele werkregeling aan te april 2023 (BS van 19 mei 2023)
vragen
163 24.01.2023 Cao tot invoering van een kader gericht op de harmonisering van 09.02.2023 Algemeen verbindend verklaard bij KB van 7
de aanvullende pensioenen tussen arbeiders en bedienden in april 2023 (BS van 19 mei 2023)
sectoren met meerdere spiegel-paritairecomites en de onder hen
ressorterende ondernemingen
164 24.01.2023 Cao betreffende de tegemoetkoming van de werkgever voor de 09.02.2023 Algemeen verbindend verklaard bij KB van 7
```

### nar-cao-table-2026-04 p-af8b63a82e21d27574bbec81 (cited by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd)

```text
verplaatsingen per fiets van de werknemer tussen zijn woonplaats april 2023 (BS van 19 mei 2023)
en zijn plaats van tewerkstelling
62.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
165 30.05.2023 Cao tot vaststelling, voor de periode van 1 juli 2023 tot 30 juni 21.06.2023 Algemeen verbindend verklaard bij KB van 5
2025, van de voorwaarden voor de toekenning van een juli 2023 (BS van 25 juli 2023)
bedrijfstoeslag in het kader van de werkloosheid met
bedrijfstoeslag voor sommige oudere mindervalide werknemers en
werknemers met ernstige lichamelijke problemen, indien zij
worden ontslagen
166 30.05.2023 Cao tot vaststelling, voor de periode van 1 juli 2023 tot 30 juni 21.06.2023 Algemeen verbindend verklaard bij KB van 5
2025, van de voorwaarden voor de toekenning van een juli 2023 (BS van 8 augustus 2023)
bedrijfstoeslag in het kader van het stelsel van werkloosheid met
bedrijfstoeslag voor sommige oudere werknemers die worden
ontslagen en die 20 jaar hebben gewerkt in een regeling van
nachtarbeid, die hebben gewerkt in een zwaar beroep of die hebben
gewerkt in het bouwbedrijf en arbeidsongeschikt zijn
167 30.05.2023 Cao tot invoering, voor de periode van 1 juli 2023 tot 30 juni 2025, 21.06.2023 Algemeen verbindend verklaard bij KB van 5
van een stelsel van bedrijfstoeslag voor sommige oudere juli 2023 (BS van 14 juli 2023)
```

### nar-cao-table-2026-04 p-64ea0d627b2b73178a3740d5 (context by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd)

```text
werknemers met een lange loopbaan die worden ontslagen
168 30.05.2023 Cao tot vaststelling, voor de periode van 1 juli 2023 tot 31 21.06.2023 Algemeen verbindend verklaard bij KB van 5
december 2024, van de voorwaarden voor de toekenning van de juli 2023 (BS van 4 augustus 2023)
vrijstelling van de verplichting van aangepaste beschikbaarheid
voor oudere werknemers die worden ontslagen vóór 1 januari 2025
in het raam van een stelsel van werkloosheid met bedrijfstoeslag,
die 20 jaar hebben gewerkt in een stelsel van nachtarbeid, die in
een zwaar beroep hebben gewerkt of in de bouwsector
tewerkgesteld werden en arbeidsongeschikt zijn, die tewerkgesteld
werden in een zwaar beroep en 35 jaar beroepsverleden aantonen,
die een lange loopbaan hebben, of die tewerkgesteld waren in een
onderneming in moeilijkheden of in herstructurering
63.
Nr. Datum van ONDERWERP Datum van Eventuele algemeenverbindendverklaring
de cao registratie bij koninklijk besluit
169 30.05.2023 Cao tot vaststelling, voor de periode van 1 januari 2025 tot 31 21.06.2023 Algemeen verbindend verklaard bij KB van 5
december 2026, van de voorwaarden voor de toekenning van de juli 2023 (BS van 8 augustus 2023)
vrijstelling van de verplichting van aangepaste beschikbaarheid
voor oudere werknemers die worden ontslagen vóór 1 juli 2025 in
het raam van een stelsel van werkloosheid met bedrijfstoeslag, die
```

### nar-cao-164-bicycle p-5e1ba367ed4f3aa9dadf7941 (context by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd)

```text
Artikel 2
```

### nar-cao-164-bicycle p-0c9564fdbaa76405f6ba9323 (cited by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd)

```text
§ 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werknemers en op de
werkgevers die hen tewerkstellen.
cao nr. 164
-3-
```

### nar-cao-164-bicycle p-73264091c900d1551d0133f1 (context by lk-84ec16ed-c28b-4bca-ba2e-4292a90dd7dd)

```text
§ 2. Deze collectieve arbeidsovereenkomst doet geen afbreuk aan de op sector- of onder-
nemingsniveau gesloten collectieve arbeidsovereenkomsten die voorzien in de toeken-
ning van een specifieke vergoeding voor woon-werkverkeer per fiets. In dat geval zijn
de vastgestelde toekenningsmodaliteiten en bedragen van toepassing.
```

### holiday-royal-decree-2023-09-28 p-0404465a7ac9a9661b7e265c (cited by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Artikel 1. Artikel 46, § 2, van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers, laatst gewijzigd bij het koninklijk besluit van 8 februari 2023, wordt aangevuld met de bepaling onder 9°, luidende:
"9° het gedeelte van het vakantiegeld dat overeenkomt met het normale loon van de vakantiedagen is een voorafbetaling voor bij een andere werkgever op te nemen vakantie. De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen. In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.".
```

### holiday-royal-decree-2023-09-28 p-bd6827b9b3b661ca8f3fab1f (cited by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Art. 2. Artikel 48 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verworven vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
Deze werkgever betaalt het enkel vakantiegeld met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### holiday-royal-decree-2023-09-28 p-c63f90f97839e0e02b7b7316 (context by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Art. 3. Artikel 49 van hetzelfde besluit, gewijzigd bij het koninklijk besluit van 15 mei 1995, wordt vervangen als volgt:
"De werkgever betaalt de bediende of een leerling-bediende die in de loop van het vakantiedienstjaar werd tewerkgesteld in de hoedanigheid van arbeider of leerling-arbeider het enkel vakantiegeld uit met aftrek van een forfaitair bedrag van 90 % van het brutodagloon van de maand waarin de bediende zijn vakantie opneemt en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst brengt de werkgever eventuele correcties aan die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij het vakantiefonds verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken en na de inhouding voorzien bij artikel 15 te hebben gedaan. De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De bovenstaande berekeningswijze laat het recht van de werkgever om een werkelijke inhouding per verlofdag toe te passen onverlet.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal in een begrijpelijk overzicht uitvoerig in kennis van de toegepaste berekeningswijze en de verrekeningsregels.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
```

### holiday-royal-decree-2023-09-28 p-82b9c1a9382390ce2f57f661 (context by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Tekst
```

### holiday-royal-decree-2023-09-28 p-455d52c16fc22e8f99cfd63a (context by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Aanhef
FILIP, Koning der Belgen,
Aan allen die nu zijn en hierna wezen zullen, Onze Groet.
Gelet op de wetten betreffende de jaarlijkse vakantie van werknemers, gecoördineerd op 28 juni 1971, artikel 9, § 1, tweede lid, laatstelijk gewijzigd bij de wet van 25 april 2014;
Gelet op het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers;
Gelet op de adviezen van de Nationale Arbeidsraad nr. 2.242 en nr. 2.297, respectievelijk gegeven op 28 september 2021 en op 1 juni 2022;
Gelet op het advies van de Inspecteur van Financiën, gegeven op 7 juli 2023;
Gelet op de akkoordbevinding van de Staatssecretaris voor Begroting, 20 juli 2023;
Gelet op de adviesaanvraag binnen de 30 dagen die op 25 juli 2023 bij de Raad van State is ingediend, met toepassing van artikel 84, § 1, eerste lid, 2 van de wetten op de Raad van State, gecoördineerd op 12 januari 1973;
Overwegende dat het advies niet is meegedeeld binnen die termijn;
Op de voordracht van de Minister van Werk,
Hebben Wij besloten en besluiten Wij :
```

### holiday-royal-decree-2023-09-28 p-6820c2ee390f9b19f28d8d95 (cited by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Verslag aan de Koning
VERSLAG AAN DE KONING
Sire,
Het koninklijk besluit waarvan ik de eer heb aan uwe Majesteit ter ondertekening voor te leggen, heeft als doel, in het stelsel van de jaarlijkse vakantie, uitvoering te geven aan artikel 9, § 1, tweede lid, van de wetten betreffende de jaarlijkse vakantie van de werknemers, gecoördineerd op 28 juni 1971.
De wijzigingen aan de artikelen 46, 48 en 49 van het koninklijk besluit van 30 maart 1967 tot bepaling van de algemene uitvoeringsmodaliteiten van de wetten betreffende de jaarlijkse vakantie van de werknemers hebben als doel om uitvoering te geven aan de vraag om het voorgenoemd koninklijk besluit in overeenstemming te brengen met de bepalingen van artikel 23 van de wet van 12 april 1965 betreffende de bescherming van het loon der werknemers.
De huidige praktijk, waarbij het enkel vakantiegeld in één keer en volledig wordt afgetrokken op het ogenblik dat de bediende zijn hoofdvakantie neemt, is immers niet in overeenstemming met de voorgenoemde wet van 12 wet 1965.
De sociale partners hebben zich over deze problematiek gebogen en in het advies nr. 2.242 van 28 september 2021 van de Nationale Arbeidsraad (NAR) er zich toe verbonden om tot een voorstel van oplossing te komen.
In zijn advies nr. 2.297 van 1 juni 2022 heeft de NAR de problematiek geanalyseerd en een voorstel van oplossing uitgewerkt. Deze nieuwe oplossing tot verrekening van het vertrekvakantiegeld van de vorige werkgever(s) en het vakantiegeld bij de overgang van arbeider naar bediende, voorziet twee fasen: een eerste fase waarin de vakantierechten worden bepaald op het ogenblik van de opname van de vakantiedagen en een tweede fase waarin in december een eindverrekening wordt gemaakt van het vertrekvakantiegeld voor het enkel vakantiegeld.
In de eerste fase betaalt de werkgever, op het ogenblik dat de bediende zijn op basis van een vakantieattest verworven vakantiedagen opneemt, die dagen met aftrek van een forfaitair bedrag van het bruto dagloon voor de maand waarin de bediende zijn vakantiedagen opneemt.
Er is een tweede berekeningsmoment of eindverrekening op het ogenblik van de loonafrekening die betrekking heeft op de periode van december of ten vroegste aan het einde van de arbeidsovereenkomst. In deze tweede fase worden eventueel correcties aangebracht die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10% dat tijdens het jaar bij de nieuwe werkgever werd betaald, de bij de vroegere werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of door het vakantiefonds betaalde enkel vertrekvakantiegeld werd afgetrokken.
Het eventueel door de werkgever te veel betaalde enkel vakantiegeld wordt beschouwd als een voorschot in geld in de zin van artikel 23 van de bovengenoemde wet van 12 april 1965.
De door de sociale partners ontwikkelde oplossing is in overeenstemming met artikel 23 van de bovengenoemde wet van 12 april 1965. Dit artikel bepaalt op limitatieve wijze de gevallen waarin de werkgever eenzijdig bepaalde sommen op het loon van de werknemer in mindering mag brengen. Op het loon van de werknemer mogen onder meer in mindering worden gebracht: de voorschotten in geld verstrekt door de werkgever waarvan het totaal van de inhoudingen niet meer dan één vijfde mag bedragen van het bij elke uitbetaling verschuldigde loon in specie na aftrek van de inhoudingen op grond van de belastingwetgeving, van de wetgeving op de sociale zekerheid en van particuliere of collectieve overeenkomsten betreffende bijkomende voordelen inzake sociale zekerheid.
De voorgestelde regeling doet ook geen afbreuk aan het feit dat een effectieve verrekening per opgenomen vakantiedag mogelijk is.
De sociale partners hechten ook veel belang aan het transparant informeren en communiceren van de vakantierechten van de bedienden aan zowel de werkgevers als aan de werknemers.
Het vakantieattest zal dan ook zo worden aangevuld zodat dit sociaal document op een begrijpelijke manier vermeldt dat het vertrekvakantiegeld een vooruitbetaling is voor bij een andere werkgever op te nemen vakantie en dat de op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen bij de nieuwe werkgever zullen betaald worden, met aftrek van een forfaitair bedrag van 90% van het bruto dagloon van de bediende voor de maand waarin hij zijn vakantiedagen opneemt.
ARTIKELSGEWIJZE BESPREKING
```

### holiday-royal-decree-2023-09-28 p-bd1f6f19fab35994cfa9c27f (context by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Artikel 1
In dit artikel wordt artikel 46, § 2, van het voorgenoemd koninklijk besluit van 30 maart 1967 aangevuld met de uitdrukkelijke vermelding dat het gedeelte van het vakantiegeld dat overeenkomt met het normale loon voor bij een andere werkgever op te nemen vakantie een vooruitbetaling is.
De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever of de vakantiekas betaalde enkel vakantiegeld werd afgetrokken.
De werkgever brengt de werknemer als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van de ingehouden en uitbetaalde bedragen.
```

### holiday-royal-decree-2023-09-28 p-bfcf92a98e2e2a957f464807 (cited by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Art. 4. Dit besluit heeft uitwerking met ingang van 1 januari 2023 en is voor de eerste keer van toepassing op het vakantiejaar 2024, vakantiedienstjaar 2023.
```

### holiday-royal-decree-2023-09-28 p-ccb139501b9d650fe25c7ac1 (context by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Art. 5. De minister bevoegd voor Werk is belast met de uitvoering van dit besluit.
```

### wage-protection-act-1965 p-60af25f9313e0b864898ba9a (context by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Art. 22. Niettegenstaande elke strijdige overeenkomst heeft de werknemer altijd het recht toezicht uit te oefenen op het meten, het wegen of elke andere verrichting dienend om de hoeveelheid of de hoedanigheid van de verrichte arbeid vast te stellen en alzo het bedrag van het loon te bepalen.
HOOFDSTUK IV. - Inhoudingen op het loon.
```

### wage-protection-act-1965 p-3f69170cd77c1eb8dee69627 (cited by lk-89086708-f962-42dd-ad41-f5640f4891e1)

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

### wage-protection-act-1965 p-10b75928abddb5d21c000b01 (context by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Art. 24. (.....) <W 10-10-1967, art. 2, art. 35, 31°>.
```

### holiday-royal-decree-2023-09-28 p-9b4ebe04115c3db58f1b9e17 (cited by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Artikel 2
In dit artikel wordt het artikel 48 van hetzelfde koninklijk besluit vervangen waarbij wordt bepaald hoe de verrekening van het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld zal gebeuren bij de opname van de vakantiedagen bij de nieuwe werkgever.
Op het ogenblik dat de bij artikel 46 bedoelde bediende of leerling-bediende op basis van een vakantieattest zijn eerder verdiende vakantiedagen opneemt, levert hij de attesten ontvangen bij toepassing van dit artikel af aan de werkgever die hem alsdan te werk te stelt.
De op basis van het vakantieattest bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen.
De werkgever betaalt overeenkomstig de artikelen 38 of 39 berekende eveneens een dubbel vakantiegeld uit bij het nemen van de hoofdvakantie, na aftrek van voor het vakantiedienstjaar bij toepassing van de artikel 46, § 1, van het reeds uitbetaalde dubbel vakantiegeld.
Deze uitgevoerde aftrekken mogen evenwel niet meer bedragen dan het vakantiegeld dat door de werkgever, die de bediende of de leerling-bediende te werk stelt op het ogenblik van de vakantie, verschuldigd zijn voor de arbeid die hij bij andere werkgevers in de loop van het vakantiedienstjaar heeft verricht, zo deze arbeid in zijn dienst ware geweest.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door de vorige werkgever betaalde enkel vakantiegeld werd afgetrokken. Hierbij moet de voorgenoemde wet van 12 april 1965 worden nageleefd en er mag niet meer dan een vijfde van het salaris worden ingehouden.
Indien de limiet van één vijfde van het loon wordt overschreden, zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in één keer wordt gedaan.
De bediende zal ervan op de hoogte worden gehouden of in december eventueel correcties aangebracht moeten worden.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal (elektronisch of op papier) in een begrijpelijk overzicht uitvoerig in kennis van de berekeningswijze en de verrekeningsregels.
```

### holiday-royal-decree-2023-09-28 p-26112325693922c2284629b5 (context by lk-89086708-f962-42dd-ad41-f5640f4891e1)

```text
Artikel 3
In dit artikel wordt het artikel 49 van hetzelfde koninklijk besluit vervangen waarbij wordt bepaald hoe de verrekening van het enkel vertrekvakantiegeld en het dubbel vertrekvakantiegeld zal gebeuren bij de opname van de vakantiedagen bij de nieuwe werkgever als de bediende in de loop van het vakantiedienstjaar werd tewerkgesteld als arbeider.
Bij de indiensttreding van de bediende of bij zijn eerste vakantieaanvraag informeert de nieuwe werkgever de bediende via het meest geschikte kanaal over de berekeningswijze en de verrekeningsregels.
De bij de nieuwe werkgever opgenomen vakantiedagen zullen bij hem worden betaald, met aftrek van een forfaitair bedrag van 90 % van het bruto dagloon voor de maand waarin hij zijn vakantiedagen zal opnemen en na de afhouding voorzien bij artikel 15 te hebben gedaan.
Wanneer een bediende of een leerling-bediende in hoedanigheid van arbeider of leerling-arbeider in de loop van het vakantiedienstjaar werd te werk gesteld, betaalt zijn werkgever hem het dubbel vakantiegeld, berekend overeenkomstig de bepalingen van de artikelen 38 of 39, na aftrek van het brutobedrag van het dubbel vakantiegeld dat aan de arbeider door het vakantiefonds betaald werd, na de afhouding voorzien bij artikel 15 te hebben gedaan.
Deze aftrek mag niet meer bedragen dan het vakantiegeld dat door de werkgever die de bediende of de leerling-bediende op het ogenblik van de vakantie in dienst heeft zou verschuldigd geweest zijn indien de arbeider in zijn dienst gewerkt had in hoedanigheid van bediende of van leerling-bediende.
In de maand december van het vakantiejaar of ten vroegste op het einde van de arbeidsovereenkomst zal de werkgever eventuele correcties aanbrengen die voortvloeien uit het verschil tussen het enkel vakantiegeld van 10 % dat tijdens het vakantiejaar door de werkgever werd betaald, de bij de vorige werkgever verworven vakantiedagen en het effectief door de nieuwe werkgever verschuldigde enkel vakantiegeld, waarvan het reeds door het vakantiefonds betaalde enkel vakantiegeld werd afgetrokken na de afhouding voorzien bij artikel 15 te hebben gedaan.
Indien de limiet van één vijfde van het loon wordt overschreden, zal de aftrek over twee maanden gespreid worden, tenzij de bediende er uitdrukkelijk mee akkoord gaat dat die in één keer wordt gedaan.
De werkgever brengt de bediende als gevolg van de aangebrachte correcties. door middel van de loonfiche op de hoogte van het ingehouden/uitbetaalde bedrag.
De werkgever stelt de bediende, op diens verzoek, via het meest geschikte kanaal (elektronisch of op papier) in een begrijpelijk overzicht uitvoerig in kennis van de berekeningswijze en de verrekeningsregels.
```

### labour-act-1971 p-652c3ddbd48a1e971a078a4a (cited by lk-a7056964-5c7d-41c6-a4cc-2e73456f8eba, lk-aca334ac-29b9-4559-a386-dd809d26d3bd, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 3bis. <Ingevoegd bij W 1996-12-06/30, art. 6; Inwerkingtreding : 03-01-1997> De bepalingen van hoofdstuk III, (afdelingen I en II en 4 tot 7), zijn niet van toepassing op de huisarbeiders. <W 1998-12-04/31, art. 3, 019; Inwerkingtreding : 27-12-1998>
De Koning kan, op voorstel van het bevoegd paritair orgaan, en onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
Bij ontstentenis van het in het tweede lid bedoeld voorstel en na advies van de Nationale Arbeidsraad, kan de Koning, onder de door Hem bepaalde voorwaarden en modaliteiten, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk toepasselijk verklaren op de huisarbeiders.
```

### labour-act-1971 p-fdd7b7d5a130a168f1ee3102 (context by lk-aca334ac-29b9-4559-a386-dd809d26d3bd)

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

### labour-act-1971 p-68390c1a6cd21b2ae1e8f0d2 (cited by lk-aca334ac-29b9-4559-a386-dd809d26d3bd)

```text
Art. 36.[1 Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.]1
----------
(1)<W 2026-05-18/10, art. 14, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-a588de5e5dd15054a87adbce (context by lk-aca334ac-29b9-4559-a386-dd809d26d3bd)

```text
Art. 37.
<Opgeheven bij W 2026-05-18/10, art. 15, 050; Inwerkingtreding : 01-06-2026>
Onderafdeling 3. - Het invoeren van een arbeidsregeling met nachtprestaties.
```

### labour-act-1971 p-f7e82da32a5c0b51abd959f6 (cited by lk-aca334ac-29b9-4559-a386-dd809d26d3bd, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 3ter.<W 2002-08-02/45, art. 93, 022 Inwerkingtreding : 29-08-2002> De bepalingen van hoofdstuk III, afdelingen I en II en IV tot VII zijn niet van toepassing op de artsen, veeartsen, tandartsen, geneesheren-specialisten in opleiding en op de studenten stagiairs die zich voorbereiden op de uitoefening van de beroepen van arts, veearts en tandarts.
[1 ...]1
----------
(1)<W 2010-12-12/05, art. 12, 031; Inwerkingtreding : 01-02-2011>
```

### labour-act-1971 p-f1b8c62efd02123abf4c32cf (cited by lk-aca334ac-29b9-4559-a386-dd809d26d3bd, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 3quater. <Ingevoegd bij W 2006-07-20/39, art. 250; Inwerkingtreding : 07-08-2006> De bepalingen van hoofdstuk III, afdelingen 1 en 2 en 4 tot 7 zijn niet van toepassing op het varend personeel tewerkgesteld aan werken van vervoer in de lucht.
De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, en volgens de voorwaarden en nadere regelen die Hij bepaalt, de in het eerste lid bedoelde bepalingen geheel of gedeeltelijk van toepassing verklaren op het varend personeel tewerkgesteld aan werken van vervoer in de lucht. De Koning kan eveneens specifieke bepalingen voor deze categorie van werknemers invoeren.
```

### labour-act-1971 p-0a57ed0212a3f3bb5ba3e222 (cited by lk-aca334ac-29b9-4559-a386-dd809d26d3bd, lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c, lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 4. De Koning kan op voorstel van de bevoegde paritaire comités en na advies van de Nationale Arbeidsraad, de in artikel 3 genoemde bepalingen zo nodig onder door Hem te stellen voorwaarden, geheel of gedeeltelijk toepasselijk verklaren op de in dit artikel genoemde werknemers of niet toepasselijk verklaren op de werknemers die onder die bepaling vallen.
Wanneer de Nationale Arbeidsraad de functie vervult die door het eerste lid aan de paritaire comités is opgedragen, beraadslaagt en beslist hij alleen dan geldig wanneer ten minste de helft van de leden die de werkgevers vertegenwoordigen en de helft van de leden die de werknemers vertegenwoordigen aanwezig zijn. Alleen de vertegenwoordigers van de werkgevers en de vertegenwoordigers van de werknemers hebben beslissende stem. Het voorstel moet bovendien worden genomen met eenparigheid van stemmen.
```

### labour-act-1971 p-9e1182be0002e35ce54b3fa4 (context by lk-aca334ac-29b9-4559-a386-dd809d26d3bd, lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
Art. 34bis. <Ingevoegd bij W 1997-02-17/47, art. 4; Inwerkingtreding : 08-04-1998> § 1. Jeugdige werknemers mogen geen nachtarbeid verrichten.
Jeugdige werknemers ouder dan zestien jaar mogen evenwel in de bij artikel 26 bedoelde gevallen tot 23 uur worden tewerkgesteld. De werkgever die in toepassing van deze afwijking nachtarbeid doet verrichten, brengt dit binnen drie dagen schriftelijk ter kennis van de door de Koning aangewezen ambtenaar.
De Koning kan, zo nodig en onder de door Hem vast te stellen voorwaarden, toelaten dat er 's nachts wordt gewerkt in bepaalde bedrijfstakken, bedrijven of beroepen voor het uitvoeren van bepaalde werken of voor bepaalde categorieën van jeugdige werknemers.
De Koning mag deze bevoegdheid enkel uitoefenen voor de jeugdige werknemers ouder dan 16 jaar, tenzij voor een werkzaamheid bedoeld bij hoofdstuk II, afdeling I, onderafdeling 3.
§ 2. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
Deze tijdsgrenzen worden vastgesteld op hetzij 22 en 6 uur, hetzij 23 en 7 uur voor de jeugdige werknemers ouder dan 16 jaar die :
1° arbeid verrichten die wegens de aard niet mag worden onderbroken;
2° arbeid in opeenvolgende ploegen verrichten.
§ 3. Voor jeugdige werknemers en in geval van toepassing van § 1, derde lid, blijft nachtarbeid verboden tussen middernacht en vier uur.
```

### labour-act-1971 p-051d7c6f27c4f5134aa12dda (cited by lk-aca334ac-29b9-4559-a386-dd809d26d3bd, lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
Art. 34ter. <Ingevoegd bij W 1997-02-17/47, art. 5; Inwerkingtreding : 08-04-1998> De tijd tussen de beëindiging en de hervatting van de arbeid moet uit ten minste twaalf opeenvolgende uren rust bestaan.
Afdeling 4. - <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998> Nachtarbeid.
Onderafdeling 1. [1 Definitie van nachtarbeid]1
----------
(1)<W 2026-05-18/10, art. 11, 050; Inwerkingtreding : 01-06-2026>
```

### labour-act-1971 p-d2468476d92d8240d8cc36be (context by lk-aca334ac-29b9-4559-a386-dd809d26d3bd, lk-af825911-9d79-4342-8805-891ef5b0d19a)

```text
Art. 35.[1 § 1. Onder nachtarbeid wordt verstaan de arbeid verricht tussen 20 en 6 uur.
§ 2. In afwijking van paragraaf 1 wordt, voor de ondernemingen uit de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, onder nachtarbeid verstaan de arbeid verricht tussen 23 uur en 6 uur. Voor de nieuwe werknemers die vanaf 1 juni 2026 in dienst treden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, zullen de premies en voordelen verbonden aan de uren tussen 20 en 6 uur, die worden voorzien door conventionele of reglementaire bepalingen of door het arbeidsreglement, uitsluitend gelden voor de arbeidsprestaties die worden verricht tussen 23 uur en 6 uur. Van het voorgaande kan worden afgeweken door conventionele of reglementaire bepalingen of door het arbeidsreglement, voor zover die afwijking in voege treedt na 1 juni 2026.
§ 3. Het bedrag van de premie voor de arbeidsprestaties verricht tussen 23 uur en 6 uur in de distributiesector en de aanverwante sectoren, met inbegrip van de elektronische handel, bedraagt minimaal het bedrag van de financiële vergoeding per uur zoals bepaald in artikel 2, § 1, van de collectieve arbeidsovereenkomst nr. 49 van 21 mei 1991 betreffende de waarborg van een specifieke financiële vergoeding ten gunste van de werknemers die zijn tewerkgesteld in het kader van ploegenarbeid met nachtprestaties of andere vormen van arbeid met nachtprestaties.
§ 4. Voor de werknemers die vóór 1 juni 2026 in dienst zijn getreden bij een werkgever in de distributiesector of in de aanverwante sectoren, met inbegrip van de elektronische handel, blijven de premies en voordelen voor de arbeidsprestaties verricht tussen 20 en 6 uur, zoals vastgesteld bij de conventionele of reglementaire bepalingen of bij het arbeidsreglement van kracht op 1 juni 2026, onverkort van toepassing. De werkgever uit de distributiesector of uit de aanverwante sectoren, met inbegrip van de elektronische handel, die om economische redenen het voornemen heeft wijzigingen aan te brengen aan deze bestaande premies en voordelen, vat het paritair comité zodat het comité de voorgenomen wijzigingen kan toetsen aan de sectorale afspraken en aanbevelingen kan formuleren ter ondersteuning van het sociaal overleg op het niveau van de onderneming.
§ 5. Voor de toepassing van dit artikel, wordt begrepen onder:
1° werknemers die vanaf 1 juni 2026 in dienst treden: de personen die op basis van een dienstbetrekking waarvan de uitvoering aanvangt vanaf 1 juni 2026, worden tewerkgesteld bij de werkgever bedoeld in paragraaf 2. Werknemers die gedurende een deel of het geheel van de periode van 1 juni 2025 tot 31 mei 2026 tewerkgesteld waren als werknemer of uitzendkracht op basis van een andere dienstbetrekking bij deze werkgever, worden evenwel niet beschouwd als werknemers die vanaf 1 juni 2026 in dienst treden;
2° distributiesector en aanverwante sectoren, met inbegrip van de elektronische handel:
a) de ondernemingen die, cumulatief:
1° al naargelang het geval, onder de bevoegdheid vallen van:
- het aanvullend paritair comité voor de werklieden;
- het paritair comité voor de handel in voedingswaren;
- het paritair subcomité voor de houthandel;
- het paritair comité voor de handel in brandstoffen;
- het paritair subcomité voor het wegvervoer en de logistiek voor rekening van derden;
- het paritair subcomité voor de elektriciens: installatie en distributie;
- het paritair subcomité voor de metaalhandel;
- het aanvullend paritair comité voor de bedienden;
- het paritair comité voor de zelfstandige kleinhandel;
- het paritair comité voor de bedienden uit de kleinhandel in voedingswaren;
- het paritair subcomité voor de middelgrote levens- middelenbedrijven;
```

### labour-act-1971 p-dc7862084523992b76d447dc (context by lk-aca334ac-29b9-4559-a386-dd809d26d3bd, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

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

### labour-act-2026-05-18 p-ddac4ba095c1cfb9a5c6b7ed (context by lk-aca334ac-29b9-4559-a386-dd809d26d3bd)

```text
Art. 26. In artikel 8 van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, vervangen bij de wet van 30 augustus 2016, worden de volgende wijzigingen aangebracht:
a) in paragraaf 2 wordt het eerste lid opgeheven;
b) in paragraaf 2, derde lid, worden de woorden "de vorige twee leden" vervangen door de woorden "het eerste lid";
c) in paragraaf 3, tweede lid, wordt de bepaling onder 1° opgeheven.
Afdeling 7. - Inwerkingtreding
```

### labour-act-2026-05-18 p-c7941fd8be18b89d8707f501 (cited by lk-aca334ac-29b9-4559-a386-dd809d26d3bd)

```text
Art. 27. De afdelingen 1, 2, en 4 treden in werking op 1 juni 2026.
In afwijking van het vorige lid, heeft artikel 6 uitwerking met ingang van 1 maart 2026.
HOOFDSTUK 3. - Collectieve arbeidsbetrekkingen
```

### labour-act-2026-05-18 p-478bf5d4b733f9310fa538a1 (context by lk-aca334ac-29b9-4559-a386-dd809d26d3bd)

```text
Art. 28. In artikel 8, § 1 van de wet van 21 december 2007 betreffende de uitvoering van het interprofessioneel akkoord 2007-2008 wordt de volgende aanpassing aangebracht:
Aan het einde van de eerste paragraaf worden de volgende woorden toegevoegd: "via een digitale applicatie die de Federale Overheidsdienst Werkgelegenheid, Arbeid en Sociaal Overleg daartoe ter beschikking stelt op zijn website".
```

### labour-act-2026-05-18 p-250ab31043426718e7776434 (context by lk-aca334ac-29b9-4559-a386-dd809d26d3bd)

```text
Art. 13. In hoofdstuk III, afdeling 4, van dezelfde wet wordt het opschrift van onderafdeling 2, ingevoegd bij de wet van 17 februari 1997, vervangen als volgt:
"Onderafdeling 2. Arbeidsregeling met prestaties tussen 20 en 6 uur maar die geen arbeidsregeling met nachtprestaties is in de zin van artikel 38, § 4".
```

### labour-act-2026-05-18 p-94b09e92752bfb1c2f3c20f0 (cited by lk-aca334ac-29b9-4559-a386-dd809d26d3bd)

```text
Art. 14. Artikel 36 van dezelfde wet, vervangen bij de wet van 17 februari 1997 en gewijzigd bij de wet van 5 maart 2017, wordt vervangen als volgt:
"Art. 36. Ingeval van een arbeidsregeling met prestaties tussen 20 uur en 6 uur die geen arbeidsregeling met nachtprestaties inhoudt in de zin van artikel 38, worden deze prestaties en het uurrooster vastgesteld door een beroep te doen op de bepalingen bedoeld in de artikelen 11 en 12 van de wet van 8 april 1965 tot instelling van de arbeidsreglementen.
Indien een arbeidsregeling als bedoeld in het eerste lid wordt ingevoerd en de ambtenaar bij zijn poging tot verzoening, als bedoeld in artikel 11, zesde lid, en artikel 12, zevende lid, van de wet van 8 april 1965 tot instelling van de arbeidsreglementen, vaststelt dat het een wettige arbeidsregeling betreft, stelt hij de werkgever en, in voorkomend geval, de voorzitter van de ondernemingsraad hiervan in kennis. Het arbeidsreglement treedt dan in werking de achtste dag na deze kennisgeving.
Onverminderd het eerste en het tweede lid, kan, voor het uitvoeren van alle logistieke en ondersteunende diensten verbonden aan de elektronische handel van roerende goederen, arbeid tussen 20 uur en 6 uur, die geen arbeidsregeling met nachtprestaties in de zin van artikel 38 inhoudt, in de onderneming worden ingevoerd door het sluiten van een collectieve arbeidsovereenkomst in de zin van de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités. In afwijking van de artikelen 11 en 12 van de voormelde wet van 8 april 1965 worden de bepalingen van deze collectieve arbeidsovereenkomst, die het arbeidsreglement wijzigen, in het arbeidsreglement ingevoegd vanaf de neerlegging van deze collectieve arbeidsovereenkomst op de griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen van de FOD Werkgelegenheid, Arbeid en Sociaal Overleg.".
```

### labour-act-2026-05-18 p-a47df46bb34311e45e98aa51 (context by lk-aca334ac-29b9-4559-a386-dd809d26d3bd)

```text
Art. 15. Artikel 37 van dezelfde wet, vervangen bij de wet van 17 februari 1997, wordt opgeheven.
```

### fps-employment-posting-sheet-pc124-nl p-c3355ff245fb9072e9d36945 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
gleiswerk";
e. in de ondernemingen voor het plaatsen van centrale verwarmingsinstallaties,
nijverheidsventilatie en -leidingen: al de monteerders - lassers;
PC 124 10
Laatste aanpassing: 13/10/2026
f. in de ondernemingen voor stukadoors-, cement- en voegwerk en in die waar ornemanisten en
stafwerkers tewerkgesteld zijn: de geschoolde arbeiders "stukadoorsafschrijvers van
lijstwerk" en "similistukadoors" genaamd. Onder "afschrijver van lijstwerk" wordt verstaan: de
arbeider die de nodige bekwaamheid bezit om zelf het lijstwerk af te schrijven en uit te voeren
en hiertoe al het nodige te doen;
g. in de ondernemingen voor afbraak en/of verwij¬dering van asbest of van asbesthoudende
materialen: de arbeiders die zelfstandig de werkplaats kunnen klaarmaken.
```

### fps-employment-posting-sheet-pc124-nl p-5d9494253d6f689d89c7d723 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11. Graad van beroepsbekwaamheid van de arbeiders die zekere taken of functies eigen aan het
werk van stortklaar beton uitvoeren.
De taken en functies van de arbeiders die zich bezighouden met de bereiding of het vervoer van
stortklaar beton en met het onderhoud worden beloond aan het niveau dat tegenover hun kwalificatie
staat.
```

### fps-employment-posting-sheet-pc124-nl p-36b75fa9459c564933688621 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 11bis. De bepalingen over de indeling in categorieën wat betreft de arbeiders tewerkgesteld aan
de afbraak en/of verwijdering van asbest of van asbesthoudende materialen, zijn eveneens van
toepassing op de arbeiders actief in de verwerking en het afvoeren van zwak gebonden asbestafval.
2.1.3 Beoordeling van de beroepsbekwaamheid
```

### pc124-cao-2014-06-12-worker-categories p-962be97e12d8f45b9f0182ed (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### pc124-cao-2014-06-12-worker-categories p-ca6dbb4d9fe132dc1a568a3e (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 11. Graad van beroepsbekvvaamheid van de Article 11. Degré de qualification professionnelle
arbeiders die zekere taken of functies eigen aan het pour les ouvriers exerçant certaines tâches ou fonc-
werk van stortklaar beton uitvoeren. tions inhérentes au travail du béton préparé.
De taken en functies van de arbeiders die zich bezig- Les tâches et fonctions des ouvriers qui s'occupent
houden met de bereiding of het vervoer van stort- de la fabrication et/ou du transport du béton préparé
klaar beton en met het onderhoud worden beloond ainsi que de l'entretien sont rémunérées au niveau
aan het niveau dat tegenover hun kwalificatie staat: de la qualification figurant en regard de chacune d'el-
les:
a) arbeiders die zich bezighouden met de bereiding a) ouvriers occupés à la fabrication et/ou au transport
en/of vermer van stortklaar beton: du béton préparé:
- categorie I: werklui belast met het schoonmaken - catégorie I: préposés au nettoyage des cours, lo-
van binnenplaatsen, lokalen, eetzalen, sanitair, caux, réfectoires, sanitaires, passerelles et gara-
transportbanden en garages; ges;
- categorie II: laders, lossers; - catégorie II: chargeurs, déchargeurs;
- categorie III: hulp bij de productie, hulp bij de - catégorie III: aide à la production, aide aux pom-
pomp, hulplaborant, nieuwkomers in het beroep pes, aide laborantin, nouveaux entrants dans le
van betonmixerchauffeur en pompbedienaar; métier de chauffeur camion-mixer et de préposé
aux pompes;
categorie IV: betonmixerchauffeur en pompbe- - catégorie IV: chauffeur camions-mixer et préposé
dienaar, na 1 jaar ervaring in dit beroep op aux pompes, après 1 an d'expérience dans ce
```

### pc124-cao-2014-06-12-worker-categories p-56e50e519d099be439f396ce (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
voorwaarde dat het attest van betonmixer- métier, à condition d'avoir obtenu l'attestation de
chauffeur en/of pompbedienaar werd behaald. De chauffeur camion-mixer et/ou préposé aux
nieuwkomers die gedurende hun eerste jaar pompes. Les nouveaux entrants qui, au cours de
ervaring in deze functie niet werden ingeschreven leur première année d'expérience dans cette
in de opleiding om het bedoelde attest te halen, fonction, n'ont pas été inscrits à cette formation
gaan automatisch over naar categorie IV; afin d'obtenir l'attestation visée, passent
automatiquement dans la catégorie IV;
- categorie IV: chauffeur bulldozer, kraanmachinist, - catégorie IV: chauffeur de bulldozer, grutier, do-
doseerder, dispatcher, geschoolde laborant met seur, dispatcher, laborantin qualifié avec un certi-
een erkend certificaat in de basiskennis in de be- ficat reconnu en connaissance de base de la
tontechnologie; technologie du béton;
- leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir l'article 13.
Arbeiderscategorien - CAO - 12/06/2014- CCT - Catégories d'ouvriers -8
b) arbeiders voor het onderhoud: b) ouvriers occupés à l'entretien:
minstens categorie III (te bepalen door de onder- catégorie III: au moins (à déterminer par l'entre-
neming naar gelang de bekwaamheid): beginnend prise, selon les capacités): mécanicien débutant,
mecanicien, invetter; graisseur;
- categorie IV: mecanicien, algemeen mecanicien; - catégorie IV: mécanicien, mécanicien général;
minstens categorie IV (te bepalen door de onder- catégorie IV: au moins (à déterminer par l'entre-
neming naar gelang de bekwaamheid): bivalent prise, selon les capacités): mécanicien bivalent,
```

### pc124-cao-2014-06-12-worker-categories p-3e7cdf1ddc1ea52ae0cf3913 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
mecanicien, mecanicien elektricien, mecanicien mécanicien électricien, mécanicien diéséliste;
dieselist;
leidinggevend personeel: zie artikel 13. - personnel de maîtrise: voir article 13.
c) schippermotoristen: categorie IV (cf. aanvullende c) motoristes bateliers: catégories IV (cf. avenant
overeenkomst baggerwerken). dragage).
Hoofdstuk 3- Beoordeling van de Chapitre 3- Appréciation du degré de
beroepsbekwaamheid qualification
```

### pc124-cao-2014-06-12-worker-categories p-f7c24ccf32523a0794b6c081 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 12. Alleen de werkgever oordeelt de graad Article 12. Il appartient au seul employeur d'appré-
van beroepsbekwaamheid van ieder bij hem in dienst cier le degré de qualification professionnelle de cha-
zijnde arbeider. De werkgever bepaalt ook het hier- que ouvrier qu'il occupe. C'est également l'employeur
mee overeenstemmende loon op grond van de qui fixe la rémunération correspondante d'après les
schaal der regelingslonen. taux du barème conventionnel.
Hoofdstuk 4- Lager leidinggevend Chapitre 4- Personnel subalterne de
personeel maîtrise
```

### fps-employment-posting-sheet-pc124-en p-f7e1aa2f4aacb1961feeb337 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 13. The blue collar worker demonstrating his competence and executing his function as a
foreman.
This competence will be assessed in the light of the qualities that may normally be expected of a
worker who has been designated as a "foreman", in particular:
• technical and practical knowledge necessary for organizing, conducting and co-ordinating the
activities of various working teams;
• taking into account the guidelines received from his superior and being capable to solve
personally the thereof resulting implementation difficulties;
• taking the responsibility for the appropriate execution of the work carried out by the personnel
under his authority.
2.1.4.2 The team-leaders
```

### fps-employment-posting-sheet-pc124-en p-0f121f79560c13055d43ef34 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 14.. Under “team-leader” is to be understood: the blue-collar worker who is assisted by various
workers and who supervises the activities, which normally shall be pursued manually.
2.1.5 Validity
Art.15. This CLA comes into effect on 1 July 2014 and is concluded for an indefinite period.
2.2 Bonuses/Allocations
2.2.1 Fidelity stamps
CLA of 12 September 2013 (117345), (R.D.28/04/2014 - B.O.G.19/08/2014)
amended by the CLA of 14 February 2019 (151099) (R.D.23/06/2019 – B.O.G.11/07/2019)
Art.1§2 is amended by CLA 151099
```

### fps-employment-posting-sheet-pc124-en p-5de34b6f9f8ab9ab550d87ac (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
art 1§3 is added by CLA 151099
2.2.1.1 Scope of application
```

### pc124-cao-2014-06-12-worker-categories p-4450e199c96195c8fbfb7918 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 14. De ploegbazen Article 14. Les chefs d'équipe
Onder ploegbaas wordt verstaan de arbeider die ge- Le chef d'équipe est celui qui est aidé de plusieurs
holpen wordt door verschillende arbeiders en die toe- ouvriers et qui surveille un travail requérant sa parti-
zicht houdt op de uit te voeren werken waarbij hij cipation manuelle.
handenarbeid pleegt te verrichten.
De ploegbaas heeft recht op een uurloon dat ten Le chef d'équipe a droit à un salaire horaire dépas-
minste 10% hoger Iigt dan datgene wat overeenkomt sant d'au moins 10% celui correspondant à sa propre
met zijn eigen beroepsbekwaamheid. qualification professionnelle.
Wanneer het een ploegbaas betreft die aan het hoofd Dans le cas du chef d'une équipe composée d'ou-
staat van een ploeg bestaande uit arbeiders met ver- vriers de qualifications professionnelles différentes, le
schillende beroepsbekwaamheden dan mag het aan salaire dû à ce chef d'équipe ne peut être inférieur au
deze ploegbaas verschuldigde bon niet lager liggen salaire conventionnel de l'ouvrier de la qualification
dan het regelingsloon van de arbeider met de hoog- professionnelle la plus élevée, majoré de 10%.
ste beroepsbekwaamheid, verhoogd met 10%.
Hoofdstuk 5 - Geldigheidsduur Chapitre 5 — Durée de validité
```

### pc124-cao-2014-06-12-worker-categories p-217e707b42c30b48cca0c5cc (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Artikel 15. Deze CAO treedt in werking op 1 juli 2014 Article 15 La présente CCT entre en vigueur le
.
en vervangt de hoofdstukken 3, 4 en 9 van de CAO l er juillet 2014 et remplace les chapitres 3, 4 et 9 de
van 13 oktober 2011 betreffende de la CCT du 13 octobre 2011 relative aux conditions de
arbeidsvoorwaarden (registratienummer: 106851/C0/ travail (numéro d'enregistrement :
1240000). 106851/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met dien Elle est conclue pour une durée indéterminée, étant
verstande dat ze te allen tijde kan worden aangepast entendu qu'elle peut, en tout temps, être mise en
aan bepalingen van andere in het Paritair Comité concordance avec les dispositions d'autres CCT
voor het Bouwbedrijf gesloten CAO's. conclues au sein de la Commission Paritaire de la
Construction.
Zij kan door één der partijen worden opgezegd met in Elle peut être dénoncée par une des parties, moyen-
achtneming van een opzeggingstermijn van zes nant un préavis de six mois. La dénonciation est si-
maanden. De opzegging wordt betekend bij gnifiée par lettre recommandée, adressée au Prési-
aarigetekend schrijven, gericht aan de Voorzitter van dent de la Commission Paritaire de la Construction.
het Pàritair Comité voor het Bouwbedrijf.
Arbeiderscategorien - CAO - 12/06/2014 - CCT - Catégories d'ouvriers -10
```

### pc124-worker-categories-cao-binding-2015-04-10 p-56365ba80b77603adfd856eb (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-643781e84eff6d4a22698310 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-11b8609f9cb61900f1cfb7d0 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
artikel 28;
Vu la demande de la Commission paritaire de la construction; Gelet op het verzoek van het Paritair Comité voor het bouwbedrijf;
Sur la proposition du Ministre de l’Emploi, Op de voordracht van de Minister van Werk,
Nous avons arrêté et arrêtons : Hebben Wij besloten en besluiten Wij :
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f027bc07e4321f64ce4aee15 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
23728 MONITEUR BELGE — 29.04.2015 — BELGISCH STAATSBLAD
```

### pc124-worker-categories-cao-binding-2015-04-10 p-d2909e4e07183525c5114f89 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 7. L’employeur prend à sa charge les frais liés à la carte Art. 7. De werkgever neemt de kosten op zich die verbonden zijn
personnelle pour l’utilisation du tachygraphe. Si l’ouvrier concerné aan de persoonlijke kaart voor het gebruik van de tachograaf. Indien de
quitte volontairement l’entreprise ou est licencié pour motif grave dans betrokken arbeider binnen de 5 jaar de onderneming verlaat of
les 5 ans, il doit alors rembourser une partie de ces frais à l’employeur ontslagen wordt om dringende redenen, dan dient hij een deel van deze
(proportionnellement au temps écoulé). kost (pro rata temporis) terug te betalen.
CHAPITRE VI. — Durée de validité HOOFDSTUK VI. — Geldigheidsduur
```

### pc124-worker-categories-cao-binding-2015-04-10 p-efaeb3e59ae2406a53feeb19 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Article 1er. Est rendue obligatoire la convention collective de travail Artikel 1. Algemeen verbindend wordt verklaard de als bijlage
du 12 juin 2014, reprise en annexe, conclue au sein de la Commission overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, geslo-
paritaire de la construction, relative aux catégories d’ouvriers. ten in het Paritair Comité voor het bouwbedrijf, betreffende de
arbeiderscategorieën.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-e0e0d220b057ce1e1d426af6 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-d5a322884fb004722f7e3360 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-84506925f001df52996d2eb0 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-24e406a644ff851ff24c1896 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44, lk-d22cf733-6e6a-4910-9623-c402562fd82d)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-940480ddfdeba0f123422c75 (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-b99871078c21f47b7dc24b1d (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-0fc211e347dba439be36ab2a (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
Art. 12. Il appartient au seul employeur d’apprécier le degré de Art. 12. Alleen de werkgever oordeelt de graad van beroepsbekwaam-
qualification professionnelle de chaque ouvrier qu’il occupe. C’est éga- heid van ieder bij hem in dienst zijnde arbeider. De werkgever bepaalt
lement l’employeur qui fixe la rémunération correspondante d’après les ook het hier- mee overeenstemmende loon op grond van de schaal der
taux du barème conventionnel. regelingslonen.
CHAPITRE IV. — Personnel subalterne de maîtrise HOOFDSTUK IV. — Lager leidinggevend personeel
```

### pc124-worker-categories-cao-binding-2015-04-10 p-3026227a0bdd2e02567efd58 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

```text
deze loonbijslag.
```

### pc124-worker-categories-cao-binding-2015-04-10 p-f0d4151a0fc2f7ae704f606d (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-b256d3d1dc83811d2733949d (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-e66567acab60cdc8a8565a3b (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-66cde40cb009c8bfec8c7e1c (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-0f1e3e103e7956f293c9072e (cited by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### pc124-worker-categories-cao-binding-2015-04-10 p-6707a7a4d48794e1501d1322 (context by lk-aecd3f33-5ae2-4ca4-b8d3-e4cec9fd2f44)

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

### labour-act-1971 p-8a5e742519652ba0b24b6d24 (context by lk-af825911-9d79-4342-8805-891ef5b0d19a)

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

### labour-act-1971 p-8dd885806e7bf645e3bb084c (cited by lk-af825911-9d79-4342-8805-891ef5b0d19a, lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 38ter. <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> § 1. De werknemers (...) hebben in elk tijdvak van vierentwintig uur tussen de beëindiging en de hervatting van de arbeid recht op ten minste elf opeenvolgende uren rust. <W 1998-12-04/31, art. 8, 1°, 019; Inwerkingtreding : 27-12-1998>
§ 2. Van het in § 1 bepaalde recht kan worden afgeweken :
1° in de gevallen bedoeld bij artikel 26;
2° voor werkzaamheden die gekenmerkt worden door opgesplitste werkperiodes;
3° in geval van continu-arbeid of van arbeid in opeenvolgende ploegen en uitsluitend in het geval van wisseling van ploegen; het is evenwel verboden om een werknemer in twee opeenvolgende ploegen tewerk te stellen;
4° in de gevallen bedoeld bij een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
(§ 3. De duur van de rusttijd toegekend krachtens § 1 komt bovenop de zondagsrust bedoeld in artikel 11 of bovenop de inhaalrust bedoeld in artikel 16 zodanig dat de werknemer geniet van een werkonderbreking van vijfendertig opeenvolgende uren.
Er kan worden afgeweken van hetgeen bepaald is door het eerste lid, in de gevallen bedoeld in § 2.
In afwijking van het eerste lid kunnen de werknemers tewerkgesteld aan werken van vervoer, hetzij een werkonderbreking overeenkomstig het eerste lid, hetzij een werkonderbreking van zeventig opeenvolgende uren gedurende een periode van twee weken genieten. Deze periode van twee weken kan bij een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst worden verlengd, op voorwaarde dat de werkonderbreking in dezelfde verhouding wordt verlengd.) <W 1998-12-04/31, art. 8, 2°, 019; Inwerkingtreding : 27-12-1998>
Afdeling 7. - (Pauzes). <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998>
```

### inasti-withholding-fr p-40ecd8888463131791df2e9e (context by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Je suis donneur d'ordre
```

### inasti-withholding-fr p-69dc0b3e271b7290618c9d68 (cited by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Service en ligne Check obligation de retenue
Avant chaque paiement d'une facture émise pour des travaux dans les secteurs concernés, vous devez vérifier si une retenue sur facture doit être effectuée.
Cette vérification peut se faire via www.checkobligationderetenue.be. Il vous suffit d'indiquer le numéro d’entreprise de l’entrepreneur (n° BCE) ou l’identifiant de l’entreprise étrangère et vous obtenez immédiatement le résultat.
Votre entrepreneur ou sous-traitant a des dettes sociales dans le statut social des travailleurs indépendants ? L’entreprise est signalée par un statut rouge dans la case « sécurité sociale » et vous devez peut-être retenir 15% du montant dont vous lui êtes redevable et les reverser à l'Institut national d'assurances sociales pour travailleurs indépendants.
Attention ! Le service en ligne indiquera quel pourcentage de la facture doit être retenu. Aucun statut distinct n’a été prévu pour l’obligation de retenue dans le statut social des travailleurs indépendants.
Plusieurs scénarios sont possibles :
Retenue de 35% :
Il existe uniquement une obligation de retenue pour des dettes sociales auprès de l’ONSS et/ou l’Office Patronal d’Organisation et de Contrôle des régimes de sécurité d’existence (OPOC) et/ou le Fonds de Sécurité d’Existence du Gardiennage (FSEG).
Retenue de 15% :
Il existe uniquement une obligation de retenue pour des dettes sociales dans le cadre du statut social des travailleurs indépendants.
Retenue de 50% :
Il y a une obligation de retenue pour des dettes sociales auprès des Fonds (OPOC, FSEG) et/ou de l’ONSS (35%) et en même temps une retenue pour des dettes sociales dans le cadre du statut social des travailleurs indépendants (15%). Ce scénario implique qu’il n’y a pas de dettes fiscales.
Le montant total des retenues sur la facture (tous régimes confondus) ne peut dès lors jamais excéder 50 % du montant total de la facture (hors TVA).
Attention ! Une entreprise ne sera pas désignée comme débitrice de dettes sociales dans le statut social des travailleurs indépendants si elle est déjà désignée comme débitrice de dettes sociales auprès de l'ONSS et de dettes fiscales auprès du SPF Finances.
Lorsque vous devez effectuer une retenue, le service en ligne Check obligation de retenue vous permet de préparer le versement du montant de la retenue sur facture à effectuer pour le compte d'un cocontractant et vous fournit la communication structurée qui doit être reprise lors dudit versement.
Une décision indiquant qu’une retenue sur facture est obligatoire (« statut rouge ») n’est valable qu’au moment de la consultation et est actualisée à chaque consultation.
Une décision indiquant qu’aucune retenue sur facture n’est obligatoire (« statut vert ») ou que l’entreprise ne relève pas du champ d’application («statut gris ») est toujours assortie d’une date de validité expirant lors de la prochaine mise à jour mensuelle (chaque vendredi qui suit le dernier jeudi du mois).
Attention ! Si l’obligation de retenue prend fin en cours de mois, la décision est adaptée sans délai.
```

### inasti-withholding-fr p-76fa335e298d15b4d7d190f3 (context by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Service web Obligation de retenue
Un service web sécurisé a également été développé pour vous permettre de vérifier les décisions d'application de retenue pour des dettes sociales pour une liste d'entreprises. Ce service web Billretainment vous permet également de préparer les paiements lorsque la retenue sur facture s'applique.
Plus d'informations ?
Envoyez un mail à mailbox-ecl-ori@rsvz-inasti.fgov.be.
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-80441ba2c5f1825b1d9f9567 (context by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Uitbreidingstraat 66 - 2600 Berchem
03 203 44 00
Kleinhoefstraat 6 - 2440 Geel
014 63 95 70
Vacatures
Bedrijven controleren
Modeldocumenten
Ik heb een vraag
Evenementen
Opleidingen & Infosessies
Bouwnieuws
Contact
Lid worden
Home » Nieuws » Geen categorie » Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-5b021e0f261028693e46417c (cited by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Uitbreiding van de inhoudingsplicht voor sociale schulden naar zelfstandige aannemers en onderaannemers vanaf 30 oktober 2026
30 oktober 2026
OPGELET: vanaf 30 oktober 2026 dient u bij werken in onroerende staat voor iedere betaling ook te controleren of uw aannemer of onderaannemer onderworpen is aan een inhoudingsplicht wegens sociale schulden binnen het zelfstandigenstatuut. Gelet op het groot aantal zelfstandigen dat actief is in de bouw en aanverwante sectoren is de impact niet klein. Zeker zelfstandigen zonder personeel die samenwerken hebben niet de gewoonte om hun medecontractant te controleren op sociale schulden.
Wat verandert er?
Tot en met 29 oktober 2026 controleerde u bij de betrokken werken op een inhoudingsplicht wegens RSZ- en fiscale schulden. Vanaf vandaag, 30 oktober 2026, komt daar een bijkomend RSVZ-luik bij: ook sociale schulden binnen het zelfstandigenstatuut kunnen aanleiding geven tot een verplichte inhouding. Voor deze nieuwe RSVZ-inhoudingsplicht geldt in 2026 een schuldendrempel van 2.647 euro. Alleen wanneer de in aanmerking genomen sociale schulden samen hoger zijn dan dat bedrag, kan een inhoudingsplicht ontstaan. U hoeft die schulden niet zelf te berekenen: controleer voor iedere betaling via Check Inhoudingsplicht of u een bedrag moet inhouden en doorstorten aan het RSVZ.
Naast achterstallige sociale bijdragen kunnen onder meer de jaarlijkse vennootschapsbijdrage en bepaalde administratieve geldboeten meetellen. Ook aannemersvennootschappen kunnen onder de regeling vallen, onder meer wegens bijdragen waarvoor zij hoofdelijk gehouden zijn voor hun vennoten of mandatarissen. Een vennootschap kan dus inhoudingsplichtig worden door de schulden van haar zaakvoerder.
Voor wie geldt de verplichting?
De verplichting geldt voor professionele opdrachtgevers, aannemers en onderaannemers die werken in onroerende staat laten uitvoeren. Het gaat onder meer om bouw-, verbouwings-, herstellings-, installatie- en bepaalde schoonmaakwerken. Zowel eenmanszaken als
vennootschappen kunnen onder de nieuwe inhoudingsplicht vallen. Particulieren die uitsluitend voor privédoeleinden werken laten uitvoeren, zijn evenwel uitgesloten.
U controleert telkens uw rechtstreekse medecontractant. Bijvoorbeeld:
Uw bouwbedrijf schakelt een zelfstandige stukadoor zonder personeel in: u controleert hem voor betaling.
Een transportbedrijf laat zijn kantoor verbouwen: ook deze opdrachtgever moet zijn aannemer controleren. De aard van de werken is immers bepalend, niet de sector van de opdrachtgever.
Uw onderaannemer besteedt zelf werken uit: hij moet op zijn beurt de onderaannemer controleren aan wie hij betaalt.
Wat moet u doen?
Controleer voor iedere betaling, ook bij deelfacturen, het ondernemingsnummer van uw aannemer of onderaannemer via Check Inhoudingsplicht. Een controle enkel bij de aanvang van de samenwerking volstaat niet.
Controleer de beslissingen voor fiscale schulden, RSZ-schulden en schulden binnen het zelfstandigenstatuut (RSVZ).
Indien de toepassing een inhoudingsplicht voor schulden binnen het zelfstandigenstatuut aangeeft, dient u 15% van het verschuldigde bedrag exclusief btw in te houden en door te storten aan het RSVZ, volgens de betalingsinstructies van de toepassing. De gezamenlijke inhoudingen voor RSVZ-, RSZ- en fiscale schulden bedragen maximaal 50% van het bedrag exclusief btw.
Bewaar het controleresultaat bij uw factuur en het betalingsbewijs.
Wat zijn de gevolgen bij niet-naleving?
Indien u een verplichte RSVZ-inhouding niet toepast, riskeert uw onderneming een administratieve geldboete van 15% van het totale factuurbedrag, met een maximum van 10.578,23 euro in 2026. Die boete kan er bovendien toe leiden dat uw eigen onderneming in het rood verschijnt in de Check Inhoudingsplicht.
```

### embuild-antwerpen-rsvz-withholding-2026-10-30 p-c3d029fc6cad0cc67570d7b6 (context by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
Wenst u bijkomende toelichting of hebt u nog vragen?
Neem in dat geval gerust contact op met Anne-Catherine Deignan (EmBiss) via annecatherine.deignan@embiss.be of via 0470 95 15 76.
EmBiss is de gezamenlijke vennootschap van Embuild Antwerpen en ORBISS sociaal secretariaat en biedt aanvullende, gespecialiseerde juridische en soft HR-begeleiding op maat. U kan er o.a. terecht voor dossiers met betrekking tot inhoudingsplicht en risico’s bij werken met onderaannemers.
```

### social-security-act-1969 p-2e81f493b150b2b7a3791242 (context by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
- iedere onderaannemer ten overstaan van de na hem komende onderaannemers;
4° onderaannemer : eenieder die er zich toe verbindt, hetzij rechtstreeks, hetzij onrechtstreeks, in welk stadium ook, tegen een prijs het aan de aannemer toevertrouwde werk of een onderdeel ervan uit te voeren of te laten uitvoeren of daartoe werknemers ter beschikking te stellen;
5° [4 ...]4
§ 2. [4 ...]4
§ 3. De opdrachtgever die voor de in § 1 vermelde werken een beroep doet op een aannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De aannemer die voor de in § 1 vermelde werken een beroep doet op een onderaannemer die sociale schulden heeft op het ogenblik van het afsluiten van de overeenkomst, is hoofdelijk aansprakelijk voor de betaling van de sociale schulden van zijn medecontractant.
De artikelen 1200 tot en met 1216 van het Burgerlijk Wetboek zijn toepasselijk op de in de vorige leden bedoelde hoofdelijke aansprakelijkheid.
De hoofdelijke aansprakelijkheid wordt beperkt tot de totale prijs van de werken toevertrouwd aan de aannemer of onderaannemer exclusief belasting over de toegevoegde waarde.
De aannemer [8 of de opdrachtgever]8 zonder personeel, die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, wordt gelijkgesteld met een werkgever schuldenaar en is als dusdanig aangegeven in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
De aannemer [8 of de opdrachtgever]8 die bij de Rijksdienst voor sociale zekerheid als werkgever zonder eigen sociale schulden is geïdentificeerd en die hoofdelijk aansprakelijk wordt gesteld bij toepassing van §§ 3 en 4, is aangegeven als schuldenaar in de databank die voor het publiek toegankelijk is, bedoeld in § 4, zesde lid, indien hij de geëiste bedragen niet vereffent binnen de dertig dagen na verzending van een aangetekende ingebrekestelling.
Men verstaat onder eigen sociale schulden, [9 de sommen]9 die verschuldigd kunnen zijn aan de Rijksdienst voor de Sociale Zekerheid [9 of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid]9 in zijn hoedanigheid van werkgever. [11 Wordt beschouwd een schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die niet alle vereiste aangiften tot en met de aangiften betreffende het voorlaatste verlopen kwartaal heeft toegezonden aan de Rijksdienst voor Sociale Zekerheid. Wordt beschouwd een schuldenaar te zijn ten overstaan van een Fonds voor Bestaanszekerheid, de werkgever van wie niet alle gegevens betreffende de brutobezoldigingen van de arbeiders tot en met het voorlaatste verlopen kwartaal ter beschikking zijn van het Fonds voor Bestaanszekerheid.]11 De Koning stelt hiervan een lijst op. [9 Hij kan een bedrag bepalen in bijdragen, opslagen, vaste vergoedingen, verwijlintresten of gerechtskosten onder hetwelk de werkgever niet wordt beschouwd als schuldenaar. Eveneens verduidelijkt Hij welke de gegevens zijn die in het bezit moeten zijn van de Rijksdienst voor Sociale Zekerheid en/of het Fonds voor bestaanszekerheid om het bestaan te beoordelen van de betreffende schuld.]9
Als sociale schulden worden ook beschouwd de sommen die opgeëist worden in het kader van de hoofdelijke aansprakelijkheid in de situaties bedoeld in het vijfde en het zesde lid.
[10 ...]10
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid geldt ook voor de sociale schulden van de vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap die optreedt als aannemer of onderaannemer.
De in deze paragraaf vermelde hoofdelijke aansprakelijkheid is eveneens van toepassing op de sociale schulden van de aannemer of de onderaannemer die ontstaan in de loop van de uitvoering van de overeenkomst.
De hier bedoelde hoofdelijke aansprakelijkheid in hoofde van de opdrachtgever of de aannemer wordt beperkt tot 65 pct. wanneer de [12 in artikel 54, § 4, van het Wetboek van de minnelijke en gedwongen invordering van fiscale en niet-fiscale schuldvorderingen]12 bedoelde hoofdelijke aansprakelijkheid is toegepast in hoofde van dezelfde opdrachtgever of aannemer.
[11 § 3/1. Voor de toepassing van paragraaf 3, zevende lid wordt beschouwd geen schuldenaar te zijn ten overstaan van de Rijksdienst voor Sociale Zekerheid, de werkgever die :
- aan de genoemde Rijksdienst alle geëiste aangiften heeft toegezonden tot en met de aangiften betreffende het voorlaatste verlopen kwartaal;
- niet meer dan 2500,00 EUR verschuldigd is als bijdragen, vermeerderingen, vaste vergoedingen, verwijlinteresten of gerechtskosten;
- in afwijking van het streepje dat voorafgaat, voor de werkgever die ressorteert onder het paritair comité voor het bouwbedrijf, de provisies betaald hebben die bepaald zijn bij artikel 34bis van het koninklijk besluit van 28 november 1969 in uitvoering van de wet van 27 juni 1969 ter herziening van de besluitwet van 28 december 1944 betreffende de sociale zekerheid der werknemers.
```

### social-security-act-1969 p-07a31f6a647d23be01194a45 (cited by lk-ca3582d9-7def-4827-9915-ddbf7c47c311; excerpt; retrieve the complete passage with source.passages)

```text
[... 1285 characters before]
oor hoofdelijk aansprakelijk zijn.
De hoofdelijke aansprakelijkheid wordt in de eerste plaats toegepast in hoofde van de aannemer die een beroep heeft gedaan op de onderaannemer die de sommen die van hem in toepassing van § 3, eerste en tweede lid, worden gevorderd, niet of niet volledig heeft betaald.
Vervolgens wordt een getrapte aansprakelijkheid toegepast ten opzichte van de in een voorafgaand stadium tussenkomende aannemers [8 en in de laatste plaats ten opzichte van de opdrachtgever]8, wanneer de in het vorige lid vermelde aannemer nagelaten heeft de bij hem gevorderde sommen binnen dertig dagen [6 na de verzending van een aangetekende ingebrekestelling ]6 te vereffenen.]5
§ 4. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De aannemer die, voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een onderaannemer die op het ogenblik van de betaling sociale schulden heeft, is verplicht bij die betaling 35 pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan voormelde Rijksdienst, volgens de modaliteiten bepaald door de Koning.
De in deze paragraaf bedoelde inhoudingen en stortingen worden in voorkomend geval beperkt tot het bedrag van de schulden van de aannemer of onderaannemer op het ogenblik van de betaling.
Wanneer de in deze paragraaf bedoelde inhouding en storting correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, wordt de in § 3 bedoelde hoofdelijke aansprakelijkheid niet toegepast.
Wanneer de in deze paragraaf bedoelde inhouding en storting niet correct zijn uitgevoerd bij elke betaling van een deel of het geheel van de prijs aan een aannemer of onderaannemer die op het ogenblik van de betaling sociale schulden heeft, worden bij de toepassing van de in § 3 bedoelde hoofdelijke aansprakelijkheid de eventueel gestorte bedragen in mindering gebracht van het bedrag waarvoor de opdrachtgever of de aannemer aansprakelijk wordt gesteld.
Wanneer de opdrachtgever of de aannemer vaststelt, met behulp van de voor het publiek toegankelijke gegevensbank die is opgericht door de Rijksdienst voor sociale zekerheid en die bewijskracht heeft voor de uitvoering van de §§ 3 en 4, dat hij inhoudingen moet verrichten op de door zijn medecontractant voorgelegde facturen, en wanneer het bedrag van de factuur die hem is voorgelegd hoger is dan of gelijk aan 7 143,00 euro, nodigt hij zijn medecontractant uit om hem een attest over te leggen dat het bedrag van de schuld weergeeft als bijdrage, verhoging van bijdrage, burgerlijke sanctie, nalatigheidsinteresten en gerechtelijke kosten. Het bedoelde attest houdt rekening met de schuld op de dag waarop het is opgesteld. De Koning bepaalt de geldigheidstermijn van dit attest. Indien zijn medecontractant bevestigt dat de schulden hoger zijn dan de te verrichten inhoudingen of wanneer hij het bedoelde attest niet binnen de maand na de aanvraag overlegt, houdt de opdrachtgever of de aannemer 35 pct. van het factuurbedrag in en stort het aan de voormelde Rijksdienst.
De Koning kan het bedrag van 7 143 euro, bedoeld in het voorgaande lid, aanpassen.
Wanneer de aannemer een niet in België gevestigde werkgever is, die geen sociale schulden in België heeft en waarvan alle werknemers in het bezit zijn van een geldig detacheringsbewijs, zijn de inhoudingen, bedoeld in deze paragraaf, niet van toepassing op de aan hem verschuldigde betaling.
De Koning bepaalt de inhoud en de voorwaarden en modaliteiten inzake toezending van de inlichtingen die de personen, bedoeld in deze paragraaf, moeten verstrekken aan voormelde Rijksdienst.
De Koning bepaalt de nadere regelen volgens welke de voormelde Rijksdienst de in toepassing van het eerste en tweede lid gestorte bedragen verdeelt, ter betaling aan de Rijksdienst of aan een Fonds voor bestaanszekerheid in de zin van de wet van 7 januari 1958 betreffende de Fondsen voor bestaanszekerheid, van de bijdragen, de bijdrageopslagen, de burgerlijke sanctie, de verwijlintresten en de gerechtskosten die in welk stadium ook door de medecontractant verschuldigd zijn.
De Koning bepaalt binnen welke termijn dit bedrag kan worden aangerekend, alsook de modaliteiten van terugbetaling of aanwending van het eventueel saldo.
De Koning bepaalt binnen welke termijn de medecontractant het gestorte bedrag recupereert in de mate dat de stortingen het bedrag van de schulden overschrijden.
§ 5. [9 De]9 opdrachtgever die de in § 4, eerste lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storte
[... 107 characters after]
```

### social-security-act-1969 p-d256381376ae461ceb970f84 (context by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
[9 De]9 aannemer die de in § 4, tweede lid, bedoelde storting niet verricht heeft, [9 is,]9 benevens de betaling van het te storten bedrag, aan de voormelde Rijksdienst bovendien een bijslag verschuldigd gelijk aan het te betalen bedrag.
[13 De opdrachtgever bedoeld in het eerste lid of de aannemer bedoeld in het tweede lid kan zijn verweermiddelen indienen binnen dertig dagen na de kennisgeving van de beslissing.
De Rijksdienst voor Sociale Zekerheid kan in functie van de elementen van het dossier een vermindering tot 20 procent van het oorspronkelijke bedrag van de bijslag verlenen.
De Rijksdienst voor Sociale Zekerheid kan gehele vrijstelling van de bijslag verlenen ingeval van overmacht of wanneer de opdrachtgever en de aannemer of de aannemer en de onderaannemer geen sociale schulden hebben op het ogenblik van de toepassing van de bijslag.
Het beroep tegen de beslissing van de Rijksdienst voor Sociale Zekerheid dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]13
§ 6. De vennoten van een tijdelijke handelsvennootschap, een stille handelsvennootschap of een maatschap zijn onderling hoofdelijk aansprakelijk voor de betaling van de sommen die in uitvoering van dit artikel door de tijdelijke handelsvennootschap, de stille handelsvennootschap of de maatschap verschuldigd zijn.
§ 7. Alvorens de werken aan te vatten, moet de aannemer, op wie de opdrachtgever beroep heeft gedaan, volgens de door de Koning bepaalde modaliteiten, aan voormelde Rijksdienst alle juiste inlichtingen verstrekken die nodig zijn om de aard en de belangrijkheid van de werken te ramen en er de opdrachtgever en, in voorkomend geval, in welk stadium ook, de onderaannemers van te identificeren. Indien tijdens de uitvoering van de werken andere onderaannemers tussenkomen, moet deze aannemer voorafgaandelijk de voormelde Rijksdienst hiervan verwittigen.
Daartoe moet iedere onderaannemer die op zijn beurt een beroep doet op een andere onderaannemer, voorafgaandelijk de aannemer daarvan schriftelijk in kennis stellen en hem alle juiste inlichtingen verstrekken, zoals bepaald door de Koning, die nodig zijn om de voormelde Rijksdienst in te lichten.
[1 De aannemer licht de voormelde Rijksdienst in over de begin- en einddatum van de werken. De Koning bepaalt wat moet worden verstaan onder begin- en einddatum van de werken.]1
Op dezelfde wijze, wanneer de aan de voormelde Rijksdienst gemelde tussenkomst van een onderaannemer wordt afgezegd, licht de aannemer de voormelde Rijksdienst hiervan in [1 ...]1.
[7 Voor de toepassing van deze paragraaf, wordt met de aannemer gelijkgesteld :
a) iedere aannemer die zijn eigen opdrachtgever is, dat wil zeggen de in § 1, 1°, a) bedoelde werken zelf uitvoert of laat uitvoeren voor eigen rekening om daarna dat onroerend goed geheel of gedeeltelijk te vervreemden;
b) iedere aannemer [14 , met uitzondering van de Staat, de federale instellingen van openbaar nut, de Gewesten, de Gemeenschappen, de provincies, de gemeenten, de openbare instellingen van sociale zekerheid en andere publiekrechtelijke rechtspersonen die geen enkele economische activiteit uitoefenen,]14 die de in § 1, 1°, a), bedoelde werken voor eigen rekening uitvoert [14 , met uitzondering van de activiteiten van reiniging en/of onderhoud in de zin van artikel 1, § 1, zesde lid, van het koninklijk besluit van 9 februari 1971 tot oprichting van sommige paritaire comités en tot vaststelling van hun benaming en bevoegdheid die ook werk in onroerende staat zijn in de zin van artikel 19, § 2, 2°, derde lid, van het Wetboek van de belasting over de toegevoegde waarde.]14;
c) voor de werken bedoeld in § 1, 1°, b), de persoon die een voorafgaande aangifte moet doen met het oog op de bescherming van de veiligheid en de gezondheid van de werknemers krachtens voormelde wet van 4 augustus 1996.]7
De voormelde Rijksdienst stelt een elektronische kopie van de ontvangen meldingen ter beschikking van de bevoegde diensten van de Federale overheidsdienst Financiën.
Deze meldingen worden ter beschikking gesteld van de inspectiediensten, bedoeld in [2 artikel 16, 1°, van het Sociaal Strafwetboek]2, die er om vragen.
§ 8. De aannemer of diegene die met hem wordt gelijkgesteld, die zich niet schikt naar de verplichtingen van § 7, eerste lid, is aan voormelde Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die niet aan de Rijksdienst werden gemeld. De som die bij de aannemer gevorderd wordt, wordt verminderd met het bedrag dat daadwerkelijk werd betaald aan de Rijksdienst door de onderaannemer met toepassing van de bepaling van het hierna volgende lid.
De onderaannemer die zich niet schikt naar de bepalingen van § 7, tweede lid, is aan de Rijksdienst een som verschuldigd gelijk aan 5 pct. van het totaal bedrag van de werken, exclusief de belasting over de toegevoegde waarde, die hij heeft toevertrouwd aan zijn onderaannemer of aan zijn onderaannemers.
[1 ...]1
§ 9. [7 De Koning kan de toepassing van de §§ 7 en 8 beperken tot de werken waarvan het totaal bedrag hoger is dan een door Hem te bepalen bedrag en waarvoor geen beroep is gedaan op een onderaannemer.
```

### royal-decree-38-1967 p-a8382f1f93e77579d87b517e (context by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
§ 5. Teneinde aan elke opdrachtgever of aannemer de mogelijkheid te geven te voldoen aan [2 de in § 6
bedoelde verplichting]2, kan de opdrachtgever of aannemer aan de hand van [2 de gegevens bedoeld in
paragraaf 4]2, op elk moment nagaan of de aannemer of onderaannemer sociale schulden heeft in de zin van dit
artikel.
```

### royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c (cited by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
§ 6. De opdrachtgever die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
aannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van de [2 voor het publiek
toegankelijke gegevensbank bedoeld in paragraaf 4]2, dat hij sociale schulden heeft, is verplicht bij die betaling 15
pct. van het door hem verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden
en te storten aan het Rijksinstituut voor de sociale verzekeringen der zelfstandigen, volgens de door de Koning
bepaalde regels.
De aannemer die voor de in § 1 vermelde werken een deel of het geheel van de prijs betaalt aan een
onderaannemer van wie, op het ogenblik van de betaling, werd vastgesteld, op basis van een voor het publiek
toegankelijke gegevensbank, dat hij sociale schulden heeft, is verplicht bij die betaling 15 pct. van het door hem
verschuldigde bedrag, exclusief de belasting over de toegevoegde waarde, in te houden en te storten aan het
Rijksinstituut, volgens de door de Koning bepaalde regels.
De Koning bepaalt binnen welke termijn dit bedrag wordt aangerekend op het bedrag van de sociale schulden,
alsook de termijn en de nadere regels van terugbetaling van het eventueel saldo in de mate dat de stortingen het
bedrag van de sociale schulden overschrijden.
De Koning bepaalt de nadere regelen volgens welke de in toepassing van het eerste en tweede lid gestorte
bedragen doorgestort worden naar het sociaal verzekeringsfonds of desgevallend verdeeld worden onder
verschillende sociale verzekeringsfondsen.
```

### royal-decree-38-1967 p-d12402609870d65fa559f543 (context by lk-ca3582d9-7def-4827-9915-ddbf7c47c311)

```text
§ 7. Dit artikel is niet van toepassing op de opdrachtgever-natuurlijke persoon die de in § 1 vermelde werken
uitsluitend voor privédoeleinden laat uitvoeren.
```

### labour-act-1971 p-e680b244339027f674172ea0 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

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

### labour-act-1971 p-121770d601780853e9c32a7a (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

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

### labour-act-1971 p-b1b2620b0375fa0dd3c87764 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
[1 Ingeval een hoger maximum dan 65 uren werd vastgesteld op grond van het vorige lid, kan de Koning de grens vastgesteld in paragraaf 1bis verhogen.]1
De inhaalrust moet worden toegekend naar rata van een volledige rustdag per overschrijding die de bij artikel 19 vastgestelde dagelijkse arbeidsduur bereikt. Zij moet samenvallen met een dag waarop de werknemer normaal zou hebben gewerkt indien hij in toepassing van dit artikel geen inhaalrust had genoten en telt als arbeidstijd voor de berekening van het bij § 1 bedoelde gemiddelde.
In de gevallen waarin zij niet binnen de bij het eerste lid bedoelde periode kan worden toegekend (wegens het bepaalde in het derde lid), wordt de inhaalrust toegekend binnen drie maanden die volgen op het einde van de periode waarin de inhaalrust niet kon worden toegekend. Indien de duur van deze laatste periode evenwel zes maanden overschrijdt, wordt de inhaalrust niet meer toegekend. <W 2005-07-03/46, art. 16, 024; Inwerkingtreding : 19-07-2005>
----------
(1)<W 2013-08-17/26, art. 3, 035; Inwerkingtreding : 01-10-2013 (zie KB 2013-09-11/02, art. 8). Overgangsbepalingen: art. 4>
(2)<W 2017-03-05/03, art. 5, 038; Inwerkingtreding : 01-02-2017>
(3)<W 2026-05-18/09, art. 3, 051; Inwerkingtreding : 01-04-2026>
```

### labour-act-1971 p-02f08231cffd1fe35e64f302 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 27.<W 1998-12-04/31, art. 6, 019; Inwerkingtreding : 27-12-1998> § 1. Behoudens in de bij de artikelen 22, 2°, en 26, § 1, 1° en 2°, en § 2 bedoelde gevallen mag de arbeidsduur nooit meer dan elf uren per dag noch vijftig uren per week overschrijden, zelfs niet bij de gelijktijdige toepassing van verschillende bepalingen.
§ 2. Wanneer arbeid wordt verricht in toepassing van artikel 22, 2°, is de arbeidsduur evenwel steeds begrensd tot twaalf uren per dag en tot vijftig uren per week. De wekelijkse arbeidsduur kan op zesenvijftig uren worden gebracht wanneer de dagelijkse arbeidsduur acht uren niet overschrijdt. Deze dagelijkse en wekelijkse grenzen kunnen worden overschreden in geval van toepassing van artikel 26, § 1, 1° en 2°, en § 2.
§ 3. De Koning kan de overschrijving van de in §§ 1 en 2 voorziene grens van vijftig uren toestaan in de bedrijfstakken, de categorieën van ondernemingen of de takken van ondernemingen waarin deze grens niet kan worden toegepast, behoudens wanneer de werknemer tewerkgesteld wordt in het kader van een arbeidsregeling bedoeld in artikel 38, § 4.
§ 4. De afwijkingen bedoeld in de artikelen 22, 1° en 2°, 23 en 24 zijn niet van toepassing op de nachtarbeiders wanneer hun werk bijzondere risico's met zich meebrengt of belangrijke lichamelijke of geestelijke spanningen. Voor de toepassing van dit lid dient onder nachtarbeider te worden verstaan, diegene die gewoonlijk tewerkgesteld wordt in een arbeidsregeling bedoeld in artikel 38, § 4.
Deze bijzondere risico's of belangrijke lichamelijke of geestelijke spanningen worden gedefinieerd door een door de Koning algemeen verbindend verklaarde collectieve arbeidsovereenkomst of bij ontstentenis van een dergelijke collectieve arbeidsovereenkomst, door de Koning. Deze collectieve arbeidsovereenkomst of, bij ontstentenis ervan, de Koning, kan bepaalde van deze afwijkingen geheel of gedeeltelijk toepasselijk verklaren op de nachtarbeiders, bedoeld in het eerste lid.
[1 § 5. De toepassing van de toegestane afwijkingen door deze wet doet geen afbreuk aan de bepalingen van de richtlijn 2003/88/EG van het Europees Parlement en de Raad van 4 november 2003 betreffende een aantal aspecten van de organisatie van de arbeidstijd.]1
----------
(1)<W 2017-03-05/03, art. 6, 038; Inwerkingtreding : 01-02-2017>
```

### labour-act-1971 p-0eee8e198ce7f5e34d6a54a9 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Art. 28. § 1. De maximumgrenzen van de arbeidsduur bepaald door of krachtens de bepalingen van deze afdeling, mogen worden ingekort ingevolge een algemeen verbindend verklaarde collectieve arbeidsovereenkomst.
§ 2. In de bedrijven of bedrijfstakken waar ongezonde, gevaarlijke of lastige arbeid wordt verricht, kan de Koning de arbeidsduur, zo nodig geleidelijk, onder bepaalde voorwaarden of voor bepaalde categorieën van werknemers, tot (minder dan 40 uren) per week verminderen. <W 20-07-1978, art. 1>
§ 3. De verkortingen van de arbeidsduur die uit de toepassing van deze wet voortvloeien, mogen in geen geval loonsverlaging tot gevolg hebben.
(§ 4. Voor de toepassing van de artikelen 26bis en 29 wordt rekening gehouden met de arbeidsduur zoals vastgesteld bij de collectieve arbeidsovereenkomst (gesloten overeenkomstig de wet van 5 december 1968 betreffende de collectieve arbeidsovereenkomsten en de paritaire comités) die in de onderneming van toepassing is zelfs indien deze niet bij koninklijk besluit algemeen verbindend werd verklaard.) <KBN225 7-12-1983, art. 8> <W 1985-01-22/30, art. 82, 002>
```

### labour-act-1971 p-1457fc4996abf1e76d9c1b92 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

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

### fod-waso-working-time-and-reduction p-88a64ad87b5aa5b35c3e0337 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Principe
De normale grenzen van de arbeidsduur van 8 uren en 40 uren kunnen worden ingekort via verschillende instrumenten. In het algemeen gebeurt deze inkorting via een collectieve arbeidsovereenkomst, gesloten hetzij op het niveau van de sector, hetzij op het niveau van de onderneming. Ze kan echter ook worden gerealiseerd door andere juridische instrumenten, zoals het arbeidsreglement of de individuele arbeidsovereenkomst.
```

### fod-waso-working-time-and-reduction p-de9e5a1463245a42a8635da7 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Arbeidsduurvermindering via collectieve arbeidsovereenkomst
De arbeidsduur kan worden verminderd door:
een sectorale collectieve arbeidsovereenkomst die bij koninklijk besluit algemeen verbindend is verklaard;
een sectorale collectieve arbeidsovereenkomst die niet bij koninklijk besluit algemeen verbindend is verklaard;
of nog een collectieve arbeidsovereenkomst in de onderneming (ondertekend door ten minste één vakbondssecretaris en neergelegd ter griffie van de Algemene Directie Collectieve Arbeidsbetrekkingen).
De grenzen van de arbeidsduur, vastgelegd bij sectorale collectieve arbeidsovereenkomst (al dan niet bij koninklijk besluit algemeen verbindend verklaard) of bij collectieve arbeidsovereenkomst in de onderneming, komen in de plaats van de wettelijke grenzen (Arbeidswet van 16 maart 1971, art. 28). Bijgevolg moet rekening worden gehouden met deze conventionele arbeidsduurgrenzen:
voor de toepassing van de afwijkingen op de maximumgrenzen van de arbeidsduur;
voor de vaststelling van de inhaalrust en voor de berekening van het overloon.
De verkortingen van de arbeidsduur via bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst mogen geen loonsverlaging tot gevolg hebben (Arbeidswet van 16 maart 1971, art. 28, §3). Bijgevolg moeten de uurlonen van de werknemers die per uur worden betaald, aangepast worden: dit is wat men gewoonlijk aanduidt met de term " perequatie van het loon ".
Wanneer de verkorting van de arbeidsduur gebeurt via een sectorale arbeidsovereenkomst die niet algemeen verbindend wordt verklaard of via een collectieve arbeidsovereenkomst in de onderneming, is het behoud van het loon niet wettelijk voorzien.
```

### fod-waso-working-time-and-reduction p-03ae110d663997c6f25dc841 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Arbeidsduurvermindering via andere juridische instrumenten
De arbeidsduurvermindering die plaatsvindt d.m.v. de individuele arbeidsovereenkomst of het arbeidsreglement, heeft in beginsel geen invloed op de toepassing van de bepalingen van de Arbeidswet van 16 maart 1971.
Wanneer de arbeidsduur in de onderneming van 38 uur (zijnde de wekelijkse arbeidsregeling die is vastgelegd bij algemeen verbindend verklaarde CAO) naar 37 uur wordt gebracht ingevolge een aanpassing van het arbeidsreglement, zal de bovengrens van de arbeidsduur op 38 uur blijven voor wat betreft de vaststelling van het recht op inhaalrust en overloon naar aanleiding van gepresteerde overuren.
Een uitzondering op dit principe betreft de collectieve arbeidsduurvermindering onder 38 uur per week die wordt doorgevoerd via het arbeidsreglement in het kader van Titel IV, Hoofdstuk 7, Onderafdeling 6 van de Programmawet van 24 december 2002 waarin voorzien is in een RSZ-doelgroepvermindering.
Wanneer de verkorting van de arbeidsduur gebeurt via de individuele arbeidsovereenkomst of via een aanpassing van het arbeidsreglement, is het behoud van het loon niet wettelijk voorzien.
In de ondernemingen die onder het paritair comité voor het bouwbedrijf ressorteren, worden 6 rustdagen per jaar als vermindering van de arbeidsduur vastgesteld via koninklijk besluit genomen in uitvoering van artikel 2, zesde lid van het koninklijk besluit nr. 213 van 26 september 1983 betreffende de arbeidsduur in de ondernemingen die onder het Paritair Comité voor het bouwbedrijf ressorteren (naast 6 rustdagen per jaar die via sectorale cao worden vastgelegd).
```

### fod-waso-working-time-and-reduction p-7633838c7183bddd99cde9c5 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Inhalen van de overschrijdingen van de normale grenzen van de arbeidsduur
```

### fod-waso-working-time-and-reduction p-ffc76f633abdf02364d7023e (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Principe van inhalen
Elke werknemer die buiten de normale grenzen van de arbeidsduur werd tewerkgesteld in het kader van één of meerdere van bovenvermelde afwijkingen, mag op het einde van de referteperiode niet meer arbeidsuren (of daarmee gelijkgestelde uren) hebben gepresteerd dan het resultaat van de volgende vergelijking:
Aantal weken
in de referteperiode
X
Wekelijkse arbeidsduur
bepaald in de wet of de CAO
=
Maximum aantal arbeidsuren
(of daarmee gelijkgestelde uren)
zijnde, in de loop van één kwartaal, maximum:
13
X
40 uren
=
520 uren
Voor deze berekening worden met arbeidstijd gelijkgesteld:
de rust als gevolg van de toepassing van de regelgeving op de feestdagen (feestdagen, vervangingsdagen en inhaalrustdagen);
de rust geregeld bij een collectieve arbeidsovereenkomst (onder meer deze toegekend in het kader van de vermindering van de arbeidstijd);
de periodes van schorsing van de uitvoering van de arbeidsovereenkomst voorzien bij de wet van 3 juli 1978 betreffende de arbeidsovereenkomsten.
```

### fod-waso-working-time-and-reduction p-45faf50505d414e8c0bd5190 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
De wekelijkse arbeidsduur is de effectieve wekelijkse arbeidsduur en niet deze die gemiddeld wordt toegepast (in een onderneming, waar de wekelijkse arbeidsduur op jaarbasis werd verminderd tot 38 uren door het toekennen van 12 bijkomende rustdagen blijft de effectieve wekelijkse arbeidsduur vastgesteld op 40 uren).
De referteperiode is in principe een trimester, maar zij kan op ten hoogste één jaar (annualisering van de arbeidsduur) worden gebracht bij koninklijk besluit (art. 26bis) (PDF, 424.6 KB) of bij collectieve arbeidsovereenkomst, evenals bij eenvoudige wijziging van het arbeidsreglement in de ondernemingen die niet genieten van de bepalingen van een koninklijk besluit of een collectieve arbeidsovereenkomst.
Gaat het om een arbeidsregeling met nachtprestaties, dan kan de referteperiode enkel verlengd worden via een koninklijk besluit of een bij koninklijk besluit algemeen verbindend verklaarde collectieve arbeidsovereenkomst (en dus per definitie gesloten in een paritair orgaan).
De overuren gepresteerd ten gevolge van een geval van overmacht, moeten niet worden ingehaald. Hetzelfde geldt voor de vrijwillige overuren.
```

### fod-waso-working-time-and-reduction p-e0d25d476532a1335b17f056 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Het naleven van een interne grens
De mogelijkheid die wordt geboden om de arbeidsduur te spreiden over een referteperiode is niet onbeperkt.
De wetgever heeft willen vermijden dat de werknemers worden verplicht tot het leveren van veel prestaties gedurende lange periodes.
Om het regelmatig toekennen van inhaalrust te waarborgen, werd bepaald dat het aantal gepresteerde uren boven de gemiddelde arbeidsduur, op geen enkel ogenblik van de referteperiode een interne grens mag overschrijden. Deze grens werd vastgelegd op 143 uren.
Met andere woorden de arbeidsduur mag, op welk ogenblik ook, nooit meer bedragen dan:
(Wekelijkse arbeidsduur (40u of CAO) X Aantal weken verstreken in de referteperiode) + 143 uren
In een onderneming waar de arbeidsduur 40 uren bedraagt, mag de arbeidsduur op het einde van de van de 6de week 383 uren niet overschrijden ((40 X 6) + 143).
Deze interne grens mag tijdens eenzelfde referteperiode meermaals worden bereikt. Zij heeft dus niet voor gevolg het aantal uren waarmee de grens van de normale wekelijkse arbeidsduur wordt overschreden te beperken tot 78 uren per referteperiode.
Indien gedurende de referteperiode de grens bereikt is, zullen nieuwe overschrijdingen maar kunnen plaatsvinden nadat inhaalrust zal toegekend zijn.
Een collectieve arbeidsovereenkomst die door de Koning algemeen verbindend verklaard is, kan die grens van 143 uren verhogen.
De in de betrokken referteperiode gepresteerde overuren die geen recht doen ontstaan op inhaalrust (bv. vrijwillige overuren) worden niet meegerekend in de interne grens.
```

### fod-waso-working-time-and-reduction p-42a58ec7bd8e655b993ef0c0 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Vermindering van de arbeidsduur door toekenning van bijkomende inhaalrustdagen
De arbeidsduur kan worden verminderd op een gelijkwaardige manier, door bijkomende inhaalrustdagen toe te kennen zonder dat de dagelijkse en wekelijkse arbeidsduur effectief wordt verminderd.
Voorbeeld 1: door b.v. 12 inhaalrustdagen per jaar toe te kennen, wordt de wekelijkse arbeidsduur verminderd tot een gemiddelde van 38 uur op jaarbasis, terwijl de dagelijkse en wekelijkse prestaties 8 uur en 40 uur blijven bedragen.
Voorbeeld 2: de sectorale conventionele arbeidsduur, vastgelegd op 38 uur effectief per week, kan in de onderneming worden verminderd tot 37 uur gemiddeld op jaarbasis, door toekenning van 6 extra rustdagen per jaar.
Deze vorm van arbeidsduurvermindering heeft geen invloed op de maximumgrenzen die in aanmerking worden genomen voor de toepassing van de Arbeidswet. Zo blijft de wekelijkse arbeidsduurgrens behouden op 40 uur (in voorbeeld 1) en op 38 uur (in voorbeeld 2). Bijgevolg moeten deze maximumgrenzen van respectievelijk 40 en 38 uur worden in aanmerking genomen voor wat betreft de vaststelling van het recht op inhaalrust en overloon naar aanleiding van gepresteerde overuren.
In geval van vermindering van de arbeidsduur door toekenning van inhaalrustdagen, is het aangeraden om in de overeenkomst niet alleen de wijze van vastlegging van de inhaalrustdagen te regelen, maar eveneens de toekenningsmodaliteiten daarvan wanneer b.v. de werknemers worden aangeworven of ontslagen in de loop van het jaar… .
Deze vorm van arbeidsduurvermindering kan worden gecombineerd met een effectieve vermindering van de arbeidsprestaties (b.v.: men kan de wekelijkse arbeidsduur verminderen van 38 uur naar 37 uur, door de wekelijkse prestaties op 37u.30 te brengen en 3 inhaalrustdagen toe te kennen).
```

### fod-waso-working-time-and-reduction p-5096c8720dbebb96c8c05841 (cited by lk-cac3c222-329a-44f3-9796-ba332ae18595)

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

### fod-waso-working-time-and-reduction p-2d59a4bc3b89a2ae4a972a13 (context by lk-cac3c222-329a-44f3-9796-ba332ae18595)

```text
Invloed op het loon
De wettelijke arbeidsduurvermindering tot 38 uur, of deze nu gerealiseerd werd vóór 1 januari 2003 via een collectieve arbeidsovereenkomst of via het arbeidsreglement, dan wel vanaf deze datum opgedrongen werd ingevolge de subsidiaire regeling, mag geen loonsverlaging tot gevolg hebben.
```

### labour-act-1971 p-65c485e814289e2bfdea58c7 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 38bis
Afdeling VI. - <Ingevoegd bij W 1997-02-17/47, art. 6; Inwerkingtreding : 08-04-1998> Rusttijden.
```

### labour-act-1971 p-09db5cdadd125c259465466a (cited by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 38ter
Afdeling 7. - (Pauzes). <Ingevoegd bij W 1998-12-04/31, art. 9; Inwerkingtreding : 27-12-1998>
```

### labour-act-1971 p-dd3a64de64dbd7a7f1c84725 (context by lk-cc1b5fb5-fa42-4def-bc2a-f3f842cc351c)

```text
Art. 38quater
HOOFDSTUK IV. - Moederschapsbescherming.
```

### fps-employment-posting-sheet-pc124-en p-14733e0436cc99b12374fb3f (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 3. The organizations that have signed the Collective Labour Agreement, explicitly agree:
• on the principle not to oppose the increase in the internal limit (article 26bis, § 1bis) or the
quota overtime (Article 26bis, § 2bis) to a maximum of 143 hours per year;
• not to negotiate additional benefits accompanying the increase of the internal limit (article
26bis, § 1bis) or of the quota of overtime (Article 26bis, § 2bis) to a maximum of 143 hours
per year
4.4.11.2 Section 2. Approval procedure
```

### fps-employment-posting-sheet-pc124-en p-95ab9ea4877946adec962547 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 10. § 1. The select committee (Article 44 of the joint labour agreement of December 22, 2005)
shall deliver reasoned decisions.
These decisions are taken by consensus of the members present, within a period of six weeks from
the date when the Chairman of the Joint Committee has received the full file as provided for in the
paragraph 2.
Upon a reasoned request from a member of the committee, the period of six weeks referred to in the
paragraph 1 may be extended by two weeks. The chairman of the Joint Committee shall inform the
employer of the extension of the period.
```

### fps-employment-posting-sheet-pc124-en p-2cb38b130da36579074e2a84 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 2. The file shall be complete when it contains all the documents and elements defined in this
agreement.
```

### fps-employment-posting-sheet-pc124-en p-ef5f9b810ff069bcd23d08fe (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 3. The powers of the select committee shall be strictly limited to the verification of the conformity of
the accession agreements and the acts of accession containing the provisions of this agreement.
```

### pc124-cao-2014-06-12-working-time-organisation p-bd70deb8bff18c17a1f207f3 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§1 bis) of van het quotum overuren (artikel années de la limite interne (article 26bis,
26bis, §2bis) tot maximum 143 uur per jaar, §1erbis) ou du quota d'heures supplémentaires
(article 26bis, §2bis),
• niet te onderhandelen over bijkomende • à ne pas négocier d'avantages
voordelen bij de verhoging van de interne supplémentaires lors de l'augmentation à 143
grens (artikel 26bis, §1 bis) of van het quotum heures maximum par année de la limite interne
overuren (artikel 26bis, §2bis) tot maximum (article 26bis, §1erbis) ou du quota d'heures
143 per uur.jaar. supplémentaires (article 26bis, §2bis).
Afdeling 2. Goedkeurinasprocedure Section 2. Procédure d'approbation
```

### pc124-cao-2014-06-12-working-time-organisation p-39e6e5878da28573cb26b6a5 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Artikel 10. § 1. Het Beperkt Comité (artikel 44 van Article 10. § 1". Le Comité restreint (article 44 de
de CAC van 22 december 2005) spreekt zich uit bij la CCT du 22 décembre 2005) se prononce par
gemotiveerde beslissing. décision motivée.
Deze beslissing wordt genomen bij eenparigheid Cette décision est prise, à l'unanimité des
van de aanwezige leden, binnen een termijn van membres présents, dans un délai de six semaines
zes weken vanaf de datum waarop de Voorzitter à dater du jour de la réception, par le Président de
van het Paritair comité het volledige dossier heeft la Commission paritaire, du dossier complet tel que
ontvangen, zoals omschreven in paragraaf 2. défini au paragraphe 2.
Op gemotiveerd verzoek van een lid van het Sur demande motivée d'un membre du Comité
Beperkt Comité, kan de bij lid 1 bedoelde termijn restreint, le délai de six semaines visé à l'alinéa 1er
van zes weken met twee weken worden verlengd. peut être prolongé d'une période de deux
De Voorzitter van het Paritair comité brengt de semaines. Le Président de la Commission paritaire
werkgever op de hoogte van de verlenging van de informe l'employeur de la prolongation du délai.
termijn.
```

### pc124-cao-2014-06-12-working-time-organisation p-c8b8171120786a44943da725 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 2. Het dossier is volledig wanneer het aile in § 2. Le dossier est complet lorsqu'il comporte tous
deze overeenkomst vastgestelde documenten en les documents et éléments déterminés par cette
elementen bevat. convention.
```

### pc124-cao-2014-06-12-working-time-organisation p-d2ca8b9298e38a1feaddaa38 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 3. De bevoegdheid van het Beperkt Comité is § 3. La compétence du Comité restreint est
strikt beperkt tot het nazicht van de conformiteit strictement limitée à la vérification de la conformité
van de toetredingsovereenkomsten en -akten met des actes et des conventions d'adhésion aux
de bepalingen van deze overeenkomst. dispositions de cette convention.
```

### fps-employment-posting-sheet-pc124-en p-03cd08522decc540d9ea85e1 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 2. In derogation of the § 1, the limits for the beginning and end of the working day for the companies
trading building materials, are established during the period from 1 April to 31 October at 5 a.m. and
7.30 p.m. for blue collar workers who are involved in the delivery of building materials. These rules
only apply however provided the employer has submitted an application to the Joint Bargaining
Committee 124.
4.4.9 Final provisions
```

### fps-employment-posting-sheet-pc124-en p-d3ba914e4f618206b34dc402 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 58. This CLA comes into effect on 1 January 2006 and is concluded for an indefinite period
CLA of 12 June 2014 (123 050) (R.D. 10/04/2015 – B.O.G.06/05/2015)
Modernisation of labour law and modification of various CLA on working time organization in
companies governed by the Joint Committee for the construction industry
4.4.10 Purpose of the CLA
```

### fps-employment-posting-sheet-pc124-en p-823cd0bd77979744e874afd0 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 3. This collective labour agreement was concluded in appliance of, among others, the provisions
of:
• The Act of 17 March 1987 and the Collective Labour Agreement No. 42 of 2 June 1987 on the
introduction of new working arrangements in the enterprises;
• The Act of 17 August 2013 on the modernization of labour law and various provisions;
• The R.D.of 11 September 2013 establishing the bargaining procedures for increasing the
internal limit of the working hours which should be respected during the reference period and
of the quota of overtime for which the worker may waive the compensatory rest in application
of the Article 26bis, § 1bis and § 2 bis of the Labour Act of 16 March 1971.
4.4.11 Implementation of Article 26bis of the Labour Act of 16 March 1971
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-cf7e33d11324c9a35fd44088 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-5149cec3fcd17412981dd2ce (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 12 juni 2014, gesloten in het Paritair Comité voor het bouwbedrijf, betreffende de modernisering van het arbeidsrecht en wijziging van verschillende collectieve arbeidsovereenkomsten over arbeidstijdorganisatie in de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-3550dab3ca1ccd0acbd60be7 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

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

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-f193eaf0f2bf28465df842aa (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op werkgevers van de ondernemingen die ressorteren onder het Paritair Comité voor het bouwbedrijf en op de arbeiders die zij tewerkstellen.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
HOOFDSTUK II. - Doel van de collectieve arbeidsovereenkomst
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-bd0ab8e30e9b7d33f0c5658b (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 3. De organisaties die deze collectieve arbeidsovereenkomst hebben ondertekend, verbinden zich uitdrukkelijk :
- zich principieel niet te verzetten tegen de verhoging van de interne grens (artikel 26bis, § 1bis) of van het quotum overuren (artikel 26bis, § 2bis) tot maximum 143 uur per jaar;
- niet te onderhandelen over bijkomende voordelen bij de verhoging van de interne grens (artikel 26bis, § 1bis) of van het quotum overuren (artikel 26bis, § 2bis) tot maximum 143 uur per jaar.
Afdeling 2. - Goedkeuringsprocedure
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-246895c1c5b22ba6f459fa4a (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 10. § 1. Het beperkt comité (artikel 44 van de collectieve arbeidsovereenkomst van 22 december 2005) spreekt zich uit bij gemotiveerde beslissing.
Deze beslissing wordt genomen bij eenparigheid van de aanwezige leden, binnen een termijn van zes weken vanaf de datum waarop de voorzitter van het paritair comité het volledige dossier heeft ontvangen, zoals omschreven in paragraaf 2.
Op gemotiveerd verzoek van een lid van het beperkt comité, kan de bij lid 1 bedoelde termijn van zes weken met twee weken worden verlengd. De voorzitter van het paritair comité brengt de werkgever op de hoogte van de verlenging van de termijn.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-ea50d0d064d82f29c550044f (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 2. Het dossier is volledig wanneer het alle in deze overeenkomst vastgestelde documenten en elementen bevat.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-78c6857f57648896d8929002 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 13. In het 2de lid van artikel 4 van de collectieve arbeidsovereenkomst van 27 november 2008 worden de termen "koninklijk besluit van 12 augustus 2008" vervangen door "koninklijk besluit van 12 juli 2009". Deze wijziging treedt in werking op de datum waarop het koninklijk besluit van 12 juli 2009 van kracht wordt.
HOOFDSTUK VI. - Geldigheidsduur
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-7608da496ba98b97c7b804da (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
Art. 14. § 1. Deze collectieve arbeidsovereenkomst is gesloten voor een onbepaalde duur. Ze treedt in werking op 1 januari 2014. Zij kan door één der partijen worden opgezegd met in achtneming van een opzeggingstermijn van zes maanden. De opzegging wordt betekend bij aangetekend schrijven, gericht aan de voorzitter van het Paritair Comité voor het bouwbedrijf.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-901c244c7e09e0ba09998904 (context by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

```text
§ 2. Artikel 12 van deze collectieve arbeidsovereenkomst treedt in werking op hetzelfde ogenblik als de collectieve arbeidsovereenkomst over de procedureregels en de bijzondere voorwaarden voor de tewerkstelling op zaterdag van studenten die bouwonderwijs volgen.
```

### pc124-labour-law-modernisation-cao-2014-06-12-binding-2015-04-10 p-591fc85f3c2105a6185b3e34 (cited by lk-cda80e0d-c449-44a2-8530-05d4cb8c3912)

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

### pc124-cao-2011-10-13-conditions p-ac0faafb8a5de6bd4f7f48a5 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
-leidingen: al de monteerders-lassers; les: tous les monteurs-soudeurs;
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 7
f) in de ondernemingen voor stukadoors-, cernent- en f) dans les entreprises s'occupant de plafonnage, ci-
voegwerk en in die waar ornemanisten en stafwer- mentage, rejointoyage et dans celles occupant des
kers tewerkgesteld zijn: de geschoolde arbeiders ornemanistes et staffeurs: les ouvriers qualifiés dé-
"stukadoorsafschrijvers van lijstwerk" en "similistuk- nommés "plafonneurs-traceurs de moulures" et "pla-
adoors" genaamd. fonneurs de simili".
Onder "afschrijver van lijstvverk" wordt verstaan de Par "traceur de moulures" on entend l'ouvrier capable
arbeider die de nodige bekwaamheid bezit om zelf de prendre toutes les dispositions nécessaires pour
het lijstwerk af te schrijven en uit te voeren en hiertoe tracer et exécuter lui-même des moulures.
al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwij- g) dans les entreprises de démolition et/ou de retrait
dering van asbest of van asbesthoudende materi- d'asbeste ou de matériaux contenant de l'asbeste:
alen: de arbeiders die zelfstandig de werkplaats kun- les ouvriers qui peuvent préparer le chantier d'une
nen klaarmaken. manière indépendante.
```

### pc124-cao-2011-10-13-conditions p-7668530130a39db10013edce (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Artikel 11. Graad van beroepsbekwaamheid van ge- Article 11. Degré de qualification professionnelle
schoolde arbeiders die tewerkgesteld zijn in de on- pour les ouvriers qualifiés occupés par les entrepri-
dernemingen van schrijn- en timmerwerk, steenhou- ses de menuiserie et charpentes, de taille de pierre,
werij, marmerbewerking, schilder- en decorwerk. de marbrerie, de peinture et décor.
In de ondernemingen van schrijn- en timmerwerk ku- Dans les entreprises de menuiserie et de charpentes
nen de geschoolde arbeiders, volgens de beoorde- en bois, les ouvriers qualifiés peuvent, selon l'appré-
ling van de werkgever een loonbijslag bekomen. ciation de l'employeur, obtenir un supplément de sa-
Deze bijslag wordt berekend op basis van het loon laire. Ce supplément est calculé sur la base du salai-
van de arbeider van de categorie III en de werkgever re de l'ouvrier de la catégorie III et le montant est
bepaalt het bedrag van deze loonbijslag. laissé à l'appréciation de l'employeur.
De zogenaannde "eerste frezers" kunnen evenwel Toutefois, les ouvriers dénommés "premiers tou-
recht hebben op een loonbijslag van tén minste 10% pieurs" peuvent avoir droit à un supplément de salai-
berekend op basis van het loon van de arbeider van re d'au moins 10% calculé sur la base du salaire de
de categorie l'ouvrier de la catégorie III.
In de ondernemingen van marmerbewerking en in Dans les entreprises de marbrerie et de taille de
diegene waar witte en blauwe steen wordt gehou- pierre bleue et blanche, les ouvriers qualifiés ont droit
wen, hebben de geschoolde arbeiders recht op een à un supplément de salaire. Ce supplément est cal-
loonbijslag. Deze bijslag wordt berekend op basis culé sur la base du salaire de l'ouvrier de la catégorie
van het loon van de arbeider van de categorie III en III et le montant est laissé à l'appréciation de l'em-
de werkgever bepaalt het bedrag van deze loonbij- ployeur.
```

### pc124-cao-2011-10-13-conditions p-eff2cf0878af2d4201320838 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
slag.
ln de ondernemingen van schilder- en decorwerk, Dans les entreprises de peinture et décor, les ou-
kunnen de geschoolde arbeiders naar de beoordeling vriers qualifiés peuvent obtenir, selon l'appréciation
van de werkgever een loonbijslag ontvangen. Deze de l'employeur, un supplément de salaire. Ce supplé-
bijslag wordt berekend op het loon van arbeider van ment est calculé sur la base du salaire de l'ouvrier de
de categorie III en de werkgever bepaalt het bedrag la catégorie III et le montant est laissé à l'apprécia-
van deze loonbijslag. tion de l'employeur.
```

### pc124-cao-2011-10-13-conditions p-8067b2b2f3dadbe5e6c624b2 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Artikel 12. Graad van beroepsbekwaamheid van de Article 12. Degré de qualification professionnelle
arbeiders die zekere taken of functies eigen aan het pour les ouvriers exerçant certaines tâches ou fonc-
werk van stortklaar beton uitvoeren. tions inhérentes au travail du béton préparé.
De taken en functies van de arbeiders die zich bezig- Les tâches et fonctions des ouvriers qui s'occupent
houden met de bereiding of het vervoer van stort- de la fabrication et/ou du transport du béton préparé
klaar beton en met het onderhoud worden beloond ainsi que de l'entretien sont rémunérées au niveau
aan het niveau dat tegenover hun kwalificatie staat: de la qualification figurant en regard de chacune d'el-
Arbeidsvoorwaarden — CAO — 13/10/2011 — CCT — Conditions de travail — 8
les:
a) arbeiders die zich bezighouden met de bereiding a) ouvriers occupés à la fabrication et/ou au transport
en/of vervoer van stortklaar beton: du béton préparé:
categorie I: werklui belast met het schoonmaken - catégorie I: préposés au nettoyage des cours, lo-
van binnenplaatsen, lokalen, eetzalen, sanitair, caux, réfectoires, sanitaires, passerelles et gara-
transportbanden en garages; ges;
- categorie II: laders, lossers; - catégorie II: chargeurs, déchargeurs;
- categorie III: hulp bij de productie, hulp bij de catégorie III: aide à la production, aide aux pom-
pomp, hulplaborant, nieuwkomers in het beroep pes, aide laborantin, nouveaux entrants dans le
van betonmixerchauffeur en pompbedienaar; métier de chauffeur camion-mixer et de préposé
aux pompes;
categorie IV: betonmixerchauffeur en pompbe- - catégorie IV: chauffeur camions-mixer et préposé
```

### pc124-cao-2014-06-12-worker-categories p-cdf6e9aff1e7d964f9ae0119 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
-leidingen: al de monteerders-lassers; les: tous les monteurs-soudeurs;
f) in de ondernemingen voor stukadoors-, cernent- en f) dans les entreprises s'occupant de plafonnage, ci-
voegwerk en in die waar ornemanisten en stafwer- mentage, rejointoyage et dans celles occupant des
kers tewerkgesteld zijn: de geschoolde arbeiders ornemanistes et staffeurs: les ouvriers qualifiés dé-
"stukadoorsafschrijvers van lijstwerk" en "similistuk- nommés "plafonneurs-traceurs de moulures" et "pla-
adoors" genaamd. fonneurs de simili".
Onder "afschrijver van lijstwerk" wordt verstaan de Par "traceur de moulures" on entend l'ouvrier capable
arbeider die de nodige bekwaamheid bezit om zelf de prendre toutes les dispositions nécessaires pour
het lijstwerk af te schrijven en uit te voeren en hiertoe tracer et exécuter lui-même des moulures.
al het nodige te doen.
g) in de ondernemingen voor afbraak en/of verwij- g) dans les entreprises de démolition et/ou de retrait
dering van asbest of van asbesthoudende materi- d'asbeste ou de matériaux contenant de l'asbeste:
alen: de arbeiders die zelfstandig de werkplaats kun- les ouvriers qui peuvent préparer le chantier d'une
nen klaarmaken. manière indépendante.
Àrlikel 10. Graad van beroepsbekwaamheid van ge- Article 10. Degré de qualification professionnelle
schoolde arbeiders die tewerkgesteld zijn in de on- pour les ouvriers qualifiés occupés par les entrepri-
dernemingen van schrijn- en timmerwerk, steenhou- ses de menuiserie et charpentes, de taille de pierre,
werij, marmerbewerking, schilder- en decorwerk. de marbrerie, de peinture et décor.
In de ondernemingen van schrijn- en timmerwerk ku- Dans les entreprises de menuiserie et de charpentes
nen de geschoolde arbeiders, volgens de beoorde- en bois, les ouvriers qualifiés peuvent, selon l'appré-
```

### pc124-cao-2014-06-12-worker-categories p-97667117f5b89efadaa3cc46 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
ling van de werkgever een loonbijslag bekomen. ciation de l'employeur, obtenir un supplément de sa-
Deze bijslag wordt berekend op basis van het loon laire. Ce supplément est calculé sur la base du salai-
van de arbeider van de categorie III en de werkgever re de l'ouvrier de la catégorie III et le montant est
bepaalt het bedrag van deze loonbijslag. laissé à l'appréciation de l'employeur.
De zogenaamde "eerste frezers" kunnen evenwel Toutefois, les ouvriers dénommés "premiers tou-
recht hebben op een loonbijslag van ten minste 10% pleurs" peuvent avoir droit à un supplément de salai-
berekend op basis van het loon van de arbeider van re d'au moins 10% calculé sur la base du salaire de
de categorie III. l'ouvrier de la catégorie III.
In de ondernemingen van marmerbewerking en in Dans les entreprises de marbrerie et de taille de
diegene waar witte en blauwe steen wordt gehou- pierre bleue et blanche, les ouvriers qualifiés ont droit
Arbeiderscategorieên — CAO — 12/06/2014 — CCT — Catégories d'ouvriers — 7
wen, hebben de geschoolde arbeiders recht op een à un supplément de salaire. Ce supplément est cal-
loonbijslag. Deze bijslag wordt berekend op basis culé sur la base du salaire de l'ouvrier de la catégorie
van het bon van de arbeider van de categorie III en Ill et le montant est laissé à l'appréciation de l'em-
de werkgever bepaalt het bedrag van deze loonbij- ployeur.
slag.
In de ondernemingen van schilder- en decorwerk, Dans les entreprises de peinture et décor, les ou-
kunnen de geschoolde arbeiders naar de beoordeling vriers qualifiée peuvent obtenir, selon l'appréciation
van de werkgever een loonbijslag ontvangen. Deze de l'employeur, un supplément de salaire. Ce supplé-
bijslag wordt berekend op het bon van arbeider van ment est calculé sur la base du salaire de l'ouvrier de
```

### fps-employment-posting-sheet-pc124-nl p-18eebf43e349d77f253fba54 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. Een aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de aan boord van het
baggermaterieel tewerkgestelde arbeiders, alsmede van de arbeiders die na het aanleggen van de
dijken op het stort zijn tewerkgesteld, met uitzondering van diegenen die tewerkgesteld zijn aan de
voorbereiding van het stort en aan het ophogen van de dijken.
Een andere aanvullende overeenkomst regelt bepaalde arbeidsvoorwaarden van de arbeiders
tewerkgesteld in de betoncentrales die stortklaar beton produceren en leveren aan derden.
PC 124 18
Laatste aanpassing: 13/10/2026
Voor de bij deze aanvullende overeenkomsten niet beoogde gevallen, geldt de huidige CAO
2.2.7.2 Categorieën van arbeiders
```

### fps-employment-posting-sheet-pc124-nl p-96d4ca69b9258b6768cb1cc8 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. In de ondernemingen van schrijn- en timmerwerk kunnen de geschoolde arbeiders, volgens de
beoordeling van de werkgever een loonbijslag bekomen. Deze bijslag wordt berekend op basis van het
loon van de arbeider van de categorie III en de werkgever bepaalt het bedrag van deze loonbijslag.
De zogenaamde "eerste frezers" kunnen evenwel recht hebben op een loonbijslag van tenminste 10%
berekend op basis van het loon van de arbeider van de categorie III.
2.2.7.3 Geldigheidsduur
```

### fps-employment-posting-sheet-pc124-nl p-efbf655ea85b73a369b7dbd2 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 35. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2011. Zij wordt gesloten
voor een onbepaalde tijd
CAO van 12 juni 2014 (123049) (K.B. 10/04/2015 - B.S. 06/05/2015)
2.2.7.4 Loonbijslagen voor bijzondere werken
I. Werken bij de uitvoering waarvan de arbeiders gevoelens van onzekerheid, vrees, onrust, kunnen
ondervinden, in weerwil van de getroffen veiligheidsmaatregelen
```

### fps-employment-posting-sheet-pc124-en p-7dea1eff90987b8f87f8804f (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. A supplementary agreement regulates certain working conditions of the blue collar workers
employed on board the dredging equipment and of the blue collar workers who are employed after the
construction of the dikes, with the exception of those employed in the preparation of the landfill and
the raising of the dikes.
JC 124 17
Latest modification: 13/10/2026
Another supplementary agreement regulates certain working conditions of the blue collar workers
employed in the concrete mills that produce and supply ready-mixed concrete to third parties.
For the cases not envisaged by these supplementary agreements, the current CLA applies
2.2.7.2 Categories of blue collar workers
```

### fps-employment-posting-sheet-pc124-en p-f2ad57b0bf83df9a11db3621 (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. In carpentry and joinery companies, the skilled blue collar workers are entitled to a wage
supplement, according to the appreciation of the employer. This allowance is calculated based on the
wages of a blue collar worker of the category III and the employer determines the amount of the wage
allowance.
The so-called "first millers" however, may be entitled to allowances of at least 10% that are calculated
based on the wage of the worker of category III.
2.2.7.3 Validity
Art.35. This CLA comes into effect on 1 January 2011 and is concluded for an indefinite period
CLA of 12 June 2014 (123049) (R.D.10/04/2015 – B.O.G.06/05/2015)
2.2.7.4 Wage allowances for special work
Activities during the execution of which the blue collar workers may experience feelings of uncertainty,
fear, unrest, in spite of the affected security measures
```

### fps-employment-posting-sheet-pc124-en p-ab2d696b6c32661e6a9302ee (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 2 Due to the particular circumstances in which certain tasks have to be performed, it is justified to
pay a wage allowance for this, since the blue collar workers are confronted to tensions or emotions
linked to extraordinary circumstances.
These wage allowances are consequently only payable for the period during which the blue collar
workers perform the further defined tasks:
• Repairing slate roofs (natural or artificial) or tile roofs on normal roofing situated at a height of
min. 20 meters when the cornices are missing: 10%
• Painting metal skeletons and pylons at a height of min of 15 meters: 10%
• Working with continuously sliding formwork at a height of less than 25 meters: 10%
• Sewerage and other pipes work executed in close slots with a depth of at least 1,70 meters:
10%
• Working in galleries: at boring work until the completion of the provisional lighting and
ventilation-installations and until the safety is guaranteed, in accordance to the general
regulations for labour protection: 10%
• Operators of rock-rip machines if the work is to be performed in difficult circumstances (rocky
embankment and dangerous working conditions): 10%
• Work on the top machine: 15%
• New roof coverings of spires and dome roofs: 25%
• Building and restoring of spires: 25%
• Demolition work to unstable buildings: 25%
```

### fps-employment-posting-sheet-pc124-fr p-f7b9c11f4cdc795d4be71d6b (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 3. Une convention complémentaire régit certaines des conditions de travail des ouvriers occupés
à bord du matériel de dragage, ainsi que des ouvriers occupés à la déverse après confection des
digues, à l'exclusion de ceux occupés à la préparation de la déverse et au surhaussement des digues.
Une autre convention complémentaire régit certaines des conditions de travail des ouvriers occupés
dans les centrales à béton qui produisent et fournissent du béton préparé à des tiers.
CP 124 18
Dernière adaptation: 13/10/2026
Les cas non visés par ces conventions complémentaires tombent sous l'application de la présente
CCT.
2.2.7.2 Catégories d’ouvriers
```

### fps-employment-posting-sheet-pc124-fr p-787f9032cfdcf1d377d914ac (cited by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 11. Dans les entreprises de menuiserie et de charpentes en bois, les ouvriers qualifiés peuvent,
selon l'appréciation de l'employeur, obtenir un supplément de salaire. Ce supplément est calculé sur la
base du salaire de l'ouvrier de la catégorie III et le montant est laissé à l'appréciation de l'employeur.
Toutefois, les ouvriers dénommés "premiers toupieurs" peuvent avoir droit à un supplément de salaire
d'au moins 10% calculé sur la base du salaire de l'ouvrier de la catégorie III.
2.2.7.3 Durée de validité
```

### fps-employment-posting-sheet-pc124-fr p-54741bc3473ecff206aaf3a2 (context by lk-d22cf733-6e6a-4910-9623-c402562fd82d)

```text
Art. 35. La présente convention collective de travail entre en vigueur le 1er janvier 2011 Elle est
conclue pour une durée indéterminée
CCT du 12 juin 2014 (123049) (A.R. 10/04/2015 – M.B. 06/05/2015)
2.2.7.4 Suppléments de salaire pour travaux spéciaux
I. Travaux pour l'exécution desquels les ouvriers sont exposés à éprouver des sentiments d'insécurité,
d'appréhension, d'inquiétude, en dépit des mesures de sécurité prises.
```

### pc124-cao-2005-12-22-working-time p-c5c056a7dfb5d1b566f24184 (cited by lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
Artikel 56. De volgende bepalingen worden opge- Article 56. Les dispositions suivantes sont
heven op de datum van inwerkingtreding van deze abrogées à la date d'entrée en vigueur de cette
collectieve arbeidsovereenkomst: convention collective de travail:
• collectieve arbeidsovereenkomst van 6 de- • convention collective du travail du 6 décembre
cember 1973 betreffende de arbeidsduur, 1973 relative à la durée du travail,
• artikel 2 van de collectieve arbeidsovereen- • article 2 de la convention collective de travail
komst van 4 oktober 2001 tôt uitvoering van du 4 octobre 2001 portant exécution de
sommige bepalingen van het sectoraal ak- certaines dispositions de l'accord sectoriel
koord 2001-2004 van 5 april en 28 juni 2001, 2001-2002 des 5 avril et 28 juin 2001, conclu
gesloten in het Paritair Comité voor het Bouw- au sein de la Commission paritaire de la
bedrijf Construction.
CAO 22/12/2005 16 CCT 22/12/2005
Arbeidstijdorganisatie Organisation temps de travail
```

### pc124-cao-2005-12-22-working-time p-4722a4a5a9950d808c06d5d2 (context by lk-dde67007-33be-4bfe-95bd-877b9ddb3d94)

```text
§ 2. In afwijking van §1 worden de grenzen voor § 2. Par dérogation au § 1 e r , les limites de début et
het begin en einde van de arbeidsdag voor de de fin de la journée de travail dans les entreprises
ondernemingen van de bouwmaterialenhandel, du négoce des matériaux de construction, sont
vastgesteld, tijdens de période gaande van 1 april fixées, pendant la période allant du 1 er avril au 31
tôt en met 31 oktober op 5 uur en 19 u 30 uur voor octobre inclus, à 5 heures et 19 heures 30 pour les
de arbeiders die betrokken worden bij de levering ouvriers préposés à la livraison des matériaux de
van de bouwmaterialen. Deze regeling kan echter construction. Ce régime ne peut cependant être
maar ingaan indien de werkgever daaromtrent een appliqué que si l'employeur en a introduit la
aanvraag heeft ingediend bij het Paritair Comité demande auprès de la Commission paritaire de la
voor het Bouwbedrijf. Construction.
Hoofdstuk 9 - Slotbepalingen Chapitre 9 - Dispositions finales
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-1ef41c6bbcd5b0a7d417d581 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
artikel 11, 2e lid, 1°, vastgestelde dienstjaar, l'article 11, alinéa 2, 10, s'il s'agit du timbre
ais het de getrouwheidszegel betreft; fidélité;
2° 29 april volgend op het einde van het in artikel 2° le 29 avril suivant la fin de l'exercice fixé à
11, 2e lid, 2°, vastgestelde dienstjaar, ais het l'article 11, alinéa 2, 2°, s'il s'agit du timbre
de weerverletzegel betreft. intempéries.
Het voormelde inningsorganisme stuurt tegelijk het L'organisme de perception précité envoie en
in artikel 10, 3e lid bedoelde overzichtsdocument même temps à l'employeur le document de
aan de werkgever. synthèse visé à l'article 10, alinéa 3.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-ec04cd92792c0a37d686fd24 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Article 14. Par dérogation à l'article précédent,
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-a53ae21f60efea458caa6e72 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Artikel 14. Voor de arbeiders die in het dienstjaar
pour les ouvriers qui, au cours de l'exercice, ont
naar Belgié werden gedetacheerd in dienst van
été détachés en Belgique au service d'un
een buitenlandse werkgever, wordt, in afwijking op
employeur étranger, le document visé à l'article 10,
het vorige artikel, het in artikel 10, le lid bedoelde
1' alinéa est envoyé à l'employeur ou à son
document aan de werkgever of diens
représentant en Belgique.
vertegenwoordiger in Belgié opgestuurd.
De buitenlandse werkgever of diens L'employeur étranger ou son représentant en
vertegenwoordiger in Belgié zijn gehouden het Belgique sont tenus de remettre le document aux
document aan de betrokken arbeiders te ouvriers concernés au plus tard à la date indiquée
overhandigen uiterlijk op het in vorig artikel
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 6
ci
vermelde data. à l'article qui précède.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-6d40a2ca2c7dfa47ef546b82 (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Article 15. Si l'ouvrier n'a pas reçu son document
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-2b7d06506ac1239a240bde21 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
artikel 10, le lid bedoelde document op en stuurt
plus tard:
het naar de arbeider, uiterlijk op:.
10 31 oktober volgend op het einde van het in 10 le 31 octobre suivant la fin de l'exercice fixé à
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-c3dd5a8375a28c03ad157055 (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Artikel 13. Op het einde van het dienstjaar maakt
perception visé à l'article 6 établit le document visé
het in artikel 6 bedoelde inningsorganisme het in
à l'article 10, 1 "alinéa et l'envoie à l'ouvrier, au
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-e9a21578915f7b5af45d0d58 (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Artikel 25. De Patronale Dienst voor Organisatie Article 25. Dans les conditions prévues à l'article
en Kontrole van de Bestaanszekerheidsstelsels, 23 des statuts du Fonds de sécurité d'existence
vereniging zonder winstbejag, is onder de bij artikel des ouvriers de la construction, l'Office patronal
23 van de statuten van het Fonds voor d'organisation et de contrôle des régimes de
Bestaanszekerheid van de Werklieden uit het sécurité d'existence, association sans but lucratif,
Bouwbedrijf gestelde voorwaarden, belast met de est chargé de l'organisation administrative,
administratieve, boekhoudkundige en financiôle comptable et financière des opérations résultant de
organisatie van de verrichtingen welke voortvloeien l'application de la présente convention collective
uit de toepassing van deze collectieve de travail.
arbeidsovereenkomst.
Inzonderheid eist het van de in artikel 21 bedoelde Il se fait notamment remettre par les organismes
betalingsinstellingen, de nodige rechtvaardigings- de paiement visés à l'article 21 les états justificatifs
staten met het oog op de toekenning van de nécessaires en vue de leur faire attribuer les
bedragen die deze instellingen nodig hebben om sommes dont ces organismes ont besoin pour faire
hun verplichtingen na te komen. face à leurs obligations.
Hoofdstuk 8 — Geldigheidsduur Chapitre 8 — Durée de validité
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-47f50c9971774ba4fd72f2c4 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Artikel 24. Deze collectieve arbeidsovereenkomst Article 24. La présente convention collective de
treedt in werking op 1 september 2013. De nieuwe travail entre en vigueur le ler septembre 2013. Les
bepalingen over het opmaken en verzenden van nouvelles dispositions concernant l'élaboration et
de documenten van de zegels zijn van toepassing l'envoi des documents des timbres s'appliquent à
voor elke uitgifte van zegels vanaf die datum, ook toutes les émissions de timbres à partir de cette
met betrekking tot voorbije dienstjaren. date, y compris celles relatives aux exercices
précédents.
Deze overeenkomst vervangt de collectieve La présente convention remplace la convention
arbeidsovereenkomst van 13 september 2007 collective de travail du 13 septembre 2007 relative
betreffende de toekenning van getrouwheidszegels à l'octroi des timbres fidélité et intempéries
en weerverletzegels (registratienummer: (numéro d'enregistrement: 87528/C0/1240000).
87528/C0/1240000).
Zij wordt gesloten voor een onbepaalde tijd met Elle est conclue pour une durée indéterminée,
dien verstande dat ze te allen tijde kan worden étant entendu qu'elle peut, en tout temps, être
aangepast aan bepalingen van andere in het mise en concordance avec les dispositions
Paritair Comité voor het Bouwbedrijf gesloten d'autres conventions collectives de travail conclues
collectieve arbeidsovereenkomsten. au sein de la Commission paritaire de la
construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 9
cI
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-fc784ce7de3cc8dd1b9a553d (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Zij kan door één der partijen worden opgezegd met Elle peut être dénoncée par une des parties,
in achtneming van een opzeggingstermijn van 2 moyennant un préavis de deux ans. La
jaar. De opzegging wordt betekend bij dénonciation est signifiée par lettre recommandée,
aangetekend schrijven, gericht aan de Voorzitter adressée au président de la Commission paritaire
van het Paritair Comité voor het Bouwbedrijf. de la Construction.
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 10
```

### pc124-stamps-cao-binding-2019-06-23 p-2ecbccdeb1170620c0bd7927 (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Artikel 1. Deze collectieve arbeidsovereenkomst is van toepassing op de werkgevers en de arbeiders van de ondernemingen die behoren tot het Paritair Comité voor het bouwbedrijf.
Onder "arbeiders" wordt verstaan : de arbeiders en de arbeidsters.
Deze collectieve arbeidsovereenkomst heeft tot doel de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels (registratienummer : 117345/CO/124) te wijzigen ten einde te bepalen dat buitenlandse werkgevers door het verrichten van de Limosa-aangifte automatisch voldoen aan hun inschrijvingsplicht bij PDOK.
HOOFDSTUK II. - Wijzigende bepaling
```

### pc124-stamps-cao-binding-2019-06-23 p-ab1a72d8fbd8ce333f618f10 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Art. 2. Artikel 1, § 2 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt vervangen door de volgende bepalingen :
" § 2. In overeenstemming met artikel 5 van de wet van 5 maart 2002 tot omzetting van de richtlijn 96/71/EG van het Europees Parlement en de Raad van 16 december 1996 betreffende de terbeschikkingstelling van werknemers met het oog op het verrichten van diensten en tot invoering van een vereenvoudigd stelsel betreffende het bijhouden van sociale documenten door ondernemingen die in België werknemers ter beschikking stellen, maken de getrouwheidszegels en weerverletzegels bedoeld bij deze overeenkomst deel uit van de arbeids- en loonvoorwaarden na te leven door een buitenlandse werkgever die in België gedetacheerde werknemers tewerkstelt en wiens activiteit onder de bevoegdheid van het Paritair Comité voor het bouwbedrijf ressorteert.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels zijn evenwel niet van toepassing op de buitenlandse werkgever gevestigd in één van de Lidstaten van de Europese Unie en op de arbeiders die zij tijdelijk in België tewerkstellen, wanneer deze arbeiders, voor de periode van tewerkstelling in België, reeds voordelen genieten, die vergelijkbaar zijn met de getrouwheidszegels.
Een vergelijkbare regeling aan de getrouwheidszegels houdt in dat de werkgever, in toepassing van de regelingen van kracht in zijn land, verplicht is om bovenop het normale loon een premie te betalen (eindejaarspremie, kerstpremie of 13de maand). Gewoonlijk gaat het om een premie die jaarlijks wordt toegekend en waarvan het bedrag ongeveer overeenstemt met een maandwedde. Niet bedoeld zijn vergoedingen met betrekking tot de jaarlijkse vakantie van de werknemer en detacheringsvergoedingen.
De bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de weerverletzegels zijn niet van toepassing op buitenlandse werkgevers en op de arbeiders die zij tijdelijk in België tewerkstellen. De buitenlandse werkgever blijft wel gehouden de algemene Belgische wettelijke bepalingen die de toekenning van een volledig gewaarborgd dagloon garanderen bij onderbreking van de arbeidsdag wegens weerverlet te respecteren.".
```

### pc124-stamps-cao-binding-2019-06-23 p-257c643c8b6e1dc4a214595e (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Art. 3. Artikel 1 van de voormelde collectieve arbeidsovereenkomst van 12 september 2013 wordt aangevuld met een § 3 die als volgt luidt :
"Een buitenlandse werkgever is gehouden zich in te schrijven bij het in artikel 6 bedoelde inningsorganisme.
Een buitenlandse werkgever voldoet automatisch aan voormelde verplichting door het verrichten van de Limosa-aangifte, in toepassing van hoofdstuk 8 van titel IV van de programmawet (I) van 27 december 2006, waarin "bouw" is aangeduid als aard van de diensten verricht in het kader van de detachering in België en de vraag beantwoord is of aan de arbeider een premie betaald wordt die vergelijkbaar is met het in deze collectieve arbeidsovereenkomst bedoelde voordeel van de getrouwheidszegel.
Wanneer een buitenlandse werkgever een vergelijkbare regeling inroept, beoordeelt het voormelde inningsorganisme of die regeling al dan niet vergelijkbaar is overeenkomstig het voorgaande lid en deelt zijn bevindingen mee aan de buitenlandse werkgever. In voorkomend geval bezorgt de buitenlandse werkgever aan het voormelde inningsorganisme, op verzoek van deze laatste, de nodige bijkomende inlichtingen.
De bevinding van het voormelde inningsorganisme dat de bepalingen van deze overeenkomst over de betaling van de bijdragen en de uitgifte en de valorisatie van de getrouwheidszegels niet van toepassing zijn op een buitenlandse werkgever, geldt slechts onder voorbehoud dat de Inspectie Toezicht Sociale Wetten geen vaststellingen doet waaruit zou blijken dat die buitenlandse werkgever toch geen vergelijkbare premie betaalt.".
HOOFDSTUK III. - Geldigheidsduur
```

### pc124-stamps-cao-binding-2019-06-23 p-817354f82bc777940b4e16b2 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Art. 4. Deze collectieve arbeidsovereenkomst treedt in werking op 1 januari 2019.
Zij heeft dezelfde geldigheidsduur en opzegmodaliteiten als de voormelde collectieve arbeidsovereenkomst van 12 september 2013 die zij wijzigt.
Gezien om te worden gevoegd bij het koninklijk besluit van 23 juni 2019.
De Minister van Werk,
K. PEETERS
```

### pc124-stamps-cao-binding-2019-06-23 p-0471cc1b388e8664578b6ceb (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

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

### pc124-stamps-cao-binding-2019-06-23 p-63c2236f55a7abc8e29c95ce (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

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

### pc124-stamps-cao-binding-2019-06-23 p-12025d501fb8151fe7cfe714 (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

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

### pc124-stamps-cao-binding-2019-06-23 p-c2837441aa5b614180ada3f4 (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Artikel 1. Algemeen verbindend wordt verklaard de als bijlage overgenomen collectieve arbeidsovereenkomst van 14 februari 2019, gesloten in het Paritair Comité voor het bouwbedrijf, tot wijziging van de collectieve arbeidsovereenkomst van 12 september 2013 betreffende de toekenning van getrouwheidszegels en weerverletzegels.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-a24a7a61fae0f459a5eaca42 (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
een andere kleur gebruikt op het document.
De zegels vertegenwoordigen, conform de Les timbres représentent, conformément aux
artikelen 2 en 3, 9 % van de bezoldiging voor de articles 2 et 3, 9% de la rémunération pour l'octroi
toekenning van getrouwheidszegels en 2 % van de des timbres fidélité et 2% de la rémunération pour
bezoldiging voor de toekenning van l'octroi des timbres intempéries.
weerverletzegels.
Het voormelde inningsorganisme is tevens belast L'organisme de perception précité est également
met het opmaken van een document bestemd voor chargé d'élaborer un document destiné à
de werkgever dat een overzicht bevat van de l'employeur reprenant une synthèse des timbres
uitgegeven zegels voor de arbeiders die bij hem in émis pour les ouvriers qui ont été à son service
dienst waren tijdens het dienstjaar. durant l'exercice.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-d308309ef2168880dca3d9fc (cited by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Artikel 11. Onder dienstjaar verstaat men de Article 11. Il faut entendre par exercice, la période
Getrouwheids- en weerverletzegels — CAO — 12/09/2013 — CCT — Timbres fidélité et intempéries — 5
ymeese: -..."deemeeefize eagmeerez, AreYAW AM7 "ffe . . emeemezed:em
J
periode van 12 maand begrepen tussen: de 12 mois allant :
10 1 juli en 30 juni van het volgende jaar, wat de 10 du 1 er juillet au 30 juin de l'année suivante en
getrouwheidszegels betreft; ce qui concerne les timbres fidélité;
2° 1 januari en 31 december van hetzelfde jaar, 2° du 1 er janvier au 31 décembre de la même
wat de weerverletzegels betreft. année, en ce qui concerne les timbres
intempéries.
```

### pc124-cao-2013-09-12-fidelity-and-bad-weather-stamps p-0581386d1353dbc92c6d1a6d (context by lk-f1cb7ff9-b8a3-45f4-877c-6b89bdd68c39)

```text
Artikel 12. De gegevens uit de DMFA-aangiften en Article 12. Les données issues des déclarations
de bijzondere aangiftestaten worden opgetekend DMFA et des déclarations spéciales sont
en per bijdrageplichtige werkgever op een enregistrées et portées sur un compte individuel
individuele rekening genoteerd. tenu par employeur assujetti.
Op het einde van elk halfjaar van het dienstjaar A la fin de chaque semestre de l'exercice,
sluit het in artikel 6 bedoelde inningsorganisme de l'organisme de perception visé à l'article 6 clôture
individuele rekening af en maakt een vergelijking le compte individuel et établit une comparaison
tussen het resultaat en de gegevens uit de entre le résultat et les données issues des
aangiften, bedoeld in het vorige lid. déclarations, visées au précédent alinéa.
De aldus opgemaakte verrekening wordt Le décompte ainsi établi est communiqué aux
meegedeeld aan de werkgevers welke hun employeurs n'ayant pas rempli leurs obligations.
verplichtingen niet zijn nagekomen.
Hoofdstuk 5 — Bepalingen betreffende de Chapitre 5 — Dispositions relatives à l'envoi
verzending van de zegels des timbres
```

### labour-act-1971 p-a6e78a280b8b4f7b594cffef (context by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 15. De Koning kan toestaan dat de werknemers twaalf maal per jaar 's zondags tewerkgesteld worden, zonder dat evenwel meer dan vier opeenvolgende weken van dit recht mag gebruik worden gemaakt :
1° in bedrijven die gedurende slechts een gedeelte van het jaar werken of waarin gedurende zekere seizoenen van het jaar intenser wordt gewerkt;
2° in bedrijven die in openlucht worden uitgeoefend en waarin de arbeid kan worden belemmerd door ongunstig weder.
De werkgever die zondagsarbeid met toepassing van het eerste lid doet verrichten, brengt dit binnen vierentwintig uur ter kennis van de door de Koning aangewezen ambtenaar.
```

### labour-act-1971 p-56896541c7333c44d793c993 (cited by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 16. De werknemers die zondagsarbeid verrichten met toepassing van de artikelen 12, 13, 14 en 15, hebben recht op inhaalrust in de loop van de zes dagen die op de bewuste zondag volgen.
De rusttijd bedraagt een volle dag, indien de zondagsarbeid langer dan vier uren heeft geduurd en ten minste een halve dag indien hij niet langer dan vier uren heeft geduurd; in dit laatste geval moet de inhaalrust worden verleend vóór of na 13 uur en op die dag mag niet langer dan vijf uur arbeid worden verricht.
De Koning kan een andere regeling voor inhaalrust voorschrijven. Hij mag evenwel de in het tweede lid bepaalde duur van de inhaalrust niet wijzigen, tenzij om deze vast te stellen op de werkelijke duur van de verrichte zondagsarbeid.
```

### labour-act-1971 p-30572a674f52503287340477 (context by lk-f8d9a6bc-36a0-4f2e-b843-ada67357febd)

```text
Art. 17. <W 1987-03-17/33, art. 19, 002; Inwerkingtreding : 01-07-1987> De werknemers die (arbeid verrichten in opeenvolgende ploegen) kunnen op zondag worden tewerkgesteld op voorwaarde dat hun arbeid een keer per week wordt onderbroken gedurende een periode van vierentwintig opeenvolgende uren waarvan er ten minste achttien op de zondag vallen. <W 1997-02-17/47, art. 2, 017; Inwerkingtreding : 08-04-1998>
```

