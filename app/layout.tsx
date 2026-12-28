import type { Metadata } from 'next';
import Link from 'next/link';
import { Providers } from './providers';
import '@neondatabase/auth-ui/css';
import './globals.css';
export const metadata:Metadata={title:'Promise Keepers',description:'Read Scripture together.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en" suppressHydrationWarning><body><Providers><header><Link className="brand" href="/">Promise Keepers</Link><nav><Link href="/dashboard">Dashboard</Link><Link href="/auth/sign-in">Sign in</Link></nav></header>{children}<footer>Promise Keepers · Growing together in Scripture</footer></Providers></body></html>;}
