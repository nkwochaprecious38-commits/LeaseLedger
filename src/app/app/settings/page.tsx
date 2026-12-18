import Link from 'next/link';
import { PageTitle } from '@/components/app/Shell';
import { DangerZone, PasswordForm, ProfileForm } from '@/components/app/SettingsForms';
import { getProfile } from '@/lib/db';
export const metadata = { title: 'Settings' };
export default async function Page() {
  const { profile, user } = await getProfile();
  return (
    <>
      <PageTitle title="Settings" sub="Your account and workspace." />
      <div className="max-w-[820px] space-y-5">
        <ProfileForm name={profile.full_name ?? ''} company={profile.company ?? ''} email={user.email ?? ''} />
        <PasswordForm />
        <div className="card flex flex-wrap items-center justify-between gap-3 p-6"><div><h2 className="font-serif text-[22px]">Audit log</h2><p className="lead">Download a record of lease, journal and document actions.</p></div><Link href="/app/settings/audit-export" className="btn-ghost">Export CSV</Link></div>
        <DangerZone />
      </div>
    </>
  );
}
