import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

export function ArrowLink({ href, children, light = false }: { href: string; children: React.ReactNode; light?: boolean }) {
  return (
    <Link href={href} className={`group inline-flex items-center gap-2 text-[14px] font-medium ${light ? 'text-white' : 'text-ink'}`}>
      {children}
      <span className={`flex h-6 w-6 items-center justify-center rounded-[4px] transition-transform group-hover:translate-x-0.5 ${light ? 'bg-white text-forest-950' : 'bg-ink text-white'}`}>
        <ArrowRight size={14} />
      </span>
    </Link>
  );
}

export function Eyebrow({ children, center = false, light = false }: { children: React.ReactNode; center?: boolean; light?: boolean }) {
  return <p className={`eyebrow ${center ? 'text-center' : ''} ${light ? '!text-sage-400' : ''}`}>{children}</p>;
}

export function Section({ children, className = '', tone = 'white', id }: { children: React.ReactNode; className?: string; tone?: 'white' | 'sage' | 'dark' | 'mist'; id?: string }) {
  const bg = { white: 'bg-white', sage: 'bg-sage-100', dark: 'bg-forest-950 text-white', mist: 'bg-sage-50' }[tone];
  return (
    <section id={id} className={`${bg} py-16 sm:py-24 ${className}`}>
      <div className="container-page">{children}</div>
    </section>
  );
}

export function Cta({ href = '/book-a-demo', children = 'Book a demo', variant = 'light' }: { href?: string; children?: React.ReactNode; variant?: 'light' | 'dark' | 'lime' | 'ghost-dark' | 'ghost' }) {
  return <Link href={href} className={`btn-${variant}`}>{children}</Link>;
}

export { ArrowRight, ArrowUpRight };
