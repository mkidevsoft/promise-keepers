import Link from 'next/link';
export default function Denied(){return <main><h1>Access unavailable</h1><p>Your account may be unverified, inactive, or lack the required permissions.</p><Link href="/auth/sign-out">Sign out</Link> · <Link href="/">Home</Link></main>;}
