import {handle,body} from '@/lib/classes/http';
import {uuid,object} from '@/lib/classes/validation';
import * as svc from '@/lib/classes/service';
export const dynamic='force-dynamic';
export async function GET(req:Request){return handle(req,true,async a=>{return svc.users(new URL(req.url).searchParams.get("q")??"")},200)}
