import React, { useState, useEffect } from 'react';
import { 
  Save, 
  Building, 
  User, 
  Bell, 
  Globe, 
  Lock, 
  Mail, 
  Phone, 
  MapPin, 
  DollarSign, 
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { db } from '../services/mockDatabase';
import { ClinicSettings, SystemUser } from '../types';

type SettingsTab = 'GENERAL' | 'ACCOUNT' | 'NOTIFICATIONS';

interface SettingsViewProps {
  permissions: { [key: string]: boolean };
  currentUser: SystemUser;
}

const SettingsView: React.FC<SettingsViewProps> = ({ permissions, currentUser }) => {
  const [activeTab, setActiveTab] = useState<SettingsTab>(permissions.view_general ? 'GENERAL' : 'ACCOUNT');
  const [settings, setSettings] = useState<ClinicSettings>(db.getClinicSettings());
  const [isSaving, setIsSaving] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  // Local state for account form
  const [accountForm, setAccountForm] = useState({
    fullName: currentUser.fullName,
    email: currentUser.email,
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });

  const [notificationPrefs, setNotificationPrefs] = useState({
    emailAlerts: true,
    smsAlerts: false,
    systemNotifications: true,
    marketingEmails: false
  });

  useEffect(() => {
    // If user doesn't have general permission, ensure they don't land on it
    if (!permissions.view_general && activeTab === 'GENERAL') {
      setActiveTab('ACCOUNT');
    }
  }, [permissions, activeTab]);

  const handleSaveGeneral = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      db.updateClinicSettings(settings);
      setIsSaving(false);
      showSuccess('Clinic settings updated successfully.');
    }, 800);
  };

  const handleSaveAccount = (e: React.FormEvent) => {
    e.preventDefault();
    if (accountForm.newPassword && accountForm.newPassword !== accountForm.confirmPassword) {
      alert("New passwords do not match.");
      return;
    }
    
    setIsSaving(true);
    // In a real app, we would call an API to update the user profile
    setTimeout(() => {
      // Mock update local user state if needed, or just show success
      setIsSaving(false);
      setAccountForm(prev => ({ ...prev, currentPassword: '', newPassword: '', confirmPassword: '' }));
      showSuccess('Account profile updated successfully.');
    }, 800);
  };

  const handleSaveNotifications = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      showSuccess('Notification preferences saved.');
    }, 500);
  };

  const showSuccess = (msg: string) => {
    setSuccessMessage(msg);
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
           <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
           <p className="text-sm text-slate-500">Manage application configuration and personal preferences.</p>
        </div>
        
        {successMessage && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 rounded-lg border border-emerald-200 text-sm font-medium animate-fade-in">
            <CheckCircle size={16} /> {successMessage}
          </div>
        )}
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
            <nav className="flex flex-col p-2 space-y-1">
              {permissions.view_general && (
                <button
                  onClick={() => setActiveTab('GENERAL')}
                  className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                    activeTab === 'GENERAL' 
                      ? 'bg-primary-50 text-primary-700' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Building size={18} /> General
                </button>
              )}
              <button
                onClick={() => setActiveTab('ACCOUNT')}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === 'ACCOUNT' 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <User size={18} /> My Account
              </button>
              <button
                onClick={() => setActiveTab('NOTIFICATIONS')}
                className={`flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                  activeTab === 'NOTIFICATIONS' 
                    ? 'bg-primary-50 text-primary-700' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Bell size={18} /> Notifications
              </button>
            </nav>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1">
          {activeTab === 'GENERAL' && permissions.view_general && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <Building className="text-primary-600" size={20} /> Clinic Profile
                </h2>
                {!permissions.manage_general && (
                  <span className="text-xs bg-amber-100 text-amber-800 px-2 py-1 rounded flex items-center gap-1">
                    <Lock size={12} /> Read Only
                  </span>
                )}
              </div>
              
              <form onSubmit={handleSaveGeneral} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Clinic Name</label>
                    <input 
                      type="text" 
                      value={settings.name}
                      onChange={e => setSettings({...settings, name: e.target.value})}
                      disabled={!permissions.manage_general}
                      className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none disabled:bg-slate-50 disabled:text-slate-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Website</label>
                    <div className="relative">
                      <Globe size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="text" 
                        value={settings.website}
                        onChange={e => setSettings({...settings, website: e.target.value})}
                        disabled={!permissions.manage_general}
                        className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none disabled:bg-slate-50 disabled:text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                    <div className="relative">
                      <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="email" 
                        value={settings.email}
                        onChange={e => setSettings({...settings, email: e.target.value})}
                        disabled={!permissions.manage_general}
                        className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none disabled:bg-slate-50 disabled:text-slate-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input 
                        type="text" 
                        value={settings.phone}
                        onChange={e => setSettings({...settings, phone: e.target.value})}
                        disabled={!permissions.manage_general}
                        className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none disabled:bg-slate-50 disabled:text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                  <div className="relative">
                    <MapPin size={18} className="absolute left-3 top-3 text-slate-400" />
                    <textarea 
                      value={settings.address}
                      onChange={e => setSettings({...settings, address: e.target.value})}
                      disabled={!permissions.manage_general}
                      rows={2}
                      className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none disabled:bg-slate-50 disabled:text-slate-500"
                    />
                  </div>
                </div>

                <div className="border-t border-slate-100 pt-6">
                  <h3 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-wider">Localization</h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Currency</label>
                      <div className="relative">
                        <DollarSign size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <select 
                          value={settings.currency}
                          onChange={e => setSettings({...settings, currency: e.target.value})}
                          disabled={!permissions.manage_general}
                          className="w-full pl-10 pr-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white disabled:bg-slate-50 disabled:text-slate-500"
                        >
                          <option value="USD">USD ($)</option>
                          <option value="EUR">EUR (€)</option>
                          <option value="SOS">SOS (Sh)</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Timezone</label>
                      <select 
                        value={settings.timezone}
                        onChange={e => setSettings({...settings, timezone: e.target.value})}
                        disabled={!permissions.manage_general}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none bg-white disabled:bg-slate-50 disabled:text-slate-500"
                      >
                        <option value="GMT+0">GMT+0</option>
                        <option value="GMT+1">GMT+1</option>
                        <option value="GMT+2">GMT+2</option>
                        <option value="GMT+3">GMT+3 (East Africa)</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Tax Rate (%)</label>
                      <input 
                        type="number" 
                        min="0"
                        max="100"
                        value={settings.taxRate}
                        onChange={e => setSettings({...settings, taxRate: Number(e.target.value)})}
                        disabled={!permissions.manage_general}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none disabled:bg-slate-50 disabled:text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                {permissions.manage_general && (
                  <div className="flex justify-end pt-4 border-t border-slate-100">
                    <button 
                      type="submit" 
                      disabled={isSaving}
                      className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-70"
                    >
                      {isSaving ? 'Saving...' : <><Save size={18} /> Save Changes</>}
                    </button>
                  </div>
                )}
              </form>
            </div>
          )}

          {activeTab === 'ACCOUNT' && (
            <div className="space-y-6">
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                  <User className="text-primary-600" size={20} /> Personal Information
                </h2>
                <form onSubmit={handleSaveAccount} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                      <input 
                        type="text" 
                        value={accountForm.fullName}
                        onChange={e => setAccountForm({...accountForm, fullName: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                      <input 
                        type="email" 
                        value={accountForm.email}
                        onChange={e => setAccountForm({...accountForm, email: e.target.value})}
                        className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                      />
                    </div>
                  </div>

                  <div className="border-t border-slate-100 pt-6">
                    <h3 className="text-sm font-bold text-slate-800 mb-4 uppercase tracking-wider">Change Password</h3>
                    <div className="space-y-4 max-w-md">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Current Password</label>
                        <input 
                          type="password" 
                          value={accountForm.currentPassword}
                          onChange={e => setAccountForm({...accountForm, currentPassword: e.target.value})}
                          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">New Password</label>
                        <input 
                          type="password" 
                          value={accountForm.newPassword}
                          onChange={e => setAccountForm({...accountForm, newPassword: e.target.value})}
                          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1">Confirm New Password</label>
                        <input 
                          type="password" 
                          value={accountForm.confirmPassword}
                          onChange={e => setAccountForm({...accountForm, confirmPassword: e.target.value})}
                          className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-primary-500 outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-slate-100">
                    <button 
                      type="submit" 
                      disabled={isSaving}
                      className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-70"
                    >
                      {isSaving ? 'Updating...' : <><Save size={18} /> Update Profile</>}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {activeTab === 'NOTIFICATIONS' && (
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
              <h2 className="text-lg font-bold text-slate-800 flex items-center gap-2 mb-6">
                <Bell className="text-primary-600" size={20} /> Notification Preferences
              </h2>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <div>
                    <h3 className="font-semibold text-slate-800">Email Alerts</h3>
                    <p className="text-sm text-slate-500">Receive important updates via email.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={notificationPrefs.emailAlerts} 
                      onChange={e => setNotificationPrefs({...notificationPrefs, emailAlerts: e.target.checked})}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <div>
                    <h3 className="font-semibold text-slate-800">SMS Notifications</h3>
                    <p className="text-sm text-slate-500">Get text messages for urgent alerts.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={notificationPrefs.smsAlerts} 
                      onChange={e => setNotificationPrefs({...notificationPrefs, smsAlerts: e.target.checked})}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <div>
                    <h3 className="font-semibold text-slate-800">System Notifications</h3>
                    <p className="text-sm text-slate-500">Show in-app popups and badge counts.</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input 
                      type="checkbox" 
                      checked={notificationPrefs.systemNotifications} 
                      onChange={e => setNotificationPrefs({...notificationPrefs, systemNotifications: e.target.checked})}
                      className="sr-only peer" 
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600"></div>
                  </label>
                </div>

                <div className="flex justify-end pt-4 border-t border-slate-100">
                  <button 
                    onClick={handleSaveNotifications}
                    disabled={isSaving}
                    className="flex items-center gap-2 bg-primary-600 text-white px-6 py-2 rounded-lg hover:bg-primary-700 transition-colors shadow-sm disabled:opacity-70"
                  >
                    {isSaving ? 'Saving...' : <><Save size={18} /> Save Preferences</>}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SettingsView;