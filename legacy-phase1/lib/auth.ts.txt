import "server-only";
import {eq} from "drizzle-orm";
import {redirect} from "next/navigation";
import {db} from "@/db";
import {users} from "@/db/schema";
import {readSession} from "@/lib/session";
export async function getCurrentUser(){const id=await readSession();if(!id)return null;const [u]=await db.select({id:users.id,name:users.name,email:users.email,role:users.role,isActive:users.isActive}).from(users).where(eq(users.id,id)).limit(1);return u&&u.isActive?u:null;}
export async function requireUser(){const u=await getCurrentUser();if(!u)redirect("/login");return u;}
export async function requireAdmin(){const u=await getCurrentUser();if(!u)redirect("/login");if(u.role!=="ADMIN")redirect("/dashboard");return u;}
