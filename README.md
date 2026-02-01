# NOT FINISHED

# ChargeBuddy - Smart EV Charging & Loyalty Platform

A complete, production-ready full-stack web application for EV charging discovery, rewards, and station management.

## Features

### Public Pages
- **Home**: Hero section with feature highlights and call-to-action
- **About Us**: Mission statement and company information
- **How it Works**: Step-by-step guide for using the platform
- **Pricing/Plans**: Freemium model details for users and partners
- **Partner Program**: Landing page for station owners
- **Locations Map**: Browse all charging stations with filters
- **Contact & FAQ**: Support and information pages

### Authentication
- Email/password authentication with Supabase Auth
- Role-based access control (User, Partner, Admin)
- Forgot password and reset flows
- Protected routes and secure sessions

### User Dashboard
- **Overview**: Total kWh charged, CO2 saved, wallet balance, loyalty points
- **Station Finder**: Search and filter charging stations by type, price, and availability
- **Charging History**: Complete log of past sessions with details
- **Wallet**: Add funds, view transaction history
- **Rewards**: Gamified loyalty program with badge levels and redeemable rewards
- **Profile**: Manage account and vehicle information
- **QR Scanner**: Simulated QR code scanning to start charging sessions

### Partner Dashboard
- Station management (CRUD operations)
- Set pricing per kWh
- Monitor station status and utilization
- View revenue statistics

### Admin Dashboard
- User management and overview
- Station list and management
- System-wide transaction logs
- Platform statistics and analytics

## Tech Stack

- **Frontend**: React 18 with TypeScript, Vite
- **Styling**: Tailwind CSS with custom color palette
- **Routing**: React Router v6
- **State Management**: Zustand
- **Icons**: Lucide React
- **Backend**: Supabase (Database + Authentication)
- **Database**: PostgreSQL with Row Level Security

## Color Palette

- Background: `#1A1D1A`
- Surface/Card: `#2C332B`
- Primary Accent: `#4CAF50`
- Secondary Accent: `#FFC107`
- Text: `#E8F5E9`

## Database Schema

### Tables
- **profiles**: User profiles extending Supabase auth.users
- **stations**: Charging station locations and details
- **sessions**: Charging session records
- **transactions**: Wallet transactions and payments

All tables have Row Level Security enabled with appropriate policies for each user role.

## Getting Started

### Prerequisites
- Node.js 18+ and npm
- Supabase account (already configured)

### Installation

1. Install dependencies:
```bash
npm install
```

2. The project is already configured with Supabase. Environment variables are in `.env`:
```
VITE_SUPABASE_URL=your-supabase-url
VITE_SUPABASE_ANON_KEY=your-anon-key
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout.tsx
│   ├── Navigation.tsx
│   ├── Footer.tsx
│   └── ProtectedRoute.tsx
├── pages/              # Page components
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # User dashboard pages
│   ├── partner/        # Partner dashboard
│   └── admin/          # Admin dashboard
├── store/              # Zustand stores
│   └── authStore.ts
├── lib/                # Utilities and configs
│   └── supabase.ts
├── App.tsx             # Main app with routing
└── main.tsx           # Entry point
```

## Key Features Implemented

### Authentication & Security
- Supabase Auth integration with email/password
- Protected routes with role-based access
- Secure session management
- Row Level Security on all database tables

### User Experience
- Fully responsive design (mobile-first)
- Loading states and error handling
- Clean, modern UI with smooth transitions
- Intuitive navigation

### Business Logic
- Loyalty points system (10 points per $1)
- Badge progression (Bronze → Silver → Gold → Eco-Warrior)
- Wallet system for seamless payments
- Real-time station availability
- Session tracking with energy and cost calculations

### Partner Features
- Add/edit/delete charging stations
- Custom pricing per station
- Performance analytics
- Revenue tracking

### Admin Features
- User management
- Station oversight
- System-wide analytics
- Transaction monitoring

## Testing the Application

See `SEED_DATA.md` for instructions on:
- Creating test accounts with different roles
- Adding sample data
- Testing various features

## Sample Stations

The database includes 10 pre-populated charging stations across major US cities including New York, Los Angeles, Chicago, San Francisco, Houston, Boston, Denver, Seattle, and Miami.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Design Principles

- **Clean Architecture**: Clear separation of concerns
- **Type Safety**: Full TypeScript coverage
- **Responsive Design**: Mobile-first approach
- **Performance**: Optimized builds with Vite
- **Security**: RLS policies and secure authentication
- **Scalability**: Modular component structure

## Future Enhancements

- Real-time station status updates
- Google Maps integration
- Payment gateway integration (Stripe)
- Push notifications
- Mobile app (React Native)
- Advanced analytics dashboard
- Referral program
- Multi-language support

## License

This project is provided as-is for demonstration purposes.

## Support

For questions or issues, visit the Contact page or check the FAQ section.
