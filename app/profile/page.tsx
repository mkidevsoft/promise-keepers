import { requireAccess } from '@/lib/access';
import Link from 'next/link';
export const dynamic='force-dynamic';
export default async function Profile(){const {user,profile}=await requireAccess();return <main><h1>Your profile</h1><section className="panel"><dl><dt>Name</dt><dd>{user.name}</dd><dt>Email</dt><dd>{user.email}</dd><dt>Role</dt><dd>{profile.role}</dd></dl></section><Link href="/dashboard">Back to dashboard</Link></main>;}
