import crypto from 'node:crypto';

/** Verifies Stripe's signature (HMAC-SHA256 over `${timestamp}.${rawBody}`) without needing the Stripe SDK. */
export function verifyStripeSignature(raw: string, header: string | null, secret: string, toleranceSec = 300) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => { const i = p.indexOf('='); return [p.slice(0, i), p.slice(i + 1)]; }));
  const t = Number(parts['t']); if (!t || Math.abs(Date.now() / 1000 - t) > toleranceSec) return false;
  const expected = crypto.createHmac('sha256', secret).update(`${parts['t']}.${raw}`).digest('hex');
  return header.split(',').filter((p) => p.startsWith('v1=')).some((p) => { const sig = p.slice(3); return sig.length === expected.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected)); });
}
