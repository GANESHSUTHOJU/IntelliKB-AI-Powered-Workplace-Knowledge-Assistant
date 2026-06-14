import React from 'react';
import { FiInbox } from 'react-icons/fi';

const EmptyState = ({ 
  icon: Icon = FiInbox, 
  title = "No data found", 
  description = "There are no records matching your criteria or no files have been uploaded yet.", 
  action 
}) => {
  return (
    <div className="flex flex-col items-center justify-center text-center p-8 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/10 min-h-[300px]">
      <div className="p-4 bg-slate-100 dark:bg-slate-800 rounded-full text-slate-400 dark:text-slate-500 mb-4 inline-flex">
        <Icon className="w-8 h-8" />
      </div>
      
      <h3 className="text-sm font-bold text-slate-700 dark:text-slate-300 font-display uppercase tracking-wider">
        {title}
      </h3>
      <p className="text-xs text-slate-400 dark:text-slate-500 max-w-sm mt-1 mb-5 leading-normal">
        {description}
      </p>

      {action && (
        <div className="inline-flex">
          {action}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
