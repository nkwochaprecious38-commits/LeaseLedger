import Link from 'next/link';
import { PageHero } from '@/components/marketing/PageKit';
import { Section } from '@/components/ui';
import { TourPanel } from '@/components/marketing/HomeClient';
export const metadata = { title: 'Product Tours' };
export default function Page() {
  return (<>
    <PageHero p={{ path: '/product-tours', eyebrow: 'Product tours', title: 'Explore LeaseLedger at your own pace', lead: 'The fastest tour is your own data: create a free account and upload a lease.', cta: ['Start free trial', '/signup'], blocks: [] }} />
    <Section><div className="mx-auto max-w-[900px]"><div className="rounded-[14px] bg-sage-100 p-6 sm:p-10"><TourPanel /></div><p className="mt-6 text-center text-[15px] text-[#5b6557]">Guided video tours are coming soon. <Link href="/contact" className="underline">Contact us</Link> with questions in the meantime.</p></div></Section>
  </>);
}
