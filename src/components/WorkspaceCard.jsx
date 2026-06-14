import React from 'react';
import { FiLock, FiUnlock, FiUsers, FiGlobe, FiFolder, FiSettings } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

const WorkspaceCard = ({ spaceId, title, description, count, members = [], permissionType = 'Reader' }) => {
  const { setActiveSpace, activeSpace } = useApp();
  
  const getSpaceIcon = (id) => {
    switch(id) {
      case 'personal':
        return <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-2xl"><FiLock className="w-6 h-6" /></div>;
      case 'team':
        return <div className="p-3 bg-indigo-500/10 text-indigo-500 rounded-2xl"><FiUsers className="w-6 h-6" /></div>;
      default:
        return <div className="p-3 bg-blue-500/10 text-blue-500 rounded-2xl"><FiGlobe className="w-6 h-6" /></div>;
    }
  };

  const getBadgeColor = (id) => {
    if (id === 'personal') return 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20';
    if (id === 'team') return 'bg-indigo-500/10 text-indigo-500 border border-indigo-500/20';
    return 'bg-blue-500/10 text-blue-500 border border-blue-500/20';
  };

  return (
    <div className={`
      glass p-6 rounded-2xl border flex flex-col justify-between hover:shadow-md transition-all duration-200
      ${activeSpace === spaceId 
        ? 'border-brand-blue ring-2 ring-brand-blue/15' 
        : 'border-slate-200/55 dark:border-slate-800/80'}
    `}>
      <div>
        {/* Header section */}
        <div className="flex items-start justify-between">
          {getSpaceIcon(spaceId)}
          <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${getBadgeColor(spaceId)}`}>
            {spaceId === 'personal' ? 'Strict Private' : spaceId === 'team' ? 'Team Shared' : 'Org Public'}
          </span>
        </div>

        {/* Content detail */}
        <div className="mt-5">
          <h4 className="text-sm font-bold text-slate-850 dark:text-slate-100 font-display uppercase tracking-wide">
            {title}
          </h4>
          <p className="text-xs text-slate-450 dark:text-slate-500 mt-1.5 leading-relaxed min-h-[36px]">
            {description}
          </p>
        </div>

        {/* Access Matrix Rule */}
        <div className="mt-4 p-2.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-150/40 dark:border-slate-850/20 text-[10.5px]">
          <span className="font-bold text-slate-450 dark:text-slate-500 uppercase tracking-wider block text-[8.5px]">Access Rule:</span>
          <p className="text-slate-600 dark:text-slate-400 font-medium mt-0.5 leading-normal">
            {spaceId === 'personal' && 'Accessible only by your credentials. Excluded from index queries.'}
            {spaceId === 'team' && 'Shared only among active department teammates. Enforces group policies.'}
            {spaceId === 'organization' && 'Visible to all corporate domains. Open index search queries.'}
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/50">
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Indexed Files</span>
            <p className="text-base font-bold font-display text-slate-800 dark:text-white mt-0.5">{count} files</p>
          </div>
          <div>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Access Level</span>
            <p className="text-xs font-bold text-slate-800 dark:text-white mt-1 uppercase">{permissionType}</p>
          </div>
        </div>

        {/* Space Members list */}
        {members.length > 0 && (
          <div className="mt-5">
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block mb-2">Space Members ({members.length})</span>
            <div className="flex -space-x-2 overflow-hidden">
              {members.map((member, idx) => (
                <img
                  key={idx}
                  className="inline-block h-6.5 w-6.5 rounded-full ring-2 ring-white dark:ring-slate-900 object-cover"
                  src={member.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb'}
                  alt={member.name}
                  title={member.name}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <button
        onClick={() => setActiveSpace(spaceId)}
        className={`
          w-full mt-6 py-2 rounded-xl text-xs font-bold tracking-wide transition-all border
          ${activeSpace === spaceId 
            ? 'bg-brand-blue border-brand-blue text-white shadow shadow-brand-blue/10' 
            : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800'}
        `}
      >
        {activeSpace === spaceId ? 'Scope Selected' : 'Set Active Scope'}
      </button>

    </div>
  );
};

export default WorkspaceCard;
