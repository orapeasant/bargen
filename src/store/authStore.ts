import { create } from 'zustand';
import { User } from '@supabase/supabase-js';
import { AuthService } from '@/services/auth';
import { supabase } from '@/services/supabase';

interface AuthState {
  user: User | null;
  loading: boolean;
  initialized: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  initialize: () => Promise<void>;
  signOut: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  loading: false,
  initialized: false,

  setUser: (user) => set({ user }),
  
  setLoading: (loading) => set({ loading }),

  initialize: async () => {
    if (get().initialized) return;
    
    set({ loading: true });
    
    try {
      // Get current session
      const { session } = await AuthService.getCurrentSession();
      set({ user: session?.user || null });
      
      // Listen for auth changes
      supabase.auth.onAuthStateChange(async (event, session) => {
        console.log('Auth state changed:', event, session?.user?.id);
        set({ user: session?.user || null });
        
        if (event === 'SIGNED_IN' && session?.user) {
          // User signed in, could trigger additional setup here
        } else if (event === 'SIGNED_OUT') {
          // User signed out, clear any cached data
        }
      });
      
    } catch (error) {
      console.error('Auth initialization error:', error);
    } finally {
      set({ loading: false, initialized: true });
    }
  },

  signOut: async () => {
    set({ loading: true });
    
    try {
      const { error } = await AuthService.signOut();
      if (error) {
        throw new Error(error);
      }
      set({ user: null });
    } catch (error) {
      console.error('Sign out error:', error);
      throw error;
    } finally {
      set({ loading: false });
    }
  },
}));