import { PRODUCTS } from '@/lib/content/products';
import { PageHero, Blocks } from '@/components/marketing/PageKit';
export const metadata = { title: 'Platform', description: PRODUCTS.platform.lead };
export default function Page() { const p = PRODUCTS.platform; return <><PageHero p={p} /><Blocks blocks={p.blocks} /></>; }
