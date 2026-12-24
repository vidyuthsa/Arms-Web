import { supabase } from './supabase.js';
export { supabase };

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const homeFor = (role) => `${base}/${role === 'admin' ? 'admin' : 'dashboard'}/`;

// Call at the top of a protected page. Returns { user, role, team_name } or redirects.
export async function requireRole(role) {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) { location.href = `${base}/login/`; return null; }
  const { data: p } = await supabase.from('profiles').select('role,team_name').eq('id', session.user.id).single();
  if (!p) { location.href = `${base}/login/`; return null; }
  if (p.role !== role) { location.href = homeFor(p.role); return null; }
  return { user: session.user, ...p };
}

export async function signOut() {
  await supabase.auth.signOut();
  location.href = `${base}/login/`;
}
