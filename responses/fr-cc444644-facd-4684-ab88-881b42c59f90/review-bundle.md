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
  "seconds": 12.0,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 7.1,
  "detail": "run by the remote factory executor at 14b240e4c81919f5ef41bf28b9d3f241151c1ad0"
 }
]
```

## lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621

- inputSha256: `04b3a48a9fc275d9125e81bca10efe8591bc5f7b3d2a95c404b1f0c7baae92aa`
- dependencyDigests: `{}`
- passages: flemish-energy-decree-2009/p-2bf3138f1ca153a8649ff492 (context), flemish-energy-decree-2009/p-7de04c88b2205361fa99bde7 (cited), flemish-energy-decree-2009/p-410487424e33e7e6a818f84c (context), flemish-energy-decree-2010/p-8302dd5647554deab3a18e76 (context), flemish-energy-decree-2010/p-fd302fd2e5a5eb64b350201d (cited), flemish-energy-decree-2010/p-b45b6e1d3b59789b494bab21 (context), flemish-energy-decree-2010/p-31bbefd9eb6a515c60ccf207 (cited), flemish-energy-decree-2010/p-886525db1ce0b948e017af1e (context), flemish-energy-decree-2009/p-46f27aca43fbfd18d9887c1a (context), flemish-energy-decree-2009/p-577ab7366011133eb893b27a (cited), flemish-energy-decree-2009/p-8c3b84d70d2e7b3a5a8ffce2 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621","kind":"amendment","title":"Repeal of predecessor Flemish energy and EPB legislation","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"De volgende regelingen worden opgeheven :"},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"1° de wet van 10 maart 1925 op de electriciteitsvoorziening, voor wat de Vlaamse energiebevoegdheden betreft;"},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"2° het decreet van 17 juli 2000 houdende organisatie van de elektriciteitsmarkt;"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"3° het decreet van 6 juli 2001 houdende de organisatie van de gasmarkt;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"4° het decreet van 2 april 2004 tot vermindering van de uitstoot van broeikasgassen in het Vlaamse Gewest door het bevorderen van het rationeel energiegebruik, het gebruik van hernieuwbare energiebronnen en de toepassing van de flexibiliteitsmechanismen uit het Protocol van Kyoto;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"5° het decreet van 30 april 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaamse Reguleringsinstantie voor de Elektriciteits- en Gasmarkt;"},{"id":"e7","sourceId":"flemish-energy-decree-2009","passageId":"p-7de04c88b2205361fa99bde7","versionId":"1136048","quote":"6° het decreet van 22 december 2006 houdende eisen en handhavingsmaatregelen op het vlak van de energieprestaties en het binnenklimaat voor gebouwen en tot uitvoering van een energieprestatiecertificaat en tot wijziging van artikel 22 van het REG-decreet."},{"id":"e8","sourceId":"flemish-energy-decree-2010","passageId":"p-fd302fd2e5a5eb64b350201d","versionId":"1162426","versionStart":"2011-01-01","quote":"Het Energiedecreet van 8 mei 2009, behoudens titel XIV en artikel 15.2.1, 1°, treedt in werking."},{"id":"e9","sourceId":"flemish-energy-decree-2010","passageId":"p-31bbefd9eb6a515c60ccf207","versionId":"1162428","versionStart":"2011-01-01","quote":"Dit besluit, behoudens artikel 10.1.2 en artikel 10.1.6 waarvan de datum van inwerkingtreding wordt bepaald door de minister, treedt in werking op 1 januari 2011."},{"id":"e10","sourceId":"flemish-energy-decree-2009","passageId":"p-577ab7366011133eb893b27a","versionId":"1136056","versionStart":"2011-01-01","quote":"De Vlaamse Regering bepaalt de datum waarop de verschillende bepalingen van dit decreet in werking treden."}],"actor":{"text":"Flemish legislature","evidenceIds":["e1","e2","e3","e4","e5","e6","e7"]},"action":{"text":"Repeal the listed predecessor electricity, gas, energy-efficiency, regulator and EPB enactments (points 2° to 6°). Point 1° also repeals the law of 10 March 1925 on electricity supply, limited to Flemish energy competences, but that point was excluded from commencement and its entry into force is UNKNOWN (see timing).","evidenceIds":["e1","e2","e3","e4","e5","e6","e7","e8"]},"timing":[{"text":"The Flemish Government sets the date on which the different provisions of the Energy Decree enter into force (Energy Decree art. 15.3.8).","evidenceIds":["e10"]},{"text":"Energiebesluit of 19 November 2010 art. 12.4.1 brings the Energy Decree of 8 May 2009 into force except title XIV and art. 15.2.1, 1°; under its art. 12.4.3 that besluit enters into force on 1 January 2011 (except its arts. 10.1.2 and 10.1.6). The repeals in points 2° to 6° therefore apply from 1 January 2011.","evidenceIds":["e3","e4","e5","e6","e7","e8","e9"]},{"text":"The repeal of the law of 10 March 1925 in point 1° was excluded from that commencement. No archived Flemish Government decision bringing art. 15.2.1, 1° into force was found, so whether that repeal is in force is UNKNOWN.","evidenceIds":["e2","e8","e10"]}],"limitations":["Article 15.2.1. Verify commencement and surviving transitional provisions before excluding a historical source.","Archived wording only; verify authentic publication, operative dates, implementing provisions and case-specific applicability. Empty arrays do not establish absence of conditions or exceptions. Not an executable rule.","LR5 improvement 2026-12-24: commencement added from Energy Decree art. 15.3.8 and Energiebesluit 2010 arts. 12.4.1 and 12.4.3. Points 2° to 6° apply from 1 January 2011. Point 1° (law of 10 March 1925) was excluded from commencement and its entry into force is UNKNOWN; no later commencement decision is archived. The Codex note on art. 15.2.1 says the same but is a publisher note, not law."]}
```

## lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873

- inputSha256: `59cdfdfde70188a033eca6a7a6aea137d9605602ba6ee752a0bad27cb34c1ecc`
- dependencyDigests: `{}`
- passages: gazette-1999-05-21-works-signalling-annexes/p-de8cfa0e5451e499a3567f74 (context), gazette-1999-05-21-works-signalling-annexes/p-3330610e7c3435e8e8bf56fe (cited), gazette-1999-05-21-works-signalling-annexes/p-af27bb28aad58c5b5bf51d65 (cited), gazette-1999-05-21-works-signalling-annexes/p-34ea0f2769bf9db3863bb059 (cited), gazette-1999-05-21-works-signalling-annexes/p-54296e676f09d4a8ced7b778 (cited), gazette-1999-05-21-works-signalling-annexes/p-0641c17db5982d14f57acc9b (context), road-discs-ministerial-decree-1975-12-01/p-2266bb5c4275ca01eb579023 (context), road-discs-ministerial-decree-1975-12-01/p-69e15485620553d69be40e91 (cited), road-discs-ministerial-decree-1975-12-01/p-531d21ff727fdcd85e6c39b9 (context), road-discs-ministerial-decree-1975-12-01/p-21767441dad9565679464bc7 (context), road-discs-ministerial-decree-1975-12-01/p-89f154081b20a7f9345592f3 (cited), road-discs-ministerial-decree-1975-12-01/p-817e07fc70a34835094cba31 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873","kind":"amendment","title":"Ministerial decree of 7 May 1999 amending the ministerial decree of 1 December 1975 on the characteristics of certain discs, signals and plates, art. 1 (Gazette 21 May 1999, in force on publication): in the heading of art. 2 of the 1975 ministerial decree, 'and the group leaders' becomes ', the group leaders and the site supervisors'; the Justel consolidation of the 1975 decree (text updated to 31 May 2002) shows art. 2 as the article on the disc used to stop traffic, with the amended heading","jurisdiction":"BE","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"7 MAI 1999. — Arrêté ministériel modifiant l’arrêté ministériel du"},{"id":"e2","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"1er décembre 1975 déterminant les caractéristiques de certains"},{"id":"e3","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-3330610e7c3435e8e8bf56fe","quote":"la police de la circulation routière, notamment l’article 41.3.2., modifié"},{"id":"e4","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"circulation routière habilite les surveillants de chantiers, tant des"},{"id":"e5","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"aux usagers, de même qu’à arrêter la circulation au moyen d’un disque;"},{"id":"e6","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-af27bb28aad58c5b5bf51d65","quote":"que l’on doit immédiatement fixer quelles sont les caractéristiques de ce"},{"id":"e7","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"Article 1 . Dans l’intitulé de l’article 2 de l’arrêté ministériel du"},{"id":"e8","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"« et les chefs de groupes » sont remplacés par les mots « , les chefs de"},{"id":"e9","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"groupes et les surveillants de chantiers »."},{"id":"e10","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-34ea0f2769bf9db3863bb059","quote":"Artikel 1. In het opschrift van artikel 2 van het ministerieel besluit"},{"id":"e11","sourceId":"gazette-1999-05-21-works-signalling-annexes","passageId":"p-54296e676f09d4a8ced7b778","quote":"Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au"},{"id":"e12","sourceId":"road-discs-ministerial-decree-1975-12-01","passageId":"p-69e15485620553d69be40e91","quote":"Schijf die door de gemachtigde opzichters, de militairen, de signaalgevers, de wegkapiteins (, de groepsleiders en de werkopzichters) gebruikt wordt om het verkeer stil te leggen."},{"id":"e13","sourceId":"road-discs-ministerial-decree-1975-12-01","passageId":"p-69e15485620553d69be40e91","quote":"<MB 1999-05-07/47, art. 1, 004; Inwerkingtreding : 21-05-1999>"},{"id":"e14","sourceId":"road-discs-ministerial-decree-1975-12-01","passageId":"p-89f154081b20a7f9345592f3","quote":"tekstbijwerking tot 31-05-2002"}],"actor":{"text":"Site supervisors (surveillants de chantiers / werfopzichters) who stop traffic with a disc under Road Code art. 41.3.2; the preamble refers to supervisors of public authorities and of private firms.","evidenceIds":["e3","e4","e5","e9"]},"action":{"text":"Art. 1 replaces, in the heading of art. 2 of the ministerial decree of 1 December 1975, the words 'et les chefs de groupes' / 'en de groepsleiders' by ', les chefs de groupes et les surveillants de chantiers' / ', de groepsleiders en de werfopzichters'. It changes a heading; it puts no text or marking on the disc. The Justel consolidation of the 1975 decree (Dutch text, updated to 31 May 2002) shows the amended heading of art. 2, on the disc used to stop traffic, with the note that the ministerial decree of 7 May 1999, art. 1, is in force from 21 May 1999. According to the preamble, the decree is made because the characteristics of the disc with which site supervisors may stop traffic must be fixed immediately.","evidenceIds":["e1","e2","e7","e8","e9","e10","e12","e13","e14","e6"]},"timing":[{"text":"The ministerial decree enters into force on the day of its publication in the Gazette, 21 May 1999 (art. 2); the Justel consolidation of the 1975 decree records the same date for the amendment of art. 2.","evidenceIds":["e11","e13"]}],"limitations":["Source: Official Gazette of 21 May 1999 (gazette-1999-05-21-works-signalling-annexes, archived PDF of the whole issue). The Poppler layout extraction prints the French and Dutch columns side by side on one line, so each quotation is a fragment of one column; both language versions are authentic. This is the wording as first published, not a consolidated text.","The archived PDF is a whole Gazette issue that also holds individual appointments and company notices with personal data (an earlier copy pinned in the risk register); nothing from those pages is used here.","The ministerial decree of 1 December 1975 is archived as a Justel consolidation (road-discs-ministerial-decree-1975-12-01, Dutch text, 'tekstbijwerking tot 31-05-2002'). Its art. 2 is headed as the disc used by authorised supervisors, soldiers, flaggers, road captains, group leaders and site supervisors to stop traffic, with the note MB 1999-05-07/47, art. 1, in force 21 May 1999 (e12, e13); this confirms that art. 2 is the article this decree amends. Justel prints 'werkopzichters' where the Gazette's Dutch text of art. 1 reads 'werfopzichters'; Justel is not an authentic text, and the quotations of art. 1 here are from the Gazette. The second paragraph of art. 2 sets the characteristics of the disc of Road Code arts. 40bis 3 and 41.3.2; they are not stated here. The original Gazette text of the 1975 decree and its annexes (which Justel does not reproduce) are not archived, and any amendment, replacement or regionalisation after the Justel update of 31 May 2002 is unknown.","Preamble (not a condition of art. 1): the recitals state that the royal decree of 7 May 1999 amending the Road Code empowers site supervisors, of public authorities and of private firms, to give directions to road users and to stop traffic with a disc, and that the characteristics of that disc must be fixed immediately to take the necessary safety measures (e4, e5, e6); the decree cites Road Code art. 41.3.2 as amended by the royal decrees of 25 March 1987 and 7 May 1999 (e3).","The royal decree of 7 May 1999 that amends Road Code art. 41 is stated in lk-b89e0523-5fdd-469d-bacd-b34a0ec22c7b. The 1975 Road Code is replaced by federal and regional traffic codes from 1 June 2027, per the regulatory register; the effect on the 1975 ministerial decree is not established here.","For Flie: Flie does not state which disc a site supervisor must carry; the company follows the authority's instructions.","LR5 improvement 2026-12-24: split from the compound record lk-4a088aa2-8167-448e-a87e-8b8eeba144f8, which an Opus initial review (claude-w25-rev-a f1 ATOMICITY MAJOR, f2 EVIDENCE MAJOR, f3, package lp-e8eaa875deaedc266684b88f) and a GPT-6.2 review (chatgpt-20261220-1723-lr7c-c8e2 f1, COVERAGE, MAJOR); a second Opus review (claude-w25-rev-b) passed the joint record with one minor finding. This record states the ministerial decree's art. 1 only and corrects the earlier wording, which said the decree adds site supervisors 'to the heading on the disc': art. 1 amends the heading of art. 2 of the 1975 ministerial decree (claude-w25-rev-a f2). Quotations re-checked against the archived Gazette.","LR5 improvement 2026-12-24: per Opus initial review claude-w25-rev-a f1 (EVIDENCE, MAJOR, package lp-c4f1069141bef8fff65a40f8), the statement that the 1975 ministerial decree is not archived and that art. 2 being the disc article is only inferred was wrong: the Justel consolidation road-discs-ministerial-decree-1975-12-01 is archived, and its art. 2 heading and amendment note were read and quoted (e12 to e14); the title and limitation on the 1975 decree are corrected. Per claude-w25-rev-b f1 (CONDITIONS, MINOR), the preamble recital moved from conditions to the limitations; conditions are now empty.","Unreviewed research proposition; empty claim arrays do not establish the absence of conditions, exceptions or deadlines. Not legal advice and not an executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-4a088aa2-8167-448e-a87e-8b8eeba144f8","evidenceIds":["e7"],"note":"Atomic successor: ministerial decree of 7 May 1999, art. 1 (heading of art. 2 of the ministerial decree of 1 December 1975)."}]}
```

## lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc

- inputSha256: `8488a33623e1b233df3cf74931a7f6945ad02bb3f2e3c5d8f647c9d0e132af57`
- dependencyDigests: `{"lk-f8309631-9650-4389-a7f3-c58ea029d981": "a9404773c1397eb71d71e048be5fde09cd46d30f3aabd97edea269f1bb8835e6"}`
- passages: flemish-energy-decree-2009/p-1d857a2a62193a549d9658af (context), flemish-energy-decree-2009/p-a8d224bac3db9b96f610a209 (cited), flemish-energy-decree-2009/p-a33c1534206bd9495eacf3e0 (context), flemish-energy-decree-2009/p-06e98f08af011158dcbcd225 (context), flemish-energy-decree-2009/p-676f6c7ad2801aa2cc389340 (cited), flemish-energy-decree-2009/p-73c4159b553688da0b29791b (cited), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc","kind":"reference","title":"A private distribution network is connected to the upstream network through only one connection point at any time, unless the operators concerned consent to a multiple connection (Energy Decree art. 4.7.2, third paragraph)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"Het privédistributienet is op elk moment slechts via één aansluitingspunt verbonden met het distributienet, het plaatselijk vervoersnet van elektriciteit, het transmissienet of het vervoersnet, tenzij de betrokken beheerders toestemming verlenen voor een meervoudige verbinding."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-676f6c7ad2801aa2cc389340","versionId":"1540846","versionStart":"2026-03-21","quote":"§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :"},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"2° laadpunten voor voertuigen."}],"actor":{"text":"The operator of the private distribution network and the operators of the distribution network, the local electricity transmission network, the transmission network or the transport network concerned.","evidenceIds":["e1"]},"action":{"text":"A private distribution network is at any time connected to the distribution network, the local electricity transmission network, the transmission network or the transport network through only one connection point.","evidenceIds":["e1"]},"conditions":[{"text":"Private distribution networks are prohibited in principle (art. 4.7.1 § 1); only networks where distribution of electricity or natural gas is inherent and ancillary to the whole of the services the operator supplies to the customer behind it, and charging points for vehicles, are allowed (art. 4.7.1 § 2).","evidenceIds":["e2","e3","e4","e5"]}],"exceptions":[{"text":"A multiple connection is allowed if the operators concerned consent to it.","evidenceIds":["e1"]}],"quantities":[{"text":"One connection point at any time, unless the operators concerned consent to a multiple connection.","evidenceIds":["e1"]}],"limitations":["Research record on art. 4.7.2 of the Energy Decree (original record lk-627f89d2-8d75-4af6-98ee-6dcf14602124). Archived Codex version 1175655 of art. 4.7.2, in force from 26 August 2011 with no end date in the archive; art. 4.7.1 quoted from archived version 1540846 from 21 March 2026. The authentic Belgian Official Gazette text was not read.","The contractual-relationship rule of the first and second paragraphs is in lk-f4a685ae-c821-4c45-9b80-66fb26136876. The prohibition and its exceptions are stated in lk-f8309631-9650-4389-a7f3-c58ea029d981.","LR5 improvement 2026-12-24: split from lk-627f89d2-8d75-4af6-98ee-6dcf14602124 after a blind Opus initial review (claude-w25-rev-a, package lp-1e858cfaa01add3f935b7109) found it joined the contractual-relationship rule and the single-connection-point rule; the art. 4.7.1 scope was added. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-627f89d2-8d75-4af6-98ee-6dcf14602124","evidenceIds":["e1"],"note":"Atomic successor of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-f8309631-9650-4389-a7f3-c58ea029d981","evidenceIds":["e2","e3","e4","e5"],"note":"Art. 4.7.2 governs private distribution networks, which are allowed only within the exceptions of art. 4.7.1 § 2."}]}
```

## lk-f4a685ae-c821-4c45-9b80-66fb26136876

- inputSha256: `a1d0595b81e0bd358d49ac6197deb7b71acdd23fc7557f987e292dd72886d440`
- dependencyDigests: `{"lk-f8309631-9650-4389-a7f3-c58ea029d981": "a9404773c1397eb71d71e048be5fde09cd46d30f3aabd97edea269f1bb8835e6"}`
- passages: flemish-energy-decree-2009/p-1d857a2a62193a549d9658af (context), flemish-energy-decree-2009/p-a8d224bac3db9b96f610a209 (cited), flemish-energy-decree-2009/p-a33c1534206bd9495eacf3e0 (context), flemish-energy-decree-2009/p-06e98f08af011158dcbcd225 (context), flemish-energy-decree-2009/p-676f6c7ad2801aa2cc389340 (cited), flemish-energy-decree-2009/p-73c4159b553688da0b29791b (cited), flemish-energy-decree-2009/p-e3eaad15925407f74be605a1 (context)

```json
{"schemaVersion":"1.2.0","id":"lk-f4a685ae-c821-4c45-9b80-66fb26136876","kind":"reference","title":"Users of a private distribution network have a contractual relationship only with its operator, and the upstream network operator only with the private-network operator (Energy Decree art. 4.7.2, first and second paragraphs)","jurisdiction":"BE-VLG","regulatoryIds":["REG-4819b631-7f3c-4896-8dbc-69b6f477665c"],"evidence":[{"id":"e1","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"De gebruikers van een privédistributienet hebben alleen met de beheerder van het privédistributienet een contractuele relatie, en niet met de distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet waarop het privédistributienet aangesloten is."},{"id":"e2","sourceId":"flemish-energy-decree-2009","passageId":"p-a8d224bac3db9b96f610a209","versionId":"1175655","versionStart":"2011-08-26","quote":"De distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet heeft alleen met de beheerder van het privédistributienet aangesloten op zijn net een reglementaire of contractuele relatie, en niet met de gebruikers van dat privédistributienet."},{"id":"e3","sourceId":"flemish-energy-decree-2009","passageId":"p-676f6c7ad2801aa2cc389340","versionId":"1540846","versionStart":"2026-03-21","quote":"§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden."},{"id":"e4","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :"},{"id":"e5","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;"},{"id":"e6","sourceId":"flemish-energy-decree-2009","passageId":"p-73c4159b553688da0b29791b","versionId":"1540846","versionStart":"2026-03-21","quote":"2° laadpunten voor voertuigen."}],"actor":{"text":"Users of a private distribution network; its operator; the distribution system operator, the operator of the local electricity transmission network, the transmission system operator or the transport network operator to whose network the private network is connected.","evidenceIds":["e1","e2"]},"action":{"text":"The users of a private distribution network have a contractual relationship only with the operator of that network, not with the upstream operators to whose network it is connected. Those upstream operators have a regulatory or contractual relationship only with the operator of the private distribution network connected to their network, not with its users.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Private distribution networks are prohibited in principle (art. 4.7.1 § 1); only networks where distribution of electricity or natural gas is inherent and ancillary to the whole of the services the operator supplies to the customer behind it, and charging points for vehicles, are allowed (art. 4.7.1 § 2).","evidenceIds":["e3","e4","e5","e6"]}],"limitations":["Research record on art. 4.7.2 of the Energy Decree (original record lk-627f89d2-8d75-4af6-98ee-6dcf14602124). Archived Codex version 1175655 of art. 4.7.2, in force from 26 August 2011 with no end date in the archive; art. 4.7.1 quoted from archived version 1540846 from 21 March 2026. The authentic Belgian Official Gazette text was not read.","The single-connection-point rule of the third paragraph is in lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc. The prohibition and its exceptions are stated in lk-f8309631-9650-4389-a7f3-c58ea029d981.","LR5 improvement 2026-12-24: split from lk-627f89d2-8d75-4af6-98ee-6dcf14602124 after a blind Opus initial review (claude-w25-rev-a, package lp-1e858cfaa01add3f935b7109) found it joined the contractual-relationship rule and the single-connection-point rule; the art. 4.7.1 scope was added. Quotations re-checked against the archived Codex text.","Research proposition, not validated; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."],"relationships":[{"type":"SPLIT_FROM","target":"lk-627f89d2-8d75-4af6-98ee-6dcf14602124","evidenceIds":["e1","e2"],"note":"Atomic successor of the compound original, from the same archived text."},{"type":"DEPENDS_ON","target":"lk-f8309631-9650-4389-a7f3-c58ea029d981","evidenceIds":["e3","e4","e5","e6"],"note":"Art. 4.7.2 governs private distribution networks, which are allowed only within the exceptions of art. 4.7.1 § 2."}]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-energy-decree-2009 p-2bf3138f1ca153a8649ff492 (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
In artikel 7 van hetzelfde decreet worden de volgende wijzigingen aangebracht :
1° § 2 wordt vervangen door wat volgt :
« § 2. Voor wat de ononderbroken toevoer van elektriciteit en aardgas betreft, vermeld in artikel 6.1.1 van het Energiedecreet, geeft de lokale adviescommissie binnen dertig kalenderdagen na ontvangst van het verzoek en na een contradictoir onderzoek dat een antwoord geeft op de vraag of de huishoudelijke afnemer niet in een situatie verkeert waardoor afsluiting onverantwoord zou zijn, een advies over onderstaande gevallen :
a) het verzoek van de netbeheerder om de huishoudelijke afnemer af te sluiten, in de gevallen die vermeld zijn in artikel 6.1.2, § 1, eerste lid, 5°, 6°, 7° en 8°, van het Energiedecreet;
b) het verzoek tot heraansluiting van de huishoudelijke afnemer, na beëindiging van de gevallen, vermeld in artikel 6.1.2, § 1, eerste lid, van het Energiedecreet.
Bij ontstentenis van een advies binnen de voormelde termijn wordt het advies over het verzoek van de netbeheerder, vermeld in het eerste lid, a), geacht negatief te zijn.
Bij ontstentenis van een advies binnen de voormelde termijn wordt het advies over het verzoek tot heraansluiting van de huishoudelijke afnemer, vermeld in het eerste lid, b ), geacht positief te zijn. »;
2° in § 4 worden de woorden « of een huishoudelijke aardgasafnemer » geschrapt.
```

### flemish-energy-decree-2009 p-7de04c88b2205361fa99bde7 (cited by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De volgende regelingen worden opgeheven :
1° de wet van 10 maart 1925 op de electriciteitsvoorziening, voor wat de Vlaamse energiebevoegdheden betreft;
2° het decreet van 17 juli 2000 houdende organisatie van de elektriciteitsmarkt;
3° het decreet van 6 juli 2001 houdende de organisatie van de gasmarkt;
4° het decreet van 2 april 2004 tot vermindering van de uitstoot van broeikasgassen in het Vlaamse Gewest door het bevorderen van het rationeel energiegebruik, het gebruik van hernieuwbare energiebronnen en de toepassing van de flexibiliteitsmechanismen uit het Protocol van Kyoto;
5° het decreet van 30 april 2004 tot oprichting van het publiekrechtelijk vormgegeven extern verzelfstandigd agentschap Vlaamse Reguleringsinstantie voor de Elektriciteits- en Gasmarkt;
6° het decreet van 22 december 2006 houdende eisen en handhavingsmaatregelen op het vlak van de energieprestaties en het binnenklimaat voor gebouwen en tot uitvoering van een energieprestatiecertificaat en tot wijziging van artikel 22 van het REG-decreet.
```

### flemish-energy-decree-2009 p-410487424e33e7e6a818f84c (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
Voor distributienetbeheerders die minder dan honderd huishoudelijke afnemers hebben, kan de Vlaamse Regering voorzien in uitzonderingen, voor zover daarvoor een technische of financiële noodzaak bestaat.
```

### flemish-energy-decree-2010 p-8302dd5647554deab3a18e76 (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
§ 2. De volgende regelingen worden opgeheven voor de bevoegdheden van het Vlaamse Gewest :
1° het koninklijk besluit van 27 augustus 1925 op de elektriciteitsvoorziening - verklaring van openbaar nut, gewijzigd bij het koninklijk besluit van 26 november 1973;
2° het koninklijk besluit van 4 december 1933 tot regeling van het innen der rechten wegens gebruik van het openbaar domein voor elektrische leidingen, gewijzigd bij het koninklijk besluit van 11 december 2001 en het besluit van de Vlaamse Regering van 29 maart 2002;
3° het koninklijk besluit van 15 maart 1966 tot heffing van retributies voor de bezetting van het openbaar of privaat domein van de Staat, de provinciën of de gemeenten door installaties voor gasvervoer door middel van leidingen, gewijzigd bij de koninklijke besluiten van 23 november 1984, 11 december 2001 en het besluit van de Vlaamse Regering van 29 maart 2002;
4° het koninklijk besluit van 26 oktober 1967 betreffende de inrichting en de werking van het Vast-Electrotechnisch Comité en van de vaste afdelingen van dit comité, gewijzigd bij het koninklijk besluit van 27 november 1975;
5° het koninklijk besluit van 26 november 1973 betreffende de wegvergunningen bedoeld bij de wet van 10 maart 1925 op de elektriciteitsvoorziening, gewijzigd bij het koninklijk besluit van 26 juni 1978 en het besluit van de Vlaamse Regering van 29 maart 2002;
6° het koninklijk besluit van 26 november 1973 tot vaststelling van de door de Staat, de provinciën, de gemeenten, de verenigingen van gemeenten en de houders van een concessie van elektriciteitsvoorziening te volgen regelen voor het benutten van een weg die geen deel uitmaakt, naargelang het geval, van hun eigen openbaar domein, van dat van de gemeenten aangesloten bij de vereniging van gemeenten, of dat van de concessieverlenende gemeente of van de gemeenten, aangesloten bij de concessieverlenende vereniging van gemeenten, gewijzigd bij het koninklijk besluit van 26 juni 1978 en het besluit van de Vlaamse Regering van 29 maart 2002;
7° het koninklijk besluit van 10 februari 1983 houdende aanmoedigingsmaatregelen voor het rationeel energieverbruik, gewijzigd bij de besluiten van de Vlaamse Regering van 16 december 1992, 16 juni 1998, 16 april 2004, 15 juli 2005 en 29 mei 2009.
```

### flemish-energy-decree-2010 p-fd302fd2e5a5eb64b350201d (cited by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
Het Energiedecreet van 8 mei 2009, behoudens titel XIV en artikel 15.2.1, 1°, treedt in werking.
```

### flemish-energy-decree-2010 p-b45b6e1d3b59789b494bab21 (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
Dit besluit wordt aangehaald als : het Energiebesluit van 19 november 2010.
```

### flemish-energy-decree-2010 p-31bbefd9eb6a515c60ccf207 (cited by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
Dit besluit, behoudens artikel 10.1.2 en artikel 10.1.6 waarvan de datum van inwerkingtreding wordt bepaald door de minister, treedt in werking op 1 januari 2011.
```

### flemish-energy-decree-2010 p-886525db1ce0b948e017af1e (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De Vlaamse minister, bevoegd voor het energiebeleid, is belast met de uitvoering van dit besluit.
```

### flemish-energy-decree-2009 p-46f27aca43fbfd18d9887c1a (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De Vlaamse Regering kan de bepalingen van het Energiedecreet coördineren, met inachtneming van de wijzigingen die daarin uitdrukkelijk of stilzwijgend zijn aangebracht tot aan het tijdstip van de coördinatie.
Te dien einde kan de Vlaamse Regering :
1° de volgorde en de nummering van de te coördineren bepalingen veranderen en in het algemeen de teksten naar de vorm wijzigen;
2° de verwijzingen die voorkomen in de te coördineren bepalingen, met de nieuwe nummering overeenbrengen;
3° zonder afbreuk te doen aan de beginselen die in de te coördineren bepalingen vervat zijn, de redactie ervan wijzigen teneinde ze onderling te doen overeenstemmen en eenheid in de terminologie te brengen;
4° in de bepalingen die niet in de coördinatie worden opgenomen, de verwijzingen naar de gecoördineerde bepalingen aanpassen.
De coördinatie zal het volgende opschrift dragen : « Decreet houdende algemene bepalingen betreffende het energiebeleid, gecoördineerd op [...] ».
```

### flemish-energy-decree-2009 p-577ab7366011133eb893b27a (cited by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De Vlaamse Regering bepaalt de datum waarop de verschillende bepalingen van dit decreet in werking treden.
```

### flemish-energy-decree-2009 p-8c3b84d70d2e7b3a5a8ffce2 (context by lk-7ce605bc-2747-4e2f-a5e0-8c8a32715621)

```text
De netbeheerder en zijn werkmaatschappij eerbiedigen de vertrouwelijkheid van alle persoonlijke en commerciële gegevens die ze bij de uitoefening van hun taken verwerven.
De netbeheerder en zijn werkmaatschappij nemen de nodige maatregelen om de toegang tot die gegevens en de verwerking van die gegevens te beperken tot de leden van het orgaan dat belast is met de dagelijkse leiding van de netbeheerder of zijn werkmaatschappij, en de personeelsleden die die gegevens nodig hebben voor de uitoefening van hun taken.
De netbeheerder en zijn werkmaatschappij voorkomen ook dat informatie over hun eigen activiteiten die commercieel voordeel kan opleveren, op discriminerende wijze wordt vrijgegeven.
```

### gazette-1999-05-21-works-signalling-annexes p-de8cfa0e5451e499a3567f74 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 3. Notre Ministre de l’Intérieur et Notre Secrétaire d’Etat à la Art. 3. Onze Minister van Binnenlandse Zaken en Onze Staatssecre-
Sécurité sont chargés, chacun en ce qui le concerne, de l’exécution du taris voor Veiligheid zijn, ieder wat hem betreft, belast met de
présent arrêté. uitvoering van dit besluit.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Ministre de la Santé publique, De Minister van Volksgezondheid,
M. COLLA M. COLLA
Le Ministre des Affaires étrangères, De Minister van Buitenlandse Zaken,
E. DE RYCKE E. DE RYCKE
La Ministre de l’Emploi et du Travail, De Minister van Tewerkstelling en Arbeid,
Mme M. SMET Mevr. M. SMET
Le Ministre de la Justice, De Minister van Justitie,
T. VAN PARYS T. VAN PARYS
Le Ministre de la Défense nationale, De Minister van Landsverdediging,
J.-P. PONCELET J.-P. PONCELET
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
```

### gazette-1999-05-21-works-signalling-annexes p-3330610e7c3435e8e8bf56fe (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
c
F. 99 — 1429 [C − 99/14133] N. 99 — 1429 [C − 99/14133]
7 MAI 1999. — Arrêté ministériel modifiant l’arrêté ministériel du 7 MEI 1999. — Ministerieel besluit tot wijziging van het ministerieel
1er décembre 1975 déterminant les caractéristiques de certains besluit van 1 december 1975 tot vaststelling van de kenmerken van
disques, signalisations et plaques, prescrits par le règlement bepaalde schijven, bebakeningen en platen die voorgeschreven
général sur la police de la circulation routière zijn door het algemeen reglement op de politie van het wegverkeer
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975, houdende
la police de la circulation routière, notamment l’article 41.3.2., modifié algemeen reglement op de politie van het wegverkeer, inzonderheid op
par les arrêtés royaux des 25 mars 1987 et 7 mai 1999; artikel 41.3.2., gewijzigd bij de koninklijke besluiten van 25 maart 1987
en 7 mei 1999;
Vu l’arrêté ministériel du 1er décembre 1975 déterminant les caracté- Gelet op het ministerieel besluit van 1 december 1975 tot vaststelling
ristiques de certains disques, signalisations et plaques, prescrits par le van de kenmerken van bepaalde schijven, bebakeningen en platen die
règlement général sur la police de la circulation routière, modifié par les voorgeschreven zijn door het algemeen reglement op de politie van het
arrêtés ministériels des 15 avril 1980, 25 mars 1987, 26 novembre 1997 wegverkeer, gewijzigd bij de ministeriële besluiten van 15 april 1980,
et 9 octobre 1998; 25 maart 1987, 26 november 1997 en 9 oktober 1998;
```

### gazette-1999-05-21-works-signalling-annexes p-af27bb28aad58c5b5bf51d65 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, §1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
17808 MONITEUR BELGE — 21.05.1999 — BELGISCH STAATSBLAD
Considérant que l’arrêté royal du 7 mai 1999 modifiant l’arrêté royal Overwegende dat het koninklijk besluit van 7 mei 1999 tot wijziging
du 1er décembre 1975 portant règlement général sur la police de la van het koninklijk besluit van 1 december 1975 houdende algemeen
circulation routière habilite les surveillants de chantiers, tant des reglement op de politie van het wegverkeer de werfopzichters, zowel
autorités publiques que d’entreprises privées, à donner des indications van de openbare overheid als van de privé ondernemingen, de
aux usagers, de même qu’à arrêter la circulation au moyen d’un disque; bevoegdheid geeft om aan weggebruikers aanwijzingen te geven
que l’on doit immédiatement fixer quelles sont les caractéristiques de ce alsmede het verkeer stil te leggen met behulp van een schijf; dat
disque afin de prendre les mesures de sécurité nécessaires, onverwijld moet vastgelegd worden welke de karakteristieken van
deze schijf zijn om de nodige veiligheidsmaatregelen te nemen,
Arrêtent : Besluiten :
er
```

### gazette-1999-05-21-works-signalling-annexes p-34ea0f2769bf9db3863bb059 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Article 1 . Dans l’intitulé de l’article 2 de l’arrêté ministériel du Artikel 1. In het opschrift van artikel 2 van het ministerieel besluit
1er décembre 1975 déterminant les caractéristiques de certains disques, van 1 december 1975 tot vaststelling van de kenmerken van bepaalde
signalisations et plaques, prescrits par le règlement général sur la police schijven, bebakeningen en platen die voorgeschreven zijn door het
de la circulation routière modifié par les arrêtés ministériels des algemeen reglement op de politie van het wegverkeer, gewijzigd bij de
15 avril 1980, 25 mars 1987, 26 novembre 1997 et 9 octobre 1998, les mots ministeriële besluiten van 15 april 1980, 25 maart 1987, 26 novem-
« et les chefs de groupes » sont remplacés par les mots « , les chefs de ber 1997 en 9 oktober 1998, worden de woorden « en de groepsleiders »
groupes et les surveillants de chantiers ». vervangen door de woorden « , de groepsleiders en de werfopzich-
ters ».
```

### gazette-1999-05-21-works-signalling-annexes p-54296e676f09d4a8ced7b778 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 2. Le présent arrêté entre en vigueur le jour de sa publication au Art. 2. Dit besluit treedt in werking de dag waarop het in het
Moniteur belge. Belgisch Staatsblad wordt bekendgemaakt.
Donné à Bruxelles, le 7 mai 1999. Gegeven te Brussel, 7 mei 1999.
ALBERT ALBERT
Par le Roi : Van Koningswege :
Le Ministre de l’Intérieur, De Minister van Binnenlandse Zaken,
L. VAN DEN BOSSCHE L. VAN DEN BOSSCHE
Le Secrétaire d’Etat à la Sécurité, De Staatssecretaris voor Veiligheid,
J. PEETERS J. PEETERS
c
F. 99 — 1430 [C − 99/14134] N. 99 — 1430 [C − 99/14134]
7 MAI 1999. — Arrêté ministériel relatif à la signalisation 7 MEI 1999. — Ministerieel besluit betreffende het signaleren
des chantiers et des obstacles sur la voie publique van werken en verkeersbelemmeringen op de openbare weg
Le Ministre de l’Intérieur et le Secrétaire d’Etat à la Sécurité, De Minister van Binnenlandse Zaken en de Staatssecretaris
voor Veiligheid,
Vu la loi relative à la police de la circulation routière, coordonnée le Gelet op de wet betreffende de politie over het wegverkeer,
16 mars 1968, notamment l’article 1er, modifié par les lois des gecoördineerd op 16 maart 1968, inzonderheid op artikel 1, gewijzigd
21 juin 1985 et 20 juillet 1991; bij de wetten van 21 juni 1985 en 20 juli 1991;
Vu l’arrêté royal du 1er décembre 1975 portant règlement général sur Gelet op het koninklijk besluit van 1 december 1975 houdende
la police de la circulation routière, notamment l’article 60.2.; algemeen reglement op de politie van het wegverkeer, inzonderheid op
```

### gazette-1999-05-21-works-signalling-annexes p-0641c17db5982d14f57acc9b (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
artikel 60.2.;
Vu l’association des gouvernements de région à l’élaboration du Gelet op de omstandigheid dat de gewestregeringen bij het ontwer-
présent arrêté; pen van dit besluit betrokken zijn;
Vu les lois sur le Conseil d’Etat, coordonnées le 12 janvier 1973, Gelet op de wetten op de Raad van State, gecoördineerd op
notamment l’article 3, § 1er, remplacé par la loi du 4 juillet 1989 et 12 januari 1973, inzonderheid op artikel 3, §1, vervangen bij de wet van
modifié par la loi du 4 août 1996; 4 juli 1989 en gewijzigd bij de wet van 4 augustus 1996;
Vu l’urgence; Gelet op de dringende noodzakelijkheid;
Considérant que le présent arrêté est une des mesures essentielles Overwegende dat dit besluit één van de essentiële maatregelen is
arrêtées par le Ministre des Transports et le Secrétaire d’Etat à la waartoe de Minister van Vervoer en de Staatssecretaris voor Veiligheid
Sécurité dans le cadre du programme d’urgence visant à accroı̂tre la hebben besloten in het kader van het urgentieprogramma om de
sécurité du transport par route; que de nombreux accidents, dont veiligheid van het wegvervoer te verhogen; dat heel wat ongevallen,
certains graves et mortels, sont survenus à hauteur de chantiers sur la waarvan sommige ernstig en met dodelijke afloop, gebeurd zijn ter
voie publique et qu’il convient de renforcer la signalisation minimale hoogte van werken op de openbare weg en dat het bijgevolg
desdits chantiers; qu’il convient en outre de mieux prendre en compte noodzakelijk is de minimale signalisatie van deze werken te verbeteren;
la sécurité des usagers faibles; que ces mesures doivent être prises sans dat bovendien beter rekening moet gehouden worden met de veilig-
délai, heid van de zwakke weggebruikers; dat deze maatregelen zonder
verwijl moeten uitgevaardigd worden,
Arrêtent : Besluiten :
CHAPITRE Ier. — Signalisation des chantiers HOOFDSTUK I. — Signaleren van werken
```

### road-discs-ministerial-decree-1975-12-01 p-2266bb5c4275ca01eb579023 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Artikel 1. <MB 2002-05-14/37, art. 1, 005; Inwerkingtreding : 31-03-2003> Parkeerschijf.
1.1. De parkeerschijf bedoeld in artikel 27.1.1. van het koninklijk besluit van 1 december 1975, houdende algemeen reglement op de politie van het wegverkeer, bevindt zich in een omslag met één ruit waarvan de kleuren, de vermeldingen en de afmetingen conform bijlage 1 bij dit besluit zijn.
1.2. De aanwijzingen in de ruit moeten door een waarnemer die zich voor het voertuig bevindt, kunnen gelezen worden.
1.3. Het is verboden parkeerschijven die niet conform bijlage 1 bij dit besluit zijn, te verkopen, te koop te stellen of kosteloos rond te delen.
1.4. Geen enkele andere vermelding dan die waarin in bijlage 1 wordt voorzien, mag op de voorzijde van de omslag worden aangebracht.
```

### road-discs-ministerial-decree-1975-12-01 p-69e15485620553d69be40e91 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 2. <MB 25-03-1987, art. 2> Schijf die door de gemachtigde opzichters, de militairen, de signaalgevers, de wegkapiteins (, de groepsleiders en de werkopzichters) gebruikt wordt om het verkeer stil te leggen. <MB 1999-05-07/47, art. 1, 004; Inwerkingtreding : 21-05-1999>
De schijf bedoeld in de artikelen 40bis 3 en 41.3.2. van hetzelfde besluit, moet een middellijn hebben van ten minste 0,15 m en het verkeersbord C3 op beide zijden afbeelden; (deze moeten voorzien zijn :
- hetzij van reflecterende produkten;
- hetzij van een eigen verlichting in de rode rand;
- hetzij van de twee middelen samen.) <MB 1997-11-26/30, art. 1, 002; Inwerkingtreding : 15-12-1997>
```

### road-discs-ministerial-decree-1975-12-01 p-531d21ff727fdcd85e6c39b9 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Art. 2bis. <Ingevoegd bij MB 15-04-1980, art. 3> Minimum afmetingen van de signalisatie van de voertuigen die de groepen wielertoeristen begeleiden.
De signalisatie bedoeld in artikel 43bis 5. van hetzelfde besluit moet de minimum afmetingen hebben die in de bijlage tot dit besluit zijn aangeduid.
```

### road-discs-ministerial-decree-1975-12-01 p-21767441dad9565679464bc7 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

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
Dossiernummer : 1975120133
Naar boven
Naar boven
```

### road-discs-ministerial-decree-1975-12-01 p-89f154081b20a7f9345592f3 (cited by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Titel
1975120125
1 DECEMBER 1975. - [Ministerieel besluit tot vaststelling van de kenmerken van bepaalde schijven, bebakeningen [en platen] die voorgeschreven zijn door het algemeen reglement op de politie van het wegverkeer.] (MB 25-03-1987, art. 1) (MB 1998-10-09/30, art. 8, 1°, 003; Inwerkingtreding : 01-11-1998) (NOTA : Raadpleging van vroegere versies vanaf 08-05-1987 en tekstbijwerking tot 31-05-2002)
Publicatie: 9 december 1975
Nummer: 1975120125
bladzijde: 15713
Dossiernummer: 1975-12-01/33
Inwerkingtreding : 1 mei 1976
Erratum :Publicatie van 13 december 1975, nummer 1975120127, ERRATUM
4 gearchiveerde versies
4 uitvoeringbesluiten
```

### road-discs-ministerial-decree-1975-12-01 p-817e07fc70a34835094cba31 (context by lk-dbd3d948-c9bc-4b2f-a547-1378f65e8873)

```text
Inhoudstafel
```

### flemish-energy-decree-2009 p-1d857a2a62193a549d9658af (context by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876)

```text
Iedere beheerder van het gesloten distributienet maakt de geldende tarieven en voorwaarden voor de aansluiting op zijn net bekend aan de achterliggende netgebruikers.
```

### flemish-energy-decree-2009 p-a8d224bac3db9b96f610a209 (cited by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876)

```text
De gebruikers van een privédistributienet hebben alleen met de beheerder van het privédistributienet een contractuele relatie, en niet met de distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet waarop het privédistributienet aangesloten is.
De distributienetbeheerder, de beheerder van het plaatselijk vervoersnet van elektriciteit, de transmissienetbeheerder of de beheerder van het vervoersnet heeft alleen met de beheerder van het privédistributienet aangesloten op zijn net een reglementaire of contractuele relatie, en niet met de gebruikers van dat privédistributienet.
Het privédistributienet is op elk moment slechts via één aansluitingspunt verbonden met het distributienet, het plaatselijk vervoersnet van elektriciteit, het transmissienet of het vervoersnet, tenzij de betrokken beheerders toestemming verlenen voor een meervoudige verbinding.
```

### flemish-energy-decree-2009 p-a33c1534206bd9495eacf3e0 (context by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876)

```text
De beheerder van een privédistributienet is verantwoordelijk voor het beheer en onderhoud van zijn privédistributienet.
```

### flemish-energy-decree-2009 p-06e98f08af011158dcbcd225 (context by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876)

```text
§ 4. Tegen een weigering, opschorting of beëindiging van toegang tot het gesloten distributienet kan overeenkomstig artikel 4.1.36, zonder voorafgaande bemiddeling, een geschillenbeslechtingsprocedure gevoerd worden bij de Vlaamse Nutsregulator.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang onterecht was, geeft de beheerder van het gesloten distributienet de betrokken persoon alsnog of opnieuw toegang tot zijn net.
Als de Vlaamse Nutsregulator oordeelt dat de weigering, opschorting of beëindiging van de toegang terecht was, heeft de betrokken persoon de mogelijkheid zich te wenden tot de beheerder van het net waaraan het gesloten distributienet gekoppeld is.
```

### flemish-energy-decree-2009 p-676f6c7ad2801aa2cc389340 (cited by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876)

```text
§ 1. De aanleg en het beheer van een privédistributienet is principieel verboden.
```

### flemish-energy-decree-2009 p-73c4159b553688da0b29791b (cited by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876)

```text
§ 2. In afwijking van paragraaf 1 is de aanleg en het beheer van volgende privédistributienetten toegelaten :
1° privédistributienetten waarbij de distributie van elektriciteit of aardgas een inherent en ondergeschikt karakter heeft ten opzichte van het geheel van diensten die door de beheerder van het privédistributienet aan de achterliggende afnemer worden geleverd, zoals bij garageverhuur, bij verhuur van een studentenkamer, een verblijfplaats in een recreatie- of vakantiepark, een kamer in een rusthuis, de terbeschikkingstelling van een standplaats bij markten, evenementen en kermissen;
2° laadpunten voor voertuigen.
Een privédistributienet kan een openbare weg, waterloop, treinspoor of ander openbaar domein alleen kruisen als hiertoe toestemming van de distributienetbeheerder verkregen is. De netbeheerder beslist over de toestemming binnen een termijn van zestig dagen na ontvangst van de aanvraag. Als de netbeheerder oordeelt dat de toetsing van de aanvraag aan de voorwaarden uit dit hoofdstuk moeilijk tijdig uit te voeren is, dan deelt de netbeheerder aan de aanvrager mee dat de termijn van zestig dagen verlengd wordt tot een termijn van negentig dagen. De verlengingsbeslissing vermeldt de reden of de redenen voor het uitstel.
Als door de aanleg van een privédistributienet het openbaar domein of een gemeenteweg moet worden doorkruist, zijn de procedure en de voorwaarden, vermeld in artikel 4.1.27 en artikel 4.1.28, van overeenkomstige toepassing. De procedure kan door de beheerder van het privédistributienet pas worden aangevat als de toelating van de distributienetbeheerder, vermeld in het tweede lid, verworven is.
```

### flemish-energy-decree-2009 p-e3eaad15925407f74be605a1 (context by lk-ef80f0f7-c2dc-428c-a04c-3aa5b8de45dc, lk-f4a685ae-c821-4c45-9b80-66fb26136876)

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

