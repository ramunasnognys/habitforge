'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  isSameMonth,
  isToday,
  addMonths,
  subMonths,
  isSameDay,
  startOfDay,
} from 'date-fns';
import { useHabitStore } from '@/lib/store';

interface CalendarProps {
  onSelectDate?: (date: Date) => void;
}

export function Calendar({ onSelectDate }: CalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const { habits } = useHabitStore();

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });

  const days = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const getCompletionStatus = (date: Date) => {
    const dayStart = startOfDay(date);
    
    if (habits.length === 0) return 'empty';
    
    let completed = 0;
    let total = 0;

    habits.forEach((habit) => {
      total++;
      const hasCompletion = habit.completions.some((completion) =>
        isSameDay(new Date(completion), dayStart)
      );
      if (hasCompletion) completed++;
    });

    if (completed === 0) return 'empty';
    if (completed === total) return 'complete';
    return 'partial';
  };

  const getDotColor = (status: string) => {
    switch (status) {
      case 'complete':
        return 'bg-green-500';
      case 'partial':
        return 'bg-yellow-500';
      default:
        return 'bg-transparent';
    }
  };

  const handlePrevMonth = () => {
    setCurrentMonth(subMonths(currentMonth, 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const handleDayClick = (date: Date) => {
    onSelectDate?.(date);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <button
          onClick={handlePrevMonth}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        
        <h2 className="text-xl font-semibold">
          {format(currentMonth, 'MMMM yyyy')}
        </h2>
        
        <button
          onClick={handleNextMonth}
          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-2 mb-2">
        {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
          <div
            key={day}
            className="text-center text-sm font-medium text-gray-600 dark:text-gray-400 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-2">
        {days.map((day, index) => {
          const status = getCompletionStatus(day);
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isTodayDate = isToday(day);

          return (
            <button
              key={index}
              onClick={() => handleDayClick(day)}
              className={`
                relative aspect-square p-2 rounded-lg transition-all
                ${isCurrentMonth ? 'text-gray-900 dark:text-gray-100' : 'text-gray-400 dark:text-gray-600'}
                ${isTodayDate ? 'bg-blue-100 dark:bg-blue-900 ring-2 ring-blue-500' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}
                ${!isCurrentMonth && 'opacity-50'}
              `}
            >
              <div className="flex flex-col items-center justify-center h-full">
                <span className={`text-sm ${isTodayDate ? 'font-bold' : ''}`}>
                  {format(day, 'd')}
                </span>
                
                {/* Completion indicator dot */}
                {isCurrentMonth && status !== 'empty' && (
                  <div className="flex gap-0.5 mt-1">
                    <div
                      className={`w-1.5 h-1.5 rounded-full ${getDotColor(status)}`}
                    />
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-4 mt-6 text-sm text-gray-600 dark:text-gray-400">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-500" />
          <span>All done</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-yellow-500" />
          <span>Partial</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full border border-gray-300 dark:border-gray-600" />
          <span>None</span>
        </div>
      </div>
    </div>
  );
}
