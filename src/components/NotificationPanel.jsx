import React, { useRef, useEffect } from 'react';
import { FiCheck, FiBellOff, FiUpload, FiActivity, FiCpu, FiAlertTriangle } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

const NotificationPanel = ({ isOpen, onClose }) => {
  const { notifications, markNotificationsAsRead } = useApp();
  const panelRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (panelRef.current && !panelRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getIcon = (type) => {
    switch(type) {
      case 'upload':
        return <div className="p-1.5 bg-blue-500/10 text-blue-500 rounded-lg"><FiUpload className="w-3.5 h-3.5" /></div>;
      case 'health':
        return <div className="p-1.5 bg-emerald-500/10 text-emerald-500 rounded-lg"><FiCpu className="w-3.5 h-3.5" /></div>;
      case 'slack':
        return <div className="p-1.5 bg-indigo-500/10 text-indigo-500 rounded-lg"><FiActivity className="w-3.5 h-3.5" /></div>;
      case 'delete':
        return <div className="p-1.5 bg-red-500/10 text-red-500 rounded-lg"><FiBellOff className="w-3.5 h-3.5" /></div>;
      default:
        return <div className="p-1.5 bg-slate-500/10 text-slate-500 rounded-lg"><FiActivity className="w-3.5 h-3.5" /></div>;
    }
  };

  return (
    <div 
      ref={panelRef}
      className="absolute right-0 mt-2.5 w-80 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-2xl rounded-xl z-50 p-2 overflow-hidden backdrop-blur-md"
    >
      <div className="flex items-center justify-between px-3 py-2 border-b border-slate-100 dark:border-slate-800/60">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Notifications Feed
        </h3>
        <button
          onClick={markNotificationsAsRead}
          className="flex items-center gap-1 text-[10px] font-semibold text-brand-blue hover:text-brand-indigo dark:hover:text-blue-400 transition-colors"
        >
          <FiCheck className="w-3 h-3" />
          Mark all read
        </button>
      </div>

      <div className="mt-1 max-h-72 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800/50">
        {notifications.length > 0 ? (
          notifications.map(notif => (
            <div 
              key={notif.id} 
              className={`flex items-start gap-3 p-3 transition-colors duration-150 ${notif.read ? 'opacity-70' : 'bg-slate-50/50 dark:bg-slate-800/20'}`}
            >
              <div className="mt-0.5 flex-shrink-0">
                {getIcon(notif.type)}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">
                  {notif.text}
                </p>
                <div className="flex items-center justify-between mt-1">
                  <span className="text-[9px] text-slate-400 dark:text-slate-500">
                    {notif.time}
                  </span>
                  {!notif.read && (
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-blue" />
                  )}
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="p-8 text-center text-slate-400 dark:text-slate-500">
            <FiBellOff className="w-6 h-6 mx-auto mb-2 text-slate-300 dark:text-slate-700" />
            <p className="text-xs font-medium">No new notifications</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default NotificationPanel;
