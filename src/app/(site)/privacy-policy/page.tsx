import { Section } from '@/components/ui';
export const metadata = { title: 'Privacy Policy' };
export default function Page() {
  return (<>
    <section className="bg-forest-900 text-white"><div className="container-page py-16 sm:py-20"><h1 className="h-display">Privacy Policy</h1><p className="mt-4 text-sage-300">Last updated December 18, 2026</p></div></section>
    <Section><div className="mx-auto max-w-[760px] space-y-6 text-[16px] leading-[27px]">
      <p>LeaseLedger collects the information you provide when you create an account, upload documents or contact us: name, work email, organization details, lease data and usage information.</p><p>We use it to provide the service, secure accounts, process payments through Stripe and improve the product. Documents you submit for AI processing are sent to our AI provider solely to generate your output.</p><p>We do not sell personal data. You can request access, correction or deletion at any time through the Contact page.</p>
      <p className="rounded-[8px] bg-sage-100 p-4 text-[14px]">This document is a starting template and should be reviewed by qualified legal counsel before launch.</p>
    </div></Section>
  </>);
}
