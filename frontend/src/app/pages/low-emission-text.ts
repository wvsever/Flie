import type {
  EmissionFacts,
  EuroStandard,
  Fuel,
  LezRegion,
  N1Class,
  N2Mass,
  VehicleCategory,
  ZoneCriterion,
} from '../api/models';
import type { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import type { Estimate, NotChecked } from '../shared/low-emission';

/** Words for low-emission zone facts (BC21), shared by the pages that show them. */
export const fuelKey = (fuel: Fuel): MessageKey => `fuel.${fuel}`;
export const categoryKey = (category: VehicleCategory): MessageKey => `category.${category}`;
export const whyKey = (why: NotChecked): MessageKey => `planZones.why.${why}`;
export const regionKey = (region: LezRegion): MessageKey => `region.${region}`;

/** "Euro 6d-TEMP": a standard's own name, the same in every language. */
export function euroLabel(standard: EuroStandard): string {
  return standard
    .replace('euro-vi-', 'Euro VI-')
    .replace('euro-', 'Euro ')
    .replace('-temp', '-TEMP')
    .replace(/-([de])$/, (letter) => letter.toUpperCase());
}

/** "I", "II" or "III": a weight class's own name, the same in every language. */
export function n1ClassLabel(n1Class: N1Class): string {
  return n1Class.toUpperCase();
}

/** "Diesel · Van (N1) · class II · Euro 4", or "not recorded" when nothing is. */
export function emissionSummary(i18n: I18n, facts: EmissionFacts): string {
  const parts = [
    facts.fuel === null ? null : i18n.t(fuelKey(facts.fuel)),
    facts.category === null ? null : i18n.t(categoryKey(facts.category)),
    facts.category !== 'n1' || facts.n1Class === null
      ? null
      : i18n.t('emissions.classShort', { n1Class: n1ClassLabel(facts.n1Class) }),
    facts.category !== 'n2' || (facts.n2Mass ?? null) === null
      ? null
      : i18n.t(`emissions.n2Mass.${facts.n2Mass as N2Mass}`),
    facts.mobileCrane === true ? i18n.t('emissions.crane') : null,
    facts.hybridCo2 == null ? null : i18n.t('emissions.hybridShort', { co2: facts.hybridCo2 }),
    facts.euroStandard === null ? null : euroLabel(facts.euroStandard),
    facts.firstRegisteredOn === null
      ? null
      : i18n.t('emissions.registeredShort', {
          date: i18n.formatLocalDate(facts.firstRegisteredOn),
        }),
  ].filter((part): part is string => part !== null);
  return parts.length === 0 ? i18n.t('emissions.notRecorded') : parts.join(' · ');
}

/** "Diesel — Van (N1) class I: from Euro 6". */
export function criterionText(i18n: I18n, criterion: ZoneCriterion): string {
  const classes =
    criterion.n1Classes === undefined
      ? ''
      : ` ${i18n.t('zones.classes', { classes: criterion.n1Classes.map(n1ClassLabel).join(', ') })}`;
  const about = [
    ...(criterion.n2Masses ?? []).map((mass) => i18n.t(`emissions.n2Mass.${mass}`)),
    ...(criterion.kind === undefined ? [] : [i18n.t('emissions.crane')]),
    ...(criterion.hybridMaxCo2 === undefined
      ? []
      : [i18n.t('zones.hybridUpTo', { co2: criterion.hybridMaxCo2 })]),
  ];
  const params = {
    fuel: i18n.t(fuelKey(criterion.fuel)),
    categories:
      criterion.categories.map((c) => i18n.t(categoryKey(c))).join(', ') +
      classes +
      about.map((part) => `, ${part}`).join(''),
    euro: criterion.minimumEuro === null ? '' : euroLabel(criterion.minimumEuro),
  };
  return i18n.t(`zones.rule.${criterion.access}`, params);
}

/** "estimated Euro 5 from the first registration date (Flemish table)". */
export function estimateText(i18n: I18n, estimate: Estimate): string {
  return i18n.t('planZones.estimate', {
    euro: euroLabel(estimate.standard),
    table:
      estimate.region === null
        ? i18n.t('planZones.estimate.allRegions')
        : i18n.t(`planZones.estimate.${estimate.region}`),
  });
}
