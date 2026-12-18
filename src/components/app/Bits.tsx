'use client';
import { useTransition } from 'react';

export function ConfirmButton({ action, label, confirm, className = 'btn-ghost', pendingLabel = 'Working…' }: { action: () => Promise<unknown>; label: string; confirm?: string; className?: string; pendingLabel?: string }) {
  const [pending, start] = useTransition();
  return (
    <button type="button" disabled={pending} className={className} onClick={() => { if (confirm && !window.confirm(confirm)) return; start(async () => { await action(); }); }}>
      {pending ? pendingLabel : label}
    </button>
  );
}
