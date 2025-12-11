# ChargeBuddy - Seed Data & Test Accounts

## Getting Started

To test the application with different user roles, you'll need to create accounts through the signup page. Here's what you need to know:

### Creating Test Accounts

1. **User Account** (default)
   - Sign up normally at `/signup`
   - All new accounts are created with the 'user' role by default
   - Can access: User Dashboard, Station Finder, History, Wallet, Rewards, Profile

2. **Partner Account**
   - Sign up normally, then manually update the role in the database:
   ```sql
   UPDATE profiles SET role = 'partner' WHERE id = 'your-user-id';
   ```
   - Can access: Everything users can + Partner Dashboard for managing stations

3. **Admin Account**
   - Sign up normally, then manually update the role in the database:
   ```sql
   UPDATE profiles SET role = 'admin' WHERE id = 'your-user-id';
   ```
   - Can access: Everything + Admin Dashboard with full system overview

### Sample Data

The application already includes 10 sample charging stations across major US cities:
- Downtown Charging Hub (New York)
- Green Valley Station (Los Angeles)
- EcoCharge Point (Chicago)
- Tesla Supercharger (San Francisco)
- Community Charging (Houston)
- Airport Charging Zone (Los Angeles)
- Mall Parking Charger (Boston)
- Highway Rest Stop (Denver)
- University Campus (Seattle)
- Beach Front Charging (Miami)

### Creating Sample Sessions and Transactions

To create test charging sessions for a user:

```sql
-- Get your user ID first
SELECT id, name, email FROM profiles WHERE name = 'Your Name';

-- Create a sample charging session
INSERT INTO sessions (user_id, station_id, start_time, end_time, energy_consumed, cost, status, points_earned)
SELECT
  'your-user-id',
  id,
  now() - interval '2 hours',
  now() - interval '1 hour',
  25.5,
  8.93,
  'Completed',
  89
FROM stations
LIMIT 1;

-- Add wallet funds
INSERT INTO transactions (user_id, amount, type, category, description)
VALUES
  ('your-user-id', 50.00, 'credit', 'wallet_topup', 'Initial wallet top-up'),
  ('your-user-id', 8.93, 'debit', 'charging_payment', 'Charging session payment');

-- Update profile with funds and points
UPDATE profiles
SET
  wallet_balance = 41.07,
  loyalty_points = 89
WHERE id = 'your-user-id';
```

### Quick Test Flow

1. **Sign up** for a new account
2. **Log in** with your credentials
3. **Add funds** to your wallet from the Wallet page
4. **Browse stations** from the Locations page or Station Finder
5. **Simulate charging** using the QR Code scanner on the dashboard
6. **Check rewards** and track your progress in the Rewards section

### Partner Testing

If you want to test the partner features:

1. Create an account and set role to 'partner'
2. Navigate to `/partner`
3. Add your own charging stations
4. Monitor station performance and revenue

### Admin Testing

To test admin features:

1. Create an account and set role to 'admin'
2. Navigate to `/admin`
3. View all users, stations, and system statistics
4. Monitor platform-wide activity

## Database Access

You can access the Supabase database directly through the Supabase dashboard to:
- Update user roles
- Create test data
- View all records
- Execute custom queries

## Notes

- All passwords must be at least 6 characters
- The application uses Supabase Auth for authentication
- Row Level Security (RLS) is enabled on all tables
- Points are earned at 10 points per $1 spent
- Badge levels: Bronze (0), Silver (1000), Gold (5000), Eco-Warrior (20000)
