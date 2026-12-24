import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { Api } from '../api/api';
import type { Worksite } from '../api/models';
import { SiteAsbestosCard } from './site-asbestos';
import { SiteCrusherCard } from './site-crusher';
import { SiteDewateringCard } from './site-dewatering';
import { hasDustRules, SiteDustCard } from './site-dust';
import { SiteFindsCard } from './site-finds';
import { RULE_CARD_NAMES, SiteRuleCard } from './site-rule-card';
import { SiteSoilCard } from './site-soil';
import { SiteWasteCard } from './site-waste';

/**
 * The regional and federal rules the company shows on a site's page (BC39, ADR 0093). The server answers which
 * ones it switched on. Without an answer, offline or from an older server, the page keeps what it
 * showed before the choice existed: the dust rules.
 */
@Component({
  selector: 'flie-site-regional-rules',
  imports: [
    SiteAsbestosCard,
    SiteDustCard,
    SiteDewateringCard,
    SiteSoilCard,
    SiteCrusherCard,
    SiteWasteCard,
    SiteFindsCard,
    SiteRuleCard,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (shown().includes('asbestos')) {
      <flie-site-asbestos />
    }
    @if (shown().includes('dust')) {
      <flie-site-dust [site]="site()" />
    }
    @if (shown().includes('dewatering')) {
      <flie-site-dewatering />
    }
    @if (shown().includes('flemish-soil')) {
      <flie-site-soil region="flanders" />
    }
    @if (shown().includes('flemish-crusher')) {
      <flie-site-crusher />
    }
    @if (shown().includes('walloon-soil')) {
      <flie-site-soil region="wallonia" />
    }
    @if (shown().includes('brussels-soil')) {
      <flie-site-soil region="brussels" />
    }
    @if (shown().includes('brussels-waste')) {
      <flie-site-waste region="brussels" />
    }
    @if (shown().includes('flemish-waste')) {
      <flie-site-waste region="flanders" />
    }
    @if (shown().includes('walloon-waste')) {
      <flie-site-waste region="wallonia" />
    }
    @if (shown().includes('finds') && site().region; as region) {
      <flie-site-finds [region]="region" />
    }
    @for (rule of cards(); track rule) {
      <flie-site-rule-card [rule]="rule" />
    }
  `,
})
export class SiteRegionalRules {
  private readonly api = inject(Api);
  readonly site = input.required<Worksite>();
  /** The rules on the page now, so it can link to their cards. */
  readonly shownRules = output<readonly string[]>();
  private readonly siteId = computed(() => this.site().id);
  /** Also without a recorded region: a federal rule holds there too. */
  private readonly asks = computed(
    () => this.site().state === 'active' && this.site().country === 'BE',
  );
  private readonly rules = signal<readonly string[]>([]);
  protected readonly shown = computed(() => (this.asks() ? this.rules() : []));
  protected readonly cards = computed(() =>
    RULE_CARD_NAMES.filter((rule) => this.shown().includes(rule)),
  );

  constructor() {
    effect(() => {
      this.shownRules.emit(this.shown());
    });
    effect(() => {
      if (this.asks()) void this.load(this.siteId());
    });
  }

  private async load(siteId: string): Promise<void> {
    let rules: readonly string[] = hasDustRules(this.site()) ? ['dust'] : [];
    try {
      rules = (
        await this.api.get<{ rules: readonly string[] }>(`/worksites/${siteId}/regional-rules`)
      ).rules;
    } catch {
      // Advice that cannot be read is no reason for an error on the site's page.
    }
    if (this.siteId() === siteId) this.rules.set(rules);
  }
}
