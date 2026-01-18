import { createClient } from '@supabase/supabase-js';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Database } from '@/types/supabase';
import { ENV } from '@/constants';

if (!ENV.SUPABASE_URL) {
  throw new Error('Missing EXPO_PUBLIC_SUPABASE_URL environment variable');
}

if (!ENV.SUPABASE_ANON_KEY) {
  throw new Error('Missing EXPO_PUBLIC_SUPABASE_ANON_KEY environment variable');
}

export const supabase = createClient<Database>(
  ENV.SUPABASE_URL,
  ENV.SUPABASE_ANON_KEY,
  {
    auth: {
      storage: AsyncStorage,
      autoRefreshToken: true,
      persistSession: true,
      detectSessionInUrl: false,
    },
  }
);

// Helper function to handle Supabase errors
export function handleSupabaseError(error: any): string {
  if (!error) return 'An unknown error occurred';
  
  // Handle specific error codes
  switch (error.code) {
    case 'invalid_credentials':
      return 'Invalid email or password';
    case 'email_not_confirmed':
      return 'Please check your email and click the confirmation link';
    case 'user_already_registered':
      return 'An account with this email already exists';
    case 'weak_password':
      return 'Password should be at least 6 characters long';
    case 'invalid_email':
      return 'Please enter a valid email address';
    default:
      return error.message || 'An error occurred. Please try again.';
  }
}