import { neon } from '@neondatabase/serverless';
const [email, confirmation] = process.argv.slice(2);
if (!email || confirmation !== '--confirm-development') throw new Error('Usage: npm run admin:bootstrap -- verified@email --confirm-development');
const url = new URL(process.env.DATABASE_URL ?? '');
// Match the development compute endpoint, never a production or unknown host.
if (!/^ep-shy-tooth-bmwoyty1(?:-pooler)?\./.test(url.hostname) || url.pathname !== '/neondb') throw new Error('Not the verified development endpoint');
const sql=neon(url.toString());
const rows=await sql`INSERT INTO public.profiles (user_id,role) SELECT id,'admin' FROM neon_auth."user" WHERE email=${email} AND "emailVerified"=true AND banned IS NOT TRUE ON CONFLICT (user_id) DO UPDATE SET role='admin' WHERE public.profiles.is_active=true RETURNING user_id,role`;
if(rows.length!==1)throw new Error('No eligible verified active account found');
console.log('Administrator role assigned:',rows[0].user_id);
