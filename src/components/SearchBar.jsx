import React, { useState, useRef, useEffect } from 'react';
import { FiSearch, FiX, FiFileText, FiLink, FiMessageSquare } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

const SearchBar = () => {
  const { documents } = useApp();
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);

  // Close dropdown on click outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Compute search results dynamically on render
  const results = (() => {
    if (!query.trim()) return [];
    const searchTerm = query.toLowerCase();
    return documents.filter(doc => 
      doc.name.toLowerCase().includes(searchTerm) ||
      doc.tags.some(t => t.toLowerCase().includes(searchTerm)) ||
      doc.content.toLowerCase().includes(searchTerm)
    ).slice(0, 5);
  })();

  const getDocIcon = (type) => {
    if (type === 'Slack Thread') return <FiMessageSquare className="text-amber-500" />;
    if (type === 'URL') return <FiLink className="text-emerald-500" />;
    return <FiFileText className="text-brand-blue" />;
  };

  const handleClear = () => {
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div ref={containerRef} className="relative w-full max-w-lg">
      {/* Search Input Box */}
      <div className="relative">
        <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 dark:text-slate-500" />
        <input
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          placeholder="Global search documents, policies, slack threads..."
          className="w-full pl-10 pr-10 py-2 text-sm bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200/80 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-800 dark:focus:bg-slate-950"
        />
        {query && (
          <button 
            onClick={handleClear}
            className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-full hover:bg-slate-200/60 dark:hover:bg-slate-800"
          >
            <FiX className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Results Dropdown */}
      {isOpen && query.trim() && (
        <div className="absolute top-full left-0 right-0 z-50 mt-1.5 p-2 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 shadow-xl rounded-xl max-h-96 overflow-y-auto backdrop-blur-md">
          <div className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 border-b border-slate-100 dark:border-slate-800/60">
            Matching Documents ({results.length})
          </div>
          
          <div className="mt-1 space-y-0.5">
            {results.length > 0 ? (
              results.map(doc => (
                <div
                  key={doc.id}
                  onClick={() => {
                    // Navigate to documents tab or display modal in real app
                    // For safety, clear query & close dropdown
                    setIsOpen(false);
                    // Emit custom event to let components listen and focus on this file
                    const event = new CustomEvent('focus-document', { detail: doc.id });
                    window.dispatchEvent(event);
                    // Also redirect if needed
                    window.location.hash = `#/documents?id=${doc.id}`;
                  }}
                  className="flex items-start gap-3 p-2.5 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer group transition-all duration-150"
                >
                  <div className="mt-0.5 p-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg group-hover:bg-white dark:group-hover:bg-slate-900 transition-colors">
                    {getDocIcon(doc.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 truncate group-hover:text-brand-blue transition-colors">
                        {doc.name}
                      </p>
                      <span className="text-[10px] px-1.5 py-0.5 font-medium bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 rounded">
                        {doc.space.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 dark:text-slate-500 truncate mt-0.5">
                      {doc.summary}
                    </p>
                    <div className="flex items-center gap-1.5 mt-1">
                      {doc.tags.slice(0, 3).map(tag => (
                        <span key={tag} className="text-[9px] px-1 text-brand-blue bg-brand-blue/5 rounded border border-brand-blue/10">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-6 text-center">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  No matches found for "{query}"
                </p>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                  Try searching other key concepts like "leave", "reimbursement", or "database".
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default SearchBar;
