import { createClient } from '@supabase/supabase-js';
import Constants from 'expo-constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
import 'react-native-url-polyfill/auto';

const supabaseUrl = Constants.expoConfig?.extra?.EXPO_PUBLIC_SUPABASE_URL || process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = Constants.expoConfig?.extra?.EXPO_PUBLIC_SUPABASE_ANON_KEY || process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// Check if Supabase is configured
const isSupabaseConfigured = supabaseUrl && supabaseAnonKey && supabaseUrl !== '' && supabaseAnonKey !== '';

export const supabase = isSupabaseConfigured 
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        storage: AsyncStorage,
        autoRefreshToken: true,
        persistSession: true,
        detectSessionInUrl: false,
      },
    })
  : null;

// Helper function to check if Supabase is available
const requireSupabase = () => {
  if (!supabase) {
    throw new Error('Supabase not configured. Please add EXPO_PUBLIC_SUPABASE_URL and EXPO_PUBLIC_SUPABASE_ANON_KEY to your .env file');
  }
  return supabase;
};

// Mock services when Supabase is not configured
export const authService = {
  signUp: async (email: string, password: string, userData: any) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase not configured. Please add credentials to .env file');
    }
    const client = requireSupabase();
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: { data: userData },
    });
    if (error) throw error;
    
    // Create user profile with username
    if (data.user) {
      try {
        await client.from('users').insert([{
          id: data.user.id,
          email: data.user.email,
          username: userData.username,
          full_name: userData.full_name || userData.username,
          created_at: new Date().toISOString(),
        }]);
      } catch (profileError) {
        console.error('Error creating user profile:', profileError);
      }
    }
    
    return data;
  },

  signIn: async (email: string, password: string) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase not configured. Please add credentials to .env file');
    }
    const client = requireSupabase();
    const { data, error } = await client.auth.signInWithPassword({ email, password });
    if (error) throw error;
    return data;
  },

  signOut: async () => {
    if (!isSupabaseConfigured) return;
    const client = requireSupabase();
    const { error } = await client.auth.signOut();
    if (error) throw error;
  },

  resetPassword: async (email: string) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase not configured');
    }
    const client = requireSupabase();
    const { error } = await client.auth.resetPasswordForEmail(email);
    if (error) throw error;
  },

  getCurrentUser: async () => {
    if (!isSupabaseConfigured) return null;
    const client = requireSupabase();
    const { data: { user } } = await client.auth.getUser();
    return user;
  },

  getUserProfile: async (userId: string) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase not configured');
    }
    const client = requireSupabase();
    const { data, error } = await client.from('users').select('*').eq('id', userId).single();
    if (error) throw error;
    return data;
  },

  updateUserProfile: async (userId: string, updates: any) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase not configured');
    }
    const client = requireSupabase();
    const { data, error } = await client.from('users').update(updates).eq('id', userId).select().single();
    if (error) throw error;
    return data;
  },
};

export const contactsService = {
  getContacts: async (userId: string) => {
    if (!isSupabaseConfigured) return [];
    const client = requireSupabase();
    const { data, error } = await client.from('emergency_contacts').select('*').eq('user_id', userId);
    if (error) throw error;
    return data || [];
  },

  addContact: async (contact: any) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase not configured');
    }
    const client = requireSupabase();
    const { data, error } = await client.from('emergency_contacts').insert([contact]).select().single();
    if (error) throw error;
    return data;
  },

  updateContact: async (contactId: string, updates: any) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase not configured');
    }
    const client = requireSupabase();
    const { data, error } = await client.from('emergency_contacts').update(updates).eq('id', contactId).select().single();
    if (error) throw error;
    return data;
  },

  deleteContact: async (contactId: string) => {
    if (!isSupabaseConfigured) return;
    const client = requireSupabase();
    const { error } = await client.from('emergency_contacts').delete().eq('id', contactId);
    if (error) throw error;
  },
};

export const alertsService = {
  createAlert: async (alert: any) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase not configured');
    }
    const client = requireSupabase();
    const { data, error } = await client.from('alerts').insert([alert]).select().single();
    if (error) throw error;
    return data;
  },

  getActiveAlerts: async (userId: string) => {
    if (!isSupabaseConfigured) return [];
    const client = requireSupabase();
    const { data, error } = await client.from('alerts').select('*').eq('user_id', userId).eq('status', 'active');
    if (error) throw error;
    return data || [];
  },

  resolveAlert: async (alertId: string) => {
    if (!isSupabaseConfigured) return;
    const client = requireSupabase();
    const { error } = await client.from('alerts').update({ status: 'resolved' }).eq('id', alertId);
    if (error) throw error;
  },

  getUserAlerts: async (userId: string) => {
    if (!isSupabaseConfigured) return [];
    const client = requireSupabase();
    const { data, error } = await client.from('alerts').select('*').eq('user_id', userId).order('created_at', { ascending: false });
    if (error) throw error;
    return data || [];
  },
};

export const locationService = {
  logLocation: async (locationData: any) => {
    if (!isSupabaseConfigured) return;
    const client = requireSupabase();
    const { error } = await client.from('location_logs').insert([locationData]);
    if (error) throw error;
  },

  getLocationHistory: async (userId: string, limit = 100) => {
    if (!isSupabaseConfigured) return [];
    const client = requireSupabase();
    const { data, error } = await client.from('location_logs').select('*').eq('user_id', userId).order('created_at', { ascending: false }).limit(limit);
    if (error) throw error;
    return data || [];
  },

  subscribeToUserLocation: (userId: string, callback: (payload: any) => void) => {
    if (!isSupabaseConfigured) return { unsubscribe: () => {} };
    const client = requireSupabase();
    return client.channel('location-changes').on('postgres_changes', {
      event: 'INSERT',
      schema: 'public',
      table: 'location_logs',
      filter: `user_id=eq.${userId}`,
    }, callback).subscribe();
  },
};

export const guardianService = {
  createSession: async (sessionData: any) => {
    if (!isSupabaseConfigured) {
      throw new Error('Supabase not configured');
    }
    const client = requireSupabase();
    const { data, error } = await client.from('guardian_sessions').insert([sessionData]).select().single();
    if (error) throw error;
    return data;
  },

  getActiveSession: async (userId: string) => {
    if (!isSupabaseConfigured) return null;
    const client = requireSupabase();
    const { data, error } = await client.from('guardian_sessions').select('*').eq('user_id', userId).eq('status', 'active').single();
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  endSession: async (sessionId: string) => {
    if (!isSupabaseConfigured) return;
    const client = requireSupabase();
    const { error } = await client.from('guardian_sessions').update({ status: 'ended' }).eq('id', sessionId);
    if (error) throw error;
  },
};