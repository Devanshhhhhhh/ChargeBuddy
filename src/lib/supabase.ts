import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
  id: string;
  name: string;
  role: 'user' | 'partner' | 'admin';
  wallet_balance: number;
  loyalty_points: number;
  badge_level: 'Bronze' | 'Silver' | 'Gold' | 'Eco-Warrior';
  vehicle_make?: string;
  vehicle_model?: string;
  vehicle_year?: number;
  battery_capacity?: number;
  created_at: string;
  updated_at: string;
};

export type Station = {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  address: string;
  type: 'Fast' | 'Slow';
  price_per_kwh: number;
  status: 'Available' | 'Occupied' | 'Maintenance';
  owner_id?: string;
  amenities?: string[];
  created_at: string;
  updated_at: string;
};

export type Session = {
  id: string;
  user_id: string;
  station_id: string;
  start_time: string;
  end_time?: string;
  energy_consumed: number;
  cost: number;
  status: 'Active' | 'Completed' | 'Cancelled';
  points_earned: number;
  created_at: string;
};

export type Transaction = {
  id: string;
  user_id: string;
  amount: number;
  type: 'credit' | 'debit';
  category: 'wallet_topup' | 'charging_payment' | 'reward_redemption';
  description: string;
  session_id?: string;
  created_at: string;
};
