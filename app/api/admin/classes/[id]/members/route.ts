import {handle,body} from '@/lib/classes/http';
import {uuid,object} from '@/lib/classes/validation';
import * as svc from '@/lib/classes/service';
export const dynamic='force-dynamic';
export async function GET(req:Request,ctx:{params:Promise<{id:string}>}){return handle(req,true,async a=>{const {id}=await ctx.params;return svc.roster(a,id)},200)}
export async function POST(req:Request,ctx:{params:Promise<{id:string}>}){return handle(req,true,async a=>{const {id}=await ctx.params;return svc.assign(id,uuid(object(await body(req)).userId))},201)}
