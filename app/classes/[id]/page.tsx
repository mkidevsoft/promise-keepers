import Link from 'next/link';
import {notFound} from 'next/navigation';
import {requireAccess} from '@/lib/access';
import {getClass,roster} from '@/lib/classes/service';
import {ApiError} from '@/lib/classes/validation';
export const dynamic='force-dynamic';
export default async function ClassPage({params}:{params:Promise<{id:string}>}){const {user}=await requireAccess();const {id}=await params;const actor={id:user.id,admin:false};const data=await (async()=>{try{return {info:await getClass(actor,id),members:await roster(actor,id)}}catch(e){if(e instanceof ApiError&&(e.status===400||e.status===404))notFound();throw e;}})();return <main className="pk-member"><nav><Link href="/dashboard">Dashboard</Link><Link href="/classes">My Classes</Link></nav><p className="eyebrow">Class dashboard</p><h1>{String(data.info.name)}</h1><p className="pk-description">{String(data.info.description||'Bible reading community')}</p><section className="panel"><h2>Reading plan</h2><p>Reading plans will be available in Phase 3.</p></section><section className="panel"><h2>Class members ({data.members.length})</h2>{data.members.length===0?<p>No active members to display.</p>:<ul className="pk-member-list">{data.members.map(m=><li key={String(m.user_id)}><strong>{String(m.name)}{m.user_id===user.id?' (you)':''}</strong></li>)}</ul>}</section></main>}
