import 'server-only';
import {getAccess} from '@/lib/access';
import {ApiError} from './validation';
export type Actor={id:string;admin:boolean};
export async function body(req:Request){try{return await req.json()}catch{throw new ApiError(400,'Invalid JSON')}}
export async function handle(req:Request,admin:boolean,fn:(actor:Actor)=>Promise<unknown>,status=200){try{if(!['GET','HEAD'].includes(req.method)){const origin=req.headers.get('origin');if(origin&&origin!==new URL(req.url).origin)throw new ApiError(403,'Invalid origin');if(req.headers.get('sec-fetch-site')==='cross-site')throw new ApiError(403,'Invalid origin');}const a=await getAccess(admin);if(a.status!==200)throw new ApiError(a.status,'Access denied');return Response.json(await fn({id:a.user.id,admin:a.profile.role==='admin'}),{status,headers:{'Cache-Control':'no-store'}})}catch(e){if(!(e instanceof ApiError))console.error('Class API operation failed');return Response.json({error:e instanceof ApiError?e.message:'Unable to complete request'},{status:e instanceof ApiError?e.status:500,headers:{'Cache-Control':'no-store'}})}}
