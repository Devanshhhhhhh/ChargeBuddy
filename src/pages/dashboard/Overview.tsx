import { useEffect, useState } from 'react';
import { Zap, Leaf, Wallet, Award, QrCode, X } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { supabase, Session, Station } from '../../lib/supabase';

export default function Overview() {
  const { profile } = useAuthStore();
  const [stats, setStats] = useState({
    totalEnergy: 0,
    co2Saved: 0,
    sessionsCount: 0,
  });
  const [recentSessions, setRecentSessions] = useState<(Session & { station: Station })[]>([]);
  const [showScanner, setShowScanner] = useState(false);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    if (profile) {
      fetchStats();
      fetchRecentSessions();
    }
  }, [profile]);

  const fetchStats = async () => {
    if (!profile) return;

    const { data, error } = await supabase
      .from('sessions')
      .select('energy_consumed')
      .eq('user_id', profile.id)
      .eq('status', 'Completed');

    if (error) {
      console.error('Error fetching stats:', error);
      return;
    }

    const totalEnergy = data.reduce((sum, session) => sum + Number(session.energy_consumed), 0);
    const co2Saved = totalEnergy * 0.4;

    setStats({
      totalEnergy,
      co2Saved,
      sessionsCount: data.length,
    });
  };

  const fetchRecentSessions = async () => {
    if (!profile) return;

    const { data, error } = await supabase
      .from('sessions')
      .select('*, station:stations(*)')
      .eq('user_id', profile.id)
      .order('created_at', { ascending: false })
      .limit(3);

    if (error) {
      console.error('Error fetching recent sessions:', error);
      return;
    }

    setRecentSessions(data as unknown as (Session & { station: Station })[]);
  };

  const handleScan = () => {
    setShowScanner(true);
    setScanning(true);

    setTimeout(() => {
      setScanning(false);
      alert('QR Code scanned successfully! Charging session started.');
      setShowScanner(false);
    }, 2000);
  };

  if (!profile) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Welcome back, {profile.name}!</h1>
        <p className="text-text/70">Here's your charging overview</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface rounded-xl p-6 border border-primary/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="text-2xl font-bold text-text mb-1">{stats.totalEnergy.toFixed(2)} kWh</div>
          <div className="text-sm text-text/70">Total Energy Charged</div>
        </div>

        <div className="bg-surface rounded-xl p-6 border border-primary/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Leaf className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="text-2xl font-bold text-text mb-1">{stats.co2Saved.toFixed(2)} kg</div>
          <div className="text-sm text-text/70">CO2 Saved</div>
        </div>

        <div className="bg-surface rounded-xl p-6 border border-primary/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Wallet className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="text-2xl font-bold text-text mb-1">${profile.wallet_balance.toFixed(2)}</div>
          <div className="text-sm text-text/70">Wallet Balance</div>
        </div>

        <div className="bg-surface rounded-xl p-6 border border-primary/20">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-primary" />
            </div>
          </div>
          <div className="text-2xl font-bold text-text mb-1">{profile.loyalty_points}</div>
          <div className="text-sm text-text/70">Loyalty Points</div>
        </div>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-primary/20">
        <h2 className="text-xl font-bold text-text mb-4">Quick Actions</h2>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleScan}
            className="flex items-center space-x-2 px-6 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            <QrCode className="w-5 h-5" />
            <span>Scan QR Code</span>
          </button>
          <a
            href="/dashboard/stations"
            className="flex items-center space-x-2 px-6 py-3 bg-background text-text rounded-lg font-semibold hover:bg-background/80 transition-colors border border-primary/30"
          >
            <Zap className="w-5 h-5" />
            <span>Find Station</span>
          </a>
        </div>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-primary/20">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-text">Recent Sessions</h2>
          <a href="/dashboard/history" className="text-primary hover:text-primary/80 text-sm font-medium">
            View All
          </a>
        </div>

        {recentSessions.length === 0 ? (
          <p className="text-text/70 text-center py-8">No charging sessions yet</p>
        ) : (
          <div className="space-y-4">
            {recentSessions.map((session) => (
              <div
                key={session.id}
                className="flex items-center justify-between p-4 bg-background rounded-lg border border-primary/10"
              >
                <div>
                  <div className="font-semibold text-text">{session.station.name}</div>
                  <div className="text-sm text-text/70">
                    {new Date(session.start_time).toLocaleDateString()} • {session.energy_consumed.toFixed(2)} kWh
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-text">${session.cost.toFixed(2)}</div>
                  <div className="text-sm text-primary">+{session.points_earned} pts</div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-surface rounded-xl p-6 border border-primary/20">
        <h2 className="text-xl font-bold text-text mb-4">Your Badge Progress</h2>
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
            <Award className="w-8 h-8 text-primary" />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-text">{profile.badge_level}</span>
              <span className="text-sm text-text/70">{profile.loyalty_points} points</span>
            </div>
            <div className="w-full bg-background rounded-full h-2">
              <div
                className="bg-primary rounded-full h-2 transition-all"
                style={{
                  width: `${Math.min((profile.loyalty_points % 1000) / 10, 100)}%`,
                }}
              ></div>
            </div>
            <p className="text-xs text-text/70 mt-1">
              {1000 - (profile.loyalty_points % 1000)} points to next level
            </p>
          </div>
        </div>
      </div>

      {showScanner && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl p-8 max-w-md w-full border border-primary/20 relative">
            <button
              onClick={() => setShowScanner(false)}
              className="absolute top-4 right-4 text-text/70 hover:text-text"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center">
              <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <QrCode className="w-12 h-12 text-primary" />
              </div>

              {scanning ? (
                <>
                  <h3 className="text-2xl font-bold text-text mb-2">Scanning...</h3>
                  <p className="text-text/70 mb-6">
                    Point your camera at the station's QR code
                  </p>
                  <div className="w-full bg-background rounded-lg p-8 mb-6">
                    <div className="border-4 border-primary rounded-lg w-48 h-48 mx-auto animate-pulse"></div>
                  </div>
                </>
              ) : (
                <>
                  <h3 className="text-2xl font-bold text-primary mb-2">Success!</h3>
                  <p className="text-text/70">Charging session started</p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
