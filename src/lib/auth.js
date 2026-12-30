import { supabase } from './supabase.js';
export { supabase };

// Supabase logins need an email, so a username "team01" is signed in as team01@arms.team.
// (Anything typed with an @ is used as a full email as-is.)
export const DOMAIN = 'arms.team';
export const toEmail = (u) => { u = u.trim().toLowerCase(); return u.includes('@') ? u : `${u}@${DOMAIN}`; };

export const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const homeFor = (role) => `${base}/${role === 'admin' ? 'admin' : 'dashboard'}/`;

// If another tab signs in as a different user (or signs out), reload this tab so it never keeps acting as the old user.
let watching = false;
function watch(userId) {
  if (watching) return;
  watching = true;
  supabase.auth.onAuthStateChange((event, session) => {
    if (event === 'SIGNED_OUT' || (session && session.user.id !== userId)) location.reload();
  });
}

// Call at the top of a protected page. Returns { user, role, team_name } or redirects.
export async function requireRole(role) {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session) { location.href = `${base}/login/`; return null; }
  const { data: p } = await supabase.from('profiles').select('role,team_name').eq('id', session.user.id).single();
  if (!p) { location.href = `${base}/login/`; return null; }
  if (p.role !== role) { location.href = homeFor(p.role); return null; }
  watch(session.user.id);
  return { user: session.user, ...p };
}

export async function signOut() {
  await supabase.auth.signOut();
  location.href = `${base}/login/`;
}
