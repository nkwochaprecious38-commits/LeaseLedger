import { Suspense } from 'react';
import AuthForm from '@/components/forms/AuthForm';
export const metadata = { title: 'forgot-password' };
export default function Page() { return <Suspense><AuthForm mode="forgot" /></Suspense>; }
