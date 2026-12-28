import { getAccess } from '@/lib/access';
export async function GET(){const a=await getAccess(true);return Response.json(a.status===200?{authorized:true}:{error:'Access denied'},{status:a.status,headers:{'Cache-Control':'no-store'}});}
