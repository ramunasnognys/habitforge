'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const EMOJI_OPTIONS = ['💪', '🏃', '📚', '💻', '🎨', '🧘', '💧', '🥗', '😴', '🎯', '✍️', '🎵'];
const COLOR_OPTIONS = [
  '#22c55e', // green
  '#3b82f6', // blue
  '#f59e0b', // amber
  '#ec4899', // pink
  '#8b5cf6', // purple
  '#ef4444', // red
  '#14b8a6', // teal
  '#f97316', // orange
];

export default function OnboardingPage() {
  const router = useRouter();
  const [step, setStep] = useState(1);
  const [habitName, setHabitName] = useState('');
  const [selectedEmoji, setSelectedEmoji] = useState('💪');
  const [selectedColor, setSelectedColor] = useState('#22c55e');
  const [goalType, setGoalType] = useState<'daily' | 'weekly'>('daily');

  const handleCreateHabit = () => {
    // TODO: Save habit to database/state
    router.push('/dashboard');
  };

  const handleSkip = () => {
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen bg-neutral-950 flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-lg">
        {/* Progress indicator */}
        <div className="flex justify-center gap-2 mb-8">
          <div className={`w-2 h-2 rounded-full ${step === 1 ? 'bg-green-500' : 'bg-neutral-700'}`} />
          <div className={`w-2 h-2 rounded-full ${step === 2 ? 'bg-green-500' : 'bg-neutral-700'}`} />
        </div>

        {/* Main card */}
        <div className="neo-card p-8">
          <h1 className="text-2xl font-bold text-neutral-100 mb-2 text-center">
            Create your first habit
          </h1>
          <p className="text-neutral-400 mb-8 text-center">
            Start building better habits today
          </p>

          {/* Form */}
          <div className="space-y-6">
            {/* Habit name */}
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-2">
                Habit name
              </label>
              <input
                type="text"
                value={habitName}
                onChange={(e) => setHabitName(e.target.value)}
                placeholder="e.g., Morning workout"
                className="neo-input"
              />
            </div>

            {/* Emoji selector */}
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-2">
                Choose an emoji
              </label>
              <div className="grid grid-cols-6 gap-2">
                {EMOJI_OPTIONS.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => setSelectedEmoji(emoji)}
                    className={`p-3 text-2xl rounded-lg border-2 transition-all hover:scale-105 ${
                      selectedEmoji === emoji
                        ? 'border-green-500 bg-green-500/10'
                        : 'border-neutral-700 bg-neutral-800'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* Color picker */}
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-2">
                Choose a color
              </label>
              <div className="grid grid-cols-8 gap-2">
                {COLOR_OPTIONS.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-10 h-10 rounded-lg border-2 transition-all hover:scale-105 ${
                      selectedColor === color
                        ? 'border-neutral-100 scale-110'
                        : 'border-neutral-700'
                    }`}
                    style={{ backgroundColor: color }}
                  />
                ))}
              </div>
            </div>

            {/* Goal type */}
            <div>
              <label className="block text-sm font-medium text-neutral-300 mb-2">
                Goal type
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => setGoalType('daily')}
                  className={`flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all ${
                    goalType === 'daily'
                      ? 'bg-green-500 border-green-400 text-neutral-900'
                      : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700'
                  }`}
                >
                  Daily
                </button>
                <button
                  onClick={() => setGoalType('weekly')}
                  className={`flex-1 py-3 px-4 rounded-xl border-2 font-medium transition-all ${
                    goalType === 'weekly'
                      ? 'bg-green-500 border-green-400 text-neutral-900'
                      : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:bg-neutral-700'
                  }`}
                >
                  Weekly
                </button>
              </div>
            </div>

            {/* Preview */}
            {habitName && (
              <div>
                <label className="block text-sm font-medium text-neutral-300 mb-2">
                  Preview
                </label>
                <div
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 font-medium"
                  style={{
                    backgroundColor: `${selectedColor}20`,
                    borderColor: selectedColor,
                    color: selectedColor,
                  }}
                >
                  <span className="text-xl">{selectedEmoji}</span>
                  <span>{habitName}</span>
                </div>
              </div>
            )}
          </div>

          {/* Actions */}
          <div className="flex flex-col gap-3 mt-8">
            <button
              onClick={handleCreateHabit}
              disabled={!habitName.trim()}
              className="neo-btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Create habit
            </button>
            <button
              onClick={handleSkip}
              className="text-neutral-400 hover:text-neutral-300 text-sm transition-colors"
            >
              Skip for now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
