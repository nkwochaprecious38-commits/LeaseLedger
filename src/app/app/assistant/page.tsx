import { PageTitle } from '@/components/app/Shell';
import Chat from '@/components/app/Chat';
import { getProfile, TABLES } from '@/lib/db';
export const metadata = { title: 'Ledgi assistant' };
export default async function Page() {
  const { sb } = await getProfile();
  const { data } = await sb.from(TABLES.chat).select('role,content').order('created_at', { ascending: false }).limit(30);
  return (<><PageTitle title="Ledgi assistant" sub="Grounded in your lease register. Figures come from the calculation engine. Each message uses 1 AI credit." /><Chat initial={(data ?? []).reverse() as { role: 'user' | 'assistant'; content: string }[]} /></>);
}
