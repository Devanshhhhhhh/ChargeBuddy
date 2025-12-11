/*
  # ChargeBuddy Database Schema

  ## Overview
  Complete database schema for ChargeBuddy EV charging platform with user profiles,
  charging stations, sessions, and transactions.

  ## New Tables

  ### `profiles`
  - `id` (uuid, references auth.users) - User ID from Supabase Auth
  - `name` (text) - User's full name
  - `role` (text) - User role: 'user', 'partner', or 'admin'
  - `wallet_balance` (decimal) - Current wallet balance in currency
  - `loyalty_points` (integer) - Accumulated reward points
  - `badge_level` (text) - Achievement badge: 'Bronze', 'Silver', 'Gold', 'Eco-Warrior'
  - `vehicle_make` (text, nullable) - Vehicle manufacturer
  - `vehicle_model` (text, nullable) - Vehicle model
  - `vehicle_year` (integer, nullable) - Vehicle year
  - `battery_capacity` (decimal, nullable) - Battery capacity in kWh
  - `created_at` (timestamptz) - Account creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `stations`
  - `id` (uuid, primary key) - Unique station identifier
  - `name` (text) - Station name
  - `latitude` (decimal) - Geographic latitude
  - `longitude` (decimal) - Geographic longitude
  - `address` (text) - Full address
  - `type` (text) - Charger type: 'Fast' or 'Slow'
  - `price_per_kwh` (decimal) - Price per kilowatt-hour
  - `status` (text) - Current status: 'Available', 'Occupied', 'Maintenance'
  - `owner_id` (uuid, references profiles) - Partner who owns this station
  - `amenities` (text[], nullable) - Available amenities (WiFi, Restroom, etc.)
  - `created_at` (timestamptz) - Station creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ### `sessions`
  - `id` (uuid, primary key) - Unique session identifier
  - `user_id` (uuid, references profiles) - User who charged
  - `station_id` (uuid, references stations) - Station used
  - `start_time` (timestamptz) - Session start time
  - `end_time` (timestamptz, nullable) - Session end time
  - `energy_consumed` (decimal) - Energy consumed in kWh
  - `cost` (decimal) - Total session cost
  - `status` (text) - Session status: 'Active', 'Completed', 'Cancelled'
  - `points_earned` (integer) - Loyalty points earned from this session
  - `created_at` (timestamptz) - Record creation timestamp

  ### `transactions`
  - `id` (uuid, primary key) - Unique transaction identifier
  - `user_id` (uuid, references profiles) - User involved
  - `amount` (decimal) - Transaction amount
  - `type` (text) - Transaction type: 'credit' or 'debit'
  - `category` (text) - Category: 'wallet_topup', 'charging_payment', 'reward_redemption'
  - `description` (text) - Transaction description
  - `session_id` (uuid, nullable, references sessions) - Related session if applicable
  - `created_at` (timestamptz) - Transaction timestamp

  ## Security
  - Enable RLS on all tables
  - Users can view and update their own profiles
  - Users can view all stations
  - Partners can manage their own stations
  - Users can view their own sessions and transactions
  - Admins have full access to all tables
*/

-- Create profiles table
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  name text NOT NULL,
  role text NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'partner', 'admin')),
  wallet_balance decimal(10,2) NOT NULL DEFAULT 0.00,
  loyalty_points integer NOT NULL DEFAULT 0,
  badge_level text NOT NULL DEFAULT 'Bronze' CHECK (badge_level IN ('Bronze', 'Silver', 'Gold', 'Eco-Warrior')),
  vehicle_make text,
  vehicle_model text,
  vehicle_year integer,
  battery_capacity decimal(5,2),
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create stations table
CREATE TABLE IF NOT EXISTS stations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  latitude decimal(10,8) NOT NULL,
  longitude decimal(11,8) NOT NULL,
  address text NOT NULL,
  type text NOT NULL CHECK (type IN ('Fast', 'Slow')),
  price_per_kwh decimal(6,3) NOT NULL,
  status text NOT NULL DEFAULT 'Available' CHECK (status IN ('Available', 'Occupied', 'Maintenance')),
  owner_id uuid REFERENCES profiles(id) ON DELETE SET NULL,
  amenities text[],
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create sessions table
CREATE TABLE IF NOT EXISTS sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  station_id uuid NOT NULL REFERENCES stations(id) ON DELETE CASCADE,
  start_time timestamptz NOT NULL DEFAULT now(),
  end_time timestamptz,
  energy_consumed decimal(8,3) NOT NULL DEFAULT 0,
  cost decimal(10,2) NOT NULL DEFAULT 0,
  status text NOT NULL DEFAULT 'Active' CHECK (status IN ('Active', 'Completed', 'Cancelled')),
  points_earned integer NOT NULL DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create transactions table
CREATE TABLE IF NOT EXISTS transactions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  amount decimal(10,2) NOT NULL,
  type text NOT NULL CHECK (type IN ('credit', 'debit')),
  category text NOT NULL CHECK (category IN ('wallet_topup', 'charging_payment', 'reward_redemption')),
  description text NOT NULL,
  session_id uuid REFERENCES sessions(id) ON DELETE SET NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE stations ENABLE ROW LEVEL SECURITY;
ALTER TABLE sessions ENABLE ROW LEVEL SECURITY;
ALTER TABLE transactions ENABLE ROW LEVEL SECURITY;

-- Profiles policies
CREATE POLICY "Users can view all profiles"
  ON profiles FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

-- Stations policies
CREATE POLICY "Anyone can view available stations"
  ON stations FOR SELECT
  TO authenticated
  USING (true);

CREATE POLICY "Partners can insert their own stations"
  ON stations FOR INSERT
  TO authenticated
  WITH CHECK (
    auth.uid() = owner_id AND
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role IN ('partner', 'admin'))
  );

CREATE POLICY "Partners can update their own stations"
  ON stations FOR UPDATE
  TO authenticated
  USING (
    auth.uid() = owner_id OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  )
  WITH CHECK (
    auth.uid() = owner_id OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Partners can delete their own stations"
  ON stations FOR DELETE
  TO authenticated
  USING (
    auth.uid() = owner_id OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

-- Sessions policies
CREATE POLICY "Users can view own sessions"
  ON sessions FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user_id OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Users can insert own sessions"
  ON sessions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own sessions"
  ON sessions FOR UPDATE
  TO authenticated
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

-- Transactions policies
CREATE POLICY "Users can view own transactions"
  ON transactions FOR SELECT
  TO authenticated
  USING (
    auth.uid() = user_id OR
    EXISTS (SELECT 1 FROM profiles WHERE id = auth.uid() AND role = 'admin')
  );

CREATE POLICY "Users can insert own transactions"
  ON transactions FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = user_id);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_profiles_role ON profiles(role);
CREATE INDEX IF NOT EXISTS idx_stations_owner ON stations(owner_id);
CREATE INDEX IF NOT EXISTS idx_stations_status ON stations(status);
CREATE INDEX IF NOT EXISTS idx_sessions_user ON sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_sessions_station ON sessions(station_id);
CREATE INDEX IF NOT EXISTS idx_sessions_status ON sessions(status);
CREATE INDEX IF NOT EXISTS idx_transactions_user ON transactions(user_id);
CREATE INDEX IF NOT EXISTS idx_transactions_created ON transactions(created_at DESC);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create triggers for updated_at
CREATE TRIGGER update_profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_stations_updated_at
  BEFORE UPDATE ON stations
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();
