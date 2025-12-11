import { MapPin, Zap, Award, QrCode } from 'lucide-react';

export default function HowItWorks() {
  const steps = [
    {
      icon: MapPin,
      title: 'Locate',
      description: 'Use our app to find nearby charging stations with real-time availability, pricing, and amenities.',
    },
    {
      icon: QrCode,
      title: 'Check In',
      description: 'Scan the QR code at the station to start your charging session instantly.',
    },
    {
      icon: Zap,
      title: 'Charge',
      description: 'Plug in and charge your vehicle while we track your energy consumption and costs.',
    },
    {
      icon: Award,
      title: 'Earn Rewards',
      description: 'Collect loyalty points with every charge and redeem them for discounts and perks.',
    },
  ];

  return (
    <div className="bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-text mb-6">How ChargeBuddy Works</h1>
          <p className="text-xl text-text/70">
            Charging your EV has never been easier. Follow these simple steps to get started.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="relative">
                <div className="bg-surface rounded-xl p-6 border border-primary/20 h-full">
                  <div className="absolute -top-4 -left-4 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-background font-bold">
                    {index + 1}
                  </div>
                  <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-text mb-2">{step.title}</h3>
                  <p className="text-text/70">{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-surface rounded-xl p-8 border border-primary/20 mb-12">
          <h2 className="text-3xl font-bold text-text mb-6">Getting Started</h2>
          <div className="space-y-4 text-text/80">
            <div className="flex items-start space-x-4">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-background text-sm font-bold">1</span>
              </div>
              <div>
                <h4 className="font-semibold text-text mb-1">Create Your Account</h4>
                <p>Sign up for free and add your vehicle details to get personalized recommendations.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-background text-sm font-bold">2</span>
              </div>
              <div>
                <h4 className="font-semibold text-text mb-1">Top Up Your Wallet</h4>
                <p>Add funds to your ChargeBuddy wallet for seamless, cashless charging sessions.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-background text-sm font-bold">3</span>
              </div>
              <div>
                <h4 className="font-semibold text-text mb-1">Find a Station</h4>
                <p>Browse our map to locate the nearest charging station that fits your needs.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <span className="text-background text-sm font-bold">4</span>
              </div>
              <div>
                <h4 className="font-semibold text-text mb-1">Start Charging</h4>
                <p>Scan the QR code at the station and enjoy your charging session!</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-center bg-surface rounded-xl p-8 border border-primary/20">
          <h2 className="text-2xl font-bold text-text mb-4">Questions?</h2>
          <p className="text-text/70 mb-6">
            Check out our FAQ section or contact our support team for assistance.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/faq"
              className="px-6 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              View FAQ
            </a>
            <a
              href="/contact"
              className="px-6 py-3 bg-background text-text rounded-lg font-semibold hover:bg-background/80 transition-colors border border-primary/30"
            >
              Contact Support
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
