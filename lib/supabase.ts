import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Create a single supabase client for interacting with your database
export const supabase = (supabaseUrl && supabaseAnonKey) 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

/**
 * Note: If supabase is null, the app will fallback to localStorage 
 * (as implemented in the zustand store).
 * 
 * To enable Supabase:
 * 1. Create a project on https://supabase.com
 * 2. Get your URL and Anon Key from Project Settings > API
 * 3. Create a .env.local file in the sentiment-app directory:
 *    NEXT_PUBLIC_SUPABASE_URL=your_url
 *    NEXT_PUBLIC_SUPABASE_ANON_KEY=your_key
 */
