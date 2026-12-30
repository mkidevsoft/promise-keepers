import {handle,body} from '@/lib/classes/http';
import {uuid,object} from '@/lib/classes/validation';
import * as svc from '@/lib/classes/service';
export const dynamic='force-dynamic';
export async function POST(req:Request){return handle(req,false,async a=>{await svc.reserveInvitationAttempt(a);return svc.join(a,object(await body(req)).code)},201)}
