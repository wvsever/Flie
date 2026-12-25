import type { SiteRegion } from '../api/models';
import type { MessageKey } from '../i18n/messages';
import { ROAD_CODES_IN_FORCE, type CrewSitePermit } from './site-permit-rules';

/** One line of the signal person's checklist, and whether a text read asks it or Flie advises it. */
export interface GuidingLine {
  readonly text: MessageKey;
  readonly law: boolean;
}

/**
 * The checklist for the person who guides traffic at road works (BC16, ADR 0167), for a site's
 * region and a day: the 1975 Road Code until 31 May 2027, the four codes of 2024 and 2025 from
 * 1 June 2027. A line is marked as law only where a text read asks it for that region and day;
 * without a recorded region, only where every region's text does. An AI reading; no lawyer
 * checked it. It decides nothing and no answer is kept.
 */
export function guidingLines(region: SiteRegion | null, today: string): GuidingLine[] {
  const from = today >= ROAD_CODES_IN_FORCE;
  const brussels = region === 'brussels';
  const wallonia = region === 'wallonia';
  // The 1999 decree on signs leans on the repealed code in Flanders and Brussels; the Walloon
  // decree of 2020 does not.
  const signs = !from || wallonia;
  const law = (text: MessageKey): GuidingLine => ({ text, law: true });
  const line = (text: MessageKey, isLaw: boolean): GuidingLine => ({ text, law: isLaw });
  return [
    line('guiding.named', false),
    law('guiding.task'),
    law('guiding.instructed'),
    from && brussels ? law('guiding.age18') : line('guiding.young', false),
    law(from ? 'guiding.disc.from' : 'guiding.disc.until'),
    from ? law(`guiding.vest.${region ?? 'unknown'}`) : line('guiding.vest.until', false),
    law(from ? 'guiding.powers.from' : 'guiding.powers.until'),
    law('guiding.police'),
    line('guiding.lights', from && brussels),
    line('guiding.stand', false),
    ...(brussels ? [law('guiding.bothSides')] : []),
    line('guiding.signsFirst', signs),
    line('guiding.permitKept', !from && (region === 'flanders' || brussels)),
    line('guiding.permitShown', signs),
    line('guiding.check', wallonia),
    line('guiding.endOfDay', signs),
  ];
}

/** The title names the function as the texts in force name it. */
export const guidingTitle = (today: string): MessageKey =>
  today >= ROAD_CODES_IN_FORCE ? 'guiding.title.from' : 'guiding.title.until';

/** Whether a permit is one for the street, beside which the crew reads the checklist. */
export const onTheStreet = (permit: Pick<CrewSitePermit, 'kind'>): boolean =>
  permit.kind !== 'other';
