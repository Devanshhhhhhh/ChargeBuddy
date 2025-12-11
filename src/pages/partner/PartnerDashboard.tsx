import { useEffect, useState } from 'react';
import { Plus, MapPin, DollarSign, Users, BarChart, Edit, Trash2 } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';
import { supabase, Station } from '../../lib/supabase';

export default function PartnerDashboard() {
  const { profile } = useAuthStore();
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddStation, setShowAddStation] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    latitude: '',
    longitude: '',
    address: '',
    type: 'Fast' as 'Fast' | 'Slow',
    price_per_kwh: '',
    amenities: '',
  });

  useEffect(() => {
    if (profile) {
      fetchStations();
    }
  }, [profile]);

  const fetchStations = async () => {
    if (!profile) return;

    try {
      const { data, error } = await supabase
        .from('stations')
        .select('*')
        .eq('owner_id', profile.id)
        .order('name');

      if (error) throw error;
      setStations(data || []);
    } catch (error) {
      console.error('Error fetching stations:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddStation = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!profile) return;

    try {
      const amenitiesArray = formData.amenities
        .split(',')
        .map((a) => a.trim())
        .filter((a) => a.length > 0);

      const { error } = await supabase.from('stations').insert([
        {
          name: formData.name,
          latitude: parseFloat(formData.latitude),
          longitude: parseFloat(formData.longitude),
          address: formData.address,
          type: formData.type,
          price_per_kwh: parseFloat(formData.price_per_kwh),
          owner_id: profile.id,
          amenities: amenitiesArray.length > 0 ? amenitiesArray : null,
        },
      ]);

      if (error) throw error;

      await fetchStations();
      setShowAddStation(false);
      setFormData({
        name: '',
        latitude: '',
        longitude: '',
        address: '',
        type: 'Fast',
        price_per_kwh: '',
        amenities: '',
      });
    } catch (error) {
      console.error('Error adding station:', error);
      alert('Failed to add station');
    }
  };

  const handleDeleteStation = async (id: string) => {
    if (!confirm('Are you sure you want to delete this station?')) return;

    try {
      const { error } = await supabase.from('stations').delete().eq('id', id);

      if (error) throw error;
      await fetchStations();
    } catch (error) {
      console.error('Error deleting station:', error);
      alert('Failed to delete station');
    }
  };

  if (!profile) return null;

  return (
    <div className="min-h-screen bg-background py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-text mb-2">Partner Dashboard</h1>
          <p className="text-text/70">Manage your charging stations</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <MapPin className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-text">{stations.length}</div>
            <div className="text-sm text-text/70">Total Stations</div>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-text">0</div>
            <div className="text-sm text-text/70">Total Sessions</div>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-text">$0.00</div>
            <div className="text-sm text-text/70">Revenue</div>
          </div>

          <div className="bg-surface rounded-xl p-6 border border-primary/20">
            <div className="flex items-center justify-between mb-2">
              <BarChart className="w-8 h-8 text-primary" />
            </div>
            <div className="text-2xl font-bold text-text">0%</div>
            <div className="text-sm text-text/70">Utilization</div>
          </div>
        </div>

        <div className="bg-surface rounded-xl p-6 border border-primary/20">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-text">My Stations</h2>
            <button
              onClick={() => setShowAddStation(true)}
              className="flex items-center space-x-2 px-4 py-2 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-5 h-5" />
              <span>Add Station</span>
            </button>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-text/70">Loading stations...</p>
            </div>
          ) : stations.length === 0 ? (
            <div className="text-center py-12">
              <MapPin className="w-16 h-16 text-text/30 mx-auto mb-4" />
              <p className="text-text/70">No stations yet. Add your first station to get started.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {stations.map((station) => (
                <div
                  key={station.id}
                  className="flex items-center justify-between p-4 bg-background rounded-lg border border-primary/10"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-text">{station.name}</h3>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          station.type === 'Fast'
                            ? 'bg-primary/20 text-primary'
                            : 'bg-secondary/20 text-secondary'
                        }`}
                      >
                        {station.type}
                      </span>
                      <span
                        className={`px-2 py-1 rounded text-xs font-semibold ${
                          station.status === 'Available'
                            ? 'bg-primary/20 text-primary'
                            : 'bg-text/10 text-text/70'
                        }`}
                      >
                        {station.status}
                      </span>
                    </div>
                    <div className="text-sm text-text/70">{station.address}</div>
                    <div className="text-sm text-text/70">${station.price_per_kwh}/kWh</div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <button className="p-2 text-text/70 hover:text-primary transition-colors">
                      <Edit className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleDeleteStation(station.id)}
                      className="p-2 text-text/70 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {showAddStation && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-surface rounded-xl p-8 max-w-2xl w-full border border-primary/20 max-h-[90vh] overflow-y-auto">
              <h3 className="text-2xl font-bold text-text mb-6">Add New Station</h3>

              <form onSubmit={handleAddStation} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text mb-2">Station Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary"
                    placeholder="Downtown Charging Hub"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Latitude</label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={formData.latitude}
                      onChange={(e) => setFormData({ ...formData, latitude: e.target.value })}
                      className="w-full px-4 py-2 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary"
                      placeholder="40.7580"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Longitude</label>
                    <input
                      type="number"
                      step="any"
                      required
                      value={formData.longitude}
                      onChange={(e) => setFormData({ ...formData, longitude: e.target.value })}
                      className="w-full px-4 py-2 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary"
                      placeholder="-73.9855"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">Address</label>
                  <input
                    type="text"
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary"
                    placeholder="123 Main St, City, State ZIP"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Charger Type</label>
                    <select
                      value={formData.type}
                      onChange={(e) => setFormData({ ...formData, type: e.target.value as 'Fast' | 'Slow' })}
                      className="w-full px-4 py-2 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary"
                    >
                      <option value="Fast">Fast</option>
                      <option value="Slow">Slow</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-text mb-2">Price per kWh</label>
                    <input
                      type="number"
                      step="0.01"
                      required
                      value={formData.price_per_kwh}
                      onChange={(e) => setFormData({ ...formData, price_per_kwh: e.target.value })}
                      className="w-full px-4 py-2 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary"
                      placeholder="0.35"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-text mb-2">
                    Amenities (comma-separated)
                  </label>
                  <input
                    type="text"
                    value={formData.amenities}
                    onChange={(e) => setFormData({ ...formData, amenities: e.target.value })}
                    className="w-full px-4 py-2 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary"
                    placeholder="WiFi, Restroom, Coffee Shop"
                  />
                </div>

                <div className="flex space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowAddStation(false)}
                    className="flex-1 py-3 bg-background text-text rounded-lg font-semibold hover:bg-background/80 transition-colors border border-primary/30"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Add Station
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
