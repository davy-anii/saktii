import React, { createContext, useContext, useState } from 'react';
import { Alert } from 'react-native';
import { Session, User as SupabaseUser } from '@supabase/supabase-js';
import { User } from '@/src/types';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, userData: any) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateProfile: (updates: Partial<User>) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(false);

  const signIn = async (email: string, password: string) => {
    try {
      // TODO: Replace with actual Supabase auth when configured
      Alert.alert('Demo Mode', 'Please configure Supabase in .env file.\n\nAdd:\nSUPABASE_URL=your-url\nSUPABASE_ANON_KEY=your-key');
      throw new Error('Supabase not configured. Please add credentials to .env file');
    } catch (error) {
      throw error;
    }
  };

  const signUp = async (email: string, password: string, userData: any) => {
    try {
      // TODO: Replace with actual Supabase auth
      Alert.alert('Demo Mode', 'Please configure Supabase in .env file to enable registration');
      throw new Error('Supabase not configured');
    } catch (error) {
      throw error;
    }
  };

  const signOut = async () => {
    setUser(null);
    setSession(null);
  };

  const resetPassword = async (email: string) => {
    Alert.alert('Demo Mode', 'Please configure Supabase to enable password reset');
  };

  const updateProfile = async (updates: Partial<User>) => {
    if (user) {
      setUser({ ...user, ...updates });
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        signIn,
        signUp,
        signOut,
        resetPassword,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
