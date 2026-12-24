import { createClient } from '@supabase/supabase-js';

// Public values: safe in the site. The database rules (RLS) do the protecting.
export const supabase = createClient(
  'https://fowitzydzggcjxdcwtye.supabase.co',
  'sb_publishable_SUNRUmc72LAzYVYvfYP72g_I9Ei91Jx'
);
