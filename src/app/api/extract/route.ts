import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getProfile, logAudit, TABLES } from '@/lib/db';
import { checkCredit, spendCredit } from '@/lib/credits';
import { AiConfigError, callGemini, EXTRACTION_PROMPT, extractionSchema } from '@/lib/extraction';

export const maxDuration = 120;
const MAX_BYTES = 15 * 1024 * 1024;

export async function POST(req: Request) {
  const body = z.object({ documentId: z.string().uuid() }).safeParse(await req.json().catch(() => null));
  if (!body.success) return NextResponse.json({ error: 'Invalid request.' }, { status: 400 });
  const ctx = await getProfile();
  const { sb } = ctx;

  const { data: doc } = await sb.from(TABLES.docs).select('*').eq('id', body.data.documentId).maybeSingle();
  if (!doc) return NextResponse.json({ error: 'Document not found.' }, { status: 404 });

  const credit = await checkCredit(ctx);
  if (!credit.ok) return NextResponse.json({ error: `You have used all ${credit.limit} AI credits this month. Upgrade on the Billing page.` }, { status: 402 });

  try {
    const { data: file, error: dlErr } = await sb.storage.from('lease-documents').download(doc.storage_path);
    if (dlErr || !file) throw new Error('Could not read the uploaded file.');
    if (file.size > MAX_BYTES) throw new Error('File is larger than 15 MB.');
    const mime = doc.mime_type || 'application/pdf';
    const b64 = Buffer.from(await file.arrayBuffer()).toString('base64');
    const text = await callGemini([{ inline_data: { mime_type: mime, data: b64 } }, { text: 'Extract the lease terms as JSON.' }], { json: true, system: EXTRACTION_PROMPT });
    let json: unknown; try { json = JSON.parse(text); } catch { throw new Error('AI returned malformed JSON. No credit was used; please try again.'); }
    const parsed = extractionSchema.safeParse(json);
    if (!parsed.success) throw new Error('AI output failed validation. No credit was used; please try again.');
    await sb.from(TABLES.docs).update({ status: 'extracted', extraction: json, error: null }).eq('id', doc.id);
    await spendCredit(ctx, 'extract', doc.filename);
    await logAudit(sb, 'document.extract', 'document', doc.id, { filename: doc.filename });
    return NextResponse.json({ ok: true, extraction: parsed.data, used: credit.used + 1, limit: credit.limit });
  } catch (e) {
    const msg = e instanceof Error ? e.message : 'Extraction failed.';
    await sb.from(TABLES.docs).update({ status: 'failed', error: msg }).eq('id', doc.id);
    return NextResponse.json({ error: msg }, { status: e instanceof AiConfigError ? 503 : 502 });
  }
}
