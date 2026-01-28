'use client';

import { useState } from 'react';
import { User, Moon, Sun, Monitor, Bell, Download, Trash2, X } from 'lucide-react';

export default function SettingsPage() {
  const [theme, setTheme] = useState<'dark' | 'light' | 'system'>('dark');
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Mock user data
  const userEmail = 'user@example.com';
  const userInitials = 'U';

  const handleDeleteAccount = () => {
    // TODO: Implement account deletion
    console.log('Account deletion requested');
    setShowDeleteModal(false);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-neutral-100 mb-8">Settings</h1>

      <div className="space-y-6">
        {/* Account Section */}
        <section className="neo-card p-6">
          <h2 className="text-xl font-semibold text-neutral-100 mb-4 flex items-center gap-2">
            <User className="w-5 h-5" />
            Account
          </h2>
          <div className="flex items-center gap-4 mb-6">
            {/* Avatar */}
            <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center text-neutral-900 font-bold text-xl">
              {userInitials}
            </div>
            <div className="flex-1">
              <p className="text-neutral-400 text-sm">Email</p>
              <p className="text-neutral-100 font-medium">{userEmail}</p>
            </div>
          </div>
          <button className="neo-btn-secondary">
            Edit profile
          </button>
        </section>

        {/* Appearance Section */}
        <section className="neo-card p-6">
          <h2 className="text-xl font-semibold text-neutral-100 mb-4">Appearance</h2>
          <div>
            <label className="block text-sm font-medium text-neutral-300 mb-3">
              Theme
            </label>
            <div className="flex gap-3">
              <button
                onClick={() => setTheme('dark')}
                className={`flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all flex items-center justify-center gap-2 ${
                  theme === 'dark'
                    ? 'bg-green-500 border-green-400 text-neutral-900'
                    : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700'
                }`}
              >
                <Moon className="w-4 h-4" />
                Dark
              </button>
              <button
                onClick={() => setTheme('light')}
                className={`flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all flex items-center justify-center gap-2 ${
                  theme === 'light'
                    ? 'bg-green-500 border-green-400 text-neutral-900'
                    : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700'
                }`}
              >
                <Sun className="w-4 h-4" />
                Light
              </button>
              <button
                onClick={() => setTheme('system')}
                className={`flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all flex items-center justify-center gap-2 ${
                  theme === 'system'
                    ? 'bg-green-500 border-green-400 text-neutral-900'
                    : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700'
                }`}
              >
                <Monitor className="w-4 h-4" />
                System
              </button>
            </div>
          </div>
        </section>

        {/* Notifications Section */}
        <section className="neo-card p-6">
          <h2 className="text-xl font-semibold text-neutral-100 mb-4 flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Notifications
          </h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-neutral-100 font-medium">Daily reminders</p>
                <p className="text-neutral-400 text-sm">Get notified to complete your habits</p>
              </div>
              <button
                disabled
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-neutral-700 opacity-50 cursor-not-allowed"
              >
                <span className="inline-block h-4 w-4 transform rounded-full bg-neutral-500 transition translate-x-1" />
              </button>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-neutral-100 font-medium">Streak alerts</p>
                <p className="text-neutral-400 text-sm">Alerts when you're about to lose a streak</p>
              </div>
              <button
                disabled
                className="relative inline-flex h-6 w-11 items-center rounded-full bg-neutral-700 opacity-50 cursor-not-allowed"
              >
                <span className="inline-block h-4 w-4 transform rounded-full bg-neutral-500 transition translate-x-1" />
              </button>
            </div>
            <p className="text-xs text-neutral-500 italic">Coming soon</p>
          </div>
        </section>

        {/* Data Section */}
        <section className="neo-card p-6">
          <h2 className="text-xl font-semibold text-neutral-100 mb-4 flex items-center gap-2">
            <Download className="w-5 h-5" />
            Data
          </h2>
          <p className="text-neutral-400 text-sm mb-4">
            Export all your habit data and progress
          </p>
          <div className="relative inline-block">
            <button
              disabled
              className="neo-btn-secondary opacity-50 cursor-not-allowed group"
            >
              Export data
            </button>
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-3 py-1 bg-neutral-800 text-neutral-100 text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap border border-neutral-700">
              Coming soon
            </div>
          </div>
        </section>

        {/* Danger Zone */}
        <section className="neo-card p-6 border-red-500/50">
          <h2 className="text-xl font-semibold text-red-400 mb-4 flex items-center gap-2">
            <Trash2 className="w-5 h-5" />
            Danger zone
          </h2>
          <p className="text-neutral-400 text-sm mb-4">
            Once you delete your account, there is no going back. Please be certain.
          </p>
          <button
            onClick={() => setShowDeleteModal(true)}
            className="neo-btn bg-red-500/10 border-red-500 text-red-400 hover:bg-red-500/20"
          >
            Delete account
          </button>
        </section>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="neo-card p-6 max-w-md w-full">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-red-400">Delete Account</h3>
              <button
                onClick={() => setShowDeleteModal(false)}
                className="text-neutral-400 hover:text-neutral-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-neutral-300 mb-6">
              Are you absolutely sure? This action cannot be undone. All your habits, progress, and data will be permanently deleted.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 neo-btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteAccount}
                className="flex-1 neo-btn bg-red-500 border-red-400 text-white hover:bg-red-600"
              >
                Yes, delete my account
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
