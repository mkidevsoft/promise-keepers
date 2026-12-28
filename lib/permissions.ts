export type Profile = {user_id:string;role:string;is_active:boolean};
export function canAccess(profile: Profile | null, admin=false): boolean {
 return !!profile && profile.is_active === true && (profile.role==='admin'||(!admin&&profile.role==='member'));
}
