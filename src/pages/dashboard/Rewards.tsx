import { Award, Gift, Trophy, Star } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export default function Rewards() {
  const { profile } = useAuthStore();

  if (!profile) return null;

  const badges = [
    {
      name: 'Bronze',
      points: 0,
      icon: Award,
      color: 'text-orange-600',
      bgColor: 'bg-orange-600/20',
      description: 'Welcome to ChargeBuddy!',
    },
    {
      name: 'Silver',
      points: 1000,
      icon: Award,
      color: 'text-gray-400',
      bgColor: 'bg-gray-400/20',
      description: 'Regular charger - 1,000 points',
    },
    {
      name: 'Gold',
      points: 5000,
      icon: Trophy,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/20',
      description: 'Frequent charger - 5,000 points',
    },
    {
      name: 'Eco-Warrior',
      points: 20000,
      icon: Star,
      color: 'text-primary',
      bgColor: 'bg-primary/20',
      description: 'Elite member - 20,000+ points',
    },
  ];

  const rewards = [
    {
      name: '10% Off Next Charge',
      points: 100,
      description: 'Get 10% discount on your next charging session',
      available: profile.loyalty_points >= 100,
    },
    {
      name: '$5 Charging Credit',
      points: 500,
      description: 'Receive $5 credit added to your wallet',
      available: profile.loyalty_points >= 500,
    },
    {
      name: 'Free Fast Charge Session',
      points: 1000,
      description: 'One free fast charging session at any station',
      available: profile.loyalty_points >= 1000,
    },
    {
      name: '20% Off Next Charge',
      points: 1500,
      description: 'Get 20% discount on your next charging session',
      available: profile.loyalty_points >= 1500,
    },
    {
      name: '$20 Charging Credit',
      points: 2500,
      description: 'Receive $20 credit added to your wallet',
      available: profile.loyalty_points >= 2500,
    },
    {
      name: 'Premium Membership (1 Month)',
      points: 5000,
      description: 'Enjoy 1 month of Premium membership benefits',
      available: profile.loyalty_points >= 5000,
    },
  ];

  const handleRedeem = (reward: typeof rewards[0]) => {
    if (reward.available) {
      alert(`Redeeming: ${reward.name}`);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Rewards & Loyalty</h1>
        <p className="text-text/70">Earn points and unlock exclusive benefits</p>
      </div>

      <div className="bg-surface rounded-xl p-8 border border-primary/20">
        <div className="flex items-center justify-between mb-6">
          <div>
            <div className="text-text/70 text-sm mb-2">Your Points</div>
            <div className="text-4xl font-bold text-text">{profile.loyalty_points}</div>
          </div>
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
            <Gift className="w-8 h-8 text-primary" />
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-text">Current Badge: {profile.badge_level}</span>
              <span className="text-sm text-text/70">{profile.loyalty_points} pts</span>
            </div>
            <div className="w-full bg-background rounded-full h-3">
              <div
                className="bg-primary rounded-full h-3 transition-all"
                style={{
                  width: `${Math.min((profile.loyalty_points % 1000) / 10, 100)}%`,
                }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-text mb-4">Badge Levels</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((badge) => {
            const Icon = badge.icon;
            const isUnlocked = profile.loyalty_points >= badge.points;
            const isCurrent = profile.badge_level === badge.name;

            return (
              <div
                key={badge.name}
                className={`bg-surface rounded-xl p-6 border ${
                  isCurrent
                    ? 'border-primary ring-2 ring-primary'
                    : isUnlocked
                    ? 'border-primary/20'
                    : 'border-primary/10 opacity-60'
                }`}
              >
                <div className={`w-12 h-12 ${badge.bgColor} rounded-full flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${badge.color}`} />
                </div>
                <h3 className="text-lg font-semibold text-text mb-1">{badge.name}</h3>
                <p className="text-sm text-text/70 mb-2">{badge.description}</p>
                <div className="text-xs text-text/50">{badge.points} points required</div>
                {isCurrent && (
                  <div className="mt-2 px-2 py-1 bg-primary/20 text-primary text-xs font-semibold rounded">
                    Current Badge
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="text-2xl font-bold text-text mb-4">Redeem Rewards</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {rewards.map((reward, index) => (
            <div
              key={index}
              className={`bg-surface rounded-xl p-6 border ${
                reward.available ? 'border-primary/20' : 'border-primary/10 opacity-60'
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-text mb-2">{reward.name}</h3>
                  <p className="text-sm text-text/70 mb-3">{reward.description}</p>
                  <div className="flex items-center space-x-2">
                    <Gift className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-text">{reward.points} points</span>
                  </div>
                </div>
              </div>
              <button
                onClick={() => handleRedeem(reward)}
                disabled={!reward.available}
                className={`w-full py-2 rounded-lg font-semibold transition-colors ${
                  reward.available
                    ? 'bg-primary text-background hover:bg-primary/90'
                    : 'bg-background text-text/50 cursor-not-allowed'
                }`}
              >
                {reward.available ? 'Redeem' : 'Not Enough Points'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-primary/20">
        <h3 className="text-lg font-semibold text-text mb-3">How to Earn Points</h3>
        <ul className="space-y-2 text-text/70">
          <li className="flex items-start space-x-3">
            <span className="text-primary font-bold">•</span>
            <span>Earn 10 points for every $1 spent on charging</span>
          </li>
          <li className="flex items-start space-x-3">
            <span className="text-primary font-bold">•</span>
            <span>Get bonus points during promotional periods</span>
          </li>
          <li className="flex items-start space-x-3">
            <span className="text-primary font-bold">•</span>
            <span>Premium members earn 2x points on all charges</span>
          </li>
          <li className="flex items-start space-x-3">
            <span className="text-primary font-bold">•</span>
            <span>Refer friends and earn 500 points per successful referral</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
