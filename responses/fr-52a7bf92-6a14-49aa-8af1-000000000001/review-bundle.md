# Blind review bundle

Other reviewers' conclusions (`review`, `secondOpinions`) are removed. Do not open `docs/legal-knowledge/review/results/` or `docs/legal-knowledge/research-results/` for these IDs before your own assessment is written.

## Checks run by the orchestrator

The orchestrator ran these corpus checks at the base commit. Copy the entries unchanged into the result's `checks` array and do not run the two checks yourself.

```json
[
 {
  "command": "python3 scripts/legal-review.py check --blind",
  "result": "PASS",
  "kind": "EVIDENCE",
  "seconds": 9.5,
  "detail": "run by the remote factory executor at ee668398fdd801c62ec3f2b249ada907e3150e67"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.5,
  "detail": "run by the remote factory executor at ee668398fdd801c62ec3f2b249ada907e3150e67"
 }
]
```

## lk-7b342a47-cede-4eee-9ed6-192d9a8ea936

- inputSha256: `80845479be9d32b3a2c5ae633facfda713235d65fd66fbad2f1c39550dfb106a`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-7b342a47-cede-4eee-9ed6-192d9a8ea936",
 "kind": "reference",
 "title": "Committee report: member states the self-employed withholding obligation would only be operational at the end of 2025",
 "actor": {
  "text": "Committee members Ms Vanrobaeys (Vooruit) and Ms Houtmeyers (N-VA), as recorded in the report.",
  "evidenceIds": [
   "e1",
   "e3"
  ]
 },
 "action": {
  "text": "Ms Vanrobaeys states, in a question, that the withholding obligation will only be operational at the end of 2025 because RSZ/ONSS still has to carry out IT developments; Ms Houtmeyers concludes the measure yields no net revenue in 2024 and 2025 and only some millions from 2026.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "Operational date stated by a member as end of 2025, dependent on RSZ/ONSS IT developments.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Parliamentary committee report (Chamber DOC 55 3697/010, 14 December 2023, Social Affairs committee report on arts. 65-81 of the draft Programme Act) is preparatory work, not law. It records statements by the minister and committee members; the adopted Programme Act of 22 December 2023, its Belgian Official Gazette publication, implementing royal decrees and the current consolidated version must be checked before relying on any element.",
  "These are statements and questions by committee members; the minister's recorded answers in the report do not confirm the date. Cross-check 2026-12-08: royal-decree-38-1967 (Justel consolidation to amendments published by 1 June 2026, copy dated 9 June 2026) notes give art. 15/1 (p-d1fd1bc5f33efbce48d7361d), art. 17bis §§ 1ter-1quinquies (p-c287c94742d6a704410f9234 notes, footnote 5) and arts. 23bis/1-23bis/3 (p-79e03f34c9e05ef215393aee, p-b0609055748760742e101aa4, p-d4fc40376c422faa2f6e736c) an entry into force of 1 July 2024 (Programme Act of 22 December 2023). The 30 October 2026 application date and the phased introduction come only from guidance (rsvz-withholding p-1240245f018e3618a0ddb72c, p-fc4f6ce8d1e9452c02bf26cd); whether any legal instrument sets them is unconfirmed: the text registered for one, rsvz-withholding-start-2026-10-30, has no copy and its existence is unconfirmed (NO_COPY, EXISTENCE_UNCONFIRMED). Current force not certified. (corrected after the Fable review of 2026-12-08)",
  "Do not use this proposition as a commencement date for any Flie rule.",
  "Contradiction: the member's 'end of 2025' expectation is contradicted by RSVZ guidance, which gives 30 October 2026 as the application date (rsvz-withholding p-1240245f018e3618a0ddb72c). Correction 2026-12-08: RSVZ's press release of 28 September 2026 (rsvz-withholding-press-release-2026-09-28 p-9821f76d7f3ab432c9559aba; same text on news.belgium.be, news-rsvz-withholding-2026-09-28 p-e4615daee3c18eaa21b435ab, p-f3dcae0ec64cfe4ef12933db) does not give 30 October: it says the withholding starts 'eind oktober' 2026, with warning letters from 1 October 2026. It too contradicts the 'end of 2025' expectation; neither is law.",
  "Cross-check 2026-12-08: dlpa-withholding-self-employed-2026-10-01 (DLPA law-firm article, undated; private-sector commentary, not law and not an official RSVZ, RSZ or FOD Financiën position; it carries less weight than their guidance and none against the law text) is headed 'from 1 October 2026' and its introduction says checks start then (p-a1c29d4f3fec3af9eb3cc400), but its 'Inwerkingtreding' paragraph (p-7c1d5dff22339172a4742dfb) says the system becomes operational on 1 October 2026, when RSVZ sends the first reminder letters, and that the first withholdings on invoices can be applied from 30 October 2026. securex-withholding-construction-cleaning-faq (Securex FAQ, last updated 19 August 2026, also private-sector guidance; p-4b0bfbb4c81384243efc60ed, p-435f3ea6af0f4039b1f7c748) says the same. Read in full, 1 October 2026 is the start of RSVZ's reminder letters and 30 October 2026 the first withholding date, which agrees with Embuild Antwerpen (embuild-antwerpen-rsvz-withholding-2026-10-30) and RSVZ guidance; only DLPA's heading and introduction put the withholding check at 1 October. No archived legal text states either date, and whether any instrument sets them is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed), so neither date is confirmed by law. (corrected after the Fable review of 2026-12-08)",
  "Contradiction: dlpa-withholding-self-employed-2026-10-01 (p-7c1d5dff22339172a4742dfb, private commentary, not law) says the RSVZ withholding was originally planned for 1 January 2026 and postponed to 1 October 2026 (reminder letters) with first withholdings from 30 October 2026; this also departs from the member's 'end of 2025' expectation. No archived legal text records a 1 January 2026 or 1 October 2026 date, and the archived royal-decree-38-1967 notes give art. 15/1 an entry into force of 1 July 2024 (p-d1fd1bc5f33efbce48d7361d); whether any instrument defers application is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed); the archived texts can be read together without one, because the § 6 duty arises only once the public database lists the debtor (royal-decree-38-1967 p-b318df032fa7a5a808cf9e5c, p-128cadafd96d426933a3f9ca). (corrected after the Fable review of 2026-12-08)",
  "Cross-check 2026-12-08: two further guidance sources, not law, confirm the dates taken from RSVZ guidance. liantis-rsvz-withholding (Liantis social insurance fund page, Dutch; p-42e1640fab4bce60885bc4d4) says the measure was originally planned for 1 January 2026 and postponed to 1 October 2026, and that, given the steps of the mechanism (RSVZ establishes a social debt from 1 October 2026, warns the enterprise, a period to settle the debt follows), withholdings on invoices must be applied from 30 October 2026; it adds that the measure builds on the register of working partners and helpers introduced on 1 July 2024. oeccbb-inasti-withholding-2026-10-26 (OECCBB professional-body article of 26 October 2026, French; p-30d77c2f99fc61e4d60d94c2) says art. 15/1 was inserted by art. 65 of the Programme Act of 22 December 2023, that its entry into force was to be set by the King by 1 July 2024 at the latest, that application was deferred pending full roll-out of the register of working partners and helpers and then announced for 2026, that INASTI sends warning letters from 1 October 2026, monthly and preferably by eBox, and that INASTI gives 30 October 2026 as the start of withholdings; in OECCBB's own reading, because the withholding is assessed at payment, it covers payments made from that date, in principle including invoices issued earlier. OECCBB footnote 10 (p-9225c39e4c3c859b1bd8a4c6) states that the decree setting 30 October 2026 could not be identified when the article was written and that the date is the one INASTI communicated. Both sources are guidance: they confirm what RSVZ communicates, not a legal instrument; whether one sets the date is unconfirmed (rsvz-withholding-start-2026-10-30, NO_COPY, existence unconfirmed). Current force not certified. (corrected after the Fable review of 2026-12-08)",
  "Note (Fable review 2026-12-08): whether any instrument sets 30 October 2026 is itself unconfirmed; the start instrument is unconfirmed rather than shown to be missing. On the archived texts art. 15/1 has been in force since 1 July 2024 (royal-decree-38-1967 p-d1fd1bc5f33efbce48d7361d); the § 6 duty arises only for a payee that the public database lists as a debtor at the time of payment (p-b318df032fa7a5a808cf9e5c); listing follows a notice and fifteen calendar days without settlement or payment plan (p-128cadafd96d426933a3f9ca); and RSVZ updates the database monthly 'chaque vendredi qui suit le dernier jeudi du mois' (inasti-withholding-fr p-69dc0b3e271b7290618c9d68; Dutch rsvz-withholding p-ce1e3209ab973ec87bfae7b9). 30 October 2026 is the Friday after the last Thursday (29 October) of October 2026, so with notices from 1 October 2026 it may simply be the first monthly publication of listed debtors, an operational date needing no deferring instrument; Liantis derives the date from those steps (liantis-rsvz-withholding p-42e1640fab4bce60885bc4d4) and OECCBB could not identify a decree (oeccbb-inasti-withholding-2026-10-26 p-9225c39e4c3c859b1bd8a4c6). The weekday match is an inference, not a text, and Liantis's 'uitgesteld' leaves open whether some decision postponed the start."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-75436baed82338201ac0123a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "— L’obligation de retenue ne sera opérationnelle que"
  },
  {
   "id": "e2",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-75436baed82338201ac0123a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "fin 2025. L’ONSS doit encore effectuer les développe-"
  },
  {
   "id": "e3",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-448779aab39c9265d543089e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Mme Houtmeyers en conclut que pour 2024 et 2025,"
  },
  {
   "id": "e4",
   "sourceId": "chamber-55-3697-010",
   "sourceSha256": "04dcc11dc5f87dde79f71656534951ca71231b200440b4f3130ea18f84bd4e0e",
   "passageId": "p-448779aab39c9265d543089e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "mais ce n’est qu’à partir de 2026 qu’elle permettra"
  }
 ]
}
```

### chamber-55-3697-010 p-a62ff239e6c55974866a86b6 (context)

```text
1) Outre l’aide financière, le ministre prévoit-il aussi de 1) Zal de minister de socialeverzekeringsfondsen
proposer des bonnes pratiques aux caisses d’assurances niet alleen financieel bijstaan, maar ook best practices
sociales afin qu’elles puissent remplir au mieux leur rôle? aanbieden over hoe ze deze rol kunnen uitoefenen met
het meeste kans op succes?
2) Il faut une cohérence avec les mesures prises par 2) Er is aansluiting nodig met de maatregelen op vlak
les entités fédérées en matière de prévention. Le ministre van preventie die de deelstaten nemen. Heeft de minister
s’est-il déjà concerté au niveau interfédéral avec les al interfederaal met de deelstaten overlegd? Zijn er fora
entités fédérées? Des accords ont-ils déjà été conclus waar daaromtrent afspraken worden gemaakt?
sur cette question?
Mme Anja Vanrobaeys (Vooruit) et son groupe sous- Mevrouw Anja Vanrobaeys (Vooruit) en haar fractie
crivent pleinement aux mesures inscrites dans la loi- staan volledig achter de maatregelen opgenomen in
programme. Ces initiatives permettront de lutter contre de programmawet. Deze initiatieven zullen de sociale
la fraude sociale et le dumping chez les travailleurs fraude en dumping bij zelfstandigen tegengaan. De cij-
indépendants. Les chiffres présentés par le ministre sont fers die voorgelegd zijn door de minister spreken voor
on ne peut plus clairs. Les infractions dans ce domaine, zich. Hierbij leiden wanpraktijken, soms georganiseerd
qui résultent parfois de carrousels internationaux, sapent door internationale carrousels, tot de ondermijning van
la sécurité sociale et entraînent une concurrence déloyale de sociale zekerheid en oneerlijke concurrentie voor
pour les travailleurs indépendants. de zelfstandigen.
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
16 DOC 55 3697/010
```

### chamber-55-3697-010 p-75436baed82338201ac0123a (cited)

```text
Pour Mme Vanrobaeys, on peut encore aller un cran Voor mevrouw Vanrobaeys mag het nog een stap
plus loin. Les donneurs d’ordre devraient être soumis à verder gaan. Opdrachtgevers zouden hoofdelijk aan-
la responsabilité solidaire. Il est par ailleurs positif que sprakelijk moeten worden gesteld. Het is ook goed dat
les données relatives aux sous-traitants et à leurs dettes de gegevens over onderaannemers en hun sociale
sociales soient publiées sur le site internet https://www​ schulden via de website www.checkinhoudingsplicht​.be
.checkobligationderetenue.​ be/​ . Les donneurs d’ordre ont openbaar zijn. Opdrachtgevers kunnen nu eerst nagaan
désormais la possibilité de vérifier si leurs sous-traitants of hun onderaannemers geen sociale schulden hebben.
n’ont pas de dettes sociales.
L’intervenante pose encore deux questions: Het commissielid heeft nog twee vragen:
— L’obligation de retenue ne sera opérationnelle que — De inhoudingsplicht zal pas operationeel zijn eind
fin 2025. L’ONSS doit encore effectuer les développe- 2025. Het RSZ moet nog de nodige IT-ontwikkelingen
ments informatiques nécessaires à cette fin. L’ONSS doorvoeren. Zal het RSZ voldoende middelen hebben
disposera-t-elle de moyens suffisants pour mener à om dit zeker tegen eind 2025 te realiseren?
bien ce chantier d’ici la fin 2025?
— Pourquoi l’obligation de retenue se limite-t-elle à — Waarom wordt de inhoudingsplicht beperkt tot twee
deux secteurs? Prévoit-on d’étendre celle-ci à d’autres sectoren? Zal er een uitbreiding komen?
secteurs?
B. Réponses du ministre B. Antwoorden van de minister
M. David Clarinval, vice-premier ministre et ministre De heer David Clarinval, vice-eersteminister en
des Classes moyennes et des Indépendants, rappelle minister van Middenstand, Zelfstandigen, kmo’s en
```

### chamber-55-3697-010 p-13c703deb02a8b788fd7a325 (context)

```text
que le problème de la fraude aux associés actifs avait Landbouw, Institutionele Hervormingen en Democratische
déjà été évoqué l’année dernière, et c’est la raison pour Vernieuwing, wijst erop dat fraude met werkende venno-
laquelle il semble plus que pertinent de mettre en œuvre ten reeds vorig jaar aan bod is gekomen. Het is dan ook
les mesures en projet. meer dan relevant om de maatregelen uit het ontwerp
ten uitvoer te leggen.
Mais d’autres techniques de fraude ont été identifiées, Maar er werden ook andere fraudetechnieken bloot-
comme par exemple le recours abusif au statut de pri- gelegd, zoals het onterechte gebruik van de primo-
mo-starter, qui permet notamment de bénéficier d’une starterstatus, die recht geeft op een sociale verzekering
couverture sociale et d’un titre de séjour. Cette fraude en een verblijfstitel. Tot voor kort vormde die fraude de
était jusqu’il y a peu la principale porte d’entrée de la voornaamste toegangspoort tot de sociale fraude in ons
fraude sociale dans notre pays, il y a été mis fin en modi- land. Via een aanpassing van de relevante bepalingen
fiant les dispositions pertinentes de l’arrêté royal n° 38 van koninklijk besluit nr. 38 van 27 juli 1967 werd daar
du 27 juillet 1967: désormais, les caisses d’assurances een einde aan gemaakt. Voortaan hebben de sociale-
sociales ont une vision claire de la situation au sein de verzekeringsfondsen inzake de aansluitingen onder de
leurs diverses branches locales de même qu’au sein des primo-starterstatus duidelijk zicht op de situatie binnen
autres caisses en ce qui concerne les affiliations sous hun verscheidene lokale takken én op de situatie bij de
statut de primo-starter, ce qui permet de lutter contre andere fondsen, waardoor kan worden opgetreden tegen
les inscriptions multiples ou successives. veelvuldige of opeenvolgende inschrijvingen.
Les dispositions en projet contiennent une mesure De bepalingen over de strijd tegen de sociale fraude
supplémentaire dans cet effort de lutte contre la fraude in het ontwerp van programmawet bevatten een extra
```

### chamber-55-3697-010 p-639eca220ece6a8bcc570024 (context)

```text
taux d’emploi. België en halen de werkzaamheidsgraad naar beneden.
Selon le CGG, 40 % des travailleurs indépendants Volgens het ABC bevinden zich onder de buitenlandse
étrangers sont de faux travailleurs indépendants. Cela zelfstandigen 40 % schijnzelfstandigen. Dit komt neer
représente 30.000 individus. Ce groupe ne cotise jamais op 30.000 casussen. Deze groep draagt nooit bij aan de
à la sécurité sociale et constitue un coût direct et indirect sociale zekerheid en berokkent het socialezekerheids-
pour le système de sécurité sociale. stelsel directe en indirecte kosten.
En outre, les créances impayées de cotisations sociales Daarnaast worden openstaande vorderingen aan
et d’impôts ne sont jamais ou presque jamais recouvrées sociale bijdragen en belastingen in het buitenland nooit
à l’étranger. Dans certains cas, ces indépendants sou- of amper ingevorderd. Soms willen deze zelfstandigen
haitent obtenir des droits de séjour, en combinaison ou verblijfsrechten verkrijgen, al dan niet in combinatie met
non avec des prestations sociales. Dans d’autres cas, il sociale voordelen. Soms gaat het over schijnzelfstandig-
s’agit de faux indépendants pour qui aucune cotisation heid waarop geen RSZ-bijdrage of belasting wordt geïnd.
ONSS ou aucune taxe n’est perçue. Par cas, le montant Per case loopt de niet ingevorderde bijdrage of belasting
non perçu s’élève en moyenne à 10.000 euros. Il s’agit gemiddeld op tot 10.000 euro. Er zijn 30.000 casussen.
de 30.000 cas. Selon l’intervenante, les intéressés font De sociale zekerheid loopt dus 300 miljoen euro mis,
donc perdre 300 millions d’euros à la sécurité sociale. aldus de spreekster.
Selon le groupe N-VA, cette mesure de la loi-pro- De N-VA-fractie vindt deze maatregel uit de program-
gramme est très insuffisante. Elle ne s’appliquera qu’à mawet een druppel op de hete plaat. De maatregel
deux secteurs. En outre, s’il a déjà des dettes au titre is van toepassing op slechts twee sectoren. Als er
de l’obligation de retenue à l’égard de l’ONSS et du bovendien al schulden bestaan in het kader van de
```

### chamber-55-3697-010 p-448779aab39c9265d543089e (cited)

```text
CHAMBRE 6 e S E S S I O N D E L A 55 e L É G I S L AT U R E 2023 2024 K A M E R • 6 e Z I T T I N G VA N D E 5 5 e Z I T T I N G S P E R I O D E
DOC 55 3697/010 9
fisc, le sous-traitant concerné ne sera pas soumis à la inhoudingsverplichting van de RSZ en de fiscus, dan zal
nouvelle obligation de retenue. de betrokken onderaannemer niet worden onderworpen
aan de nieuwe inhoudingsplicht.
Mme Houtmeyers en conclut que pour 2024 et 2025, Mevrouw Houtmeyers concludeert dat voor 2024 en
cette mesure anti-fraude ne rapportera rien. Les recettes 2025 deze maatregel tegen fraudebestrijding helemaal
suffiront à couvrir le coût de cette nouvelle procédure niets oplevert. De opbrengsten zullen genoeg zijn om
mais ce n’est qu’à partir de 2026 qu’elle permettra de kosten van deze nieuwe procedure te dekken. Pas
d’engranger quelques millions de recettes. Les actions vanaf 2026 zal het resulteren in enkele miljoenen op-
se feront donc attendre alors que le problème est très brengst. De acties laten dus op zich wachten, terwijl het
actuel. probleem zeer actueel is.
L’intervenante pose les questions suivantes à propos Het commissielid stelt volgende vragen met betrek-
de ces articles: king tot deze artikels:
1) Pourquoi cette mesure est-elle introduite dans deux 1) Waarom wordt deze maatregel in twee sectoren
secteurs? Pourquoi cette restriction? ingevoerd? Vanwaar deze beperking?
2) De quels chiffres dispose-t-on en ce qui concerne 2) Wat zijn de beschikbare cijfers van fictieve aanslui-
les affiliations fictives? Le ministre a-t-il déjà calculé le tingen? Heeft de minister al berekend wat het potentieel
manque à gagner potentiel en matière de cotisations bedrag is aan gemiste inkomsten uit de sociale bijdragen
sociales et d’impôts? en belastingen?
```

### chamber-55-3697-010 p-2038e2e8972b70182d315992 (context)

```text
3) Les dettes impayées à l’étranger sont à peine 3) De openstaande schulden in het buitenland worden
récupérées, voire pas du tout. Ces dettes impayées sont amper of niet ingevorderd. Deze openstaande schulden
plutôt présentées comme des exceptions à l’égard de worden net aangehaald als uitzondering voor de nieuwe
la nouvelle obligation de retenue. C’est contradictoire. inhoudingsplicht. Dat is contradictorisch. Waarom is
Pourquoi cette mesure a-t-elle été prévue? deze maatregel van toepassing?
4) La nouvelle procédure exige un effort de la part 4) De nieuwe procedure vraagt een inspanning van
des caisses d’assurances sociales et de l’INASTI. Ils de socialeverzekeringsfondsen en de RSVZ. Zij krijgen
recevront pour cela 3 millions d’euros en 2024. Que hiervoor 3 miljoen euro in 2024. Waarvoor staan deze
représentent ces 3 millions d’euros? S’agit-il d’un coût 3 miljoen euro? Gaat het om een arbeidskost voor het
salarial pour le recrutement de nouveaux contrôleurs? aanwerven van nieuwe controleurs? Zijn deze mensen
Ces personnes ont-elles déjà été trouvées? al gevonden?
5) Le CGG indique qu’une solution structurelle sera 5) Het ABC geeft aan dat een structurele oplossing
nécessaire pour recouvrer les cotisations et les impôts nodig is om de openstaande invorderingen aan bijdragen
impayés à l’étranger. Que va-t-on entreprendre sur le en belastingen in het buitenland te innen. Wat zal er struc-
plan structurel dans les mois à venir? tureel nog ondernomen worden de komende maanden?
Le membre de la commission conclut de ce qui pré- Het commissielid besluit dat deze maatregel niet ge-
cède que cette mesure ne témoigne pas d’une approche tuigt van een krachtdadige aanpak. Ze zal de maatregel
vigoureuse. Elle la soutiendra, mais il faudra aller plus steunen, maar er moet meer gebeuren in de toekomst.
loin à l’avenir.
En ce qui concerne le soutien de la santé mentale Wat de ondersteuning van zelfstandigen op mentaal
```

## lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7

- inputSha256: `1846cef4c0cf7e831cd54b3b85b994b0d0300e202d516721a15eba973c60ab48`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e75bc5b6-2f5a-4a77-a347-4b9cf92911b7",
 "kind": "obligation",
 "title": "Royal decree of 27 December 2007 (as first published), article 2 § 1: conditions an entrepreneur had to meet to be registered as contractor",
 "actor": {
  "text": "Registration commission deciding on registration as contractor; applicant entrepreneur.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "action": {
  "text": "Registration as contractor is granted only to entrepreneurs meeting the article 2 § 1 conditions at the time of the commission's decision.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Enrolment in the Crossroads Bank for Enterprises as commercial or craft enterprise (or equivalent EEA register); enterprise number activated for VAT (or EEA VAT number for foreign applicants); identified as employer where applicable.",
   "evidenceIds": [
    "e3",
    "e4",
    "e5"
   ]
  },
  {
   "text": "Not bankrupt (save excusability or rehabilitation), not banned, no liability for debts of a bankrupt company in the previous five years, no serious or repeated infringements.",
   "evidenceIds": [
    "e6",
    "e7"
   ]
  },
  {
   "text": "No arrears of wages, taxes, prepayments, social security or subsistence-fund contributions; sufficient financial, administrative and technical means.",
   "evidenceIds": [
    "e8",
    "e10"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Sums covered by a duly respected repayment plan are not arrears.",
   "evidenceIds": [
    "e9"
   ]
  }
 ],
 "timing": [
  {
   "text": "Conditions assessed at the time of the registration commission's decision; several look back five years.",
   "evidenceIds": [
    "e2",
    "e7"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Research proposition only; empty arrays do not establish absence of conditions. No executable rule.",
  "Source is the Belgian Official Gazette of 31 December 2007, fourth edition, a bilingual two-column PDF also containing unrelated acts; quotes are short French or Dutch fragments from one extracted line. Check the original page visually.",
  "Contractor registration (enregistrement / registratie) was later abolished; verify current law before any use. This proposition describes the text as first published only.",
  "Cross-check 2026-12-08: in the consolidated copy royal-decree-2007-12-27 art. 2 now designates meat-sector activities (text inserted by the royal decree of 22.10.2013, in force 1 November 2013, p-01d0268de2b5560e05ca3ee9, p-c3c0428bd2f35442e56d5fdb), so the original registration text of art. 2 survives only in the gazette copy. Article 2 §§ 2-4 extend registration to temporary/internal/civil partnerships, approved social-economy enterprises and approved temporary-work agencies (neighbouring passages, not cited). Conditions 1°, 6°, 7°, 9°, 10° and 13° are summarised but only partly quoted.",
  "Cross-check 2026-12-08: royal-decree-2007-12-27 (consolidated, amendments published up to 12.02.2026) shows the registration articles 4 to 18 as repealed by the royal decree of 3 August 2012, in force 1 September 2012 (e.g. p-209820b78b043e864cdc7609, p-4ec1b005ec0dc766170b4a1c), and social-security-act-1969 art. 30bis (Justel text updated to 02.07.2026) shows § 1, 5° and § 2 as repealed by the Act of 7 November 2011, in force 1 September 2012 (p-2e81f493b150b2b7a3791242). The act that removed registration from the Income Tax Code 1992 is not archived."
 ],
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-d2071c64-671b-403c-ba2f-cf46b0781181"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1d90a79dc6ea6073883c4dc6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé"
  },
  {
   "id": "e2",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1d90a79dc6ea6073883c4dc6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "qu’aux entrepreneurs qui, au moment de la décision de la commission"
  },
  {
   "id": "e3",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-1d90a79dc6ea6073883c4dc6",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2° pour une activité visée à l’article 1er, être inscrit, soit dans la"
  },
  {
   "id": "e4",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8e3ad3ac1300f77695d06d6e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "3° a. soit disposer d’un numéro d’entreprise attribué par la Banque-"
  },
  {
   "id": "e5",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-8e3ad3ac1300f77695d06d6e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° le cas échéant, être identifié comme employeur conformément aux"
  },
  {
   "id": "e6",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-e3850be47fa7c1f7de2bd9a2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de"
  },
  {
   "id": "e7",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-e3850be47fa7c1f7de2bd9a2",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "8° durant la période de cinq ans précédant la décision de la"
  },
  {
   "id": "e8",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-d5ce6fb1c3431e5e1f2d78b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "11° ne pas être redevable d’arriérés de salaires, d’impôts, de"
  },
  {
   "id": "e9",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-d5ce6fb1c3431e5e1f2d78b9",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "sommes pour lesquelles il existe un plan d’apurement dûment respecté;"
  },
  {
   "id": "e10",
   "sourceId": "royal-decree-2007-12-27-gazette",
   "sourceSha256": "026fa66224829e4918195a1c286c3c58a3ec3325d2ddc27df4be354ed7171890",
   "passageId": "p-25aae485c36a402d9a2cc375",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "12° avoir les moyens financiers, administratifs et techniques suffi-"
  }
 ]
}
```

### royal-decree-2007-12-27-gazette p-cf73224791fa23401e836c4a (context)

```text
Article 1 . Les activités visées à l’article 400, 1°, du Code des impôts Artikel 1. De in artikel 400, 1°, van het Wetboek van de inkomsten-
sur les revenus 1992 et à l’article 30bis, § 1er, 1°, de la loi du 27 juin 1969 belastingen 1992 en in artikel 30bis, § 1, 1°, van de wet van 27 juni 1969
révisant l’arrêté-loi du 28 décembre 1944 concernant la sécurité sociale tot herziening van de besluitwet van 28 december 1944 betreffende de
des travailleurs, sont les activités visées à l’article 20, § 2, de l’arrêté maatschappelijke zekerheid der arbeiders, bedoelde werkzaamheden
royal n° 1 du 29 décembre 1992, relatif aux mesures tendant à assurer zijn de werkzaamheden die zijn vermeld in artikel 20, § 2, van het
le paiement de la taxe sur la valeur ajoutée. koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de
regeling voor de voldoening van de belasting over de toegevoegde
waarde.
MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD 66277
CHAPITRE II. — Enregistrement comme entrepreneur HOOFDSTUK II. — Registratie als aannemer
re
Section 1 . — Conditions à remplir pour pouvoir être enregistré Afdeling 1. — Voorwaarden waaraan moet worden voldaan
comme entrepreneur om als aannemer te kunnen worden geregistreerd
```

### royal-decree-2007-12-27-gazette p-1d90a79dc6ea6073883c4dc6 (cited)

```text
Art. 2. § 1er. L’enregistrement comme entrepreneur n’est accordé Art. 2. § 1. De registratie als aannemer wordt slechts verleend aan
qu’aux entrepreneurs qui, au moment de la décision de la commission aannemers die op het ogenblik van de beslissing van de in afdeling 5
d’enregistrement visée à la section 5, remplissent les conditions hierna bedoelde registratiecommissie voldoen aan de navolgende
suivantes : voorwaarden :
1° s’il s’agit d’une personne physique, être établie en Belgique, dans 1° indien het een natuurlijke persoon betreft, gevestigd zijn in België,
un autre Etat membre de l’Espace économique européen ou dans un in een andere lidstaat van de Europese Economische Ruimte of in een
Etat dont les entreprises doivent, conformément à un accord interna- staat waarvan de ondernemingen ingevolge een internationaal akkoord
tional, être traitées en Belgique de la même façon que les entreprises in België op dezelfde manier moeten worden behandeld als de
belges; s’il s’agit d’une personne morale, avoir été constituée en Belgische ondernemingen; indien het een rechtspersoon betreft, opge-
conformité avec la législation belge, avec celle d’un autre Etat membre richt zijn in overeenstemming met de Belgische wetgeving, met die van
de l’Espace économique européen ou d’un Etat dont les entreprises een andere lidstaat van de Europese Economische Ruimte of met die
doivent, conformément à un accord international, être traitées en van een staat waarvan de ondernemingen ingevolge een internationaal
Belgique de la même façon que les entreprises belges et avoir son siège akkoord in België op dezelfde manier moeten worden behandeld als de
social, son principal établissement ou son siège de direction ou Belgische ondernemingen, en zijn maatschappelijke zetel, zijn voor-
d’administration dans l’Espace économique européen ou dans cet Etat; naamste inrichting of zijn zetel van bestuur of beheer binnen die
Europese Economische Ruimte of in die staat hebben;
2° pour une activité visée à l’article 1er, être inscrit, soit dans la 2° voor een in artikel 1 bedoelde werkzaamheid, ofwel ingeschreven
Banque-carrefour des Entreprises en qualité d’entreprise commerciale zijn in de Kruispuntbank van Ondernemingen in de hoedanigheid van
ou artisanale, soit au registre du commerce ou au registre professionnel een handels- of ambachtonderneming, ofwel in het handelsregister of
conformément aux exigences de la législation de l’Etat membre de in het beroepsregister volgens de eisen van de wetgeving van de
```

### royal-decree-2007-12-27-gazette p-8e3ad3ac1300f77695d06d6e (context)

```text
l’Espace économique européen où ils sont établis ou de l’Etat dont les lidstaat van de Europese Economische Ruimte of van de staat waarvan
entreprises doivent, conformément à un accord international, être de ondernemingen ingevolge een internationaal akkoord in België op
traitées en Belgique de la même façon que les entreprises belges; dezelfde manier moeten worden behandeld als de Belgische onderne-
mingen, waar zij zijn gevestigd;
3° a. soit disposer d’un numéro d’entreprise attribué par la Banque- 3° a. ofwel, beschikken over een ondernemingsnummer toegekend
carrefour des Entreprises qui est activé comme numéro d’identification door de Kruispuntbank van Ondernemingen dat als inschrijvingsnum-
à la taxe sur la valeur ajoutée; mer inzake de belasting over de toegevoegde waarde is geactiveerd;
b. soit, pour un demandeur visé au § 5, qui ne dispose pas d’un b. ofwel, voor een in § 5 vermelde aanvrager, die niet beschikt over
numéro d’identification attribué par la Banque-carrefour des Entrepri- een identificatienummer toegekend door de Kruispuntbank van Onder-
ses qui est activé comme numéro d’identification à la taxe sur la valeur nemingen dat als inschrijvingsnummer inzake de belasting over de
ajoutée, disposer, pour autant qu’il existe, d’un numéro d’identification toegevoegde waarde is geactiveerd, beschikken, voorzover het bestaat,
à la taxe sur la valeur ajoutée dans l’Etat membre de l’Espace over een inschrijvingsnummer inzake de belasting over de toegevoegde
économique européen dans lequel il est établi ou dans l’Etat dont les waarde in de lidstaat van de Europese Economische Ruimte of in de
entreprises doivent, conformément à un accord international, être staat waarvan de ondernemingen ingevolge een internationaal akkoord
traitées en Belgique de la même façon que les entreprises belges; in België op dezelfde manier moeten worden behandeld als de
Belgische ondernemingen, waar hij is gevestigd;
4° le cas échéant, être identifié comme employeur conformément aux 4° in voorkomend geval, geïdentificeerd zijn als werkgever volgens
exigences de la législation de l’Etat membre de l’Espace économique de eisen van de wetgeving van de lidstaat van de Europese Economi-
européen où ils sont établis ou de l’Etat dont les entreprises doivent, sche Ruimte of van de staat waarvan de ondernemingen ingevolge een
conformément à un accord international, être traitées en Belgique de la internationaal akkoord in België op dezelfde manier moeten worden
```

### royal-decree-2007-12-27-gazette p-e3850be47fa7c1f7de2bd9a2 (context)

```text
même façon que les entreprises belges; behandeld als de Belgische ondernemingen, waar zij zijn gevestigd;
5° ne pas se trouver en état de faillite, sauf en cas d’excusabilité ou de 5° niet in staat van faillissement verkeren, tenzij in geval van
réhabilitation, ni faire l’objet d’une procédure de déclaration de faillite verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een
ou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;
6° ne pas être l’objet d’une interdiction d’exercer, personnellement ou 6° niet het voorwerp zijn van een verbod om persoonlijk of door een
par interposition de personne, toute activité commerciale, en vertu de tussenpersoon enig koopmansbedrijf uit te oefenen, krachtens het
l’arrêté royal n° 22 du 24 octobre 1934, relatif à l’interdiction judiciaire koninklijk besluit nr. 22 van 24 oktober 1934, betreffende het rechterlijk
faite à certains condamnés et faillis d’exercer certaines fonctions, verbod aan bepaalde veroordeelden en gefailleerden om bepaalde
professions ou activités; ambten, beroepen of werkzaamheden uit te oefenen;
7° s’il s’agit d’une société, les administrateurs, les gérants ou les 7° indien het gaat om een vennootschap, mogen de bestuurders,
personnes ayant le pouvoir d’engager la société, ne peuvent pas être : zaakvoerders of personen die bevoegd zijn om de onderneming te
verbinden :
- des personnes à qui l’exercice de telles fonctions est défendu en - geen personen zijn aan wie het uitoefenen van dergelijke functies
vertu de l’arrêté royal n° 22 du 24 octobre 1934 cité au 6°; verboden is krachtens het in 6° genoemd koninklijk besluit nr. 22 van
24 oktober 1934;
- des personnes qui se trouvent en état de faillite, sauf en cas - niet in staat van faillissement verkeren, tenzij in geval van
d’excusabilité ou de réhabilitation, ou qui font l’objet d’une procédure verschoonbaarheid of rehabilitatie, noch het voorwerp zijn van een
de déclaration de faillite ou d’une procédure de même nature; procedure tot faillietverklaring of soortgelijke;
8° durant la période de cinq ans précédant la décision de la 8° tijdens de periode van vijf jaar voorafgaand aan de beslissing van
commission d’enregistrement, ne pas avoir été déclaré obligé des de registratiecommissie niet aansprakelijk gesteld zijn voor de verbin-
```

### royal-decree-2007-12-27-gazette p-d5ce6fb1c3431e5e1f2d78b9 (context)

```text
engagements ou dettes d’une société faillie, en application des arti- tenissen of schulden van een gefailleerde vennootschap, bij toepassing
cles 229, 5°, 265, 456, 4°, ou 530 du Code des sociétés; van de artikelen 229, 5°, 265, 456, 4°, of 530 van het Wetboek van
vennootschappen;
9° ne pas être en état d’infraction grave dans le domaine des 9° niet op ernstige wijze in overtreding zijn met de wettelijke en
dispositions légales et réglementaires relatives à l’exercice d’activités reglementaire bepalingen in verband met de uitoefening van in artikel 1
visées à l’article 1er; bedoelde werkzaamheden;
10° durant la période de cinq ans précédant la décision de la 10° tijdens de periode van vijf jaar voorafgaand aan de beslissing van
commission d’enregistrement, ne pas avoir commis des infractions de registratiecommissie, niet herhaaldelijk of op ernstige wijze in
répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en
fiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van
du 15 décembre 1980 sur l’accès au territoire ou dans le domaine des 15 december 1980 betreffende de toegang tot het grondgebied of met
dispositions légales et réglementaires relatives à l’exercice d’activités betrekking tot de wettelijke en reglementaire bepalingen in verband
visées à l’article 1er; met de uitoefening van in artikel 1 bedoelde werkzaamheden;
66278 MONITEUR BELGE — 31.12.2007 − Ed. 4 — BELGISCH STAATSBLAD
11° ne pas être redevable d’arriérés de salaires, d’impôts, de 11° geen achterstallige bedragen verschuldigd zijn als lonen, belas-
précomptes, de cotisations à percevoir par un organisme de sécurité tingen, voorheffingen, bijdragen te innen door een instelling van sociale
sociale ou de cotisations à percevoir par ou pour un fonds de sécurité zekerheid, of als bijdragen te innen door of voor een fonds voor
d’existence en vertu de la loi du 7 janvier 1958 concernant les fonds de bestaanszekerheid krachtens de wet van 7 januari 1958 betreffende de
sécurité d’existence; ne sont pas considérées comme arriérés les fondsen voor bestaanszekerheid; de bedragen waarvoor een afbetalings-
sommes pour lesquelles il existe un plan d’apurement dûment respecté; plan bestaat en wordt nageleefd, worden niet als achterstallige
```

### royal-decree-2007-12-27-gazette p-25aae485c36a402d9a2cc375 (context)

```text
bedragen aangemerkt;
12° avoir les moyens financiers, administratifs et techniques suffi- 12° voldoende financiële, administratieve en technische middelen
santspour garantir l’observation des obligations fiscales, sociales et hebben om het naleven van fiscale, sociale en loonverplichtingen te
salariales. Les critères pour déterminer s’il y a suffisamment de moyens waarborgen. De criteria om te bepalen of er voldoende financiële
financiers sont fixés par arrêté ministériel cosigné par les trois Ministres middelen zijn, worden vastgelegd bij ministerieel besluit, medeonder-
qui ont les Finances, l’Emploi et les Affaires sociales dans leurs tekend door de drie Ministers die bevoegd zijn voor Financiën, Werk en
attributions; Sociale Zaken;
13° ne pas compter parmi les administrateurs, les gérants ou les 13° onder de bestuurders, zaakvoerders of personen die bevoegd zijn
personnes ayant le pouvoir d’engager la société, des personnes om de vennootschap te verbinden, geen natuurlijke of rechtspersonen
physiques ou morales qui, durant la période de cinq ans précédant la tellen die tijdens de periode van vijf jaar voorafgaand aan de beslissing
décision de la commission d’enregistrement, ont commis des infrac- van de registratiecommissie, herhaaldelijk of op ernstige wijze in
tions répétées ou une infraction grave dans le domaine des obligations overtreding zijn geweest met betrekking tot de fiscale, sociale en
fiscales, sociales et salariales, dans le domaine des dispositions de la loi loonverplichtingen, met betrekking tot de bepalingen van de wet van
du 15 décembre 1980 ou dans le domaine des dispositions légales et 15 december 1980 betreffende de toegang tot het grondgebied of met
réglementaires relatives à l’exercice d’activités visées à l’article 1er. betrekking tot de wettelijke en reglementaire bepalingen in verband
Le fait d’avoir commis ces infractions lors de l’exercice d’une activité à met de uitoefening van in artikel 1 bedoelde werkzaamheden.
titre personnel ou lors de l’exercice de responsabilités dans une société Het speelt daarbij geen rol of deze overtredingen gepleegd zijn ten
quelconque ne joue aucun rôle; persoonlijken titel of bij de uitoefening van verantwoordelijkheden in
één of andere vennootschap;
```

### royal-decree-2007-12-27-gazette p-d42e2a95c16ac8cc4e8234f4 (context)

```text
§ 2. L’enregistrement comme entrepreneur est également accordé aux § 2. De registratie als aannemer wordt eveneens verleend aan
sociétés momentanées, aux sociétés internes et aux sociétés de droit tijdelijke handelsvennootschappen, aan stille handelsvennootschappen
commun dont les associés qui exercent une activité visée à l’article 1er of aan maatschappen waarvan de deelgenoten, die een in artikel 1
remplissent les conditions fixées au § 1er. vermelde werkzaamheid verrichten, voldoen aan de in § 1 gestelde
voorwaarden.
```

## lk-1533ed81-cab7-43d6-82eb-049ba1443ba9

- inputSha256: `7c76acae8c04c0a1708c108ac5aa26a0723423a25c690f01e07452e70851655c`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-1533ed81-cab7-43d6-82eb-049ba1443ba9",
 "kind": "obligation",
 "title": "Additional Dimona data for occasional workers in horticulture, agriculture, funeral services, agency work and hotel and catering: daily start and end times",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :"
  },
  {
   "id": "e2",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "1� het tijdstip van het begin van de prestatie;"
  },
  {
   "id": "e3",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "2� ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok."
  },
  {
   "id": "e4",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Een dagblok stemt overeen met prestaties van 6 uur en meer."
  },
  {
   "id": "e5",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-05e73db9aed7743d13a7601d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren."
  }
 ],
 "actor": {
  "text": "Employers under the joint committees for horticulture, agriculture, funeral undertakings, agency work, and hotel and catering, for occasional workers.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must declare per day, with the art. 4 data, the start and end times of the work; in hotel and catering, either start and end times or only the start time for a day block.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "The King may extend or restrict the article to specified sectors.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [
  {
   "text": "A day block corresponds to work of 6 hours or more.",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "limitations": [
  "Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).",
  "Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.",
  "Not applicable to PC 124 construction on this text; recorded because it shows Dimona's hour-level declaration model and correction deadlines (arts. 9ter, 9quinquies).",
  "No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."
 ]
}
```

### dimona-royal-decree-2002 p-9da2fa795c9dced0061bb348 (context)

```text
Art. 5. <Ingevoegd bij KB 2005-10-14/38, art. 2; Inwerkingtreding : 01-01-2006> Samen met de gegevens opgesomd in artikel 4 deelt de werkgever die ressorteert onder het Paritair Comit� voor het bouwbedrijf de volgende gegevens mee :
1� de nummers van de kaarten, bedoeld in artikel 137, � 4, tweede lid van het koninklijk besluit van 25 november 1991 houdende de werkloosheidsreglementering;
2� een aanduiding van de hoedanigheid van de werknemer, indien het gaat om personen bedoeld in artikel 4 van voormeld koninklijk besluit van 28 november 1969.
```

### dimona-royal-decree-2002 p-05e73db9aed7743d13a7601d (cited)

```text
Art. 5bis.[1 � 1. [2 Voor de toepassing van dit besluit wordt verstaan onder gelegenheidswerknemers, de werknemers bedoeld bij [3 artikel 2/4 van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders en bij]3 artikel 8bis en artikel 31ter, eerste lid, van het koninklijk besluit van 28 november 1969 tot uitvoering van de wet van 27 juni 1969 tot herziening van de besluitwet van 28 december 1944 betreffende de maatschappelijke zekerheid der arbeiders.]2
� 2. De werkgever die ressorteert onder het Paritair Comit� [3 voor het tuinbouwbedrijf, het paritair comit� voor de landbouw, het paritair comit� voor de begrafenisondernemingen]3 of onder het paritair comit� voor de uitzendarbeid, deelt, voor de gelegenheidswerknemers die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1� het tijdstip van het begin van de prestatie;
2� het tijdstip van het einde van de prestatie.
� 3. [2 De werkgever die ressorteert onder het Paritair Comit� voor het hotelbedrijf of onder het paritair comit� voor de uitzendarbeid indien de gebruiker ressorteert onder het Paritair Comit� voor het hotelbedrijf, deelt, voor de gelegenheidswerknemers zoals bedoeld in artikel 31ter van het koninklijk besluit van 28 november 1969, die hij tewerkstelt, per dag en tegelijkertijd met de gegevens opgesomd in artikel 4, de volgende gegevens mee :
1� ofwel het tijdstip van het begin van de prestatie en het tijdstip van het einde van de prestatie;
2� ofwel het tijdstip van het begin van de prestatie in het geval van een dagblok.
Een dagblok stemt overeen met prestaties van 6 uur en meer.
De werkgever die ressorteert onder het Paritair Comit� voor de uitzendarbeid en die gelegenheidswerknemers tewerkstelt bij een gebruiker die ressorteert onder het paritair comit� voor het hotelbedrijf, moet het ondernemingsnummer en het Paritair Comit� van de gebruiker vermelden.]2 ]1
[3 � 4. De Koning kan, bij een besluit vastgesteld na overleg in de Ministerraad, dit artikel uitbreiden of beperken tot de gelegenheidswerknemers en hun werkgevers die ressorteren onder de door Hem gespecificeerde sectoren.]3
----------
(1)<KB 2007-04-30/42, art. 5, 008; Inwerkingtreding : 01-07-2007>
(2)<KB 2013-11-12/06, art. 6, 013; Inwerkingtreding : 01-10-2013>
(3)<W 2018-12-21/49, art. 50, 021; Inwerkingtreding : 01-04-2019>
```

### dimona-royal-decree-2002 p-64104650f21c35c487e74712 (context)

```text
Art. 6.[1 � 1.]1 Samen met de gegevens opgesomd in de artikelen 4 en 5 deelt de werkgever die ressorteert onder het Paritair Comit� voor de uitzendarbeid de volgende gegevens mee :
1� de datum van aanvang van tewerkstelling bij de gebruiker;
2� de datum van het einde van de tewerkstelling bij de gebruiker;
3� het nummer waaronder de gebruiker is ingeschreven bij de instelling. Zo dit nummer niet voorhanden is, vermeldt de werkgever, indien het een natuurlijk persoon betreft, zijn naam, voornaam en hoofdverblijfplaats, ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling. Indien het een rechtspersoon betreft, vermeldt hij de maatschappelijke benaming, de rechtsvorm en de maatschappelijke zetel ofwel andere mogelijke identificatiewijzen die worden bepaald door de instelling;
4� het nummer van het Paritair Comit� voor de uitzendarbeid;
5� in voorkomend geval, het bewijs zoals bepaald door de instelling dat de sociale identiteitskaart elektronisch werd gelezen.
(6� per dag, indien de uitzendkracht is tewerkgesteld als gelegenheidswerknemer bij een gebruiker die ressorteert onder het paritair comit� van het hotelbedrijf, de landbouw of het tuinbouwbedrijf :
1� het tijdstip van het begin van de prestaties;
2� het tijdstip van het einde van de prestaties.) <KB 2005-10-14/38, art. 3, 007; Inwerkingtreding : 01-07-2006>
[1 � 2. In afwijking van paragraaf 1 deelt de werkgever die onder het Paritair Comit� voor uitzendarbeid valt en die een werknemer aanwerft met een overeenkomst voor onbepaalde duur met toepassing van artikel 8ter van de wet van 24 juli 1987 betreffende de tijdelijke arbeid, de uitzendarbeid en het ter beschikking stellen van werknemers ten behoeve van gebruikers, ten laatste op het moment waarop de werknemer zijn prestaties aanvat, de in artikel 4 en 5 opgesomde gegevens mee.
Voor uitzendopdrachten toevertrouwd aan een werknemer met een overeenkomst voor onbepaalde duur deelt de werkgever het identificatienummer van de werknemer, bedoeld in artikel 8 van de wet van 15 januari 1990 houdende oprichting en organisatie van een Kruispuntbank van de sociale zekerheid, of, indien dit nummer niet bestaat, de naam, de voornamen, de geboorteplaats en -datum en de hoofdverblijfplaats van de werknemer mee, evenals de in � 1 opgesomde gegevens, met uitzondering van de gegevens die reeds in het bezit zijn van de instelling die de bijdragen int.]1
----------
(1)<W 2017-09-30/01, art. 42, 019; Inwerkingtreding : 16-10-2017>
```

## lk-6f01be40-3fd2-43b2-96db-1c0e479338fe

- inputSha256: `7239b705640475c56776769c6315a72ebd00e588915fcf0e9a037d5c08fd80fc`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-6f01be40-3fd2-43b2-96db-1c0e479338fe",
 "kind": "deadline",
 "title": "Constructiv board executes PC 124 directives and submits an annual report with accounts within six months after the financial year",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-a62d7939690b0942b74c087a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 1. De raad van bestuur is belast met de uitvoering"
  },
  {
   "id": "e2",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-a62d7939690b0942b74c087a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De raad van bestuur legt ten laatste zes maanden"
  },
  {
   "id": "e3",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-a62d7939690b0942b74c087a",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "na het einde van het boekjaar een jaarverslag met"
  },
  {
   "id": "e4",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-0bc241575d9fb22fe64f77c7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. De raad van bestuur is bevoegd voor het"
  },
  {
   "id": "e5",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-0bc241575d9fb22fe64f77c7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "met uitzondering van deze die uitdrukkelijk"
  },
  {
   "id": "e6",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-ae7f7f5f33cf77491354c470",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 4. De raad van bestuur maakt een huishoudelijk"
  },
  {
   "id": "e7",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-4e760f84d31eee6fec111c8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 5. Elke bestuurder mag zich voor een vergadering"
  },
  {
   "id": "e8",
   "sourceId": "constructiv-statutes-cao-2016",
   "sourceSha256": "63ca7705ef2f5e2eea65d75db9f52ef8ca78fd3d7149b0d3047e5c05049c9550",
   "passageId": "p-4e760f84d31eee6fec111c8f",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "per post of elektronisch gegeven worden."
  }
 ],
 "actor": {
  "text": "Constructiv's board of directors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Executes the joint committee's directives and answers to it; presents an annual report including annual accounts to the joint committee; is competent for general policy and all acts useful to Constructiv's purpose except those reserved to the joint committee; adopts internal rules approved per art. 20, § 6.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5",
   "e6"
  ]
 },
 "conditions": [
  {
   "text": "A director may be represented at a board meeting by another director with a valid written proxy given to the chair at the latest at the start of the meeting; proxies may be sent by post or electronically.",
   "evidenceIds": [
    "e7",
    "e8"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Annual report at the latest six months after the end of the financial year.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Six months.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "limitations": [
  "Research package rq-e929ab12b9da432196f0751d6e640ea5; reading of the deposited PC 124 collective agreement of 30 June 2016 (134501/CO/124, deposited 6 July 2016, registered 10 August 2016) amending and coordinating the statutes of the subsistence-security fund fbz-fse Constructiv (CAO text with annexes; bilingual two-column PDF, Dutch quoted).",
  "The agreement states entry into force on 1 October 2016 for an indefinite period; whether it was made generally binding by royal decree, later amendments (e.g. the agreement of 19 March 2026, archived as constructiv-statutes-cao-2026) and current applicability are unverified.",
  "Two-column extraction interleaves Dutch and French on each line and has OCR errors (e.g. '9°' rendered as 'go', '1°' as 't,'); quotes keep the extracted characters.",
  "Governance only; no effect on Flie. The extracted article label in the index is 'Art. 18' for these paragraphs, but the text heading reads 'Artikel19 - Bevoegdheden van de raad van bestuur' (art. 19); the proxy paragraph belongs to art. 20, § 5.",
  "No executable rule; empty collections do not imply absence."
 ]
}
```

### constructiv-statutes-cao-2016 p-2999446db74927468ba49ef2 (context)

```text
§ 7. In afwijking van artikel 18 § 3, § 5 en § 6 gaat § 7. Par dérogation à l'article 18 § 3, § 5 et § 6 et
het Paritair Comité voor het Bouwbedrijf bij de lors de l'entrée en vigueur de la présente CCT, la
inwerkingtreding van de huidige CAO over tot de Commission paritaire de la construction procède à
aanduiding voor 3 jaar en 3 maanden van de la désignation pour 3 ans et 3 mois, des
bestuurders, de voorzitter eri de ondervoorzitters administrateurs, président et vice-présidents de
van Constructiv. Constructiv.
Artikel19 - Bevoegdheden van de raad van Article 19 - Compétences du conseil
bestuur d'administration
```

### constructiv-statutes-cao-2016 p-a62d7939690b0942b74c087a (cited)

```text
§ 1. De raad van bestuur is belast met de uitvoering § 1. Le conseil d'administration est chargé de
van de richtlijnen van het Paritair Comité voor het l'exécution des directives de la Commission
bouwbedrijf en is verantwoordelijk voor zijn paritaire de la construction et est responsable de
activiteiten tegenover deze laatste. son activité vis-à-vis de cette dernière.
De raad van bestuur legt ten laatste zes maanden Au plus tard 6 mois après la fin de l'année
na het einde van het boekjaar een jaarverslag met comptable, le conseil d'administration dépose un
inbegrip van de jaarrekening voor aan het Paritair rapport annuel incluant les comptes annuels devant
Comité voor het bouwbedrijf. la Commission paritaire de la construction.
```

### constructiv-statutes-cao-2016 p-0bc241575d9fb22fe64f77c7 (context)

```text
§ 2. De raad van bestuur is bevoegd voor het § 2. Le conseil d'administration est compétent pour
algemeen beleid van Constructiv en kan alle la gestion générale de Constructivet peut poser
handelingen stellen die nodig of dienstig zijn voor tous les actes nécessaires ou utiles à la réalisation
de verwezenlijking van het doel van Constructiv, de l'objet de Constructiv, à l'exception de ceux
met uitzondering van deze die uitdrukkelijk réservés expressément par la loi ou les présents
voorbehouden zijn bij wet of door deze statuten aan statuts à la Commission paritaire de la construction.
het Paritair Comité voor het bouwbedrijf.
```

### constructiv-statutes-cao-2016 p-0840674d6d8bc128d2805534 (context)

```text
§ 3. De raad van bestuur beschikt over de ruimste § 3. Le conseil d'administration est investi des
bevoegdheden in verband met het bestuur van pouvoirs les plus étendus pour la gestion de
Constructiv en de verwezenlijking van zijn doel. Constructiv et pour la réalisation de son objet.
Het betreft onder andere: Cela concerne entre autres:
1° het uitzetten van de krachtlijnen en de 1° la définition des lignes de force et les priorités
prioriteiten van het sectoraal paritair beheer; de la gestion paritaire sectorielle;
2° het uitvoeren van alle wettelijke en statutaire 2° la réalisation de toutes missions légales et
opdrachten, waaronder de goedkeuring van de statutaires, dont l'approbation des comptes
jaarrekeningen en de begroting(en); annuels et du(des) budget(s);
3° het bepalen van de strategie m.b.t.: 3° la définition de la stratégie relative à:
a) het beheer van het onroerend goed; a) la gestion des biens immobiliers;
b) het beheer van de financiële reserves; b) la gestion des réserves financières;
c) de externe communicatie, ICT en andere c) la communication externe, I'ICT et les autres
ondersteunende materies; matières de support;
d) het algemeen personeelsbeleid. d) la gestion générale du personnel.
4° het bepalen van de modaliteiten in verband met 4° la définition des modalités relatives au soutien à
het ondersteunen van andere paritaire d'autres institutions paritaires dans le cadre de
instellingen voor de realisatle van hun la réalisation de leurs objectifs.
doelstellingen.
Constructiv_statuten_30.06.2016 Constructiv_statuts_30.06.2016 14/23
```

### constructiv-statutes-cao-2016 p-8cfaf4d326b64a8ab2249be1 (context)

```text
Deze bevoegdheden worden verder beschreven in Ces compétences sont explicitées dans le
het huishoudelijk reglement beoogd in artikel 19 § règlement d'ordre intérieur visé à l'article 19 § 4.
4.
```

### constructiv-statutes-cao-2016 p-ae7f7f5f33cf77491354c470 (cited)

```text
§ 4. De raad van bestuur maakt een huishoudelijk § 4. Le conseil d'administration établit un règlement
reglement op dat goedgekeurd moet worden d'ordre intérieur qui doit être approuvé selon les
volgens de regels bepaald in artikel 20 §6. règles fixées à l'article 20 §6.
Het huishoudelijk reglement beschrijft de Le règlement d'ordre intérieur décrit les
bevoegdheden van de bestuursorganen van compétences des organes de gestion de
Constructiv, het dagelijks bestuur door de CEO en Constructiv, la gestion journalière exercée par le
de directeurs-generaal en de rol en opdrachten van CEO et les directeurs généraux et le rôle et les
de interne auditor. missions de l'auditeur interne.
```

### constructiv-statutes-cao-2016 p-f35ca299bec949dfb44e811c (context)

```text
§ 5. De raad van bestuur mag een gedeelte van zijn § 5. Le conseil d'administration peut déléguer une
bevoegdheden overdragen naar en opdrachten partie de ses compétences et confier des missions
geven aan beheerscomités waarvan de à des comités de gestion dont la composition et les
samenstelling en de bevoegdheden vastgesteld compétences sont définis au Titre III, chapitre 2 des
worden in Titel III, hoofdstuk 2 van de statuten. In statuts. Dans ce cas, le comité de gestion agit au
dit geval handelt het beheerscomité in naam en nom et pour le compte du conseil d'administration.
voor rekening van de raad van bestuur.
```

### constructiv-statutes-cao-2016 p-516f81b37479cb85a29547f7 (context)

```text
§ 4. De raad van bestuur kan slechts geldig § 4. Le conseil d'administration ne peut délibérer
beraadslagen wanneer, naast de voorzitter, ten valablement que si outre le président, un membre
minste één lid van de groep van de werkgevers en au moins du groupe des employeurs et un membre
ten minste één lid van de groep van de werknemers au moins du groupe des travailleurs sont présents.
aanwezig zijn.
```

### constructiv-statutes-cao-2016 p-4e760f84d31eee6fec111c8f (cited)

```text
§ 5. Elke bestuurder mag zich voor een vergadering § 5. Chaque administrateur peut se faire
van de raad van bestuur laten vertegenwoordigen représenter par un autre administrateur. A cet effet,
door een andere bestuurder. Daartoe moet een une procuration écrite valable doit être fournie au
geldige schriftelijke volmacht bezorgd worden aan président de la réunion au plus tard au début de la
Constructiv _statuten_ 30.06.2016 Constructiv_statuts_30.06.2016 15/23
de voorzitter van de vergadering ten laatste bij het réunion. Les procurations peuvent être
begin van de vergadering. De volmachten mogen communiquées par courrier ou par voie
per post of elektronisch gegeven worden. électronique.
```

### constructiv-statutes-cao-2016 p-8712b4af1e41b5d595271098 (context)

```text
§ 6. De beslissingen worden met eenparigheid van § 6. Les décisions sont prises à l'unanimité des
stemmen genomen. voix.
```

## lk-89fd86ba-7db0-45dc-901f-e6a6d189e857

- inputSha256: `3a7a7c328c602ea2d9b247b5e3b19161752ecffc6e0bf6bf93a41a2c86938c45`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-89fd86ba-7db0-45dc-901f-e6a6d189e857",
 "kind": "financial",
 "title": "Employer mandataries that breach their obligations owe RSZ a fixed fee (art. 30)",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-security-act-1969",
   "sourceSha256": "ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882",
   "passageId": "p-847566d99cea4f6023123711",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd"
  },
  {
   "id": "e2",
   "sourceId": "social-security-act-1969",
   "sourceSha256": "ff4dfc9d3a8f80a4f8ac66f966f6769eeadcebeb8a45893547af3c3a97c0d882",
   "passageId": "p-c50b6145b1048f05bb01948d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>"
  }
 ],
 "actor": {
  "text": "Mandataries of employers (for example payroll service providers acting for the employer).",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Owe RSZ a fixed fee, set by royal decree, when they fail to meet the obligations of their mandate or the implementing decrees.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "A future-law version amends the cross-reference to art. 28, with entry into force recorded as 1 January 2027 (Act of 30 May 2026, art. 118).",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Archived Justel consolidation of the Act of 27 June 1969 (text updated to 2 July 2026); the saved page replaces some characters (section sign, degree sign, accents) with placeholders. Verify the current consolidated version, later amendments and the authentic Belgian Official Gazette text before relying on it.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays mean nothing was recorded, not that no conditions or exceptions exist.",
  "The implementing royal decrees (amounts, time limits, modalities, lists of debts) are not part of this source and were not verified here.",
  "Social secretariats (arts. 27 and 27bis) and their recognition were not analysed; Flie is not a mandatary."
 ]
}
```

### social-security-act-1969 p-424d09a327f43f5b968f6e03 (context)

```text
Art. 29bis.
<Opgeheven bij W 2015-07-20/13, art. 5, 058; Inwerkingtreding : 01-09-2015>
```

### social-security-act-1969 p-847566d99cea4f6023123711 (cited)

```text
Art. 30.<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel 28, � 1bis, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, � 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
```

### social-security-act-1969 p-c50b6145b1048f05bb01948d (context)

```text
Art. 30 TOEKOMSTIG RECHT.
<W 1999-01-25/32, art. 66, 016; Inwerkingtreding : 16-02-1999> Onverminderd de bij artikel [2 artikel 28, � 2]2, bepaalde vaste vergoeding, de bij [1 artikel 29]1 bepaalde vaste vergoeding, alsmede de bij artikel 28, � 1, eerste lid, bepaalde bijdrageopslagen en verwijlinteresten, zijn de lasthebbers van de werkgevers die de uit hoofde van hun mandaat opgelegde verplichtingen niet nakomen of die de bepalingen niet naleven van de ter uitvoering van deze wet uitgevaardigde besluiten, aan de Rijksdienst voor sociale zekerheid een vaste vergoeding verschuldigd, waarvan het bedrag en de voorwaarden van toepassing bij koninklijk besluit worden vastgesteld.
(De Koning bepaalt ook de voorwaarden waaronder de Rijksdienst voor sociale zekerheid aan de lasthebber van de werkgever de kwijtschelding of de vermindering van de forfaitaire vergoeding beoogd in het eerste lid kan toekennen.) <W 2003-12-22/42, art. 243, 022; Inwerkingtreding : 01-01-2004>
[1 Het beroep tegen deze beslissing van de Rijksdienst voor Sociale Zekerheid inzake kwijtschelding of vermindering dient, op straffe van verval, te worden ingesteld binnen drie maanden na de kennisgeving van de beslissing.]1
----------
(1)<W 2015-07-20/13, art. 6, 058; Inwerkingtreding : 01-09-2015; zie ook W 2015-07-20/13, art. 9>
(2)<W 2026-05-30/01, art. 118, 094; Inwerkingtreding : 01-01-2027>
Afdeling 2bis. - <W 04-08-1978, art. 61> Betaling door een hoofdelijk aansprakelijke.
```

### social-security-act-1969 p-e912ae67d2080c9e4ec2ce1c (context)

```text
Art. 30bis.<W 2007-04-27/35, art. 55, 031; Inwerkingtreding : 01-01-2008> � 1. Voor de toepassing van dit artikel wordt verstaan onder :
1� [7 werken :
a) de werkzaamheden die zijn vermeld in artikel 20, � 2, van het koninklijk besluit nr. 1 van 29 december 1992 met betrekking tot de regeling voor de voldoening van de belasting over de [11 toegevoegde waarde en de levering van stortklaar beton als bedoeld in artikel 1, a, vierde lid, achtentwintigste streepje, van het koninklijk besluit van 4 maart 1975 tot oprichting en tot vaststelling van de benaming en van de bevoegdheid van het Paritair Comit� voor het bouwbedrijf en tot vaststelling van het aantal leden ervan, met uitzondering van de volgende werkzaamheden :
1) teelt van granen (met uitzondering van rijst), peulgewassen en oliehoudende zaden;
2) teelt van rijst;
3) teelt van groenten, meloenen en wortel- en knolgewassen;
4) teelt van suikerriet;
5) teelt van tabak;
6) teelt van vezelgewassen;
7) teelt van bloemen;
8) teelt van andere eenjarige gewassen;
9) teelt van druiven;
10) teelt van tropisch en subtropisch fruit;
11) teelt van citrusvruchten;
12) teelt van pit- en steenvruchten;
13) teelt van andere boomvruchten, kleinfruit en noten;
14) teelt van oliehoudende vruchten;
15) teelt van gewassen bestemd voor de vervaardiging van dranken;
16) teelt van specerijgewassen en van aromatische en medicinale gewassen;
17) teelt van andere meerjarige gewassen;
```

## lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583

- inputSha256: `7742dc857ff92dbdf3bbad209d6e577d73174f59582f64e86aee3525b3110789`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-5b9b6b27-4d96-4ce9-b91d-a28bca6e3583",
 "kind": "exception",
 "title": "Royal decree no. 7 on imports, art. 27, §§ 1-3 (unofficial FisconetPlus coordination): goods imported by approved public or charitable bodies for free distribution to disaster victims in the EU can be imported free of VAT after a European Commission decision, but materials and equipment for rebuilding the disaster areas are excluded",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-019a5498-2f02-43db-8529-6529811af2ee"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-d4d2c8992ed4877d3f4f1a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "soit d'être distribués gratuitement à des victimes de catastrophes affectant le territoire d'un ou\nde plusieurs Etats membres"
  },
  {
   "id": "e2",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-d4d2c8992ed4877d3f4f1a9e",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "les biens importés par des institutions publiques ou par d'autres organismes à caractère charitable ou\nphilanthropique agréés par le Ministre des Finances ou son délégué"
  },
  {
   "id": "e3",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-2cee66137e5ca52693218e00",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Sont exclus de l'exonération les matériaux et les matériels destinés à la reconstruction des zones\nsinistrées."
  },
  {
   "id": "e4",
   "sourceId": "vat-royal-decrees-fisconet-collection-2026-02",
   "sourceSha256": "823f6b958ee8af8037cf33e870e8f5aa94c6afc9b0b02721ae85718b6d433472",
   "passageId": "p-05ba3d8551e74c232a8fca81",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "L'octroi de l'exonération est subordonné à une décision de la Commission européenne."
  }
 ],
 "actor": {
  "text": "Public institutions and approved charitable or philanthropic bodies importing goods from outside the EU.",
  "evidenceIds": [
   "e2"
  ]
 },
 "action": {
  "text": "May import goods free of VAT to distribute them free of charge to, or put them at the disposal of, victims of disasters affecting one or more Member States.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "The exemption depends on a decision of the European Commission (pending it, import under suspension against an undertaking to pay).",
   "evidenceIds": [
    "e4"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "Materials and equipment intended for the reconstruction of the disaster areas are excluded from the exemption.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-9b27722299051a9dbdec22193917e774 (batch P1-069). Assigned passages p-d4d2c8992ed4877d3f4f1a9e, p-2cee66137e5ca52693218e00, p-05ba3d8551e74c232a8fca81; §§ 4-7 (control, loan or transfer, loss of conditions) were read without a separate proposition.",
  "Source: FPS Finance FisconetPlus collection of the VAT royal decrees ('Textes actuels, collection au 31.03.2026', updated to the royal decree of 14 February 2026), archived as a third-party PDF copy. It is a SECONDARY source: an unofficial coordination ('coordination officieuse'), not the Belgian Official Gazette, extracted with gaps. The text is royal decree no. 7 of 29 December 1992 on imports. Force on 8 December 2026 was not certified and amendments after 14 February 2026 were not checked.",
  "For Flie: a construction company rebuilding after a disaster cannot rely on this import exemption for its materials. No product change.",
  "Research proposition rejected by Fable; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### vat-royal-decrees-fisconet-collection-2026-02 p-8cce1d4eb68be70179bd92b9 (context)

```text
Article 27
(Le texte de l’AR n° 7, article 27, est remplacé à partir du 24.07.2015 (Art. 2, AR 29.06.2015, M.B. 14.07.2015, p. 45887))
```

### vat-royal-decrees-fisconet-collection-2026-02 p-d4d2c8992ed4877d3f4f1a9e (cited)

```text
§ 1er. Sont admis définitivement en exonération de la taxe :
1° les biens importés par des institutions publiques ou par d'autres organismes à caractère charitable ou
philanthropique agréés par le Ministre des Finances ou son délégué, en vue:
a) soit d'être distribués gratuitement à des victimes de catastrophes affectant le territoire d'un ou
de plusieurs Etats membres;
b) soit d'être mis gratuitement à la disposition des victimes de telles catastrophes tout en restant
la propriété des organismes considérés;
2° les biens importés dans les mêmes conditions que sous 1° par les unités de secours pour couvrir leurs
besoins pendant la durée de leur intervention.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-2cee66137e5ca52693218e00 (context)

```text
§ 2. Sont exclus de l'exonération les matériaux et les matériels destinés à la reconstruction des zones
sinistrées.
```

### vat-royal-decrees-fisconet-collection-2026-02 p-05ba3d8551e74c232a8fca81 (context)

```text
§ 3. L'octroi de l'exonération est subordonné à une décision de la Commission européenne.
Dans l'attente de la notification de la décision de la Commission, l'importation des biens peut être autorisée
aux fins prévues au paragraphe 1er en suspension de la taxe y afférente, moyennant l'engagement de
l'organisme importateur de l'acquitter si l'exonération n'est pas accordée.
- AR n° 7 / 17 -
SPF Finances (AG ESS) www.fisconetplus.be TVA AR n° 7 -
```

### vat-royal-decrees-fisconet-collection-2026-02 p-97e3a0868546138bf82bb59a (context)

```text
§ 4. L'exonération n'est accordée qu'aux organismes dont les écritures permettent à l'administration de
contrôler leurs opérations et qui offrent toutes les garanties estimées nécessaires.
```

## lk-631d9121-aeec-4d2e-9507-653e896cea07

- inputSha256: `ab5a72b8faf4ec62c93e01ef60e6c23fe889c92d54a5e623be8654b583557391`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-631d9121-aeec-4d2e-9507-653e896cea07",
 "kind": "reference",
 "title": "VLAREL art. 58 and annex 11 (supervision and enforcement): supervision, administrative enforcement and safety measures for VLAREL follow chapters III, IV and VII of title XVI of the DABM, and failure to meet the VLAREL obligations listed in annex 11 (added as annex XXII to the decree of 12 December 2008 implementing DABM title XVI), such as the signing of certificates and reports by the recognised person and a laboratory's statement of which results are covered by its recognition, is an environmental infringement",
 "jurisdiction": "BE-VLG",
 "regulatoryIds": [
  "REG-21d350fa-36ce-433c-9ee8-9e67afa27362",
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-1e03ca8c1abbf1919ae5aab1",
   "versionId": "",
   "versionStart": "2011-01-01",
   "versionEnd": "",
   "quote": "Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid."
  },
  {
   "id": "e2",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-0ae2b8e0962989afd5062595",
   "versionId": "",
   "versionStart": "2011-01-01",
   "versionEnd": "",
   "quote": "Het niet-voldoen aan de hiernavolgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, wordt beschouwd als een milieu-inbreuk."
  },
  {
   "id": "e3",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-80346f13bf1ce086400c9e79",
   "versionId": "",
   "versionStart": "2011-01-01",
   "versionEnd": "",
   "quote": "Art. 34, § 4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon."
  },
  {
   "id": "e4",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-b9822e81cd3467c3e96dd8c3",
   "versionId": "",
   "versionStart": "2011-01-01",
   "versionEnd": "",
   "quote": "Art. 49 | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet."
  },
  {
   "id": "e5",
   "sourceId": "flemish-vlarel-2010",
   "sourceSha256": "a93b4ad34e576417b70404ecc6c267af58a070f3c5ab278c72c2b28a518bb27f",
   "passageId": "p-83cc2f4d52fb3f634ae36861",
   "versionId": "",
   "versionStart": "2011-01-01",
   "versionEnd": "",
   "quote": "Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd."
  }
 ],
 "actor": {
  "text": "Supervisors and enforcement authorities under title XVI of the DABM, acting on recognised persons under VLAREL.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Supervise and enforce VLAREL under chapters III, IV and VII of DABM title XVI; non-compliance with the obligations listed in annex 11 counts as an environmental infringement.",
  "evidenceIds": [
   "e1",
   "e2"
  ]
 },
 "conditions": [
  {
   "text": "Examples of listed obligations: signing of certificates, findings and reports by the recognised person (art. 34, § 4, second sentence) and a recognised laboratory's clear statement on its reports of which samplings, measurements, tests and analyses it is recognised for (art. 49).",
   "evidenceIds": [
    "e3",
    "e4"
   ]
  }
 ],
 "exceptions": [],
 "timing": [
  {
   "text": "Annex 11 was added to the enforcement decree of 12 December 2008 as its annex XXII by VLAREL art. 86, from 1 January 2011.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "quantities": [],
 "limitations": [
  "Source: VLAREL (Flemish Government decree of 19 November 2010, Numac 2011035078), Codex Vlaanderen consolidated text archived on 9 December 2026 (SHA-256 a93b4ad3…8bb27f), plain text without version IDs; each article heading gives the start (and, where shown, the end) date of the archived wording. Amendments after the archive date and the authentic Belgian Official Gazette text were not checked.",
  "Annex 11 reproduces the obligations in their 2011 wording (for example art. 49 without the recognition logo added later). The decree of 12 December 2008 that annex 11 amends has, according to other research in this repository, been followed by an enforcement decree of 23 May 2025; whether annex XXII still applies, or where the list now sits, was not checked and must be verified before relying on it.",
  "The infringement concerns the recognised person, not the company that hires it. Fines and sanctions themselves are in DABM title XVI, which was not read for this proposition.",
  "Research proposition rejected by Fable, not legal advice and not an executable rule; it does not establish that a company, site, installation or person is covered, that a laboratory or expert is recognised, nor that anyone complies. Empty arrays do not establish the absence of conditions, exceptions or deadlines."
 ]
}
```

### flemish-vlarel-2010 p-1f4fd8383f69e5caead85efd (context)

```text
§ 2. De eisen die gesteld worden aan het gebruik van uitrusting en materiaal zijn niet van toepassing op dienstverrichters die gevestigd zijn in een andere lidstaat van de Europese Economische Ruimte of in een ander gewest in België, als de goede kwaliteit van de uit te voeren taken daardoor niet in het gedrang wordt gebracht.
```

### flemish-vlarel-2010 p-1e03ca8c1abbf1919ae5aab1 (cited)

```text
ART. 58. (vanaf 2011-01-01)
Voor dit besluit worden het toezicht en de bestuurlijke handhaving uitgeoefend en worden veiligheidsmaatregelen genomen volgens de regels, vermeld in de hoofdstukken III, IV en VII van titel XVI van het decreet Milieubeleid.
```

### flemish-vlarel-2010 p-1020ee5bc78e63a4e05c73a1 (context)

```text
ART. 59. (vanaf 2011-01-01)
In artikel 1.1.2 van het besluit van de Vlaamse Regering van 1 juni 1995 houdende algemene en sectorale bepalingen inzake milieuhygiëne, het laatst gewijzigd bij het besluit van de Vlaamse Regering van 21 mei 2010, worden onder « afvalwatercontroles » in de definitie « referentiemeetmethode » de woorden « Naast de meetmethoden in het compendium kunnen ook andere meetmethoden worden gebruikt die door de afdeling bevoegd voor erkenningen gelijkwaardig zijn verklaard aan het betrokken laboratorium. Als het laboratorium andere analysemethoden wil gebruiken dan opgenomen in het compendium, moet het de gelijkwaardigheid aantonen. De resultaten van het gelijkwaardigheidsonderzoek worden aan de afdeling bevoegd voor erkenningen en de VITO bezorgd. De afdeling bevoegd voor erkenningen beslist na advies van de VITO of de analysemethode al dan niet gelijkwaardig is en deelt de beslissing mee met een aangetekende brief aan het laboratorium. » opgeheven.
```

### flemish-vlarel-2010 p-21bd34ffd848242345771a15 (context)

```text
ART. 106. (vanaf 2011-01-01)
Dit besluit wordt aangehaald als het VLAREL.
```

### flemish-vlarel-2010 p-0ae2b8e0962989afd5062595 (cited)

```text
ART. 107. (vanaf 2011-01-01)
De Vlaamse minister, bevoegd voor het leefmilieu en het waterbeleid is belast met de uitvoering van dit besluit.
BIJLAGE 5 (vanaf 2011-01-01)
1.1. De academisch gerichte opleidingen en de daarop betrekking hebbende graden in of over de volgende studiegebieden of delen van studiegebieden :
1.1.1. wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend;
1.1.2. toegepaste wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend;
1.1.3. toegepaste biologische wetenschappen, waarvoor de graden van bachelor en master kunnen worden verleend.
1.2. De opleidingen en de daarop betrekking hebbende graden in de volgende studiegebieden :
1.2.1. Industriële wetenschappen en technologie, waarvoor :
a) in het hoger professioneel onderwijs de graad van bachelor kan worden verleend;
b) binnen een associatie in het academisch onderwijs de graden van bachelor en master kunnen worden verleend.
BIJLAGE 11 (vanaf 2011-01-01)
« Bijlage XXII
Lijst van de milieu-inbreuken, ter uitvoering van artikel 16.1.2, 1°, f), en artikel 16.4.27, derde lid, van het decreet van 5 april 1995 houdende algemene bepalingen inzake milieubeleid
Enig artikel. Het niet-voldoen aan de hiernavolgende wettelijke verplichtingen, vermeld in het besluit van de Vlaamse Regering van 19 november 2010 tot vaststelling van het Vlaams reglement inzake erkenningen met betrekking tot het leefmilieu, wordt beschouwd als een milieu-inbreuk.
Artikel | Wettelijke verplichting
```

### flemish-vlarel-2010 p-80346f13bf1ce086400c9e79 (context)

```text
Art. 34, § 4, tweede zin | Die attesten, vaststellingen, verslagen en andere documenten worden ondertekend door de erkende persoon.
```

### flemish-vlarel-2010 p-13888ca241ecc63a13fc4b9b (context)

```text
Art. 37, 3° | De erkende milieudeskundige in de discipline geluid en trillingen, vermeld in artikel 6, 1°, c), 1) en 2), houdt een kwaliteitshandboek bij dat minstens de inhoud, vermeld in bijlage 7, bevat.
```

### flemish-vlarel-2010 p-0fc42a4dd171f2650d31fd86 (context)

```text
Art. 46, § 2 | Het erkende laboratorium stelt aan de bevoegde personeelsleden van de VITO alle inlichtingen en documenten ter beschikking die ze vragen met betrekking tot de erkenning.
```

### flemish-vlarel-2010 p-b9822e81cd3467c3e96dd8c3 (cited)

```text
Art. 49 | Op de verslagen en andere documenten die afgeleverd worden door een erkend laboratorium, wordt duidelijk vermeld voor welke uitgevoerde monsternemingen, metingen, beproevingen en analyses het laboratorium erkend is en voor welke niet. De meet- en analyseresultaten worden zodanig uitgedrukt dat toetsing aan de emissiegrenswaarde of norm onmiddellijk mogelijk is.
```

### flemish-vlarel-2010 p-e9b632f7c44936b7caf39f8e (context)

```text
Art. 50, tweede zin | Die gegevens blijven gedurende ten minste vijf jaar bewaard en worden ter beschikking gehouden van de afdeling en de VITO.
```

### flemish-vlarel-2010 p-e00d196c29741582874d3a6e (context)

```text
ART. 85. (vanaf 2011-01-01)
Bijlage IV, V, VI en de regel met de woorden « artikel 1.3.3.1, 3° » en de woorden « De erkende milieudeskundige moet verder over een kwaliteitshandboek beschikken » van bijlage VII van hetzelfde besluit worden opgeheven.
De regels met de volgende woorden van bijlage IX van hetzelfde besluit worden opgeheven :
19, derde zin | De technicus is ertoe gehouden binnen de 14 kalenderdagen na datum van de beslissing tot intrekking van de erkenning het origineel van zijn erkenningsbewijs ervan aan de afdeling te bezorgen.
20, § 1 | Verplichtingen van een erkende technicus § 1. De erkende technicus verstrekt aan de afdeling of aan de toezichthoudende ambtenaar alle inlichtingen en documenten die gevraagd worden, en toont het materiaal dat hij gebruikt bij het uitvoeren van de keuring, de onderhoudsbeurt of de verwarmingsaudit.
20, § 2 | Verplichtingen van een erkende technicus § 2. De erkende technicus stelt de afdeling binnen een maand per aangetekend schrijven in kennis van elke wijziging in de gegevens die verband houden met zijn erkenning.
21, § 1, tweede zin | Het certificaat wordt opgemaakt volgens het model in bijlage V bij dit besluit.
27, § 1 | Verplichtingen van een erkend opleidingscentrum § 1. Het erkende opleidingscentrum meldt tijdens de erkenningsperiode zonder verwijl elke wijziging in de gegevens die tot de erkenning geleid hebben aan de afdeling.
27, § 2 | Verplichtingen van een erkend opleidingscentrum § 2. Het erkende opleidingscentrum licht de afdeling vooraf en tijdig in over de geplande lessen en examens.
27, § 3 | Verplichtingen van een erkend opleidingscentrum § 3. Het erkende opleidingscentrum deelt de afdeling al de inlichtingen mee en stelt aan de afdeling alle documenten ter beschikking waar ze om vraagt.
```

### flemish-vlarel-2010 p-83cc2f4d52fb3f634ae36861 (cited)

```text
ART. 86. (vanaf 2011-01-01)
Aan hetzelfde besluit wordt een bijlage XXII toegevoegd, die als bijlage 11 bij dit besluit is gevoegd.
```

### flemish-vlarel-2010 p-d952434149ff1c8eae488079 (context)

```text
ART. 87. (vanaf 2011-01-01)
De volgende regelingen worden opgeheven :
1° het koninklijk besluit van 2 april 1974 houdende de voorwaarden en modaliteiten voor de erkenning van de laboratoria en lichamen die, in het kader van de bestrijding van de geluidshinder, belast zijn met het beproeven van en de controle op apparaten en inrichtingen, gewijzigd bij het koninklijk besluit van 15 april 1977 en de besluiten van de Vlaamse Regering van 12 december 2008 en 29 mei 2009;
2° het besluit van de Vlaamse Regering van 22 maart 1984 tot vaststelling van de voorwaarden voor de erkenning van laboratoria ter uitvoering van het decreet van 24 januari 1984 houdende maatregelen inzake het grondwaterbeheer, gewijzigd bij de besluiten van de Vlaamse Regering van 7 januari 1992, 29 juni 1994 en 29 mei 2009;
3° het besluit van de Vlaamse Regering van 23 maart 1989 houdende organisatie van de milieueffectbeoordeling van bepaalde categorieën van hinderlijke inrichtingen, gewijzigd bij de besluiten van de Vlaamse Regering van 27 april 1994, 25 januari 1995, 24 mei 1995, 4 februari 1997, 10 maart 1998, 23 april 2004, 10 december 2004, 7 maart 2008 en 4 december 2009;
4° het besluit van de Vlaamse Regering van 23 maart 1989 houdende bepaling voor het Vlaamse Gewest van de categorieën van werken en handelingen, andere dan hinderlijke inrichtingen, waarvoor een milieueffectrapport is vereist voor de volledigheid van de aanvraag om bouwvergunning, gewijzigd bij de besluiten van de Vlaamse Regering van 25 januari 1995, 4 februari 1997, 10 maart 1998, 10 december 2004, 7 maart 2008 en 4 december 2009;
5° het besluit van de Vlaamse Regering van 29 juni 1994 tot vaststelling van de voorwaarden voor de erkenning van laboratoria voor wateranalyse, gewijzigd bij de besluiten van de Vlaamse Regering van 23 april 2004 en 7 maart 2008.
```

## lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5

- inputSha256: `78ca37e6694ea2e27e1a773cc329ed56f65bf2f1cc813930a28ba112091b95d8`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-dce5844b-2662-41de-adfe-7e5d43e2e7c5",
 "kind": "reference",
 "title": "Social Penal Code, article 39: inspectors' images in inhabited rooms and their evidential value",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-1f24a830-60a9-4314-9290-4bfaa728e3d2"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-87bd590fedb882b5dcb8ad75",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1"
  },
  {
   "id": "e2",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-14e19e4fa305f7ce6439158d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken"
  },
  {
   "id": "e3",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-14e19e4fa305f7ce6439158d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe"
  },
  {
   "id": "e4",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-14e19e4fa305f7ce6439158d",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur"
  },
  {
   "id": "e5",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-15673ff26b9dec068acb87b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de"
  },
  {
   "id": "e6",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-15673ff26b9dec068acb87b7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen."
  },
  {
   "id": "e7",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan"
  },
  {
   "id": "e8",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan"
  },
  {
   "id": "e9",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is"
  },
  {
   "id": "e10",
   "sourceId": "social-penal-code-2010",
   "sourceSha256": "099aa98e5fecdf72ae55ba9dc767f2d843246b2dfe8833a62d1d1e91ae996b99",
   "passageId": "p-1d011a9824134d693136fb56",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;"
  }
 ],
 "actor": {
  "text": "Social inspectors.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "May make findings by means of images; in inhabited rooms only with an authorisation of the investigating judge, regardless of the technical means or carrier.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Findings made with such images count as evidence until proven otherwise if the listed conditions are met, including recording the day, date, time and exact place, and attaching the images to the official report.",
   "evidenceIds": [
    "e7",
    "e8",
    "e9",
    "e10"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "The judge's authorisation is not required in the case described in the article, linked to an infringement during work after which a workplace accident occurred or could occur (wording only partly quoted).",
   "evidenceIds": [
    "e5",
    "e6"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-a87ad2671d202bd1ea743e7d12625dd6 (p-14e19e4fa305f7ce6439158d, p-1d011a9824134d693136fb56). Context passages outside the package: p-15673ff26b9dec068acb87b7, p-87bd590fedb882b5dcb8ad75.",
  "Statutory dates come from the Justel amendment footnotes as extracted; they were not checked against the Belgian Official Gazette.",
  "The mechanical label of passage p-1d011a98 says article 24 § 3; the text belongs to article 39 § 3. Flie relevance: background; Flie's own work-order photos are not inspector images.",
  "Source: Justel consolidated Dutch text of the Social Penal Code (Act of 6 June 2010, Gazette 1 July 2010, in force 1 July 2011), amendments published up to 1 June 2026 processed, PDF dated 10 September 2026; legislation. The French and German texts, the Gazette originals of the amending acts and later amendments were not checked. The PDF is extracted line by line; quotes are fragments of single extracted lines and keep amendment markers such as '[1 ...]1' as extracted.",
  "Research proposition rejected by Opus; empty arrays do not establish the absence of further conditions or exceptions. Not legal advice and no executable rule."
 ]
}
```

### social-penal-code-2010 p-a77c8e3271f616da56914c55 (context)

```text
Art. 39.Vaststellingen door beeldmateriaal
```

### social-penal-code-2010 p-87bd590fedb882b5dcb8ad75 (cited)

```text
§ 1. De sociaal inspecteurs mogen vaststellingen doen door middel van het maken van beeldmateriaal, [1
ongeacht het technisch hulpmiddel of de drager ervan]1.
Zij kunnen eveneens beeldmateriaal van derden gebruiken, voor zover deze personen dit beeldmateriaal
rechtmatig hebben gemaakt of verkregen.
```

### social-penal-code-2010 p-14e19e4fa305f7ce6439158d (context)

```text
§ 2. In bewoonde ruimten mogen de sociaal inspecteurs [1 ...]1 vaststellingen doen door middel van het maken
van beeldmateriaal, [1 ongeacht het technisch hulpmiddel of de drager ervan]1, op voorwaarde dat zij hiertoe
beschikken over een machtiging uitgereikt door de onderzoeksrechter. Het verzoek dat de sociaal inspecteur
aan de onderzoeksrechter richt om die machtiging te krijgen, dient minstens de gegevens te bevatten vermeld in
```

### social-penal-code-2010 p-15673ff26b9dec068acb87b7 (context)

```text
artikel 24, § 2.
Deze machtiging van de onderzoeksrechter is niet vereist wanneer het beeldmateriaal bestemd is om de
vaststelling te doen van inbreuken op de wetgeving betreffende het welzijn van de werknemers bij de uitvoering
van hun werk en er zich ingevolge deze inbreuk een arbeidsongeval heeft voorgedaan of zou kunnen voordoen.
```

### social-penal-code-2010 p-1d011a9824134d693136fb56 (context)

```text
§ 3. Voor de toepassing van dit Wetboek gelden de vaststellingen die de sociaal inspecteurs hebben gedaan
Pagina 24 van 130 Copyright Belgisch S taatsblad 10-09-2026
door middel van het door hen gemaakte beeldmateriaal tot bewijs van het tegendeel, voor zover voldaan is aan
de hierna vermelde voorwaarden :
1° de vaststellingen moeten het voorwerp uitmaken van een proces-verbaal tot vaststelling van een inbreuk
door middel van beeldmateriaal, dat naast de in artikel 64 vermelde gegevens ook nog de volgende gegevens
moet bevatten :
- de identiteit van de ambtenaar die het beeldmateriaal heeft gemaakt;
- de dag, de datum, het uur waarop en de exacte beschrijving van de plaats waar het beeldmateriaal is
gemaakt;
- de volledige identificatie van het technisch hulpmiddel waarmee het beeldmateriaal is gemaakt;
- een beschrijving van wat op dat beeldmateriaal is te zien, alsmede het verband met de vastgestelde inbreuk;
- wanneer het gaat om een detailopname, een aanduiding op het beeldmateriaal waaruit de schaal blijkt;
[1 - het beeldmateriaal als bijlage bij het proces-verbaal]1;
[1 - wanneer er meerdere beelden of meerdere dragers zijn, een nummering van dit beelden of deze dragers,
die eveneens moet voorkomen in de ermee overeenstemmende beschrijving, in het proces-verbaal, van wat op
de beelden is te zien]1;
2° [1 ...]1
----------
(1)<W 2024-05-15/19, art. 23, 068; Inwerkingtreding : 01-07-2024>
```

### social-penal-code-2010 p-66cb644169763ff6b3575d7a (context)

```text
Art. 40. De bevoegdheid maatregelen te bevelen
De sociaal inspecteurs mogen :
1° bevelen dat de documenten die moeten worden aangeplakt ingevolge de wetgevingen waarop zij toezicht
uitoefenen, daadwerkelijk aangeplakt worden en blijven, binnen een termijn die zij bepalen of zonder uitstel;
2° indien ze zulks nodig achten in het belang van de rechthebbenden van de sociale zekerheid of van hen die er
aanspraak op maken, opdracht geven aan de instellingen van sociale zekerheid om aan voormelde personen,
binnen de termijn die ze vaststellen, de sociale gegevens van persoonlijke aard mee te delen die op hen
betrekking hebben of om, eveneens binnen de termijn die ze vaststellen, de onjuiste, onvolledige, onnauwkeurige
of overbodige sociale gegevens die ze bewaren, te verbeteren, uit te wissen of niet te gebruiken.
```

## lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9

- inputSha256: `18ca821171cc7932aa7fbe8133a5d6756d448ef5efe1b24a253aceef2fa3656f`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-56a86b5e-2fb9-4e16-bd97-c8c226b187a9",
 "kind": "financial",
 "title": "Book 7 digital-product refunds after dissolution",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-600e2dda-9c52-4d23-9743-554e20fddcca"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug."
  },
  {
   "id": "e2",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De onderneming verricht onverwijld alle aan de consument verschuldigde terugbetalingen en in elk geval binnen 14 dagen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om zich te beroepen op zijn recht op grond van artikel 7.2.57."
  },
  {
   "id": "e3",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De onderneming gebruikt voor de terugbetaling hetzelfde betaalmiddel als dat waarmee de consument het digitale product heeft betaald, tenzij de consument uitdrukkelijk met een ander betaalmiddel instemt en op voorwaarde dat de consument als gevolg van deze terugbetaling niet gehouden is extra kosten te maken."
  },
  {
   "id": "e4",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "De onderneming rekent de consument voor die terugbetaling geen enkele kost aan."
  },
  {
   "id": "e5",
   "sourceId": "civil-code-book-7-act-2026",
   "sourceSha256": "95643a41baa3554fe7d163afd9dc7b445da3211c19bc811d758ea9ff60e38d66",
   "passageId": "p-6d4cf7182e8a0e67d6a90262",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "betaalt de onderneming aan de consument maar het evenredige deel van de betaalde prijs terug dat overeenkomt met de periode waarin het digitale product niet conform was, en elk deel van de prijs dat de consument vooraf heeft betaald voor de contractperiode die zou zijn overgebleven als het contract niet zou zijn ontbonden."
  }
 ],
 "actor": {
  "text": "Undertaking supplying a covered digital product to a consumer.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Article 7.2.59 provides repayment of amounts received after dissolution, with proportional treatment of paid periods where the product had been conforming. Required refunds must be made without delay and within 14 days of notice of the consumer's decision invoking article 7.2.57, without fees and ordinarily using the same payment method.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4",
   "e5"
  ]
 },
 "conditions": [],
 "exceptions": [
  {
   "text": "For qualifying partially conforming paid continuous contracts, refund the nonconforming period and prepaid remaining period rather than all payments.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "timing": [],
 "quantities": [],
 "limitations": [
  "Research package rq-2bba7b9fe2b20564c70769c45489c001. Act of 22 July 2026, NUMAC 2026005775. General commencement 1 September 2027, subject to articles 49 and 50; verify current consolidated and authentic text.",
  "Distinguish dissolution from ordinary cancellation. The exact statutory trigger and B2C scope require review.",
  "Independent review required. No executable rule; empty collections do not imply absence."
 ]
}
```

### civil-code-book-7-act-2026 p-e267b33b237d4a2f27e05cb0 (context)

```text
Art. 7.2.58. Subsidiaire sancties bij een huisdier
� 1. Onverminderd de toepassing van artikel 7.2.57, maakt de consument bij een conformiteitsgebrek van een huisdier aanspraak op prijsvermindering of ontbinding als:
1� uit de omstandigheden of een verklaring van de onderneming duidelijk blijkt dat het huisdier niet zal genezen of niet zonder ernstige overlast voor het huisdier of voor de consument zal worden vervangen;
2� het huisdier als gevolg van een conformiteitsgebrek is overleden; of
3� de kostprijs om het huisdier te genezen, hoger is dan de wettelijke beperking in artikel 7.2.56, � 1.
� 2. De consument is niet gehouden het huisdier terug te bezorgen aan de onderneming als het door een conformiteitsgebrek overleden is. In dit geval betaalt de onderneming de kosten terug van een onafhankelijke autopsie die de consument heeft laten uitvoeren voor zover deze noodzakelijk is voor de vaststelling van een conformiteitsgebrek en deze daadwerkelijk heeft geleid tot de vaststelling van een conformiteitsgebrek waarvoor de onderneming aansprakelijk is. De consument die zich op deze paragraaf wil beroepen, stelt de onderneming vooraf in kennis van zijn voornemen een autopsie te laten uitvoeren en van de identiteit van de onafhankelijke deskundige die hij met de autopsie wil belasten.
```

### civil-code-book-7-act-2026 p-6d4cf7182e8a0e67d6a90262 (cited)

```text
Art. 7.2.59. Subsidiaire sancties bij een digitaal product
� 1. Na de ontbinding ziet de consument af van het gebruik van het digitale product en van de terbeschikkingstelling daarvan aan derden.
� 2. Als de digitale inhoud op een materi�le gegevensdrager werd geleverd, geeft de consument deze op verzoek en op kosten van de onderneming onverwijld terug. Als de onderneming besluit om teruggave van de materi�le gegevensdrager te verzoeken, moet zij haar verzoek binnen 14 dagen indienen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om te ontbinden.
� 3. De consument is niet gehouden te betalen voor het gebruik of genot van het digitale product in de periode voorafgaand aan de ontbinding waarin het digitale product niet conform was.
� 4. Bij ontbinding betaalt de onderneming de consument alle in het kader van het contract ontvangen bedragen terug.
In gevallen waarin het contract echter de levering omvat van het digitale product tegen betaling van een prijs en gedurende een periode, en het digitale product gedurende een periode v��r de ontbinding conform was, betaalt de onderneming aan de consument maar het evenredige deel van de betaalde prijs terug dat overeenkomt met de periode waarin het digitale product niet conform was, en elk deel van de prijs dat de consument vooraf heeft betaald voor de contractperiode die zou zijn overgebleven als het contract niet zou zijn ontbonden.
De onderneming verricht onverwijld alle aan de consument verschuldigde terugbetalingen en in elk geval binnen 14 dagen vanaf de dag waarop de onderneming in kennis wordt gesteld van de beslissing van de consument om zich te beroepen op zijn recht op grond van artikel 7.2.57.
De onderneming gebruikt voor de terugbetaling hetzelfde betaalmiddel als dat waarmee de consument het digitale product heeft betaald, tenzij de consument uitdrukkelijk met een ander betaalmiddel instemt en op voorwaarde dat de consument als gevolg van deze terugbetaling niet gehouden is extra kosten te maken.
De onderneming rekent de consument voor die terugbetaling geen enkele kost aan.
� 5. De onderneming kan elk verder gebruik van het digitale product door de consument beletten, met name door het digitale product voor de consument ontoegankelijk te maken of door het gebruikersaccount van de consument onbruikbaar te maken, onverminderd de rechten van de consument met betrekking tot de persoonsgegevens.
De onderneming ziet af van het gebruik van andere inhoud dan persoonsgegevens die de consument had verstrekt of gecre�erd bij het gebruik van het geleverde digitale product, behalve als die inhoud:
1� geen nut heeft buiten de context van het geleverde digitale product;
2� alleen verband houdt met de activiteit van de consument bij het gebruik van het geleverde digitale product;
3� door de onderneming met andere gegevens is samengevoegd en niet of alleen met bovenmatige inspanningen kan worden ontvlochten; of
4� door de consument en anderen gezamenlijk is gegenereerd, en andere consumenten die inhoud kunnen blijven gebruiken.
Behalve in de situaties bedoeld in het tweede lid, 1� tot 3�, maakt de onderneming op verzoek van de consument alle andere inhoud dan persoonsgegevens beschikbaar die de consument bij het gebruik van het door de onderneming geleverde digitale product had verstrekt of gecre�erd.
De consument heeft het recht die digitale inhoud kosteloos op te vragen binnen een redelijke termijn, in een gangbaar en machinaal leesbaar gegevensformaat en zonder belemmeringen door de onderneming.
```

### civil-code-book-7-act-2026 p-cced0ed69bf11b4cf7fdee4b (context)

```text
Art. 7.2.60. Buitengerechtelijke inwerkingstelling van sancties
De sancties bepaald in de artikelen 7.2.54 tot 7.2.59 kunnen buitengerechtelijk in werking worden gesteld door middel van een schriftelijke kennisgeving op risico van de consument.
```

## lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f

- inputSha256: `b95dc64e8ef47b5f3a2b45b42b7a83b8d5c189f2628e784e852590ac32c41fc5`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-cdcd3e17-fdfd-4558-aa35-e09a8505863f",
 "kind": "deadline",
 "title": "Longer working day than declared: adapt Dimona hours within eight hours after the announced end time",
 "jurisdiction": "BE",
 "regulatoryIds": [
  "REG-f8914123-76ae-408a-ad42-755998d8c635"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-3279475c267de8638d7e6b0b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "moet de werkgever de gegevens aanpassen betreffende de arbeidstijd"
  },
  {
   "id": "e2",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-3279475c267de8638d7e6b0b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "uiterlijk binnen de periode van acht uur die op het in, de initi�le aangifte voorziene einduur volgt."
  },
  {
   "id": "e3",
   "sourceId": "dimona-royal-decree-2002",
   "sourceSha256": "7b950dff82590704bae073bbfae4770631a6301f09cb1d09d88a36f169acee32",
   "passageId": "p-3279475c267de8638d7e6b0b",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag."
  }
 ],
 "actor": {
  "text": "Employer whose worker (under an hour-based Dimona) works longer than announced at the start of the day.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Must adapt the working-time data in the Dimona.",
  "evidenceIds": [
   "e1"
  ]
 },
 "conditions": [],
 "exceptions": [],
 "timing": [
  {
   "text": "At the latest within eight hours after the end time in the initial declaration; if that end time is between 20:00 and 24:00, until 08:00 the next calendar day.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "quantities": [
  {
   "text": "8 hours; 20:00-24:00 window; 08:00 next day.",
   "evidenceIds": [
    "e2",
    "e3"
   ]
  }
 ],
 "limitations": [
  "Research package rq-6b5c606274ed5de6547b0a3a45d368a5; reading of the archived Justel consolidated text of the royal decree of 5 November 2002 introducing an immediate declaration of employment (Dimona), text updated to 31 March 2022 (royal decree).",
  "Amendments after 31 March 2022, current applicability and effective period are unverified; RSZ/ONSS Dimona instructions and the current technical contract were not checked. The archived HTML renders legacy-encoded characters as U+FFFD; quotes keep them.",
  "Same scope limits as art. 9ter (hour-based declarations).",
  "No executable rule; empty collections do not imply absence. Never report a Dimona as accepted without the institution's positive confirmation."
 ]
}
```

### dimona-royal-decree-2002 p-23ee406f7dfdf156c4475a1a (context)

```text
Art. 9quater. <ingevoegd b ij W 2005-07-20/41, art. 101 ; Inwerkingtreding : 01-07-2005> De Koning bepaalt, bij een besluit vastgesteld na overleg in de Ministerraad, binnen welke termijn een DIMONA kan worden geannuleerd.
```

### dimona-royal-decree-2002 p-3279475c267de8638d7e6b0b (cited)

```text
Art. 9quinquies.<ingevoegd bij KB 2006-07-01/62, art. 1; Inwerkingtreding : 01-07-2006> Wanneer een [2 werknemer]2 wordt tewerkgesteld voor een langere dagelijkse periode dan deze aangekondigd in de onmiddellijke aangifte van tewerkstelling die in het begin van de dag wordt gedaan, moet de werkgever de gegevens aanpassen betreffende de arbeidstijd, zoals deze worden beoogd bij [2 artikel 5bis, � 2, 2�, en � 3, eerste lid, 1�, artikel 6, 6�, 2� en artikel 7/1, tweede lid]2, uiterlijk binnen de periode van acht uur die op het in, de initi�le aangifte voorziene einduur volgt. Wanneer het initieel aangekondigde einduur tussen 20 en 24 uur valt, heeft de werkgever de tijd tot acht uur van de volgende kalenderdag.
----------
(1)<W 2013-11-11/01, art. 4, 012; Inwerkingtreding : 01-10-2013; zie ook 2013-11-11/01, art. 7>
(2)<W 2016-12-01/13, art. 2,4�, 016; Inwerkingtreding : 16-12-2016>
```

### dimona-royal-decree-2002 p-36cadf589131f2f9fab1d2ae (context)

```text
Art. 9sexies. <ingevoegd bij KB 2006-07-01/62, art. 2; Inwerkingtreding : 01-07-2006> Een DIMONA-aangifte kan tot het einde van de kalenderdag waarop deze betrekking heeft worden geannuleerd.
Als de DIMONA-aangifte sloeg op een periode die twee kalenderdagen of meer bestrijkt, dient deze te worden geannuleerd uiterlijk op het einde van de eerste kalenderdag van de prestatie dat was voorzien.
```

