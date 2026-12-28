import Link from 'next/link';
import { requireAccess } from '@/lib/access';
export const dynamic='force-dynamic';
export default async function Dashboard(){const {user,profile}=await requireAccess();return <main><p className="eyebrow">Member dashboard</p><h1>Welcome, {user.name}</h1><section className="panel"><h2>Your reading journey</h2><p>No classes or reading plans have been assigned yet.</p></section><div className="actions"><Link href="/profile">Your profile</Link>{profile.role==='admin'&&<Link href="/admin">Administrator dashboard</Link>}<Link href="/auth/sign-out">Sign out</Link></div></main>;}
