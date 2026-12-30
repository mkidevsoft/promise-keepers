import {handle,body} from '@/lib/classes/http';
import {uuid,object} from '@/lib/classes/validation';
import * as svc from '@/lib/classes/service';
export const dynamic='force-dynamic';
export async function GET(req:Request,ctx:{params:Promise<{id:string}>}){return handle(req,false,async a=>{const {id}=await ctx.params;return ({class:await svc.getClass({...a,admin:false},id),members:await svc.roster({...a,admin:false},id)})},200)}
