import React from 'react';

const LoadingSkeleton = ({ type = 'grid', count = 3 }) => {
  const items = Array.from({ length: count });

  // Shimmer grid cards
  if (type === 'grid') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map((_, idx) => (
          <div key={idx} className="glass p-5 rounded-2xl h-[210px] flex flex-col justify-between border border-slate-200/40 dark:border-slate-800/40 overflow-hidden relative">
            <div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl animate-shimmer" />
                <div className="flex-1 space-y-2">
                  <div className="w-2/3 h-3 rounded animate-shimmer" />
                  <div className="w-1/3 h-2.5 rounded animate-shimmer" />
                </div>
              </div>
              <div className="space-y-2 mt-4">
                <div className="w-full h-3 rounded animate-shimmer" />
                <div className="w-5/6 h-3 rounded animate-shimmer" />
                <div className="w-2/3 h-3 rounded animate-shimmer" />
              </div>
            </div>
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/50 pt-3 mt-4">
              <div className="flex gap-1.5 w-1/2">
                <div className="w-10 h-3.5 rounded animate-shimmer" />
                <div className="w-12 h-3.5 rounded animate-shimmer" />
              </div>
              <div className="w-12 h-3 rounded animate-shimmer" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Shimmer list tables
  if (type === 'table') {
    return (
      <div className="w-full overflow-hidden border border-slate-200/60 dark:border-slate-800/60 rounded-xl bg-white dark:bg-slate-900">
        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {items.map((_, idx) => (
            <div key={idx} className="flex items-center justify-between p-4 gap-4">
              <div className="flex items-center gap-3 w-1/4">
                <div className="w-8 h-8 rounded-lg animate-shimmer flex-shrink-0" />
                <div className="w-3/4 h-3 rounded animate-shimmer" />
              </div>
              <div className="w-20 h-4.5 rounded animate-shimmer" />
              <div className="w-24 h-3 rounded animate-shimmer" />
              <div className="w-32 h-4 rounded animate-shimmer" />
              <div className="w-40 h-3 rounded animate-shimmer truncate hidden md:block" />
              <div className="w-16 h-4 rounded animate-shimmer" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // Simple lists (threads / notifications)
  return (
    <div className="space-y-3">
      {items.map((_, idx) => (
        <div key={idx} className="flex items-start gap-3 p-3 border border-slate-150 dark:border-slate-800/40 rounded-xl">
          <div className="w-8 h-8 rounded-full animate-shimmer flex-shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="w-1/3 h-3 rounded animate-shimmer" />
            <div className="w-full h-2.5 rounded animate-shimmer" />
            <div className="w-5/6 h-2.5 rounded animate-shimmer" />
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
