import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.SUPABASE_URL?.trim();
const supabaseAnonKey = import.meta.env.SUPABASE_ANON_KEY?.trim();

export const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export const supabaseConfigurationMessage =
  'Supabase is not configured. Set SUPABASE_URL and SUPABASE_ANON_KEY, then restart the app.';
