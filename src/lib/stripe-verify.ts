import { createHmac, timingSafeEqual } from 'crypto';

/** Verifies a Stripe webhook signature (v1 scheme) without the Stripe SDK. */
export function verifyStripeSignature(payload: string, header: string | null, secret: string, toleranceSec = 300): boolean {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => { const i = p.indexOf('='); return [p.slice(0, i), p.slice(i + 1)]; }));
  const t = header.split(',').find((p) => p.startsWith('t='))?.slice(2);
  const sigs = header.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  void parts;
  if (!t || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > toleranceSec) return false;
  const expected = createHmac('sha256', secret).update(`${t}.${payload}`).digest('hex');
  return sigs.some((s) => s.length === expected.length && timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}

export const PLAN_BY_AMOUNT: Record<number, 'starter' | 'professional' | 'business'> = { 4700: 'starter', 5700: 'professional', 9700: 'business' };
