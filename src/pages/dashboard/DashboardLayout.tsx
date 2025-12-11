import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, MapPin, History, Wallet, Award, User } from 'lucide-react';

export default function DashboardLayout() {
  const navItems = [
    { name: 'Overview', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Station Finder', path: '/dashboard/stations', icon: MapPin },
    { name: 'History', path: '/dashboard/history', icon: History },
    { name: 'Wallet', path: '/dashboard/wallet', icon: Wallet },
    { name: 'Rewards', path: '/dashboard/rewards', icon: Award },
    { name: 'Profile', path: '/dashboard/profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 flex-shrink-0">
            <nav className="bg-surface rounded-xl p-4 border border-primary/20 sticky top-24">
              <div className="space-y-2">
                {navItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      end={item.path === '/dashboard'}
                      className={({ isActive }) =>
                        `flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                          isActive
                            ? 'bg-primary text-background'
                            : 'text-text/70 hover:bg-primary/10 hover:text-text'
                        }`
                      }
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </nav>
          </aside>

          <main className="flex-1 min-w-0">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
