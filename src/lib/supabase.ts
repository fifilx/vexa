import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Database helper functions for eventual Supabase backend connectivity
export const supabaseService = {
  async fetchVehicles(userId: string) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('vehicles')
      .select('*, insurance_policies(*)')
      .eq('user_id', userId);
    if (error) throw error;
    return data;
  },

  async saveVehicle(vehicleData: Record<string, unknown>) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('vehicles')
      .insert(vehicleData)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async saveInsurancePolicy(policyData: Record<string, unknown>) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('insurance_policies')
      .insert(policyData)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  async uploadDocument(file: File, path: string) {
    if (!supabase) return null;
    const { data, error } = await supabase.storage
      .from('insurance-documents')
      .upload(path, file);
    if (error) throw error;
    return data;
  }
};
