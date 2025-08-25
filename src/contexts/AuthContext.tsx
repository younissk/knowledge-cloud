import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';
import { supabase, signIn, signUp, signOut, getCurrentSession } from '../lib/supabase';
import { transformUser, type User } from '../lib/auth-utils';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  isAuthenticated: boolean;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);



  // Check for existing session on mount
  useEffect(() => {
    const checkSession = async () => {
      try {
        const { session } = await getCurrentSession();
        if (session?.user) {
          setUser(transformUser(session.user));
        }
          } catch {
      console.error('Error checking session');
    } finally {
        setLoading(false);
      }
    };

    checkSession();

    // Listen for auth state changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, session) => {
        if (event === 'SIGNED_IN' && session?.user) {
          setUser(transformUser(session.user));
        } else if (event === 'SIGNED_OUT') {
          setUser(null);
        }
        setLoading(false);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const { data, error } = await signIn(email, password);
      
      if (error) {
        return { success: false, error: error.message };
      }
      
      if (data.user) {
        setUser(transformUser(data.user));
        return { success: true };
      }
      
      return { success: false, error: 'Login failed' };
    } catch {
      return { success: false, error: 'An unexpected error occurred' };
    }
  };

  const signup = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    try {
      const { data, error } = await signUp(email, password);
      
      if (error) {
        return { success: false, error: error.message };
      }
      
      if (data.user) {
        setUser(transformUser(data.user));
        return { success: true };
      }
      
      return { success: false, error: 'Signup failed' };
    } catch {
      return { success: false, error: 'An unexpected error occurred' };
    }
  };

  const logout = async (): Promise<void> => {
    try {
      await signOut();
      setUser(null);
    } catch {
      console.error('Error during logout');
    }
  };

  const value: AuthContextType = {
    user,
    login,
    signup,
    logout,
    isAuthenticated: !!user,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
