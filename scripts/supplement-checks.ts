import type { Supplement } from '../frontend/src/app/pages/sector-allowances-data.ts';

/**
 * Where the saved agreement states each supplement: the Dutch words just before its percentage, in
 * the order of the entry's percentages. `{t}` stands for the total, 110 for a supplement of 10.
 */
export const SEEN: Readonly<Record<string, readonly string[]>> = {
  'shift-morning': ['6 en 14 uur betaald tegen {t} pct.'],
  'shift-afternoon': ['14 en 22 uur betaald tegen {t} pct.'],
  'shift-night': ['- 22 en 6 uur betaald tegen {t} pct.'],
  night: ['gepresteerde uren tussen 22 en 6 uur worden betaald tegen {t} pct.'],
  tide: ['tussen 18 en 22 uur gepresteerde uren betaald tegen {t} pct.'],
  'scaffold-10': ['meer dan 10 meter in de ruimte'],
  'scaffold-15': ['meer dan 15 meter in de ruimte'],
  'high-rise': [
    'werken op een hoogte van 25 tot 40 meter',
    'werken op een hoogte van 40 tot 60 meter',
    'werken op een hoogte van 60 tot 80 meter',
    'werken op een hoogte van 80 meter en hoger',
  ],
  'cooling-towers': [
    'werken op een hoogte van 25 tot 40 meter',
    'werken op een hoogte van 40 tot 60 meter',
    'werken op een hoogte van 60 tot 80 meter',
    'werken op een hoogte van 80 meter en hoger',
  ],
  'slate-roofs': ['wanneer er kroonlijsten ontbreken'],
  'steel-painting': ['schilderen van metalen gebinten en pylonen op een minimum van 15 m hoogte'],
  slipform: ['werken met continu glijbekisting op minder dan 25 m hoogte'],
  trenches: ['uitgevoerd in nauwe sleuven met een diepte van ten minste 1,70 m'],
  galleries: ['overeenkomstig het algemeen reglement voor de arbeidsbescherming, is gewaarborgd'],
  'rock-rippers': ['(rotsachtig talud en gevaarlijke werkomstandigheden)'],
  gutters: [
    'voorzover de arbeiders zich bevinden op hangladders, hangende loopplanken, hangbruggen of hangsteigers',
  ],
  'spindle-moulder': ['het werk aan de topmachine'],
  'unstable-demolition': ['slopingswerken aan gebouwen die in wankele toestand verkeren'],
  refineries: ['werken in de warme zone van kerncentrales'],
  'rock-scalers': ['vanaf 15 meter hoogte in de ruimte'],
  'spires-build': ['bouwen en herstellen van torenspitsen'],
  'spires-repair': [
    'herstellingen in opzoeking uitgevoerd aan de bekleding van torenspitsen en koepels',
  ],
  'chimneys-build': ['bouwen van fabrieksschoorstenen'],
  'chimneys-repair': ['herstellingen van fabrieksschoorstenen'],
  weathercocks: ['plaatsen, wegnemen en onderhouden van torenhanen'],
  'rolling-frame': ['plaatsen en herstellingen van dakbekledingen op rollend raam'],
  torch: ['geschilderde, gegalvaniseerde of verloodde metalen'],
  spray: ['pistoolschilderwerken en verstuivingwerken'],
  sandblasting: ['reinigen met zandstralen'],
  tar: ['of die rechtstreeks in contact komen met die producten'],
  'cutting-disc': ['als tenminste 1 uur lang ononderbroken wordt gewerkt'],
  cement: ['het uitgieten van zakken cement in de betonmolen'],
  'plaster-scraping': [
    'belangrijke schraapwerkzaamheden op stukadoorswerken door arbeiders stukadoors',
  ],
  'wood-treatment': ['bewerking van het aldus behandelde hout'],
  boilers: ['herstelling van stookketels (vuurvaste stenen)'],
  tunnels: ['graven van putten en tunnels met de kaphamer'],
  exposure: ['werken voor ontstopping van riolen in gebouwen'],
  cesspits: ['het buitenwerk met het cementgum'],
  'cesspits-tar': ['het binnenwerk met het cementgum'],
  roofing: ['belast met werken van effectieve dakbedekking'],
  'glass-wool': ['wanneer zij los glaswol gebruiken'],
  breakers: ['het mechanische heiblok of de pneumatische hamer'],
  'heavy-breakers': ['betonbreker van minstens 15 kilo'],
  paving: ['bestratingwerken'],
  asphalt: ['de harkers en de walsbestuurders'],
  lime: ['de chauffeurs doorlopend tewerkgesteld op een dergelijke bouwplaats'],
  'thermal-lance': ['- buiten', '- binnen'],
  'compressed-air': [
    '- 0 tot 1 250 g/cm 2',
    '- 1 251 tot 2 000 g/cm 2',
    '- 2 001 tot 2 500 g/cm 2',
    '- 2 501 tot 3 000 g/cm 2',
  ],
};

const inText = (value: number): string => String(value).replace('.', ',');
const escape = (value: string): string => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Whether the page shows these words followed by this percentage. */
function shows(page: string, words: string, percent: number): boolean {
  if (words.includes('{t}')) return page.includes(words.replace('{t}', String(100 + percent)));
  return new RegExp(`${escape(words)}[ .]+${inText(percent)}(?![\\d,])`).test(page);
}

/** What is wrong with the supplements (BC35, ADR 0074): a percentage the saved text does not show. */
export function supplementProblems(
  supplements: readonly Supplement[],
  seen: Readonly<Record<string, readonly string[]>>,
  page: string | null,
): string[] {
  if (page === null) return ['the text of the supplements is not saved'];
  const problems: string[] = [];
  const ids = new Set<string>();
  for (const { id, percents, text } of supplements) {
    if (ids.has(id)) problems.push(`${id}: listed twice`);
    ids.add(id);
    if ([text.en, text.nl, text.fr].some((one) => one.trim() === '')) {
      problems.push(`${id}: a text is empty`);
    }
    const words = seen[id] ?? [];
    if (words.length !== percents.length)
      problems.push(`${id}: not every percentage has its words`);
    percents.forEach((percent, index) => {
      const own = words[index];
      if (own !== undefined && !shows(page, own, percent)) {
        problems.push(`${id}: ${percent}% not in its text`);
      }
    });
  }
  return problems;
}
