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
  "seconds": 11.4,
  "detail": "run by the remote factory executor at 84cf77dfe8ae100efb9d94d78d69e666cd0df68c"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 3.6,
  "detail": "run by the remote factory executor at 84cf77dfe8ae100efb9d94d78d69e666cd0df68c"
 }
]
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

## lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7

- inputSha256: `f527381f7586a085a0e0701d6d7599ad7db329c2eb3fc08eecca83e4c0477189`
- dependencyDigests: `{}`
- passages: brussels-renovation-premiums-annex-1-2023/p-5f6021e49340f3b85d0319a1 (context), brussels-renovation-premiums-annex-1-2023/p-599b795587c4a2d63f1400a4 (cited), brussels-renovation-premiums-annex-1-2023/p-4548109c36c51c3e53cc2d76 (cited), brussels-renovation-premiums-annex-1-2023/p-23eb08420d3c2015cd3e38fa (cited), brussels-renovation-premiums-annex-1-2023/p-4101a110fb2b95b090fe8e65 (context), brussels-renovation-premiums-annex-1-2023/p-d45ed5205f6209f3f536e0f6 (context), brussels-renovation-premiums-annex-1-2023/p-60508cde33a6aabe8cd50e31 (cited), brussels-renovation-premiums-annex-1-2023/p-3ccc136c15c4dd7c63decf45 (context), brussels-renovation-premiums-annex-1-2023/p-7da8192aa31604fe7af1cf94 (context), brussels-renovation-premiums-annex-1-2023/p-45aadfcf05974237cdf56ff7 (cited), brussels-renovation-premiums-annex-1-2023/p-a5ff236877c8af4ef25ac4e4 (context)

```json
{"schemaVersion":"1.1.0","id":"lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7","kind":"obligation","title":"Brussels noise measurement decree of 1 December 2022 arts. 9-11: noise is measured with a sound level meter meeting class 1 of IEC 61672-1 and a class 1 acoustic calibrator (IEC 60942-1), both checked at least every two years by an approved body issuing written proof; for measurements of up to seven days the meter is calibrated at the start and end with the same calibrator and the measurements are invalid if the two values differ by more than 0.5 dB; for longer measurements it is calibrated at the start and checked at least weekly","jurisdiction":"BE-BRU","regulatoryIds":["REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"],"evidence":[{"id":"e1","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-599b795587c4a2d63f1400a4","quote":"Art. 9. L’appareil de mesure doit être conforme aux spécifications de Art. 9. De meetapparatuur moet voldoen aan de specificaties van\nla classe 1 de la norme IEC 61672-1, le cas échéant dans sa version et sa klasse 1 van de norm IEC 61672-1, indien van toepassing in de meest\ndénomination les plus récentes. recente versie en benaming.\nLe calibreur acoustique doit être conforme aux spécifications de la De akoestische ijkbron moet voldoen aan de specificaties van klasse\nclasse 1 de la norme IEC 60942-1, le cas échéant dans sa version et sa 1 van de norm IEC 60942-1, desgevallend in zijn recentste versie en\ndénomination les plus récentes. onder zijn recentste benaming.\nL’appareil de mesure et le calibreur acoustique doivent être contrôlés Het meettoestel en de akoestische ijkbron moeten ten minste om de\npar rapport aux spécifications des normes précitées au moins tous les twee jaar worden gecontroleerd met betrekking tot de specificaties van\ndeux ans par un organisme agréé qui délivre une preuve écrite de de bovenvermelde normen. Deze controle dient te gebeuren door een\ncontrôle. erkend organisme dat een schriftelijk controlebewijs aflevert."},{"id":"e2","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-4548109c36c51c3e53cc2d76","quote":"Art. 10. Mesures d’une durée inférieure ou égale à sept jours Art. 10. Metingen die minder dan of gelijk aan zeven dagen duren\nL’appareil de mesure doit être calibré au début et à la fin de chaque Bij het begin en aan het einde van elke meting moet het meettoestel\nmesure avec le même calibreur acoustique. Si, en fin de mesure, la met dezelfde ijkbron worden geijkt. Als de ijkwaarde aan het einde van\nvaleur de calibration est différente de plus de 0,5 dB à celle du début de de meting met meer dan 0,5 dB verschilt van die bij het begin van de\nmesure, les mesures doivent être invalidées. meting, moeten de metingen ongeldig worden verklaard."},{"id":"e3","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-23eb08420d3c2015cd3e38fa","quote":"Art. 11. Mesures d’une durée supérieure à sept jours Art. 11. Metingen die langer dan zeven dagen duren\nL’appareil de mesure doit être calibré au début des mesures avec un Bij het begin van de metingen wordt het meettoestel met behulp van\ncalibreur acoustique. een akoestische ijkbron geijkt.\nLe bon fonctionnement de l’appareil de mesure est vérifié au moins De goede werking van het meettoestel wordt minstens éénmaal per\nune fois par semaine. Cette vérification peut être automatique. week gecontroleerd. Deze controle kan automatisch gebeuren."},{"id":"e4","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-60508cde33a6aabe8cd50e31","quote":"4° la date du dernier contrôle des appareils de mesure réalisé par un 4° de datum van de laatste controle van de meettoestellen door een\norganisme agréé comme décrit à l’article 9 ; erkend organisme zoals beschreven in artikel 9;"},{"id":"e5","sourceId":"brussels-renovation-premiums-annex-1-2023","passageId":"p-45aadfcf05974237cdf56ff7","quote":"Art. 25. Le Gouvernement fixe la date d’entrée en vigueur du Art. 25. De Regering legt de datum van inwerkingtreding van dit\nprésent arrêté. besluit vast.\nUn avis mentionnant l’entrée en vigueur du présent arrêté est publié Een bericht met vermelding van de inwerkingtreding van dit besluit\nau Moniteur Belge. wordt gepubliceerd in het Belgisch Staatsblad."}],"actor":{"text":"Supervising agent or other person carrying out noise measurements under the decree in the Brussels-Capital Region.","evidenceIds":["e1"]},"action":{"text":"Use a class 1 sound level meter and class 1 acoustic calibrator, have them checked at least every two years by an approved body, calibrate before (and for short measurements after) each measurement, and state the date of the last check in the measurement report.","evidenceIds":["e1","e2","e3","e4"]},"conditions":[{"text":"Measurements lasting seven days or less: calibration at the start and at the end with the same calibrator.","evidenceIds":["e2"]},{"text":"Measurements lasting more than seven days: calibration at the start and a check of correct operation at least once a week, which may be automatic.","evidenceIds":["e3"]}],"exceptions":[{"text":"If the end calibration differs by more than 0.5 dB from the start value, the measurements must be invalidated.","evidenceIds":["e2"]}],"timing":[{"text":"The decree enters into force on a date fixed by the Government and announced in the Moniteur belge.","evidenceIds":["e5"]}],"quantities":[{"text":"Class 1 of IEC 61672-1 (meter) and of IEC 60942-1 (calibrator), latest version; periodic check at least every two years; tolerance 0.5 dB between start and end calibration.","evidenceIds":["e1","e2"]}],"limitations":["The archived source (SHA-256 d4957402…) is the whole Moniteur belge of 20 January 2023, edition 2, registered under the ID of the renovation-premium annex; the quoted act is one of several published in it. Extraction is Poppler layout text in which the French and Dutch columns are interleaved on the same lines, so quotations mix both languages; read the authentic publication.","Brussels Government decree of 1 December 2022 fixing the control method and conditions for noise measurements (replacing the decree of 21 November 2002, art. 24). Art. 25 leaves the entry-into-force date to the Government by notice in the Moniteur belge; that date, and any later amendment up to 9 December 2026, were not verified.","The decree regulates how supervising agents (Brussels Environment inspectors under the Code of 25 March 1999) measure noise; it sets no noise limits. Whether a given construction-site noise source (machines, installations, works hours) is subject to Brussels noise limits depends on other instruments not read here. A contractor can use the method to judge or contest a measurement report, but this is an inference.","Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."]}
```

## Passages

Each passage once. Evidence source hashes and empty fields are left out of the records above; `legal-review.py check` verifies the hashes.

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

