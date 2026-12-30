import Link from 'next/link';
import {requireAccess} from '@/lib/access';
export const dynamic='force-dynamic';
export default async function Admin(){await requireAccess(true);return <main><p className="eyebrow">Administration</p><h1>Administrator dashboard</h1><section className="panel"><h2>Classes and membership</h2><p>Create Bible reading classes, assign members and manage invitation codes.</p><div className="actions"><Link className="primary" href="/admin/classes">Manage classes</Link><Link className="secondary" href="/dashboard">My dashboard</Link></div></section></main>}
