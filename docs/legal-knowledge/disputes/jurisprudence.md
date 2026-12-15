# Construction disputes — proposal for case law in the legal knowledge base

Status: proposal, 10 December 2026; nothing built and no case law saved. [Research queue](README.md) · [Source register](sources.md) · [Review factory](../review/README.md).

## Why

Most of what decides a construction dispute in Belgium is not in a statute's wording: when nuisance is "above normal", what a contractor's duty to warn covers, when a corrective measure is proportionate, whether an acceptance was tacit. Courts answer these questions case by case. Flie should be able to show a company how courts have reasoned, without ever turning one decision into a rule.

## Approach: reuse the existing architecture

No second knowledge system. A judgment is a source like any other, and what it says is a proposition like any other.

1. **Source.** Register each judgment in `scripts/legal-sources.ts` with `authority: 'CASE_LAW'` (already in the schema and used by eight Constitutional Court and Council of State sources). The title carries court, chamber where relevant, date and the official identifier (ECLI or role number). Save only an official, anonymised publication. Apply ADR 0055: no personal data of private persons in the archive; where an official copy still names private persons, do not save it.
2. **Proposition.** One proposition per distinct holding, citing exact passages of the judgment, with `kind` as for legislation. Its limitations always state: court and level, date, case identifier, the material facts the holding depends on, the legal question, the holding, what the court did *not* decide, and whether later history (appeal, cassation) was checked and how. The title starts with the court and date, never with a general rule ("Court of Cassation, [date]: ..."), so a reader cannot mistake it for legislation.
3. **Link to the statute.** The holding's proposition names the statutory propositions it interprets in its limitations. Schema 1.2.0 `relationships` has no edge for "interprets" (its types are DEPENDS_ON, DEFINES, EXCEPTION_TO, IMPLEMENTS, AMENDS, CONFLICTS_WITH and the replacement edges; see [schema and graph](../review/schema-and-graph.md)). Adding one is a factory schema change for a separate ADR amendment; this proposal does not add it.
4. **Review.** The same factory gates as legislation. The reviewer checks in addition that the holding is stated no wider than the facts allow and that the authority is CASE_LAW.

## Rules

- An individual decision is never generalised into an obligation. In scenario outputs, case law appears under *relevant judicial interpretations*, separate from *applicable legal provisions*.
- Lower-court decisions are shown as examples of reasoning, not as settled law. The Court of Cassation's and the Constitutional Court's decisions are marked as such; conflicting decisions are both kept.
- No re-identification: no names, addresses, plot numbers, satellite images or other facts that point to a real property or person, in propositions, fixtures or scenarios.
- No commercial databases or paywalled commentary.

## Sources to assess (not yet retrieved)

- Court of Cassation judgments published on Juportal.
- Decisions published through the central register of judgments, as far as publicly accessible.
- Benelux Court of Justice decisions on penalty payments (art. 1385bis is uniform Benelux law).

For each: reuse terms, anonymisation, stable identifiers and whether a script may fetch it. Record the outcome in the [source register](sources.md).

## Priority topics

Above-normal neighbour nuisance (Book 3 art. 3.101 and the earlier art. 544 case law); views and overlooking; interim injunctions to stop works and penalty payments; the contractor's duty to inform and warn; defects and acceptance; ten-year liability; delay; additional works and disputed invoices; evidence of oral orders; proportionality of corrective measures.

## Next step

Owner or a session with Justel and Juportal access: check reuse terms and anonymisation of Juportal decisions, then save three Court of Cassation decisions on neighbour nuisance as a pilot and write their propositions under [REG-f6500fe8-bb36-48a8-97e1-977438cf6ab9](../../regulations-details.md#reg-f6500fe8-bb36-48a8-97e1-977438cf6ab9) or the substantive register entry they interpret.
