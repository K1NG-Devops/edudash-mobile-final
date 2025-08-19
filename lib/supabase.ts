import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import 'react-native-url-polyfill/auto';
import { Database } from '../types/database';

const supabaseUrlEnv = process.env.EXPO_PUBLIC_SUPABASE_URL as string | undefined;
const supabaseAnonKeyEnv = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY as string | undefined;
const MISSING_ENV = !supabaseUrlEnv || !supabaseAnonKeyEnv;

// Use safe placeholders to avoid hard crash during bundling when envs are not set yet.
// Any network call will still fail at runtime, but the app can render and show a friendly message.
const supabaseUrl = supabaseUrlEnv || 'http://localhost';
const supabaseAnonKey = supabaseAnonKeyEnv || 'anon-placeholder';

if (MISSING_ENV && process.env.NODE_ENV !== 'production') {
  // Environment variables missing - app will show connection error in UI
  // This prevents console.log in production as per security rules
}

const ExpoSecureStoreAdapter = {
  getItem: (key: string) => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') return Promise.resolve(window.localStorage.getItem(key));
      return Promise.resolve(null);
    }
    if (key.includes('supabase.auth.token')) return SecureStore.getItemAsync(key);
    return AsyncStorage.getItem(key);
  },
  setItem: (key: string, value: string) => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') { window.localStorage.setItem(key, value); return Promise.resolve(); }
      return Promise.resolve();
    }
    if (key.includes('supabase.auth.token')) return SecureStore.setItemAsync(key, value);
    return AsyncStorage.setItem(key, value);
  },
  removeItem: (key: string) => {
    if (Platform.OS === 'web') {
      if (typeof window !== 'undefined') { window.localStorage.removeItem(key); return Promise.resolve(); }
      return Promise.resolve();
    }
    if (key.includes('supabase.auth.token')) return SecureStore.deleteItemAsync(key);
    return AsyncStorage.removeItem(key);
  },
};

export const supabase = createClient<Database>(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: ExpoSecureStoreAdapter as any,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
    storageKey: 'supabase_auth_client',
    flowType: 'pkce',
  },
  global: { headers: { 'X-Client-Info': 'edudash-mobile-final' } },
  realtime: { params: { eventsPerSecond: 10 } },
});
