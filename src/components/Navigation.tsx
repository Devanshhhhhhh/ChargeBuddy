import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Zap, User, LogOut } from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { user, profile, signOut } = useAuthStore();

  const isActive = (path: string) => location.pathname === path;

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const publicLinks = [
    { name: 'Home', path: '/' },
    { name: 'How it Works', path: '/how-it-works' },
    { name: 'Locations', path: '/locations' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Partner Program', path: '/partner-program' },
    { name: 'About', path: '/about' },
    { name: 'FAQ', path: '/faq' },
    { name: 'Contact', path: '/contact' },
  ];

  const dashboardLinks: Record<string, { name: string; path: string }> = {
    user: { name: 'Dashboard', path: '/dashboard' },
    partner: { name: 'Partner Dashboard', path: '/partner' },
    admin: { name: 'Admin Dashboard', path: '/admin' },
  };

  return (
    <nav className="bg-surface border-b border-primary/20 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <Zap className="w-8 h-8 text-primary" />
            <span className="text-2xl font-bold text-text">ChargeBuddy</span>
          </Link>

          <div className="hidden lg:flex items-center space-x-6">
            {!user ? (
              <>
                {publicLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'text-primary'
                        : 'text-text/80 hover:text-primary'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/login"
                  className="text-sm font-medium text-text/80 hover:text-primary transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 bg-primary text-background rounded-lg font-medium hover:bg-primary/90 transition-colors"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                {profile && dashboardLinks[profile.role] && (
                  <Link
                    to={dashboardLinks[profile.role].path}
                    className={`text-sm font-medium transition-colors ${
                      location.pathname.startsWith(dashboardLinks[profile.role].path)
                        ? 'text-primary'
                        : 'text-text/80 hover:text-primary'
                    }`}
                  >
                    {dashboardLinks[profile.role].name}
                  </Link>
                )}
                <div className="flex items-center space-x-4">
                  <div className="text-sm">
                    <div className="text-text font-medium">{profile?.name}</div>
                    <div className="text-text/60 text-xs capitalize">{profile?.role}</div>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="p-2 text-text/80 hover:text-primary transition-colors"
                    title="Sign Out"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </>
            )}
          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-text hover:text-primary transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-surface border-t border-primary/20">
          <div className="px-4 py-4 space-y-3">
            {!user ? (
              <>
                {publicLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`block py-2 text-sm font-medium transition-colors ${
                      isActive(link.path)
                        ? 'text-primary'
                        : 'text-text/80 hover:text-primary'
                    }`}
                  >
                    {link.name}
                  </Link>
                ))}
                <Link
                  to="/login"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 text-sm font-medium text-text/80 hover:text-primary transition-colors"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  onClick={() => setIsOpen(false)}
                  className="block py-2 px-4 bg-primary text-background rounded-lg font-medium hover:bg-primary/90 transition-colors text-center"
                >
                  Sign Up
                </Link>
              </>
            ) : (
              <>
                {profile && dashboardLinks[profile.role] && (
                  <Link
                    to={dashboardLinks[profile.role].path}
                    onClick={() => setIsOpen(false)}
                    className="block py-2 text-sm font-medium text-text/80 hover:text-primary transition-colors"
                  >
                    {dashboardLinks[profile.role].name}
                  </Link>
                )}
                <div className="py-2 border-t border-primary/20">
                  <div className="text-sm mb-3">
                    <div className="text-text font-medium">{profile?.name}</div>
                    <div className="text-text/60 text-xs capitalize">{profile?.role}</div>
                  </div>
                  <button
                    onClick={() => {
                      handleSignOut();
                      setIsOpen(false);
                    }}
                    className="flex items-center space-x-2 text-sm font-medium text-text/80 hover:text-primary transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
