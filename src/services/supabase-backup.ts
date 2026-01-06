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

// Auth helpers
export const authService = {
  signUp: async (email: string, password: string, userData: any) => {
    const client = requireSupabase();
    const { data, error } = await client.auth.signUp({
      email,
      password,
      options: {
        data: userData,
      },
    });
    
    if (error) throw error;
    
    // Create user profile
    if (data.user) {
      const { error: profileError } = await supabase
        .from('users')
        .insert([
          {
            id: data.user.id,
            email: data.user.email,
            name: userData.name,
            phone: userData.phone,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          },
        ]);
      
      if (profileError) throw profileError;
    }
    
    return data;
  },

  signIn: async (email: string, password: string) => {
    const client = requireSupabase();
    const { data, error } = await client.auth.signInWithPassword({
      email,
      password,
    });
    
    if (error) throw error;
    return data;
  },

  signOut: async () => {
    const client = requireSupabase();
    const { error } = await client.auth.signOut();
    if (error) throw error;
  },

  resetPassword: async (email: string) => {
    const client = requireSupabase();
    const { error } = await client.auth.resetPasswordForEmail(email, {
      redirectTo: 'shakti://reset-password',
    });
    
    if (error) throw error;
  },

  getCurrentUser: async () => {
    if (!supabase) return null;
    const { data: { user } } = const client = requireSupabase(); const { data, error } = await client.auth.getUser();
    return user;
  },

  getUserProfile: async (userId: string) => {
    if (!supabase) {
      throw new Error('Supabase not configured');
    }
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) throw error;
    return data;
  },

  updateUserProfile: async (userId: string, updates: any) => {
    if (!supabase) {
      throw new Error('Supabase not configured');
    }
    const { data, error } = await supabase
      .from('users')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};

// Emergency Contacts
export const contactsService = {
  getContacts: async (userId: string) => {
    const client = requireSupabase();
    const { data, error } = await client
      .from('emergency_contacts')
      .select('*')
      .eq('user_id', userId)
      .order('is_primary', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  addContact: async (contact: any) => {
    const { data, error } = await supabase
      .from('emergency_contacts')
      .insert([contact])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  updateContact: async (contactId: string, updates: any) => {
    const { data, error } = await supabase
      .from('emergency_contacts')
      .update(updates)
      .eq('id', contactId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  deleteContact: async (contactId: string) => {
    const { error } = await supabase
      .from('emergency_contacts')
      .delete()
      .eq('id', contactId);
    
    if (error) throw error;
  },
};

// Alerts
export const alertsService = {
  createAlert: async (alert: any) => {
    const { data, error } = await supabase
      .from('alerts')
      .insert([alert])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  getAlerts: async (userId: string) => {
    const { data, error } = await supabase
      .from('alerts')
      .select('*')
      .eq('user_id', userId)
      .order('triggered_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  getActiveAlerts: async (userId: string) => {
    const { data, error } = await supabase
      .from('alerts')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active')
      .order('triggered_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  updateAlert: async (alertId: string, updates: any) => {
    const { data, error } = await supabase
      .from('alerts')
      .update(updates)
      .eq('id', alertId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  resolveAlert: async (alertId: string) => {
    return alertsService.updateAlert(alertId, {
      status: 'resolved',
      resolved_at: new Date().toISOString(),
    });
  },
};

// Location Logs
export const locationService = {
  logLocation: async (locationData: any) => {
    const { data, error } = await supabase
      .from('location_logs')
      .insert([locationData])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  getLocationHistory: async (userId: string, limit: number = 100) => {
    const { data, error } = await supabase
      .from('location_logs')
      .select('*')
      .eq('user_id', userId)
      .order('timestamp', { ascending: false })
      .limit(limit);
    
    if (error) throw error;
    return data;
  },

  getAlertLocationHistory: async (alertId: string) => {
    const { data, error } = await supabase
      .from('location_logs')
      .select('*')
      .eq('alert_id', alertId)
      .order('timestamp', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  subscribeToUserLocation: (userId: string, callback: (payload: any) => void) => {
    return supabase
      .channel(`location:${userId}`)
      .on(
        'postgres_changes',
        {
          event: 'INSERT',
          schema: 'public',
          table: 'location_logs',
          filter: `user_id=eq.${userId}`,
        },
        callback
      )
      .subscribe();
  },
};

// Guardian Sessions
export const guardianService = {
  createSession: async (session: any) => {
    const { data, error } = await supabase
      .from('guardian_sessions')
      .insert([session])
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },

  getActiveSession: async (userId: string) => {
    const { data, error } = await supabase
      .from('guardian_sessions')
      .select('*')
      .eq('user_id', userId)
      .eq('status', 'active')
      .order('started_at', { ascending: false })
      .limit(1)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error;
    return data;
  },

  endSession: async (sessionId: string) => {
    const { data, error } = await supabase
      .from('guardian_sessions')
      .update({
        status: 'ended',
        ended_at: new Date().toISOString(),
      })
      .eq('id', sessionId)
      .select()
      .single();
    
    if (error) throw error;
    return data;
  },
};
