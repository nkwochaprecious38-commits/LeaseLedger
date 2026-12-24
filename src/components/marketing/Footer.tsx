import Link from 'next/link';
import Logo from '@/components/Logo';
import { FOOTER } from '@/lib/site';
import { Linkedin, Youtube } from 'lucide-react';

export function FooterCta({ title = 'It just works, so that you can too.' }: { title?: string }) {
  return (
    <div className="bg-forest-950 pt-6">
      <div className="mx-auto max-w-[1440px] px-3 sm:px-5">
        <div className="relative overflow-hidden rounded-[14px] border border-white/5 bg-forest-900 px-6 py-12 sm:px-24 sm:py-16">
          <div className="absolute inset-0 hero-noise opacity-60" />
          <div className="relative flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <h2 className="max-w-[640px] font-serif text-[34px] leading-[1.1] text-white sm:text-[44px]">{title}</h2>
            <Link href="/signup" className="btn-light">Start free trial</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Footer({ cta = true }: { cta?: boolean }) {
  return (
    <footer className="bg-forest-950 text-white">
      {cta && <FooterCta />}
      <div className="container-page pb-8 pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_3fr]">
          <div>
            <Logo light />
            <p className="mt-4 max-w-[240px] text-[14px] text-sage-400">Lease accounting software with auditable AI.</p>
            <div className="mt-6 flex gap-2">
              <a aria-label="YouTube" href="#" className="flex h-8 w-8 items-center justify-center rounded bg-white/10 hover:bg-white/20"><Youtube size={16} /></a>
              <a aria-label="LinkedIn" href="#" className="flex h-8 w-8 items-center justify-center rounded bg-white/10 hover:bg-white/20"><Linkedin size={16} /></a>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {FOOTER.map((c) => (
              <div key={c.title}>
                <p className="mb-4 text-[16px] text-sage-400">{c.title}</p>
                <ul className="space-y-3">
                  {c.links.map(([l, h]) => (
                    <li key={l}><Link href={h} className="text-[13px] leading-[18px] text-white/90 hover:text-lime-cta">{l}</Link></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-20 flex flex-col justify-between gap-3 text-[12px] text-sage-400 sm:flex-row">
          <div className="flex gap-6">
            <Link href="/privacy-policy">Privacy Policy</Link>
            <Link href="/terms-of-service">Terms of Service</Link>
            <Link href="/cookie-policy">Cookie Policy</Link>
          </div>
          <p>© {new Date().getFullYear()} LeaseLedger. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
