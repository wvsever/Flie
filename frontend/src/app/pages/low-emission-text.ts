import type {
  EmissionFacts,
  EuroStandard,
  Fuel,
  VehicleCategory,
  ZoneCriterion,
} from '../api/models';
import type { I18n } from '../i18n/i18n.service';
import type { MessageKey } from '../i18n/messages';
import type { NotChecked } from '../shared/low-emission';

/** Words for low-emission zone facts (BC21), shared by the pages that show them. */
export const fuelKey = (fuel: Fuel): MessageKey => `fuel.${fuel}`;
export const categoryKey = (category: VehicleCategory): MessageKey => `category.${category}`;
export const whyKey = (why: NotChecked): MessageKey => `planZones.why.${why}`;

/** "Euro 6d-TEMP": a standard's own name, the same in every language. */
export function euroLabel(standard: EuroStandard): string {
  return standard.replace('euro-', 'Euro ').replace('-temp', '-TEMP');
}

/** "Diesel · Van (N1) · Euro 4", or "not recorded" when nothing is. */
export function emissionSummary(i18n: I18n, facts: EmissionFacts): string {
  const parts = [
    facts.fuel === null ? null : i18n.t(fuelKey(facts.fuel)),
    facts.category === null ? null : i18n.t(categoryKey(facts.category)),
    facts.euroStandard === null ? null : euroLabel(facts.euroStandard),
  ].filter((part): part is string => part !== null);
  return parts.length === 0 ? i18n.t('emissions.notRecorded') : parts.join(' · ');
}

/** "Diesel — Car (M1), Van (N1): from Euro 6". */
export function criterionText(i18n: I18n, criterion: ZoneCriterion): string {
  const params = {
    fuel: i18n.t(fuelKey(criterion.fuel)),
    categories: criterion.categories.map((c) => i18n.t(categoryKey(c))).join(', '),
    euro: criterion.minimumEuro === null ? '' : euroLabel(criterion.minimumEuro),
  };
  return i18n.t(`zones.rule.${criterion.access}`, params);
}
