import Link from 'next/link';
export default function ClassNotFound(){return <main><h1>Class unavailable</h1><p>This class does not exist or is not available to your account.</p><Link className="secondary" href="/classes">Back to My Classes</Link></main>}
