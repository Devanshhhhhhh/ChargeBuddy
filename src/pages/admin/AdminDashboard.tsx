import { useEffect, useState } from 'react';
import { Users, MapPin, Activity, DollarSign } from 'lucide-react';
import { supabase, Profile, Station, Transaction } from '../../lib/supabase';

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalStations: 0,
    totalTransactions: 0,
    totalRevenue: 0,
  });
  const [users, setUsers] = useState<Profile[]>([]);
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'users' | 'stations' | 'transactions'>('users');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, stationsRes, transactionsRes] = await Promise.all([
        supabase.from('profiles').select('*').order('created_at', { ascending: false }),
        supabase.from('stations').select('*').order('created_at', { ascending: false }),
        supabase.from('transactions').select('*'),
      ]);

      if (usersRes.data) setUsers(usersRes.data);
      if (stationsRes.data) setStations(stationsRes.data);

      const totalRevenue =
        transactionsRes.data
          ?.filter((t: Transaction) => t.type === 'debit')
          .reduce((sum, t) => sum + Number(t.amount), 0) || 0;

      setStats({
        totalUsers: usersRes.data?.length || 0,
        totalStations: stationsRes.data?.length || 0,
        totalTransactions: transactionsRes.data?.length || 0,
        totalRevenue,
      });
    } catch (error) {
      console.error('Error fetching admin data:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Admin Dashboard</h1>
          <p className="text-text/70">System overview and management</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-text">{stats.totalUsers}</div>
            <div className="text-sm text-text/70">Total Users</div>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-text">{stats.totalStations}</div>
            <div className="text-sm text-text/70">Total Stations</div>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-text">{stats.totalTransactions}</div>
            <div className="text-sm text-text/70">Transactions</div>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-text">${stats.totalRevenue.toFixed(2)}</div>
            <div className="text-sm text-text/70">Total Revenue</div>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 border border-primary/20">
          <div className="flex space-x-4 border-b border-primary/20 mb-6">
            <button
              onClick={() => setActiveTab('users')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'users'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-text/70 hover:text-text'
              }`}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab('stations')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'stations'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-text/70 hover:text-text'
              }`}
            >
              Stations
            </button>
            <button
              onClick={() => setActiveTab('transactions')}
              className={`px-4 py-2 font-medium transition-colors ${
                activeTab === 'transactions'
                  ? 'text-primary border-b-2 border-primary'
                  : 'text-text/70 hover:text-text'
              }`}
            >
              Transactions
            </button>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-text/70">Loading data...</p>
            </div>
          ) : (
            <>
              {activeTab === 'users' && (
                <div className="space-y-3">
                  {users.map((user) => (
                    <div
                      key={user.id}
                      className="flex items-center justify-between p-4 bg-background rounded-lg border border-primary/10"
                    >
                      <div>
                        <div className="font-semibold text-text">{user.name}</div>
                        <div className="text-sm text-text/70 capitalize">
                          {user.role} • {user.loyalty_points} points • ${user.wallet_balance.toFixed(2)} balance
                        </div>
                      </div>
                      <div className="text-sm text-text/70">
                        {new Date(user.created_at).toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'stations' && (
                <div className="space-y-3">
                  {stations.map((station) => (
                    <div
                      key={station.id}
                      className="flex items-center justify-between p-4 bg-background rounded-lg border border-primary/10"
                    >
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <span className="font-semibold text-text">{station.name}</span>
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              station.type === 'Fast'
                                ? 'bg-primary/20 text-primary'
                                : 'bg-secondary/20 text-secondary'
                            }`}
                          >
                            {station.type}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded text-xs font-semibold ${
                              station.status === 'Available'
                                ? 'bg-primary/20 text-primary'
                                : 'bg-text/10 text-text/70'
                            }`}
                          >
                            {station.status}
                          </span>
                        </div>
                        <div className="text-sm text-text/70">{station.address}</div>
                      </div>
                      <div className="text-sm text-text/70">${station.price_per_kwh}/kWh</div>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'transactions' && (
                <div className="text-center py-12">
                  <Activity className="w-16 h-16 text-text/30 mx-auto mb-4" />
                  <p className="text-text/70">Transaction logs coming soon</p>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
