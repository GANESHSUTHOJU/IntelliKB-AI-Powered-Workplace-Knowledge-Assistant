import React, { useState } from 'react';
import { FiBookOpen, FiSearch, FiSliders, FiFileText } from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import SummaryCard from '../components/SummaryCard';
import EmptyState from '../components/EmptyState';
import Modal from '../components/Modal';

const Summaries = () => {
  const { documents, activeSpace } = useApp();
  const [searchVal, setSearchVal] = useState('');

  // Modals state for document viewing
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);

  // Filter documents by space and search query
  const summarizedDocs = documents.filter(doc => {
    if (doc.space !== activeSpace) return false;

    if (searchVal.trim()) {
      const query = searchVal.toLowerCase();
      const matchName = doc.name.toLowerCase().includes(query);
      const matchTag = doc.tags.some(t => t.toLowerCase().includes(query));
      const matchSummary = doc.summary.toLowerCase().includes(query);
      return matchName || matchTag || matchSummary;
    }
    return true;
  });

  const handleInspectDoc = (doc) => {
    setSelectedDoc(doc);
    setIsViewOpen(true);
  };

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-850 pb-4">
        <div>
          <h2 className="text-xl font-bold font-display text-slate-850 dark:text-white leading-none">
            Executive Summaries
          </h2>
          <p className="text-xs text-slate-450 dark:text-slate-500 font-semibold mt-1">
            AI-generated summaries, key takeaways, and action items in **{activeSpace.toUpperCase()} Space**.
          </p>
        </div>

        {/* Local Search input */}
        <div className="relative w-full sm:max-w-xs">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchVal}
            onChange={(e) => setSearchVal(e.target.value)}
            placeholder="Search summaries..."
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-800 dark:focus:bg-slate-950 dark:focus:border-brand-blue"
          />
        </div>
      </div>

      {/* Summarized documents list */}
      {summarizedDocs.length > 0 ? (
        <div className="space-y-4 max-w-4xl">
          {summarizedDocs.map(doc => (
            <SummaryCard 
              key={doc.id} 
              doc={doc} 
              onView={handleInspectDoc} 
            />
          ))}
        </div>
      ) : (
        <EmptyState 
          icon={FiBookOpen}
          title="No Summaries Found"
          description="Try changing the active workspace scope or search queries to find ingested summary files."
          action={
            <button 
              onClick={() => setSearchVal('')}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-250 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-350 rounded-xl border border-slate-200/40 dark:border-slate-750"
            >
              Reset Search
            </button>
          }
        />
      )}

      {/* Document Inspector Modal */}
      <Modal isOpen={isViewOpen} onClose={() => setIsViewOpen(false)} title="Document Inspector">
        {selectedDoc && (
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                {selectedDoc.name}
              </h4>
              <p className="text-[10px] text-slate-450 font-mono mt-0.5">
                Type: {selectedDoc.type} | Size: {selectedDoc.size} | Date Ingested: {selectedDoc.uploadDate}
              </p>
            </div>

            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-150/40 dark:border-slate-850/20 text-xs leading-relaxed">
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Overview Summary</label>
              <p className="text-slate-700 dark:text-slate-350 font-medium">
                {selectedDoc.summary}
              </p>
            </div>

            <div>
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Index Content Vector</label>
              <div className="bg-slate-950 text-emerald-400 p-3 rounded-xl font-mono text-[11px] max-h-48 overflow-y-auto border border-slate-800">
                {selectedDoc.content}
              </div>
            </div>
          </div>
        )}
      </Modal>

    </div>
  );
};

export default Summaries;
