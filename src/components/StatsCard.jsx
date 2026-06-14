import React from 'react';
import { FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const StatsCard = ({ title, value, icon: Icon, change, changeType, sparklineData = [10, 15, 8, 22, 14, 25, 20] }) => {
  const isPositive = changeType === 'positive';
  const isNegative = changeType === 'negative';

  // Generate simple SVG path from array of points
  const generateSparkline = (data) => {
    if (!data || data.length === 0) return '';
    const width = 80;
    const height = 24;
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    
    return data
      .map((val, index) => {
        const x = (index / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height + 2; // offset padding
        return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
      })
      .join(' ');
  };

  return (
    <div className="glass p-5 rounded-2xl flex flex-col justify-between hover:translate-y-[-2px] transition-all duration-200 shadow-sm border border-slate-200/55 dark:border-slate-800/80">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
          {title}
        </span>
        <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-slate-600 dark:text-slate-300">
          <Icon className="w-4.5 h-4.5" />
        </div>
      </div>

      <div className="mt-4 flex items-end justify-between">
        <div>
          <h4 className="text-2xl font-bold font-display text-slate-900 dark:text-white tracking-tight leading-none">
            {value}
          </h4>
          
          <div className="flex items-center gap-1.5 mt-2">
            {change && (
              <span className={`
                flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full
                ${isPositive ? 'bg-emerald-500/10 text-emerald-500' : ''}
                ${isNegative ? 'bg-red-500/10 text-red-500' : ''}
                ${changeType === 'neutral' ? 'bg-slate-500/10 text-slate-500' : ''}
              `}>
                {isPositive && <FiTrendingUp className="w-2.5 h-2.5" />}
                {isNegative && <FiTrendingDown className="w-2.5 h-2.5" />}
                {change}
              </span>
            )}
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">
              vs last month
            </span>
          </div>
        </div>

        {/* Small SVG Sparkline */}
        <div className="w-20 h-8 flex items-center justify-end">
          <svg className="w-20 h-6 overflow-visible">
            <path
              d={generateSparkline(sparklineData)}
              fill="none"
              stroke={isPositive ? '#22C55E' : isNegative ? '#EF4444' : '#2563EB'}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
};

export default StatsCard;
