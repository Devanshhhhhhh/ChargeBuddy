import { ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: 'How do I start using ChargeBuddy?',
      answer: 'Simply sign up for a free account, add your vehicle details, and start finding charging stations near you. You can top up your wallet to enable seamless payments.',
    },
    {
      question: 'How does the loyalty program work?',
      answer: 'You earn loyalty points with every charging session. The more you charge, the more points you accumulate. Points can be redeemed for discounts on future charging sessions and exclusive perks.',
    },
    {
      question: 'What payment methods are accepted?',
      answer: 'We accept all major credit cards, debit cards, and digital wallets. You can add funds to your ChargeBuddy wallet for quick and easy payments.',
    },
    {
      question: 'How do I find a charging station?',
      answer: 'Use our interactive map or station finder to locate nearby charging stations. You can filter by charger type, price, availability, and amenities.',
    },
    {
      question: 'What is the difference between Fast and Slow chargers?',
      answer: 'Fast chargers (DC Fast Charging) can charge your EV to 80% in 20-40 minutes, while Slow chargers (Level 2) take 4-8 hours for a full charge. Fast chargers typically cost more per kWh.',
    },
    {
      question: 'Can I become a charging station partner?',
      answer: 'Yes! If you own or operate charging stations, you can apply to join our partner program. Visit our Partner Program page to learn more and apply.',
    },
    {
      question: 'How do I scan a QR code to start charging?',
      answer: 'Open the ChargeBuddy app, tap the "Scan QR" button on your dashboard, and point your camera at the QR code displayed at the charging station. Your session will start automatically.',
    },
    {
      question: 'What if a charging station is not working?',
      answer: 'You can report issues directly through the app. Our team will be notified immediately, and we will work with the station owner to resolve the problem quickly.',
    },
    {
      question: 'Can I track my charging history?',
      answer: 'Yes! Your dashboard provides a complete history of all your charging sessions, including date, location, energy consumed, cost, and points earned.',
    },
    {
      question: 'Is my payment information secure?',
      answer: 'Absolutely. We use industry-standard encryption and security measures to protect your payment information. We never store your full credit card details.',
    },
    {
      question: 'What are the badge levels?',
      answer: 'We have four badge levels: Bronze (0-999 points), Silver (1,000-4,999 points), Gold (5,000-19,999 points), and Eco-Warrior (20,000+ points). Higher levels unlock better rewards.',
    },
    {
      question: 'Can I use ChargeBuddy for any EV brand?',
      answer: 'Yes! ChargeBuddy works with all electric vehicle brands. Our network includes stations with various connector types to support all EVs.',
    },
  ];

  return (
    <div className="bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-text mb-6">Frequently Asked Questions</h1>
          <p className="text-xl text-text/70">
            Find answers to common questions about ChargeBuddy.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-surface rounded-xl border border-primary/20 overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-primary/5 transition-colors"
              >
                <span className="text-lg font-semibold text-text pr-4">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 text-primary flex-shrink-0 transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 pb-4">
                  <p className="text-text/70 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-surface rounded-xl p-8 border border-primary/20 text-center">
          <h2 className="text-2xl font-bold text-text mb-4">Still have questions?</h2>
          <p className="text-text/70 mb-6">
            Our support team is here to help you with any inquiries.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
