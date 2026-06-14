import React, { useState } from 'react';
import { FaSlack } from 'react-icons/fa';
import { 
  FiCheckCircle, FiLink2, FiInfo, FiSliders, FiTerminal,
  FiActivity, FiCommand, FiCheckSquare 
} from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import SlackCard from '../components/SlackCard';
import SlackSimulator from '../components/SlackSimulator';

const SlackIntegration = () => {
  const { channelsList } = useApp();
  const [activeSubTab, setActiveSubTab] = useState('simulator'); // simulator, management

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-850 pb-4">
        <div>
          <h2 className="text-xl font-bold font-display text-slate-850 dark:text-white leading-none flex items-center gap-2.5">
            <FaSlack className="text-[#E01E5A] w-6.5 h-6.5" />
            Slack Integration Console
          </h2>
          <p className="text-xs text-slate-450 dark:text-slate-500 font-semibold mt-1">
            Configure bot channels, inspect slash commands logs, or test live integrations inside the sandbox.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-xl flex-shrink-0">
          <button
            onClick={() => setActiveSubTab('simulator')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeSubTab === 'simulator' ? 'bg-white dark:bg-slate-900 text-brand-blue shadow-sm' : 'text-slate-500 hover:text-slate-850'}`}
          >
            Slack Simulator
          </button>
          <button
            onClick={() => setActiveSubTab('management')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeSubTab === 'management' ? 'bg-white dark:bg-slate-900 text-brand-blue shadow-sm' : 'text-slate-500 hover:text-slate-850'}`}
          >
            Management Dashboard
          </button>
        </div>
      </div>

      {/* Dynamic Tab Contents */}
      {activeSubTab === 'simulator' ? (
        <SlackSimulator />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          
          {/* Column 1: Connection Health card */}
          <div className="lg:col-span-1">
            <SlackCard />
          </div>

          {/* Columns 2-3: Connected channels and logs */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Connected Channels List */}
            <div className="glass p-5 rounded-2xl border border-slate-200/55 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-3 mb-4">
                <h4 className="text-xs font-bold text-slate-850 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <FiCheckSquare className="text-brand-blue" />
                  Active Connected Channels ({channelsList.length})
                </h4>
                <span className="text-[10px] text-emerald-500 font-bold uppercase tracking-wider">Syncing</span>
              </div>

              <div className="space-y-3">
                {channelsList.map(ch => (
                  <div 
                    key={ch.id}
                    className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-150/40 dark:border-slate-850/20 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                        #{ch.name}
                      </p>
                      <p className="text-[10.5px] text-slate-450 dark:text-slate-500 truncate mt-0.5">
                        {ch.description}
                      </p>
                    </div>
                    <span className="text-[9px] font-bold text-brand-blue bg-brand-blue/5 border border-brand-blue/10 px-2 py-0.5 rounded-lg flex-shrink-0">
                      Auto-ingest Enabled
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* SLA Sync Parameters */}
            <div className="glass p-5 rounded-2xl border border-slate-200/55 dark:border-slate-800 shadow-sm bg-white dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-850 pb-3 mb-4">
                <h4 className="text-xs font-bold text-slate-850 dark:text-slate-200 uppercase tracking-wider flex items-center gap-2">
                  <FiSliders className="text-brand-blue" />
                  Integration Health Diagnostics
                </h4>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-150/40 dark:border-slate-850/20 rounded-xl text-center">
                  <span className="text-[8px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">Connection Status</span>
                  <p className="text-xs font-bold text-emerald-500 mt-1 uppercase">Healthy</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-150/40 dark:border-slate-850/20 rounded-xl text-center">
                  <span className="text-[8px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">Sync Interval</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-white mt-1">Real-time</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-150/40 dark:border-slate-850/20 rounded-xl text-center">
                  <span className="text-[8px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">Messages Ingested</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-white mt-1">14,242</p>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-150/40 dark:border-slate-850/20 rounded-xl text-center">
                  <span className="text-[8px] font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider">Webhook Fail Rate</span>
                  <p className="text-xs font-bold text-slate-800 dark:text-white mt-1">0.00%</p>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

    </div>
  );
};

export default SlackIntegration;
