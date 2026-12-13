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
  "seconds": 16.3,
  "detail": "run by the remote factory executor at 9d36e91daf2f6ff499127cdc4880c79a9d39c4de"
 },
 {
  "command": "python3 scripts/legal-factory.py graph",
  "result": "PASS",
  "kind": "GRAPH",
  "seconds": 2.3,
  "detail": "run by the remote factory executor at 9d36e91daf2f6ff499127cdc4880c79a9d39c4de"
 }
]
```

## lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7

- inputSha256: `f527381f7586a085a0e0701d6d7599ad7db329c2eb3fc08eecca83e4c0477189`
- dependencyDigests: `{}`

```json
{
 "schemaVersion": "1.1.0",
 "id": "lk-e546e0a5-1212-46c9-aa62-e0a6f9c7c2f7",
 "kind": "obligation",
 "title": "Brussels noise measurement decree of 1 December 2022 arts. 9-11: noise is measured with a sound level meter meeting class 1 of IEC 61672-1 and a class 1 acoustic calibrator (IEC 60942-1), both checked at least every two years by an approved body issuing written proof; for measurements of up to seven days the meter is calibrated at the start and end with the same calibrator and the measurements are invalid if the two values differ by more than 0.5 dB; for longer measurements it is calibrated at the start and checked at least weekly",
 "jurisdiction": "BE-BRU",
 "regulatoryIds": [
  "REG-bc1cc87f-bd32-45b6-8923-1029dd054ccc"
 ],
 "evidence": [
  {
   "id": "e1",
   "sourceId": "brussels-renovation-premiums-annex-1-2023",
   "sourceSha256": "d4957402410658c54e46036b13272fecccf0e3e10407b6f148ac1b6d825fa4b9",
   "passageId": "p-599b795587c4a2d63f1400a4",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 9. L’appareil de mesure doit être conforme aux spécifications de Art. 9. De meetapparatuur moet voldoen aan de specificaties van\nla classe 1 de la norme IEC 61672-1, le cas échéant dans sa version et sa klasse 1 van de norm IEC 61672-1, indien van toepassing in de meest\ndénomination les plus récentes. recente versie en benaming.\nLe calibreur acoustique doit être conforme aux spécifications de la De akoestische ijkbron moet voldoen aan de specificaties van klasse\nclasse 1 de la norme IEC 60942-1, le cas échéant dans sa version et sa 1 van de norm IEC 60942-1, desgevallend in zijn recentste versie en\ndénomination les plus récentes. onder zijn recentste benaming.\nL’appareil de mesure et le calibreur acoustique doivent être contrôlés Het meettoestel en de akoestische ijkbron moeten ten minste om de\npar rapport aux spécifications des normes précitées au moins tous les twee jaar worden gecontroleerd met betrekking tot de specificaties van\ndeux ans par un organisme agréé qui délivre une preuve écrite de de bovenvermelde normen. Deze controle dient te gebeuren door een\ncontrôle. erkend organisme dat een schriftelijk controlebewijs aflevert."
  },
  {
   "id": "e2",
   "sourceId": "brussels-renovation-premiums-annex-1-2023",
   "sourceSha256": "d4957402410658c54e46036b13272fecccf0e3e10407b6f148ac1b6d825fa4b9",
   "passageId": "p-4548109c36c51c3e53cc2d76",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 10. Mesures d’une durée inférieure ou égale à sept jours Art. 10. Metingen die minder dan of gelijk aan zeven dagen duren\nL’appareil de mesure doit être calibré au début et à la fin de chaque Bij het begin en aan het einde van elke meting moet het meettoestel\nmesure avec le même calibreur acoustique. Si, en fin de mesure, la met dezelfde ijkbron worden geijkt. Als de ijkwaarde aan het einde van\nvaleur de calibration est différente de plus de 0,5 dB à celle du début de de meting met meer dan 0,5 dB verschilt van die bij het begin van de\nmesure, les mesures doivent être invalidées. meting, moeten de metingen ongeldig worden verklaard."
  },
  {
   "id": "e3",
   "sourceId": "brussels-renovation-premiums-annex-1-2023",
   "sourceSha256": "d4957402410658c54e46036b13272fecccf0e3e10407b6f148ac1b6d825fa4b9",
   "passageId": "p-23eb08420d3c2015cd3e38fa",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 11. Mesures d’une durée supérieure à sept jours Art. 11. Metingen die langer dan zeven dagen duren\nL’appareil de mesure doit être calibré au début des mesures avec un Bij het begin van de metingen wordt het meettoestel met behulp van\ncalibreur acoustique. een akoestische ijkbron geijkt.\nLe bon fonctionnement de l’appareil de mesure est vérifié au moins De goede werking van het meettoestel wordt minstens éénmaal per\nune fois par semaine. Cette vérification peut être automatique. week gecontroleerd. Deze controle kan automatisch gebeuren."
  },
  {
   "id": "e4",
   "sourceId": "brussels-renovation-premiums-annex-1-2023",
   "sourceSha256": "d4957402410658c54e46036b13272fecccf0e3e10407b6f148ac1b6d825fa4b9",
   "passageId": "p-60508cde33a6aabe8cd50e31",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "4° la date du dernier contrôle des appareils de mesure réalisé par un 4° de datum van de laatste controle van de meettoestellen door een\norganisme agréé comme décrit à l’article 9 ; erkend organisme zoals beschreven in artikel 9;"
  },
  {
   "id": "e5",
   "sourceId": "brussels-renovation-premiums-annex-1-2023",
   "sourceSha256": "d4957402410658c54e46036b13272fecccf0e3e10407b6f148ac1b6d825fa4b9",
   "passageId": "p-45aadfcf05974237cdf56ff7",
   "versionId": "",
   "versionStart": "",
   "versionEnd": "",
   "quote": "Art. 25. Le Gouvernement fixe la date d’entrée en vigueur du Art. 25. De Regering legt de datum van inwerkingtreding van dit\nprésent arrêté. besluit vast.\nUn avis mentionnant l’entrée en vigueur du présent arrêté est publié Een bericht met vermelding van de inwerkingtreding van dit besluit\nau Moniteur Belge. wordt gepubliceerd in het Belgisch Staatsblad."
  }
 ],
 "actor": {
  "text": "Supervising agent or other person carrying out noise measurements under the decree in the Brussels-Capital Region.",
  "evidenceIds": [
   "e1"
  ]
 },
 "action": {
  "text": "Use a class 1 sound level meter and class 1 acoustic calibrator, have them checked at least every two years by an approved body, calibrate before (and for short measurements after) each measurement, and state the date of the last check in the measurement report.",
  "evidenceIds": [
   "e1",
   "e2",
   "e3",
   "e4"
  ]
 },
 "conditions": [
  {
   "text": "Measurements lasting seven days or less: calibration at the start and at the end with the same calibrator.",
   "evidenceIds": [
    "e2"
   ]
  },
  {
   "text": "Measurements lasting more than seven days: calibration at the start and a check of correct operation at least once a week, which may be automatic.",
   "evidenceIds": [
    "e3"
   ]
  }
 ],
 "exceptions": [
  {
   "text": "If the end calibration differs by more than 0.5 dB from the start value, the measurements must be invalidated.",
   "evidenceIds": [
    "e2"
   ]
  }
 ],
 "timing": [
  {
   "text": "The decree enters into force on a date fixed by the Government and announced in the Moniteur belge.",
   "evidenceIds": [
    "e5"
   ]
  }
 ],
 "quantities": [
  {
   "text": "Class 1 of IEC 61672-1 (meter) and of IEC 60942-1 (calibrator), latest version; periodic check at least every two years; tolerance 0.5 dB between start and end calibration.",
   "evidenceIds": [
    "e1",
    "e2"
   ]
  }
 ],
 "limitations": [
  "The archived source (SHA-256 d4957402…) is the whole Moniteur belge of 20 January 2023, edition 2, registered under the ID of the renovation-premium annex; the quoted act is one of several published in it. Extraction is Poppler layout text in which the French and Dutch columns are interleaved on the same lines, so quotations mix both languages; read the authentic publication.",
  "Brussels Government decree of 1 December 2022 fixing the control method and conditions for noise measurements (replacing the decree of 21 November 2002, art. 24). Art. 25 leaves the entry-into-force date to the Government by notice in the Moniteur belge; that date, and any later amendment up to 9 December 2026, were not verified.",
  "The decree regulates how supervising agents (Brussels Environment inspectors under the Code of 25 March 1999) measure noise; it sets no noise limits. Whether a given construction-site noise source (machines, installations, works hours) is subject to Brussels noise limits depends on other instruments not read here. A contractor can use the method to judge or contest a measurement report, but this is an inference.",
  "Research proposition only, not legal advice and not an executable rule; empty arrays do not establish that no other conditions, exceptions or deadlines exist."
 ]
}
```

### brussels-renovation-premiums-annex-1-2023 p-5f6021e49340f3b85d0319a1 (context)

```text
Art. 8. Spécificités pour les transformateurs statiques Art. 8. Specifieke elementen voor statische transformatoren
Les articles 2 à 7 ne sont pas d’application pour les transformateurs De artikelen 2 tot en met 7 zijn niet van toepassing op statische
statiques. transformatoren.
Le Ministre est chargé d’établir la méthode de détermination des De minister legt de methode vast voor de bepaling van de
grandeurs acoustiques relatives au bruit des transformateurs statiques. akoestische grootheden met betrekking tot het geluid van statische
transformatoren.
CHAPITRE II. — Caractéristiques des appareils de mesure HOOFDSTUK II. — Karakteristieken van de meettoestellen
```

### brussels-renovation-premiums-annex-1-2023 p-599b795587c4a2d63f1400a4 (cited)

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

### brussels-renovation-premiums-annex-1-2023 p-4548109c36c51c3e53cc2d76 (context)

```text
Art. 10. Mesures d’une durée inférieure ou égale à sept jours Art. 10. Metingen die minder dan of gelijk aan zeven dagen duren
L’appareil de mesure doit être calibré au début et à la fin de chaque Bij het begin en aan het einde van elke meting moet het meettoestel
mesure avec le même calibreur acoustique. Si, en fin de mesure, la met dezelfde ijkbron worden geijkt. Als de ijkwaarde aan het einde van
valeur de calibration est différente de plus de 0,5 dB à celle du début de de meting met meer dan 0,5 dB verschilt van die bij het begin van de
mesure, les mesures doivent être invalidées. meting, moeten de metingen ongeldig worden verklaard.
```

### brussels-renovation-premiums-annex-1-2023 p-23eb08420d3c2015cd3e38fa (context)

```text
Art. 11. Mesures d’une durée supérieure à sept jours Art. 11. Metingen die langer dan zeven dagen duren
L’appareil de mesure doit être calibré au début des mesures avec un Bij het begin van de metingen wordt het meettoestel met behulp van
calibreur acoustique. een akoestische ijkbron geijkt.
Le bon fonctionnement de l’appareil de mesure est vérifié au moins De goede werking van het meettoestel wordt minstens éénmaal per
une fois par semaine. Cette vérification peut être automatique. week gecontroleerd. Deze controle kan automatisch gebeuren.
```

### brussels-renovation-premiums-annex-1-2023 p-4101a110fb2b95b090fe8e65 (context)

```text
Art. 12. Conditions de mesures Art. 12. Meetomstandigheden
Les mesures sont, de préférence, effectuées en l’absence de précipi- De metingen worden bij voorkeur verricht in afwezigheid van
tation et avec une vitesse de vent inférieure à 5 mètres par seconde. neerslag en met een windsnelheid lager dan 5 meter per seconde.
8554 MONITEUR BELGE — 20.01.2023 − Ed. 2 — BELGISCH STAATSBLAD
Section 2. — Mesures à l’intérieur Afdeling 2. — Binnenmetingen
```

### brussels-renovation-premiums-annex-1-2023 p-d45ed5205f6209f3f536e0f6 (context)

```text
§ 2. Par dérogation au paragraphe 1er, premier alinéa, second tiret, § 2. In afwijking van paragraaf 1, eerste lid, tweede streepje, in het
dans le cas de mesures du bruit généré par le trafic (aérien, routier, geval van metingen van de geluidshinder voortgebracht door het
ferroviaire, fluvial), le microphone est placé à une hauteur comprise verkeer (door de lucht, over de weg, over het spoor of over de
entre 1,5 mètre et 25 mètres par rapport au sol. binnenwateren), wordt de microfoon op een hoogte tussen 1,5 meter en
25 meter boven de grond geplaatst.
CHAPITRE IV. — Rapport de mesures HOOFDSTUK IV. — Meetverslag
```

### brussels-renovation-premiums-annex-1-2023 p-60508cde33a6aabe8cd50e31 (cited)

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

### brussels-renovation-premiums-annex-1-2023 p-3ccc136c15c4dd7c63decf45 (context)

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

### brussels-renovation-premiums-annex-1-2023 p-7da8192aa31604fe7af1cf94 (context)

```text
Art. 24. L’arrêté du Gouvernement de la Région de Bruxelles- Art. 24. Het besluit van de Brusselse Hoofdstedelijke Regering van
Capitale du 21 novembre 2002 fixant la méthode de contrôle et les 21 november 2002 tot vaststelling van de controlemethode en omstan-
conditions de mesure de bruit est abrogé. digheden voor geluidsmetingen wordt opgeheven.
```

### brussels-renovation-premiums-annex-1-2023 p-45aadfcf05974237cdf56ff7 (cited)

```text
Art. 25. Le Gouvernement fixe la date d’entrée en vigueur du Art. 25. De Regering legt de datum van inwerkingtreding van dit
présent arrêté. besluit vast.
Un avis mentionnant l’entrée en vigueur du présent arrêté est publié Een bericht met vermelding van de inwerkingtreding van dit besluit
au Moniteur Belge. wordt gepubliceerd in het Belgisch Staatsblad.
```

### brussels-renovation-premiums-annex-1-2023 p-a5ff236877c8af4ef25ac4e4 (context)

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

