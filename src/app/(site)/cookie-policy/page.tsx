import { Section } from '@/components/ui';
export const metadata = { title: 'Cookie Policy' };
export default function Page() {
  return (<>
    <section className="bg-forest-900 text-white"><div className="container-page py-16 sm:py-20"><h1 className="h-display">Cookie Policy</h1><p className="mt-4 text-sage-300">Last updated December 18, 2026</p></div></section>
    <Section><div className="mx-auto max-w-[760px] space-y-6 text-[16px] leading-[27px]">
      <p>LeaseLedger uses essential cookies to keep you signed in and protect your session. We do not use advertising cookies. If we add analytics, we will update this policy and request consent where required.</p>
      <p className="rounded-[8px] bg-sage-100 p-4 text-[14px]">This document is a starting template and should be reviewed by qualified legal counsel before launch.</p>
    </div></Section>
  </>);
}
