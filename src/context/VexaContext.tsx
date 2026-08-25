import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  UserProfile,
  Vehicle,
  InsurancePolicy,
  InsuranceDocument,
  NotificationSetting,
  AppNotification,
  PolicyStatus
} from '../types/vexa';
import { supabaseAuth, isSupabaseConfigured } from '../lib/supabase';

interface VexaContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  vehicles: Vehicle[];
  policies: InsurancePolicy[];
  documents: InsuranceDocument[];
  notifications: AppNotification[];
  notificationSettings: NotificationSetting;
  activeTab: string;
  selectedVehicleId: string | null;
  searchQuery: string;
  theme: 'dark' | 'light';
  isScanModalOpen: boolean;
  
  // Actions
  login: (email: string, pass: string) => Promise<boolean>;
  register: (name: string, email: string, phone: string, pass: string) => Promise<boolean>;
  logout: () => void;
  setActiveTab: (tab: string) => void;
  setSelectedVehicleId: (id: string | null) => void;
  setSearchQuery: (query: string) => void;
  toggleTheme: () => void;
  setIsScanModalOpen: (open: boolean) => void;
  
  addVehicle: (vehicle: Omit<Vehicle, 'id' | 'userId' | 'createdAt'>) => Vehicle;
  addInsurancePolicy: (policy: Omit<InsurancePolicy, 'id' | 'status' | 'createdAt' | 'yearPeriod'>) => InsurancePolicy;
  updateInsurancePolicy: (id: string, updates: Partial<InsurancePolicy>) => void;
  updateNotificationSettings: (settings: Partial<NotificationSetting>) => void;
  markNotificationRead: (id: string) => void;
  deleteVehicle: (id: string) => void;
  
  // Helpers
  getDaysRemaining: (expiryDateStr: string) => number;
  calculateStatus: (expiryDateStr: string) => PolicyStatus;
  getVehicleById: (id: string) => Vehicle | undefined;
  getPoliciesForVehicle: (vehicleId: string) => InsurancePolicy[];
  getCurrentPolicyForVehicle: (vehicleId: string) => InsurancePolicy | undefined;
}

const VexaContext = createContext<VexaContextType | undefined>(undefined);

// Helper: wipe all vexa localStorage keys so old demo data never leaks
const clearDemoCache = () => {
  ['vexa_user', 'vexa_vehicles', 'vexa_policies', 'vexa_documents', 'vexa_notifications'].forEach(k =>
    localStorage.removeItem(k)
  );
};

export const VexaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('vexa_user');
      if (!saved) return null;
      const parsed = JSON.parse(saved) as UserProfile;
      // Reject any cached demo user so they're forced to log in properly
      if (parsed?.email === 'fionambae437@gmail.com' || parsed?.id === 'u_101') {
        clearDemoCache();
        return null;
      }
      return parsed;
    } catch {
      return null;
    }
  });

  const [vehicles, setVehicles] = useState<Vehicle[]>(() => {
    try {
      const saved = localStorage.getItem('vexa_vehicles');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [policies, setPolicies] = useState<InsurancePolicy[]>(() => {
    try {
      const saved = localStorage.getItem('vexa_policies');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [documents, setDocuments] = useState<InsuranceDocument[]>(() => {
    try {
      const saved = localStorage.getItem('vexa_documents');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [notifications, setNotifications] = useState<AppNotification[]>(() => {
    try {
      const saved = localStorage.getItem('vexa_notifications');
      return saved ? JSON.parse(saved) : [];
    } catch { return []; }
  });

  const [notificationSettings, setNotificationSettings] = useState<NotificationSetting>(() => {
    const saved = localStorage.getItem('vexa_settings');
    return saved ? JSON.parse(saved) : {
      thirtyDays: true,
      fourteenDays: true,
      sevenDays: true,
      threeDays: true,
      onExpiryDate: true,
      pushNotifications: true,
      emailNotifications: true
    };
  });

  const [activeTab, setActiveTab] = useState<string>('home');
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isScanModalOpen, setIsScanModalOpen] = useState<boolean>(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    return (localStorage.getItem('vexa_theme') as 'dark' | 'light') || 'dark';
  });

  // Sync states to localstorage
  useEffect(() => {
    localStorage.setItem('vexa_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('vexa_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem('vexa_policies', JSON.stringify(policies));
  }, [policies]);

  useEffect(() => {
    localStorage.setItem('vexa_documents', JSON.stringify(documents));
  }, [documents]);

  useEffect(() => {
    localStorage.setItem('vexa_notifications', JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem('vexa_settings', JSON.stringify(notificationSettings));
  }, [notificationSettings]);

  useEffect(() => {
    localStorage.setItem('vexa_theme', theme);
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Utility to calculate days remaining from actual current date
  const getDaysRemaining = (expiryDateStr: string): number => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const expiry = new Date(expiryDateStr);
    const diffTime = expiry.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const calculateStatus = (expiryDateStr: string): PolicyStatus => {
    const days = getDaysRemaining(expiryDateStr);
    if (days < 0) return 'expired';
    if (days <= 7) return 'expiring_soon';
    return 'active';
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabaseAuth.signIn(email, password);
      if (error || !data.user) return false;
      const sbUser = data.user;
      const newUser: UserProfile = {
        id: sbUser.id,
        name: sbUser.user_metadata?.name || email.split('@')[0],
        email: sbUser.email || email,
        phone: sbUser.user_metadata?.phone || '',
      };
      setUser(newUser);
      return true;
    }
    // localStorage fallback
    const newUser: UserProfile = {
      id: 'u_' + Date.now(),
      name: email.split('@')[0].replace('.', ' ') || 'Driver',
      email,
      phone: '0712345678',
    };
    setUser(newUser);
    return true;
  };

  const register = async (name: string, email: string, phone: string, password: string): Promise<boolean> => {
    if (isSupabaseConfigured) {
      const { data, error } = await supabaseAuth.signUp(email, password, name, phone);
      if (error || !data.user) return false;
      const sbUser = data.user;
      const newUser: UserProfile = {
        id: sbUser.id,
        name,
        email: sbUser.email || email,
        phone,
      };
      setUser(newUser);
      return true;
    }
    // localStorage fallback
    const newUser: UserProfile = { id: 'u_' + Date.now(), name, email, phone };
    setUser(newUser);
    return true;
  };

  const logout = async () => {
    if (isSupabaseConfigured) await supabaseAuth.signOut();
    setUser(null);
  };

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  const addVehicle = (vehicleData: Omit<Vehicle, 'id' | 'userId' | 'createdAt'>): Vehicle => {
    const newVehicle: Vehicle = {
      ...vehicleData,
      id: 'v_' + Date.now(),
      userId: user?.id || 'u_101',
      createdAt: new Date().toISOString().split('T')[0]
    };

    setVehicles(prev => [newVehicle, ...prev]);
    return newVehicle;
  };

  const addInsurancePolicy = (policyData: Omit<InsurancePolicy, 'id' | 'status' | 'createdAt' | 'yearPeriod'>): InsurancePolicy => {
    const status = calculateStatus(policyData.expiryDate);
    const startYear = new Date(policyData.startDate).getFullYear();
    const endYear = new Date(policyData.expiryDate).getFullYear();
    
    const newPolicy: InsurancePolicy = {
      ...policyData,
      id: 'p_' + Date.now(),
      status,
      createdAt: new Date().toISOString().split('T')[0],
      yearPeriod: `${startYear}–${endYear}`
    };

    // Update policies list
    setPolicies(prev => {
      // mark older policy for same vehicle as non-current history if needed
      return [newPolicy, ...prev];
    });

    // Link current policy to vehicle
    setVehicles(prev => prev.map(v => {
      if (v.id === policyData.vehicleId) {
        return { ...v, currentPolicyId: newPolicy.id };
      }
      return v;
    }));

    // Add corresponding document record
    const vehicle = vehicles.find(v => v.id === policyData.vehicleId);
    const reg = vehicle ? vehicle.registrationNumber : 'Car';
    
    const newDoc: InsuranceDocument = {
      id: 'doc_' + Date.now(),
      vehicleId: policyData.vehicleId,
      policyId: newPolicy.id,
      title: `${policyData.provider} Insurance Certificate`,
      vehicleReg: reg,
      uploadDate: new Date().toISOString().split('T')[0],
      expiryDate: policyData.expiryDate,
      status,
      fileType: 'pdf',
      fileSize: policyData.documentSize || '1.5 MB'
    };

    setDocuments(prev => [newDoc, ...prev]);

    return newPolicy;
  };

  const updateInsurancePolicy = (id: string, updates: Partial<InsurancePolicy>) => {
    setPolicies(prev => prev.map(p => {
      if (p.id === id) {
        const updated = { ...p, ...updates };
        if (updates.expiryDate) {
          updated.status = calculateStatus(updates.expiryDate);
        }
        return updated;
      }
      return p;
    }));
  };

  const updateNotificationSettings = (settings: Partial<NotificationSetting>) => {
    setNotificationSettings(prev => ({ ...prev, ...settings }));
  };

  const markNotificationRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const deleteVehicle = (id: string) => {
    setVehicles(prev => prev.filter(v => v.id !== id));
    setPolicies(prev => prev.filter(p => p.vehicleId !== id));
    setDocuments(prev => prev.filter(d => d.vehicleId !== id));
    if (selectedVehicleId === id) {
      setSelectedVehicleId(null);
    }
  };

  const getVehicleById = (id: string) => vehicles.find(v => v.id === id);

  const getPoliciesForVehicle = (vehicleId: string) => {
    return policies.filter(p => p.vehicleId === vehicleId).sort((a, b) => 
      new Date(b.expiryDate).getTime() - new Date(a.expiryDate).getTime()
    );
  };

  const getCurrentPolicyForVehicle = (vehicleId: string) => {
    const vehicle = getVehicleById(vehicleId);
    if (vehicle && vehicle.currentPolicyId) {
      const found = policies.find(p => p.id === vehicle.currentPolicyId);
      if (found) return found;
    }
    const vehiclePolicies = getPoliciesForVehicle(vehicleId);
    return vehiclePolicies[0];
  };

  return (
    <VexaContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        vehicles,
        policies,
        documents,
        notifications,
        notificationSettings,
        activeTab,
        selectedVehicleId,
        searchQuery,
        theme,
        isScanModalOpen,
        login,
        register,
        logout,
        setActiveTab,
        setSelectedVehicleId,
        setSearchQuery,
        toggleTheme,
        setIsScanModalOpen,
        addVehicle,
        addInsurancePolicy,
        updateInsurancePolicy,
        updateNotificationSettings,
        markNotificationRead,
        deleteVehicle,
        getDaysRemaining,
        calculateStatus,
        getVehicleById,
        getPoliciesForVehicle,
        getCurrentPolicyForVehicle
      }}
    >
      {children}
    </VexaContext.Provider>
  );
};

export const useVexa = () => {
  const context = useContext(VexaContext);
  if (!context) {
    throw new Error('useVexa must be used within a VexaProvider');
  }
  return context;
};
