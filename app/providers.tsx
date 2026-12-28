'use client';
import { NeonAuthUIProvider } from '@neondatabase/auth-ui';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth/client';
import type { ReactNode } from 'react';
export function Providers({children}: {children: ReactNode}) {
 const router = useRouter();
 return <NeonAuthUIProvider authClient={authClient} navigate={router.push} replace={router.replace} onSessionChange={()=>router.refresh()} redirectTo="/dashboard" emailOTP Link={Link}>{children}</NeonAuthUIProvider>;
}
