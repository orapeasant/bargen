import { AuthError, AuthResponse, User } from '@supabase/supabase-js';
import { supabase, handleSupabaseError } from './supabase';
import { AuthSession } from '@/types';

export class AuthService {
  /**
   * Sign in with email and password
   */
  static async signInWithEmail(
    email: string,
    password: string
  ): Promise<{ data: AuthResponse | null; error: string | null }> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: email.trim().toLowerCase(),
        password,
      });

      if (error) {
        return { data: null, error: handleSupabaseError(error) };
      }

      // Create or update profile after successful signin
      if (data.user) {
        await this.createOrUpdateProfile(data.user);
      }

      return { data, error: null };
    } catch (error: any) {
      return { data: null, error: handleSupabaseError(error) };
    }
  }

  /**
   * Sign up with email and password
   */
  static async signUpWithEmail(
    email: string,
    password: string,
    displayName?: string
  ): Promise<{ data: AuthResponse | null; error: string | null }> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: email.trim().toLowerCase(),
        password,
        options: {
          data: {
            display_name: displayName?.trim() || null,
          },
        },
      });

      if (error) {
        return { data: null, error: handleSupabaseError(error) };
      }

      return { data, error: null };
    } catch (error: any) {
      return { data: null, error: handleSupabaseError(error) };
    }
  }

  /**
   * Sign in with Google OAuth
   */
  static async signInWithGoogle(): Promise<{
    data: AuthResponse | null;
    error: string | null;
  }> {
    try {
      const { data, error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: 'bargen://auth/callback',
        },
      });

      if (error) {
        return { data: null, error: handleSupabaseError(error) };
      }

      return { data, error: null };
    } catch (error: any) {
      return { data: null, error: handleSupabaseError(error) };
    }
  }

  /**
   * Sign out
   */
  static async signOut(): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.signOut();

      if (error) {
        return { error: handleSupabaseError(error) };
      }

      return { error: null };
    } catch (error: any) {
      return { error: handleSupabaseError(error) };
    }
  }

  /**
   * Reset password
   */
  static async resetPassword(
    email: string
  ): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(
        email.trim().toLowerCase(),
        {
          redirectTo: 'bargen://auth/reset-password',
        }
      );

      if (error) {
        return { error: handleSupabaseError(error) };
      }

      return { error: null };
    } catch (error: any) {
      return { error: handleSupabaseError(error) };
    }
  }

  /**
   * Get current session
   */
  static async getCurrentSession(): Promise<{
    session: AuthSession | null;
    error: string | null;
  }> {
    try {
      const {
        data: { session },
        error,
      } = await supabase.auth.getSession();

      if (error) {
        return { session: null, error: handleSupabaseError(error) };
      }

      return { session, error: null };
    } catch (error: any) {
      return { session: null, error: handleSupabaseError(error) };
    }
  }

  /**
   * Get current user
   */
  static async getCurrentUser(): Promise<{
    user: User | null;
    error: string | null;
  }> {
    try {
      const {
        data: { user },
        error,
      } = await supabase.auth.getUser();

      if (error) {
        return { user: null, error: handleSupabaseError(error) };
      }

      return { user, error: null };
    } catch (error: any) {
      return { user: null, error: handleSupabaseError(error) };
    }
  }

  /**
   * Create or update user profile in the profiles table
   */
  private static async createOrUpdateProfile(user: User): Promise<void> {
    try {
      const { error } = await supabase
        .from('profiles')
        .upsert(
          {
            id: user.id,
            email: user.email,
            display_name: user.user_metadata?.display_name || user.email?.split('@')[0],
            avatar_url: user.user_metadata?.avatar_url,
            updated_at: new Date().toISOString(),
          },
          {
            onConflict: 'id',
          }
        );

      if (error) {
        console.error('Error creating/updating profile:', error);
      }
    } catch (error) {
      console.error('Error in createOrUpdateProfile:', error);
    }
  }
}