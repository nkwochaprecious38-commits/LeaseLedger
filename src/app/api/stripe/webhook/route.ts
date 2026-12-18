import { NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/admin';
import { PLAN_BY_AMOUNT, verifyStripeSignature } from '@/lib/stripe-verify';
import { TABLES } from '@/lib/db';

export const runtime = 'nodejs';

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.SUPABASE_SERVICE_ROLE_KEY) return NextResponse.json({ error: 'Webhook not configured' }, { status: 503 });
  const raw = await req.text();
  if (!verifyStripeSignature(raw, req.headers.get('stripe-signature'), secret)) return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });

  const event = JSON.parse(raw) as { type: string; data: { object: Record<string, any> } }; // eslint-disable-line @typescript-eslint/no-explicit-any
  const o = event.data.object;
  const sb = supabaseAdmin();

  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    if (o.payment_status !== 'paid') return NextResponse.json({ ok: true, ignored: 'unpaid' });
    const userId = o.client_reference_id as string | null;
    const plan = PLAN_BY_AMOUNT[o.amount_total as number];
    if (!userId || !plan) return NextResponse.json({ ok: true, ignored: 'unmatched' }); // e.g. a payment made without our checkout link
    const { error: dup } = await sb.from(TABLES.payments).insert({ user_id: userId, stripe_session_id: o.id, stripe_customer_id: o.customer ?? null, plan, amount_total: o.amount_total, currency: o.currency, status: 'paid' });
    if (dup && dup.code === '23505') return NextResponse.json({ ok: true, duplicate: true });
    await sb.from(TABLES.profiles).update({ plan, plan_status: 'active', stripe_customer_id: o.customer ?? null }).eq('id', userId);
  } else if (event.type === 'customer.subscription.deleted' && o.customer) {
    await sb.from(TABLES.profiles).update({ plan: 'trial', plan_status: 'canceled' }).eq('stripe_customer_id', o.customer);
  }
  return NextResponse.json({ received: true });
}
