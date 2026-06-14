import React, { useState } from 'react';
import { FiBookOpen, FiClock, FiTag, FiChevronDown, FiChevronUp, FiFileText, FiArrowRight } from 'react-icons/fi';

const SummaryCard = ({ doc, onView }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="glass rounded-2xl border border-slate-200/55 dark:border-slate-800/80 shadow-sm overflow-hidden transition-all hover:shadow-md">
      
      {/* Summary Header summary toggle */}
      <div 
        onClick={() => setIsExpanded(prev => !prev)}
        className="p-5 flex items-center justify-between cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-all select-none"
      >
        <div className="flex items-center gap-3.5 max-w-[85%]">
          <div className="p-2.5 bg-slate-100 dark:bg-slate-800 text-brand-blue rounded-xl">
            <FiBookOpen className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-850 dark:text-slate-200 truncate">
              Executive Summary: {doc.name}
            </h4>
            <div className="flex items-center gap-2 mt-0.5 text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
              <span>{doc.type} Ingest</span>
              <span>•</span>
              <span className="flex items-center gap-1"><FiClock className="w-3 h-3" /> Gen: {doc.uploadDate}</span>
            </div>
          </div>
        </div>

        <div className="text-slate-450 dark:text-slate-500">
          {isExpanded ? <FiChevronUp className="w-5 h-5" /> : <FiChevronDown className="w-5 h-5" />}
        </div>
      </div>

      {/* Accordion Body details */}
      <div className={`
        border-slate-100 dark:border-slate-850 transition-all duration-300 overflow-hidden
        ${isExpanded ? 'border-t max-h-[1000px] p-5 opacity-100 bg-slate-50/20 dark:bg-slate-900/10' : 'max-h-0 opacity-0'}
      `}>
        <div className="space-y-4">
          
          {/* Executive overview paragraph */}
          <div>
            <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1">
              Executive Overview
            </label>
            <p className="text-xs text-slate-700 dark:text-slate-350 leading-relaxed font-medium">
              {doc.summary}
            </p>
          </div>

          {/* Key Bullet Takeaways */}
          {doc.keyPoints && doc.keyPoints.length > 0 && (
            <div>
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1.5">
                Key Action Points & Takeaways
              </label>
              <ul className="space-y-1.5 pl-1">
                {doc.keyPoints.map((pt, idx) => (
                  <li key={idx} className="text-xs text-slate-600 dark:text-slate-400 flex items-start gap-2 leading-relaxed">
                    <span className="text-brand-blue font-bold mt-0.5">•</span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Important sections indices */}
          {doc.importantSections && doc.importantSections.length > 0 && (
            <div>
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 block mb-1.5">
                Key Document Segments
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {doc.importantSections.map((sec, idx) => (
                  <div key={idx} className="p-2.5 bg-white dark:bg-slate-900 border border-slate-150/40 dark:border-slate-850/40 rounded-xl flex flex-col justify-between">
                    <span className="text-[9px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">
                      {typeof sec === 'string' ? `Section ${idx + 1}` : sec.title}
                    </span>
                    <p className="text-[10.5px] text-slate-500 dark:text-slate-400 line-clamp-1 mt-0.5">
                      {typeof sec === 'string' ? sec : sec.text}
                    </p>
                    {sec.page && (
                      <span className="text-[8px] text-brand-blue font-bold font-mono mt-1 text-right block">
                        Page {sec.page}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Related documents tags and links */}
          <div className="pt-3 border-t border-slate-100 dark:border-slate-850 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1">
              {doc.tags.map(tag => (
                <span key={tag} className="text-[9px] px-1.5 py-0.2 font-semibold text-brand-blue bg-brand-blue/5 rounded border border-brand-blue/10">
                  #{tag}
                </span>
              ))}
            </div>

            {onView && (
              <button
                onClick={() => onView(doc)}
                className="flex items-center gap-1 text-[10.5px] font-bold text-brand-indigo hover:text-brand-blue transition-colors"
              >
                Inspect Source Document
                <FiArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default SummaryCard;
