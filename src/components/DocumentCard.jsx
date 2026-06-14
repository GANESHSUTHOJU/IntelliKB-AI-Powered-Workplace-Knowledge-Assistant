import React, { useState } from 'react';
import { 
  FiFileText, FiLink, FiMessageSquare, FiMoreVertical, 
  FiTrash2, FiEye, FiDownload, FiBookOpen, FiLock, FiGlobe, FiUsers 
} from 'react-icons/fi';
import { useApp } from '../context/AppContext';

const DocumentCard = ({ doc, viewMode = 'grid', onView, onSummarize, onDelete, onEditTags }) => {
  const { currentUser } = useApp();
  const [showMenu, setShowMenu] = useState(false);

  const getDocIcon = (type) => {
    switch(type) {
      case 'Slack Thread':
        return <FiMessageSquare className="text-amber-500 w-5 h-5" />;
      case 'URL':
        return <FiLink className="text-emerald-500 w-5 h-5" />;
      default:
        return <FiFileText className="text-brand-blue w-5 h-5" />;
    }
  };

  const getSpaceIcon = (space) => {
    switch(space) {
      case 'personal':
        return <FiLock className="w-3 h-3 text-emerald-500" title="Personal Space" />;
      case 'team':
        return <FiUsers className="w-3 h-3 text-indigo-500" title="Team Space" />;
      default:
        return <FiGlobe className="w-3 h-3 text-brand-blue" title="Organization Space" />;
    }
  };

  const hasAccess = () => {
    if (doc.space === 'organization') return true;
    if (doc.space === 'team') {
      return currentUser.team === 'Engineering' || currentUser.role === 'Administrator' || doc.uploader === currentUser.name;
    }
    if (doc.space === 'personal') {
      return currentUser.role === 'Administrator' || doc.uploader === currentUser.name;
    }
    return false;
  };

  const handleActionClick = (actionFn) => {
    setShowMenu(false);
    actionFn(doc);
  };

  // ==========================================
  // GRID LAYOUT
  // ==========================================
  if (viewMode === 'grid') {
    return (
      <div className={`
        glass p-5 rounded-2xl flex flex-col justify-between h-[210px] relative transition-all duration-200 border shadow-sm group hover:shadow-md
        ${!hasAccess() ? 'opacity-60 saturate-50 border-red-200 bg-red-50/10 dark:border-red-950/20' : 'hover:border-slate-300 dark:hover:border-slate-700/80'}
      `}>
        {/* Top Section */}
        <div>
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-2 max-w-[80%]">
              <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-xl">
                {getDocIcon(doc.type)}
              </div>
              <div className="min-w-0">
                <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate" title={doc.name}>
                  {doc.name}
                </h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider">
                    {doc.type}
                  </span>
                  <span className="text-slate-300 dark:text-slate-700">•</span>
                  <span className="text-[9px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    {getSpaceIcon(doc.space)}
                    {doc.space.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            {/* Actions Menu */}
            <div className="relative">
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setShowMenu(prev => !prev);
                }}
                className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <FiMoreVertical className="w-4.5 h-4.5" />
              </button>

              {showMenu && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setShowMenu(false)} />
                  <div className="absolute right-0 mt-1 w-36 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xl rounded-xl z-20 p-1">
                    <button 
                      onClick={() => handleActionClick(onView)}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-left"
                    >
                      <FiEye className="w-3.5 h-3.5" /> View Content
                    </button>
                    <button 
                      onClick={() => handleActionClick(onSummarize)}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-left"
                    >
                      <FiBookOpen className="w-3.5 h-3.5" /> Summarize
                    </button>
                    {onEditTags && (
                      <button 
                        onClick={() => handleActionClick(onEditTags)}
                        className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-lg text-left"
                      >
                        <FiFileText className="w-3.5 h-3.5" /> Edit Tags
                      </button>
                    )}
                    <button 
                      onClick={() => handleActionClick(onDelete)}
                      className="w-full flex items-center gap-2 px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg text-left"
                    >
                      <FiTrash2 className="w-3.5 h-3.5" /> Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          <p className="mt-3 text-[11px] text-slate-500 dark:text-slate-400 line-clamp-3 leading-normal">
            {doc.summary}
          </p>
        </div>

        {/* Bottom Section */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/50 flex items-center justify-between">
          <div className="flex flex-wrap gap-1 max-w-[70%]">
            {doc.tags.slice(0, 2).map(tag => (
              <span key={tag} className="text-[9px] px-1.5 py-0.2 font-semibold text-brand-blue bg-brand-blue/5 rounded border border-brand-blue/10">
                #{tag}
              </span>
            ))}
            {doc.tags.length > 2 && (
              <span className="text-[8px] px-1 py-0.2 text-slate-400 font-semibold">
                +{doc.tags.length - 2}
              </span>
            )}
          </div>
          <span className="text-[10px] text-slate-400 dark:text-slate-500 font-mono">
            {doc.size}
          </span>
        </div>
      </div>
    );
  }

  // ==========================================
  // TABLE ROW LIST LAYOUT
  // ==========================================
  return (
    <tr className={`
      border-b border-slate-100 dark:border-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-900/10 transition-colors duration-150
      ${!hasAccess() ? 'opacity-50 saturate-50 bg-red-50/5' : ''}
    `}>
      <td className="px-6 py-4 whitespace-nowrap">
        <div className="flex items-center gap-3">
          <div className="p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg">
            {getDocIcon(doc.type)}
          </div>
          <div className="min-w-0">
            <p className="text-xs font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px]" title={doc.name}>
              {doc.name}
            </p>
            <p className="text-[9px] text-slate-400 dark:text-slate-500 font-mono">
              {doc.size} • {doc.type}
            </p>
          </div>
        </div>
      </td>
      <td className="px-6 py-4 whitespace-nowrap">
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
          {getSpaceIcon(doc.space)}
          {doc.space.toUpperCase()}
        </span>
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-xs text-slate-500 dark:text-slate-400">
        {doc.uploadDate}
      </td>
      <td className="px-6 py-4">
        <div className="flex flex-wrap gap-1 max-w-[220px]">
          {doc.tags.slice(0, 3).map(tag => (
            <span key={tag} className="text-[9px] px-1.5 py-0.2 font-semibold text-brand-blue bg-brand-blue/5 rounded border border-brand-blue/10">
              #{tag}
            </span>
          ))}
          {doc.tags.length > 3 && (
            <span className="text-[9px] text-slate-400 font-semibold px-1">
              +{doc.tags.length - 3}
            </span>
          )}
        </div>
      </td>
      <td className="px-6 py-4 text-xs text-slate-500 dark:text-slate-400 max-w-xs truncate">
        {doc.summary}
      </td>
      <td className="px-6 py-4 whitespace-nowrap text-right text-xs font-semibold">
        <div className="flex items-center justify-end gap-2">
          <button 
            onClick={() => onView(doc)}
            className="p-1.5 text-slate-500 hover:text-brand-blue hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
            title="View content details"
          >
            <FiEye className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onSummarize(doc)}
            className="p-1.5 text-slate-500 hover:text-brand-blue hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-all"
            title="Summarize key points"
          >
            <FiBookOpen className="w-4 h-4" />
          </button>
          <button 
            onClick={() => onDelete(doc)}
            className="p-1.5 text-slate-500 hover:text-brand-danger hover:bg-red-50 dark:hover:bg-red-950/20 rounded-lg transition-all"
            title="Delete document"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );
};

export default DocumentCard;
