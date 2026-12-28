import { AuthView } from '@neondatabase/auth-ui';
import { authViewPaths } from '@neondatabase/auth-ui/server';
import { notFound } from 'next/navigation';
export default async function Page({params}: {params: Promise<{path:string}>}) {
 const {path}=await params;
 if (!Object.values(authViewPaths).some(p=>p===path)) notFound();
 return <main className="auth-shell"><AuthView path={path}/></main>;
}
