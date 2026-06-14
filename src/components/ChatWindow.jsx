import React, { useState, useRef, useEffect } from 'react';
import { FiSend, FiLoader, FiCompass, FiAlertCircle } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import MessageBubble from './MessageBubble';

const EMPTY_ARRAY = [];

const ChatWindow = () => {
  const { webChats, activeWebThread, sendWebMessage, currentUser } = useApp();
  const [inputVal, setInputVal] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef(null);

  const activeMessages = webChats[activeWebThread] || EMPTY_ARRAY;

  // Count of messages BEFORE the user's last send — used to detect when reply arrives
  const prevMsgCount = useRef(activeMessages.length);

  // Scroll to bottom whenever messages update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [activeMessages, isLoading]);

  const sendMessage = async (text) => {
    if (!text.trim() || isLoading) return;
    setIsLoading(true);
    try {
      await sendWebMessage(text);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(inputVal);
    setInputVal('');
  };

  const handleSuggestedClick = (questionText) => {
    sendMessage(questionText);
  };

  const starterPrompts = [
    { text: "What is the employee leave policy?",         desc: "Check PTO allocations, carryovers, and sick leaves." },
    { text: "What caused the database outage on April 2nd?", desc: "Examine incident logs, connection limits, and resolutions." },
    { text: "What are my dental insurance limits?",       desc: "Check healthcare limits and gym stipend criteria." },
    { text: "Is there a travel meal allowance?",          desc: "Per diems, receipt caps, and flight guidelines." },
  ];

  return (
    <div className="glass flex flex-col border border-slate-200/80 dark:border-slate-800/80 rounded-2xl h-[580px] bg-white dark:bg-slate-900 overflow-hidden shadow-sm">

      {/* ── Messages Scroll Area ─────────────────────────────────────────── */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">

        {activeMessages.length > 1 ? (
          activeMessages.map((msg) => (
            <MessageBubble
              key={msg.id}
              msg={msg}
              onSuggestedQuestionClick={handleSuggestedClick}
            />
          ))
        ) : (
          /* Empty state — starter prompts */
          <div className="h-full flex flex-col justify-center items-center">
            <div className="text-center max-w-lg mb-8">
              <div className="w-12 h-12 rounded-2xl bg-brand-blue/5 dark:bg-brand-blue/10 flex items-center justify-center text-brand-blue mx-auto mb-4 border border-brand-blue/10">
                <FiCompass className="w-6 h-6 animate-pulse" />
              </div>
              <h3 className="text-base font-bold text-slate-850 dark:text-slate-100 font-display uppercase tracking-wider">
                Ask IntelliKB AI
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 max-w-sm mx-auto leading-normal">
                Query the vector database using semantic search. Every response is structured with verified source citations.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full max-w-2xl px-4">
              {starterPrompts.map((prompt, i) => (
                <button
                  key={i}
                  onClick={() => handleSuggestedClick(prompt.text)}
                  disabled={isLoading}
                  className="p-4 bg-slate-50 hover:bg-slate-100 dark:bg-slate-800/20 dark:hover:bg-slate-800/40 text-left rounded-2xl border border-slate-150/40 dark:border-slate-850/30 transition-all hover:scale-[1.01] disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{prompt.text}</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1 leading-snug">{prompt.desc}</p>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Typing / Loading Indicator */}
        {isLoading && (
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-xl bg-brand-blue/10 text-brand-blue flex items-center justify-center">
              <FiLoader className="w-4 h-4 animate-spin" />
            </div>
            <div className="flex flex-col space-y-2">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider animate-pulse">
                Querying Knowledge Base...
              </span>
              <div className="flex gap-1.5 mt-1">
                <span className="w-2 h-2 bg-brand-blue/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-brand-blue/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-brand-blue/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        )}

        <div ref={scrollRef} />
      </div>

      {/* ── Input Form ───────────────────────────────────────────────────── */}
      <form
        onSubmit={handleSubmit}
        className="p-4 border-t border-slate-100 dark:border-slate-800/60 bg-white dark:bg-slate-900 flex-shrink-0"
      >
        <div className="relative">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            disabled={isLoading}
            autoComplete="off"
            placeholder={
              isLoading
                ? 'Generating response...'
                : 'Ask questions about policies, budgets, standard playbooks...'
            }
            className="w-full pl-4 pr-12 py-3 text-xs bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-800 dark:focus:bg-slate-950 dark:focus:border-brand-blue font-sans disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isLoading || !inputVal.trim()}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 p-2 bg-brand-blue hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed text-white rounded-xl transition-colors shadow shadow-brand-blue/10"
          >
            <FiSend className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between text-[9px] text-slate-400 dark:text-slate-500 font-semibold mt-2 px-1 uppercase tracking-wider">
          <span>Active Role: {currentUser.role} ({currentUser.team})</span>
          <span className="flex items-center gap-1">
            <FiAlertCircle className="text-brand-blue" />
            Anti-Hallucination active
          </span>
        </div>
      </form>
    </div>
  );
};

export default ChatWindow;
