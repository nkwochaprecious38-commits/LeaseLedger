import { createClient } from '@supabase/supabase-js';
/** Service-role client. SERVER ONLY. Bypasses RLS: use exclusively in the Stripe webhook and admin actions. */
export function supabaseAdmin() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) throw new Error('SUPABASE_SERVICE_ROLE_KEY is not configured');
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, key, { auth: { persistSession: false } });
}
