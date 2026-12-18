import Link from 'next/link';
import Logo from '@/components/Logo';
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-6 py-8 sm:px-14">
        <Logo />
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-10">{children}</div>
        <p className="text-[12px] text-sage-500"><Link href="/privacy-policy" className="hover:underline">Privacy</Link> · <Link href="/terms-of-service" className="hover:underline">Terms</Link></p>
      </div>
      <div className="relative hidden overflow-hidden bg-forest-900 lg:block">
        <div className="hero-noise absolute inset-0" />
        <div className="relative flex h-full flex-col justify-center px-16 text-white">
          <p className="mb-5 text-[15px] text-sage-400">Auditable AI for lease accounting</p>
          <h2 className="font-serif text-[48px] leading-[1.05]">Every number ties back to its source.</h2>
          <p className="mt-6 max-w-[440px] text-[17px] leading-[26px] text-sage-300">Extract lease terms, compute ASC 842 and IFRS 16 schedules and post journal entries in one governed workspace.</p>
        </div>
      </div>
    </div>
  );
}
