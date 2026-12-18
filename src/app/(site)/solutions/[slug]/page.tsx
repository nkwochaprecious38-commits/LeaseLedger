import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { SOLUTIONS } from '@/lib/content/solutions';
import { PageHero, Blocks } from '@/components/marketing/PageKit';

export function generateStaticParams() { return Object.keys(SOLUTIONS).filter((k) => k !== 'trusted-ai').map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = SOLUTIONS[(await params).slug];
  return p ? { title: p.title, description: p.lead } : {};
}
export default async function SolutionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = slug === 'trusted-ai' ? null : SOLUTIONS[slug];
  if (!p) notFound();
  return <><PageHero p={p} /><Blocks blocks={p.blocks} /></>;
}
