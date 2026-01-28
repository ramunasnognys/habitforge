import React from 'react';

export function SkeletonCard() {
  return (
    <div className="neo-card p-5">
      <div className="skeleton h-4 w-20 mb-2"></div>
      <div className="skeleton h-8 w-16"></div>
    </div>
  );
}

export function SkeletonRow() {
  return (
    <div className="flex items-center gap-4 p-4 neo-card">
      <div className="skeleton h-12 w-12 rounded-full flex-shrink-0"></div>
      <div className="flex-1 space-y-2">
        <div className="skeleton h-4 w-32"></div>
        <div className="skeleton h-3 w-48"></div>
      </div>
      <div className="skeleton h-8 w-16 rounded-full"></div>
    </div>
  );
}

export function SkeletonText({ width = 'full' }: { width?: 'full' | 'half' | 'third' }) {
  const widthClass = {
    full: 'w-full',
    half: 'w-1/2',
    third: 'w-1/3',
  }[width];

  return <div className={`skeleton h-4 ${widthClass}`}></div>;
}
