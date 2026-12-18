import { PageTitle } from '@/components/app/Shell';
import Uploader from '@/components/app/Uploader';
import { getProfile, TABLES } from '@/lib/db';
export const metadata = { title: 'Upload & extract' };
export default async function Page() {
  const { sb, user } = await getProfile();
  const { data } = await sb.from(TABLES.docs).select('id,filename,status,created_at,error').order('created_at', { ascending: false }).limit(25);
  return (<><PageTitle title="Upload & extract" sub="AI drafts an abstract from your lease. You review every field before a lease is created." /><Uploader userId={user.id} docs={data ?? []} /></>);
}
