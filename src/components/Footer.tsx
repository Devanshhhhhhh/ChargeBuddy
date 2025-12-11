import { Link } from 'react-router-dom';
import { Zap, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-primary/20 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Zap className="w-6 h-6 text-primary" />
              <span className="text-xl font-bold text-text">ChargeBuddy</span>
            </div>
            <p className="text-text/70 text-sm">
              Find. Charge. Earn. Your trusted partner in sustainable EV charging.
            </p>
          </div>

          <div>
            <h3 className="text-text font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/about" className="text-text/70 hover:text-primary text-sm transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/how-it-works" className="text-text/70 hover:text-primary text-sm transition-colors">
                  How it Works
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="text-text/70 hover:text-primary text-sm transition-colors">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/partner-program" className="text-text/70 hover:text-primary text-sm transition-colors">
                  Partner Program
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-text font-semibold mb-4">Support</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/faq" className="text-text/70 hover:text-primary text-sm transition-colors">
                  FAQ
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-text/70 hover:text-primary text-sm transition-colors">
                  Contact Us
                </Link>
              </li>
              <li>
                <a href="#" className="text-text/70 hover:text-primary text-sm transition-colors">
                  Help Center
                </a>
              </li>
              <li>
                <a href="#" className="text-text/70 hover:text-primary text-sm transition-colors">
                  Privacy Policy
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-text font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-2 text-text/70 text-sm">
                <Mail className="w-4 h-4" />
                <span>support@chargebuddy.com</span>
              </li>
              <li className="flex items-center space-x-2 text-text/70 text-sm">
                <Phone className="w-4 h-4" />
                <span>1-800-CHARGE-1</span>
              </li>
              <li className="flex items-center space-x-2 text-text/70 text-sm">
                <MapPin className="w-4 h-4" />
                <span>123 Green Street, CA 94102</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary/20 mt-8 pt-8 text-center">
          <p className="text-text/60 text-sm">
            &copy; {new Date().getFullYear()} ChargeBuddy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
