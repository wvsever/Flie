# Try Flie with the demo company

> **Planned hosted demo update (not live yet):** Google/Microsoft login followed by choosing an active fictional employee, supervisor or administrator. Switch personas from the application menu without signing in again. All reviewers share one synthetic company and nightly reset. Do not enter real company information. Until [DEMO-AUTH](implementation-plan.md#ticket-demo-auth) is implemented and deployed, the one-click instructions below describe the current hosted demo. Local development is unchanged.

A guided tour for construction companies evaluating Flie. It takes about 30 minutes and uses only the synthetic demo company; never enter real names, hours or photos.

## Open the demo

**On a hosted demo.** If someone gives you the address of a Flie demo, open it on your computer or phone and choose a person under **Try Flie**. A banner on every screen reminds you that the data is invented and shared with everyone who opens the demo, and that it is reset every night. Photos and invitations are turned off there, so the photo steps below only work on your own computer. The company is rebuilt every night with dates moved to the current week, so it is freshest early in the week.

**On your own computer.** Someone with Node.js 22 installs Flie once ([prerequisites](deployment.md#local-development)), then runs:

```sh
npm ci
npm run demo                          # Dutch; replaces any local demo data
npm run build -w frontend && npm run demo:data -- --reset --language fr && npm run dev -w backend   # French
```

Open http://localhost:8787 and choose a person on the sign-in page; the command prints each one's role and sites. This sign-in works only on that computer, so show it to others by screen sharing. Dates are relative to the day you run the command; on a weekday between 06:30 and 21:00, crews are clocked in. Run it again to start over. A public demo first shows three employees, one supervisor and the administrator, in the order the command prints them; **Show all / Alle personen tonen / Afficher les personnes** lists everyone.

The people below are those of the Dutch demo company; the French one has other names, and the command prints them. To see the phone layout in a desktop browser, use the browser's device toolbar (F12, then the phone icon).

Labels below are given as English / Nederlands / Français. Change the language in the menu under your initials.

## As a worker

Sign in as **Dries Aerts**, who works at Rijwoning Brugge and has a work order in progress.

1. **Today / Vandaag / Aujourd'hui** shows the site and its address, today's work order and the published plan for two weeks: mostly Brugge, Thursdays helping in Gent, and next Monday an early morning loading material at the yard in Kortrijk (**Show all / Alle … tonen / Afficher les …** for the second week). Under the plan, **Company days off / Vrije dagen van het bedrijf / Jours de congé de l'entreprise** lists the collective rest day on the Friday after next week and the two-week building holiday five weeks ahead; their dates are invented for the demo. On a local demo during working hours, the time has been running since this morning.
2. Tap **Take a break / Pauze nemen / Prendre une pause**, then resume, then **Stop work / Stop werk / Terminer le travail**. Each tap is one large button.
3. Turn the connection off (device toolbar: _Offline_), tap **Start work** again, and turn it back on. The tap waits on the device and is sent once.
4. Open the work order, **Add photo / Foto toevoegen / Ajouter une photo**, and under **Book material / Materiaal boeken / Comptabiliser du matériel** book what was used, for example 2,5 bags of tile adhesive; offline it waits on the phone like a time tap. **Undo / Ongedaan maken / Annuler l’écriture** books the opposite quantity instead of editing. Then **Mark complete / Klaar melden / Marquer comme terminé** with a note, and **Ask the customer to sign / Laat de klant tekenen / Faire signer le client**: the customer reads what they confirm, types a name and draws with a finger. Offline, the signature waits on the phone like the rest.
5. When stopped, **Hand in this week** sends the week for review.
6. **Mileage / Kilometers / Kilométrage**: Dries drives Bestelwagen 1 (demo) and logged last week's trips from its odometer. Choose **Enter a trip / Rit invoeren / Saisir un trajet** and record the readings at departure and arrival and the site. His latest trip was typed with an extra digit; the administrator corrected it with a reason, and the recorded readings stay visible.
7. **Time off / Verlof / Congés**: choose **Ask for time off / Verlof aanvragen / Demander un congé** and ask for a holiday or another kind of leave. An administrator answers; approved days go on the plan. Sickness is not asked for in Flie.
8. **My duties today / Mijn plichten vandaag / Mes obligations aujourd’hui**, on Today: what the recorded rules ask of Dries personally at each of his sites today. At Appartementen Gent, registering arrival and departure in CIaO is **not known yet**, because the installation has no CIaO start date, and the declaration of works is not known anywhere; he is told to ask his supervisor. Nothing about anyone else is shown. A worker at Basisschool Leuven is told instead to register their own start, end and breaks in CIaO.

On a local demo during working hours, sign in as **Wim Hermans** at Appartementen Mechelen, who started without choosing a site. Today shows **Site not chosen yet**; choose the site afterwards.

## As a site supervisor

Sign in as **Tom Wouters**, who supervises Rijwoning Brugge, Appartementen Mechelen and Appartementen Gent.

1. **Today** shows the overview: weeks to approve and work orders to accept, and on a local demo during working hours, who is working now and the start without a site.
2. **Hours / Uren / Heures**, previous week: compare the handed-in weeks and **Approve week / Week goedkeuren / Approuver la semaine**. One worker in Gent has not handed in yet. The two roofers have no phone: their hours were entered from a paper week sheet, each with a reason.
3. Two weeks back, Dries Aerts's approved week was reopened because a lunch break was missing and the Friday stop was tapped hours late, corrected with reasons, and handed in again. The late stop was moved with **Change time** in one correction; it stays listed as no longer counting, under the stop that replaced it. Open **Correct / Corrigeren / Corriger** to see the week's **approval history**, then approve it again. Recorded entries are never edited.
4. **Correct / Corrigeren / Corriger** a week: add a missing entry for one of the roofers, with a reason.
5. **Sites / Werven / Chantiers**, Rijwoning Brugge: the gutter work order is complete (with a photo on a local demo). Under **Material used / Gebruikt materiaal / Matériel utilisé** it lists 6.5 m of zinc gutter and 8 brackets; **All bookings / Alle boekingen / Toutes les écritures** shows that the brackets were booked twice by mistake and the duplicate undone, both rows kept. Under **Customer signature / Handtekening van de klant / Signature du client**, the homeowner signed it on the worker's phone; **Copy for the customer / Kopie voor de klant / Copie pour le client** shows the signed work as a page to print or save as a PDF, and **E-mail from my phone / E-mailen vanaf mijn telefoon / Envoyer depuis mon téléphone** opens the mail app with the customer's invented address. A demo never sends e-mail from its server. **Accept / Aanvaarden / Accepter** it, or **Send back / Terugsturen / Renvoyer** it with a reason. At Mechelen, one order was already sent back.

6. **Obligations / Verplichtingen / Obligations**, in the tab bar: for each of Tom's sites, which official obligations apply today and why. Today's overview counts them per site under **Obligations today / Verplichtingen vandaag / Obligations aujourd’hui**, with a link here. Appartementen Mechelen has no declaration of works, so its attendance rules show as **Not decided yet** with why and what decides them. Appartementen Gent waits for the installation's CIaO start date. Rijwoning Brugge is below the threshold, so attendance is under **Not applicable**. A required duty also says when it is due, such as each working day before work begins. **Rules and sources** names the law behind each rule. Under each site, **People on site / Mensen op de werf / Personnes sur le chantier** lists who is assigned that day, with each person's own duties: at Gent, CIaO arrival and departure is not known yet for every one of them.

A supervisor sees only the sites they supervise. Sign in as **Jan Renard**, who supervises Basisschool Leuven and Kantoren Namen, to compare (on a public demo, after **Show all**).

## As the administrator

Sign in as **Kevin Vermeulen**. The tab bar shows Today, Plan, Hours and Sites; everything else, including customers, payroll export, vehicles and official attendance, is under **More / Meer / Plus**.

Kevin has no worker record, so **Today** has no working-time card. It shows the **Overview** as four counts (working now, starts without a site, weeks to approve, work orders to accept) with a list only under the counts that are not zero, and **Your company / Je bedrijf / Votre entreprise**: one tile each for people, workers, payroll export, vehicles, official attendance and settings. On a laptop the two sit side by side.

1. **Plan / Planning**: each site keeps its own hours, supervisors move between their sites and the roofers come from Tuesday to Thursday. Next week has a doctor's appointment, a day of leave, a safety training afternoon, an early start for a concrete pour in Mechelen, and a later start on Thursday in Gent (revision 2). Move a shift and **Publish / Publiceren / Publier**; the worker sees what changed on Today.
2. **Plan**, **Days off / Vrije dagen / Jours de congé** (the link under the published plan): the company's collective rest day and building holiday, each with where its dates come from, invented for the demo. Add a public holiday by hand, or **Add from a file / Toevoegen uit een bestand / Ajouter depuis un fichier** with a CSV saved from a spreadsheet; a line Flie cannot read is named before anything is sent. Back on **Plan**, go to the week after next: the Friday is striped as a rest day, and Dries Aerts works that morning with the reason shown. Plan another shift on that day: the form says it is a day off and asks why first. Remove the rest day and the plan's warning goes, while the published plan stays as it was.
3. **Plan**, **Time-off requests / Verlofaanvragen / Demandes de congé**: two requests are waiting, a compensatory rest day and a training morning. **Approve / Goedkeuren / Approuver** one or refuse it with a reason from the list. A holiday and a family event are already approved, and an unpaid day was refused for lack of staff.
4. **Sites**: create a work order or assign the draft scaffolding order at Mechelen.
5. **Hours**, a week two or more weeks back: **Download CSV / CSV downloaden / Télécharger le CSV** and open it in a spreadsheet. Only approved weeks are exported.
6. Under **More**, **People / Mensen / Personnes**: one invitation is pending and one former employee is deactivated. **Invite someone / Iemand uitnodigen / Inviter quelqu’un** creates a one-time link (turned off on a hosted demo).
7. Under **More**, **Customers / Klanten / Clients**: Els Maes (klant, demo), the homeowner at Rijwoning Brugge, follows the house renovation. A customer is not one of the people and has no role; **Give access to a project / Toegang geven tot een project / Donner accès à un projet** decides what she sees, and **Create invitation / Uitnodiging maken / Créer une invitation** makes a one-time link (turned off on a hosted demo). Then open **Sites**, Rijwoning Brugge: under **Customer visits / Klantbezoeken / Passages chez le client**, last week's visit is **Done / Gedaan / Effectué**, the confirmed visit in about a week was moved, with what she should prepare, and she said she can't be there (**Els Maes (klant, demo) kan er niet zijn**). **Mark as handled / Als afgehandeld markeren / Marquer comme traité** once the office has spoken to her. The **Planned / Gepland / Prévu** visit is not shown to her yet. She sees only her project's confirmed visits, never workers, hours or the address. Back on **Customers**, Jan Peeters (vroegere klant, demo) is **Deactivated / Gedeactiveerd / Désactivé**: his access ended last week, and the nightly run deactivates such a customer. **Export data / Gegevens exporteren / Exporter les données** downloads everything held about him, **Give access again / Opnieuw toegang geven / Redonner l’accès** makes him active again, and **Erase / Wissen / Effacer**, after typing his name, turns him into **Former customer 1** and deletes his email address, sign-in and access.
8. Under **More**, **Workers / Medewerkers / Ouvriers**: the subcontractors' workers, and **Export data** for everything held about one person.
9. Under **More**, **Vehicles / Voertuigen / Véhicules**: two vans with their drivers and a pick-up not assigned to anyone; assign it from a later day. **Trips / Ritten / Trajets** lists last week's trips with one correction, and downloads them as CSV.
10. Under **More**, **Payroll export / Loonexport / Export de paie**, two weeks back: the approved hours as lines with the example payroll codes, checked to the minute against the approved figures before you can download. The mapping has two versions; the second, from two weeks ago, adds codes for family events and training.
11. **Obligations / Verplichtingen / Obligations**, under **More**: across all sites, the cleaning contract at Basisschool Leuven requires CIaO registration of start, end and breaks. The declaration of works shows as not decided yet everywhere, because the law behind it is not recorded yet. Record a declaration on a site page under **Sites** and open **Obligations** again to see them change. **Previous day / Vorige dag / Jour précédent** shows yesterday, with what was kept as evidence then. At the school, the CIaO result was kept and recorded as **Confirmed / Bevestigd / Confirmé** with a reference. At Gent, the CIAW result was kept before the declaration's amount was corrected. The kept record stays as it was and shows **Stale / Verouderd / Périmé**. Back on today, **Keep as evidence / Bewaren als bewijs / Conserver comme preuve** keeps a site's result, and a required one takes a status you record.
12. **Sites**, under **Projects**: open **Contract and chain / Contract en keten / Contrat et chaîne** on a project. Nieuwbouw appartementen records a contract value of €1,650,000 excluding VAT, the company as main contractor and one level of subcontractors; Inrichting kantoren has nothing recorded yet. Open **Chain of companies / Keten van bedrijven / Chaîne d’entreprises** on Nieuwbouw appartementen: the client, the company and its roofer and electrician, the roofer's contract declared with a synthetic reference and the electrician's not yet. Record the electrician's declaration, or add a company. A site page records its **Region / Gewest / Région**; Stapelplaats Kortrijk has none. Back on **Today**, the Obligations card names these facts under each site, or says they are not recorded. Change one and the evidence kept for yesterday at that site shows as **Stale**, with what changed. No rule reads them yet: they are there for the regional and declaration-of-works rules still to come.
13. **Dossier / Dossier / Dossier**, under **More**: the subcontractors first. The roofer's liability insurance ends within 30 days; one of its roofers is posted to Belgium with an A1 certificate from Poland that ends next week and no Limosa declaration recorded, so the page asks you to check with your adviser; the other is exempt on the adviser's word. The electrician's insurance has ended, and its worker, employed in Belgium, holds a safety qualification. The Overview on **Today** counts what ends soon. Record a Limosa reference, mark an original as seen or withdraw a document. Nothing is checked with a government service.
14. **Plan / Planning**, **Ready to start / Klaar om te starten / Prêt à commencer**: open it for **Tomorrow / Morgen / Demain** or **Today / Vandaag / Aujourd’hui**. On a working day Appartementen Mechelen, and Kantoren Namen on the days it is planned, have no declaration of works recorded, and at Basisschool Leuven CIaO is required but the site has no official registration link: each is a gap with a link to the site page. Appartementen Gent waits for the CIaO start date, an open question. From Tuesday to Thursday the posted roofer with no Limosa declaration recorded is a question for your adviser, not a breach. Everyone else is listed as ready. Record a Limosa reference in the **Dossier** and switch the day: the question is gone. Nothing is checked with a government service.
15. **Settings / Instellingen / Paramètres**, under **More** or in the menu under your initials: company name and language, photo retention and storage budget, and how long records are kept. **Compliance records / Nalevingsgegevens / Données de conformité** holds two choices, both off: whether supervisors see a project's contract value (Tom Wouters then sees "contract value not shown to supervisors" on his Obligations card), and whether a person's data export lists the evaluations they kept as evidence.

## Known limits of the demo

- Sign-in is the demo list. A real installation signs in through the company's own identity provider.
- Photos are drawn by the generator, not taken on a site, and only the local demo has them.
- A hosted demo is shared: other visitors may change the same records until the nightly reset.
- A reviewer cannot yet change the time or site of an entry from an earlier day ([T4](implementation-plan.md#ticket-t4)).
- A customer's own view needs an invitation and a sign-in provider, so the demo shows only the office's side of customer visits.
- No official attendance registration is sent. Flie records internal working time only.

## Feedback

Send your answers in the public [demo feedback form](https://github.com/wvsever/Flie/issues/new?template=demo-feedback.yml), or to whoever showed you Flie. Never include real names, hours, customer data or photos; screenshots of the demo contain only synthetic data.

- Could your workers start, pause and stop in a few seconds with gloves on, without help?
- Does the weekly hand-in and approval match how you check hours today? Who approves at your company?
- Is the CSV enough for your payroll or accountant? Which columns or format are missing?
- Are work orders with photos and acceptance useful on your sites? What is missing?
- Is the plan detailed enough? Do you plan per day, per week or per job?
- Which language does each of your crews need?
- What would stop you from using Flie on a real site?
