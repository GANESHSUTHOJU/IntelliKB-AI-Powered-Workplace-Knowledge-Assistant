import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiTag, FiSearch, FiSliders, FiFileText } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import TagCard from '../components/TagCard';
import EmptyState from '../components/EmptyState';

const Tags = () => {
  const { documents } = useApp();
  const [queryVal, setQueryVal] = useState('');
  const navigate = useNavigate();

  // 1. Calculate tag occurrences dynamically
  const tagDataMap = {};
  documents.forEach(doc => {
    doc.tags.forEach(tag => {
      if (!tagDataMap[tag]) {
        tagDataMap[tag] = {
          count: 0,
          docs: []
        };
      }
      tagDataMap[tag].count += 1;
      tagDataMap[tag].docs.push(doc);
    });
  });

  const sortedTags = Object.entries(tagDataMap)
    .map(([tag, data]) => ({ tag, ...data }))
    .sort((a, b) => b.count - a.count);

  // Filter tags based on queryVal search
  const filteredTags = sortedTags.filter(item => 
    item.tag.toLowerCase().includes(queryVal.toLowerCase())
  );

  const handleSelectTag = (tag) => {
    // Redirect to documents tab with tag filter
    navigate(`/documents?id=&query=${tag}`);
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-850 pb-4">
        <div>
          <h2 className="text-xl font-bold font-display text-slate-850 dark:text-white leading-none">
            Topic Tags & Category Clusters
          </h2>
          <p className="text-xs text-slate-450 dark:text-slate-500 font-semibold mt-1">
            Auto-extracted semantic tag clusters indexing our workplace knowledge database.
          </p>
        </div>

        {/* Local Search Input */}
        <div className="relative w-full sm:max-w-xs">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={queryVal}
            onChange={(e) => setQueryVal(e.target.value)}
            placeholder="Search tags..."
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-800 dark:focus:bg-slate-950 dark:focus:border-brand-blue"
          />
        </div>
      </div>

      {/* Visual Topic Clusters Cloud */}
      <div className="glass p-6 rounded-2xl border border-slate-200/55 dark:border-slate-850 bg-white dark:bg-slate-900/60 shadow-sm">
        <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-4">
          Visual Semantic Tag Cloud
        </span>
        
        <div className="flex flex-wrap items-center justify-center gap-3.5 py-4 max-w-3xl mx-auto">
          {sortedTags.map((item, idx) => {
            // Compute scaling sizes based on occurrences
            const sizeVal = item.count > 10 ? 'text-lg font-extrabold' : item.count > 5 ? 'text-sm font-bold' : 'text-xs font-medium';
            const bgClass = idx % 3 === 0 ? 'bg-brand-blue/5 text-brand-blue border-brand-blue/10' : idx % 3 === 1 ? 'bg-indigo-500/5 text-indigo-500 border-indigo-500/10' : 'bg-emerald-500/5 text-emerald-500 border-emerald-500/10';

            return (
              <button
                key={item.tag}
                onClick={() => handleSelectTag(item.tag)}
                className={`
                  px-3 py-1.5 rounded-full border transition-all hover:scale-[1.03] ${sizeVal} ${bgClass}
                `}
              >
                #{item.tag}
                <span className="text-[9px] opacity-70 ml-1 bg-white/60 dark:bg-slate-900/40 px-1 py-0.2 rounded-full border">
                  {item.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tags Cards Grid */}
      {filteredTags.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTags.map(item => (
            <TagCard
              key={item.tag}
              tag={item.tag}
              count={item.count}
              relatedDocs={item.docs}
              onSelect={handleSelectTag}
            />
          ))}
        </div>
      ) : (
        <EmptyState 
          icon={FiTag}
          title="No Tags Match Search"
          description="Try querying standard terms like 'HR', 'Finance', 'Engineering', or 'Security'."
          action={
            <button 
              onClick={() => setQueryVal('')}
              className="px-4 py-2 bg-slate-100 dark:bg-slate-800 text-xs font-bold text-slate-700 dark:text-slate-350 rounded-xl border border-slate-200/50 dark:border-slate-750"
            >
              Reset Filters
            </button>
          }
        />
      )}

    </div>
  );
};

export default Tags;
