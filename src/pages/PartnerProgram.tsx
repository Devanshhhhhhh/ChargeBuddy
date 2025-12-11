import { TrendingUp, Users, BarChart, HeadphonesIcon } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function PartnerProgram() {
  const benefits = [
    {
      icon: TrendingUp,
      title: 'Increase Revenue',
      description: 'Tap into our growing network of EV drivers and maximize your station utilization.',
    },
    {
      icon: Users,
      title: 'Access Our Community',
      description: 'Connect with thousands of active EV drivers looking for reliable charging options.',
    },
    {
      icon: BarChart,
      title: 'Analytics Dashboard',
      description: 'Track performance, monitor usage, and optimize pricing with real-time insights.',
    },
    {
      icon: HeadphonesIcon,
      title: 'Dedicated Support',
      description: 'Get priority technical support and assistance from our partner success team.',
    },
  ];

  return (
    <div className="bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-text mb-6">Partner With ChargeBuddy</h1>
          <p className="text-xl text-text/70">
            Join our network and turn your charging stations into profitable assets.
          </p>
        </div>

        <div className="bg-surface rounded-xl p-8 mb-12 border border-primary/20">
          <h2 className="text-3xl font-bold text-text mb-6">Why Partner With Us?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <div key={index} className="flex space-x-4">
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-text mb-2">{benefit.title}</h3>
                    <p className="text-text/70">{benefit.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-surface rounded-xl p-8 mb-12 border border-primary/20">
          <h2 className="text-3xl font-bold text-text mb-6">How It Works</h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-background font-bold">1</span>
              </div>
              <div>
                <h4 className="font-semibold text-text mb-1 text-lg">Apply to Join</h4>
                <p className="text-text/70">
                  Submit your application with details about your charging stations and location.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-background font-bold">2</span>
              </div>
              <div>
                <h4 className="font-semibold text-text mb-1 text-lg">Get Verified</h4>
                <p className="text-text/70">
                  Our team will review your application and verify your station details.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-background font-bold">3</span>
              </div>
              <div>
                <h4 className="font-semibold text-text mb-1 text-lg">Go Live</h4>
                <p className="text-text/70">
                  Once approved, your stations will be listed on our platform and visible to all users.
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-background font-bold">4</span>
              </div>
              <div>
                <h4 className="font-semibold text-text mb-1 text-lg">Start Earning</h4>
                <p className="text-text/70">
                  Monitor your performance and earnings through your partner dashboard.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-8 mb-12 border border-primary/20">
          <h2 className="text-3xl font-bold text-text mb-6">Partner Requirements</h2>
          <ul className="space-y-3 text-text/80">
            <li className="flex items-start space-x-3">
              <span className="text-primary font-bold">•</span>
              <span>Own or operate at least one EV charging station</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-primary font-bold">•</span>
              <span>Provide accurate station location and pricing information</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-primary font-bold">•</span>
              <span>Maintain station uptime and report any maintenance issues</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-primary font-bold">•</span>
              <span>Comply with local regulations and safety standards</span>
            </li>
            <li className="flex items-start space-x-3">
              <span className="text-primary font-bold">•</span>
              <span>Provide quality customer service to ChargeBuddy users</span>
            </li>
          </ul>
        </div>

        <div className="text-center bg-surface rounded-xl p-8 border border-primary/20">
          <h2 className="text-2xl font-bold text-text mb-4">Ready to Become a Partner?</h2>
          <p className="text-text/70 mb-6">
            Join our growing network of charging station partners today.
          </p>
          <Link
            to="/signup"
            className="inline-block px-8 py-4 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Apply Now
          </Link>
        </div>
      </div>
    </div>
  );
}
