import 'server-only';
import { db } from './db';
import type { Profile } from './permissions';
export async function initializeProfile(id:string):Promise<Profile|null>{
 const sql=db();
 await sql`INSERT INTO public.profiles (user_id) VALUES (${id}::uuid) ON CONFLICT (user_id) DO NOTHING`;
 const rows=await sql`SELECT user_id,role,is_active FROM public.profiles WHERE user_id=${id}::uuid`;
 return (rows[0] as Profile|undefined)??null;
}
