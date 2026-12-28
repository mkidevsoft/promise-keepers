import { getAccess } from '@/lib/access';
export async function GET(){const a=await getAccess();return Response.json(a.status===200?{user:a.user,profile:a.profile}:{error:'Access denied'},{status:a.status,headers:{'Cache-Control':'no-store'}});}
