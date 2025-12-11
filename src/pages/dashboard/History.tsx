import { useEffect, useState } from 'react';
import { Calendar, MapPin, Zap, DollarSign } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { supabase, Session, Station } from '../../lib/supabase';

export default function History() {
  const { profile } = useAuthStore();
  const [sessions, setSessions] = useState<(Session & { station: Station })[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile) {
      fetchSessions();
    }
  }, [profile]);

  const fetchSessions = async () => {
    if (!profile) return;

    try {
      const { data, error } = await supabase
        .from('sessions')
        .select('*, station:stations(*)')
        .eq('user_id', profile.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setSessions(data as unknown as (Session & { station: Station })[]);
    } catch (error) {
      console.error('Error fetching sessions:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completed':
        return 'text-primary bg-primary/20';
      case 'Active':
        return 'text-secondary bg-secondary/20';
      case 'Cancelled':
        return 'text-red-500 bg-red-500/20';
      default:
        return 'text-text/70 bg-text/10';
    }
  };

  const formatDuration = (start: string, end?: string) => {
    if (!end) return 'In progress';
    const duration = new Date(end).getTime() - new Date(start).getTime();
    const hours = Math.floor(duration / (1000 * 60 * 60));
    const minutes = Math.floor((duration % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}h ${minutes}m`;
  };

  if (!profile) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Charging History</h1>
        <p className="text-text/70">View all your past charging sessions</p>
      </div>

      {loading ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text/70">Loading history...</p>
        </div>
      ) : sessions.length === 0 ? (
        <div className="text-center py-12 bg-surface rounded-xl border border-primary/20">
          <Zap className="w-16 h-16 text-text/30 mx-auto mb-4" />
          <p className="text-text/70">No charging sessions yet</p>
          <a
            href="/dashboard/stations"
            className="inline-block mt-4 px-6 py-2 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
          >
            Find a Station
          </a>
        </div>
      ) : (
        <div className="space-y-4">
          {sessions.map((session) => (
            <div
              key={session.id}
              className="bg-surface rounded-xl p-6 border border-primary/20"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-text mb-1">{session.station.name}</h3>
                  <div className="flex items-center space-x-2 text-text/70 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{session.station.address}</span>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getStatusColor(session.status)}`}>
                  {session.status}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div>
                  <div className="flex items-center space-x-2 text-text/70 text-sm mb-1">
                    <Calendar className="w-4 h-4" />
                    <span>Date</span>
                  </div>
                  <div className="font-semibold text-text">
                    {new Date(session.start_time).toLocaleDateString()}
                  </div>
                  <div className="text-sm text-text/70">
                    {new Date(session.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-text/70 text-sm mb-1">
                    <Zap className="w-4 h-4" />
                    <span>Energy</span>
                  </div>
                  <div className="font-semibold text-text">{session.energy_consumed.toFixed(2)} kWh</div>
                  <div className="text-sm text-text/70">{formatDuration(session.start_time, session.end_time)}</div>
                </div>

                <div>
                  <div className="flex items-center space-x-2 text-text/70 text-sm mb-1">
                    <DollarSign className="w-4 h-4" />
                    <span>Cost</span>
                  </div>
                  <div className="font-semibold text-text">${session.cost.toFixed(2)}</div>
                  <div className="text-sm text-text/70">${session.station.price_per_kwh}/kWh</div>
                </div>

                <div>
                  <div className="text-text/70 text-sm mb-1">Points Earned</div>
                  <div className="font-semibold text-primary text-lg">+{session.points_earned}</div>
                  <div className="text-sm text-text/70">Loyalty Points</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
