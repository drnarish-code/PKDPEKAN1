import { createClient } from '@supabase/supabase-js'

// Create a free project at https://supabase.com, then fill these in
// via a .env file (see .env.example) or paste directly here for local testing.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
