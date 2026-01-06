export interface User {
  id: string;
  email: string;
  name: string;
  phone: string;
  profilePhoto?: string;
  bloodGroup?: string;
  medicalInfo?: string;
  createdAt: string;
  updatedAt: string;
}

export interface EmergencyContact {
  id: string;
  userId: string;
  name: string;
  phone: string;
  relationship: string;
  isPrimary: boolean;
  createdAt: string;
}

export interface Alert {
  id: string;
  userId: string;
  type: 'sos' | 'manual' | 'hardware';
  status: 'active' | 'resolved' | 'cancelled';
  latitude: number;
  longitude: number;
  address?: string;
  message?: string;
  triggeredAt: string;
  resolvedAt?: string;
}

export interface LocationLog {
  id: string;
  userId: string;
  alertId?: string;
  latitude: number;
  longitude: number;
  accuracy: number;
  timestamp: string;
  speed?: number;
  heading?: number;
}

export interface Notification {
  id: string;
  userId: string;
  title: string;
  body: string;
  type: 'alert' | 'location_request' | 'general';
  data?: any;
  read: boolean;
  createdAt: string;
}

export interface GuardianSession {
  id: string;
  userId: string;
  guardianId: string;
  alertId?: string;
  status: 'active' | 'ended';
  startedAt: string;
  endedAt?: string;
}
