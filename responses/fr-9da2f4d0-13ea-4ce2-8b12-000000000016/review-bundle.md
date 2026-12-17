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
  "seconds": 9.4,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.8,
  "detail": "run by the remote factory executor at 53ed176683bd4a9ac3e83834e13741994228c9b4"
 }
]
```

## lk-12e9d80a-49c7-4539-a84b-0984bdae25ad

- inputSha256: `79c054d81983c8020d8a81d41d8d80571381b23ffd4c681f7d49de9dbd74336d`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-091a7cf9713ecef934f81249 (context), flemish-single-desk-premiums-decree-2022-02-04/p-250dde50cbb83633d5dc0fbe (cited), flemish-single-desk-premiums-decree-2022-02-04/p-14f01f8992b32758c8f7c356 (context), flemish-single-desk-premiums-decree-2022-02-04/p-5dee4fb58c51edc71683b352 (context), flemish-single-desk-premiums-decree-2022-02-04/p-e8e046a2d64c8cee7989f67d (cited), flemish-single-desk-premiums-decree-2022-02-04/p-fc021088388a47010cf84a45 (context), flemish-single-desk-premiums-decree-2022-02-04/p-c4f54c41d235926833206d26 (context), flemish-single-desk-premiums-decree-2022-02-04/p-1697e59ffd9b2af88223e8f9 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e0426e206c5b8e46200ec9d7 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-afc31f34b97574e3069d82d3 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-12e9d80a-49c7-4539-a84b-0984bdae25ad","kind":"amendment","title":"Flemish single-desk premiums decree of 4 February 2022, arts. 46, 47 and 50: the decree enters into force on 1 July 2022 (arts. 11 and 21 on a date set by the energy minister, arts. 37-42 and 49 on a date set by the housing minister, fixed at 1 July 2022); premiums requested from the distribution system operators and renovation allowances requested before 1 July 2022 stay under the old rules, and investments that received the old premium do not qualify again under the new rules","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-250dde50cbb83633d5dc0fbe","quote":"Inwerkingtreding : 1 juli 2022"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt."},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e8e046a2d64c8cee7989f67d","quote":"(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd v��r 1 juli 2022."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-1697e59ffd9b2af88223e8f9","quote":"komen niet in aanmerking voor een premie volgens artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010 zoals gewijzigd bij hoofdstuk 2 van dit besluit"},{"id":"e7","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-e0426e206c5b8e46200ec9d7","quote":"blijven van toepassing op de aanvragen tot tegemoetkoming die conform de vermelde bepalingen zijn aangevraagd v��r 1 juli 2022."}],"actor":{"text":"The Flemish premium authorities and applicants.","evidenceIds":["e2"]},"action":{"text":"Apply the new single-desk rules from 1 July 2022 and the old rules to requests filed before that date.","evidenceIds":["e1","e2","e5","e7"]},"exceptions":[{"text":"Arts. 11 and 21 enter into force on a date set by the energy minister (not found in the passages read); arts. 37-42 and 49 on 1 July 2022 by ministerial decree of 28 June 2022.","evidenceIds":["e3","e4"]},{"text":"Investments that received the old distribution-operator premium do not qualify again under the amended rules.","evidenceIds":["e6"]}],"timing":[{"text":"1 July 2022.","evidenceIds":["e1","e2"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","Most articles of this decree replace or insert articles of the Energy Decision of 19 November 2010 or the Decision Flemish Housing Code 2021 as they read in 2022; the current consolidated versions of those decisions were not read, so the amounts, dates and conditions may since have been changed, closed or replaced (for example by the later 'Mijn VerbouwPremie' rules). Treat this as the 2022 wording, not as the rule in force today.","The entry-into-force date of arts. 11 and 21 (heat-pump premiums) was not found in the archived passages.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-34697d72-1185-4770-b41e-efe8c92e208a

- inputSha256: `adc32ddbb09ffc313fcf6929dc06018bcdba27fad84d3e67b2b601c28ff72279`
- dependencyDigests: `{}`
- passages: adaptation-premium-ministerial-decree-2019/p-4855936c24e7a91a93bcc71c (context), adaptation-premium-ministerial-decree-2019/p-d254c4433ceb01432c4aa148 (cited), adaptation-premium-ministerial-decree-2019/p-c2291de8d7b8b7e663483410 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-34697d72-1185-4770-b41e-efe8c92e208a","kind":"financial","title":"Flemish adaptation premium ministerial decree (2019), art. 6: where the application concerns an existing or new care dwelling (zorgwoning) under art. 4.2.4 of the Flemish Spatial Planning Code, the premium for the care dwelling is calculated on the cost of the works 'mentioned in article 6 of this decree' (a self-reference in the archived text; presumably the eligible works of art. 5) whether they concern the main housing unit, the subordinate housing unit or both","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"adaptation-premium-ministerial-decree-2019","passageId":"p-d254c4433ceb01432c4aa148","versionId":"1367041","versionStart":"2019-06-01","quote":"Als de aanvraag betrekking heeft op een bestaande of een nieuwe zorgwoning met toepassing van artikel 4.2.4 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009"},{"id":"e2","sourceId":"adaptation-premium-ministerial-decree-2019","passageId":"p-d254c4433ceb01432c4aa148","versionId":"1367041","versionStart":"2019-06-01","quote":"wordt de tegemoetkoming voor de zorgwoning berekend op de kostprijs van de werkzaamheden, vermeld in artikel 6 van dit besluit, ongeacht of de werkzaamheden betrekking hebben op de hoofdwooneenheid of op de ondergeschikte wooneenheid, of op beide samen."}],"actor":{"text":"Applicant for the Flemish adaptation premium for a care dwelling (main unit with a subordinate unit for an older person), for example the client of a renovation contractor.","evidenceIds":["e1"]},"action":{"text":"The premium for the care dwelling is calculated on the cost of the works 'mentioned in article 6 of this decree' (presumably the eligible works listed in art. 5; see limitations), irrespective of which housing unit the works concern.","evidenceIds":["e2"]},"conditions":[{"text":"The application concerns an existing or new care dwelling within the meaning of art. 4.2.4 of the Flemish Spatial Planning Code of 15 May 2009.","evidenceIds":["e1"]}],"limitations":["Source: Flemish ministerial decree of 26 February 2019 on the conditions of the adaptation premium (aanpassingspremie), Codex Vlaanderen open-data JSON archived with SHA-256 d12c0821…; the passage's own article version is used.","In-force status on 9 December 2026 not verified: the Flemish adaptation premium is understood to have been integrated into Mijn VerbouwPremie under other rules (date and transitional rules not checked here); this decree may now govern only older applications or have been amended or repealed after the archived version.","Extraction/drafting anomaly: the text refers to the works 'mentioned in article 6 of this decree', i.e. to itself; the list of eligible works is in art. 5 (context passage p-fa01aa29f3df68c358ce4c47, version from 25 July 2022: bathroom, toilet, stairlift, grab rails, automated doors, ramps, widening doors, levelling floors, safe stairs, a separate unit for the 65-plus person). The reference was not resolved against the Belgian Official Gazette text.","Premium amounts, ceilings and income conditions are in the Besluit Vlaamse Codex Wonen van 2021 (arts. 5.196 to 5.207), which was not read for this claim.","Research proposition rejected by Opus: not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-43791a7e-ebb6-4a13-b924-3289d6b54ebd

- inputSha256: `ee8a2d903c0d154b9654e6ce475ca04d9e89800843f850787db1cb7a9e6fb210`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-annex-1-2023/p-4101a110fb2b95b090fe8e65 (context), brussels-renovation-premiums-annex-1-2023/p-1b8ce05b46f172056457545b (cited), brussels-renovation-premiums-annex-1-2023/p-5fb4b122a1f2746f444497e1 (cited), brussels-renovation-premiums-annex-1-2023/p-d45ed5205f6209f3f536e0f6 (cited), brussels-renovation-premiums-annex-1-2023/p-60508cde33a6aabe8cd50e31 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-43791a7e-ebb6-4a13-b924-3289d6b54ebd","kind":"obligation","title":"Brussels noise measurement decree of 1 December 2022 arts. 13-14: for indoor measurements the microphone is at least 1 m from any wall, where possible 1.5 m from glazing and 1.2-1.5 m above the floor, with all doors and windows closed and intervals discarded if occupants influenced the levels; outdoors the microphone has a windscreen, is where possible 1.2-1.5 m above ground or the floor concerned (1.5-25 m for traffic noise) and is placed in one of four configurations, with the matching correction factor applied","jurisdiction":"BE-BRU","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-1b8ce05b46f172056457545b","quote":"Art. 13. Lorsque des mesures de bruit sont effectuées à l’intérieur, le Art. 13. Wanneer geluidsmetingen binnen worden verricht, wordt\nmicrophone est placé à au moins 1 mètre de toute paroi, dans la mesure de microfoon geplaatst op ten minste 1 meter van elke wand, voor\ndu possible à 1,50 mètre de toute surface vitrée et dans la mesure du zover mogelijk op 1,50 meter van elk glasoppervlak en voor zover\npossible à une hauteur au-dessus du plancher comprise entre 1,20 mogelijk op een hoogte tussen 1,20 en 1,50 meter boven de vloer.\nmètre et 1,50 mètre.\nDurant les intervalles analysés, toutes les portes et fenêtres du local Tijdens de geanalyseerde intervallen moeten alle deuren en ramen\ndans lequel les mesures sont effectuées doivent être fermées. van de ruimte waarin de metingen worden uitgevoerd, gesloten zijn.\nLes intervalles analysés ne sont pris en compte que si la présence De geanalyseerde intervallen worden alleen in aanmerking genomen\néventuelle d’occupants n’a eu aucune incidence sur les niveaux als de eventuele aanwezigheid van gebruikers niet van invloed is\nmesurés. geweest op de gemeten niveaus."},{"id":"e2","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-5fb4b122a1f2746f444497e1","quote":"Art. 14. § 1. Lorsque des mesures de bruit sont effectuées à Art. 14. § 1. Wanneer geluidsmetingen buiten worden verricht,\nl’extérieur, le microphone est : wordt de microfoon:\n- muni d’un écran anti-vent ; - van een windbol voorzien;\n- placé dans la mesure du possible à une hauteur comprise entre 1,20 - voor zover mogelijk op een hoogte tussen 1,20 meter en 1,50 meter\nmètre et 1,50 mètre du niveau du sol ou de l’étage considéré ; boven het niveau van de grond of van de bestudeerde verdieping\ngeplaatst;\n- positionné dans une des quatre configurations ci-dessous : - in een van de volgende vier configuraties opgesteld:\nb soit à plus de 5 mètres de toute surface verticale acoustique- b hetzij op meer dan 5 meter van elk geluidsreflecterend verticaal\nment réfléchissante ; oppervlak;\nb soit entre 50 centimètres et 2 mètres d’une surface acoustique- b hetzij tussen 50 centimeter en 2 meter van een geluidsreflecte-\nment réfléchissante ; rend oppervlak;\nb soit dans le plan d’une fenêtre ou d’une porte largement b hetzij in het vlak van een wijdopen raam of deur voor zover de\nouverte pour autant que la distance entre le microphone et les afstand tussen de microfoon en de boorden van de opening ten\nbords de l’ouverture soit au moins de 30 centimètres ; minste 30 centimeter bedraagt;\nb soit sur un vitrage côté extérieur (voir Figure 1 ci-après), b hetzij op een ruit aan de buitenzijde (zie Figuur 1 hieronder),\nc’est-à-dire le microphone placé au milieu – mi-hauteur et d.w.z. in het midden (halve hoogte en halve breedte) van het\nmi-largeur – d’un châssis de fenêtre / porte vitrée. kozijn van een venster/glazen deur.\nEn fonction de la configuration choisie, les niveaux mesurés devront Afhankelijk van de gekozen configuratie moet op de gemeten\nêtre corrigés par le facteur de correction adéquat suivant le tableau niveaus de juiste correctiefactor worden toegepast zoals aangegeven in\nci-dessous : de tabel hieronder:"},{"id":"e3","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-d45ed5205f6209f3f536e0f6","quote":"§ 2. Par dérogation au paragraphe 1er, premier alinéa, second tiret, § 2. In afwijking van paragraaf 1, eerste lid, tweede streepje, in het\ndans le cas de mesures du bruit généré par le trafic (aérien, routier, geval van metingen van de geluidshinder voortgebracht door het\nferroviaire, fluvial), le microphone est placé à une hauteur comprise verkeer (door de lucht, over de weg, over het spoor of over de\nentre 1,5 mètre et 25 mètres par rapport au sol. binnenwateren), wordt de microfoon op een hoogte tussen 1,5 meter en\n25 meter boven de grond geplaatst."}],"actor":{"text":"Person carrying out noise measurements under the decree in the Brussels-Capital Region.","evidenceIds":["e1","e2"]},"action":{"text":"Place the microphone and set up the room or outdoor position as prescribed, and correct outdoor levels for the chosen configuration.","evidenceIds":["e1","e2"]},"conditions":[{"text":"Indoors: microphone at least 1 m from any wall, as far as possible 1.50 m from any glazed surface and 1.20-1.50 m above the floor; all doors and windows of the room closed during the analysed intervals; intervals count only if occupants had no influence on the levels.","evidenceIds":["e1"]},{"text":"Outdoors: windscreen; as far as possible 1.20-1.50 m above ground or the floor concerned; microphone more than 5 m from reflecting vertical surfaces, 0.5-2 m from a reflecting surface, in the plane of a wide-open window or door (at least 30 cm from the edges), or on the outside of a glazed frame; correction factor per the table.","evidenceIds":["e2"]}],"exceptions":[{"text":"For traffic noise (air, road, rail, inland waterway) the outdoor microphone height is 1.5-25 m above ground instead.","evidenceIds":["e3"]}],"limitations":["The archived source (SHA-256 d4957402…) is the whole Moniteur belge of 20 January 2023, edition 2, registered under the ID of the renovation-premium annex; the quoted act is one of several published in it. Extraction is Poppler layout text in which the French and Dutch columns are interleaved on the same lines, so quotations mix both languages; read the authentic publication.","Brussels Government decree of 1 December 2022 fixing the control method and conditions for noise measurements (replacing the decree of 21 November 2002, art. 24). Art. 25 leaves the entry-into-force date to the Government by notice in the Moniteur belge; that date, and any later amendment up to 9 December 2026, were not verified.","The decree regulates how supervising agents (Brussels Environment inspectors under the Code of 25 March 1999) measure noise; it sets no noise limits. Whether a given construction-site noise source (machines, installations, works hours) is subject to Brussels noise limits depends on other instruments not read here. A contractor can use the method to judge or contest a measurement report, but this is an inference.","The correction factors of the art. 14 table were not extracted legibly and are not stated here.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377

- inputSha256: `f83287f7d7d1635edfc1f02c1b219e8d61829d26a7cc4dfd6507bc0d49f8a9e0`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-annex-1-2023/p-9f87aa05fc60a636613fd68a (context), brussels-renovation-premiums-annex-1-2023/p-3cd404cd51a388ab664f68f3 (cited), brussels-renovation-premiums-annex-1-2023/p-95aafeb92b4adb316ff419d1 (cited), brussels-renovation-premiums-annex-1-2023/p-091f182822489117b80173a9 (cited), brussels-renovation-premiums-annex-1-2023/p-92ce50f756b8c822003f0ec9 (context), brussels-renovation-premiums-annex-1-2023/p-2944618f2cbed0b5d5c93f12 (context), brussels-renovation-premiums-annex-1-2023/p-e38ffd759fd72fd9e7ce8872 (cited), brussels-renovation-premiums-annex-1-2023/p-5f6021e49340f3b85d0319a1 (cited), brussels-renovation-premiums-annex-1-2023/p-554c2dc93da9994b53d45af5 (context), brussels-renovation-premiums-annex-1-2023/p-3d1f37aafac1dfbbbb3abc14 (cited), brussels-renovation-premiums-annex-1-2023/p-599b795587c4a2d63f1400a4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377","kind":"threshold","title":"Brussels noise measurement decree of 1 December 2022 arts. 5 and 7: where a tonal component is suspected, the tonal emergence Et (the smallest difference between the L90 level of an emerging third-octave band and those of its two adjacent bands) is derived from the L90 third-octave spectrum obtained from at least 400 spectra Leq,T (100 ms to 1 s), taking the largest emergence when several tones occur; the specific noise level Lsp = 10 log(10^(Ltot/10) - 10^(Lr/10)) + Kt adds a tonal penalty Kt of 0 dB(A) for Et up to 3 dB rising to 2, 3, 4, 5 and 6 dB(A) above 3, 6, 9, 12 and 15 dB","jurisdiction":"BE-BRU","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-3cd404cd51a388ab664f68f3","quote":"§ 3. Le spectre fréquentiel L90 est déterminé par analyse statistique § 3. Het frequentiegebied L90 wordt bepaald door statistische analyse\nd’au moins 400 spectres Leq,T, avec 100 ms ≤ T ≤ 1 s. van ten minste 400 Leq,T-spectra, waarbij 100 ms ≤ T ≤ 1s."},{"id":"e2","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-091f182822489117b80173a9","quote":"§ 5. En présence de plusieurs tonalités simultanées, l’émergence § 5. In aanwezigheid van meerdere gelijktijdige tonen is de tonale\ntonale Et qui doit être prise en considération est égale à la plus grande overschrijding Et die in aanmerking moet worden genomen, gelijk aan\ndes émergences tonales relevées sur le spectre fréquentiel L90 relevé en de grootste tonale overschrijding, waargenomen in het niet-gewogen\nbandes de tiers d’octave non pondéré. frequentiespectrum L90 in tertsoctaafbanden."},{"id":"e3","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-e38ffd759fd72fd9e7ce8872","quote":"Art. 7. Détermination du niveau de bruit spécifique Lsp Art. 7. Bepaling van het specifiek geluidsniveau Lsp\nLsp est calculé suivant la formule et ce pour autant que le Ltot soit Lsp wordt volgens de onderstaande formule berekend voor zover Ltot\nstrictement supérieur à Lr (Ltot > Lr) : strikt genomen groter is dan (Ltot > Lr):\nLsp = 10 x Log (10Ltot / 10 - 10Lr / 10) + Kt. Lsp = 10 x Log (10Ltot / 10 - 10Lr / 10) + Kt.\nLes niveaux Ltot et Lr sont déterminés conformément à l’article 3. De niveaus Ltot en Lr worden bepaald overeenkomstig artikel 3.\nLa correction pour émergence tonale Kt est définie dans le tableau De correctiefactor voor tonale overschrijding Kt wordt in de onder-\nci-après en fonction de la valeur de l’émergence tonale Et. staande tabel gedefinieerd in functie van de waarde van de tonale\noverschrijding Et.\nEt in dB Kt in dB(A) Et en dB Kt en dB(A)\nEt ≤ 3 0 Et ≤ 3 0\n3 < Et ≤ 6 2 3 < Et ≤ 6 2\n6 < Et ≤ 9 3 6 < Et ≤ 9 3\n9 < Et ≤ 12 4 9 < Et ≤ 12 4\n12 < Et ≤ 15 5 12 < Et ≤ 15 5\n15 < Et 6 15 < Et 6"},{"id":"e4","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-3d1f37aafac1dfbbbb3abc14","quote":"§ 1. L’émergence tonale est déterminée lorsque la personne chargée § 1. De tonale overschrijding wordt bepaald wanneer de persoon die\ndes mesures de bruit suspecte la présence d’un son pur ou d’un bruit à belast is voor de geluidsmetingen in het specifiek geluid de aanwezig-\ncaractère tonal dans le bruit spécifique. L’émergence tonale est calculée heid vermoedt van een zuivere toon of van een geluid met tonaal\nsur base du spectre fréquentiel en bandes de tiers d’octave non pondéré karakter. De tonale overschrijding wordt berekend op basis van het\ndu bruit, dans une gamme de fréquences allant de la bande de tiers tertsoctaafband niet-gewogen frequentiespectrum van het geluid, in\nd’octave centrée sur 100 Hz à celle centrée sur 12 500 Hz, déterminé à een frequentiegebied van de tertsoctaafband gecentreerd op 100 Hz tot\npartir des niveaux fractiles L90. het gebied gecentreerd op 12 500 Hz, bepaald aan de hand van de\nfractiele L90-niveaus."},{"id":"e5","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-95aafeb92b4adb316ff419d1","quote":"§ 4. L’émergence tonale Et est définie comme étant la plus petite des § 4. De tonale overschrijding Et wordt gedefinieerd als het kleinste\ndifférences arithmétiques entre le niveau L90 d’une bande émergente de rekenkundige verschil tussen het niveau L90 van een overschrijdende\ntiers d’octave non pondéré et le niveau L90 des deux bandes de band van tertsoctaaf niet-gewogen en het niveau L90 van de twee\nfréquences adjacentes. aangrenzende frequentiebanden."},{"id":"e6","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-5f6021e49340f3b85d0319a1","quote":"Les articles 2 à 7 ne sont pas d’application pour les transformateurs De artikelen 2 tot en met 7 zijn niet van toepassing op statische\nstatiques. transformatoren."}],"actor":{"text":"Person carrying out noise measurements under the decree in the Brussels-Capital Region.","evidenceIds":["e1","e3"]},"action":{"text":"Determine the tonal emergence and add the tonal correction Kt when computing the specific noise level Lsp of the source studied.","evidenceIds":["e1","e2","e3","e4","e5"]},"conditions":[{"text":"The tonal emergence is determined when the person in charge of the measurements suspects a pure tone or a noise with tonal character in the specific noise; it is calculated on the unweighted third-octave spectrum, from the band centred on 100 Hz to the band centred on 12,500 Hz, determined from the L90 percentile levels.","evidenceIds":["e4"]},{"text":"Et is the smallest of the arithmetic differences between the L90 level of an emerging unweighted third-octave band and the L90 levels of the two adjacent bands.","evidenceIds":["e5"]},{"text":"Lsp is calculated only where Ltot is strictly greater than the residual noise level Lr.","evidenceIds":["e3"]},{"text":"With several simultaneous tones, the largest tonal emergence on the L90 spectrum is taken.","evidenceIds":["e2"]}],"exceptions":[{"text":"Arts. 2 to 7 do not apply to static transformers.","evidenceIds":["e6"]}],"quantities":[{"text":"L90 spectrum from at least 400 Leq,T spectra with 100 ms ≤ T ≤ 1 s.","evidenceIds":["e1"]},{"text":"Kt: Et ≤ 3 dB → 0; 3-6 → 2; 6-9 → 3; 9-12 → 4; 12-15 → 5; above 15 → 6 dB(A).","evidenceIds":["e3"]}],"limitations":["The archived source (SHA-256 d4957402…) is the whole Moniteur belge of 20 January 2023, edition 2, registered under the ID of the renovation-premium annex; the quoted act is one of several published in it. Extraction is Poppler layout text in which the French and Dutch columns are interleaved on the same lines, so quotations mix both languages; read the authentic publication.","Brussels Government decree of 1 December 2022 fixing the control method and conditions for noise measurements (replacing the decree of 21 November 2002, art. 24). Art. 25 leaves the entry-into-force date to the Government by notice in the Moniteur belge; that date, and any later amendment up to 9 December 2026, were not verified.","The decree regulates how supervising agents (Brussels Environment inspectors under the Code of 25 March 1999) measure noise; it sets no noise limits. Whether a given construction-site noise source (machines, installations, works hours) is subject to Brussels noise limits depends on other instruments not read here. A contractor can use the method to judge or contest a measurement report, but this is an inference.","Tonal noise from equipment such as compressors, pumps or reversing alarms would increase the assessed level; this example is an inference, not stated in the decree.","Not quoted: art. 5 § 2 (the analysis may start at the 80 Hz band in one case) and art. 5 § 4, second paragraph (two neighbouring emerging bands that differ by less than 1 dB are summed). Art. 3 (how Ltot and Lr are determined) is a calculation step used by the art. 7 formula.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6

- inputSha256: `620f2dde1f56ccf0c8c5b1199e8e37bec638308649de29539df539c0203b92d4`
- dependencyDigests: `{}`
- passages: flemish-single-desk-premiums-decree-2022-02-04/p-ac52bfad5e28fefa8e518381 (context), flemish-single-desk-premiums-decree-2022-02-04/p-9d167620e95f83a986da6e62 (cited), flemish-single-desk-premiums-decree-2022-02-04/p-e7955457a2ab84643a42f642 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6","kind":"deadline","title":"Flemish single-desk premiums decree of 4 February 2022, art. 4: the single desk acknowledges receipt within one month, sends the calculation overview or refusal within six months of the request date, the applicant may appeal within one month (also against silence after six months) and the appeal decision follows within three months; the allowance is paid within ten months of the request date and the applicant keeps the payment proofs available for two years after payment","jurisdiction":"BE-VLG","regulatoryIds":["REG-4a1509f9-2516-49f2-b35a-2d54b5d1a01b"],"evidence":[{"id":"e1","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding"},{"id":"e2","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie"},{"id":"e3","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt"},{"id":"e4","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten"},{"id":"e5","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum."},{"id":"e6","sourceId":"flemish-single-desk-premiums-decree-2022-02-04","passageId":"p-9d167620e95f83a986da6e62","quote":"De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket."}],"actor":{"text":"The single desk and the applicant.","evidenceIds":["e1","e6"]},"action":{"text":"Meet the procedural deadlines for acknowledgement, overview, appeal, payment and keeping payment proofs.","evidenceIds":["e1","e2","e3","e5","e6"]},"timing":[{"text":"Acknowledgement within one month; overview or refusal within six months of the request date; appeal within one month, decision within three months; appeal against silence within one month after the six months.","evidenceIds":["e1","e2","e3","e4"]},{"text":"Payment within ten months of the request date; payment proofs kept for two years after payment.","evidenceIds":["e5","e6"]}],"limitations":["Source: Flemish Government decree of 4 February 2022 establishing a single desk for certain housing and energy premiums and amending the Energy Decision of 19 November 2010 and the Decision Flemish Housing Code 2021 (Belgian Official Journal 6 May 2022, no. 2022020665), archived consolidated text updated to 20 June 2025 (SHA-256 45e5fcbe…). The extraction replaces symbols such as § and ° with U+FFFD.","The six- and ten-month terms are as amended by BVR 2025-05-23/10 (in force 1 July 2025); the earlier terms were not read.","The premium is requested by the investor or resident, not by the contractor; a construction company's role is to issue compliant invoices and certificates. Flie should not compute or claim premium eligibility for a client.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-a6449655-17d4-4c76-9724-d23dda17df94

- inputSha256: `969f05ea1866decd9d80beb9dd651cabc6be08ce02173b4a5d802e9fb8dffe0d`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-008d2d314f2a415b4a60c865 (context), brussels-air-climate-energy-code-2013/p-18c42f0ca0528422d5005130 (cited), brussels-air-climate-energy-code-2013/p-5a5648e6224b6649a9b92e94 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-a6449655-17d4-4c76-9724-d23dda17df94","kind":"obligation","title":"COBRACE art. 2.5.7: every large enterprise (at least 250 persons employed, or turnover above 50 million euro and annual balance sheet above 43 million euro) must undergo an energy audit by approved auditors by 31 December 2016 at the latest and then at least every four years after the last audit; exempt are enterprises with a certified energy or environmental management system providing for a qualifying audit, and enterprises whose audit made for an environmental permit application is valid when the exemption is invoked","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"moet tegen uiterlijk 31 december 2016 het voorwerp uitmaken van een energieaudit en daarna min- stens om de vier jaar na de laatste energieaudit."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"ofwel stelt ze ten minste 250 personen te werk ;"},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"ofwel heeft ze een omzet van meer dan 50 miljoen euro en een jaarlijks balanstotaal van meer dan 43 miljoen euro ;"},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"worden op een onafhankelijke en kosteneffici�nte manier uitgevoerd door erkende auditeurs"},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"elke onderneming die een door een onafhankelijke organisatie gecertificeerd energie- of milieubeheersysteem implementeert"},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"die een audit heeft uitgevoerd in het kader van een aanvraag van milieuvergunning en op voorwaarde dat de audit geldig is op het ogenblik waarop de grote onderneming deze vrijstelling doet gelden]2.]1"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-18c42f0ca0528422d5005130","quote":"voor zover dat systeem in een energieaudit voorziet die aan de op bijlage 2.3 gebaseerde minimumcriteria voldoet;"}],"actor":{"text":"A large enterprise in the Brussels-Capital Region.","evidenceIds":["e2","e3"]},"action":{"text":"Undergo an energy audit by approved auditors.","evidenceIds":["e1","e4"]},"exceptions":[{"text":"Certified energy or environmental management system with a qualifying audit; valid audit made for an environmental permit application.","evidenceIds":["e5","e7","e6"]}],"timing":[{"text":"By 31 December 2016, then at least every four years after the last audit.","evidenceIds":["e1"]}],"quantities":[{"text":"Large enterprise: at least 250 persons, or turnover above 50 million euro and balance sheet above 43 million euro.","evidenceIds":["e2","e3"]}],"limitations":["Archived Justel consolidation of the Brussels Ordinance of 2 May 2013 holding the Brussels Code of Air, Climate and Energy Management (COBRACE / BWLKE), Dutch text updated to 28 March 2025 (SHA-256 3ecf26ae…), art. 2.5.7 §§ 1-2. Later amendments and whether the quoted wording is in force on 9 December 2026 were not verified; the French text, equally authentic, was not compared.","Extraction anomaly: the archived copy replaces accented letters, ° and § by the replacement character U+FFFD (shown as �); the quotations keep it exactly. Justel amendment markers such as '[3 … ]3' are part of the quoted text.","The extracted text splits 'min- stens' with a hyphen and space; quoted as extracted.","Few Flie target companies are large enterprises; noted for completeness. The EU energy efficiency directive recast changes audit triggers; Brussels transposition was not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae

- inputSha256: `1bef6519cfb29e3e8abd97ff1986efde1b1cee9bc90445897e36a6278ea34d59`
- dependencyDigests: `{}`
- passages: brussels-air-climate-energy-code-2013/p-4f2064ac05f420f5837e3ff6 (context), brussels-air-climate-energy-code-2013/p-c4e081732cb1019a5445fade (cited), brussels-air-climate-energy-code-2013/p-5369be22c8aada4a914f7689 (cited), brussels-air-climate-energy-code-2013/p-c0d15aa179e2104c5b1ce900 (context), brussels-air-climate-energy-code-2013/p-5312be34b6f182cdafe1106a (context), brussels-air-climate-energy-code-2013/p-9548939a016bd318fac66902 (cited), brussels-air-climate-energy-code-2013/p-9c63b938fd01460c91772054 (context), brussels-air-climate-energy-code-2013/p-e429e9799c94a226938d932b (context), brussels-air-climate-energy-code-2013/p-97c4c86e8bb8712b1f6f278e (cited), brussels-air-climate-energy-code-2013/p-4f38ddc269d0f31c37a106d9 (cited), brussels-air-climate-energy-code-2013/p-0adc82dcd5a69454e34f92e1 (context), brussels-air-climate-energy-code-2013/p-8230b467ff4b6eb6a6b4466e (cited), brussels-air-climate-energy-code-2013/p-cc6b6b5e6ab53b9cbd7c32c8 (cited), brussels-air-climate-energy-code-2013/p-21e0361630066555ee7d9d86 (context), brussels-air-climate-energy-code-2013/p-4c6b368c2336eddcb6e1385f (context)

```json
{"schemaVersion":"1.1.0","id":"lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae","kind":"exception","title":"Brussels Code of Air, Climate and Energy (CoBrACE), art. 4.1.1 inserting art. 13ter into the environmental-permits ordinance of 5 June 1997 (excess parking spaces): a holder of an environmental permit running when CoBrACE arts. 2.3.53-2.3.54 entered into force that allows excess parking spaces may at any time renounce them, wholly or partly (removal, conversion into spaces reserved for local residents, or reassignment), definitively and irrevocably, notified under art. 7bis; until renouncing, the holder may seek extension keeping all spaces only if it pays the CoBrACE art. 2.3.55 charge, and the authority may then issue a new permit for existing excess spaces against that charge, whose duration the Government may limit","jurisdiction":"BE-BRU","regulatoryIds":["REG-21d350fa-36ce-433c-9ee8-9e67afa27362"],"evidence":[{"id":"e1","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"Art. 13ter. � 1. De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat kan, te allen tijde, volledig of gedeeltelijk afzien van het behoud van deze overtollige parkeerplaatsen.\nDeze verzaking neemt de vorm aan, hetzij van een volledige of gedeeltelijke afschaffing van die plaatsen, of van een omzetting van alle of een deel van die plaatsen in parkeerplaatsen die exclusief ter beschikking gesteld worden van de buurtbewoners, via verhuur, verkoop of enig ander mechanisme dat hun een exclusief gebruiksrecht verleent, of een combinatie van beide, of van hun herbestemming voor de andere doeleinden beschreven in artikel 2.3.52, � 3, punt 4�, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing."},{"id":"e2","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"De gevolgen van die verzaking zijn definitief en onherroepbaar.\nDe verzaking wordt betekend overeenkomstig artikel 7bis."},{"id":"e3","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"� 2. Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in � 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt."},{"id":"e4","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"� 3. Voor de installaties die gedekt zijn door een milieuvergunning bedoeld in � 1 kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing. In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan."},{"id":"e5","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-5369be22c8aada4a914f7689","quote":"� 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : \" Onverminderd artikel 13ter, � 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. \"."},{"id":"e6","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-9548939a016bd318fac66902","quote":"4� \" Overtollige parkeerplaats \" : een parkeerplaats zoals gedefinieerd in punt 3� die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van � 4 van artikel 2.3.54 overschrijdt;"},{"id":"e7","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-c4e081732cb1019a5445fade","quote":"� 4. De houders van vergunningen bedoeld in �� 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing inroepen.\nIn voorkomend geval zal de persoon die om de verlenging of de nieuwe milieuvergunning verzoekt, in zijn aanvraag, het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, � 3, punt 3�, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.\nIn zover ze op toegestane parkeerplaatsen in toepassing van de voorgaande leden betrekking heeft, is de duur van de nieuwe vergunning niet beperkt in toepassing van � 3 van onderhavig artikel. \"."},{"id":"e8","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-97c4c86e8bb8712b1f6f278e","quote":"Art. 2.3.55. � 1. Er bestaat een jaarlijkse belasting, \" milieubelasting \" genoemd, verschuldigd door de houders van de milieuvergunningen die, bij een aanvraag tot verlenging krachtens artikel 62 van de verordening van 5 juni 1997 betreffende de milieuvergunningen of van een nieuwe vergunning voor een bestaande installatie die voordien toegestaan was overeenkomstig artikel 13ter, � 2 of � 3 van dezelfde ordonnantie, ervoor gekozen hebben ��n of meer overtollige parkeerplaatsen te behouden, alsook door de personen die dergelijke plaatsen zonder vergunning of in strijd met de voorwaarden van hun milieuvergunning behouden of ingericht hebben."},{"id":"e9","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-4f38ddc269d0f31c37a106d9","quote":"Het basisbedrag van de milieubelasting is vastgesteld op :\na) 450 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 1� ;\nb) 350 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 2� ;\nc) 250 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 3�.\nDie basisbedragen worden jaarlijks, op 1 januari, aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december van het voorafgaande jaar.\nDe milieubelasting voor het eerste volledige jaar waarin ��n of meer overtollige parkeerplaatsen behouden worden, is gelijk aan het basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen."},{"id":"e10","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-cc6b6b5e6ab53b9cbd7c32c8","quote":"(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)"},{"id":"e11","sourceId":"brussels-air-climate-energy-code-2013","passageId":"p-8230b467ff4b6eb6a6b4466e","quote":"� 3. Artikelen 2.3.51 tot 2.3.62 en paragrafen 4 tot 9 van artikel 4.1.1 zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt."}],"actor":{"text":"Holder of a Brussels environmental permit, running on the date CoBrACE arts. 2.3.53 and 2.3.54 entered into force, that allows parking spaces which are excess within the meaning of CoBrACE (for example the owner or operator of an office building's car park).","evidenceIds":["e1","e6"]},"action":{"text":"May at any time renounce all or part of the excess spaces by removing them, converting them into spaces made exclusively available to local residents (rent, sale or other exclusive right), or reassigning them to the other uses of CoBrACE art. 2.3.52 § 3, 4°; the renunciation is notified under art. 7bis of the permits ordinance.","evidenceIds":["e1","e2"]},"conditions":[{"text":"An 'excess parking space' is a parking space that exceeds the number allowed under CoBrACE arts. 2.3.53 and 2.3.54, including art. 2.3.54 § 4 (art. 2.3.51, 4°).","evidenceIds":["e6"]},{"text":"As long as the holder has not renounced, an extension keeping all permitted or excess spaces may be requested only on payment of the charge of CoBrACE art. 2.3.55.","evidenceIds":["e3"]},{"text":"At expiry, on the operator's request, the authority may issue a new environmental permit covering existing excess spaces against payment of the art. 2.3.55 charge; for the excess spaces the Government may limit the duration of that permit.","evidenceIds":["e4"]},{"text":"Without prejudice to art. 13ter § 2, the authority partly refuses the extension for the part of the permit concerning excess parking spaces (amendment to art. 62 § 6 of the permits ordinance).","evidenceIds":["e5"]},{"text":"The art. 2.3.55 charge is an annual 'environmental tax' owed by permit holders who, on an extension under art. 62 or a new permit under art. 13ter § 2 or § 3, chose to keep one or more excess parking spaces, and by persons who keep or lay out such spaces without a permit or against its conditions.","evidenceIds":["e8"]},{"text":"On the extension or new-permit application the holder may invoke the derogation of CoBrACE art. 2.3.54 § 4 and then states in the application the number of spaces to be reassigned to the functions of art. 2.3.52 § 3, 3°; for spaces allowed in that way the duration of the new permit is not limited under § 3.","evidenceIds":["e7"]}],"timing":[{"text":"The renunciation is definitive and irrevocable.","evidenceIds":["e2"]},{"text":"Per the Justel note, CoBrACE arts. 2.3.51 to 2.3.61 entered into force on 5 February 2014 (Government decree of 16 January 2014, art. 13); under art. 4.3.1 § 3 they and art. 4.1.1 §§ 4 to 9 apply only to permit, certificate or extension applications whose filing certificate is dated after that entry into force.","evidenceIds":["e10","e11"]}],"quantities":[{"text":"Base amount of the charge per excess space: 450 euro (permit holders of art. 2.3.54 § 1, 1°, zone A), 350 euro (2°, zone B), 250 euro (3°, zone C), indexed each 1 January; the first full year's charge is the base amount times the number of excess spaces.","evidenceIds":["e9"]}],"limitations":["Archived Justel consolidation of the Brussels Code of Air, Climate and Energy Management (CoBrACE, ordinance of 2 May 2013; SHA-256 3ecf26ae…), Dutch text with non-ASCII characters replaced by U+FFFD in the extraction. The quoted text is an amending provision (art. 4.1.1 of the Code) that inserted art. 13ter and amended arts. 18, 26, 37, 48 and 62 of the environmental-permits ordinance of 5 June 1997; the mechanical passage label 'Art. 13ter' follows the inserted text. Whether the inserted wording still stands in the consolidated permits ordinance on 9 December 2026, and any later amendment, was not verified.","CoBrACE arts. 2.3.51 to 2.3.59 and 4.3.1 § 3 are in the same archived source and were read for the second opinion (definition, charge and entry-into-force quotes added). Not covered here: the zone rules of art. 2.3.53, the numbers of allowed spaces in art. 2.3.54 §§ 1-3, the scope exclusions of art. 2.3.52 § 3 (housing, public car parks, craft, industry, logistics, shops, public-interest facilities, hotels, taxis and car sharing), the yearly 10% increase of art. 2.3.56 and the doubled charge of art. 2.3.59. Art. 7bis of the permits ordinance is not archived and was not read. Art. 2.3.56 names as debtors the holders of permits of art. 2.3.54 § 1, 1° and 2°, and from 1 January 2022 those of 3°.","Relevance to a construction company is indirect (a client's or own office car park). The amounts are the base amounts in the archived consolidation; the indexed amounts for a given year were not checked.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7

- inputSha256: `f527381f7586a085a0e0701d6d7599ad7db329c2eb3fc08eecca83e4c0477189`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-annex-1-2023/p-5f6021e49340f3b85d0319a1 (context), brussels-renovation-premiums-annex-1-2023/p-599b795587c4a2d63f1400a4 (cited), brussels-renovation-premiums-annex-1-2023/p-4548109c36c51c3e53cc2d76 (cited), brussels-renovation-premiums-annex-1-2023/p-23eb08420d3c2015cd3e38fa (cited), brussels-renovation-premiums-annex-1-2023/p-4101a110fb2b95b090fe8e65 (context), brussels-renovation-premiums-annex-1-2023/p-d45ed5205f6209f3f536e0f6 (context), brussels-renovation-premiums-annex-1-2023/p-60508cde33a6aabe8cd50e31 (cited), brussels-renovation-premiums-annex-1-2023/p-3ccc136c15c4dd7c63decf45 (context), brussels-renovation-premiums-annex-1-2023/p-7da8192aa31604fe7af1cf94 (context), brussels-renovation-premiums-annex-1-2023/p-45aadfcf05974237cdf56ff7 (cited), brussels-renovation-premiums-annex-1-2023/p-a5ff236877c8af4ef25ac4e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7","kind":"obligation","title":"Brussels noise measurement decree of 1 December 2022 arts. 9-11: noise is measured with a sound level meter meeting class 1 of IEC 61672-1 and a class 1 acoustic calibrator (IEC 60942-1), both checked at least every two years by an approved body issuing written proof; for measurements of up to seven days the meter is calibrated at the start and end with the same calibrator and the measurements are invalid if the two values differ by more than 0.5 dB; for longer measurements it is calibrated at the start and checked at least weekly","jurisdiction":"BE-BRU","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-599b795587c4a2d63f1400a4","quote":"Art. 9. L’appareil de mesure doit être conforme aux spécifications de Art. 9. De meetapparatuur moet voldoen aan de specificaties van\nla classe 1 de la norme IEC 61672-1, le cas échéant dans sa version et sa klasse 1 van de norm IEC 61672-1, indien van toepassing in de meest\ndénomination les plus récentes. recente versie en benaming.\nLe calibreur acoustique doit être conforme aux spécifications de la De akoestische ijkbron moet voldoen aan de specificaties van klasse\nclasse 1 de la norme IEC 60942-1, le cas échéant dans sa version et sa 1 van de norm IEC 60942-1, desgevallend in zijn recentste versie en\ndénomination les plus récentes. onder zijn recentste benaming.\nL’appareil de mesure et le calibreur acoustique doivent être contrôlés Het meettoestel en de akoestische ijkbron moeten ten minste om de\npar rapport aux spécifications des normes précitées au moins tous les twee jaar worden gecontroleerd met betrekking tot de specificaties van\ndeux ans par un organisme agréé qui délivre une preuve écrite de de bovenvermelde normen. Deze controle dient te gebeuren door een\ncontrôle. erkend organisme dat een schriftelijk controlebewijs aflevert."},{"id":"e2","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-4548109c36c51c3e53cc2d76","quote":"Art. 10. Mesures d’une durée inférieure ou égale à sept jours Art. 10. Metingen die minder dan of gelijk aan zeven dagen duren\nL’appareil de mesure doit être calibré au début et à la fin de chaque Bij het begin en aan het einde van elke meting moet het meettoestel\nmesure avec le même calibreur acoustique. Si, en fin de mesure, la met dezelfde ijkbron worden geijkt. Als de ijkwaarde aan het einde van\nvaleur de calibration est différente de plus de 0,5 dB à celle du début de de meting met meer dan 0,5 dB verschilt van die bij het begin van de\nmesure, les mesures doivent être invalidées. meting, moeten de metingen ongeldig worden verklaard."},{"id":"e3","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-23eb08420d3c2015cd3e38fa","quote":"Art. 11. Mesures d’une durée supérieure à sept jours Art. 11. Metingen die langer dan zeven dagen duren\nL’appareil de mesure doit être calibré au début des mesures avec un Bij het begin van de metingen wordt het meettoestel met behulp van\ncalibreur acoustique. een akoestische ijkbron geijkt.\nLe bon fonctionnement de l’appareil de mesure est vérifié au moins De goede werking van het meettoestel wordt minstens éénmaal per\nune fois par semaine. Cette vérification peut être automatique. week gecontroleerd. Deze controle kan automatisch gebeuren."},{"id":"e4","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-60508cde33a6aabe8cd50e31","quote":"4° la date du dernier contrôle des appareils de mesure réalisé par un 4° de datum van de laatste controle van de meettoestellen door een\norganisme agréé comme décrit à l’article 9 ; erkend organisme zoals beschreven in artikel 9;"},{"id":"e5","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-45aadfcf05974237cdf56ff7","quote":"Art. 25. Le Gouvernement fixe la date d’entrée en vigueur du Art. 25. De Regering legt de datum van inwerkingtreding van dit\nprésent arrêté. besluit vast.\nUn avis mentionnant l’entrée en vigueur du présent arrêté est publié Een bericht met vermelding van de inwerkingtreding van dit besluit\nau Moniteur Belge. wordt gepubliceerd in het Belgisch Staatsblad."}],"actor":{"text":"Supervising agent or other person carrying out noise measurements under the decree in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Use a class 1 sound level meter and class 1 acoustic calibrator, have them checked at least every two years by an approved body, calibrate before (and for short measurements after) each measurement, and state the date of the last check in the measurement report.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Measurements lasting seven days or less: calibration at the start and at the end with the same calibrator.","evidenceIds":["e2"]},{"text":"Measurements lasting more than seven days: calibration at the start and a check of correct operation at least once a week, which may be automatic.","evidenceIds":["e3"]}],"exceptions":[{"text":"If the end calibration differs by more than 0.5 dB from the start value, the measurements must be invalidated.","evidenceIds":["e2"]}],"timing":[{"text":"The decree enters into force on a date fixed by the Government and announced in the Moniteur belge.","evidenceIds":["e5"]}],"quantities":[{"text":"Class 1 of IEC 61672-1 (meter) and of IEC 60942-1 (calibrator), latest version; periodic check at least every two years; tolerance 0.5 dB between start and end calibration.","evidenceIds":["e1","e2"]}],"limitations":["The archived source (SHA-256 d4957402…) is the whole Moniteur belge of 20 January 2023, edition 2, registered under the ID of the renovation-premium annex; the quoted act is one of several published in it. Extraction is Poppler layout text in which the French and Dutch columns are interleaved on the same lines, so quotations mix both languages; read the authentic publication.","Brussels Government decree of 1 December 2022 fixing the control method and conditions for noise measurements (replacing the decree of 21 November 2002, art. 24). Art. 25 leaves the entry-into-force date to the Government by notice in the Moniteur belge; that date, and any later amendment up to 9 December 2026, were not verified.","The decree regulates how supervising agents (Brussels Environment inspectors under the Code of 25 March 1999) measure noise; it sets no noise limits. Whether a given construction-site noise source (machines, installations, works hours) is subject to Brussels noise limits depends on other instruments not read here. A contractor can use the method to judge or contest a measurement report, but this is an inference.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

### flemish-single-desk-premiums-decree-2022-02-04 p-091a7cf9713ecef934f81249 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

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
Dossiernummer : 2022020458
Naar boven
Naar boven
```

### flemish-single-desk-premiums-decree-2022-02-04 p-250dde50cbb83633d5dc0fbe (cited by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Titel
2022020665
4 FEBRUARI 2022. - Besluit van de Vlaamse Regering tot oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies en tot wijziging van het Energiebesluit van 19 november 2010 en het Besluit Vlaamse Codex Wonen van 2021(NOTA : Raadpleging van vroegere versies vanaf 06-05-2022 en tekstbijwerking tot 20-06-2025)
Bron: Vlaamse Overheid
Publicatie: 6 mei 2022
Nummer: 2022020665
bladzijde: 41181
Dossiernummer: 2022-02-04/58
Inwerkingtreding : 1 juli 2022
Deze tekst heeft de volgende teksten gewijzigd:
2021043467 2022020665 2020016229
8 gearchiveerde versies
6 uitvoeringbesluiten
```

### flemish-single-desk-premiums-decree-2022-02-04 p-14f01f8992b32758c8f7c356 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Inhoudstafel
Hoofdstuk 1. - Oprichting van een uniek loket voor de aanvraag en behandeling van bepaalde woon- en energiepremies
Afdeling 1. - Oprichting uniek loket
```

### flemish-single-desk-premiums-decree-2022-02-04 p-5dee4fb58c51edc71683b352 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 49. Artikel 48 van dit besluit wordt opgeheven.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e8e046a2d64c8cee7989f67d (cited by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 50. De volgende regelgevende teksten treden in werking op 1 juli 2022:
1� het decreet van 19 november 2021 tot wijziging van het Energiedecreet van 8 mei 2009 en de Vlaamse Codex Wonen van 2021;
2� dit besluit, met uitzondering van de artikelen 11 en 21, die in werking treden op een datum die de minister, bevoegd voor de Energie, vaststelt en de artikelen 37, 38, 39, 40, 41 en 42 en 49 die in werking treden op een datum die de minister, bevoegd voor het woonbeleid, vaststelt.
(NOTA : Inwerkingtreding van artikel 37 ; 38 ; 39 ; 40 ; 41 ; 42 ; 49 vastgesteld op 01-07-2022 door MB 2022-06-28/02, art. 10)
```

### flemish-single-desk-premiums-decree-2022-02-04 p-fc021088388a47010cf84a45 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 51. De Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid, zijn ieder wat hem of haar betreft, belast met de uitvoering van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-c4f54c41d235926833206d26 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 45. Tot en met 30 juni 2023 worden de erkende sociale verhuurkantoren die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021 en artikel 35 van dit besluit gelijkgesteld met woonmaatschappijen.
Tot en met 30 juni 2023 worden de erkende sociale huisvestingsmaatschappijen die nog niet zijn omgevormd tot woonmaatschappijen, voor de toepassing van artikel 6.4.1/6, � 6 van het Energiebesluit van 19 november 2010, gelijkgesteld met woonmaatschappijen.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-1697e59ffd9b2af88223e8f9 (cited by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 46. Met behoud van toepassing van artikel 12.3.7 en 12.3.27 van het Energiebesluit van 19 november 2010 blijven artikel 6.4.1 tot en met 6.4.1/9 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, van toepassing op de premies die bij de elektriciteitsdistributienetbeheerders zijn aangevraagd v��r 1 juli 2022.
Investeringen waarvoor door de elektriciteitsdistributienetbeheerder een premie werd toegekend volgens de bepalingen van artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010, in de lezing voorafgaand aan het vervangen of wijzigen ervan bij artikel 6 tot en met 23 van dit besluit, komen niet in aanmerking voor een premie volgens artikel 6.4.1 tot en met 6.4.1/9 en artikel 12.3.7 van het Energiebesluit van 19 november 2010 zoals gewijzigd bij hoofdstuk 2 van dit besluit, noch voor een tegemoetkoming volgens Boek 5, Deel 5, Titel 3, hoofdstuk 1 van het Besluit Vlaamse Codex Wonen van 2021, zoals gewijzigd volgens hoofdstuk 3 van dit besluit.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e0426e206c5b8e46200ec9d7 (cited by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 47. De bepalingen van boek 5, deel 5, titel 3, hoofdstuk 1, van het Besluit Vlaamse Codex Wonen van 2021, zoals van kracht op 30 juni 2022, blijven van toepassing op de aanvragen tot tegemoetkoming die conform de vermelde bepalingen zijn aangevraagd v��r 1 juli 2022.
```

### flemish-single-desk-premiums-decree-2022-02-04 p-afc31f34b97574e3069d82d3 (context by lk-12e9d80a-49c7-4539-a84b-0984bdae25ad)

```text
Art. 48.
<Opgeheven bij BVR 2022-02-04/58, art. 48, 003; Inwerkingtreding : 01-07-2022>
```

### adaptation-premium-ministerial-decree-2019 p-4855936c24e7a91a93bcc71c (context by lk-34697d72-1185-4770-b41e-efe8c92e208a)

```text
Het agentschap vraagt de inkomensgegevens rechtstreeks op bij de bevoegde dienst van de Federale Overheidsdienst Financiën.
Ambtenaren van de Europese Unie of andere internationale organisaties leggen de attesten voor, uitgaande van hun werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld.
Aanvragers die in het buitenland werken leggen in voorkomend geval het buitenlandse aanslagbiljet voor waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld.
```

### adaptation-premium-ministerial-decree-2019 p-d254c4433ceb01432c4aa148 (cited by lk-34697d72-1185-4770-b41e-efe8c92e208a)

```text
Als de aanvraag betrekking heeft op een bestaande of een nieuwe zorgwoning met toepassing van artikel 4.2.4 van de Vlaamse Codex Ruimtelijke Ordening van 15 mei 2009, wordt de tegemoetkoming voor de zorgwoning berekend op de kostprijs van de werkzaamheden, vermeld in artikel 6 van dit besluit, ongeacht of de werkzaamheden betrekking hebben op de hoofdwooneenheid of op de ondergeschikte wooneenheid, of op beide samen.
```

### adaptation-premium-ministerial-decree-2019 p-c2291de8d7b8b7e663483410 (context by lk-34697d72-1185-4770-b41e-efe8c92e208a)

```text
Dit besluit treedt in werking op 1 juni 2019.
```

### brussels-renovation-premiums-annex-1-2023 p-4101a110fb2b95b090fe8e65 (context by lk-43791a7e-ebb6-4a13-b924-3289d6b54ebd, lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
Art. 12. Conditions de mesures Art. 12. Meetomstandigheden
Les mesures sont, de préférence, effectuées en l’absence de précipi- De metingen worden bij voorkeur verricht in afwezigheid van
tation et avec une vitesse de vent inférieure à 5 mètres par seconde. neerslag en met een windsnelheid lager dan 5 meter per seconde.
8554 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
Section 2. — Mesures à l’intérieur Afdeling 2. — Binnenmetingen
```

### brussels-renovation-premiums-annex-1-2023 p-1b8ce05b46f172056457545b (cited by lk-43791a7e-ebb6-4a13-b924-3289d6b54ebd)

```text
Art. 13. Lorsque des mesures de bruit sont effectuées à l’intérieur, le Art. 13. Wanneer geluidsmetingen binnen worden verricht, wordt
microphone est placé à au moins 1 mètre de toute paroi, dans la mesure de microfoon geplaatst op ten minste 1 meter van elke wand, voor
du possible à 1,50 mètre de toute surface vitrée et dans la mesure du zover mogelijk op 1,50 meter van elk glasoppervlak en voor zover
possible à une hauteur au-dessus du plancher comprise entre 1,20 mogelijk op een hoogte tussen 1,20 en 1,50 meter boven de vloer.
mètre et 1,50 mètre.
Durant les intervalles analysés, toutes les portes et fenêtres du local Tijdens de geanalyseerde intervallen moeten alle deuren en ramen
dans lequel les mesures sont effectuées doivent être fermées. van de ruimte waarin de metingen worden uitgevoerd, gesloten zijn.
Les intervalles analysés ne sont pris en compte que si la présence De geanalyseerde intervallen worden alleen in aanmerking genomen
éventuelle d’occupants n’a eu aucune incidence sur les niveaux als de eventuele aanwezigheid van gebruikers niet van invloed is
mesurés. geweest op de gemeten niveaus.
Section 3. — Mesures à l’extérieur Afdeling 3. — Buitenmetingen
```

### brussels-renovation-premiums-annex-1-2023 p-5fb4b122a1f2746f444497e1 (cited by lk-43791a7e-ebb6-4a13-b924-3289d6b54ebd)

```text
Art. 14. § 1. Lorsque des mesures de bruit sont effectuées à Art. 14. § 1. Wanneer geluidsmetingen buiten worden verricht,
l’extérieur, le microphone est : wordt de microfoon:
- muni d’un écran anti-vent ; - van een windbol voorzien;
- placé dans la mesure du possible à une hauteur comprise entre 1,20 - voor zover mogelijk op een hoogte tussen 1,20 meter en 1,50 meter
mètre et 1,50 mètre du niveau du sol ou de l’étage considéré ; boven het niveau van de grond of van de bestudeerde verdieping
geplaatst;
- positionné dans une des quatre configurations ci-dessous : - in een van de volgende vier configuraties opgesteld:
b soit à plus de 5 mètres de toute surface verticale acoustique- b hetzij op meer dan 5 meter van elk geluidsreflecterend verticaal
ment réfléchissante ; oppervlak;
b soit entre 50 centimètres et 2 mètres d’une surface acoustique- b hetzij tussen 50 centimeter en 2 meter van een geluidsreflecte-
ment réfléchissante ; rend oppervlak;
b soit dans le plan d’une fenêtre ou d’une porte largement b hetzij in het vlak van een wijdopen raam of deur voor zover de
ouverte pour autant que la distance entre le microphone et les afstand tussen de microfoon en de boorden van de opening ten
bords de l’ouverture soit au moins de 30 centimètres ; minste 30 centimeter bedraagt;
b soit sur un vitrage côté extérieur (voir Figure 1 ci-après), b hetzij op een ruit aan de buitenzijde (zie Figuur 1 hieronder),
c’est-à-dire le microphone placé au milieu – mi-hauteur et d.w.z. in het midden (halve hoogte en halve breedte) van het
mi-largeur – d’un châssis de fenêtre / porte vitrée. kozijn van een venster/glazen deur.
En fonction de la configuration choisie, les niveaux mesurés devront Afhankelijk van de gekozen configuratie moet op de gemeten
être corrigés par le facteur de correction adéquat suivant le tableau niveaus de juiste correctiefactor worden toegepast zoals aangegeven in
ci-dessous : de tabel hieronder:
```

### brussels-renovation-premiums-annex-1-2023 p-d45ed5205f6209f3f536e0f6 (cited by lk-43791a7e-ebb6-4a13-b924-3289d6b54ebd, lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
§ 2. Par dérogation au paragraphe 1er, premier alinéa, second tiret, § 2. In afwijking van paragraaf 1, eerste lid, tweede streepje, in het
dans le cas de mesures du bruit généré par le trafic (aérien, routier, geval van metingen van de geluidshinder voortgebracht door het
ferroviaire, fluvial), le microphone est placé à une hauteur comprise verkeer (door de lucht, over de weg, over het spoor of over de
entre 1,5 mètre et 25 mètres par rapport au sol. binnenwateren), wordt de microfoon op een hoogte tussen 1,5 meter en
25 meter boven de grond geplaatst.
CHAPITRE IV. — Rapport de mesures HOOFDSTUK IV. — Meetverslag
```

### brussels-renovation-premiums-annex-1-2023 p-60508cde33a6aabe8cd50e31 (cited by lk-43791a7e-ebb6-4a13-b924-3289d6b54ebd, lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
Art. 15. Chaque mesure est consignée dans un rapport de mesures Art. 15. Elke meting wordt opgetekend in een meetverslag dat,
qui, outre les indications prévues à l’article 15, § 1 du Code de naast de aanwijzingen opgesomd in artikel 15, §1 van het Wetboek van
l’inspection, la prévention, la constatation et la répression des infrac- inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en
tions et de la responsabilité environnementale, comporte les indications milieuaansprakelijkheid, de volgende aanwijzingen bevat:
suivantes :
1° l’intervalle d’observation ; 1° het waarnemingsinterval;
2° l’(les) intervalle(s) analysé(s) ; 2° het (de) geanalyseerde interval(len);
3° les conditions de fonctionnement de la source sonore étudiée ; 3° de werkingsomstandigheden van de bestudeerde geluidsbron;
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8555
4° la date du dernier contrôle des appareils de mesure réalisé par un 4° de datum van de laatste controle van de meettoestellen door een
organisme agréé comme décrit à l’article 9 ; erkend organisme zoals beschreven in artikel 9;
5° les conditions atmosphériques au moment des intervalles analy- 5° de weersomstandigheden op het moment van de geanalyseerde
sés. intervallen.
CHAPITRE V. — Modifications de l’arrêté du Gouvernement de la Région de HOOFDSTUK V. — Wijzigingen van het besluit van de Brusselse
Bruxelles-Capitale du 27 mai 1999 relatif à la lutte contre le bruit généré par Hoofdstedelijke Regering van 27 mei 1999 betreffende de bestrijding van
le trafic aérien geluidshinder voortgebracht door het luchtverkeer
```

### brussels-renovation-premiums-annex-1-2023 p-9f87aa05fc60a636613fd68a (context by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377)

```text
§ 2. L’analyse fréquentielle peut être réalisée à partir de la bande de § 2. De frequentieanalyse kan op basis van de op 80 Hz gecentreerde
tiers d’octave centrée sur 80 Hz pour autant que la personne chargée tertsoctaafband gebeuren als de persoon die belast is voor de geluids-
des mesures de bruit suspecte qu’une émergence dans la bande de tiers metingen, vermoedt dat een overschrijding in de op 100 Hz gecen-
d’octave centrée sur 100 Hz est strictement liée à la (aux) source(s) treerde tertsoctaafband strikt verband houdt met de bestudeerde
sonore(s) étudiée(s). geluidsbron(nen).
```

### brussels-renovation-premiums-annex-1-2023 p-3cd404cd51a388ab664f68f3 (cited by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377)

```text
§ 3. Le spectre fréquentiel L90 est déterminé par analyse statistique § 3. Het frequentiegebied L90 wordt bepaald door statistische analyse
d’au moins 400 spectres Leq,T, avec 100 ms ≤ T ≤ 1 s. van ten minste 400 Leq,T-spectra, waarbij 100 ms ≤ T ≤ 1s.
```

### brussels-renovation-premiums-annex-1-2023 p-95aafeb92b4adb316ff419d1 (cited by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377)

```text
§ 4. L’émergence tonale Et est définie comme étant la plus petite des § 4. De tonale overschrijding Et wordt gedefinieerd als het kleinste
différences arithmétiques entre le niveau L90 d’une bande émergente de rekenkundige verschil tussen het niveau L90 van een overschrijdende
tiers d’octave non pondéré et le niveau L90 des deux bandes de band van tertsoctaaf niet-gewogen en het niveau L90 van de twee
fréquences adjacentes. aangrenzende frequentiebanden.
Si l’émergence tonale concerne deux bandes voisines et que la Als de tonale overschrijding betrekking heeft op twee naburige
différence arithmétique entre ces deux bandes est inférieure à 1 dB, le frequentiebanden en het rekenkundige verschil tussen die twee banden
niveau de la bande émergente est déterminé par la somme énergétique kleiner is dan 1 dB, wordt het niveau van de overschrijdende band
des niveaux des deux bandes concernées, et les bandes adjacentes sont bepaald door de energetische som van de niveaus van de twee banden
celles situées juste avant et juste après ces deux bandes. in kwestie en zijn de aangrenzende banden degene die net vóór en net
na deze twee banden komen.
MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD 8553
```

### brussels-renovation-premiums-annex-1-2023 p-091f182822489117b80173a9 (cited by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377)

```text
§ 5. En présence de plusieurs tonalités simultanées, l’émergence § 5. In aanwezigheid van meerdere gelijktijdige tonen is de tonale
tonale Et qui doit être prise en considération est égale à la plus grande overschrijding Et die in aanmerking moet worden genomen, gelijk aan
des émergences tonales relevées sur le spectre fréquentiel L90 relevé en de grootste tonale overschrijding, waargenomen in het niet-gewogen
bandes de tiers d’octave non pondéré. frequentiespectrum L90 in tertsoctaafbanden.
```

### brussels-renovation-premiums-annex-1-2023 p-92ce50f756b8c822003f0ec9 (context by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377)

```text
Art. 6. Détermination de l’émergence impulsionnelle Ei Art. 6. Bepaling van de impulsoverschrijding Ei
```

### brussels-renovation-premiums-annex-1-2023 p-2944618f2cbed0b5d5c93f12 (context by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377)

```text
§ 2. L’émergence impulsionnelle est déterminée toutes les 100 ms : § 2. De impulsoverschrijding wordt elke 100 ms bepaald: ze is gelijk
elle est égale à la différence arithmétique entre le niveau LAeq,100ms et le aan het rekenkundige verschil tussen het niveau LAeq,100ms en het
niveau LpA,Slow,100ms : niveau LpA,Slow,100ms:
Ei = LAeq,100ms - LpA,Slow,100ms Ei = LAeq,100ms - LpA,Slow,100ms
```

### brussels-renovation-premiums-annex-1-2023 p-e38ffd759fd72fd9e7ce8872 (cited by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377)

```text
Art. 7. Détermination du niveau de bruit spécifique Lsp Art. 7. Bepaling van het specifiek geluidsniveau Lsp
Lsp est calculé suivant la formule et ce pour autant que le Ltot soit Lsp wordt volgens de onderstaande formule berekend voor zover Ltot
strictement supérieur à Lr (Ltot > Lr) : strikt genomen groter is dan (Ltot > Lr):
Lsp = 10 x Log (10Ltot / 10 - 10Lr / 10) + Kt. Lsp = 10 x Log (10Ltot / 10 - 10Lr / 10) + Kt.
Les niveaux Ltot et Lr sont déterminés conformément à l’article 3. De niveaus Ltot en Lr worden bepaald overeenkomstig artikel 3.
La correction pour émergence tonale Kt est définie dans le tableau De correctiefactor voor tonale overschrijding Kt wordt in de onder-
ci-après en fonction de la valeur de l’émergence tonale Et. staande tabel gedefinieerd in functie van de waarde van de tonale
overschrijding Et.
Et in dB Kt in dB(A) Et en dB Kt en dB(A)
Et ≤ 3 0 Et ≤ 3 0
3 < Et ≤ 6 2 3 < Et ≤ 6 2
6 < Et ≤ 9 3 6 < Et ≤ 9 3
9 < Et ≤ 12 4 9 < Et ≤ 12 4
12 < Et ≤ 15 5 12 < Et ≤ 15 5
15 < Et 6 15 < Et 6
L’émergence tonale Et est déterminée conformément à l’article 5. De tonale overschrijding Et wordt bepaald overeenkomstig artikel 5.
```

### brussels-renovation-premiums-annex-1-2023 p-5f6021e49340f3b85d0319a1 (cited by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377, lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
Art. 8. Spécificités pour les transformateurs statiques Art. 8. Specifieke elementen voor statische transformatoren
Les articles 2 à 7 ne sont pas d’application pour les transformateurs De artikelen 2 tot en met 7 zijn niet van toepassing op statische
statiques. transformatoren.
Le Ministre est chargé d’établir la méthode de détermination des De minister legt de methode vast voor de bepaling van de
grandeurs acoustiques relatives au bruit des transformateurs statiques. akoestische grootheden met betrekking tot het geluid van statische
transformatoren.
CHAPITRE II. — Caractéristiques des appareils de mesure HOOFDSTUK II. — Karakteristieken van de meettoestellen
```

### brussels-renovation-premiums-annex-1-2023 p-554c2dc93da9994b53d45af5 (context by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377)

```text
Art. 5. Détermination de l’émergence tonale Et Art. 5. Bepaling van de tonale overschrijding Et
```

### brussels-renovation-premiums-annex-1-2023 p-3d1f37aafac1dfbbbb3abc14 (cited by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377)

```text
§ 1. L’émergence tonale est déterminée lorsque la personne chargée § 1. De tonale overschrijding wordt bepaald wanneer de persoon die
des mesures de bruit suspecte la présence d’un son pur ou d’un bruit à belast is voor de geluidsmetingen in het specifiek geluid de aanwezig-
caractère tonal dans le bruit spécifique. L’émergence tonale est calculée heid vermoedt van een zuivere toon of van een geluid met tonaal
sur base du spectre fréquentiel en bandes de tiers d’octave non pondéré karakter. De tonale overschrijding wordt berekend op basis van het
du bruit, dans une gamme de fréquences allant de la bande de tiers tertsoctaafband niet-gewogen frequentiespectrum van het geluid, in
d’octave centrée sur 100 Hz à celle centrée sur 12 500 Hz, déterminé à een frequentiegebied van de tertsoctaafband gecentreerd op 100 Hz tot
partir des niveaux fractiles L90. het gebied gecentreerd op 12 500 Hz, bepaald aan de hand van de
fractiele L90-niveaus.
```

### brussels-renovation-premiums-annex-1-2023 p-599b795587c4a2d63f1400a4 (cited by lk-8a30f7e7-0dc5-41cb-be6a-adbf6934f377, lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
Art. 9. L’appareil de mesure doit être conforme aux spécifications de Art. 9. De meetapparatuur moet voldoen aan de specificaties van
la classe 1 de la norme IEC 61672-1, le cas échéant dans sa version et sa klasse 1 van de norm IEC 61672-1, indien van toepassing in de meest
dénomination les plus récentes. recente versie en benaming.
Le calibreur acoustique doit être conforme aux spécifications de la De akoestische ijkbron moet voldoen aan de specificaties van klasse
classe 1 de la norme IEC 60942-1, le cas échéant dans sa version et sa 1 van de norm IEC 60942-1, desgevallend in zijn recentste versie en
dénomination les plus récentes. onder zijn recentste benaming.
L’appareil de mesure et le calibreur acoustique doivent être contrôlés Het meettoestel en de akoestische ijkbron moeten ten minste om de
par rapport aux spécifications des normes précitées au moins tous les twee jaar worden gecontroleerd met betrekking tot de specificaties van
deux ans par un organisme agréé qui délivre une preuve écrite de de bovenvermelde normen. Deze controle dient te gebeuren door een
contrôle. erkend organisme dat een schriftelijk controlebewijs aflevert.
CHAPITRE III. — Mesures HOOFDSTUK III. — Metingen
re
Section 1 . — Généralités Afdeling 1. — Algemeen
```

### flemish-single-desk-premiums-decree-2022-02-04 p-ac52bfad5e28fefa8e518381 (context by lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6)

```text
Art. 3.De aanvragen, vermeld in artikel 1, kunnen bij het unieke loket worden ingediend vanaf [1 1 september 2025]1. Hiervoor stelt het unieke loket een elektronisch formulier ter beschikking.
De aanvragen, vermeld in artikel 1, bevatten:
1� het digitaal ondertekende en volledig ingevulde aanvraagformulier;
2� een gedetailleerde opsomming van de uitgevoerde werkzaamheden;
3� een kopie van de facturen die betrekking hebben op de in aanmerking komende investeringskosten;
4� een attest van de aannemer over de uitgevoerde werkzaamheden;
5� het huurcontract met een woonmaatschappij, vermeld in artikel 4.36 van de Vlaamse Codex Wonen van 2021, als de verhuurder, vermeld in artikel 5.186, eerste lid, 8� van het Besluit Vlaamse Codex Wonen van 2021, de aanvraag indient;
6� in voorkomend geval, het attest, vermeld in artikel 5.189, � 2, eerste lid, 6�, a) van het Besluit Vlaamse Codex Wonen van 2021;
7� alle bewijsstukken die opgelegd zijn door de Vlaamse minister, bevoegd voor de energie, en de Vlaamse minister, bevoegd voor het woonbeleid;
8� in voorkomend geval, de meest recente attesten van de werkgever, die de noodzakelijke gegevens bevatten op basis waarvan het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten uit het buitenland of verworven bij een Europese of internationale instelling kunnen worden vastgesteld, als de aanvrager een ambtenaar van de Europese Unie of een andere internationale organisatie is;
9� in voorkomend geval, het meest recente buitenlandse aanslagbiljet waaruit het belastbaar inkomen en de van belasting vrijgestelde beroepsinkomsten kunnen worden vastgesteld, als de aanvrager in het buitenland werkt.
De aanvrager legt op eenvoudig verzoek van het unieke loket een kopie van de goedgekeurde plannen en de stedenbouwkundige vergunning, die dateren van voor de aanvang van de werkzaamheden, voor aan het unieke loket.
De aanvrager legt op eenvoudig verzoek van het unieke loket de originelen van de documenten, vermeld in het eerste lid, punt 3� tot en met 9�, voor.
De aanvrager legt op eenvoudig verzoek van het unieke loket aanvullende bewijsstukken voor om de uitvoering van de werkzaamheden te staven en de voorwaarden van de tegemoetkoming na te gaan.
Het elektronisch formulier, vermeld in het eerste lid, alsook iedere wijziging aan het elektronisch formulier en in voorkomend geval de bijbehorende attesten die moeten worden gebruikt om de premies en de tegemoetkomingen, vermeld in artikel 1, te verkrijgen, worden ter goedkeuring voorgelegd aan het agentschap en het VEKA.
----------
(1)<BVR 2025-05-23/10, art. 34, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-9d167620e95f83a986da6e62 (cited by lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6)

```text
Art. 4.� 1. Het unieke loket bezorgt de aanvrager binnen een maand na de ontvangst van de aanvraag een ontvangstmelding met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, met vermelding van het verdere verloop van de procedure.
� 2. Binnen [1 zes]1 maanden na de aanvraagdatum wordt het overzicht van de elementen die nuttig zijn voor de berekening van de tegemoetkoming of de premie, vermeld in artikel 1, desgevallend aangevuld met het overzicht van de facturen die in aanmerking worden genomen, of de beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, bezorgd aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt.
� 3. Als de aanvrager het niet eens is met het overzicht, vermeld in paragraaf 2, kan die binnen een maand na de ontvangst ervan met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld, beroep instellen. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de beslissing in beroep overgemaakt aan de aanvrager via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
De aanvrager kan een beslissing tot weigering van de tegemoetkoming of de premie, vermeld in artikel 1, betwisten door binnen een maand na de ontvangst ervan beroep in te stellen bij het unieke loket, met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de weigering bevestigd, of worden de aangepaste berekeningselementen aan de aanvrager bezorgd via het unieke loket met een elektronisch bericht of per brief, als de aanvrager daar expliciet om vraagt. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
Als de aanvrager binnen [1 zes]1 maanden na de aanvraagdatum noch een beslissing tot weigering, noch het overzicht, vermeld in paragraaf 2, heeft ontvangen, kan de aanvrager binnen een maand, na deze termijn van [1 zes]1 maanden beroep aantekenen bij het unieke loket tegen het stilzitten met een elektronisch formulier dat door het unieke loket ter beschikking wordt gesteld. Binnen drie maanden nadat de aanvrager het beroep heeft ingediend, wordt de aanvraag geweigerd, of worden de berekeningselementen aan de aanvrager bezorgd. De beslissing bevat een verwijzing naar de bevoegde instantie bij betwisting.
� 4. Het unieke loket bezorgt de definitieve beslissing tot het verlenen van de tegemoetkoming aan de aanvrager met een elektronisch bericht of per brief, als de aanvrager daar expliciet om verzoekt, en betaalt de tegemoetkoming uit binnen [1 tien]1 maanden na de aanvraagdatum. De tegemoetkoming wordt uitbetaald aan de aanvrager.
De aanvrager houdt de betalingsbewijzen gedurende twee jaar na de uitbetaling van de tegemoetkomingen ter beschikking van het unieke loket en legt ze onmiddellijk voor op eenvoudig verzoek van het unieke loket.
� 5. [1 ...]1.
----------
(1)<BVR 2025-05-23/10, art. 35, 009; Inwerkingtreding : 01-07-2025>
```

### flemish-single-desk-premiums-decree-2022-02-04 p-e7955457a2ab84643a42f642 (context by lk-a182b388-ef01-4da4-a88a-b2e55afbbdb6)

```text
Art. 5. Binnen het unieke loket worden alle redelijke maatregelen genomen om ervoor te zorgen dat de persoonsgegevens juist zijn en indien nodig geactualiseerd worden. Onjuiste persoonsgegevens worden onmiddellijk gewist of verbeterd.
De verwerking van de persoonsgegevens binnen het unieke loket is noodzakelijk voor de behandeling, verwerking en uitbetaling van de premies of tegemoetkomingen vermeld in artikel 1.
Afdeling 3. [1Vergoeding voor de personeelsinzet door de werkmaatschappij]1
----------
(1)<Ingevoegd bij BVR 2024-05-03/42, art. 105, 008; Inwerkingtreding : 05-07-2024>
```

### brussels-air-climate-energy-code-2013 p-008d2d314f2a415b4a60c865 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.6.� 1. De Regering voert een certificeringssysteem in voor installateurs HE voor kleine installaties.
� 2. Het certificeringssysteem is op de volgende principes gebaseerd :
1� Er bestaan verschillende categorie�n certificeringen. Die categorie�n hebben ten minste betrekking op installateurs van ketels en kachels op biomassa, fotovolta�sche zonne- of thermische systemen, [1 ondiepe geothermische systemen en warmtepompen]1.
2� De certificering is ondergeschikt aan het volgen van een opleiding en het slagen voor een examen erkend door een orgaan dat aangesteld is door de Regering.
3� De certificering wordt afgeleverd voor een bepaalde duur en kan hernieuwd worden.
� 3. In uitvoering van � 1 en in overeenstemming met � 2, treft de Regering een besluit over met name :
1� de procedure en de voorwaarden voor de toekenning, schorsing, intrekking en hernieuwing van de certificering;
2� de procedure en de voorwaarden voor de toekenning, de schorsing en de intrekking van de erkenning van de opleiding en het examen zoals bedoeld in � 2, 2�.
� 4. De Regering kan beslissen om een kwaliteitscontroleorgaan te belasten met het controleren van de kwaliteit van de activiteiten van de installateurs HE en kan de modaliteiten voor de aanstelling alsook de opdrachten bepalen.
� 5. In het kader van het certificeringssysteem bedoeld in � 1, kan de Regering deelnemen in een vereniging zonder winstoogmerk die hoofdzakelijk zal instaan voor de volgende opdrachten :
1� de toekenning, hernieuwing, schorsing en intrekking van de certificering;
2� de toekenning, schorsing en intrekking van de erkenning van de opleiding en het examen zoals bedoeld in � 2, 2� ;
3� een kwaliteitscontrole van het werk dat verricht werd door de installateurs HE.
� 6. De certificaten afgeleverd door een andere lidstaat van de Europese Unie of een ermee gelijkgestelde Staat of een ander Gewest in overeenstemming met de criteria vastgelegd in Richtlijn 2009/28/EG, zijn erkend als zijnde gelijkwaardig met de certificaten die krachtens deze bepaling worden afgeleverd.
----------
(1)<ORD 2018-07-23/10, art. 23, 007; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 2. [1 - Verplichte energieaudit voor de grote ondernemingen]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 10, 004; Inwerkingtreding : 23-01-2016>
```

### brussels-air-climate-energy-code-2013 p-18c42f0ca0528422d5005130 (cited by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.7.[1 � 1. [2 Elke grote onderneming]2 moet tegen uiterlijk 31 december 2016 het voorwerp uitmaken van een energieaudit en daarna min- stens om de vier jaar na de laatste energieaudit.
[2 Voor de toepassing van deze bepaling wordt bedoeld met :
1� " grote onderneming " : eender welke entiteit, ongeacht haar rechtsvorm, die een economische activiteit uitoefent in de betekenis van het Europees recht, die voldoet aan de volgende criteria :
- ofwel stelt ze ten minste 250 personen te werk ;
- ofwel heeft ze een omzet van meer dan 50 miljoen euro en een jaarlijks balanstotaal van meer dan 43 miljoen euro ;
2� " energieaudit " : een systematische procedure met als doel toereikende informatie te verzamelen omtrent het huidige energieverbruiksprofiel van een gebouw of groep gebouwen, van een industri�le of commerci�le activiteit of installatie of van private of publieke diensten, mogelijkheden voor kosteneffectieve energiebesparing te signaleren en te kwantificeren en verslag uit te brengen van de resultaten.]2
De energieaudits die in het eerste lid worden beoogd, worden op een onafhankelijke en kosteneffici�nte manier uitgevoerd door erkende auditeurs in overeenstemming met de bepalingen van hoofdstuk 1 van deze titel. Ze voldoen aan de in bijlage 2.3 vastgelegde minimumcriteria.
� 2. Zijn vrijgesteld van de bij � 1 bedoelde verplichting :
- elke onderneming die een door een onafhankelijke organisatie gecertificeerd energie- of milieubeheersysteem implementeert in overeenstemming met de relevante normen, goedgekeurd door het Europees Comit� voor Elektrotechnische Normalisatie, het Europees Instituut voor Telecommunicatienormen of de Internationale Organisatie voor Normalisatie en ter beschikking gesteld van het publiek, voor zover dat systeem in een energieaudit voorziet die aan de op bijlage 2.3 gebaseerde minimumcriteria voldoet; onder " energie- of milieubeheersysteem " moet " een reeks van onderling verband houdende of op elkaar inwerkende elementen van een plan waarin een energie-effici�ntiedoelstelling en een strategie om deze doelstelling te verwezenlijken, is vastgelegd " verstaan worden;
[2 ...]2
- elke onderneming [2 die een audit heeft uitgevoerd in het kader van een aanvraag van milieuvergunning en op voorwaarde dat de audit geldig is op het ogenblik waarop de grote onderneming deze vrijstelling doet gelden]2.]1
----------
(1)<Ingevoegd bij ORD 2015-12-18/51, art. 11, 004; Inwerkingtreding : 23-01-2016>
(2)<ORD 2018-07-23/10, art. 24, 007; Inwerkingtreding : 01-11-2018>
HOOFDSTUK 3.TOEKOMSTIG_RECHT.
[1 Duurzaam en verantwoord digitaal plan [2 en verplichtingen voor datacentra]2]1
----------
(1)<ORD 2023-03-02/16, art. 11, 021; Inwerkingtreding : onbepaald >
(2)<ORD 2024-03-07/16, art. 57, 017; Inwerkingtreding : 01-04-2024>
```

### brussels-air-climate-energy-code-2013 p-5a5648e6224b6649a9b92e94 (context by lk-a6449655-17d4-4c76-9724-d23dda17df94)

```text
Art. 2.5.8.TOEKOMSTIG_RECHT. [1 De operatoren en broadcast-operatoren naar wie wordt verwezen in de ordonnantie van 1 maart 2007 betreffende de bescherming van het leefmilieu tegen de eventuele schadelijke effecten en hinder van niet-ioniserende stralingen en van wie de lijst door de Regering vastgelegd is, zijn verplicht om op de door de Regering vastgelegde datum en uiterlijk binnen twee jaar na de inwerkingtreding van dit artikel een " duurzaam en verantwoord digitaal plan " op te stellen met het doel het energieverbruik en de broeikasgasemissies van hun activiteiten te verminderen, met name door het vergroten van het bewustzijn van het stijgende mobiele dataverbruik. Het plan bestrijkt een periode van vijf jaar en wordt daarna met een periode van telkens vijf jaar verlengd. Het plan wordt goedgekeurd door Leefmilieu Brussel voordat het wordt uitgevoerd.
De Regering bepaalt de modaliteiten voor de opstelling en uitvoering van dit plan. Zij bepaalt met name de minimale inhoud van het plan en de modaliteiten van zijn goedkeuring, wijziging en hernieuwing, alsook de cijferdoelstellingen die het plan moet vooropstellen. De Regering kan de verplichting om een " duurzaam en verantwoord digitaal plan " op te stellen ook uitbreiden tot andere rechtspersonen.]1
----------
(1)<Ingevoegd bij ORD 2023-03-02/16, art. 11, 021; Inwerkingtreding : onbepaald >
```

### brussels-air-climate-energy-code-2013 p-4f2064ac05f420f5837e3ff6 (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.1.1. � 1. In artikel 10 van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen wordt punt 5� " indien het project onderworpen is aan de bepalingen van de ordonnantie betreffende de energieprestatie en het binnenklimaat van gebouwen, een exemplaar van het EPB-voorstel " opgeheven.
� 2. In artikel 18, � 2, 3� van dezelfde ordonnantie worden de woorden " en de elementen van het EPB-voorstel " opgeheven.
� 3. In artikel 37, 4� worden de woorden " en het EPB-voorstel, met inbegrip van de haalbaarheidsstudie, indien die vereist is " opgeheven.
� 4. Aan dezelfde ordonnantie wordt een artikel 13bis alsook een artikel 13ter toegevoegd die als volgt luiden :
" Artikel 13bis. Parkeerplaatsen
Een milieucertificaat of -vergunning voor parkeerplaatsen bij een gebouw of deel van een gebouw mag slechts worden uitgereikt binnen de grens van het aantal plaatsen voortvloeiend uit de toepassing van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
```

### brussels-air-climate-energy-code-2013 p-c4e081732cb1019a5445fade (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 13ter. � 1. De houder van een lopende milieuvergunning op de dag van de inwerkingtreding van artikelen 2.3.53 en 2.3.54 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing die overtollige parkeerplaatsen in de zin van dat Wetboek toestaat kan, te allen tijde, volledig of gedeeltelijk afzien van het behoud van deze overtollige parkeerplaatsen.
Deze verzaking neemt de vorm aan, hetzij van een volledige of gedeeltelijke afschaffing van die plaatsen, of van een omzetting van alle of een deel van die plaatsen in parkeerplaatsen die exclusief ter beschikking gesteld worden van de buurtbewoners, via verhuur, verkoop of enig ander mechanisme dat hun een exclusief gebruiksrecht verleent, of een combinatie van beide, of van hun herbestemming voor de andere doeleinden beschreven in artikel 2.3.52, � 3, punt 4�, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
De gevolgen van die verzaking zijn definitief en onherroepbaar.
De verzaking wordt betekend overeenkomstig artikel 7bis.
� 2. Zolang hij niet heeft afgezien van de overtollige parkeerplaatsen, mag de houder van een milieuvergunning bedoeld in � 1 echter de verlenging ervan aanvragen mits behoud van alle toegestane of overtollige parkeerplaatsen op voorwaarde dat hij de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing betaalt.
� 3. Voor de installaties die gedekt zijn door een milieuvergunning bedoeld in � 1 kan de bevoegde overheid, bij het verstrijken van de vergunning en als de exploitant daarom verzoekt, een nieuwe milieuvergunning uitreiken die betrekking heeft op bestaande en voordien toegekende overtollige plaatsen, mits betaling van de belasting bedoeld in artikel 2.3.55 van het Brussels Wetboek van lucht, klimaat en energiebeheersing. In zover ze betrekking heeft op overtollige plaatsen in de zin van dit Wetboek, kan de Regering de duur van deze vergunning beperken vanaf de uitreiking ervan.
� 4. De houders van vergunningen bedoeld in �� 2 en 3 hiervoor mogen, naar aanleiding van hun vraag tot verlenging of aanvraag van een nieuwe milieuvergunning, de bepalingen van artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing inroepen.
In voorkomend geval zal de persoon die om de verlenging of de nieuwe milieuvergunning verzoekt, in zijn aanvraag, het aantal parkeerplaatsen opgeven dat opnieuw moet worden aangewend voor de functies bepaald in artikel 2.3.52, � 3, punt 3�, van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing.
In zover ze op toegestane parkeerplaatsen in toepassing van de voorgaande leden betrekking heeft, is de duur van de nieuwe vergunning niet beperkt in toepassing van � 3 van onderhavig artikel. ".
� 5. Aan artikel 18, � 2, van dezelfde ordonnantie, zoals gewijzigd door de ordonnantie van 7 juni 2007, wordt het volgende punt toegevoegd :
" 5� in voorkomend geval, de vermelding van een afwijkingsaanvraag krachtens artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en energiebeheersing alsook van de redenen die tot staving ervan worden ingeroepen; ".
Punten 5�, 6� en 7� van deze bepaling worden respectievelijk punten 6�, 7� en 8�.
� 6. Aan artikel 26, eerste lid van dezelfde ordonnantie, wordt het volgende punt toegevoegd :
" 7� in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7� en 8� van deze bepaling worden respectievelijk punten 8� en 9�.
� 7. Artikel 37 van dezelfde ordonnantie wordt als volgt gewijzigd.
a) Aan het tweede lid wordt de volgende bepaling toegevoegd :
" 7� in voorkomend geval, de gedetailleerde en nauwkeurige beschrijving en beoordeling van de redenen die een afwijking krachtens artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen; ".
Punten 7� en 8� van deze bepaling worden respectievelijk punten 8� en 9�.
b) Er wordt een nieuw derde lid toegevoegd dat als volgt luidt : " Conform artikel 2.3.54, � 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het in het vorige lid bedoelde effectenrapport worden opgemaakt door een daartoe erkende persoon. ".
```

### brussels-air-climate-energy-code-2013 p-5369be22c8aada4a914f7689 (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Het huidige derde lid wordt het vierde lid.
� 8. Aan artikel 48, � 1, van dezelfde ordonnantie wordt een nieuw tweede lid toegevoegd dat als volgt luidt :
" Indien de aanvraag een afwijking krachtens artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing behelst, bevat ze ook een effectenrapport opgemaakt door een daartoe erkende of geregistreerde persoon. Conform artikel 2.3.54, � 4, van het Brussels Wetboek voor Lucht, Klimaat en Energiebeheersing en als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet het effectenrapport worden opgesteld door een te dien einde geregistreerd of erkend persoon. Dat effectenrapport bevat een gedetailleerde en nauwkeurige beschrijving van de redenen die deze afwijking rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. ".
Het huidige tweede lid wordt het derde lid.
� 9. Artikel 62 van dezelfde ordonnantie wordt als volgt gewijzigd.
� 3, eerste lid, wordt als volgt aangevuld :
" 4� in voorkomend geval, een evaluatie opgemaakt door een daartoe erkende of geregistreerde persoon dat een gedetailleerde en nauwkeurige beschrijving bevat van de redenen die een afwijking krachtens artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing rechtvaardigen, van haar gevolgen voor het milieu en de mobiliteit en van de maatregelen om ze te vermijden, te verwijderen of te verminderen. Als de aanvraag een afwijking behelst die verband houdt met meer dan tien bijkomende plaatsen, moet de effectenevaluatie worden opgesteld door een te dien einde geregistreerd of erkend persoon. ".
De tweede zin van � 6, eerste lid, wordt als volgt aangevuld : " en zich, in voorkomend geval, uitspreken over de rechtvaardiging van het aantal parkeerplaatsen toegestaan in toepassing van artikel 2.3.54, � 4 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing in afwijking van artikelen 2.3.53 en 2.3.54, �� 1 tot 3 van datzelfde Wetboek. ".
� 6 wordt aangevuld met een nieuw tweede lid dat als volgt luidt : " Onverminderd artikel 13ter, � 2 weigert de bevoegde overheid deels de verlenging voor het gedeelte van de milieuvergunning dat betrekking heeft op overtollige parkeerplaatsen in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing. ".
De tweede zin van � 6, tweede lid (nieuw derde lid) wordt als volgt aangevuld :
" In zover ze verband houdt met het gedeelte van de milieuvergunning dat betrekking heeft op parkeerplaatsen die de normen vastgelegd in artikelen 2.3.53 en 2.3.54, �� 1 tot 3 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing overschrijden, wordt de vergunning verlengd volgens de voorwaarden die in de verlengingsaanvraag zijn vermeld, onverminderd artikel 13ter, � 2. ".
HOOFDSTUK 2. - Wijzigingen van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu
```

### brussels-air-climate-energy-code-2013 p-c0d15aa179e2104c5b1ce900 (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.1.2.� 1. In artikel 2 van de ordonnantie van 25 maart 1999 betreffende de opsporing, de vaststelling, de vervolging en de bestraffing van misdrijven inzake leefmilieu worden de volgende wijzigingen aangebracht :
1� punt 4� wordt als volgt vervangen : " 4� het Brussels Wetboek van lucht, klimaat en energiebeheersing ";
2� punt 19� wordt opgeheven;
3� punt 20� wordt opgeheven;
4� punten 21�, 22�, 23�, 24�, 25�, 26�, 27�, 28� en 29� worden respectievelijk punten 19�, 20�, 21�, 22�, 23�, 24�, 25�, 26� en 27�.
� 2. In artikel 4 van dezelfde ordonnantie worden de woorden " en van hoofdstuk 1 van titel 2 van boek 2 van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing " toegevoegd na de woorden " de wet van 26 maart 1971 op de bescherming van de grondwateren ".
� 3. In artikel 32, 1�, van dezelfde ordonnantie worden de woorden " de ordonnantie van 25 maart 1999 betreffende de beoordeling en de verbetering van de luchtkwaliteit " vervangen door de woorden " het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing ".
� 4. Artikel 32, 13�, van dezelfde ordonnantie wordt vervangen als volgt :
" 13� in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat de wijziging te betekenen van de aangever, EPB-adviseur of architect overeenkomstig de voorschriften van artikel 2.2.9 � 2;
b) als architect de verplichtingen waarin artikel 2.2.10 voorziet of die vastgelegd werden door de Regering krachtens artikel 2.2.10 niet nakomt;
c) als aangever de verplichtingen opgelegd door artikel 2.2.9, � 4 en artikel 2.2.10, � 6 niet nakomt. ".
� 5. Artikel 33, 14�, van dezelfde ordonnantie wordt als volgt vervangen :
" 14� in de zin van het Brussels Wetboek van Lucht, Klimaat en Energiebeheersing, hij die :
a) als aangever nalaat een EPB-adviseur aan te wijzen overeenkomstig het voorschrift van artikel 2.2.9, � 1;
b) als aangever de kennisgeving van het begin van de werkzaamheden niet bezorgt overeenkomstig de voorschriften van artikel 2.2.8;
c) als architect of aangever respectievelijk het rekenbestand of de EPB-aangifte niet bezorgt in de vormen en binnen de termijnen voorzien in artikel 2.2.11;
d) als de persoon die de verplichtingen volgens de voorwaarden vastgesteld door de Regering krachtens artikel 2.2.17 niet naleeft;
e) zijnde onderworpen aan de erkenning bedoeld in artikel 2.5.1. zonder erkenning werkt;
f) zijnde onderworpen aan de verplichting opgelegd in artikel 2.2.14, � 1, 1� deze niet naleeft;
```

### brussels-air-climate-energy-code-2013 p-5312be34b6f182cdafe1106a (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.50. � 1. De Regering definieert milieuprestatie-eisen die van toepassing zijn voor de aan te kopen of te leasen voertuigen van natuurlijke of rechtspersonen die op het grondgebied van het Gewest ��n of meer van de volgende activiteiten uitoefenen :
1� een taxidienst;
2� een dienst voor het verhuren van voertuigen met of zonder chauffeur of voor autodelen;
3� een toeristische busdienst.
� 2. De Regering kan premies toekennen om de aankoop van voertuigen die beantwoorden aan de milieudoelstellingen gedefinieerd krachtens � 1 aan te moedigen.
HOOFDSTUK 3. - Parkings buiten de openbare weg
Afdeling 1. - Algemeenheden
```

### brussels-air-climate-energy-code-2013 p-9548939a016bd318fac66902 (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.51. Met het oog op de toepassing van dit hoofdstuk, verstaat men onder :
1� " Aanvraag " : een aanvraag om milieuvergunning in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen, een aanvraag om milieucertificaat in de zin van artikel 8 van dezelfde ordonnantie of een aanvraag tot verlenging van een milieuvergunning in de zin van artikel 62 van dezelfde ordonnantie;
2� " Aanvrager " : elke publieke of priv�persoon die een aanvraag indient;
3� " Parkeerplaats " : een plaats buiten de openbare weg voor het stationeren van een autovoertuig op twee tot vier wielen en waarvan de toegang voorbehouden is aan sommige gebruikers, in tegenstelling tot de openbare parking;
4� " Overtollige parkeerplaats " : een parkeerplaats zoals gedefinieerd in punt 3� die het aantal toegestane plaatsen, zoals bepaald krachtens de artikelen 2.3.53 en 2.3.54, met inbegrip van � 4 van artikel 2.3.54 overschrijdt;
5� " Woning " : geheel van lokalen bestemd voor bewoning, die samen een wooneenheid vormen;
6� " Parking " : elke ingedeelde inrichting in de zin van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen die parkeerplaatsen of overtollige parkeerplaatsen behelst in de zin van punten 3� en 4� van onderhavig artikel;
7� " Openbare parking " : elke parking die, gratis of tegen betaling, toegankelijk is voor het publiek en die voldoet aan de voorwaarden van de ordonnantie van 22 januari 2009 houdende de organisatie van het parkeerbeleid en de oprichting van het Brussels Hoofdstedelijk Parkeeragentschap, of als dusdanig erkend is in de milieuvergunning waaraan ze onderworpen is, met inbegrip van die welke aan het Gewest of elke andere publiekrechtelijke rechtspersoon toebehoren, met inbegrip van de transitparkings;
8� " Milieuvergunning " of " milieucertificaat " : de vergunning of het certificaat uitgereikt met toepassing van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen;
9� " Vloeroppervlakte " : som van de overdekte vloeren met een vrije hoogte van minstens 2,20 meter in alle lokalen, met uitsluiting van de lokalen gelegen onder het terreinniveau die voor parkeerplaatsen, kelders, technische voorzieningen en opslagplaatsen bestemd zijn;
10� " Dienstvoertuig " : voertuig bestemd voor leveringen of diensten of een ander voertuig nodig voor de technische activiteiten van een onderneming, met uitsluiting van dienstwagens met chauffeur en van de ter beschikking van het personeel gestelde wagens, zoals de bedrijfswagens.
Afdeling 2. - Toepassingsgebied
```

### brussels-air-climate-energy-code-2013 p-9c63b938fd01460c91772054 (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.52.� 1. De bepalingen van dit hoofdstuk zijn van toepassing op de aan te leggen parkings in het Brussels Hoofdstedelijk Gewest, evenals op de bestaande parkings die minstens drie overtollige plaatsen tellen in de zin van de artikel 2.3.51, 4�.
� 2. Het aantal toegestane parkeerplaatsen in een parking wordt bepaald volgens de regels waarin voorzien in de artikelen 2.3.53 en 2.3.54 rekening houdend met :
- enerzijds, de bereikbaarheidszone gedefinieerd in artikel 2.3.53 waarin het gebouw of deel van het gebouw gelegen is dat de inrichting moet bedienen waarvoor een milieuvergunning, een milieucertificaat of een verlenging van milieuvergunning wordt aangevraagd;
- en anderzijds, de vloeroppervlakte van dat gebouw of deel van gebouw.
� 3. Die bepalingen zijn echter niet van toepassing :
1� op de parkeerplaatsen bestemd voor een woonfunctie;
2� op de parkeerplaatsen die fungeren als publieke parking;
3� op de parkeerplaatsen die exclusief bestemd zijn voor ambachts-, nijverheids-, logistieke, opslagactiviteiten of voor activiteiten voor de vervaardiging van materi�le diensten, voor handelszaken, voor groothandel, voor grote speciaalzaken, voor voorzieningen van collectief belang of van openbare dienst en voor hotelinrichtingen. Al deze begrippen moeten worden verstaan in de zin van het Gewestelijk Bestemmingsplan;
4� op de parkeerplaatsen die exclusief bestemd zijn voor taxidiensten zoals gedefinieerd onder artikel 2, 1� van de ordonnantie van 27 april 1995 betreffende de taxidiensten, voor de diensten voor het verhuren van voertuigen met chauffeur of voor een autodeeldienst. In voorkomend geval, zal de aanvrager, in zijn aanvraag, het aantal parkeerplaatsen vermelden die voor deze functies gebruikt moeten worden.
De Regering kan een begeleidingsdienst aanstellen voor aanvragers die al hun parkeerplaatsen of een deel daarvan wensen te herbestemmen als parkeerplaatsen bestemd voor een woonfunctie, openbare parking in de zin van artikel 2.3.51, 7� of andere bestemmingen dan parkeerplaatsen voor voertuigen.
Om de vergunningsaanvrager te garanderen dat hij zich slechts tot ��n instantie moet richten tijdens de aanvraagprocedure van de milieuvergunning, zal [1 Leefmilieu Brussel]1 de contactinstantie voor de aanvrager zijn voor alles wat die milieuvergunning betreft (van de aanvraag van de vergunning tot de aflevering ervan). Deze opdracht zal worden uitgevoerd met de steun van het Parkeeragentschap voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parking ".
Na de aflevering van de vergunning zal het Parkeeragentschap de taak hebben om voor de milieuvergunningshouder de instantie te worden voor wat de aspecten betreft die betrekking hebben op de terbeschikkingstelling van parkeerplaatsen als " openbare parkings " (eventuele bijstand, controle van de naleving van de voorwaarden verbonden aan de toekenning van het label " openbaar gebouw ", bijwerking van het kadaster, eventuele exploitatie van plaatsen enz.).
Op verzoek van de milieuvergunningshouder zal het Parkeeragentschap het beheer van de overtollige parkeerplaatsen in de zin van artikel 2.3.51,4� met een herbestemming als openbare parking in de zin van artikel 2.3.51, 7� op zich kunnen nemen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
Afdeling 3. - Aantal toegestane parkeerplaatsen
```

### brussels-air-climate-energy-code-2013 p-e429e9799c94a226938d932b (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.54. � 1. Onverminderd � 4 van onderhavig artikel, laat een milieucertificaat, een milieuvergunning of een verlenging van milieuvergunning maximum het volgend aantal parkeerplaatsen bij gebouwen of delen van gebouwen toe :
1� voor de gebouwen gelegen in zone A : 2 parkeerplaatsen voor de eerste schijf van 250 m2 vloeroppervlakte plus 1 parkeerplaats per bijkomende schijf van 200 m2 vloeroppervlakte;
2� voor de gebouwen gelegen in zone B : 1 parkeerplaats per schijf van 100 m2 vloeroppervlakte;
3� voor de gebouwen gelegen in zone C : 1 parkeerplaats per schijf van 60 m2 vloeroppervlakte.
� 2. Het aantal toegestane parkeerplaatsen dat overeenkomstig de vorige paragraaf wordt bepaald, wordt naar de hogere eenheid afgerond.
� 3. Het aantal toegestane parkeerplaatsen wordt bepaald rekening houdend met het gebied waarin het gebouw of deel van het gebouw zich bevindt op het ogenblik dat de vergunningsaanvraag wordt ingediend. De wijziging van de gebieden in de loop van de daaropvolgende jaren doet geen afbreuk aan de geldigheid van de lopende milieuvergunning.
� 4. In afwijking van �� 1 tot 3 van onderhavig artikel, mag de bevoegde overheid, op verzoek van de aanvrager, een milieucertificaat of een milieuvergunning of een verlenging van milieuvergunning uitreiken die een hoger aantal parkeerplaatsen toestaat dan dat wat voortvloeit uit de toepassing van �� 1 en 3. In dat geval, worden de parkeerplaatsen niet beschouwd als overtollige parkeerplaatsen.
Deze afwijking mag slechts worden verleend als ze afdoende gerechtvaardigd is door de noodzaak om over bijkomende plaatsen te beschikken voor de dienstvoertuigen, de bezoekers of de klanten, door de economische of sociale noodwendigheden eigen aan de beoogde activiteit in het gebouw of deel van het gebouw dat door de parking bediend wordt of door zijn beperkte bereikbaarheid gelet op de algemene kenmerken van de zone, gedefinieerd in toepassing van artikel 2.3.53 van onderhavig Wetboek, waarin dat gebouw of deel van gebouw gelegen is.
Indien die afwijking verband houdt met een overschrijding van meer dan tien bijkomende plaatsen ten opzichte van het aantal dat voortvloeit uit de toepassing van � 1 tot � 3, voegt de aanvrager die om een dergelijke afwijking verzoekt, bij zijn aanvraag van milieucertificaat of -vergunning een raming van de impact van de gevraagde overschrijding op het milieu.
Deze beoordeling wordt onafhankelijk opgemaakt door een daartoe geregistreerde of erkende persoon, in overeenstemming met titel 5.
De houders van de erkenning die vereist is om een effectenbeoordeling uit te voeren, worden geacht erkend of geregistreerd te zijn met toepassing van deze bepaling.
De kosten van de effectenbeoordeling vallen ten laste van de aanvrager.
Afdeling 4. - Milieubelasting
```

### brussels-air-climate-energy-code-2013 p-97c4c86e8bb8712b1f6f278e (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.55. � 1. Er bestaat een jaarlijkse belasting, " milieubelasting " genoemd, verschuldigd door de houders van de milieuvergunningen die, bij een aanvraag tot verlenging krachtens artikel 62 van de verordening van 5 juni 1997 betreffende de milieuvergunningen of van een nieuwe vergunning voor een bestaande installatie die voordien toegestaan was overeenkomstig artikel 13ter, � 2 of � 3 van dezelfde ordonnantie, ervoor gekozen hebben ��n of meer overtollige parkeerplaatsen te behouden, alsook door de personen die dergelijke plaatsen zonder vergunning of in strijd met de voorwaarden van hun milieuvergunning behouden of ingericht hebben.
� 2. Deze belasting is verschuldigd op 1 januari van het jaar volgend op het ogenblik van de beslissing tot verlenging of vernieuwing van de milieuvergunning waarbij de schuldenaar heeft gekozen voor de toepassing van artikel 13ter, � 2 of � 3, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen.
De belasting is ook verschuldigd op 1 januari van het jaar volgend op de verjaardag van de verlenging of de uitreiking van een nieuwe milieuvergunning die aanleiding gaf tot de belasting die in het vorige lid vermeld wordt.
```

### brussels-air-climate-energy-code-2013 p-4f38ddc269d0f31c37a106d9 (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.56. De schuldenaars van de milieubelasting zijn de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 1� en 2�, en vanaf 1 januari 2022 die bedoeld in artikel 2.3.54, � 1, 3�. Die houders zijn zowel de natuurlijke als de privaat- of publiekrechtelijke rechtspersonen die de milieuvergunning voor zichzelf gevraagd en verkregen hebben als de overnemers van dergelijke vergunning, voor zover de overname conform artikel 63, � 1, 6�, van de ordonnantie van 5 juni 1997 betreffende de milieuvergunningen gebeurd is.
Indien meerdere personen samen houder zijn van een milieuvergunning, zal de milieubelasting hoofdelijk en ondeelbaar aan elk van hen opgelegd worden.
Het basisbedrag van de milieubelasting is vastgesteld op :
a) 450 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 1� ;
b) 350 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 2� ;
c) 250 euro voor de houders van een milieuvergunning bedoeld in artikel 2.3.54, � 1, 3�.
Die basisbedragen worden jaarlijks, op 1 januari, aangepast aan het indexcijfer der consumptieprijzen van het Koninkrijk van de maand december van het voorafgaande jaar.
De milieubelasting voor het eerste volledige jaar waarin ��n of meer overtollige parkeerplaatsen behouden worden, is gelijk aan het basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen.
Voor de volgende jaren, wordt het basisbedrag jaarlijks met 10 % vermeerderd tijdens de geldigheidsduur van de milieuvergunning waarin de parkeerplaatsen worden toegestaan. Die verhoging wordt van jaar tot jaar gecumuleerd en dat gedurende een periode van 15 jaar. De milieubelasting voor deze jaren is gelijk aan het vermeerderde basisbedrag vermenigvuldigd met het aantal overtollige parkeerplaatsen.
```

### brussels-air-climate-energy-code-2013 p-0adc82dcd5a69454e34f92e1 (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 2.3.57.De milieubelasting wordt jaarlijks ge�nd via een kohier dat op basis van de gegevens van [1 Leefmilieu Brussel]1 opgesteld en uitvoerbaar verklaard wordt.
Deze door [1 Leefmilieu Brussel]1 geleverde gegevens worden ook bezorgd aan het Parkeeragentschap en aan het Ministerie van het Brussels Hoofdstedelijk Gewest.
Het Ministerie van het Brussels Hoofdstedelijk Gewest stuurt elk jaar een aanslagbiljet naar de schuldenaars met vermelding van de indieningstermijn voor de vordering bedoeld in artikel 2.3.60 en de mogelijkheid om een vraag bedoeld in artikel 2.3.61, � 2 in te dienen.
----------
(1)<ORD 2018-05-03/03, art. 3, 010; Inwerkingtreding : 24-05-2018>
```

### brussels-air-climate-energy-code-2013 p-8230b467ff4b6eb6a6b4466e (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.3.1.� 1. Artikel 2.2.3, artikelen 2.2.5 tot 2.2.11 en artikel 2.2.13, � 1 zijn niet van toepassing op de aanvragen ingediend v��r de inwerkingtreding van deze artikelen of afdelingen, zoals zal worden bepaald door de Regering.
� 2. Artikel 2.2.13, � 2 is van toepassing :
1� op de overeenkomsten gesloten na de inwerkingtreding van deze bepaling;
2� op de openbare verkopen waarvan de verkoopvoorwaarden worden bepaald na de inwerkingtreding van deze bepaling en op voorwaarde dat de eerste zitting ten minste veertig dagen na de inwerkingtreding van deze bepaling plaatsvindt.
� 3. Artikelen 2.3.51 tot 2.3.62 en paragrafen 4 tot 9 van artikel 4.1.1 zijn slechts van toepassing op de aanvragen van milieuvergunning of -certificaat of op de aanvragen tot verlenging van vergunning waarvan de datum van het indieningsattest dat aan de aanvrager uitgereikt werd, na hun inwerkingtreding valt.
[1 � 4. De artikelen 33 en 34, f) van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van de gebouwen blijven van toepassing zolang de artikelen 20 en 21 van dezelfde ordonnantie van kracht zijn.
De punten h) en l) van artikel 34 van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing zolang respectievelijk de artikelen 25 en 26 van dezelfde ordonnantie van kracht zijn.
De definities in artikel 3 van de voornoemde ordonnantie van 7 juni 2007, evenals de artikelen 4 en 5, blijven van toepassing op bepalingen van dezelfde ordonnantie die nog van kracht zijn.
� 5. De artikelen 11 tot en met 16, 30, 33 en 34, a), b), c), d), e), j) en m) van de voornoemde ordonnantie van 7 juni 2007 blijven van toepassing voor de aanvragen zoals bedoeld in artikel 3, 15� en ingediend v��r de dag van de inwerkingtreding van artikel 4.2.2 van dit wetboek.
� 6. De artikelen van de voornoemde ordonnantie van 7 juni 2007, bedoeld in de paragrafen 4 en 5, zijn onderworpen aan het Wetboek van inspectie, preventie, vaststelling en bestraffing van milieumisdrijven, en milieuaansprakelijkheid.
� 7. De artikelen 2.5.2, 2.5.3, 2.5.4 en 2.5.5. van dit wetboek zijn van toepassing op personen onderworpen aan de toekenning van een erkenning op grond van de bepalingen van de voornoemde ordonnantie van 7 juni 2007 die nog van kracht zijn.]1
----------
(1)<ORD 2015-12-18/51, art. 17, 004; Inwerkingtreding : 23-01-2016>
TITEL 4. - Inwerkingtreding
```

### brussels-air-climate-energy-code-2013 p-cc6b6b5e6ab53b9cbd7c32c8 (cited by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.4.1.(vroeger artikel 4.4.2)
De Regering bepaalt de datum waarop de bepalingen van boek 2 in werking treden. Artikel 4.2.4. treedt in werking samen met de bepaling van boek 2, titel 3. De Regering bepaalt ook de datum van inwerkingtreding van artikelen 4.1.2, � 1, 2�, � 2, � 4, � 5, � 6, en 4.2.2.
(NOTA : Inwerkingtreding van art. 2.3.51 tot en met 2.3.61 en 2.5.1 vastgesteld op 05-02-2014, door BESL 2014-01-16/14, art. 13)
(NOTA : Inwerkingtreding van art. 2.1.1 tem 2.2.12, 2.2.13, � 1, 2.2.18, 2.5.1 tem 2.5.5, 2.6.1, 2.6.4, 2.6.5, 4.1.2, � 1, 2�, 4.1.2, � 2, 4.1.2, � 4, 4.1.2, � 5 en bijlagen 2.1 en 2.2 vastgesteld op 01-01-2015, door BESL 2014-04-03/35, art. 37, L1)
(NOTA : Inwerkingtreding van Artikel 4.2.2 vastgesteld op 01-01-2015, , behalve wat de volgende artikelen van de ordonnantie van 7 juni 2007 betreffende de energieprestatie en het binnenklimaat van gebouwen betreft :
1� artikelen 18, �� 2 tem 5, 25 en 26;
2� artikelen 19, 20, 21 en 32,
door BESL 2014-04-03/35, art. 37, L2)
(NOTA : Inwerkingtreding van artikel 2.5.6 vastgesteld op 30-05-2014 door BESL 2014-04-24/36, art. 20)
(NOTA : Inwerkingtreding van art. 2.4.5 en 2.4.7 vastgesteld op 01-08-2014 door BESL 2014-05-15/60, art. 16)
(NOTA : Inwerkingtreding van art. 2.2.13, � 2 en � 4; 2.2.14, � 1 en � 3 vastgesteld op 01-01-2017 door BESL 2016-10-06/14, art. 50, eerste lid)
(NOTA : Inwerkingtreding van art. 2.2.13, � 3 en 2.2.14, � 2 vastgesteld op 01-07-2015 door BESL 2016-10-06/14, art. 50, tweede lid)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-01-2017 - in wat betreft art. 18, �� 2 tot en met 5; 25 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 1�)
(NOTA : Inwerkingtreding van art. 4.2.2 vastgesteld op 01-07-2015 - in wat betreft art. 26 van ORD 2007-06-07/70 - door BESL 2016-10-06/14, art. 50, derde lid, 2�)
(NOTA : Inwerkingtreding van artikelen 2.2.21 tot 2.2.25 ; 2.4.3 ; 2.6.3 ; 2.6.6 vastgesteld op 01-07-2019 door BESL 2018-06-14/19, art. 27)
(NOTA : Inwerkingtreding van artikelen 2.2.15 ; 2.2.16 ; 2.6.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/15, art. 7.3.2, voor wat artikelen 20 en 21 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)
(NOTA : Inwerkingtreding van artikel 4.2.2 vastgesteld op 01-01-2019 door BESL 2018-06-21/16, art. 6.2.2, voor wat artikelen 32 en 19 van de ordonnantie van 7 juni 2007 houdende de energieprestatie en het binnenklimaat van gebouwen betreft.)TITEL 5. - Algemene co�rdinatie
```

### brussels-air-climate-energy-code-2013 p-21e0361630066555ee7d9d86 (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.5.1. � 1. De Regering kan de bepalingen co�rdineren van onderhavig Wetboek met de bepalingen die ze uitdrukkelijk of impliciet zouden hebben gewijzigd.
� 2. Daartoe kan zij :
1� de volgorde, de nummering en, meer in het algemeen, de voorstelling van de te co�rdineren bepalingen wijzigen;
2� de verwijzingen opgenomen in de te co�rdineren bepalingen wijzigen teneinde ze overeen te laten stemmen met de nieuwe nummering;
3� de redactie van de te co�rdineren bepalingen wijzigen ten einde de overeenstemming ervan te verzekeren en de terminologie ervan eenvormig te maken zonder dat afbreuk kan worden gedaan aan de beginselen ingeschreven in deze bepalingen;
4� de voorstelling aanpassen van de verwijzingen naar de bepalingen opgenomen in de co�rdinatie door andere bepalingen die er niet in opgenomen zijn.
```

### brussels-air-climate-energy-code-2013 p-4c6b368c2336eddcb6e1385f (context by lk-d5db7dd0-bca5-4dee-ba8f-707ea9123bae)

```text
Art. 4.2.4. De ordonnantie van 14 mei 2009 betreffende de vervoerplannen wordt opgeheven.
TITEL 3. - Overgangsbepalingen
```

### brussels-renovation-premiums-annex-1-2023 p-4548109c36c51c3e53cc2d76 (cited by lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
Art. 10. Mesures d’une durée inférieure ou égale à sept jours Art. 10. Metingen die minder dan of gelijk aan zeven dagen duren
L’appareil de mesure doit être calibré au début et à la fin de chaque Bij het begin en aan het einde van elke meting moet het meettoestel
mesure avec le même calibreur acoustique. Si, en fin de mesure, la met dezelfde ijkbron worden geijkt. Als de ijkwaarde aan het einde van
valeur de calibration est différente de plus de 0,5 dB à celle du début de de meting met meer dan 0,5 dB verschilt van die bij het begin van de
mesure, les mesures doivent être invalidées. meting, moeten de metingen ongeldig worden verklaard.
```

### brussels-renovation-premiums-annex-1-2023 p-23eb08420d3c2015cd3e38fa (cited by lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
Art. 11. Mesures d’une durée supérieure à sept jours Art. 11. Metingen die langer dan zeven dagen duren
L’appareil de mesure doit être calibré au début des mesures avec un Bij het begin van de metingen wordt het meettoestel met behulp van
calibreur acoustique. een akoestische ijkbron geijkt.
Le bon fonctionnement de l’appareil de mesure est vérifié au moins De goede werking van het meettoestel wordt minstens éénmaal per
une fois par semaine. Cette vérification peut être automatique. week gecontroleerd. Deze controle kan automatisch gebeuren.
```

### brussels-renovation-premiums-annex-1-2023 p-3ccc136c15c4dd7c63decf45 (context by lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
Art. 16. Dans l’article 1, 1°, de l’arrêté du Gouvernement de la Art. 16. In artikel 1, 1°, van het besluit van de Brusselse Hoofdste-
Région de Bruxelles-Capitale du 27 mai 1999 relatif à la lutte contre le delijke regering van 27 mei 1999 betreffende de bestrijding van
bruit généré par le trafic aérien, les termes « niveau de pression geluidshinder voortgebracht door het luchtverkeer worden de termen
acoustique exprimé en dB(A) qui est censé produire la même exposition “het geluidsdrukniveau, uitgedrukt in dB(A), dat wordt verondersteld
au bruit qu’un bruit fluctuant pendant l’intervalle de mesure T, tel que dezelfde geluidsbelasting te veroorzaken als een fluctuerend geluid
défini à l’article 1er, 2°, de l’arrêté du Gouvernement de la Région de gedurende de meetduur T zoals bepaald in artikel 1, 2[00cb][009a], van
Bruxelles-Capitale du 2 juillet 1998 fixant la méthode de contrôle et les het besluit van de Brusselse Hoofdstedelijke Regering van 2 juli 1998 tot
conditions de mesure de bruit; » sont remplacés par « niveau de vaststelling van de controlemethode en omstandigheden voor geluids-
pression acoustique exprimé en dB(A) tel que défini à l’article 1er, 5°, de metingen” vervangen door “het geluidsdrukniveau, uitgedrukt in
l’arrêté du Gouvernement de la Région de Bruxelles-Capitale du dB(A), zoals gedefinieerd in artikel 1, 5°, van het besluit van de
1 décembre 2022 fixant la méthode de contrôle et les conditions de Brusselse Hoofdstedelijke Regering van 1 december 2022 tot vaststel-
mesure de bruit ». ling van de controlemethode en omstandigheden voor geluidsmetin-
gen”.
```

### brussels-renovation-premiums-annex-1-2023 p-7da8192aa31604fe7af1cf94 (context by lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
Art. 24. L’arrêté du Gouvernement de la Région de Bruxelles- Art. 24. Het besluit van de Brusselse Hoofdstedelijke Regering van
Capitale du 21 novembre 2002 fixant la méthode de contrôle et les 21 november 2002 tot vaststelling van de controlemethode en omstan-
conditions de mesure de bruit est abrogé. digheden voor geluidsmetingen wordt opgeheven.
```

### brussels-renovation-premiums-annex-1-2023 p-45aadfcf05974237cdf56ff7 (cited by lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
Art. 25. Le Gouvernement fixe la date d’entrée en vigueur du Art. 25. De Regering legt de datum van inwerkingtreding van dit
présent arrêté. besluit vast.
Un avis mentionnant l’entrée en vigueur du présent arrêté est publié Een bericht met vermelding van de inwerkingtreding van dit besluit
au Moniteur Belge. wordt gepubliceerd in het Belgisch Staatsblad.
```

### brussels-renovation-premiums-annex-1-2023 p-a5ff236877c8af4ef25ac4e4 (context by lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7)

```text
Art. 26. Le Ministre de l’Environnement est chargé de l’exécution du Art. 26. De minister van Leefmilieu is belast met de uitvoering van
présent arrêté. dit besluit.
Bruxelles, le 1er décembre 2022. Brussel, 1 december 2022.
Pour le Gouvernement de la Région de Bruxelles-Capitale : Voor de Brusselse Hoofdstedelijke Regering :
Le Ministre-Président De Minister-President
du Gouvernement de la Région de Bruxelles-Capitale, van de Brusselse Hoofdstedelijke Regering,
R. VERVOORT R. VERVOORT
Le Ministre de la Transition climatique, de l’Environnement, de De Minister bevoegd voor Klimaattransitie, Leefmilieu, Energie en
l’Energie et de la Démocratie participative, Participatieve Democratie,
A. MARON A. MARON
*
REGION DE BRUXELLES-CAPITALE BRUSSELS HOOFDSTEDELIJK GEWEST
[C − 2023/30167] [C − 2023/30167]
19 DECEMBRE 2022. — Arrêté ministériel modifiant l’arrêté minis- 19 DECEMBER 2022. — Ministerieel besluit tot wijziging van het
tériel portant exécution de l’arrêté du Gouvernement de la Région ministerieel besluit houdende de uitvoering van het besluit van de
de Bruxelles-Capitale du 31 mars 2022 relatif à l’octroi de primes à Brusselse Hoofdstedelijke Regering van 31 maart 2022 betreffende
l’amélioration de l’habitat de toekenning van premies voor de verbetering van het woonmi-
lieu
Le Ministre-Président du Gouvernement de la Région de De Minister-President van de Brusselse Hoofdstedelijke Rege-
Bruxelles-Capitale chargé de la Rénovation urbaine, ring, bevoegd voor Stadsvernieuwing,
```

