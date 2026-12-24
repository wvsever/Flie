# ADR 0093 — Regional site rules as company choices, and groundwater in Flanders (BC39)

Status: **accepted by the agent on 23 December 2026** under the owner's answer of that day that open questions become company settings ([D-4a2d0403-edbe-44a6-8e69-02d820db58e1](../decisions-details.md#d-4a2d0403-edbe-44a6-8e69-02d820db58e1), point 4). Built locally with synthetic data; nothing is deployed. It follows [ADR 0075](0075-flemish-dust-rules.md) and [D-9adaa761-e128-4acb-9d71-4ce982a5802a](../decisions-details.md#d-9adaa761-e128-4acb-9d71-4ce982a5802a): one regional rule at a time, as dated advice that blocks nothing. This is an AI reading of the saved text, not legal advice, and no specialist has validated it.

## Context

The owner wants the company's administrator to decide which regional rules Flie shows. The next rule of [BC39](../belgian-construction-plan.md#ticket-bc39) is the Flemish one on lowering groundwater, because its text and dates are saved and it concerns many excavations. Read in VLAREM II:

- **Classification** (annex 1, rubric 53, `flemish-vlarem-ii-annex-1-rubrics-46-56-2026-11-03`; the version from 26 September 2027 leaves these parts unchanged). A dewatering needed for works is not classified outside a type III protection zone when it pumps less than 1,000 m³ a day and less than 10,000 m³ a year, lowers the groundwater to at most 4 m below ground level, and lasts at most 14 days after its start (exception d). Otherwise rubric 53.2 sets class 3, 2 or 1 by the net volume, the depth and the daily volume.
- **Conditions** (arts. 5.53.6.1.1 to 5.53.6.1.6, `flemish-vlarem-ii-1995-codex-2026-12-13`, versions from 8 April 2025). They apply to activities under rubric 53.2 only: a recognised drilling company, meter readings, monitoring wells, automatic control, the order in which pumped water is kept, used or discharged, a plan after a stop of four weeks, and sampling near plots with a pollution risk. Some have other dates for a dewatering permitted or notified before 1 July 2025.

## Decision

- **One card on Company choices, "Regional rules on a site's page"** (renamed "Rules per region and for Belgium" on 23 December 2026), with a choice per rule (migration 0128, [ADR 0045](0045-company-choices.md)). The dust rules start **on**, because sites already showed them. Groundwater, and any later rule, starts **off**.
- **The server says which rules a site shows** (`GET /worksites/{id}/regional-rules`): those of the site's recorded region that are switched on, for administrators and the site's supervisors. A supervisor cannot read the company choices themselves. An archived site and an unknown region show none.
- **A card "Lowering groundwater (Flanders)"** on the site page: the four limits, the three classes, and below them the conditions with their articles.
- **Nothing to fill in.** Flie asks for no volume or depth, classifies nothing, records nothing, files nothing and blocks nothing.
- **When the answer cannot be read**, offline for example, a Flemish site keeps the dust rules it showed before and shows no other rule.
- **The obligation inventory** marks the row as advice (version 4).

## Consequences

A further rule needs its own saved text, a column, a line on the card and an amendment here. It needs no separate yes from the owner, but the conditions of D-9adaa761 still hold.

The site page of a Flemish site makes one more request. The text sits in lazily loaded code, so the first download does not grow.

The Dutch text paraphrases the decree and the French is Flie's own translation; both need a native speaker's review.

Not built: a record of the notification or permit for a dewatering, the quality norms for water returned to the ground, the discharge rubrics, and the rules of Brussels and Wallonia, which have not been read.

## Alternatives considered

- **One switch for all regional rules.** The owner asked for the administrator to decide on each.
- **A calculator for the class.** Rubric 53 counts all groundwater extractions of the same site together, which Flie does not know, so its answer could be wrong in a way that costs the company a permit.
- **Sending the choices with the site itself.** The offline copy and every site list would then carry a setting that only one card reads.

## Amendment, 23 December 2026: excavated soil in Wallonia and in Brussels

Status: accepted by the agent on 23 December 2026 on the same terms: two more rules, each with its own choice, off until the administrator switches it on (migration 0130). Built locally with synthetic data; not legal advice, and not validated by a specialist.

- **Wallonia** (`walloon-soil-traceability-decree-2018`, text updated to 17 June 2026), arts. 2, 6, 17, 20, 23 and 25 to 28: the quality check and who pays for it, the exemption up to 400 m³, the electronic notice before a move, the transport document and what no answer means, the end-of-move notice within eight working days, pollution found during the works, and the cost on the quote and invoice. In total at most 20 m³ from a site that is not suspect is outside these rules.
- **Brussels** (`brussels-brudalex-2016`, title IV, chapter 9, in force since 1 August 2025), arts. 4.9.1, 4.9.2 and 4.9.9 to 4.9.13: the technical report and its two exemptions below 250 m³, registration with a soil management organisation, the declaration before transport or reuse on the plot, the documents within five days and the receipt within fifteen days.
- **What the cards leave open.** They say that other exceptions exist. Flie does not know whether a site is suspect or in the soil inventory, asks for no volume, and notifies and records nothing. The file fees of the Walloon decree are left out because they are indexed and the indexed amounts are not saved.
- **A site in every region asks the server** which rules it shows. Only a Flemish site has a rule to fall back on when the answer cannot be read.

Not built: the Brussels waste transport document, recycled aggregates, and a record of the documents.

## Amendment, 23 December 2026: excavated soil in Flanders

Status: accepted by the agent on 23 December 2026 on the same terms: one more rule with its own choice, off until the administrator switches it on (migration 0132). Built locally with synthetic data; not legal advice, and not validated by a specialist.

Read in VLAREBO (`flemish-vlarebo-2007`), title III, chapter XIII, arts. 158 to 200, each in the version in force on 23 December 2026:

- **No technical report** below 250 m³ from land that is not suspect; below 250 m³ from suspect land when reused in the cadastral work zone; for soil put back in the same marked-out zone; and under a soil remediation project (art. 173). Small lots put together into more than 250 m³ need one after all. Public roads, old road beds and verges are suspect land (art. 158, 11°).
- **Who does what.** The client has the report made and puts it in the tender or contract documents (arts. 174 and 175). The contractor and the carrier are registered with a recognised soil management organisation (art. 174/1). The contractor reports the start (art. 189), asks for the soil movement permit before the soil moves (art. 190), keeps the transport document five years (art. 183) and passes on the receipt and the soil management report (art. 192).
- **Without a report** the contractor still reports the transport, except with vehicles below 3.5 tonnes, and holds the client's statement (arts. 173/1 and 200).
- **What the card leaves open.** The codes of good practice for a cadastral work zone and for reuse on the spot are not saved and were not read, and the card says so. The limit values for use, dredged material and the shorter procedure for small quantities (arts. 197 to 199) are left out.

## Amendment, 23 December 2026: a rubble crusher on a Flemish site

Status: accepted by the agent on 23 December 2026 on the same terms: one more rule with its own choice, off until the administrator switches it on (migration 0133). Built locally with synthetic data; not legal advice, and not validated by a specialist.

Read in VLAREM II, annex 1, rubric 2.2.2, h) (`flemish-vlarem-ii-annex-1-rubrics-1-2-2026-11-03`), and arts. 5.2.2.4bis.1 to 5.2.2.4bis.10 (`flemish-vlarem-ii-1995-codex-2026-12-13`, in force since 31 March 2012):

- **When a notification is enough** (class 3): waste of one specific site or road works, at least half reused there, on the plot, an adjacent one or within 1,000 m of the road works, for at most one year. The card says that otherwise another class applies and names none, because the class depends on the kind and amount of waste.
- **What a crew meets each day** comes first: the hours, sixty working days within the year, the material allowed, the fence, the person in charge and dust. What the office arranges sits below, folded.
- **What the card leaves open.** Flie counts no working days, although the site diary could hold them: the limit covers every day of processing by whoever runs the crusher. The unit regulation for recycled granulates and local noise rules were not read, and the card says so.

## Amendment, 23 December 2026: asbestos, in every region

Status: accepted by the agent on 23 December 2026 on the same terms: one more rule with its own choice, off until the administrator switches it on (`federal_asbestos`, migration 0135). Built locally with synthetic data; not legal advice, and not validated by a specialist.

Read in the Code of well-being at work (`wellbeing-at-work-code-2017`), Book VI, title 3, arts. VI.3-4, VI.3-10, VI.3-27, VI.3-28, VI.3-33, VI.3-37, VI.3-50, VI.3-51 and VI.3-67, and title 4, art. VI.4-20, with the changes in force since 22 December 2025:

- **The first federal rule on this card.** It shows on every active site in Belgium, also when the region is not recorded, and never on a site abroad. So the page now asks the server for a site without a region too.
- **For any firm, not only asbestos removers.** What a firm does before it starts, and when a crew finds suspect material that the inventory does not list, comes first. What applies when the works themselves involve asbestos sits below, folded.
- **"You may not start" is the law's wording** (art. VI.3-10, § 1), shown as advice. Flie does not know whether the inventory was received, and it blocks nothing.
- **What the card leaves open:** the three regions' own asbestos rules, the exposure limit and measurements, the annexes, and the separate prior notice of a temporary or mobile site.

## Amendment, 23 December 2026: construction waste in Brussels

Status: accepted by the agent on 23 December 2026 on the same terms: one more rule with its own choice, off until the administrator switches it on (`regional_brussels_waste`, migration 0137). Built locally with synthetic data; not legal advice, and not validated by a specialist.

Read in Brudalex (`brussels-brudalex-2016`), arts. 1.4 to 1.7, 3.1.1, 3.5.15 and 3.7.1, and the waste ordinance (`brussels-waste-ordinance-2012`), arts. 3, 23 and 45, in the texts saved:

- **What a crew meets comes first:** hazardous waste apart on every site, sorting or sending to a facility that sorts, the signed document before transport, own waste up to 500 kg, and the firm's own collection point. What the office arranges sits below, folded.
- **500 kg is about transport, not about delivery.** Up to that weight a firm carries its own waste without a document in the vehicle and without registering as a carrier (arts. 1.5, § 2, 4°, and 3.1.1). The delivery is still shown by a document signed on receipt (art. 1.6, § 1), except at the firm's own collection point.
- **Works at a customer's place:** a firm that takes care of the waste gives the owner or manager a document (art. 1.6, § 4).
- **What the card leaves open.** The sixteen streams of art. 3.7.1, § 1, which bind sites with an environmental permit or notification, are not listed; the extra fields for hazardous waste are only mentioned; asbestos waste, soil and recycled aggregates are outside it. Flie weighs nothing and keeps no register.

This replaces "Not built: the Brussels waste transport document" above as far as the advice goes; Flie still makes no such document.

## Amendment, 24 December 2026: archaeological finds in each region

Status: accepted by the agent on 24 December 2026 on the same terms: one more rule with its own choice, off until the administrator switches it on (`regional_finds`, migration 0152). Built locally with synthetic data; not legal advice, and not validated by a specialist.

Read in the saved texts: the Flemish Immovable Heritage Decree of 12 July 2013 (`flemish-heritage-decree-2013`), art. 5.1.4, with art. 5.1.1 of its implementing decree of 16 May 2014 (`flemish-heritage-government-decree-2014`); the Brussels Planning Code (`brussels-planning-code-cobat-2004`), art. 246; and the Walloon Heritage Code (`walloon-heritage-code-2023`), arts. D.73, D.74 and D.101.

- **One choice, three texts.** Every region has its own duty, so one choice shows each site the text of its own region. A site without a recorded region shows none, unlike a federal rule.
- **The terms differ and are shown as written:** three days in Flanders and Brussels, three working days in Wallonia; the find stays untouched until the tenth day after the report in Flanders, for at most twenty-one working days in Brussels, and until the fifteenth day after the service received the report in Wallonia.
- **The crew comes first:** leave it, protect it, report it. What it can mean for the permit and for compensation sits below, folded. In Wallonia no compensation is due when the owner and the contractor did not report the find.
- **Flie's own advice is named as such:** stop at that spot and tell the supervisor, and the examples of what a find can look like, are not in the texts.
- **What the card leaves open:** the archaeological research a permit can require beforehand, metal detecting, the penalties, and the contact details of the services. Flie does not judge whether something is a find, reports nothing and counts no days.

## Amendment, 24 December 2026: construction waste in Flanders and Wallonia

Status: accepted by the agent on 24 December 2026 on the same terms: two more rules, each with its own choice, off until the administrator switches them on (`regional_flemish_waste`, `regional_walloon_waste`, migration 0153). Built locally with synthetic data; not legal advice, and not validated by a specialist.

Read in the saved texts: VLAREMA (`flemish-vlarema-2012`), arts. 1.2.1, 4.3.2, 4.3.3, 4.3.3/1, 5.2.16.1 to 5.2.16.5, 6.1.1.1 to 6.1.1.3 and 7.2.1.1, with the version of art. 4.3.2 from 1 January 2027 (`flemish-vlarema-art-4-3-2-2027-01-01`); the Flemish Materials Decree (`flemish-materials-decree-2011`), art. 25; the Walloon decree of 9 March 2023 (`walloon-waste-circularity-decree-2023`), arts. 33, 35, 47, 51, 72, 75, 100 and 268; and the Walloon government decree of 27 May 2004 (`walloon-construction-waste-storage-2004`).

- **The card of the Brussels rules, with the text of its own region.** The crew's lines come first, the office's sit below, folded. Unlike the finds, each region has its own choice, because a company can want one and not the other, and the Brussels one already existed.
- **Flanders:** what to keep apart, with the three fractions that join on 1 January 2027 named with their date; when one mixed container is allowed; the form and its two exceptions that a contractor meets; the plan before the start, the demolition certificate, the receipt for five years and the monthly register.
- **Wallonia says less, on purpose.** Art. 35 refers to sorting rules that are not in the saved texts, and the executing measures of the 1996 decree stay in force until they are changed (art. 268), so the card says that the detailed list was not read. The conditions of 2004 hold only for storage classified under heading 45.92.01; the limit of that heading is not in the saved texts either, so the card names the condition and does not judge whether a site meets it. That copy is an unofficial consolidated text.
- **What the cards leave open:** excavated soil and asbestos, which have their own rules; who counts as the producer when a subcontractor makes the waste; contracts with a collector; and penalties. Flie weighs nothing, makes no form and keeps no register. A list of removals per site is [BC52](../belgian-construction/bc52.md), which awaits the owner.
