import {
  openSecrets,
  type KnownProvider,
  type ProviderCatalog,
} from '../application/e-invoice-connection';
import type { EInvoiceProvider } from '../application/e-invoice-ports';
import type { MailSender } from '../application/mail-ports';
import { mockEInvoiceProvider } from '../integrations/mock/mock-e-invoice';
import { HttpEInvoiceProvider } from '../integrations/peppol/http-provider';
import { otherRecipe, readOtherApi } from '../integrations/peppol/other-api';
import { HandEInvoiceProvider, MailEInvoiceProvider } from '../integrations/peppol/other-routes';
import { PRESETS, presetOf } from '../integrations/peppol/presets';
import { D1EInvoiceConnectionStore } from './adapters/d1-e-invoice-connection-store';
import { recordSealer } from './adapters/record-cipher';
import type { Env } from './env';
import { LOOPBACK_HOSTS } from './official-providers';

const known: readonly KnownProvider[] = PRESETS.map((preset) => ({
  id: preset.id,
  label: preset.label,
  docs: preset.docs,
  fields: preset.fields,
  asks: preset.recipe.status !== undefined,
  receives: preset.recipe.inbox !== undefined,
  repeatSafe: preset.recipe.repeatSafe,
  sameAddress: preset.hosts.test === preset.hosts.production,
  note: preset.note ?? null,
}));

export const providerCatalog: ProviderCatalog = { known, readOther: readOtherApi };

export const isDemo = (env: Pick<Env, 'DEMO_MODE'>): boolean =>
  env.DEMO_MODE !== undefined && env.DEMO_MODE !== '';

/**
 * The company's Peppol provider, or null (ADR 0205): the one its administrator connected, or else
 * the mock, which exists only on a loopback host that asks for it. Any demo mode connects none,
 * and keys that do not open connect none either.
 */
export async function eInvoiceProvider(
  env: Pick<Env, 'DB' | 'EINVOICE_PROVIDER' | 'DEMO_MODE' | 'OFFICIAL_ID_KEY'>,
  hostname: string,
  mail: MailSender | null,
): Promise<EInvoiceProvider | null> {
  const stored = isDemo(env) ? null : await new D1EInvoiceConnectionStore(env.DB).get();
  if (stored === null)
    return env.EINVOICE_PROVIDER === 'mock' && LOOPBACK_HOSTS.has(hostname)
      ? mockEInvoiceProvider
      : null;
  const { provider, name, label, test, settings } = stored;
  if (provider === 'hand') return new HandEInvoiceProvider({ name, label });
  if (provider === 'mail')
    return mail === null || settings.address === undefined
      ? null
      : new MailEInvoiceProvider({ name, label }, settings.address, mail);
  const secrets = await openSecrets(await recordSealer(env), stored);
  if (secrets === null) return null;
  const call = (input: string, init: RequestInit): Promise<Response> => fetch(input, init);
  if (provider === 'other')
    return settings.api === undefined
      ? null
      : new HttpEInvoiceProvider(
          { name, label, test, baseUrl: settings.api.baseUrl, values: settings.values, secrets },
          otherRecipe(settings.api),
          call,
        );
  const preset = presetOf(provider);
  if (preset === undefined) return null;
  const environment = test ? 'test' : 'production';
  return new HttpEInvoiceProvider(
    {
      name,
      label,
      test,
      baseUrl: preset.hosts[environment],
      values: { ...settings.values, environment: test ? 'sandbox' : 'production' },
      secrets,
    },
    preset.recipe,
    call,
  );
}
