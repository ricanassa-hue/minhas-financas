import { createClient } from '@supabase/supabase-js';

// Chave publicável: pode ficar no código (os dados são protegidos por RLS no banco).
// Para usar outro projeto, defina VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY.
const url = import.meta.env.VITE_SUPABASE_URL || 'https://iwzzjwywciqxjdvkjwvs.supabase.co';
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_awnvoVrk-TJMU3YproDw9w_Qvwx4Wop';

export const isConfigured = Boolean(url && anonKey);

export const supabase = createClient(url, anonKey, {
  auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'pkce' },
});
