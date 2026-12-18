import Link from 'next/link';

export function LogoMark({ className = 'h-8 w-auto', light = false }: { className?: string; light?: boolean }) {
  const main = light ? '#ffffff' : '#033c3b';
  return (
    <svg viewBox="0 0 130 112" className={className} aria-hidden="true">
      <path d="M12 40 L34 31 V96 H12 Z" fill={main} />
      <path d="M40 14 L86 4 V92 L40 96 Z" fill={main} />
      <path d="M92 18 L112 28 V58 H92 Z" fill={main} opacity=".0" />
      <path d="M56 28h24M56 42h24M56 56h24" stroke={light ? '#033c3b' : '#fff'} strokeWidth="5" strokeLinecap="round" />
      <path d="M4 104 C 40 82, 96 84, 126 100 C 94 92, 44 92, 4 104Z" fill={main} />
      <circle cx="98" cy="72" r="22" fill="#2ca67b" />
      <path d="M88 72 l8 8 l15 -16" stroke="#fff" strokeWidth="5.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function Logo({ light = false, size = 'md' }: { light?: boolean; size?: 'sm' | 'md' | 'lg' }) {
  const h = size === 'lg' ? 'h-9' : size === 'sm' ? 'h-6' : 'h-7';
  const t = size === 'lg' ? 'text-[26px]' : size === 'sm' ? 'text-[17px]' : 'text-[21px]';
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="LeaseLedger home">
      <LogoMark className={`${h} w-auto`} light={light} />
      <span className={`${t} font-bold tracking-tight`} style={{ fontFamily: 'var(--font-sans)' }}>
        <span className={light ? 'text-white' : 'text-[#033c3b]'}>Lease</span>
        <span className={light ? 'text-[#7be0b0]' : 'text-[#2ca67b]'}>Ledger</span>
      </span>
    </Link>
  );
}
