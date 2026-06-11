// 1. Database Schema Design
// This file acts as the definition for our data structure

export enum Gender {
  Male = 'Male',
  Female = 'Female'
}

export enum AppointmentStatus {
  Scheduled = 'Scheduled',
  Completed = 'Completed',
  Cancelled = 'Cancelled'
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  phone: string;
  medicalCondition: string; // Xaaladda caafimaad
  registeredDate: string;
}

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  availableDays: string[];
  email?: string;
  phone?: string;
  bio?: string;
  experience?: number; // Years
  rating?: number; // 0-5
  totalPatients?: number;
  imageUrl?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  doctorId: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  notes?: string;
}

export interface InvoiceItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  total: number;
}

export interface Bill {
  id: string;
  patientId: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  description: string; // Keep for backward compatibility as summary
  date: string;
  dueDate?: string;
  items?: InvoiceItem[];
  taxRate?: number;
  taxAmount?: number;
  subTotal?: number;
  paymentMethod?: 'Cash' | 'Card' | 'Insurance' | 'Bank Transfer';
}

export interface Expense {
  id: string;
  title: string;
  category: 'Salary' | 'Inventory' | 'Utilities' | 'Equipment' | 'Maintenance' | 'Other';
  amount: number;
  date: string;
  status: 'Paid' | 'Pending';
  description?: string;
}

// --- HRM TYPES ---

export type EmployeeStatus = 'Active' | 'On Leave' | 'Terminated';
export type EmploymentType = 'Full-Time' | 'Part-Time' | 'Contract';

export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  role: string; // Job Title
  department: string;
  joinDate: string;
  salary: number;
  status: EmployeeStatus;
  employmentType: EmploymentType;
  avatar?: string;
}

export type LeaveType = 'Sick' | 'Vacation' | 'Personal' | 'Maternity';
export type LeaveStatus = 'Pending' | 'Approved' | 'Rejected';

export interface LeaveRequest {
  id: string;
  employeeId: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
  requestDate: string;
}

// --- NEW TYPES FOR MANAGEMENT MODULE ---

export type UserStatus = 'Active' | 'Locked' | 'Disabled';

export interface SystemUser {
  id: string;
  fullName: string;
  username: string;
  email: string;
  roleId: string;
  status: UserStatus;
  lastLogin?: string;
}

export interface Permission {
  pageId: string; // e.g., 'PATIENTS', 'BILLING'
  access: boolean;
  tabs: {
    [key: string]: boolean; // e.g., 'view_list': true, 'create': false
  };
}

export interface Role {
  id: string;
  name: string;
  description: string;
  isSystem: boolean; // Cannot be deleted if true
  permissions: Permission[];
}

export type LogType = 'Create' | 'Update' | 'Delete' | 'Login' | 'Permission Change' | 'Security Alert' | 'Settings';

export interface AuditLog {
  id: string;
  userId: string;
  userName: string;
  actionType: LogType;
  target: string; // Page or Tab affected
  details: string;
  timestamp: string;
  ipAddress?: string;
}

// --- SETTINGS ---
export interface ClinicSettings {
  name: string;
  address: string;
  phone: string;
  email: string;
  currency: string;
  timezone: string;
  website: string;
  taxRate: number;
}

// --- NOTIFICATIONS ---
export type NotificationType = 'INFO' | 'SUCCESS' | 'WARNING' | 'ERROR';
export type NotificationCategory = 'SYSTEM' | 'CLINICAL' | 'ADMIN' | 'BILLING';

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  type: NotificationType;
  category: NotificationCategory;
  timestamp: string;
  isRead: boolean;
}

// Navigation Types
export type ViewState = 'DASHBOARD' | 'PATIENTS' | 'DOCTORS' | 'APPOINTMENTS' | 'BILLING' | 'HRM' | 'MANAGEMENT' | 'SETTINGS' | 'NOTIFICATIONS';