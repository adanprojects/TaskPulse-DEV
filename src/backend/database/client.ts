import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

// Vite embeds these values in the browser bundle. Use only a public/anon key;
// never put a Supabase service-role key or another secret in VITE_ variables.
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL?.trim();
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY?.trim();

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing VITE_SUPABASE_URL or VITE_SUPABASE_ANON_KEY. See README.md.");
}

// Updated client configuration options without custom headers
const supabaseOptions = {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    storage: localStorage
  }
  // Removed the global headers section that was causing CORS issues
};

/**
 * Supabase client instance with type safety.
 */
export const supabase = createClient<Database>(supabaseUrl, supabaseKey, supabaseOptions);

// Utility function to check if Supabase connection is working
export const testSupabaseConnection = async (): Promise<boolean> => {
  try {
    const { error } = await supabase.from('tasks').select('count').limit(1);
    return !error;
  } catch (err) {
    console.error('Failed to connect to Supabase:', err);
    return false;
  }
};
