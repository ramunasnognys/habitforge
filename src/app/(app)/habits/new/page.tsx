'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useHabitStore } from '@/lib/store';

const EMOJIS = ['💪', '📚', '🏃', '🧘', '💧', '🥗', '😴', '🎯', '✍️', '🎨', '🧠', '🎵', '🌱', '☕', '🚴', '🏋️', '📝', '🌟', '⚡', '🔥'];
const COLORS = ['#22c55e', '#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#ef4444', '#14b8a6', '#a855f7'];
const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function NewHabitPage() {
  const router = useRouter();
  const { addHabit } = useHabitStore();

  const [name, setName] = useState('');
  const [emoji, setEmoji] = useState('💪');
  const [color, setColor] = useState('#22c55e');
  const [frequency, setFrequency] = useState<'daily' | 'weekly' | 'custom'>('daily');
  const [targetDays, setTargetDays] = useState<number[]>([]);
  const [reminderTime, setReminderTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim()) {
      alert('Please enter a habit name');
      return;
    }

    addHabit({
      name: name.trim(),
      emoji,
      color,
      frequency,
      targetDays: frequency === 'custom' ? targetDays : undefined,
    });

    router.push('/habits');
  };

  const toggleDay = (day: number) => {
    setTargetDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day].sort()
    );
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold mb-2">Create Habit</h1>
        <p className="text-neutral-400">Build a new healthy habit</p>
      </div>

      <form onSubmit={handleSubmit} className="neo-card p-6 space-y-6">
        {/* Name Input */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-neutral-300">
            Habit Name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Morning workout"
            className="neo-input"
            required
          />
        </div>

        {/* Emoji Picker */}
        <div>
          <label className="block text-sm font-semibold mb-3 text-neutral-300">
            Choose an Emoji
          </label>
          <div className="grid grid-cols-10 gap-2">
            {EMOJIS.map((e) => (
              <button
                key={e}
                type="button"
                onClick={() => setEmoji(e)}
                className={`w-12 h-12 text-2xl rounded-xl border-2 transition-all ${
                  emoji === e
                    ? 'border-green-500 bg-green-500/20 scale-110'
                    : 'border-neutral-700 bg-neutral-800 hover:border-neutral-600'
                }`}
              >
                {e}
              </button>
            ))}
          </div>
        </div>

        {/* Color Picker */}
        <div>
          <label className="block text-sm font-semibold mb-3 text-neutral-300">
            Choose a Color
          </label>
          <div className="flex gap-3">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`w-12 h-12 rounded-xl border-2 transition-all ${
                  color === c
                    ? 'border-white scale-110'
                    : 'border-neutral-700 hover:scale-105'
                }`}
                style={{ backgroundColor: c }}
              />
            ))}
          </div>
        </div>

        {/* Schedule Frequency */}
        <div>
          <label className="block text-sm font-semibold mb-3 text-neutral-300">
            Schedule
          </label>
          <div className="flex gap-3 mb-4">
            {(['daily', 'weekly', 'custom'] as const).map((freq) => (
              <button
                key={freq}
                type="button"
                onClick={() => setFrequency(freq)}
                className={`px-4 py-2 rounded-lg border-2 font-medium capitalize transition-all ${
                  frequency === freq
                    ? 'bg-green-500 border-green-400 text-neutral-900'
                    : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-neutral-600'
                }`}
              >
                {freq}
              </button>
            ))}
          </div>

          {/* Custom Days Selector */}
          {frequency === 'custom' && (
            <div className="mt-4">
              <label className="block text-sm font-medium mb-2 text-neutral-400">
                Select Days
              </label>
              <div className="flex gap-2">
                {DAYS.map((day, index) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleDay(index)}
                    className={`flex-1 py-3 rounded-lg border-2 font-medium transition-all ${
                      targetDays.includes(index)
                        ? 'bg-green-500 border-green-400 text-neutral-900'
                        : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-neutral-600'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Reminder Time (Optional) */}
        <div>
          <label className="block text-sm font-semibold mb-2 text-neutral-300">
            Reminder Time <span className="text-neutral-500 text-xs">(optional)</span>
          </label>
          <input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
            className="neo-input"
          />
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-4">
          <button type="submit" className="neo-btn-primary flex-1">
            Create Habit
          </button>
          <Link href="/habits" className="neo-btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
