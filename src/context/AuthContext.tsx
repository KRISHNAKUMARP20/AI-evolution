import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase, isSupabaseConfigured } from '../services/supabase';

interface User {
  id: string;
  email: string;
  username: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: string | null }>;
  signUp: (email: string, password: string) => Promise<{ error: string | null }>;
  signInWithGoogle: () => Promise<{ error: string | null }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signIn: async () => ({ error: null }),
  signUp: async () => ({ error: null }),
  signInWithGoogle: async () => ({ error: null }),
  signOut: async () => {},
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) {
      const saved = localStorage.getItem('gpt_universe_demo_user');
      if (saved) setUser(JSON.parse(saved));
      setLoading(false);
      return;
    }

    supabase.auth
      .getSession()
      .then(({ data }) => {
        if (data.session?.user) {
          const email = data.session.user.email || '';
          setUser({
            id: data.session.user.id,
            email,
            username: email.split('@')[0],
          });
        }
        setLoading(false);
      })
      .catch(() => {
        setLoading(false);
      });

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const email = session.user.email || '';
        setUser({
          id: session.user.id,
          email,
          username: email.split('@')[0],
        });
      } else {
        setUser(null);
      }
      setLoading(false);
    });

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!isSupabaseConfigured || !supabase) {
      const demoUser = { id: 'demo-user', email, username: email.split('@')[0] || 'Explorer' };
      setUser(demoUser);
      localStorage.setItem('gpt_universe_demo_user', JSON.stringify(demoUser));
      return { error: null };
    }
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) return { error: error.message };
    if (data.user) {
      const userEmail = data.user.email || email;
      setUser({
        id: data.user.id,
        email: userEmail,
        username: userEmail.split('@')[0],
      });
    }
    return { error: null };
  };

  const signUp = async (email: string, password: string) => {
    if (!isSupabaseConfigured || !supabase) {
      const demoUser = { id: 'demo-user', email, username: email.split('@')[0] || 'Explorer' };
      setUser(demoUser);
      localStorage.setItem('gpt_universe_demo_user', JSON.stringify(demoUser));
      return { error: null };
    }
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) return { error: error.message };
    if (data.session?.user) {
      const userEmail = data.session.user.email || email;
      setUser({
        id: data.session.user.id,
        email: userEmail,
        username: userEmail.split('@')[0],
      });
    } else if (data.user && !data.session) {
      return { error: 'Account created! Please check your email to confirm, or disable Confirm Email in Supabase.' };
    }
    return { error: null };
  };

  const signInWithGoogle = async () => {
    if (!isSupabaseConfigured || !supabase) {
      return { error: 'Supabase is not configured in .env' };
    }
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/top-ai` },
    });
    return { error: error ? error.message : null };
  };

  const signOut = async () => {
    if (!isSupabaseConfigured || !supabase) {
      setUser(null);
      localStorage.removeItem('gpt_universe_demo_user');
      return;
    }
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signInWithGoogle, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
