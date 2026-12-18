import { NextResponse } from 'next/server';
import { z } from 'zod';
import { createClient } from '@supabase/supabase-js';

const schema = z.object({
  kind: z.enum(['demo', 'contact']),
  name: z.string().trim().min(1).max(120),
  email: z.string().trim().email().max(200),
  company: z.string().trim().max(160).optional(),
  size: z.string().trim().max(40).optional(),
  message: z.string().trim().max(4000).optional(),
});

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: 'Please check your name and email.' }, { status: 400 });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL, key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return NextResponse.json({ error: 'Service not configured.' }, { status: 503 });
  // anon role may INSERT only (see supabase/migrations RLS for public.ll_leads)
  const sb = createClient(url, key, { auth: { persistSession: false } });
  const { error } = await sb.from('ll_leads').insert(parsed.data);
  if (error) return NextResponse.json({ error: 'Could not save your request. Please email us instead.' }, { status: 500 });
  return NextResponse.json({ ok: true });
}
