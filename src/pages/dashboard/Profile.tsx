import { useState } from 'react';
import { User, Car, Lock, Save } from 'lucide-react';
import { useAuthStore } from '../../store/authStore';

export default function Profile() {
  const { profile, updateProfile } = useAuthStore();
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const [formData, setFormData] = useState({
    name: profile?.name || '',
    vehicle_make: profile?.vehicle_make || '',
    vehicle_model: profile?.vehicle_model || '',
    vehicle_year: profile?.vehicle_year || '',
    battery_capacity: profile?.battery_capacity || '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setSaving(true);

    try {
      await updateProfile({
        name: formData.name,
        vehicle_make: formData.vehicle_make || undefined,
        vehicle_model: formData.vehicle_model || undefined,
        vehicle_year: formData.vehicle_year ? parseInt(formData.vehicle_year) : undefined,
        battery_capacity: formData.battery_capacity ? parseFloat(formData.battery_capacity) : undefined,
      });

      setSuccess('Profile updated successfully!');
      setEditMode(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (!profile) return null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-text mb-2">Profile Settings</h1>
        <p className="text-text/70">Manage your account information and preferences</p>
      </div>

      {error && (
        <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg text-red-500 text-sm">
          {error}
        </div>
      )}

      {success && (
        <div className="p-3 bg-primary/10 border border-primary/20 rounded-lg text-primary text-sm">
          {success}
        </div>
      )}

      <div className="bg-surface rounded-xl p-6 border border-primary/20">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center">
              <User className="w-8 h-8 text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-text">{profile.name}</h2>
              <p className="text-text/70 capitalize">{profile.role} Account</p>
            </div>
          </div>
          {!editMode && (
            <button
              onClick={() => setEditMode(true)}
              className="px-4 py-2 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors"
            >
              Edit Profile
            </button>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-text mb-2">
              <User className="w-4 h-4" />
              <span>Personal Information</span>
            </label>
            <div className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm text-text/70 mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  id="name"
                  disabled={!editMode}
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm text-text/70 mb-2">Email</label>
                <input
                  type="email"
                  disabled
                  value={profile.id}
                  className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg text-text/50 cursor-not-allowed"
                />
                <p className="text-xs text-text/50 mt-1">Email cannot be changed</p>
              </div>
            </div>
          </div>

          <div>
            <label className="flex items-center space-x-2 text-sm font-medium text-text mb-2">
              <Car className="w-4 h-4" />
              <span>Vehicle Information</span>
            </label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="vehicle_make" className="block text-sm text-text/70 mb-2">
                  Make
                </label>
                <input
                  type="text"
                  id="vehicle_make"
                  disabled={!editMode}
                  value={formData.vehicle_make}
                  onChange={(e) => setFormData({ ...formData, vehicle_make: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="Tesla"
                />
              </div>

              <div>
                <label htmlFor="vehicle_model" className="block text-sm text-text/70 mb-2">
                  Model
                </label>
                <input
                  type="text"
                  id="vehicle_model"
                  disabled={!editMode}
                  value={formData.vehicle_model}
                  onChange={(e) => setFormData({ ...formData, vehicle_model: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="Model 3"
                />
              </div>

              <div>
                <label htmlFor="vehicle_year" className="block text-sm text-text/70 mb-2">
                  Year
                </label>
                <input
                  type="number"
                  id="vehicle_year"
                  disabled={!editMode}
                  value={formData.vehicle_year}
                  onChange={(e) => setFormData({ ...formData, vehicle_year: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="2023"
                />
              </div>

              <div>
                <label htmlFor="battery_capacity" className="block text-sm text-text/70 mb-2">
                  Battery Capacity (kWh)
                </label>
                <input
                  type="number"
                  id="battery_capacity"
                  step="0.1"
                  disabled={!editMode}
                  value={formData.battery_capacity}
                  onChange={(e) => setFormData({ ...formData, battery_capacity: e.target.value })}
                  className="w-full px-4 py-3 bg-background border border-primary/20 rounded-lg text-text focus:outline-none focus:border-primary disabled:opacity-60 disabled:cursor-not-allowed"
                  placeholder="75.0"
                />
              </div>
            </div>
          </div>

          {editMode && (
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => {
                  setEditMode(false);
                  setFormData({
                    name: profile.name,
                    vehicle_make: profile.vehicle_make || '',
                    vehicle_model: profile.vehicle_model || '',
                    vehicle_year: profile.vehicle_year?.toString() || '',
                    battery_capacity: profile.battery_capacity?.toString() || '',
                  });
                }}
                className="flex-1 py-3 bg-background text-text rounded-lg font-semibold hover:bg-background/80 transition-colors border border-primary/30"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="flex-1 flex items-center justify-center space-x-2 py-3 bg-primary text-background rounded-lg font-semibold hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <Save className="w-5 h-5" />
                <span>{saving ? 'Saving...' : 'Save Changes'}</span>
              </button>
            </div>
          )}
        </form>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-primary/20">
        <div className="flex items-center space-x-2 mb-4">
          <Lock className="w-5 h-5 text-text" />
          <h3 className="text-lg font-semibold text-text">Account Security</h3>
        </div>
        <p className="text-text/70 mb-4">
          Keep your account secure by using a strong password and enabling two-factor authentication.
        </p>
        <button className="px-6 py-2 bg-background text-text rounded-lg font-semibold hover:bg-background/80 transition-colors border border-primary/30">
          Change Password
        </button>
      </div>

      <div className="bg-surface rounded-xl p-6 border border-red-500/20">
        <h3 className="text-lg font-semibold text-red-500 mb-2">Danger Zone</h3>
        <p className="text-text/70 mb-4">
          Permanently delete your account and all associated data. This action cannot be undone.
        </p>
        <button className="px-6 py-2 bg-red-500/20 text-red-500 rounded-lg font-semibold hover:bg-red-500/30 transition-colors">
          Delete Account
        </button>
      </div>
    </div>
  );
}
