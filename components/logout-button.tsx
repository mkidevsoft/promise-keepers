"use client";
import {useRouter} from "next/navigation";import {useState} from "react";
export function LogoutButton(){const router=useRouter();const [busy,setBusy]=useState(false);async function logout(){setBusy(true);await fetch("/api/auth/logout",{method:"POST"});router.push("/login");router.refresh();}return <button onClick={logout} disabled={busy} className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium hover:bg-slate-50">{busy?"Signing out…":"Sign out"}</button>;}
