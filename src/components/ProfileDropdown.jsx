import React, { useRef, useEffect } from 'react';
import { FiCheck, FiUsers, FiShield, FiUser } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

const ProfileDropdown = ({ isOpen, onClose }) => {
  const { currentUser, changeUser, usersList } = useApp();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        onClose();
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const getRoleBadge = (role) => {
    if (role === 'Administrator') return 'bg-red-500/10 text-red-500 text-[9px] border border-red-500/20';
    if (role === 'HR Manager') return 'bg-emerald-500/10 text-emerald-500 text-[9px] border border-emerald-500/20';
    return 'bg-blue-500/10 text-blue-500 text-[9px] border border-blue-500/20';
  };

  return (
    <div 
      ref={dropdownRef}
      className="absolute right-0 mt-2.5 w-64 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-2xl rounded-xl z-50 p-2 overflow-hidden backdrop-blur-md"
    >
      <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800/60">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
          Switch Demo Profile (RBAC)
        </h3>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 leading-snug mt-0.5">
          Selecting a profile will dynamically restrict search and chat results based on their permissions.
        </p>
      </div>

      <div className="mt-1.5 space-y-0.5">
        {usersList.map(user => (
          <button
            key={user.id}
            onClick={() => {
              changeUser(user.id);
              onClose();
            }}
            className={`
              w-full flex items-center gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer text-left transition-all duration-150
              ${currentUser.id === user.id ? 'bg-slate-50 dark:bg-slate-800/40 ring-1 ring-slate-200/40 dark:ring-slate-700/40' : ''}
            `}
          >
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-8 h-8 rounded-full ring-2 ring-slate-100 dark:ring-slate-800 object-cover"
            />
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-1.5">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate">
                  {user.name}
                </p>
                {currentUser.id === user.id && (
                  <FiCheck className="w-3.5 h-3.5 text-brand-blue flex-shrink-0" />
                )}
              </div>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className={`px-1.5 py-0.2 rounded font-semibold ${getRoleBadge(user.role)}`}>
                  {user.role}
                </span>
                <span className="text-[9px] text-slate-400 dark:text-slate-500 font-medium">
                  {user.team}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
      
      <div className="mt-1.5 p-2 bg-slate-50 dark:bg-slate-800/40 rounded-lg text-[10px] text-slate-400 dark:text-slate-500 font-semibold text-center border-t border-slate-100 dark:border-slate-800/20">
        🔑 Access Control Matrix is active.
      </div>
    </div>
  );
};

export default ProfileDropdown;
