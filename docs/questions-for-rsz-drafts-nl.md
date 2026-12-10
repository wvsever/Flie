# Draft messages to RSZ (Dutch)

Status, 10 December 2026: drafts, none sent. One Dutch message for each RSZ question in [Questions for RSZ](questions-for-rsz.md) that is still open: 1 to 6 and 8 to 17. Question 7 was answered by the Gazette. Questions 18, 19 and 23 are for RSVZ and 20 to 22 for FOD Financiën, so they have no draft here. Each draft asks only what the saved texts leave open, as checked on 9 December 2026 and reviewed with Fable on 10 December 2026; the question's row in [Questions for RSZ](questions-for-rsz.md) records the evidence. When a row changes, change its draft in the same change.

Before sending:

- Fill in the fields in [brackets]. Messages 1 to 4 can only be answered for a registered company, so its access manager sends them. Messages 5 to 17 name no company or person.
- Messages 3, 12, 13 and 17 concern the withholding and BillRetainment, and message 16 concerns Limosa, so they may need the contact on those services' pages rather than the CIaO or Catena link.
- Never add national numbers, workers' data, certificates or other credentials.
- Check each quotation against the original text once more. The Catena page and the Catena contract quoted in messages 4 and 11 are recorded in the source manifest but not saved in the archive.
- Record the date sent and the answer in the question's row, as [Questions for RSZ](questions-for-rsz.md#how-to-ask) describes.

---

## 1. Chaman and the certificate in simulation (Catena and BillRetainment)

**Onderwerp:** Catena en BillRetainment – toegang tot de simulatieomgeving

Geachte heer, mevrouw,

Wij zijn [naam onderneming], ondernemingsnummer [ondernemingsnummer]. Ik ben de toegangsbeheerder van onze onderneming. Wij bereiden de koppeling met de webservices Catena en BillRetainment voor via ons eigen REST-kanaal.

Voor Check In And Out @ Work vermeldt de gebruikershandleiding REST versie 1.4 (p. 7): "Wat betreft Chaman en OAuth wordt de Productie-omgeving gebruikt voor zowel Simulatie als Productie van de webservice REST PresenceRegistration."

Onze vragen:

1. Geldt hetzelfde voor Catena en BillRetainment: gebruiken wij ons Chaman-account en ons REST-kanaal van productie ook voor de simulatieomgeving (`services-sim.socialsecurity.be`)?
2. Kunnen wij ons productiecertificaat zonder meer in de simulatieomgeving gebruiken, of moet de simulatie per kanaal of per webservice eerst worden geactiveerd? Zo ja, hoe?

Met vriendelijke groeten,

[naam], toegangsbeheerder  
[naam onderneming], [ondernemingsnummer]

---

## 2. Test persons and test declarations

**Onderwerp:** Check In And Out @ Work / Catena – testpersonen en testaangiften in de simulatieomgeving

Geachte heer, mevrouw,

Wij zijn [naam onderneming], ondernemingsnummer [ondernemingsnummer], en wij testen onze koppeling met Check In And Out @ Work en Catena in de simulatieomgeving.

De pagina "Simulaties" beschrijft alleen testgegevens voor de aangiften sociale risico's. Voor Check In And Out @ Work en Catena vonden wij geen gepubliceerde testgegevens.

Onze vragen:

1. Welke testpersonen (INSZ) en welke testaangiften van werken mogen wij in de simulatieomgeving gebruiken om registraties in Check In And Out @ Work en aangiften in Catena te testen?
2. Als die gegevens op aanvraag worden verstrekt, hoe vragen wij ze aan?

Met vriendelijke groeten,

[naam], toegangsbeheerder  
[naam onderneming], [ondernemingsnummer]

---

## 3. Chaman permission names (Catena and BillRetainment)

**Onderwerp:** Chaman – benaming van de machtigingen voor Catena en BillRetainment

Geachte heer, mevrouw,

Wij zijn [naam onderneming], ondernemingsnummer [ondernemingsnummer]. Als toegangsbeheerder wil ik in Chaman de juiste machtigingen toekennen aan ons webserviceaccount.

Voor Check In And Out @ Work vermeldt de gebruikershandleiding REST versie 1.4 (p. 5) dat het account moet beschikken over de beveiligde autorisatie "Check In And Out @ Work". Voor Catena en BillRetainment vonden wij de benaming niet. De OpenAPI-beschrijving van BillRetainment vermeldt alleen de OAuth-scope `scope:rsz-onss:socialdebt:retention:billretainment-rest:post-billretainment`. Uw pagina over de webservice BillRetainment verwijst voor meer informatie naar billretainment30bis@rsz.fgov.be, en volgens de testscenario's (versie 2.1) wordt de webservice pas in productie toegelaten na validatie van End2End-testen in de simulatieomgeving.

Onze vragen:

1. Hoe heten de beveiligde autorisaties voor Catena en BillRetainment precies in Chaman?
2. Hoe en aan wie bezorgen wij de resultaten van de End2End-testen voor BillRetainment om ze te laten valideren?

Met vriendelijke groeten,

[naam], toegangsbeheerder  
[naam onderneming], [ondernemingsnummer]

---

## 4. Activity sector codes and Catena reference data

**Onderwerp:** Catena – referentiegegevens en activiteitssectoren raadplegen

Geachte heer, mevrouw,

Wij zijn [naam onderneming], ondernemingsnummer [ondernemingsnummer]. De gebruikershandleiding REST versie 1.4 van Check In And Out @ Work beschrijft het veld `activitySector` als "Activiteitssector in de Catena aangifte". De Catena-webservice biedt `GET /refData/declarationActivitySectors` aan, maar alleen met een token.

Onze vragen:

1. Zijn de codes van de activiteitssectoren en de andere referentiegegevens van Catena ook beschikbaar zonder token, bijvoorbeeld als gepubliceerde lijst of als bijlage bij de technische documentatie?
2. Zo niet, kunnen wij ze opvragen voordat onze toegang in orde is?

Met vriendelijke groeten,

[naam], toegangsbeheerder  
[naam onderneming], [ondernemingsnummer]

---

## 5. Start date of Check In and Out at Work for works in immovable property

**Onderwerp:** Check In And Out @ Work – registratieplicht voor werken in onroerende staat tussen 1 januari en 31 maart 2027

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Artikel 129 van de programmawet van 30 mei 2026 bepaalt dat de afdeling in werking treedt "op de door de Koning te bepalen datum en uiterlijk op 1 januari 2027". Artikel 8 van het koninklijk besluit van 16 september 2026 (Belgisch Staatsblad van 25 september 2026, p. 51472) bepaalt: "Treden in werking op 1 januari 2027: 1° Hoofdstuk 1 van Titel 6 van de programmawet van 30 mei 2026; 2° dit besluit".

Uw bericht van 30 juli 2026 vermeldt echter dat "de registratieverplichting pas in werking [zal] treden op 1 april 2027" en dat het vanaf die datum "niet meer mogelijk [zal] zijn om de aanwezigheidsregistratie voor werken in onroerende staat in Check in at work te registreren". Ik vond geen wet of besluit dat de datum van 1 april 2027 of een overgangsregeling vastlegt.

Mijn vragen:

1. Op welke rechtsgrond steunt de datum van 1 april 2027?
2. Moet een onderneming vanaf 1 januari 2027 elke aankomst en elk vertrek registreren, en zo ja, met welk middel, zolang Check In And Out @ Work niet beschikbaar is?
3. Voldoet een onderneming die tussen 1 januari en 31 maart 2027 via Checkinatwork registreert aan de registratieplicht, ook bij een inspectie? Of geldt er een gedoogperiode, en in welk document is die vastgelegd?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 6. A company's own NFC or QR badge as a registration means

**Onderwerp:** Aanwezigheidsregistratie – eigen NFC- of QR-badge als registratiemiddel

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Artikel 3 van het koninklijk besluit van 11 februari 2014 somt de registratiemiddelen op en bepaalt: "Voornoemde registratiemiddelen moeten de identificatie van hun houder verzekeren. Ze moeten voldoende beveiligd zijn tegen vervalsing." Artikel 2 vraagt dat het registratieapparaat "de niet-falsificatie van de gegevens" garandeert. Het koninklijk besluit van 16 september 2026 laat artikel 3 ongewijzigd. Artikel 31ter, § 1, eerste lid, 2°, van de wet van 4 augustus 1996 betreffende het welzijn van de werknemers laat ook "een andere automatische registratiewijze" toe.

Uw vragen en antwoorden over Check In And Out @ Work voor de schoonmaak (15 oktober 2025) vermelden: "De werkgever kan de webservice van de RSZ als transmissiekanaal gebruiken en een ander registratiemiddel ter beschikking stellen, zoals een badge, track-en-trace systeem, of andere toepassingen." Ik vond niet onder welke categorie van artikel 3 zo'n badge valt, noch wat de beveiliging tegen vervalsing concreet vereist.

Sommige bouwondernemingen willen dat werknemers zich op de werf aanmelden op een gedeeld toestel met een badge (NFC of QR-code) die de onderneming zelf uitreikt.

Mijn vragen:

1. Geldt die mogelijkheid vanaf 2027 ook voor werken in onroerende staat? Onder welke bepaling valt een eigen badge van de werkgever: artikel 3 van het koninklijk besluit van 11 februari 2014 (en zo ja, welk punt), of een andere automatische registratiewijze in de zin van artikel 31ter, § 1, eerste lid, 2°, van de welzijnswet?
2. Aan welke concrete voorwaarden moet de badge voldoen om voldoende beveiligd te zijn tegen vervalsing (bijvoorbeeld een cryptografisch beveiligde chip in plaats van een kopieerbare QR-code), en moet de RSZ of de Kruispuntbank van de Sociale Zekerheid het middel vooraf aanvaarden?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 8. Company number for an agency worker in construction

**Onderwerp:** Check In And Out @ Work – ondernemingsnummer bij de registratie van een uitzendkracht op een bouwwerf

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Vraag 26 van uw vragen en antwoorden over Check In And Out @ Work voor de schoonmaak (15 oktober 2025) zegt dat uitzendkrachten "het ondernemingsnummer van het uitzendkantoor waarvoor ze werken" gebruiken. Uw Checkinatwork-pagina "Wie moet registreren?" vermeldt dat de onderneming die van de interimwerknemer gebruik maakt "zijn aanwezigheid [moet] aangeven". Voor werken in onroerende staat vanaf 2027 vond ik geen antwoord, en de teksten wijzen in twee richtingen:

- artikel 31ter, § 2, eerste lid, 4°, van de welzijnswet vraagt "de identificatiegegevens van de werkgever", wat voor een uitzendkracht het uitzendbureau is;
- artikel 7, 2°, van het koninklijk besluit van 11 februari 2014 vraagt "het ondernemingsnummer van de onderneming waarvoor de werknemer prestaties verricht", wat letterlijk gelezen de gebruiker kan zijn;
- artikel 31octies van de welzijnswet legt de verplichtingen van de werkgever bij de gebruiker, zonder te zeggen welk nummer wordt gebruikt.

Het object `Employer` van de webservice Check In And Out @ Work neemt één ondernemingsnummer en heeft geen veld voor de gebruiker.

Mijn vraag: wordt een uitzendkracht die op een bouwwerf werkt in Check In And Out @ Work geregistreerd onder het ondernemingsnummer van het uitzendbureau of onder dat van de gebruiker?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 9. The agency in the declaration of works and Catena

**Onderwerp:** Check In And Out @ Work – uitzendbureau in de aangifte van werken (opmerking 12)

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Uw Checkinatwork-pagina "Wie moet registreren?" vermeldt: "Voor de melding van werken 30bis is het uitzendbureau onderaannemer van de onderneming die van de interimwerknemers gebruik maakt", en de band tussen de werknemer, het uitzendbureau en de gebruiker wordt vastgesteld op basis van de Dimona-gegevens van de werknemer. Volgens uw procedures (versie 5.0) betekent opmerking 12 ("De onderneming heeft geen contract in de Aangifte van Werken") dat de aangifte van werken niet correct is ingevuld.

Mijn vragen:

1. Moet het uitzendbureau in de aangifte van werken (vanaf 1 april 2027 in Catena) worden opgenomen als onderaannemer van de gebruiker, zodat de registratie van een uitzendkracht geen opmerking 12 krijgt?
2. Zo ja, wie doet die aangifte: de gebruiker of de aannemer hoger in de keten?
3. Toetst Check In And Out @ Work het uitzendbureau aan de aangifte van werken, of alleen de gebruiker?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 10. Agency worker posted from abroad

**Onderwerp:** Check In And Out @ Work – registratie van een uit het buitenland gedetacheerde uitzendkracht

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Volgens artikel 4, § 1, van het koninklijk besluit van 20 maart 2007 bevat de Limosa-aangifte bij uitzendarbeid het erkenningsnummer van het buitenlandse uitzendbureau en de gegevens van de Belgische gebruiker, en volgens uw Limosa-pagina "[is] het de juridische werkgever die gemeld moet worden. Dat is dus het uitzendkantoor". De gebruikershandleiding REST versie 1.4 van Check In And Out @ Work beschrijft het veld `foreignVatNumber` als "het btw-nummer van de werkgever (buitenlandse werkgever)".

Mijn vragen:

1. Wordt bij de registratie van zo'n uitzendkracht in `foreignVatNumber` het btw-nummer van het buitenlandse uitzendbureau opgegeven, of een ander nummer?
2. Op basis van welke gegevens koppelt Check In And Out @ Work de registratie aan de Limosa-aangifte (opmerkingen "Er bestaat geen Limosa voor deze identificatie" en "Geen Limosa voor dit INSZ-BIS"): het INSZ- of BIS-nummer, het btw-nummer, of beide?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 11. Migrated declarations in Catena

**Onderwerp:** Catena – nummer en bewaartermijn van gemigreerde aangiften van werken

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Uw Catena-pagina vermeldt dat aangiften van werken die minder dan tien jaar geleden beëindigd zijn, automatisch naar Catena worden gemigreerd. Artikel 30bis, § 7/1, van de wet van 27 juni 1969 (ingevoegd door artikel 203 van de wet van 15 mei 2024) bepaalt vanaf 1 januari 2027 dat de gegevens van de aangifte "gedurende ten hoogste drie jaar" worden bewaard na het einde van de werken, na een gerechtelijke procedure of na de invordering.

Mijn vragen:

1. Behoudt een gemigreerde aangifte van werken haar nummer in Catena? Zo niet, hoe wordt het oude nummer aan het nieuwe gekoppeld?
2. Hoe verhoudt de migratie van aangiften die tot tien jaar geleden beëindigd zijn zich tot de bewaartermijn van ten hoogste drie jaar in artikel 30bis, § 7/1?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 12. Fees, limits and mandates for Catena and BillRetainment

**Onderwerp:** Catena en BillRetainment – kosten, limieten en mandaten voor software

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon. Elke onderneming installeert de software zelf en koppelt ze via haar eigen REST-kanaal.

Uw webservicepagina's vermelden geen kosten, en ik begrijp dat de RSZ geen softwareoplossingen certificeert.

Mijn vragen:

1. Zijn er kosten verbonden aan het gebruik van de webservices Catena en BillRetainment?
2. Gelden er limieten op het aantal oproepen? Zo ja, welke?
3. Heeft een onderneming een mandaat of een andere toestemming nodig om software die zij zelf beheert namens haar te laten handelen, buiten haar eigen REST-kanaal en certificaat?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 13. Withholding on advances and credit notes

**Onderwerp:** Inhoudingsplicht artikel 30bis – voorschotten en creditnota's

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Artikel 30bis, § 4, van de wet van 27 juni 1969 verplicht wie "een deel of het geheel van de prijs betaalt aan een aannemer die op het ogenblik van de betaling sociale schulden heeft", om bij die betaling 35 pct. in te houden. Een gedeeltelijke betaling valt daar dus onder. Ik vond geen richtlijn over voorschotten en creditnota's.

Mijn vragen:

1. Geldt de inhouding voor een voorschot dat wordt betaald voordat er een factuur is? Is het ogenblik van de betaling dan dat van het voorschot, en op welk bedrag wordt de inhouding berekend?
2. Hoe wordt een creditnota op hetzelfde contract behandeld: vermindert ze het bedrag waarop de inhouding werd berekend, en wat gebeurt er met een inhouding die al werd gestort?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 14. "One single subcontractor" in the declaration of works

**Onderwerp:** Aangifte van werken – vrijstelling onder 5.000 euro met één enkele onderaannemer

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Artikel 31 van het koninklijk besluit van 27 december 2007, zoals gewijzigd door het koninklijk besluit van 21 december 2013, stelt "aannemers die een beroep doen op één enkel onderaannemer voor de hen toevertrouwde werkzaamheden waarvan het totale bedrag … lager is dan 5.000,00 EUR" vrij van de aangifte. Uw FAQ voegt eraan toe: "Indien tijdens de uitvoering van de werken aan één van de uitzonderingsvoorwaarden niet meer voldaan wordt, moet de aannemer de RSZ hiervan onmiddellijk op de hoogte brengen en alsnog de werken melden."

Mijn vragen:

1. Als de enige onderaannemer van de aannemer zelf een onderaannemer inschakelt, geldt de vrijstelling dan nog? Telt "één enkel onderaannemer" alleen de rechtstreekse onderaannemers van de aannemer, of alle onderaannemers in de keten?
2. Als de vrijstelling dan vervalt: is het die tweede onderaanneming die de aannemer verplicht om de werken alsnog te melden?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 15. Start of the cleaning registration and article 49

**Onderwerp:** Aanwezigheidsregistratie schoonmaak – rechtsgrond van 1 september 2024 en inwerkingtreding van artikel 49

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Artikel 48 van de programmawet van 26 december 2022 laat de aanwezigheidsregistratie voor schoonmaak- en onderhoudsactiviteiten in werking treden "op de door de Koning bepaalde datum, en uiterlijk op 1 januari 2024". Uw vragen en antwoorden over Check In And Out @ Work voor de schoonmaak (15 oktober 2025) vermelden echter: "Vanaf 1 september 2024 is de registratie van het begin, het einde van de prestaties en de rustpauzes verplicht voor specifieke schoonmaakactiviteiten. Tot en met 30 april 2025 is er echter een gedoogperiode in voege. De maatregel treedt op 1 mei 2025 definitief in werking." Het koninklijk besluit van 15 mei 2024 is op 1 september 2024 in werking getreden, maar voert de artikelen 24, 25, 31 en 37 van de programmawet uit, niet artikel 48.

Artikel 52 van dezelfde wet bepaalt: "Artikel 49 treedt in werking op de datum die de Koning bepaalt." Volgens Justel is artikel 49 nog niet in werking getreden, en uw vragen en antwoorden vermelden: "In afwezigheid van een koninklijk besluit tot uitvoering van art. 49 van de programmawet van 26/12/2022, blijven de voorwaarden voor de aangifte van schoonmaakwerken dezelfde".

Mijn vragen:

1. Welk instrument legt 1 september 2024 vast als begin van de registratieplicht en de gedoogperiode tot en met 30 april 2025, gelet op de uiterste datum van 1 januari 2024 in artikel 48?
2. Is er een koninklijk besluit gepland dat artikel 49 (geen drempels voor de aangifte van schoonmaakwerken) in werking laat treden? Zo ja, vanaf welke datum?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 16. Showing the Limosa receipt on a phone

**Onderwerp:** Limosa – voorleggen van het ontvangstbewijs L1 op een smartphone (artikel 141)

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Artikel 141 van de programmawet (I) van 27 december 2006 verplicht iedere persoon bij wie of voor wie gedetacheerde personen werken, om de identiteitsgegevens te melden van de personen "die niet in de mogelijkheid zijn het ontvangstbewijs … voor te leggen", en dat "voorafgaand aan het begin van de tewerkstelling". Uw pagina over de melding door de opdrachtgever vermeldt: "De elektronische versies van deze ontvangstbewijzen moeten afgedrukt worden." Uw Checkinatwork-pagina vermeldt anderzijds dat buitenlandse werknemers "de QR-code van uw Limosa1-document" kunnen scannen.

Mijn vragen:

1. Kan een werknemer het ontvangstbewijs L1 (of de QR-code ervan) voorleggen in de zin van artikel 141 door het op zijn smartphone te tonen, of moet de opdrachtgever een afgedrukt exemplaar zien?
2. Wat is de huidige naam van de onlinedienst voor de melding "ontbreken van het formulier L-1"?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]

---

## 17. Justifying a consultation of the debt database

**Onderwerp:** Raadpleging van de schuldendatabank vanaf 1 januari 2027 – verantwoording en bewaring

Geachte heer, mevrouw,

Ik ben beheerder van Flie, opensourcesoftware voor tijdsregistratie in bouwbedrijven. Mijn vraag is algemeen en betreft geen bepaalde onderneming of persoon.

Artikel 12, § 4, van de wet van 27 juni 1969, zoals ingevoegd door artikel 202 van de wet van 15 mei 2024, bepaalt dat elke onderneming die de gegevensbanken raadpleegt "verantwoordelijk [is] voor de verwerking die zij uitvoert", dat zij de raadpleging moet "kunnen verantwoorden met inachtneming van de wetgeving inzake gegevensbescherming", en dat het gebruik onderworpen is aan "het beleid inzake het gebruik van de gegevensbanken". De RSZ bewaart de logingegevens vijf jaar. Uw FAQ antwoordt op de vraag of een kopie of screenshot van de raadpleging moet worden bewaard: "Neen. Voor het sociale luik: De databank heeft bewijskracht. U kunt ook de consultatiereferentie gebruiken."

Mijn vragen:

1. Volstaat het om de consultatiereferentie te bewaren samen met het contract, de offerte of de betaling waarop de raadpleging betrekking heeft? Of verwacht de RSZ ook een vermelde reden per raadpleging?
2. Hoelang moet de raadplegende onderneming die stukken bewaren?
3. Waar is het beleid inzake het gebruik van de gegevensbanken gepubliceerd?

Met vriendelijke groeten,

[naam]  
Beheerder van het opensourceproject Flie, [contactadres]
