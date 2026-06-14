import React from 'react';
import { FiPlus, FiMessageSquare, FiCompass } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import ChatWindow from '../components/ChatWindow';

const AIAssistant = () => {
  const { 
    webThreadsList, activeWebThread, setActiveWebThread, createNewWebThread, currentUser 
  } = useApp();

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="border-b border-slate-200/60 dark:border-slate-850 pb-4">
        <h2 className="text-xl font-bold font-display text-slate-850 dark:text-white leading-none">
          AI Assistant Console
        </h2>
        <p className="text-xs text-slate-450 dark:text-slate-500 font-semibold mt-1">
          Conversational RAG interface for company documents and guides. Active permissions: **{currentUser.team} team**.
        </p>
      </div>

      {/* Main split UI layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 items-start">
        
        {/* Left column: chat history threads list */}
        <div className="lg:col-span-1 glass p-4 rounded-2xl border border-slate-200/55 dark:border-slate-800/80 shadow-sm flex flex-col gap-4">
          
          <button
            onClick={createNewWebThread}
            className="w-full flex items-center justify-center gap-2 py-2 bg-brand-blue hover:bg-blue-700 text-white rounded-xl text-xs font-bold tracking-wide shadow shadow-brand-blue/10 transition-colors"
          >
            <FiPlus className="w-4.5 h-4.5" />
            New Chat Session
          </button>

          <div className="border-t border-slate-100 dark:border-slate-800/60 pt-3">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-2 px-1">
              Conversations History
            </span>

            <div className="space-y-1 max-h-[360px] overflow-y-auto pr-1">
              {webThreadsList.map(thread => (
                <button
                  key={thread.id}
                  onClick={() => setActiveWebThread(thread.id)}
                  className={`
                    w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs text-left transition-all
                    ${activeWebThread === thread.id
                      ? 'bg-slate-100 dark:bg-slate-800 text-brand-blue font-bold shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-850'}
                  `}
                >
                  <FiMessageSquare className="w-4 h-4 flex-shrink-0 text-slate-400" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold leading-tight">{thread.title}</p>
                    <span className="text-[8.5px] text-slate-400 dark:text-slate-500 font-medium block mt-0.5">{thread.date}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right column: Chat active dialog window */}
        <div className="lg:col-span-3">
          <ChatWindow />
        </div>

      </div>

    </div>
  );
};

export default AIAssistant;
