import LeadForm from '@/components/forms/LeadForm';
import { Section } from '@/components/ui';
export const metadata = { title: 'Contact' };
export default function Page() {
  return (
    <>
      <section className="bg-forest-900 text-white"><div className="container-page py-16 sm:py-24"><p className="mb-5 text-[15px] text-sage-400">Contact</p><h1 className="h-display">We’re here to help.</h1></div></section>
      <Section><div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-8">
          {[['Sales', 'Questions about plans, demos and partnerships.'], ['Support', 'Help with your workspace, uploads or billing. Signed-in users can reach us from Settings.'], ['Security', 'Report a vulnerability or request our security overview.']].map(([t, b]) => <div key={t}><h3 className="font-serif text-[26px]">{t}</h3><p className="lead mt-1">{b}</p></div>)}
        </div>
        <LeadForm kind="contact" />
      </div></Section>
    </>
  );
}
