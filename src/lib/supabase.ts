import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

// ─── Auth helpers ───────────────────────────────────────────────────────────

export const supabaseAuth = {
  /** Sign up with email + password and store display name in metadata */
  async signUp(email: string, password: string, name: string, phone: string) {
    if (!supabase) return { data: null, error: new Error('Supabase not configured') };
    return supabase.auth.signUp({
      email,
      password,
      options: {
        data: { name, phone },
      },
    });
  },

  /** Sign in with email + password */
  async signIn(email: string, password: string) {
    if (!supabase) return { data: null, error: new Error('Supabase not configured') };
    return supabase.auth.signInWithPassword({ email, password });
  },

  /** Sign out */
  async signOut() {
    if (!supabase) return;
    return supabase.auth.signOut();
  },

  /** Get current session */
  async getSession() {
    if (!supabase) return null;
    const { data } = await supabase.auth.getSession();
    return data.session;
  },

  /** Get current user */
  async getUser() {
    if (!supabase) return null;
    const { data } = await supabase.auth.getUser();
    return data.user;
  },

  /** Listen to auth state changes */
  onAuthStateChange(callback: Parameters<typeof supabase.auth.onAuthStateChange>[0]) {
    if (!supabase) return { data: { subscription: { unsubscribe: () => {} } } };
    return supabase.auth.onAuthStateChange(callback);
  },
};

// ─── Database helpers ────────────────────────────────────────────────────────

export const supabaseService = {
  // Profiles
  async getProfile(userId: string) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    if (error) throw error;
    return data;
  },

  async updateProfile(userId: string, updates: Record<string, unknown>) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', userId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Vehicles
  async fetchVehicles(userId: string) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('vehicles')
      .select('*, insurance_policies(*)')
      .eq('user_id', userId)
      .order('created_at', { ascending: false });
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

  async deleteVehicle(vehicleId: string) {
    if (!supabase) return null;
    const { error } = await supabase
      .from('vehicles')
      .delete()
      .eq('id', vehicleId);
    if (error) throw error;
  },

  // Insurance Policies
  async fetchPoliciesForVehicle(vehicleId: string) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('insurance_policies')
      .select('*')
      .eq('vehicle_id', vehicleId)
      .order('expiry_date', { ascending: false });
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

  async updateInsurancePolicy(policyId: string, updates: Record<string, unknown>) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('insurance_policies')
      .update(updates)
      .eq('id', policyId)
      .select()
      .single();
    if (error) throw error;
    return data;
  },

  // Documents
  async fetchDocuments(userId: string) {
    if (!supabase) return null;
    const { data, error } = await supabase
      .from('insurance_documents')
      .select('*, vehicles!inner(user_id)')
      .eq('vehicles.user_id', userId)
      .order('created_at', { ascending: false });
    if (error) throw error;
    return data;
  },

  // Storage
  async uploadDocument(file: File, userId: string, fileName: string) {
    if (!supabase) return null;
    const path = `${userId}/${Date.now()}_${fileName}`;
    const { data, error } = await supabase.storage
      .from('insurance-documents')
      .upload(path, file, { upsert: false });
    if (error) throw error;
    return data;
  },

  async getDocumentUrl(path: string) {
    if (!supabase) return null;
    const { data } = supabase.storage
      .from('insurance-documents')
      .getPublicUrl(path);
    return data.publicUrl;
  },
};
