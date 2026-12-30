import {handle,body} from '@/lib/classes/http';
import {uuid,object} from '@/lib/classes/validation';
import * as svc from '@/lib/classes/service';
export const dynamic='force-dynamic';
export async function GET(req:Request){return handle(req,false,async a=>{return svc.listClasses({...a,admin:false})},200)}
