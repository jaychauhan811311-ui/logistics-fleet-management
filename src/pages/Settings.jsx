import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  User, Bell, Shield, Palette, Globe, Database, Mail, Save, Camera
} from 'lucide-react'
import { useData } from '../context/DataContext'
import { useToast } from '../context/ToastContext'
import { useTheme } from '../context/ThemeContext'
import Button from '../components/Common/Button'
import { PageLoader } from '../components/Common/LoadingSpinner'
const Settings = () => {
  const { settings, saveProfile, saveNotifications, loading } = useData()
  const { success } = useToast()
  const { isDark, toggleTheme } = useTheme()
  
  const [activeTab, setActiveTab] = useState('profile')
  const [profileData, setProfileData] = useState({
    name: settings?.profile?.name || user?.name || '',
    email: settings?.profile?.email || user?.email || '',
    phone: settings?.profile?.phone || '+1 (555) 123-4567',
    company: settings?.profile?.company || user?.company || '',
    role: settings?.profile?.role || user?.role || ''
  })
  
  const [notifications, setNotifications] = useState({
    email: settings?.notifications?.email ?? true,
    push: settings?.notifications?.push ?? true,
    sms: settings?.notifications?.sms ?? false,
    deliveryUpdates: settings?.notifications?.deliveryUpdates ?? true,
    maintenanceAlerts: settings?.notifications?.maintenanceAlerts ?? true,
    weeklyReports: settings?.notifications?.weeklyReports ?? true
  })

  useEffect(() => {
    if (!settings) return

    setProfileData({
      name: settings.profile?.name || '',
      email: settings.profile?.email || '',
      phone: settings.profile?.phone || '',
      company: settings.profile?.company || '',
      role: settings.profile?.role || '',
    })

    setNotifications({
      email: settings.notifications?.email ?? true,
      push: settings.notifications?.push ?? true,
      sms: settings.notifications?.sms ?? false,
      deliveryUpdates: settings.notifications?.deliveryUpdates ?? true,
      maintenanceAlerts: settings.notifications?.maintenanceAlerts ?? true,
      weeklyReports: settings.notifications?.weeklyReports ?? true,
    })
  }, [settings])

  if (loading || !settings) {
    return <PageLoader />
  }

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'integrations', label: 'Integrations', icon: Database },
  ]

  const handleProfileChange = (e) => {
    const { name, value } = e.target
    setProfileData(prev => ({ ...prev, [name]: value }))
  }

  const handleNotificationChange = async (key) => {
    const updatedNotifications = { ...notifications, [key]: !notifications[key] }
    setNotifications(updatedNotifications)
    await saveNotifications(updatedNotifications)
    success('Notification settings updated')
  }

  const handleSaveProfile = async () => {
    await saveProfile(profileData)
    success('Profile updated')
  }

  return (
    <div className="page-container">
      {/* Header */}
      <div>
        <h1 className="section-title">Settings</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Manage your account and application preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="card p-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-left transition-all ${
                  activeTab === tab.id
                    ? 'bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-200'
                }`}
              >
                <tab.icon size={18} />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="lg:col-span-3">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card"
          >
            {/* Profile Settings */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Profile Information
                  </h2>
                  
                  {/* Avatar */}
                  <div className="flex items-center gap-4 mb-6">
                    <div className="w-20 h-20 rounded-xl gradient-bg flex items-center justify-center text-white text-2xl font-bold">
                      {profileData.name.charAt(0)}
                    </div>
                    <div>
                      <Button variant="secondary" size="sm" icon={Camera}>
                        Change Photo
                      </Button>
                      <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                        JPG, PNG or GIF. Max 2MB.
                      </p>
                    </div>
                  </div>

                  {/* Form */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="label">Full Name</label>
                      <input
                        type="text"
                        name="name"
                        value={profileData.name}
                        onChange={handleProfileChange}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="label">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={profileData.email}
                        onChange={handleProfileChange}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="label">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={profileData.phone}
                        onChange={handleProfileChange}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="label">Company</label>
                      <input
                        type="text"
                        name="company"
                        value={profileData.company}
                        onChange={handleProfileChange}
                        className="input-field"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="label">Role</label>
                      <input
                        type="text"
                        name="role"
                        value={profileData.role}
                        onChange={handleProfileChange}
                        className="input-field"
                        disabled
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end">
                  <Button variant="primary" icon={Save} onClick={handleSaveProfile}>
                    Save Changes
                  </Button>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === 'notifications' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Notification Preferences
                </h2>

                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Notification Channels
                  </h3>
                  {[
                    { key: 'email', label: 'Email Notifications', desc: 'Receive notifications via email' },
                    { key: 'push', label: 'Push Notifications', desc: 'Receive push notifications in browser' },
                    { key: 'sms', label: 'SMS Notifications', desc: 'Receive text messages for urgent alerts' },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-dark-200">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{item.label}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                      </div>
                      <button
                        onClick={() => handleNotificationChange(item.key)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          notifications[item.key] ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                          notifications[item.key] ? 'translate-x-7' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="space-y-4">
                  <h3 className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    Alert Types
                  </h3>
                  {[
                    { key: 'deliveryUpdates', label: 'Delivery Updates', desc: 'Get notified about shipment status changes' },
                    { key: 'maintenanceAlerts', label: 'Maintenance Alerts', desc: 'Receive alerts for vehicle maintenance' },
                    { key: 'weeklyReports', label: 'Weekly Reports', desc: 'Get weekly performance summary' },
                  ].map((item) => (
                    <div key={item.key} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-dark-200">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{item.label}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{item.desc}</p>
                      </div>
                      <button
                        onClick={() => handleNotificationChange(item.key)}
                        className={`relative w-12 h-6 rounded-full transition-colors ${
                          notifications[item.key] ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'
                        }`}
                      >
                        <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                          notifications[item.key] ? 'translate-x-7' : 'translate-x-1'
                        }`} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Appearance Settings */}
            {activeTab === 'appearance' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Appearance Settings
                </h2>

                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-dark-200">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">Dark Mode</p>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Switch between light and dark themes
                      </p>
                    </div>
                    <button
                      onClick={toggleTheme}
                      className={`relative w-12 h-6 rounded-full transition-colors ${
                        isDark ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'
                      }`}
                    >
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                        isDark ? 'translate-x-7' : 'translate-x-1'
                      }`} />
                    </button>
                  </div>

                  <div className="p-4 rounded-lg bg-gray-50 dark:bg-dark-200">
                    <p className="font-medium text-gray-900 dark:text-white mb-3">Theme Preview</p>
                    <div className="grid grid-cols-2 gap-4">
                      <div
                        onClick={() => !isDark || toggleTheme()}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          !isDark ? 'border-primary-500 bg-white' : 'border-gray-200 bg-white'
                        }`}
                      >
                        <div className="h-4 w-3/4 bg-gray-200 rounded mb-2" />
                        <div className="h-3 w-1/2 bg-gray-100 rounded" />
                        <p className="text-xs text-gray-600 mt-2">Light</p>
                      </div>
                      <div
                        onClick={() => isDark || toggleTheme()}
                        className={`p-4 rounded-lg border-2 cursor-pointer transition-all ${
                          isDark ? 'border-primary-500 bg-gray-900' : 'border-gray-700 bg-gray-900'
                        }`}
                      >
                        <div className="h-4 w-3/4 bg-gray-700 rounded mb-2" />
                        <div className="h-3 w-1/2 bg-gray-800 rounded" />
                        <p className="text-xs text-gray-400 mt-2">Dark</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Security Settings
                </h2>

                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-gray-50 dark:bg-dark-200">
                    <h3 className="font-medium text-gray-900 dark:text-white mb-4">Change Password</h3>
                    <div className="space-y-3">
                      <div>
                        <label className="label">Current Password</label>
                        <input type="password" className="input-field" placeholder="••••••••" />
                      </div>
                      <div>
                        <label className="label">New Password</label>
                        <input type="password" className="input-field" placeholder="••••••••" />
                      </div>
                      <div>
                        <label className="label">Confirm New Password</label>
                        <input type="password" className="input-field" placeholder="••••••••" />
                      </div>
                      <Button variant="primary" size="sm">Update Password</Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-gray-50 dark:bg-dark-200">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">Two-Factor Authentication</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          Add an extra layer of security to your account
                        </p>
                      </div>
                      <Button variant="secondary" size="sm">Enable</Button>
                    </div>
                  </div>

                  <div className="p-4 rounded-lg bg-gray-50 dark:bg-dark-200">
                    <h3 className="font-medium text-gray-900 dark:text-white mb-2">Active Sessions</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mb-3">
                      Manage devices where you're currently logged in
                    </p>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-3 bg-white dark:bg-dark-100 rounded-lg">
                        <div>
                          <p className="text-sm font-medium text-gray-900 dark:text-white">Chrome on Windows</p>
                          <p className="text-xs text-gray-500 dark:text-gray-400">Current session</p>
                        </div>
                        <span className="text-xs text-green-500">Active</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Integrations */}
            {activeTab === 'integrations' && (
              <div className="space-y-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Integrations
                </h2>

                <div className="space-y-4">
                  {settings.integrations.map((integration) => (
                    <div key={integration.name} className="flex items-center justify-between p-4 rounded-lg bg-gray-50 dark:bg-dark-200">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-lg bg-gray-200 dark:bg-dark-100 flex items-center justify-center">
                          <Globe size={24} className="text-gray-400" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 dark:text-white">{integration.name}</p>
                          <p className="text-sm text-gray-500 dark:text-gray-400">{integration.desc}</p>
                        </div>
                      </div>
                      <Button
                        variant={integration.connected ? 'secondary' : 'primary'}
                        size="sm"
                      >
                        {integration.connected ? 'Disconnect' : 'Connect'}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  )
}

export default Settings
