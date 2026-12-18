export type PlanId = 'trial' | 'starter' | 'professional' | 'business';

export type Plan = {
  id: PlanId; name: string; price: number; blurb: string; leases: number; aiCredits: number; seats: number;
  features: string[]; link: string; popular?: boolean;
};

// Stripe Payment Links are public URLs; they can be overridden with env vars.
export const PLANS: Plan[] = [
  {
    id: 'starter', name: 'Starter', price: 47, blurb: 'For small portfolios getting off spreadsheets.', leases: 25, aiCredits: 25, seats: 1,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || 'https://buy.stripe.com/test_bJe9AT7cYdBH3Fx5NE2Ji00',
    features: ['Up to 25 leases', '25 AI credits per month', 'ASC 842 and IFRS 16 schedules', 'Journal entry export (CSV)', 'Email support'],
  },
  {
    id: 'professional', name: 'Professional', price: 57, blurb: 'For growing teams that close every month.', leases: 100, aiCredits: 100, seats: 3, popular: true,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_PROFESSIONAL || 'https://buy.stripe.com/test_aFa8wP7cYdBHgsjgsi2Ji01',
    features: ['Up to 100 leases', '100 AI credits per month', 'Everything in Starter', 'Ledgi assistant', 'Disclosures and maturity reports', 'Priority support'],
  },
  {
    id: 'business', name: 'Business', price: 97, blurb: 'For multi-entity groups and advisory firms.', leases: 500, aiCredits: 400, seats: 10,
    link: process.env.NEXT_PUBLIC_STRIPE_LINK_BUSINESS || 'https://buy.stripe.com/test_3cIeVdgNyeFL2Bt4JA2Ji02',
    features: ['Up to 500 leases', '400 AI credits per month', 'Everything in Professional', 'Per-lease currency tracking', 'Audit log export', 'Onboarding session'],
  },
];

export const TRIAL = { id: 'trial' as PlanId, name: 'Free trial', price: 0, leases: 5, aiCredits: 5, seats: 1 };

export function planLimits(id: string | null | undefined) {
  if (id === 'trial' || !id) return TRIAL;
  return PLANS.find((p) => p.id === id) ?? TRIAL;
}

export function paymentLink(plan: Plan, userId: string, email?: string | null) {
  const u = new URL(plan.link);
  u.searchParams.set('client_reference_id', userId);
  if (email) u.searchParams.set('prefilled_email', email);
  return u.toString();
}
