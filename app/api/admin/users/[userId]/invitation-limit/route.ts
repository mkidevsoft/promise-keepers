import {handle} from '@/lib/classes/http';
import {resetInvitationAttempts} from '@/lib/classes/service';
export async function DELETE(req:Request,ctx:{params:Promise<{userId:string}>}){return handle(req,true,async()=>resetInvitationAttempts((await ctx.params).userId));}
