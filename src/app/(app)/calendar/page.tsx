'use client';

import { useState } from 'react';
import { useHabitStore } from '@/lib/store';
import {
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isSameDay,
  addMonths,
  subMonths,
  startOfWeek,
  endOfWeek,
  isToday,
} from 'date-fns';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

export default function CalendarPage() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const habits = useHabitStore((state) => state.habits.filter(h => !h.archived));
  const completions = useHabitStore((state) => state.completions);
  const toggleCompletion = useHabitStore((state) => state.toggleCompletion);

  // Get all days for the calendar grid (includes padding days)
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  // Get completions for a specific date
  const getDateCompletions = (date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return completions.filter(c => c.date === dateStr && c.completed);
  };

  // Calculate completion status for a day
  const getDayStatus = (date: Date) => {
    const dateCompletions = getDateCompletions(date);
    if (habits.length === 0) return 'empty';
    if (dateCompletions.length === habits.length) return 'completed';
    if (dateCompletions.length > 0) return 'partial';
    return 'none';
  };

  // Check if habit is completed on selected date
  const isHabitCompleted = (habitId: string, date: Date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const completion = completions.find(c => c.habitId === habitId && c.date === dateStr);
    return completion?.completed || false;
  };

  // Handle habit toggle in side panel
  const handleHabitToggle = (habitId: string) => {
    if (!selectedDate) return;
    const dateStr = format(selectedDate, 'yyyy-MM-dd');
    toggleCompletion(habitId, dateStr);
  };

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="min-h-screen bg-neutral-950 p-4 md:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-4xl font-bold text-neutral-50">Calendar</h1>
          </div>
          
          {/* Month Navigation */}
          <div className="flex items-center gap-4 mt-6">
            <button
              onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
              className="neo-btn-secondary p-2"
              aria-label="Previous month"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            
            <h2 className="text-2xl font-semibold text-neutral-200 min-w-[200px] text-center">
              {format(currentMonth, 'MMMM yyyy')}
            </h2>
            
            <button
              onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
              className="neo-btn-secondary p-2"
              aria-label="Next month"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Desktop: Calendar Grid */}
        <div className="hidden md:block">
          <div className="neo-card p-6">
            {/* Week day headers */}
            <div className="grid grid-cols-7 gap-2 mb-4">
              {weekDays.map(day => (
                <div key={day} className="text-center text-sm font-semibold text-neutral-400">
                  {day}
                </div>
              ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-2">
              {calendarDays.map((day, index) => {
                const status = getDayStatus(day);
                const dayCompletions = getDateCompletions(day);
                const isCurrentMonth = day.getMonth() === currentMonth.getMonth();
                const isTodayDate = isToday(day);

                return (
                  <button
                    key={index}
                    onClick={() => setSelectedDate(day)}
                    className={`
                      aspect-square p-2 rounded-xl border-2 transition-all duration-200
                      flex flex-col items-center justify-between
                      ${!isCurrentMonth ? 'opacity-30' : ''}
                      ${isTodayDate ? 'ring-2 ring-green-500' : ''}
                      ${status === 'completed' ? 'bg-green-500/20 border-green-500/50' : ''}
                      ${status === 'partial' ? 'bg-yellow-500/20 border-yellow-500/50' : 'border-neutral-700'}
                      ${status === 'none' || status === 'empty' ? 'hover:bg-neutral-800' : ''}
                    `}
                  >
                    <span className={`text-sm font-medium ${
                      isTodayDate ? 'text-green-400' : 
                      status === 'completed' ? 'text-green-400' :
                      status === 'partial' ? 'text-yellow-400' :
                      'text-neutral-300'
                    }`}>
                      {format(day, 'd')}
                    </span>

                    {/* Habit dots */}
                    <div className="flex flex-wrap gap-1 justify-center max-w-full">
                      {habits.slice(0, 6).map(habit => {
                        const isCompleted = dayCompletions.some(c => c.habitId === habit.id);
                        return (
                          <div
                            key={habit.id}
                            className={`w-1.5 h-1.5 rounded-full transition-opacity ${
                              isCompleted ? 'opacity-100' : 'opacity-20'
                            }`}
                            style={{ backgroundColor: habit.color }}
                          />
                        );
                      })}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Mobile: Agenda List */}
        <div className="md:hidden space-y-3">
          {eachDayOfInterval({ start: monthStart, end: monthEnd }).map(day => {
            const status = getDayStatus(day);
            const dayCompletions = getDateCompletions(day);
            const isTodayDate = isToday(day);

            return (
              <button
                key={day.toISOString()}
                onClick={() => setSelectedDate(day)}
                className={`
                  w-full neo-card p-4 text-left
                  ${isTodayDate ? 'ring-2 ring-green-500' : ''}
                  ${status === 'completed' ? 'bg-green-500/10' : ''}
                  ${status === 'partial' ? 'bg-yellow-500/10' : ''}
                `}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-semibold text-neutral-200">
                    {format(day, 'EEE, MMM d')}
                  </span>
                  <span className={`text-sm font-medium ${
                    status === 'completed' ? 'text-green-400' :
                    status === 'partial' ? 'text-yellow-400' :
                    'text-neutral-500'
                  }`}>
                    {dayCompletions.length}/{habits.length}
                  </span>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {habits.map(habit => {
                    const isCompleted = dayCompletions.some(c => c.habitId === habit.id);
                    return (
                      <div
                        key={habit.id}
                        className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs ${
                          isCompleted ? 'opacity-100' : 'opacity-40'
                        }`}
                        style={{ 
                          backgroundColor: `${habit.color}20`,
                          borderLeft: `3px solid ${habit.color}`
                        }}
                      >
                        <span>{habit.emoji}</span>
                        <span className="text-neutral-300">{habit.name}</span>
                      </div>
                    );
                  })}
                </div>
              </button>
            );
          })}
        </div>

        {/* Side Panel / Modal */}
        {selectedDate && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
               onClick={() => setSelectedDate(null)}>
            <div className="neo-card max-w-md w-full p-6 max-h-[80vh] overflow-y-auto"
                 onClick={(e) => e.stopPropagation()}>
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-neutral-50">
                  {format(selectedDate, 'EEEE, MMMM d')}
                </h3>
                <button
                  onClick={() => setSelectedDate(null)}
                  className="p-2 hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-neutral-400" />
                </button>
              </div>

              {/* Habits List */}
              <div className="space-y-3 mb-6">
                {habits.map(habit => {
                  const isCompleted = isHabitCompleted(habit.id, selectedDate);
                  return (
                    <label
                      key={habit.id}
                      className="flex items-center gap-3 p-3 rounded-xl bg-neutral-800/50 hover:bg-neutral-800 cursor-pointer transition-colors"
                    >
                      <input
                        type="checkbox"
                        checked={isCompleted}
                        onChange={() => handleHabitToggle(habit.id)}
                        className="w-5 h-5 rounded border-2 border-neutral-600 
                                 checked:bg-green-500 checked:border-green-500 
                                 focus:ring-2 focus:ring-green-500/20 transition-all cursor-pointer"
                        style={{
                          accentColor: habit.color,
                        }}
                      />
                      <span className="text-xl">{habit.emoji}</span>
                      <span className={`flex-1 font-medium ${
                        isCompleted ? 'text-neutral-400 line-through' : 'text-neutral-200'
                      }`}>
                        {habit.name}
                      </span>
                    </label>
                  );
                })}
              </div>

              {/* Notes Field (Placeholder) */}
              <div>
                <label className="block text-sm font-medium text-neutral-400 mb-2">
                  Notes
                </label>
                <textarea
                  placeholder="Add notes for this day (coming soon)..."
                  disabled
                  className="neo-input h-24 resize-none opacity-50 cursor-not-allowed"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
