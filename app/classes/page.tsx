import Link from 'next/link';
import {requireAccess} from '@/lib/access';
import {listClasses} from '@/lib/classes/service';
import JoinForm from './join-form';
export const dynamic='force-dynamic';
export default async function MyClasses(){const {user}=await requireAccess();const classes=await listClasses({id:user.id,admin:false});return <main className="pk-member"><nav><Link href="/dashboard">Dashboard</Link><Link href="/profile">Profile</Link></nav><p className="eyebrow">Your community</p><h1>My Classes</h1><p>Grow in faith together, one chapter at a time.</p><div className="pk-member-grid"><section className="panel"><h2>My active classes ({classes.length})</h2>{classes.length===0?<p>You have no active classes yet. Ask your administrator to assign you or share an invitation code.</p>:<ul className="pk-member-list">{classes.map(c=><li key={String(c.id)}><h3>{String(c.name)}</h3><p>{String(c.description||'Bible reading community')}</p><Link className="secondary" href={`/classes/${String(c.id)}`}>View class</Link></li>)}</ul>}</section><JoinForm/></div></main>}
