import { createClient } from '@supabase/supabase-js';

// These would typically be in your environment variables
// For the demo, we check if they exist, otherwise the client will be null
// and the app will fall back to "Mock Mode".
const supabaseUrl = process.env.SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_KEY || '';

export const supabase = (supabaseUrl && supabaseKey) 
  ? createClient(supabaseUrl, supabaseKey) 
  : null;

export const isSupabaseConfigured = !!supabase;