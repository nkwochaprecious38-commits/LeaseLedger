import { Suspense } from 'react';
import AuthForm from '@/components/forms/AuthForm';
export const metadata = { title: 'signup' };
export default function Page() { return <Suspense><AuthForm mode="signup" /></Suspense>; }
