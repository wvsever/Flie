# Try Flie with the demo company

A guided tour for construction companies evaluating Flie. It takes about 30 minutes and uses only the synthetic demo company; never enter real names, hours or photos.

## Start the demo

Someone with Node.js 22 installs Flie once ([prerequisites](deployment.md#local-development)), then runs:

```sh
npm ci
npm run demo                          # Dutch; replaces any local demo data
npm run build -w frontend && npm run demo:data -- --reset --language fr && npm run dev -w backend   # French
```

Open http://localhost:8787. The sign-in page lists every demo member by role; the command prints each one's role and sites. A public demo first shows three employees, one supervisor and the administrator, in the order the command prints them, and **Show all / Alle personen tonen / Afficher les personnes** lists everyone. The demo sign-in works only on the computer that runs it, so show it to others by screen sharing. To see the phone layout in a desktop browser, use the browser's device toolbar (F12, then the phone icon).

Dates are relative to the day you run the command. Run it on a weekday between 06:30 and 21:00 to see crews clocked in. Run it again to start over.

Labels below are given as English / Nederlands / Français. Change the language in the menu under your initials.

## As a worker

Sign in as the **employee at Rijwoning Brugge** who has a work order in progress (the first employee listed).

1. **Today / Vandaag / Aujourd'hui** shows the site and its address, the time running since this morning, the published plan for two weeks and today's work order.
2. Tap **Take a break / Pauze nemen / Prendre une pause**, then resume, then **Stop work / Stop werk / Terminer le travail**. Each tap is one large button.
3. Turn the connection off (device toolbar: _Offline_), tap **Start work** again, and turn it back on. The tap waits on the device and is sent once.
4. Open the work order, **Add photo / Foto toevoegen / Ajouter une photo**, then **Mark complete / Klaar melden / Marquer comme terminé** with a note.
5. When stopped, **Hand in this week** sends the week for review.

Then sign in as the **employee at Appartementen Mechelen** who started without choosing a site (the third employee listed). Today shows **Site not chosen yet**; choose the site afterwards.

## As a site supervisor

Sign in as the **supervisor of Brugge, Mechelen and Gent**.

1. **Today** shows the overview: who is working now and where, the start without a site, weeks to approve and work orders to accept.
2. **Hours / Uren / Heures**, previous week: compare the handed-in weeks and **Approve week / Week goedkeuren / Approuver la semaine**. One worker in Gent has not handed in yet. The two roofers have no phone: their hours were entered from a paper week sheet, each with a reason.
3. Two weeks back, the first Brugge employee's week shows an **approval history**: approved, reopened because a lunch break was missing and the Friday stop was tapped hours late, corrected with a reason and approved again. The late stop was moved with **Change time** in one correction; it stays listed as no longer counting, under the stop that replaced it. Recorded entries are never edited.
4. **Correct / Corrigeren / Corriger** a week: add today's stop for a roofer, with a reason.
5. **Sites / Werven / Chantiers**, Rijwoning Brugge: the gutter work order is complete with a photo. **Accept / Aanvaarden / Accepter** it, or **Send back / Terugsturen / Renvoyer** it with a reason. At Mechelen, one order was already sent back.

A supervisor sees only the sites they supervise. Sign in as the **supervisor of Leuven and Namen** to compare (on a public demo, after **Show all**).

## As the administrator

1. **Plan / Planning**: next week has an absence on Tuesday and a later start on Thursday (revision 2). Move a shift and **Publish / Publiceren / Publier**; the worker sees what changed on Today.
2. **Sites**: create a work order or assign the draft scaffolding order at Mechelen.
3. **Hours**, a week two or more weeks back: **Download CSV / CSV downloaden / Télécharger le CSV** and open it in a spreadsheet. Only approved weeks are exported.
4. **People / Mensen / Personnes**: one invitation is pending and one former employee is deactivated. **Invite someone / Iemand uitnodigen / Inviter quelqu’un** creates a one-time link.
5. **Workers / Medewerkers / Ouvriers**: the subcontractors' workers, and **Export data** for everything held about one person.
6. **Settings / Instellingen / Paramètres**, in the menu under your initials: company name and language, photo retention and storage budget, and how long records are kept.

## Known limits of the demo

- Sign-in is the demo list. A real installation signs in through the company's own identity provider.
- Photos are drawn by the generator, not taken on a site.
- A reviewer cannot yet change the time or site of an entry from an earlier day ([T4](implementation-plan.md#ticket-t4)).
- No official attendance registration is sent. Flie records internal working time only.

## Feedback

Note your answers and send them to whoever showed you Flie. Screenshots of the demo contain only synthetic data.

- Could your workers start, pause and stop in a few seconds with gloves on, without help?
- Does the weekly hand-in and approval match how you check hours today? Who approves at your company?
- Is the CSV enough for your payroll or accountant? Which columns or format are missing?
- Are work orders with photos and acceptance useful on your sites? What is missing?
- Is the plan detailed enough? Do you plan per day, per week or per job?
- Which language does each of your crews need?
- What would stop you from using Flie on a real site?
