import React, { useState, useRef, useEffect } from 'react';
import { 
  FiHash, FiMessageSquare, FiSend, FiInfo, FiSliders,
  FiActivity, FiCheckCircle, FiSearch, FiHelpCircle 
} from 'react-icons/fi';
import { FaSlack, FaServer } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

const SlackSimulator = () => {
  const { 
    currentUser, 
    activeSlackChannel, 
    changeSlackChannel, 
    slackChannelMessages, 
    sendSlackMessage,
    channelsList,
    slackLogs
  } = useApp();

  const [inputVal, setInputVal] = useState('');
  const chatBottomRef = useRef(null);

  // Auto scroll chat to bottom when messages load
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [slackChannelMessages, activeSlackChannel]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    sendSlackMessage(inputVal);
    setInputVal('');
  };

  const insertCommand = (cmd) => {
    setInputVal(cmd);
  };

  // Get active channel details
  const activeChanObj = channelsList.find(c => c.id === activeSlackChannel) || 
    (activeSlackChannel === 'dm_intellikb' ? { name: 'IntelliKB Bot', description: 'Direct message thread with IntelliKB Knowledge Assistant' } : null);

  const formatSlackText = (text) => {
    // Basic Markdown formatting helper for Slack styling
    if (!text) return '';
    // Format bold text
    let formatted = text.replace(/\*(.*?)\*/g, '<strong>$1</strong>');
    // Format code blocks
    formatted = formatted.replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 font-mono text-[11px] bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded font-semibold">$1</code>');
    // Format blockquotes
    formatted = formatted.split('\n').map(line => {
      if (line.trim().startsWith('>')) {
        return `<blockquote class="border-l-3 border-indigo-400 pl-3.5 my-1.5 italic text-slate-600 dark:text-slate-400">${line.substring(1).trim()}</blockquote>`;
      }
      return line;
    }).join('<br/>');

    return formatted;
  };

  return (
    <div className="grid grid-cols-1 xl:grid-cols-4 gap-6 h-[580px]">
      
      {/* Slack Client Panel (Columns 1-3) */}
      <div className="xl:col-span-3 flex rounded-2xl overflow-hidden border border-slate-200/85 dark:border-slate-800/80 shadow-lg bg-white dark:bg-slate-900 h-full">
        
        {/* Slack Left Sidebar (Channels) */}
        <div className="w-52 sm:w-60 bg-indigo-950 dark:bg-slate-950 border-r border-slate-200/50 dark:border-slate-800/60 flex flex-col flex-shrink-0">
          
          {/* Slack Workspace Header */}
          <div className="p-4 border-b border-indigo-900/40 dark:border-slate-900 flex items-center justify-between text-white">
            <div className="flex items-center gap-2 truncate">
              <div className="flex items-center justify-center w-7 h-7 rounded bg-white text-indigo-950 font-bold text-sm shadow">
                IC
              </div>
              <div className="min-w-0">
                <p className="text-xs font-bold truncate leading-none">IntelliCorp AI</p>
                <span className="text-[9px] text-indigo-300 dark:text-slate-400 font-semibold flex items-center gap-1 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  {currentUser.name.split(' ')[0]} (You)
                </span>
              </div>
            </div>
          </div>

          {/* Slack Channels List */}
          <div className="flex-1 overflow-y-auto px-2 py-4 space-y-4">
            <div>
              <label className="px-3 text-[9px] font-bold uppercase tracking-wider text-indigo-200/50 dark:text-slate-500">
                Channels
              </label>
              <div className="mt-1 space-y-0.5">
                {channelsList.map(ch => (
                  <button
                    key={ch.id}
                    onClick={() => changeSlackChannel(ch.id)}
                    className={`
                      w-full flex items-center gap-2 px-3 py-1.5 rounded text-xs text-left transition-colors
                      ${activeSlackChannel === ch.id 
                        ? 'bg-indigo-700/60 dark:bg-slate-800 text-white font-bold' 
                        : 'text-indigo-200/70 dark:text-slate-400 hover:bg-indigo-900/40 dark:hover:bg-slate-900 hover:text-white'}
                    `}
                  >
                    <FiHash className="w-4.5 h-4.5 text-indigo-300/60 dark:text-slate-500" />
                    <span className="truncate">{ch.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Direct Message (IntelliKB Integration App) */}
            <div>
              <label className="px-3 text-[9px] font-bold uppercase tracking-wider text-indigo-200/50 dark:text-slate-500">
                Apps
              </label>
              <div className="mt-1">
                <button
                  onClick={() => changeSlackChannel('dm_intellikb')}
                  className={`
                    w-full flex items-center gap-2 px-3 py-1.5 rounded text-xs text-left transition-colors
                    ${activeSlackChannel === 'dm_intellikb' 
                      ? 'bg-indigo-700/60 dark:bg-slate-800 text-white font-bold' 
                      : 'text-indigo-200/70 dark:text-slate-400 hover:bg-indigo-900/40 dark:hover:bg-slate-900 hover:text-white'}
                  `}
                >
                  <FaSlack className="w-4 h-4 text-emerald-400" />
                  <span className="truncate flex items-center gap-1">
                    IntelliKB Bot
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full" />
                  </span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Slack Messaging Window */}
        <div className="flex-1 flex flex-col min-w-0 bg-slate-50/20 dark:bg-slate-900">
          
          {/* Header Panel */}
          <div className="h-14 border-b border-slate-200/60 dark:border-slate-800/80 px-4 flex items-center justify-between bg-white dark:bg-slate-900 flex-shrink-0">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-800 dark:text-white">
                {activeSlackChannel === 'dm_intellikb' ? (
                  <FaSlack className="text-emerald-400 w-4 h-4" />
                ) : (
                  <FiHash className="text-slate-400 w-4.5 h-4.5" />
                )}
                <span className="truncate">{activeChanObj?.name}</span>
              </div>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                {activeChanObj?.description}
              </p>
            </div>
          </div>

          {/* Messages Lists */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {slackChannelMessages[activeSlackChannel] && slackChannelMessages[activeSlackChannel].length > 0 ? (
              slackChannelMessages[activeSlackChannel].map((msg) => (
                <div key={msg.id} className="flex items-start gap-3 group">
                  {/* User Avatar */}
                  {msg.isBot ? (
                    <div className="w-8 h-8 rounded bg-gradient-to-tr from-brand-blue to-indigo-600 flex items-center justify-center text-white font-extrabold text-xs flex-shrink-0 shadow shadow-brand-blue/20">
                      IKB
                    </div>
                  ) : (
                    <img 
                      src={msg.avatar} 
                      alt={msg.user} 
                      className="w-8 h-8 rounded object-cover flex-shrink-0"
                    />
                  )}

                  {/* Message body */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-bold text-slate-800 dark:text-white">
                        {msg.user}
                      </span>
                      {msg.isBot && (
                        <span className="px-1 py-0.2 bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-bold text-[8px] rounded border border-slate-200 dark:border-slate-700/80">
                          APP
                        </span>
                      )}
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">
                        {msg.timestamp}
                      </span>
                    </div>

                    {/* Formatted body */}
                    <div 
                      className="text-xs text-slate-700 dark:text-slate-350 leading-relaxed mt-1"
                      dangerouslySetInnerHTML={{ __html: formatSlackText(msg.text) }}
                    />
                  </div>
                </div>
              ))
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center p-6 text-slate-400 dark:text-slate-500">
                <FiMessageSquare className="w-8 h-8 mb-2 opacity-30 text-slate-400" />
                <p className="text-xs font-bold">No messages in this room yet</p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5 max-w-xs leading-normal">
                  Try typing `/ask What is the leave policy?` or tagging `@IntelliKB` to start.
                </p>
              </div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Slash commands quick links */}
          <div className="px-4 py-1.5 bg-slate-100/50 dark:bg-slate-900/80 border-t border-slate-200/40 dark:border-slate-800/40 flex flex-wrap items-center gap-1.5 flex-shrink-0">
            <span className="text-[8px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mr-2">
              Quick commands:
            </span>
            <button 
              onClick={() => insertCommand('/ask What is the leave policy?')}
              className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/15 hover:bg-indigo-500/10 transition-colors"
            >
              /ask Leave Policy
            </button>
            <button 
              onClick={() => insertCommand('/ask What caused the database outage?')}
              className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/15 hover:bg-indigo-500/10 transition-colors"
            >
              /ask DB Outage
            </button>
            <button 
              onClick={() => insertCommand('/summarize New Hire Onboarding Playbook.docx')}
              className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/15 hover:bg-indigo-500/10 transition-colors"
            >
              /summarize Onboarding
            </button>
            <button 
              onClick={() => insertCommand('/search reimbursement')}
              className="text-[9px] font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-2 py-0.5 rounded border border-indigo-500/15 hover:bg-indigo-500/10 transition-colors"
            >
              /search Expenses
            </button>
          </div>

          {/* Messaging Input Box */}
          <form onSubmit={handleSend} className="p-4 border-t border-slate-200/50 dark:border-slate-800/60 bg-white dark:bg-slate-900 flex-shrink-0">
            <div className="relative">
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={
                  activeSlackChannel === 'dm_intellikb'
                    ? "Message IntelliKB (conversations or slash commands)..."
                    : `Message #${activeChanObj?.name} (use /ask, /search or tag @IntelliKB)...`
                }
                className="w-full pl-4 pr-12 py-2.5 text-xs bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-800 dark:focus:bg-slate-950 dark:focus:border-brand-blue font-mono"
              />
              <button 
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-indigo-600 hover:text-indigo-700 dark:text-indigo-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
              >
                <FiSend className="w-4 h-4" />
              </button>
            </div>
            <p className="text-[9px] text-slate-400 dark:text-slate-500 font-medium mt-1.5 px-1">
              💡 Supported commands: `/ask [query]`, `/summarize [doc]`, `/search [term]`. Access rules: **{currentUser.team} team** permissions active.
            </p>
          </form>

        </div>
      </div>

      {/* Simulator Analytics Logging Panel (Column 4) */}
      <div className="xl:col-span-1 glass p-5 rounded-2xl flex flex-col border border-slate-200/55 dark:border-slate-800/80 shadow-sm h-full overflow-hidden">
        <div className="flex items-center gap-2 border-b border-slate-100 dark:border-slate-850 pb-3">
          <div className="p-1.5 bg-indigo-500/10 text-indigo-500 rounded-lg">
            <FaServer className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider">
              Integration Inspector
            </h4>
            <span className="text-[9px] text-emerald-500 font-bold">Bot status: Active</span>
          </div>
        </div>

        {/* Integration stats */}
        <div className="mt-4 flex-1 overflow-y-auto space-y-4 pr-1">
          <div>
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">
              Slack Command Pipeline Logs
            </label>
            
            <div className="mt-2 space-y-2 max-h-[420px] overflow-y-auto">
              {slackLogs.map(log => (
                <div 
                  key={log.id} 
                  className="p-2.5 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-150/40 dark:border-slate-850/20 flex flex-col justify-between"
                >
                  <div className="flex items-start justify-between">
                    <span className="text-[9px] font-bold font-mono text-slate-400 truncate max-w-[100px]">
                      {log.user.split(' ')[0]} in #{log.channel}
                    </span>
                    <span className={`
                      text-[8px] font-bold uppercase tracking-wider px-1.5 py-0.2 rounded
                      ${log.status === 'Success' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/10' : ''}
                      ${log.status === 'No Match' ? 'bg-red-500/10 text-red-500 border border-red-500/10' : ''}
                      ${log.status === 'Error' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/10' : ''}
                    `}>
                      {log.status}
                    </span>
                  </div>
                  
                  <p className="text-[10px] font-mono text-slate-700 dark:text-slate-300 truncate mt-1" title={log.query}>
                    {log.query}
                  </p>

                  <p className="text-[9px] text-slate-400 dark:text-slate-500 line-clamp-1 mt-0.5 leading-snug">
                    Res: {log.response}
                  </p>

                  <span className="text-[8px] text-slate-400 dark:text-slate-500 text-right mt-1.5 block">
                    {log.timestamp}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};

export default SlackSimulator;
