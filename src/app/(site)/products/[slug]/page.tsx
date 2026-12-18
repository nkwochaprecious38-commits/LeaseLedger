import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { PRODUCTS } from '@/lib/content/products';
import { PageHero, Blocks } from '@/components/marketing/PageKit';

export function generateStaticParams() { return Object.keys(PRODUCTS).filter((k) => k !== 'platform').map((slug) => ({ slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = PRODUCTS[(await params).slug];
  return p ? { title: p.title, description: p.lead } : {};
}
export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = slug === 'platform' ? null : PRODUCTS[slug];
  if (!p) notFound();
  return <><PageHero p={p} /><Blocks blocks={p.blocks} /></>;
}
