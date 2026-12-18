import { Section } from '@/components/ui';
export const metadata = { title: 'Terms of Service' };
export default function Page() {
  return (<>
    <section className="bg-forest-900 text-white"><div className="container-page py-16 sm:py-20"><h1 className="h-display">Terms of Service</h1><p className="mt-4 text-sage-300">Last updated December 18, 2026</p></div></section>
    <Section><div className="mx-auto max-w-[760px] space-y-6 text-[16px] leading-[27px]">
      <p>By using LeaseLedger you agree to use the service lawfully and keep your credentials secure. You own your data; we host and process it to provide the service.</p><p>Subscriptions renew monthly until cancelled. AI-generated output is provided to assist professionals and must be reviewed before use in financial reporting.</p><p>The service is provided as-is to the extent permitted by law.</p>
      <p className="rounded-[8px] bg-sage-100 p-4 text-[14px]">This document is a starting template and should be reviewed by qualified legal counsel before launch.</p>
    </div></Section>
  </>);
}
