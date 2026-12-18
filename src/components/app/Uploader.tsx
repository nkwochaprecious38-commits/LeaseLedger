'use client';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { UploadCloud, Loader2, CheckCircle2, AlertTriangle } from 'lucide-react';
import { supabaseBrowser } from '@/lib/supabase/client';

type Row = { id: string; filename: string; status: string; created_at: string; error: string | null };
const OK_TYPES = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'];

export default function Uploader({ userId, docs }: { userId: string; docs: Row[] }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ kind: 'err' | 'ok'; text: string; docId?: string } | null>(null);
  const [drag, setDrag] = useState(false);

  async function handle(file: File) {
    setMsg(null);
    if (!OK_TYPES.includes(file.type)) return setMsg({ kind: 'err', text: 'Upload a PDF, PNG, JPG or WebP file.' });
    if (file.size > 15 * 1024 * 1024) return setMsg({ kind: 'err', text: 'File is larger than 15 MB.' });
    const sb = supabaseBrowser();
    setBusy('Uploading…');
    const path = `${userId}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]+/g, '_')}`;
    const up = await sb.storage.from('lease-documents').upload(path, file, { contentType: file.type });
    if (up.error) { setBusy(null); return setMsg({ kind: 'err', text: `Upload failed: ${up.error.message}` }); }
    const { data: doc, error } = await sb.from('ll_documents').insert({ filename: file.name, storage_path: path, size_bytes: file.size, mime_type: file.type }).select('id').single();
    if (error || !doc) { setBusy(null); return setMsg({ kind: 'err', text: `Could not record the upload: ${error?.message}` }); }
    setBusy('Reading the document with AI… this can take up to a minute.');
    const res = await fetch('/api/extract', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ documentId: doc.id }) });
    const j = await res.json().catch(() => ({}));
    setBusy(null);
    if (!res.ok) { setMsg({ kind: 'err', text: j.error || 'Extraction failed.', docId: doc.id }); router.refresh(); return; }
    setMsg({ kind: 'ok', text: 'Abstract ready. Review it and create the lease.', docId: doc.id });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); const f = e.dataTransfer.files?.[0]; if (f) void handle(f); }}
        className={`card flex flex-col items-center px-6 py-14 text-center transition ${drag ? 'border-forest-700 bg-sage-100' : ''}`}>
        {busy ? <Loader2 className="animate-spin text-forest-700" size={34} /> : <UploadCloud className="text-forest-700" size={34} />}
        <h2 className="mt-3 font-serif text-[26px]">{busy ?? 'Drop a lease document here'}</h2>
        {!busy && <><p className="lead mt-1">PDF or image, up to 15 MB. Uses 1 AI credit per extraction.</p>
          <button className="btn-dark mt-5" onClick={() => input.current?.click()}>Choose file</button></>}
        <input ref={input} type="file" accept=".pdf,image/png,image/jpeg,image/webp" className="sr-only" aria-label="Lease document" onChange={(e) => { const f = e.target.files?.[0]; if (f) void handle(f); e.target.value = ''; }} />
      </div>
      {msg && (
        <div role={msg.kind === 'err' ? 'alert' : 'status'} className={`flex items-center justify-between gap-4 rounded-[10px] p-4 text-[14px] ${msg.kind === 'err' ? 'bg-red-50 text-red-800' : 'bg-sage-100 text-forest-800'}`}>
          <span className="flex items-center gap-2">{msg.kind === 'err' ? <AlertTriangle size={16} /> : <CheckCircle2 size={16} />}{msg.text}</span>
          {msg.kind === 'ok' && msg.docId && <Link href={`/app/leases/new?doc=${msg.docId}`} className="btn-dark">Review & create lease</Link>}
        </div>
      )}
      <div className="card overflow-x-auto">
        <table className="w-full min-w-[560px] text-left text-[14px]">
          <thead><tr className="border-b border-sage-200 bg-sage-50 text-[12px] uppercase tracking-wide text-sage-500"><th className="p-4">Document</th><th className="p-4">Status</th><th className="p-4">Uploaded</th><th className="p-4" /></tr></thead>
          <tbody>
            {docs.map((d) => (
              <tr key={d.id} className="border-b border-sage-100"><td className="p-4">{d.filename}</td>
                <td className="p-4"><span className={`rounded px-2 py-0.5 text-[12px] ${d.status === 'extracted' ? 'bg-lime-tag/60' : d.status === 'failed' ? 'bg-red-100 text-red-800' : 'bg-sage-200'}`}>{d.status}</span>{d.error && <div className="mt-1 max-w-[320px] text-[12px] text-red-700">{d.error}</div>}</td>
                <td className="p-4 text-sage-500">{new Date(d.created_at).toLocaleDateString()}</td>
                <td className="p-4 text-right">{d.status === 'extracted' && <Link href={`/app/leases/new?doc=${d.id}`} className="text-forest-700 underline">Review & create</Link>}</td></tr>
            ))}
            {docs.length === 0 && <tr><td colSpan={4} className="p-8 text-center text-sage-500">No documents yet.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
