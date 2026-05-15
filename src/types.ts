/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum UserRole {
  SUPER_ADMIN = 'SUPER_ADMIN',
  LAB_SCIENTIST = 'LAB_SCIENTIST',
  DOCTOR = 'DOCTOR',
  NURSE = 'NURSE',
  RECEPTIONIST = 'RECEPTIONIST',
  HR_OFFICER = 'HR_OFFICER',
  FINANCE_OFFICER = 'FINANCE_OFFICER',
  PATIENT = 'PATIENT'
}

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  department?: string;
  avatar?: string;
  createdAt: number;
}

export interface Patient {
  id: string;
  mrn: string;
  firstName: string;
  lastName: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  phone: string;
  email: string;
  address?: string;
  bloodGroup?: string;
  createdAt: number;
}

export enum TestStatus {
  REQUESTED = 'REQUESTED',
  COLLECTED = 'COLLECTED',
  IN_TRANSIT = 'IN_TRANSIT',
  PROCESSING = 'PROCESSING',
  COMPLETED = 'COMPLETED',
  REJECTED = 'REJECTED'
}

export interface TestCatalogItem {
  id: string;
  name: string;
  code: string;
  category: string;
  price: number;
  unit: string;
  referenceRange: string;
  tat: string; // Turnaround time
}

export interface TestRequest {
  id: string;
  patientId: string;
  patientName: string;
  testIds: string[];
  requestedBy: string; // Doctor name or ID
  status: TestStatus;
  priority: 'Routine' | 'Urgent' | 'STAT';
  requestedAt: number;
  collectedAt?: number;
  completedAt?: number;
}

export interface TestResult {
  id: string;
  requestId: string;
  testId: string;
  patientId: string;
  value: string;
  unit: string;
  flag: 'Normal' | 'High' | 'Low' | 'Critical';
  comments?: string;
  performedBy: string;
  validatedBy?: string;
  validatedAt?: number;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  date: string;
  time: string;
  type: 'Walk-in' | 'Online' | 'Doctor-referred';
  status: 'Scheduled' | 'Completed' | 'Cancelled' | 'No-show';
  createdAt: number;
}
