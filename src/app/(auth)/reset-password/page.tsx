import { Suspense } from 'react';
import AuthForm from '@/components/forms/AuthForm';
export const metadata = { title: 'reset-password' };
export default function Page() { return <Suspense><AuthForm mode="reset" /></Suspense>; }
