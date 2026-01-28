'use client';

import { Plus } from 'lucide-react';

interface AddHabitButtonProps {
  onAdd: () => void;
}

export default function AddHabitButton({ onAdd }: AddHabitButtonProps) {
  return (
    <button
      onClick={onAdd}
      className="fixed bottom-6 right-6 z-40 group"
      aria-label="Add new habit"
    >
      <div className="relative">
        {/* Animated background glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-red-600 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity" />
        
        {/* Main button */}
        <div className="relative bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-full p-4 shadow-lg transform transition-all duration-200 group-hover:scale-110 group-active:scale-95">
          <Plus className="w-6 h-6" />
        </div>
      </div>

      {/* Tooltip */}
      <div className="absolute bottom-full right-0 mb-2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="bg-gray-900 text-white text-sm px-3 py-1.5 rounded-lg whitespace-nowrap shadow-lg">
          Add New Habit
        </div>
      </div>
    </button>
  );
}
