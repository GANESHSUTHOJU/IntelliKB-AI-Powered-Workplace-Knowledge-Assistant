import React from 'react';
import { FiTag, FiFileText } from 'react-icons/fi';

const TagCard = ({ tag, count, relatedDocs = [], onSelect }) => {
  return (
    <div 
      onClick={() => onSelect && onSelect(tag)}
      className="glass p-5 rounded-2xl flex flex-col justify-between hover:border-brand-blue border border-slate-200/55 dark:border-slate-800/80 shadow-sm transition-all hover:scale-[1.01] cursor-pointer"
    >
      <div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-brand-blue/5 text-brand-blue rounded-xl">
              <FiTag className="w-4.5 h-4.5" />
            </div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wide">
              {tag}
            </h4>
          </div>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
            {count} {count === 1 ? 'Doc' : 'Docs'}
          </span>
        </div>

        <p className="mt-3.5 text-[10.5px] text-slate-450 dark:text-slate-500 font-semibold uppercase tracking-wider">
          Key Associations
        </p>

        <div className="mt-2 space-y-1.5">
          {relatedDocs.slice(0, 3).map(doc => (
            <div 
              key={doc.id}
              className="flex items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400 font-medium truncate"
            >
              <FiFileText className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
              <span className="truncate">{doc.name}</span>
            </div>
          ))}
          {relatedDocs.length > 3 && (
            <span className="text-[9.5px] text-brand-blue font-bold block mt-1">
              +{relatedDocs.length - 3} more files...
            </span>
          )}
        </div>
      </div>
      
      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/50 text-[10px] text-right font-bold text-slate-400 group-hover:text-brand-blue transition-colors">
        Filter by Tag
      </div>
    </div>
  );
};

export default TagCard;
