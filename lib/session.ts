import "server-only";
import {SignJWT,jwtVerify} from "jose";
import {cookies} from "next/headers";
const COOKIE="pk_session",DURATION=60*60*24*7;
function secret(){const value=process.env.SESSION_SECRET;if(!value||value.length<32)throw new Error("SESSION_SECRET must be at least 32 characters.");return new TextEncoder().encode(value);}
export async function createSession(userId:string){const token=await new SignJWT({sub:userId}).setProtectedHeader({alg:"HS256"}).setIssuedAt().setExpirationTime(`${DURATION}s`).sign(secret());(await cookies()).set(COOKIE,token,{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:"lax",path:"/",maxAge:DURATION});}
export async function readSession(){const token=(await cookies()).get(COOKIE)?.value;if(!token)return null;try{const {payload}=await jwtVerify(token,secret(),{algorithms:["HS256"]});return typeof payload.sub==="string"?payload.sub:null;}catch{return null;}}
export async function destroySession(){(await cookies()).delete(COOKIE);}
