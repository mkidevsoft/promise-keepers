import Link from 'next/link';
import { requireAccess } from '@/lib/access';
export const dynamic='force-dynamic';
export default async function Admin(){await requireAccess(true);return <main><p className="eyebrow">Administration</p><h1>Administrator dashboard</h1><section className="panel"><h2>Access verified</h2><p>Class and reading plan management will be implemented in later phases. No default classes are created.</p></section><Link href="/dashboard">Back to dashboard</Link></main>;}
