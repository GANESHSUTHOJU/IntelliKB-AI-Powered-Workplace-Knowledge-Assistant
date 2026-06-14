import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FiHome, 
  FiFileText, 
  FiMessageSquare, 
  FiBookOpen, 
  FiLayers, 
  FiTag, 
  FiBarChart2, 
  FiSettings,
  FiFolder,
  FiSlack,
  FiLogOut
} from 'react-icons/fi';
import { FaSlack } from 'react-icons/fa';
import { useApp } from '../context/AppContext';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const { activeSpace, setActiveSpace, currentUser, logoutUser } = useApp();

  const role = currentUser ? currentUser.role : 'Administrator';

  // Role-Based Menu Items Configuration
  const getMenuItems = () => {
    const allItems = [
      { name: 'Dashboard', path: '/dashboard', icon: FiHome },
      { name: 'Documents', path: '/documents', icon: FiFileText },
      { name: 'AI Assistant', path: '/assistant', icon: FiMessageSquare },
      { name: 'Summaries', path: '/summaries', icon: FiBookOpen },
      { name: 'Knowledge Spaces', path: '/spaces', icon: FiLayers },
      { name: 'Tags & Categories', path: '/tags', icon: FiTag },
      { name: 'Analytics', path: '/analytics', icon: FiBarChart2 },
      { name: 'Slack Simulator', path: '/slack', icon: FaSlack },
      { name: 'Settings', path: '/settings', icon: FiSettings }
    ];

    if (role === 'Administrator') {
      return allItems;
    } else if (role === 'HR Manager') {
      // HR focuses on content management, QA, and Slack; excludes systems Analytics SLA
      return allItems.filter(item => item.name !== 'Analytics');
    } else if (role === 'Developer') {
      // Developers focus on RAG queries, systems Analytics, and configurations; excludes database Spaces/Tags setup
      return allItems.filter(item => item.name !== 'Knowledge Spaces' && item.name !== 'Tags & Categories');
    }
    return allItems;
  };

  const menuItems = getMenuItems();

  const spaces = [
    { id: 'personal', label: 'Personal Space', color: 'bg-emerald-500' },
    { id: 'team', label: `${currentUser.team} Space`, color: 'bg-indigo-500' },
    { id: 'organization', label: 'Organization Space', color: 'bg-brand-blue' }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar Container */}
      <aside className={`
        fixed inset-y-0 left-0 z-50 flex flex-col w-64 bg-white border-r border-slate-200/80 dark:bg-slate-900 dark:border-slate-800/80 transition-transform duration-300 lg:translate-x-0 lg:static lg:h-screen
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        {/* Header Branding */}
        <div className="p-6 border-b border-slate-100 dark:border-slate-800/80">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-blue to-brand-indigo text-white font-display font-extrabold text-xl shadow-md shadow-brand-blue/10">
              IKB
            </div>
            <div>
              <h1 className="font-display font-bold text-lg tracking-tight text-slate-900 dark:text-white leading-none">
                IntelliKB
              </h1>
              <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium tracking-wide">
                AI Knowledge Assistant
              </span>
            </div>
          </div>
          <p className="mt-3 text-[11px] text-slate-400 dark:text-slate-500 italic leading-snug">
            "Your Organization's Knowledge, Instantly Accessible."
          </p>
        </div>

        {/* Space Selector Badge */}
        <div className="px-6 py-4 border-b border-slate-100 dark:border-slate-800/60">
          <label className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
            Active Scope Workspace
          </label>
          <div className="mt-2 space-y-1">
            {spaces.map(space => (
              <button
                key={space.id}
                onClick={() => setActiveSpace(space.id)}
                className={`
                  w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold text-left transition-all duration-150
                  ${activeSpace === space.id 
                    ? 'bg-slate-100 dark:bg-slate-800 text-slate-900 dark:text-white ring-1 ring-slate-200/50 dark:ring-slate-700/50' 
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-white'}
                `}
              >
                <div className="flex items-center gap-2 truncate">
                  <span className={`w-2 h-2 rounded-full ${space.color}`} />
                  <span className="truncate">{space.label}</span>
                </div>
                {activeSpace === space.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {menuItems.map(item => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => toggleSidebar(false)}
              className={({ isActive }) => `
                flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-150
                ${isActive 
                  ? 'bg-brand-blue/10 dark:bg-brand-blue/15 text-brand-blue font-semibold border-l-4 border-brand-blue pl-2' 
                  : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/40 hover:text-slate-900 dark:hover:text-white'}
              `}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              <span>{item.name}</span>
            </NavLink>
          ))}
        </nav>

        {/* Footer Active Profile */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img 
                src={currentUser.avatar} 
                alt={currentUser.name} 
                className="w-9 h-9 rounded-full ring-2 ring-brand-blue/20 object-cover"
              />
              <div className="min-w-0 flex-grow">
                <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate">
                  {currentUser.name}
                </p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium truncate text-left">
                  {currentUser.role}
                </p>
              </div>
            </div>
            <button 
              onClick={logoutUser}
              className="p-1.5 rounded-lg text-slate-400 hover:text-red-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Logout"
            >
              <FiLogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
