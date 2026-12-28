import 'server-only';
import { auth } from './auth/server';
import { db } from './db';
import { initializeProfile } from './profiles';
import { canAccess } from './permissions';
import { redirect } from 'next/navigation';
export async function getAccess(admin=false){
 const {data,error}=await auth.getSession();
 if(error||!data?.user?.id)return {status:401 as const};
 const sql=db();
 // Read current identity state rather than trusting cached role or verification claims.
 const rows=await sql`SELECT id,name,email,"emailVerified",banned FROM neon_auth."user" WHERE id=${data.user.id}::uuid`;
 const user=rows[0];
 if(!user||user.emailVerified!==true||user.banned===true)return {status:403 as const};
 const profile=await initializeProfile(data.user.id);
 if(!profile||!canAccess(profile,admin))return {status:403 as const};
 return {status:200 as const,user:{id:String(user.id),name:String(user.name),email:String(user.email)},profile};
}
export async function requireAccess(admin=false){const access=await getAccess(admin);if(access.status===401)redirect('/auth/sign-in');if(access.status!==200)redirect('/denied');return access;}
