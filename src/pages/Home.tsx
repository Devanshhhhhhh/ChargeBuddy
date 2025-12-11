import { Link } from 'react-router-dom';
import { Zap, MapPin, Award, TrendingUp, Shield, Leaf } from 'lucide-react';

export default function Home() {
  return (
    <div className="bg-background">
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-bold text-text mb-6">
              Find. Charge. Earn.
            </h1>
            <p className="text-xl md:text-2xl text-text/80 mb-8 max-w-3xl mx-auto">
              Discover charging stations, power up your EV, and earn rewards for every charge with ChargeBuddy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/signup"
                className="px-8 py-4 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors text-lg"
              >
                Get Started Free
              </Link>
              <Link
                to="/locations"
                className="px-8 py-4 bg-surface text-text rounded-lg font-semibold hover:bg-surface/80 transition-colors text-lg border border-primary/30"
              >
                Find Stations
              </Link>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-surface p-6 rounded-xl border border-primary/20">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <MapPin className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Find Stations</h3>
              <p className="text-text/70">
                Locate nearby charging stations with real-time availability and pricing.
              </p>
            </div>

            <div className="bg-surface p-6 rounded-xl border border-primary/20">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Fast Charging</h3>
              <p className="text-text/70">
                Access fast and slow charging options to fit your schedule and budget.
              </p>
            </div>

            <div className="bg-surface p-6 rounded-xl border border-primary/20">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Earn Rewards</h3>
              <p className="text-text/70">
                Collect loyalty points with every charge and redeem for exclusive benefits.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-text mb-4">Why Choose ChargeBuddy?</h2>
            <p className="text-xl text-text/70">
              More than just a charging network - it's your EV lifestyle companion.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Track Your Impact</h3>
              <p className="text-text/70">
                Monitor your charging history, energy consumption, and CO2 savings in real-time.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Secure Payments</h3>
              <p className="text-text/70">
                Safe and convenient wallet system for hassle-free charging transactions.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-text mb-2">Go Green</h3>
              <p className="text-text/70">
                Join a community committed to sustainable transportation and clean energy.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-text mb-6">Ready to Start Your Journey?</h2>
          <p className="text-xl text-text/70 mb-8">
            Join thousands of EV drivers who trust ChargeBuddy for their charging needs.
          </p>
          <Link
            to="/signup"
            className="inline-block px-8 py-4 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors text-lg"
          >
            Sign Up Now
          </Link>
        </div>
      </section>
    </div>
  );
}
