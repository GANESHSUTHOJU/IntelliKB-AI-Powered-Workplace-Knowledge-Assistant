import React, { useState } from 'react';
import { 
  FiUser, FiBell, FiShield, FiSliders, FiKey, 
  FiSun, FiMoon, FiLink2, FiPlus, FiTrash2, FiCopy, FiCheck 
} from 'react-icons/fi';
import { useApp } from '../context/AppContext';

const Settings = () => {
  const { theme, toggleTheme, currentUser, changeUser, usersList } = useApp();
  const [activeTab, setActiveTab] = useState('profile');
  const [apiKeys, setApiKeys] = useState([
    { id: 'key_1', name: 'Slack Integration Key', key: 'ikb_live_8a7d2e9c1f0340bb9f82d1', created: '2026-04-10' },
    { id: 'key_2', name: 'Confluence Sync Token', key: 'ikb_live_f8907a51c4be8e02bd40fa', created: '2026-05-18' }
  ]);
  const [copiedKeyId, setCopiedKeyId] = useState('');
  const [newKeyName, setNewKeyName] = useState('');

  const [notificationConfig, setNotificationConfig] = useState({
    emailUpload: true,
    emailQueries: false,
    slackFails: true,
    weeklyDigest: true
  });

  const [workspaceName, setWorkspaceName] = useState('IntelliCorp AI');

  const role = currentUser ? currentUser.role : 'Administrator';

  const getTabsByRole = () => {
    const allTabs = [
      { id: 'profile', label: 'User Profile', icon: FiUser },
      { id: 'apikeys', label: 'API Keys', icon: FiKey },
      { id: 'theme', label: 'Theme & Spacing', icon: FiSun },
      { id: 'notifications', label: 'Notifications', icon: FiBell },
      { id: 'integrations', label: 'Integrations', icon: FiLink2 }
    ];

    if (role === 'Administrator') {
      return allTabs;
    }
    // Exclude API Keys and Integrations tabs for non-admin users (HR, Developer)
    return allTabs.filter(t => t.id !== 'apikeys' && t.id !== 'integrations');
  };

  const tabs = getTabsByRole();

  const handleGenerateKey = (e) => {
    e.preventDefault();
    if (!newKeyName.trim()) return;

    // Generate random mock token string
    const hex = Math.random().toString(16).substring(2, 10) + Math.random().toString(16).substring(2, 10);
    const newKey = {
      id: `key_${Date.now()}`,
      name: newKeyName,
      key: `ikb_live_${hex}`,
      created: new Date().toISOString().split('T')[0]
    };

    setApiKeys(prev => [...prev, newKey]);
    setNewKeyName('');
  };

  const handleRevokeKey = (keyId) => {
    setApiKeys(prev => prev.filter(k => k.id !== keyId));
  };

  const handleCopyKey = (keyObj) => {
    navigator.clipboard.writeText(keyObj.key);
    setCopiedKeyId(keyObj.id);
    setTimeout(() => {
      setCopiedKeyId('');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="border-b border-slate-200/60 dark:border-slate-850 pb-4">
        <h2 className="text-xl font-bold font-display text-slate-850 dark:text-white leading-none">
          Settings Module
        </h2>
        <p className="text-xs text-slate-450 dark:text-slate-500 font-semibold mt-1">
          Configure profile accounts, developer access tokens, and connected workspaces rules.
        </p>
      </div>

      {/* Main split grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start">
        
        {/* Left column Settings Tab Switcher */}
        <div className="md:col-span-1 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 rounded-2xl p-2.5 space-y-1 shadow-sm">
          {tabs.map(t => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              className={`
                w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider text-left transition-all
                ${activeTab === t.id
                  ? 'bg-slate-100 dark:bg-slate-800 text-brand-blue shadow-sm ring-1 ring-slate-200/40 dark:ring-slate-700/40 font-extrabold'
                  : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-850'}
              `}
            >
              <t.icon className="w-4.5 h-4.5" />
              {t.label}
            </button>
          ))}
        </div>

        {/* Right column Tab content pane */}
        <div className="md:col-span-3 glass p-6 rounded-2xl border border-slate-200/55 dark:border-slate-850 bg-white dark:bg-slate-900/40 shadow-sm min-h-[400px]">
          
          {/* ==========================================
              PROFILE SETTINGS TAB
              ========================================== */}
          {activeTab === 'profile' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider font-display">
                  Active User Profile Settings
                </h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
                  Update active account coordinates or switch demo personas to verify Access Control limits.
                </p>
              </div>

              <div className="flex items-center gap-4 p-4 bg-slate-50 dark:bg-slate-850/40 border border-slate-150/40 dark:border-slate-850/20 rounded-2xl max-w-xl">
                <img 
                  src={currentUser.avatar} 
                  alt={currentUser.name} 
                  className="w-14 h-14 rounded-full ring-4 ring-brand-blue/10 object-cover"
                />
                <div>
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white">
                    {currentUser.name}
                  </h4>
                  <p className="text-xs text-slate-450 dark:text-slate-500 font-semibold mt-0.5">
                    {currentUser.role} • Active inside **{currentUser.team} team**
                  </p>
                  <p className="text-[10px] text-slate-400 font-mono mt-1">
                    Email: {currentUser.email}
                  </p>
                </div>
              </div>

              {/* Toggle User Select */}
              <div className="max-w-md">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                  Switch Demo Account (RBAC)
                </label>
                <select
                  value={currentUser.id}
                  onChange={(e) => changeUser(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 text-xs px-3 py-2.5 rounded-xl text-slate-700 dark:bg-slate-850 dark:border-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
                >
                  {usersList.map(user => (
                    <option key={user.id} value={user.id}>
                      {user.name} ({user.role} - {user.team})
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* ==========================================
              API KEYS TAB
              ========================================== */}
          {activeTab === 'apikeys' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider font-display">
                  Developer API Access Keys
                </h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
                  Generate tokens to query vector databases programmatically from external resources.
                </p>
              </div>

              {/* Generate new key form */}
              <form onSubmit={handleGenerateKey} className="flex gap-2 max-w-md">
                <input
                  type="text"
                  value={newKeyName}
                  onChange={(e) => setNewKeyName(e.target.value)}
                  placeholder="Key description (e.g. Jira Hook)..."
                  className="flex-1 px-3 py-2 text-xs border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-blue/20 dark:bg-slate-850 dark:border-slate-800"
                />
                <button
                  type="submit"
                  disabled={!newKeyName.trim()}
                  className="px-4 py-2 bg-brand-blue hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl text-xs font-bold tracking-wide transition-all shadow shadow-brand-blue/10 flex items-center gap-1.5"
                >
                  <FiPlus className="w-4 h-4" />
                  Generate Key
                </button>
              </form>

              {/* List of active keys */}
              <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800/60 max-w-2xl">
                <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">
                  Active Developer Keys ({apiKeys.length})
                </label>

                {apiKeys.length > 0 ? (
                  apiKeys.map(k => (
                    <div 
                      key={k.id}
                      className="p-3 bg-slate-50 dark:bg-slate-850/30 rounded-xl border border-slate-150/40 dark:border-slate-850/20 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold text-slate-700 dark:text-slate-250 truncate">{k.name}</p>
                        <code className="text-[10px] font-mono text-slate-400 dark:text-slate-500 truncate block mt-1.5 max-w-[280px]">
                          {k.key}
                        </code>
                        <span className="text-[8.5px] text-slate-400 font-medium block mt-1">Created: {k.created}</span>
                      </div>

                      <div className="flex items-center gap-2 flex-shrink-0">
                        <button
                          onClick={() => handleCopyKey(k)}
                          className="p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-450 rounded-xl transition-all"
                          title="Copy key"
                        >
                          {copiedKeyId === k.id ? <FiCheck className="w-4 h-4 text-emerald-500" /> : <FiCopy className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => handleRevokeKey(k.id)}
                          className="p-2 bg-red-50 hover:bg-red-100 text-red-500 dark:bg-red-950/20 dark:hover:bg-red-950/40 rounded-xl transition-all"
                          title="Revoke key"
                        >
                          <FiTrash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400 dark:text-slate-500 italic">
                    No active API keys found. Generate one above to access API endpoints.
                  </p>
                )}
              </div>
            </div>
          )}

          {/* ==========================================
              THEME SETTINGS TAB
              ========================================== */}
          {activeTab === 'theme' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider font-display">
                  Visual Layout Theme Settings
                </h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
                  Select your workspace UI preference. Toggles dark neutral palettes and spacing guidelines.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 max-w-md">
                <button
                  onClick={() => theme === 'dark' && toggleTheme()}
                  className={`
                    p-5 rounded-2xl border flex flex-col items-center gap-3 transition-all
                    ${theme === 'light'
                      ? 'border-brand-blue bg-blue-500/5 ring-2 ring-brand-blue/15 text-brand-blue'
                      : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}
                  `}
                >
                  <FiSun className="w-7 h-7" />
                  <span className="text-xs font-bold uppercase tracking-wider">Enterprise Light</span>
                </button>
                
                <button
                  onClick={() => theme === 'light' && toggleTheme()}
                  className={`
                    p-5 rounded-2xl border flex flex-col items-center gap-3 transition-all
                    ${theme === 'dark'
                      ? 'border-brand-blue bg-indigo-500/5 ring-2 ring-brand-blue/15 text-indigo-400'
                      : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'}
                  `}
                >
                  <FiMoon className="w-7 h-7" />
                  <span className="text-xs font-bold uppercase tracking-wider">Deep Space Dark</span>
                </button>
              </div>
            </div>
          )}

          {/* ==========================================
              NOTIFICATIONS TAB
              ========================================== */}
          {activeTab === 'notifications' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider font-display">
                  Notification Configurations
                </h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
                  Manage email alerts and alerts thresholds for your workplace.
                </p>
              </div>

              <div className="space-y-4 max-w-md">
                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-850/40 border border-slate-150/40 rounded-xl">
                  <div>
                    <span className="text-xs font-bold text-slate-750 dark:text-slate-250">Document Upload Alerts</span>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Receive email notifications when new files index in active spaces.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notificationConfig.emailUpload}
                    onChange={(e) => setNotificationConfig(prev => ({ ...prev, emailUpload: e.target.checked }))}
                    className="w-4 h-4 text-brand-blue bg-slate-100 border-slate-350 rounded focus:ring-brand-blue/20"
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-850/40 border border-slate-150/40 rounded-xl">
                  <div>
                    <span className="text-xs font-bold text-slate-750 dark:text-slate-250">Slack Ingest Warnings</span>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Alert Slack channel admin on query failures or token exceptions.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notificationConfig.slackFails}
                    onChange={(e) => setNotificationConfig(prev => ({ ...prev, slackFails: e.target.checked }))}
                    className="w-4 h-4 text-brand-blue bg-slate-100 border-slate-350 rounded focus:ring-brand-blue/20"
                  />
                </div>

                <div className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-850/40 border border-slate-150/40 rounded-xl">
                  <div>
                    <span className="text-xs font-bold text-slate-750 dark:text-slate-250">Weekly Health Digest</span>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Weekly email mapping Knowledge Health Scores and gaps summaries.</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notificationConfig.weeklyDigest}
                    onChange={(e) => setNotificationConfig(prev => ({ ...prev, weeklyDigest: e.target.checked }))}
                    className="w-4 h-4 text-brand-blue bg-slate-100 border-slate-350 rounded focus:ring-brand-blue/20"
                  />
                </div>
              </div>
            </div>
          )}

          {/* ==========================================
              INTEGRATIONS TAB
              ========================================== */}
          {activeTab === 'integrations' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wider font-display">
                  Corporate Directory Connectors
                </h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-semibold mt-0.5">
                  Manage active connections syncing company directories to IntelliKB.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
                
                {/* Slack Integration Info Row */}
                <div className="p-4 bg-slate-50 dark:bg-slate-850/40 border border-slate-150/40 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="p-2 bg-[#E01E5A]/10 text-[#E01E5A] rounded-xl"><FiLink2 className="w-4 h-4" /></span>
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Slack Bot Ingestion</span>
                      <p className="text-[9.5px] text-emerald-500 font-bold">Connected</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 px-2.5 py-1 rounded-lg border border-red-500/10">Disconnect</button>
                </div>

                {/* Confluence Integration */}
                <div className="p-4 bg-slate-50 dark:bg-slate-850/40 border border-slate-150/40 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="p-2 bg-blue-500/10 text-blue-500 rounded-xl"><FiLink2 className="w-4 h-4" /></span>
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Confluence Wiki Sync</span>
                      <p className="text-[9.5px] text-slate-450 dark:text-slate-500 font-semibold">Not Synced</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold text-brand-blue hover:bg-brand-blue/10 px-3 py-1 rounded-lg border border-brand-blue/15">Connect</button>
                </div>

                {/* Google Drive Integration */}
                <div className="p-4 bg-slate-50 dark:bg-slate-850/40 border border-slate-150/40 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="p-2 bg-yellow-500/10 text-yellow-500 rounded-xl"><FiLink2 className="w-4 h-4" /></span>
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Google Workspace Drive</span>
                      <p className="text-[9.5px] text-slate-450 dark:text-slate-500 font-semibold">Not Synced</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold text-brand-blue hover:bg-brand-blue/10 px-3 py-1 rounded-lg border border-brand-blue/15">Connect</button>
                </div>

                {/* Notion AI Integration */}
                <div className="p-4 bg-slate-50 dark:bg-slate-850/40 border border-slate-150/40 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="p-2 bg-slate-500/10 text-slate-700 dark:text-slate-400 rounded-xl"><FiLink2 className="w-4 h-4" /></span>
                    <div>
                      <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Notion Workspace AI</span>
                      <p className="text-[9.5px] text-slate-450 dark:text-slate-500 font-semibold">Not Synced</p>
                    </div>
                  </div>
                  <button className="text-[10px] font-bold text-brand-blue hover:bg-brand-blue/10 px-3 py-1 rounded-lg border border-brand-blue/15">Connect</button>
                </div>

              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
};

export default Settings;
