import React from 'react';

const AnalyticsCard = ({ title, subtitle, children, action }) => {
  return (
    <div className="glass p-5 rounded-2xl flex flex-col hover:border-slate-300 dark:hover:border-slate-700/80 transition-all duration-200 shadow-sm border border-slate-200/55 dark:border-slate-800/80">
      {/* Card Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800/50">
        <div>
          <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 font-display uppercase tracking-wider">
            {title}
          </h3>
          {subtitle && (
            <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
        {action && (
          <div className="flex items-center gap-2">
            {action}
          </div>
        )}
      </div>

      {/* Card Content Slot */}
      <div className="flex-1 w-full mt-4 flex items-center justify-center min-h-[260px]">
        {children}
      </div>
    </div>
  );
};

export default AnalyticsCard;
