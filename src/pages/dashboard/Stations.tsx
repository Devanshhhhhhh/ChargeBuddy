import { useEffect, useState } from 'react';
import { MapPin, Zap, DollarSign, Clock, Filter, X, Navigation, Copy } from 'lucide-react';
import { supabase, Station } from '../../lib/supabase';

export default function Stations() {
  const [stations, setStations] = useState<Station[]>([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    type: 'all' as 'all' | 'Fast' | 'Slow',
    status: 'all' as 'all' | 'Available' | 'Occupied',
    maxPrice: 1.0,
  });
  const [showFilters, setShowFilters] = useState(false);
  const [selectedStation, setSelectedStation] = useState<Station | null>(null);
  const [mapLoading, setMapLoading] = useState(false);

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

  const filteredStations = stations.filter((station) => {
    if (filters.type !== 'all' && station.type !== filters.type) return false;
    if (filters.status !== 'all' && station.status !== filters.status) return false;
    if (station.price_per_kwh > filters.maxPrice) return false;
    return true;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Available':
        return 'text-primary bg-primary/20';
      case 'Occupied':
        return 'text-secondary bg-secondary/20';
      case 'Maintenance':
        return 'text-red-500 bg-red-500/20';
      default:
        return 'text-text/70 bg-text/10';
    }
  };

  const handleLocateStation = (station: Station) => {
    setMapLoading(true);
    setTimeout(() => {
      setSelectedStation(station);
      setMapLoading(false);
    }, 500);
  };

  const copyCoordinates = () => {
    if (selectedStation) {
      const text = `${selectedStation.latitude}, ${selectedStation.longitude}`;
      navigator.clipboard.writeText(text);
      alert('Coordinates copied to clipboard!');
    }
  };

  const openGoogleMaps = () => {
    if (selectedStation) {
      const url = `https://www.google.com/maps?q=${selectedStation.latitude},${selectedStation.longitude}`;
      window.open(url, '_blank');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text mb-2">Find Charging Stations</h1>
          <p className="text-text/70">Discover stations near you</p>
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center space-x-2 px-4 py-2 bg-surface text-text rounded-lg border border-primary/20 hover:border-primary/40 transition-colors"
        >
          <Filter className="w-5 h-5" />
          <span>Filters</span>
        </button>
      </div>

      {showFilters && (
        <div className="bg-surface rounded-xl p-6 border border-primary/20">
          <h3 className="font-semibold text-text mb-4">Filter Stations</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-text mb-2">Charger Type</label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value as typeof filters.type })}
                className="w-full px-4 py-2 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary"
              >
                <option value="all">All Types</option>
                <option value="Fast">Fast Chargers</option>
                <option value="Slow">Slow Chargers</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">Status</label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value as typeof filters.status })}
                className="w-full px-4 py-2 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary"
              >
                <option value="all">All Stations</option>
                <option value="Available">Available Only</option>
                <option value="Occupied">Occupied</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text mb-2">
                Max Price: ${filters.maxPrice.toFixed(2)}/kWh
              </label>
              <input
                type="range"
                min="0.1"
                max="1.0"
                step="0.05"
                value={filters.maxPrice}
                onChange={(e) => setFilters({ ...filters, maxPrice: parseFloat(e.target.value) })}
                className="w-full"
              />
            </div>
          </div>
        </div>
      )}

      {loading ? (
        <div className="text-center py-12">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-text/70">Loading stations...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredStations.map((station) => (
            <div
              key={station.id}
              className="bg-surface rounded-xl p-6 border border-primary/20 hover:border-primary/40 transition-all"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-text mb-1">{station.name}</h3>
                  <div className="flex items-center space-x-2 text-text/70 text-sm">
                    <MapPin className="w-4 h-4" />
                    <span>{station.address}</span>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    station.type === 'Fast'
                      ? 'bg-primary/20 text-primary'
                      : 'bg-secondary/20 text-secondary'
                  }`}
                >
                  {station.type}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="flex items-center space-x-2">
                  <DollarSign className="w-4 h-4 text-text/70" />
                  <div>
                    <div className="text-sm text-text/70">Price</div>
                    <div className="font-semibold text-text">${station.price_per_kwh}/kWh</div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Clock className="w-4 h-4 text-text/70" />
                  <div>
                    <div className="text-sm text-text/70">Status</div>
                    <div className={`font-semibold text-sm px-2 py-0.5 rounded ${getStatusColor(station.status)}`}>
                      {station.status}
                    </div>
                  </div>
                </div>
              </div>

              {station.amenities && station.amenities.length > 0 && (
                <div className="border-t border-primary/10 pt-4 mb-4">
                  <div className="text-sm text-text/70 mb-2">Amenities:</div>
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

              <div className="flex gap-3">
                <button
                  onClick={() => handleLocateStation(station)}
                  className="flex-1 flex items-center justify-center space-x-2 py-2 bg-background text-text rounded-lg font-semibold hover:bg-background/80 transition-colors border border-primary/30"
                >
                  <Navigation className="w-4 h-4" />
                  <span>Locate Station</span>
                </button>
                <button
                  disabled={station.status !== 'Available'}
                  className={`flex-1 py-2 rounded-lg font-semibold transition-colors ${
                    station.status === 'Available'
                      ? 'bg-primary text-background hover:bg-primary/90'
                      : 'bg-background text-text/50 cursor-not-allowed'
                  }`}
                >
                  {station.status === 'Available' ? 'Start Charging' : 'Unavailable'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && filteredStations.length === 0 && (
        <div className="text-center py-12 bg-surface rounded-xl border border-primary/20">
          <Zap className="w-16 h-16 text-text/30 mx-auto mb-4" />
          <p className="text-text/70">No stations found matching your filters.</p>
        </div>
      )}

      {selectedStation && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="bg-surface rounded-xl max-w-2xl w-full border border-primary/20 max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-surface border-b border-primary/20 p-6 flex items-center justify-between">
              <h3 className="text-2xl font-bold text-text">{selectedStation.name}</h3>
              <button
                onClick={() => setSelectedStation(null)}
                className="p-2 text-text/70 hover:text-text transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {mapLoading ? (
                <div className="flex items-center justify-center py-12">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
                </div>
              ) : (
                <>
                  <div className="bg-background rounded-xl p-8 border border-primary/20">
                    <div className="text-center mb-6">
                      <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                      <div className="text-lg font-semibold text-text mb-2">
                        {selectedStation.latitude.toFixed(4)}, {selectedStation.longitude.toFixed(4)}
                      </div>
                      <p className="text-text/70 text-sm">{selectedStation.address}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <button
                        onClick={copyCoordinates}
                        className="flex items-center justify-center space-x-2 py-2 px-4 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                      >
                        <Copy className="w-4 h-4" />
                        <span>Copy Coordinates</span>
                      </button>
                      <button
                        onClick={openGoogleMaps}
                        className="flex items-center justify-center space-x-2 py-2 px-4 bg-background text-text rounded-lg font-semibold hover:bg-background/80 transition-colors border border-primary/30"
                      >
                        <Navigation className="w-4 h-4" />
                        <span>Open in Google Maps</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-background rounded-lg p-4">
                      <div className="text-xs text-text/70 mb-1">Type</div>
                      <div className="font-semibold text-text">{selectedStation.type}</div>
                    </div>
                    <div className="bg-background rounded-lg p-4">
                      <div className="text-xs text-text/70 mb-1">Price</div>
                      <div className="font-semibold text-text">${selectedStation.price_per_kwh}/kWh</div>
                    </div>
                    <div className="bg-background rounded-lg p-4">
                      <div className="text-xs text-text/70 mb-1">Status</div>
                      <div className={`font-semibold text-sm px-2 py-1 rounded inline-block ${getStatusColor(selectedStation.status)}`}>
                        {selectedStation.status}
                      </div>
                    </div>
                    <div className="bg-background rounded-lg p-4">
                      <div className="text-xs text-text/70 mb-1">Latitude</div>
                      <div className="font-semibold text-text text-sm">{selectedStation.latitude.toFixed(4)}</div>
                    </div>
                    <div className="bg-background rounded-lg p-4">
                      <div className="text-xs text-text/70 mb-1">Longitude</div>
                      <div className="font-semibold text-text text-sm">{selectedStation.longitude.toFixed(4)}</div>
                    </div>
                  </div>

                  {selectedStation.amenities && selectedStation.amenities.length > 0 && (
                    <div>
                      <h4 className="font-semibold text-text mb-3">Available Amenities</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedStation.amenities.map((amenity, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium"
                          >
                            {amenity}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="bg-primary/10 border border-primary/20 rounded-lg p-4">
                    <h4 className="font-semibold text-text mb-2">Directions</h4>
                    <p className="text-text/70 text-sm">
                      Click "Open in Google Maps" to get turn-by-turn directions to this charging station from your current location.
                    </p>
                  </div>

                  <button
                    onClick={() => setSelectedStation(null)}
                    className="w-full py-3 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
                  >
                    Close Map
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}