import React, { useState } from 'react';
import { FiMenu, FiBell, FiSun, FiMoon, FiGlobe } from 'react-icons/fi';
import SearchBar from './SearchBar';
import NotificationPanel from './NotificationPanel';
import ProfileDropdown from './ProfileDropdown';
import { useApp } from '../context/AppContext';

const Navbar = ({ toggleSidebar }) => {
  const { theme, toggleTheme, currentUser, notifications } = useApp();
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between w-full h-16 px-6 bg-white border-b border-slate-200/80 dark:bg-slate-900 dark:border-slate-800/80 backdrop-blur-md">
      {/* Mobile Drawer Trigger & Workspace Badge */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => toggleSidebar(prev => !prev)}
          className="p-1.5 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 lg:hidden transition-colors"
        >
          <FiMenu className="w-5 h-5" />
        </button>
        
        {/* Environment Status Badge */}
        <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-indigo-500/10 text-indigo-500 rounded-full border border-indigo-500/20">
          <FiGlobe className="w-3.5 h-3.5" />
          Hackathon Sandbox
        </div>
      </div>

      {/* Global Search Bar */}
      <div className="flex-1 max-w-lg mx-6">
        <SearchBar />
      </div>

      {/* Action Triggers */}
      <div className="flex items-center gap-3">
        {/* Dark/Light Mode Toggler */}
        <button
          onClick={toggleTheme}
          className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all duration-150"
          title="Toggle visual theme"
        >
          {theme === 'dark' ? (
            <FiSun className="w-4.5 h-4.5 text-amber-400" />
          ) : (
            <FiMoon className="w-4.5 h-4.5 text-indigo-600" />
          )}
        </button>

        {/* Notifications Icon Button */}
        <div className="relative">
          <button
            onClick={() => {
              setIsNotifOpen(prev => !prev);
              setIsProfileOpen(false);
            }}
            className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all duration-150"
            title="Workspace updates feed"
          >
            <FiBell className="w-4.5 h-4.5" />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1.5 w-2 h-2 bg-brand-danger rounded-full ring-2 ring-white dark:ring-slate-900 animate-pulse" />
            )}
          </button>

          <NotificationPanel 
            isOpen={isNotifOpen} 
            onClose={() => setIsNotifOpen(false)} 
          />
        </div>

        {/* Vertical Separator */}
        <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />

        {/* Active Profile Avatar */}
        <div className="relative">
          <button
            onClick={() => {
              setIsProfileOpen(prev => !prev);
              setIsNotifOpen(false);
            }}
            className="flex items-center gap-2 p-1 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all duration-150"
            title="Switch demo profiles"
          >
            <img 
              src={currentUser.avatar} 
              alt={currentUser.name} 
              className="w-8 h-8 rounded-full ring-2 ring-brand-blue/15 object-cover cursor-pointer"
            />
          </button>

          <ProfileDropdown 
            isOpen={isProfileOpen} 
            onClose={() => setIsProfileOpen(false)} 
          />
        </div>
      </div>
    </header>
  );
};

export default Navbar;
