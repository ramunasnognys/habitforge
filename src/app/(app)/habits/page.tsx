'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useHabitStore } from '@/lib/store';
import { Habit } from '@/types/habit';

export default function HabitsPage() {
  const { habits, deleteHabit, archiveHabit, getStreak } = useHabitStore();
  const [filter, setFilter] = useState<'all' | 'active' | 'archived'>('active');
  const [menuOpen, setMenuOpen] = useState<string | null>(null);

  const filteredHabits = habits.filter((habit) => {
    if (filter === 'all') return true;
    if (filter === 'active') return !habit.archived;
    if (filter === 'archived') return habit.archived;
    return true;
  });

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this habit? This cannot be undone.')) {
      deleteHabit(id);
      setMenuOpen(null);
    }
  };

  const handleArchive = (id: string) => {
    archiveHabit(id);
    setMenuOpen(null);
  };

  const getFrequencyLabel = (habit: Habit) => {
    if (habit.frequency === 'daily') return 'Daily';
    if (habit.frequency === 'weekly') return 'Weekly';
    return 'Custom';
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">My Habits</h1>
        <Link href="/habits/new" className="neo-btn-primary">
          + New Habit
        </Link>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-3 mb-8">
        {(['all', 'active', 'archived'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg border-2 font-medium capitalize transition-all ${
              filter === f
                ? 'bg-green-500 border-green-400 text-neutral-900'
                : 'bg-neutral-800 border-neutral-700 text-neutral-300 hover:border-neutral-600'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Empty State */}
      {filteredHabits.length === 0 && (
        <div className="neo-card p-12 text-center">
          <div className="text-6xl mb-4">📝</div>
          <h2 className="text-2xl font-semibold mb-2 text-neutral-300">
            No habits yet. Create your first one!
          </h2>
          <p className="text-neutral-500 mb-6">
            Start building better habits today
          </p>
          <Link href="/habits/new" className="neo-btn-primary inline-block">
            Create Habit
          </Link>
        </div>
      )}

      {/* Desktop Table View */}
      <div className="hidden md:block">
        {filteredHabits.length > 0 && (
          <div className="neo-card overflow-hidden">
            <table className="w-full">
              <thead className="border-b-2 border-neutral-700">
                <tr className="text-left">
                  <th className="px-6 py-4 font-semibold text-neutral-400">Habit</th>
                  <th className="px-6 py-4 font-semibold text-neutral-400">Frequency</th>
                  <th className="px-6 py-4 font-semibold text-neutral-400">Streak</th>
                  <th className="px-6 py-4 font-semibold text-neutral-400"></th>
                </tr>
              </thead>
              <tbody>
                {filteredHabits.map((habit) => {
                  const streak = getStreak(habit.id);
                  return (
                    <tr
                      key={habit.id}
                      className="border-b border-neutral-800 hover:bg-neutral-800/50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <Link href={`/habits/${habit.id}`} className="flex items-center gap-3">
                          <div
                            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl border-2"
                            style={{
                              backgroundColor: habit.color + '20',
                              borderColor: habit.color,
                            }}
                          >
                            {habit.emoji}
                          </div>
                          <span className="font-semibold text-lg">{habit.name}</span>
                        </Link>
                      </td>
                      <td className="px-6 py-4">
                        <span className="habit-chip">{getFrequencyLabel(habit)}</span>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-lg font-semibold">
                          {streak > 0 && '🔥'} {streak} {streak === 1 ? 'day' : 'days'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right relative">
                        <button
                          onClick={() => setMenuOpen(menuOpen === habit.id ? null : habit.id)}
                          className="p-2 hover:bg-neutral-700 rounded-lg transition-colors"
                        >
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                          </svg>
                        </button>
                        {menuOpen === habit.id && (
                          <div className="absolute right-0 mt-2 w-48 neo-card p-2 z-10">
                            <Link
                              href={`/habits/${habit.id}`}
                              className="block px-4 py-2 hover:bg-neutral-800 rounded-lg transition-colors"
                            >
                              Edit
                            </Link>
                            {!habit.archived && (
                              <button
                                onClick={() => handleArchive(habit.id)}
                                className="w-full text-left px-4 py-2 hover:bg-neutral-800 rounded-lg transition-colors text-yellow-400"
                              >
                                Archive
                              </button>
                            )}
                            <button
                              onClick={() => handleDelete(habit.id)}
                              className="w-full text-left px-4 py-2 hover:bg-neutral-800 rounded-lg transition-colors text-red-400"
                            >
                              Delete
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Mobile Card View */}
      <div className="md:hidden grid gap-4">
        {filteredHabits.map((habit) => {
          const streak = getStreak(habit.id);
          return (
            <div key={habit.id} className="neo-card p-4 relative">
              <Link href={`/habits/${habit.id}`} className="block mb-3">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl border-2"
                    style={{
                      backgroundColor: habit.color + '20',
                      borderColor: habit.color,
                    }}
                  >
                    {habit.emoji}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-lg mb-1">{habit.name}</h3>
                    <span className="habit-chip text-xs">{getFrequencyLabel(habit)}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-lg font-semibold">
                  {streak > 0 && '🔥'}
                  <span>
                    {streak} {streak === 1 ? 'day' : 'days'} streak
                  </span>
                </div>
              </Link>
              <button
                onClick={() => setMenuOpen(menuOpen === habit.id ? null : habit.id)}
                className="absolute top-4 right-4 p-2 hover:bg-neutral-800 rounded-lg transition-colors"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 6a2 2 0 110-4 2 2 0 010 4zM10 12a2 2 0 110-4 2 2 0 010 4zM10 18a2 2 0 110-4 2 2 0 010 4z" />
                </svg>
              </button>
              {menuOpen === habit.id && (
                <div className="absolute right-4 top-14 w-48 neo-card p-2 z-10">
                  <Link
                    href={`/habits/${habit.id}`}
                    className="block px-4 py-2 hover:bg-neutral-800 rounded-lg transition-colors"
                  >
                    Edit
                  </Link>
                  {!habit.archived && (
                    <button
                      onClick={() => handleArchive(habit.id)}
                      className="w-full text-left px-4 py-2 hover:bg-neutral-800 rounded-lg transition-colors text-yellow-400"
                    >
                      Archive
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(habit.id)}
                    className="w-full text-left px-4 py-2 hover:bg-neutral-800 rounded-lg transition-colors text-red-400"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
