import { MapPin, Zap, DollarSign, Clock } from 'lucide-react';
import { useEffect, useState } from 'react';
import { supabase, Station } from '../lib/supabase';

export default function Locations() {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'Fast' | 'Slow'>('all');

  useEffect(() => {
    fetchStations();
  }, []);

  const fetchStations = async () => {
    try {
      const { data, error } = await supabase
        .from('stations')
        .select('*')
        .order('name');

      if (error) throw error;
      setStations(data || []);
    } catch (error) {
      console.error('Error fetching stations:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredStations = filter === 'all'
    ? stations
    : stations.filter(s => s.type === filter);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'text-primary';
      case 'Occupied':
        return 'text-secondary';
      case 'Maintenance':
        return 'text-red-500';
      default:
        return 'text-text/70';
    }
  };

  return (
    <div className="bg-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-text mb-6">Find Charging Stations</h1>
          <p className="text-xl text-text/70">
            Browse our network of charging stations across the country.
          </p>
        </div>

        <div className="bg-surface rounded-xl p-8 mb-8 border border-primary/20">
          <div className="bg-background/50 rounded-lg p-8 flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
              <p className="text-text/70 text-lg">
                Interactive map with station locations would be displayed here
              </p>
              <p className="text-text/50 text-sm mt-2">
                Integration with Google Maps or OpenChargeMap API
              </p>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-primary text-background'
                  : 'bg-surface text-text border border-primary/20 hover:border-primary/40'
              }`}
            >
              All Stations
            </button>
            <button
              onClick={() => setFilter('Fast')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'Fast'
                  ? 'bg-primary text-background'
                  : 'bg-surface text-text border border-primary/20 hover:border-primary/40'
              }`}
            >
              Fast Chargers
            </button>
            <button
              onClick={() => setFilter('Slow')}
              className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                filter === 'Slow'
                  ? 'bg-primary text-background'
                  : 'bg-surface text-text border border-primary/20 hover:border-primary/40'
              }`}
            >
              Slow Chargers
            </button>
          </div>
        </div>

        {loading ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-text/70">Loading stations...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredStations.map((station) => (
              <div
                key={station.id}
                className="bg-surface rounded-xl p-6 border border-primary/20 hover:border-primary/40 transition-colors"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-xl font-semibold text-text">{station.name}</h3>
                  <span
                    className={`px-2 py-1 rounded text-xs font-semibold ${
                      station.type === 'Fast'
                        ? 'bg-primary/20 text-primary'
                        : 'bg-secondary/20 text-secondary'
                    }`}
                  >
                    {station.type}
                  </span>
                </div>

                <div className="space-y-3 mb-4">
                  <div className="flex items-center space-x-2 text-text/70">
                    <MapPin className="w-4 h-4" />
                    <span className="text-sm">{station.address}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-text/70">
                    <DollarSign className="w-4 h-4" />
                    <span className="text-sm">${station.price_per_kwh}/kWh</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="w-4 h-4 text-text/70" />
                    <span className={`text-sm font-medium ${getStatusColor(station.status)}`}>
                      {station.status}
                    </span>
                  </div>
                </div>

                {station.amenities && station.amenities.length > 0 && (
                  <div className="border-t border-primary/10 pt-4">
                    <div className="flex flex-wrap gap-2">
                      {station.amenities.map((amenity, index) => (
                        <span
                          key={index}
                          className="px-2 py-1 bg-background rounded text-xs text-text/70"
                        >
                          {amenity}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {!loading && filteredStations.length === 0 && (
          <div className="text-center py-12">
            <Zap className="w-16 h-16 text-text/30 mx-auto mb-4" />
            <p className="text-text/70">No stations found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
