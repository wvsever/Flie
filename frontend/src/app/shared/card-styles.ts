/**
 * Styles shared by the cards on Today. They live here, not in the global stylesheet, so that
 * only the lazily loaded pages that use them download them.
 */

/** A card's title row: a small icon tile, the title, and optional meta on the right. */
export const CARD_HEAD_STYLES = `
.card-head {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 0.75rem;
}

.card-head > h2 {
  flex: 1 1 auto;
  min-width: 0;
  margin: 0;
  font-size: 1.0625rem;
}

.card-head > .card-meta {
  flex: 0 1 auto;
  margin: 0;
  color: var(--muted);
  font-size: 0.8125rem;
  text-align: end;
}

.card-icon {
  display: grid;
  flex: 0 0 auto;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 9px;
  background: var(--accent-soft);
  color: var(--accent);
}

/* A short state in words with a coloured dot; the words carry the meaning, not the colour. */
`;

/** A short state in words with a coloured dot; the words carry the meaning, not the colour. */
export const PILL_STYLES = `
.pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.375rem 0.875rem;
  border-radius: 999px;
  background: var(--surface-2);
  color: var(--text);
  font-weight: 700;
}

.pill::before {
  content: '';
  flex: 0 0 auto;
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--muted);
}

.pill[data-tone='ok'] {
  background: var(--accent-soft);
  color: var(--ok);
}

.pill[data-tone='ok']::before {
  background: var(--ok);
}

.pill[data-tone='warn'] {
  background: var(--warn-soft);
  color: var(--warn);
}

.pill[data-tone='warn']::before {
  background: var(--warn);
}
`;

/** Days in order: the day in a fixed column, then what happens; today stands out. */
export const AGENDA_STYLES = `
.agenda {
  container-type: inline-size;
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Each day shares the list's columns, so the day column is as wide as its longest label. */
.agenda > li {
  display: grid;
  grid-column: 1 / -1;
  grid-template-columns: subgrid;
  gap: 0.125rem 0.75rem;
  align-items: baseline;
  padding: 0.5rem 0.625rem;
  border-radius: 8px;
}

.agenda > li + li {
  border-top: 1px solid var(--border);
}

.agenda > li[data-today] {
  background: var(--accent-soft);
  border-top-color: transparent;
}

.agenda > li[data-today] + li {
  border-top-color: transparent;
}

.agenda-day {
  font-weight: 700;
}

.agenda-time {
  font-variant-numeric: tabular-nums;
  font-weight: 600;
}

.agenda-slot {
  position: relative;
  display: grid;
  min-width: 0;
}

.agenda-what {
  color: var(--muted);
  font-size: 0.9375rem;
  overflow-wrap: anywhere;
}

/* Where the card is wide enough, the time and the site share one line. */
@container (min-width: 22rem) {
  .agenda-slot {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 0 0.75rem;
  }

  .agenda-what {
    font-size: 1rem;
  }
}

@media (max-width: 380px) {
  .agenda > li {
    grid-template-columns: minmax(0, 1fr);
  }
}
`;
