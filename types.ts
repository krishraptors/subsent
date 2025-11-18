export interface Subscription {
  id: string;
  name: string;
  cost: number;
  currency: string;
  billingCycle: 'Monthly' | 'Yearly' | 'Weekly';
  category: string;
  nextRenewal: string; // ISO Date string
  icon?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
}

export enum ViewState {
  DASHBOARD = 'DASHBOARD',
  SUBSCRIPTIONS = 'SUBSCRIPTIONS',
  ADD_SUBSCRIPTION = 'ADD_SUBSCRIPTION',
  EDIT_SUBSCRIPTION = 'EDIT_SUBSCRIPTION',
  PROFILE = 'PROFILE',
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
}

export const CATEGORIES = [
  'Entertainment',
  'Software',
  'Utilities',
  'Health & Fitness',
  'Education',
  'Other'
];