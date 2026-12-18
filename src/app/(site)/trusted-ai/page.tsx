import { SOLUTIONS } from '@/lib/content/solutions';
import { PageHero, Blocks } from '@/components/marketing/PageKit';
export const metadata = { title: 'Trusted AI', description: SOLUTIONS['trusted-ai'].lead };
export default function Page() { const p = SOLUTIONS['trusted-ai']; return <><PageHero p={p} /><Blocks blocks={p.blocks} /></>; }
