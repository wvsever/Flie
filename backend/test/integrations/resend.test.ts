import { describe, expect, it } from 'vitest';
import { RESEND_ENDPOINT, ResendSender } from '../../src/integrations/mail/resend';

// ADR 0028: the Resend adapter's request, against a fake fetch. Nothing reaches Resend.
const message = {
  from: 'Synthetic Builders <copies@example.invalid>',
  to: 'ann@example.invalid',
  subject: 'Your signed copy',
  text: 'Here is your copy.',
  attachments: [
    { filename: 'signature.svg', contentType: 'image/svg+xml', contentBase64: 'PHN2Zy8+' },
  ],
  idempotencyKey: '8f0e7a3c-1d2b-4c5e-9f6a-7b8c9d0e1f2a',
};

function sender(respond: () => Response | Promise<Response>) {
  const calls: { url: string; init: RequestInit }[] = [];
  const resend = new ResendSender(message.from, 're_synthetic', (url, init) => {
    calls.push({ url, init });
    return Promise.resolve(respond());
  });
  return { resend, calls };
}

describe('Resend adapter', () => {
  it('posts the message with the key, a User-Agent and the send id as idempotency key', async () => {
    const { resend, calls } = sender(() => Response.json({ id: 'msg-1' }));
    expect(await resend.send(message)).toEqual({ ok: true, messageId: 'msg-1' });
    const [call] = calls;
    expect(call?.url).toBe(RESEND_ENDPOINT);
    const headers = new Headers(call?.init.headers);
    expect(headers.get('authorization')).toBe('Bearer re_synthetic');
    expect(headers.get('idempotency-key')).toBe(message.idempotencyKey);
    expect(headers.get('user-agent')).toMatch(/^flie\//);
    expect(JSON.parse(call?.init.body as string)).toEqual({
      from: message.from,
      to: ['ann@example.invalid'],
      subject: 'Your signed copy',
      text: 'Here is your copy.',
      attachments: [
        { filename: 'signature.svg', content: 'PHN2Zy8+', content_type: 'image/svg+xml' },
      ],
    });
  });

  it('adds the one copy address when there is one', async () => {
    const { resend, calls } = sender(() => Response.json({ id: 'msg-2' }));
    await resend.send({ ...message, cc: 'partner@example.invalid' });
    expect(JSON.parse(calls[0]?.init.body as string)).toMatchObject({
      to: ['ann@example.invalid'],
      cc: ['partner@example.invalid'],
    });
  });

  it('names why a send failed, and never throws', async () => {
    for (const [status, reason] of [
      [401, 'unauthorized'],
      [403, 'unauthorized'],
      // An id in use: the letter may be on its way, so it is not called refused.
      [409, 'unavailable'],
      [422, 'rejected'],
      [429, 'rate-limited'],
      [503, 'unavailable'],
    ] as const) {
      const { resend } = sender(() => new Response('{}', { status }));
      expect(await resend.send(message), String(status)).toEqual({ ok: false, reason });
    }
    const offline = new ResendSender(message.from, 're_synthetic', () =>
      Promise.reject(new TypeError('network')),
    );
    expect(await offline.send(message)).toEqual({ ok: false, reason: 'unavailable' });
  });
});
