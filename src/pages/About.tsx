import { Leaf, Users, Target, Heart } from 'lucide-react';

export default function About() {
  return (
    <div className="bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-text mb-6">About ChargeBuddy</h1>
          <p className="text-xl text-text/70">
            Empowering sustainable mobility, one charge at a time.
          </p>
        </div>

        <div className="bg-surface rounded-xl p-8 mb-12 border border-primary/20">
          <h2 className="text-3xl font-bold text-text mb-4">Our Mission</h2>
          <p className="text-text/80 text-lg leading-relaxed">
            At ChargeBuddy, we believe in a cleaner, greener future powered by electric vehicles.
            Our mission is to make EV charging accessible, affordable, and rewarding for everyone.
            We're building the most comprehensive charging network while helping drivers save money
            and reduce their carbon footprint.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold text-text mb-3">Sustainability</h3>
            <p className="text-text/70">
              We're committed to supporting the transition to clean energy and reducing global carbon emissions.
            </p>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold text-text mb-3">Community</h3>
            <p className="text-text/70">
              Building a thriving community of EV drivers and charging station partners working together.
            </p>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold text-text mb-3">Innovation</h3>
            <p className="text-text/70">
              Leveraging cutting-edge technology to provide the best charging experience possible.
            </p>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-4">
              <Heart className="w-6 h-6 text-primary" />
            </div>
            <h3 className="text-2xl font-semibold text-text mb-3">Customer First</h3>
            <p className="text-text/70">
              Your satisfaction is our priority. We're here to support your EV journey every step of the way.
            </p>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-8 border border-primary/20">
          <h2 className="text-3xl font-bold text-text mb-6">Our Story</h2>
          <div className="space-y-4 text-text/80">
            <p>
              Founded in 2024, ChargeBuddy was born from a simple observation: EV drivers needed
              a better way to find reliable charging stations and manage their charging costs.
            </p>
            <p>
              What started as a small team of EV enthusiasts has grown into a nationwide network
              of charging stations and a community of thousands of satisfied drivers. We've helped
              our users save millions of dollars and avoid tons of CO2 emissions.
            </p>
            <p>
              Today, we continue to innovate and expand our services, always keeping our core
              values of sustainability, accessibility, and customer satisfaction at the heart
              of everything we do.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
