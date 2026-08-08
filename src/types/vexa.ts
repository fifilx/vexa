export type PolicyStatus = 'active' | 'expiring_soon' | 'expired';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatarUrl?: string;
}

export interface InsurancePolicy {
  id: string;
  vehicleId: string;
  provider: string;
  policyNumber: string;
  startDate: string; // YYYY-MM-DD
  expiryDate: string; // YYYY-MM-DD
  status: PolicyStatus;
  documentUrl?: string;
  documentName?: string;
  documentSize?: string;
  policyHolderName?: string;
  coverageType?: string; // Comprehensive, Third-Party, etc.
  premiumAmount?: string;
  createdAt: string;
  yearPeriod: string; // e.g. "2026-2027"
}

export interface Vehicle {
  id: string;
  userId: string;
  registrationNumber: string;
  make: string;
  model: string;
  year: number;
  nickname?: string;
  color?: string;
  currentPolicyId?: string;
  createdAt: string;
}

export interface InsuranceDocument {
  id: string;
  vehicleId: string;
  policyId?: string;
  title: string;
  vehicleReg: string;
  uploadDate: string;
  expiryDate: string;
  status: PolicyStatus;
  fileType: 'pdf' | 'jpg' | 'png';
  fileUrl?: string;
  fileSize: string;
}

export interface NotificationSetting {
  thirtyDays: boolean;
  fourteenDays: boolean;
  sevenDays: boolean;
  threeDays: boolean;
  onExpiryDate: boolean;
  customDays?: number;
  pushNotifications: boolean;
  emailNotifications: boolean;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  vehicleReg: string;
  vehicleName: string;
  expiryDate: string;
  daysRemaining: number;
  dateSent: string;
  read: boolean;
  type: 'warning' | 'alert' | 'info';
}

export interface OCRResult {
  insuranceCompany: string;
  policyNumber: string;
  vehicleRegistration: string;
  vehicleMakeModel: string;
  make: string;
  model: string;
  year: number;
  policyStartDate: string;
  policyExpiryDate: string;
  policyHolderName: string;
  coverageType: string;
  confidenceScore: number;
}
