import {requireAccess} from '@/lib/access';
import ClassManager from './manager';
export const dynamic='force-dynamic';
export default async function Classes(){await requireAccess(true);return <ClassManager/>;}
