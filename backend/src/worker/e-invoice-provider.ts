import type { EInvoiceProvider } from '../application/e-invoice-ports';
import { mockEInvoiceProvider } from '../integrations/mock/mock-e-invoice';
import type { Env } from './env';
import { LOOPBACK_HOSTS } from './official-providers';

/**
 * The Peppol provider of this installation, or null (ADR 0184). Only the mock exists, and only on
 * a loopback host: no real provider was chosen, so any other value sends nothing.
 */
export function eInvoiceProvider(
  env: Pick<Env, 'EINVOICE_PROVIDER'>,
  hostname: string,
): EInvoiceProvider | null {
  return env.EINVOICE_PROVIDER === 'mock' && LOOPBACK_HOSTS.has(hostname)
    ? mockEInvoiceProvider
    : null;
}
