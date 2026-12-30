import {handle,body} from '@/lib/classes/http';
import {uuid,object} from '@/lib/classes/validation';
import * as svc from '@/lib/classes/service';
export const dynamic='force-dynamic';
export async function DELETE(req:Request,ctx:{params:Promise<{id:string;invitationId:string}>}){return handle(req,true,async a=>{const {id,invitationId}=await ctx.params;return svc.revoke(id,invitationId)},200)}
