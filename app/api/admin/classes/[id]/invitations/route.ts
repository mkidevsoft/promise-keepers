import {handle,body} from '@/lib/classes/http';
import {uuid,object} from '@/lib/classes/validation';
import * as svc from '@/lib/classes/service';
export const dynamic='force-dynamic';
export async function GET(req:Request,ctx:{params:Promise<{id:string}>}){return handle(req,true,async a=>{const {id}=await ctx.params;return svc.invitations(id)},200)}
export async function POST(req:Request,ctx:{params:Promise<{id:string}>}){return handle(req,true,async a=>{const {id}=await ctx.params;return svc.invite(a,id,await body(req))},201)}
