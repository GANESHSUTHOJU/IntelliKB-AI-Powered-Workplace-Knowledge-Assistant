import React from 'react';
import { FaSlack } from 'react-icons/fa';
import { FiCheckCircle, FiLink2, FiInfo, FiTerminal } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const SlackCard = ({ isConnected = true, workspaceName = "IntelliCorp AI" }) => {
  const commands = [
    { cmd: '/ask [question]', desc: 'Query the knowledge base with anti-hallucination policies and detailed page citations.' },
    { cmd: '/summarize [file]', desc: 'Ingest and generate structured executive bullet summaries for specific files.' },
    { cmd: '/search [term]', desc: 'Perform fast semantic scans for files matching labels or keyword text.' }
  ];

  return (
    <div className="glass p-6 rounded-2xl border border-slate-200/55 dark:border-slate-800/80 shadow-sm flex flex-col justify-between">
      <div>
        {/* Connection status header */}
        <div className="flex items-start justify-between">
          <div className="p-3 bg-[#E01E5A]/10 text-[#E01E5A] rounded-2xl">
            <FaSlack className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <FiCheckCircle className="w-3.5 h-3.5" />
            Connected
          </div>
        </div>

        {/* Branding details */}
        <div className="mt-5">
          <h4 className="text-sm font-bold text-slate-850 dark:text-slate-100 font-display uppercase tracking-wide">
            Slack Assistant Integration
          </h4>
          <p className="text-xs text-slate-450 dark:text-slate-500 mt-1.5 leading-relaxed">
            Link IntelliKB to Slack workspaces to enable direct channel searches, command summaries, and conversational Q&A threads.
          </p>
        </div>

        {/* Integration specifics */}
        <div className="mt-4 space-y-2.5 border-t border-slate-100 dark:border-slate-800/50 pt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider text-[9px]">Linked Workspace</span>
            <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1">
              <FiLink2 className="w-3.5 h-3.5 text-slate-400" />
              {workspaceName}
            </span>
          </div>
          
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider text-[9px]">Bot Application</span>
            <span className="font-bold text-slate-800 dark:text-slate-200">
              @IntelliKB
            </span>
          </div>
        </div>

        {/* Commands reference section */}
        <div className="mt-5">
          <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-2.5">
            <FiTerminal className="w-3.5 h-3.5 text-slate-450" />
            Supported Chat Commands
          </span>

          <div className="space-y-2">
            {commands.map((c, i) => (
              <div 
                key={i} 
                className="p-2.5 bg-slate-50 dark:bg-slate-800/30 rounded-xl border border-slate-150/40 dark:border-slate-850/20"
              >
                <code className="text-[10px] font-mono font-bold text-indigo-600 dark:text-indigo-400 bg-indigo-500/5 px-1.5 py-0.5 rounded border border-indigo-500/10">
                  {c.cmd}
                </code>
                <p className="text-[10px] text-slate-450 dark:text-slate-500 mt-1.5 leading-snug">
                  {c.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Simulator redirection trigger */}
      <Link 
        to="/slack"
        className="w-full mt-6 py-2 bg-[#E01E5A] hover:bg-[#C01048] text-white rounded-xl text-xs font-bold tracking-wide text-center transition-all shadow shadow-[#E01E5A]/10"
      >
        Open Slack Workspace Simulator
      </Link>

    </div>
  );
};

export default SlackCard;
