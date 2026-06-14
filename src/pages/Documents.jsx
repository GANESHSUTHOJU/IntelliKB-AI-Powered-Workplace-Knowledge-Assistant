import React, { useState, useEffect } from 'react';
import { 
  FiFileText, FiGrid, FiList, FiPlus, FiSearch, FiSliders, 
  FiX, FiEye, FiTag, FiCalendar, FiHardDrive 
} from 'react-icons/fi';
import { useApp } from '../context/AppContext';
import DocumentCard from '../components/DocumentCard';
import UploadCard from '../components/UploadCard';
import EmptyState from '../components/EmptyState';
import Modal from '../components/Modal';
import ConfirmationDialog from '../components/ConfirmationDialog';
import SummaryCard from '../components/SummaryCard';

const Documents = () => {
  const { 
    documents, deleteDocument, editDocumentTags, activeSpace 
  } = useApp();

  const [viewMode, setViewMode] = useState('grid');
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest'); // newest, oldest, name, size
  
  // Modals state
  const [selectedDoc, setSelectedDoc] = useState(null);
  const [isViewOpen, setIsViewOpen] = useState(false);
  const [isSummarizeOpen, setIsSummarizeOpen] = useState(false);
  const [isEditTagsOpen, setIsEditTagsOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [showUploadZone, setShowUploadZone] = useState(false);

  // Edit tags fields
  const [tagInput, setTagInput] = useState('');
  const [activeDocTags, setActiveDocTags] = useState([]);

  // Check if search bar redirect trigger is captured
  useEffect(() => {
    const handleFocusDoc = (e) => {
      const docId = e.detail;
      const target = documents.find(d => d.id === docId);
      if (target) {
        setSelectedDoc(target);
        setIsViewOpen(true);
      }
    };
    window.addEventListener('focus-document', handleFocusDoc);
    return () => window.removeEventListener('focus-document', handleFocusDoc);
  }, [documents]);

  // Handle URL hashes on load (from search triggers)
  useEffect(() => {
    const queryParams = new URLSearchParams(window.location.hash.split('?')[1]);
    const focusId = queryParams.get('id');
    if (focusId) {
      const target = documents.find(d => d.id === focusId);
      if (target) {
        setTimeout(() => {
          setSelectedDoc(target);
          setIsViewOpen(true);
        }, 0);
      }
    }
  }, [documents]);

  // 1. Filter documents by workspace activeSpace AND search text AND type filters
  const filteredDocs = documents.filter(doc => {
    // Space filter
    if (doc.space !== activeSpace) return false;
    
    // Type filter
    if (typeFilter !== 'all') {
      if (typeFilter === 'PDF' && doc.type !== 'PDF') return false;
      if (typeFilter === 'DOCX' && doc.type !== 'DOCX') return false;
      if (typeFilter === 'TXT' && doc.type !== 'TXT') return false;
      if (typeFilter === 'URL' && doc.type !== 'URL') return false;
      if (typeFilter === 'Slack Thread' && doc.type !== 'Slack Thread') return false;
    }

    // Search query match
    if (searchQuery.trim()) {
      const term = searchQuery.toLowerCase();
      const matchName = doc.name.toLowerCase().includes(term);
      const matchSummary = doc.summary.toLowerCase().includes(term);
      const matchTag = doc.tags.some(t => t.toLowerCase().includes(term));
      return matchName || matchSummary || matchTag;
    }

    return true;
  });

  // 2. Sort documents
  const sortedDocs = [...filteredDocs].sort((a, b) => {
    if (sortBy === 'newest') return new Date(b.uploadDate) - new Date(a.uploadDate);
    if (sortBy === 'oldest') return new Date(a.uploadDate) - new Date(b.uploadDate);
    if (sortBy === 'name') return a.name.localeCompare(b.name);
    if (sortBy === 'size') {
      const parseSize = (sz) => {
        const val = parseFloat(sz.split(' ')[0]);
        const unit = sz.split(' ')[1];
        if (unit === 'KB') return val * 1024;
        return val * 1024 * 1024;
      };
      return parseSize(b.size) - parseSize(a.size);
    }
    return 0;
  });

  // Open specific modals
  const handleView = (doc) => {
    setSelectedDoc(doc);
    setIsViewOpen(true);
  };

  const handleSummarize = (doc) => {
    setSelectedDoc(doc);
    setIsSummarizeOpen(true);
  };

  const handleEditTags = (doc) => {
    setSelectedDoc(doc);
    setActiveDocTags(doc.tags);
    setTagInput('');
    setIsEditTagsOpen(true);
  };

  const handleDeletePrompt = (doc) => {
    setSelectedDoc(doc);
    setIsDeleteOpen(true);
  };

  const executeDelete = () => {
    if (selectedDoc) {
      deleteDocument(selectedDoc.id);
      setSelectedDoc(null);
    }
  };

  const handleAddTag = (e) => {
    e.preventDefault();
    if (tagInput.trim() && !activeDocTags.includes(tagInput.trim())) {
      setActiveDocTags(prev => [...prev, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setActiveDocTags(prev => prev.filter(t => t !== tagToRemove));
  };

  const saveTags = () => {
    if (selectedDoc) {
      editDocumentTags(selectedDoc.id, activeDocTags);
      setIsEditTagsOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Upper header action area */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200/60 dark:border-slate-850 pb-4">
        <div>
          <h2 className="text-xl font-bold font-display text-slate-850 dark:text-white leading-none">
            Document Repository
          </h2>
          <p className="text-xs text-slate-450 dark:text-slate-500 font-semibold mt-1">
            Managing files inside **{activeSpace.toUpperCase()} SPACE**. Access controls are actively enforced.
          </p>
        </div>

        <button
          onClick={() => setShowUploadZone(prev => !prev)}
          className="flex items-center gap-2 px-4 py-2 bg-brand-blue hover:bg-blue-700 text-white rounded-xl text-xs font-bold tracking-wide shadow shadow-brand-blue/10 transition-all"
        >
          <FiPlus className="w-4.5 h-4.5" />
          {showUploadZone ? 'Close Uploader' : 'Ingest Document'}
        </button>
      </div>

      {/* Upload Zone Drawer */}
      {showUploadZone && (
        <div className="transition-all duration-300">
          <UploadCard 
            onUploadSuccess={(newDoc) => {
              setShowUploadZone(false);
              // Open success preview
              handleView(newDoc);
            }} 
          />
        </div>
      )}

      {/* Sorting, filtering and search toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-3 rounded-2xl shadow-sm">
        
        {/* Local Search Input */}
        <div className="relative w-full md:max-w-xs">
          <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search this workspace..."
            className="w-full pl-10 pr-4 py-2 text-xs bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-xl focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 focus:border-brand-blue transition-all dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-800 dark:focus:bg-slate-950 dark:focus:border-brand-blue"
          />
        </div>

        {/* Filters and Views Group */}
        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto justify-between md:justify-end">
          
          {/* File Types Selector */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Type</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="bg-slate-50 dark:bg-slate-850/60 border border-slate-200 dark:border-slate-800 text-xs px-2.5 py-1.5 rounded-xl text-slate-700 dark:text-slate-350 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            >
              <option value="all">All Formats</option>
              <option value="PDF">PDF Only</option>
              <option value="DOCX">DOCX Only</option>
              <option value="TXT">TXT Only</option>
              <option value="URL">Web URLs</option>
              <option value="Slack Thread">Slack Threads</option>
            </select>
          </div>

          {/* Sorter Selector */}
          <div className="flex items-center gap-1.5 text-xs">
            <span className="text-slate-400 font-bold uppercase tracking-wider text-[9px]">Sort</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-slate-50 dark:bg-slate-850/60 border border-slate-200 dark:border-slate-800 text-xs px-2.5 py-1.5 rounded-xl text-slate-700 dark:text-slate-350 focus:outline-none focus:ring-2 focus:ring-brand-blue/20"
            >
              <option value="newest">Newest Ingest</option>
              <option value="oldest">Oldest Ingest</option>
              <option value="name">Alphabetical (A-Z)</option>
              <option value="size">Size (Large - Small)</option>
            </select>
          </div>

          {/* View Mode Toggle Buttons */}
          <div className="flex items-center gap-0.5 bg-slate-100 dark:bg-slate-800/80 p-0.5 rounded-xl">
            <button
              onClick={() => setViewMode('grid')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'grid' ? 'bg-white dark:bg-slate-900 text-brand-blue shadow-sm' : 'text-slate-500 hover:text-slate-850'}`}
              title="Grid view"
            >
              <FiGrid className="w-4 h-4" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`p-1.5 rounded-lg transition-all ${viewMode === 'list' ? 'bg-white dark:bg-slate-900 text-brand-blue shadow-sm' : 'text-slate-500 hover:text-slate-850'}`}
              title="Table view"
            >
              <FiList className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>

      {/* Ingested list display rendering */}
      {sortedDocs.length > 0 ? (
        viewMode === 'grid' ? (
          /* Grid View Layout */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sortedDocs.map(doc => (
              <DocumentCard
                key={doc.id}
                doc={doc}
                viewMode="grid"
                onView={handleView}
                onSummarize={handleSummarize}
                onDelete={handleDeletePrompt}
                onEditTags={handleEditTags}
              />
            ))}
          </div>
        ) : (
          /* Table View List Layout */
          <div className="glass overflow-hidden border border-slate-200/60 dark:border-slate-800/60 rounded-2xl shadow-sm bg-white dark:bg-slate-900">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800 text-left">
                <thead className="bg-slate-50 dark:bg-slate-950/20 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800/60">
                  <tr>
                    <th scope="col" className="px-6 py-3">Document Name</th>
                    <th scope="col" className="px-6 py-3">Space</th>
                    <th scope="col" className="px-6 py-3">Upload Date</th>
                    <th scope="col" className="px-6 py-3">Tags</th>
                    <th scope="col" className="px-6 py-3">AI Summary Preview</th>
                    <th scope="col" className="px-6 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800 bg-white dark:bg-slate-900">
                  {sortedDocs.map(doc => (
                    <DocumentCard
                      key={doc.id}
                      doc={doc}
                      viewMode="list"
                      onView={handleView}
                      onSummarize={handleSummarize}
                      onDelete={handleDeletePrompt}
                      onEditTags={handleEditTags}
                    />
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )
      ) : (
        /* Empty results placeholder */
        <EmptyState 
          title="No documents matching parameters" 
          description={`No files found in this workspace query. Try changing scopes or search queries.`}
          action={
            <button 
              onClick={() => {
                setSearchQuery('');
                setTypeFilter('all');
              }}
              className="px-4 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-350 rounded-xl"
            >
              Reset Filters
            </button>
          }
        />
      )}

      {/* ==========================================
          MODALS & INTERACTIVE POPUPS
          ========================================== */}

      {/* 1. File Details Inspection Modal */}
      <Modal isOpen={isViewOpen} onClose={() => setIsViewOpen(false)} title="Ingested Document Inspector">
        {selectedDoc && (
          <div className="space-y-4">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white font-display">
                {selectedDoc.name}
              </h4>
              <p className="text-[10px] text-slate-400 font-mono mt-0.5">
                File Type: {selectedDoc.type} | Size: {selectedDoc.size} | Date Ingested: {selectedDoc.uploadDate}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Workspace:</span>
              <span className="px-2 py-0.5 rounded text-[9.5px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-350 uppercase">
                {selectedDoc.space} Space
              </span>
            </div>

            {/* AI Summary paragraph */}
            <div className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-150/40 dark:border-slate-850/20">
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-1">AI Summary Overview</label>
              <p className="text-xs text-slate-750 dark:text-slate-300 leading-relaxed font-medium">
                {selectedDoc.summary}
              </p>
            </div>

            {/* Simulated Content Text */}
            <div>
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-1">Ingested Content Vector Stream</label>
              <div className="bg-slate-950 text-emerald-400 p-3 rounded-xl font-mono text-[11px] max-h-48 overflow-y-auto border border-slate-800">
                {selectedDoc.content}
              </div>
            </div>

            {/* Tags Cloud */}
            <div>
              <label className="text-[9px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">Document Tags</label>
              <div className="flex flex-wrap gap-1.5">
                {selectedDoc.tags.map(t => (
                  <span key={t} className="text-[10px] px-2 py-0.5 font-bold text-brand-blue bg-brand-blue/5 rounded border border-brand-blue/10">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </Modal>

      {/* 2. AI Summaries Expanded Popup */}
      <Modal isOpen={isSummarizeOpen} onClose={() => setIsSummarizeOpen(false)} title="AI Summary Dashboard">
        {selectedDoc && (
          <SummaryCard doc={selectedDoc} onView={(doc) => {
            setIsSummarizeOpen(false);
            handleView(doc);
          }} />
        )}
      </Modal>

      {/* 3. Edit Tags Modal */}
      <Modal isOpen={isEditTagsOpen} onClose={() => setIsEditTagsOpen(false)} title="Edit Document Tags">
        {selectedDoc && (
          <div className="space-y-4">
            <p className="text-xs text-slate-400 dark:text-slate-500 font-semibold leading-normal">
              Managing tags for **{selectedDoc.name}**. AI suggestions are mapped in semantic search indexing.
            </p>

            {/* Active tags cloud */}
            <div className="flex flex-wrap gap-1.5 p-3 border border-slate-200 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/40">
              {activeDocTags.map(t => (
                <span 
                  key={t} 
                  className="flex items-center gap-1 text-xs px-2.5 py-0.8 font-semibold text-brand-blue bg-brand-blue/5 rounded-full border border-brand-blue/10"
                >
                  #{t}
                  <button 
                    onClick={() => handleRemoveTag(t)}
                    className="text-slate-400 hover:text-slate-600 ml-1 rounded-full p-0.5 hover:bg-slate-200"
                  >
                    <FiX className="w-3 h-3" />
                  </button>
                </span>
              ))}
            </div>

            {/* Tag add input form */}
            <form onSubmit={handleAddTag} className="flex gap-2">
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                placeholder="Add custom tag..."
                className="flex-1 px-3 py-1.8 text-xs bg-slate-50 text-slate-800 placeholder-slate-400 border border-slate-200 rounded-lg focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-blue/20 dark:bg-slate-900 dark:text-slate-100 dark:placeholder-slate-500 dark:border-slate-800 dark:focus:bg-slate-950"
              />
              <button 
                type="submit"
                className="px-3.5 py-1.8 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold rounded-lg border border-slate-200/50 dark:border-slate-750"
              >
                Add Tag
              </button>
            </form>

            <div className="flex items-center gap-3 pt-3 border-t border-slate-100 dark:border-slate-800/60 w-full">
              <button
                onClick={() => setIsEditTagsOpen(false)}
                className="flex-1 py-2 text-xs font-bold border border-slate-200 dark:border-slate-800 text-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={saveTags}
                className="flex-1 py-2 text-xs font-bold bg-brand-blue hover:bg-blue-750 text-white rounded-lg transition-colors shadow shadow-brand-blue/10"
              >
                Save Tags
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* 4. Delete Confirmation Dialog */}
      <ConfirmationDialog
        isOpen={isDeleteOpen}
        onClose={() => setIsDeleteOpen(false)}
        onConfirm={executeDelete}
        title="Delete Document"
        message={selectedDoc ? `Are you sure you want to delete "${selectedDoc.name}"? This will permanently remove the document from the vector indexing database.` : ''}
        confirmText="Permanently Delete"
        cancelText="Keep File"
      />

    </div>
  );
};

export default Documents;
