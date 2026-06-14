import React, { useState } from 'react';
import { FiCpu, FiUser, FiInfo, FiChevronDown, FiChevronRight, FiFileText } from 'react-icons/fi';

const MessageBubble = ({ msg, onSuggestedQuestionClick }) => {
  const isAssistant = msg.role === 'assistant';
  const [showCitationDetails, setShowCitationDetails] = useState(false);

  const getConfidenceColor = (confStr) => {
    if (!confStr) return 'text-slate-400';
    const val = parseInt(confStr.replace('%', ''));
    if (val >= 90) return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
    if (val >= 75) return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
    return 'bg-red-500/10 text-red-500 border-red-500/20';
  };

  return (
    <div className={`flex items-start gap-4 ${isAssistant ? '' : 'flex-row-reverse'}`}>
      
      {/* Role Avatar */}
      <div className={`
        w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border
        ${isAssistant 
          ? 'bg-gradient-to-tr from-brand-blue to-indigo-600 text-white border-brand-blue/10' 
          : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700/80'}
      `}>
        {isAssistant ? <FiCpu className="w-4 h-4" /> : <FiUser className="w-4 h-4" />}
      </div>

      {/* Bubble Message Contents */}
      <div className="flex flex-col max-w-[80%] space-y-1.5">
        
        {/* Username/Role Header */}
        <div className={`flex items-center gap-2 ${isAssistant ? '' : 'flex-row-reverse'}`}>
          <span className="text-xs font-bold text-slate-800 dark:text-white">
            {isAssistant ? 'IntelliKB AI Core' : 'You'}
          </span>
          <span className="text-[9px] text-slate-400 dark:text-slate-500">
            {msg.timestamp}
          </span>
          {isAssistant && msg.confidence && (
            <span className={`px-1.5 py-0.2 rounded font-bold text-[8.5px] border ${getConfidenceColor(msg.confidence)}`}>
              Confidence: {msg.confidence}
            </span>
          )}
        </div>

        {/* Text Body Card */}
        <div className={`
          px-4 py-3 rounded-2xl text-xs leading-relaxed border shadow-sm
          ${isAssistant 
            ? 'bg-white dark:bg-slate-900 border-slate-200/80 dark:border-slate-800/80 text-slate-700 dark:text-slate-300' 
            : 'bg-brand-blue text-white border-brand-blue shadow-brand-blue/5 rounded-tr-none'}
        `}>
          <p className="whitespace-pre-line">{msg.content}</p>
        </div>

        {/* AI Citations Attachment Panel */}
        {isAssistant && msg.source && msg.source !== 'N/A' && (
          <div className="glass border border-slate-200/50 dark:border-slate-800/50 rounded-xl overflow-hidden shadow-sm">
            <button
              onClick={() => setShowCitationDetails(prev => !prev)}
              className="w-full flex items-center justify-between px-3 py-2 text-[10px] font-bold uppercase tracking-wider text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800 text-left transition-colors"
            >
              <div className="flex items-center gap-1.5">
                <FiFileText className="w-3.5 h-3.5 text-brand-blue" />
                <span>Verified Source: <span className="font-mono text-brand-indigo font-bold">{msg.source}</span> {msg.page && `(Page ${msg.page})`}</span>
              </div>
              {showCitationDetails ? <FiChevronDown className="w-3 h-3" /> : <FiChevronRight className="w-3 h-3" />}
            </button>

            {showCitationDetails && (
              <div className="px-3 pb-3 pt-2 bg-slate-50/50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800/40 text-[11px] text-slate-500 dark:text-slate-400 leading-normal">
                <span className="font-bold text-[9px] uppercase tracking-wider text-slate-400 block mb-1">Retrieved Context Snippet:</span>
                <p className="italic font-mono bg-white dark:bg-slate-900 p-2 rounded border border-slate-150/40 dark:border-slate-850/40">
                  "{msg.context}"
                </p>
              </div>
            )}
          </div>
        )}

        {/* AI Suggested Question Pills */}
        {isAssistant && msg.suggestedQuestions && msg.suggestedQuestions.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mt-2">
            {msg.suggestedQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => onSuggestedQuestionClick && onSuggestedQuestionClick(q)}
                className="text-[9.5px] font-semibold text-brand-blue hover:text-brand-indigo dark:hover:text-blue-400 bg-brand-blue/5 hover:bg-brand-blue/10 border border-brand-blue/10 rounded-full px-3 py-1 text-left transition-all max-w-[280px] truncate"
              >
                {q}
              </button>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default MessageBubble;
