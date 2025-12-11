import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Pricing() {
  const plans = [
    {
      name: 'Free',
      price: '$0',
      description: 'Perfect for occasional EV drivers',
      features: [
        'Access to all charging stations',
        'Basic charging history',
        'Standard loyalty points (1x)',
        'Mobile app access',
        'Email support',
      ],
    },
    {
      name: 'Premium',
      price: '$9.99',
      period: '/month',
      description: 'Best for regular EV users',
      features: [
        'Everything in Free',
        'Double loyalty points (2x)',
        'Priority customer support',
        'Advanced charging analytics',
        'Exclusive partner discounts',
        'No service fees',
      ],
      popular: true,
    },
    {
      name: 'Partner',
      price: 'Custom',
      description: 'For charging station owners',
      features: [
        'List your charging stations',
        'Revenue management dashboard',
        'Station performance analytics',
        'Customer insights',
        'Priority technical support',
        'Marketing assistance',
      ],
    },
  ];

  return (
    <div className="bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-text mb-6">Simple, Transparent Pricing</h1>
          <p className="text-xl text-text/70">
            Choose the plan that works best for you. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-surface rounded-xl p-8 border ${
                plan.popular
                  ? 'border-primary ring-2 ring-primary'
                  : 'border-primary/20'
              } relative`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-background text-sm font-semibold rounded-full">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-bold text-text mb-2">{plan.name}</h3>
              <div className="mb-4">
                <span className="text-4xl font-bold text-text">{plan.price}</span>
                {plan.period && <span className="text-text/70">{plan.period}</span>}
              </div>
              <p className="text-text/70 mb-6">{plan.description}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start space-x-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-text/80">{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={plan.name === 'Partner' ? '/partner-program' : '/signup'}
                className={`block w-full py-3 rounded-lg font-semibold text-center transition-colors ${
                  plan.popular
                    ? 'bg-primary text-background hover:bg-primary/90'
                    : 'bg-background text-text hover:bg-background/80 border border-primary/30'
                }`}
              >
                {plan.name === 'Partner' ? 'Learn More' : 'Get Started'}
              </Link>
            </div>
          ))}
        </div>

        <div className="bg-surface rounded-xl p-8 border border-primary/20">
          <h2 className="text-3xl font-bold text-text mb-6 text-center">Pay-As-You-Go Charging</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl font-bold text-primary mb-2">$0.20 - $0.40</div>
              <div className="text-text/70">per kWh</div>
              <p className="text-text/80 mt-4">
                Charging rates vary by station and location. Check real-time pricing in the app.
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl font-bold text-primary mb-2">0%</div>
              <div className="text-text/70">Transaction Fees (Premium)</div>
              <p className="text-text/80 mt-4">
                Premium members enjoy zero transaction fees on all charging sessions.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
