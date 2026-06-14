import React, { useState, useRef } from 'react';
import { FiUploadCloud, FiFile, FiCheck, FiLoader, FiAlertCircle } from 'react-icons/fi';
import { useApp } from '../context/AppContext';

const UploadCard = ({ onUploadSuccess }) => {
  const { uploadDocument, activeSpace } = useApp();
  const [isDragActive, setIsDragActive] = useState(false);
  const [uploadState, setUploadState] = useState('idle'); // idle, uploading, success, error
  const [progress, setProgress] = useState(0);
  const [fileName, setFileName] = useState('');
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleFileProcess = async (file) => {
    if (!file) return;

    // Validate size (< 10MB)
    if (file.size > 10 * 1024 * 1024) {
      setUploadState('error');
      setFileName('File exceeds 10MB limit');
      return;
    }

    setFileName(file.name);
    setUploadState('uploading');
    setProgress(10);

    // Simulate progress ticker
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) {
          clearInterval(timer);
          return 90;
        }
        return prev + 15;
      });
    }, 250);

    try {
      const docResult = await uploadDocument(file, activeSpace);
      clearInterval(timer);
      setProgress(100);
      setUploadState('success');
      
      if (onUploadSuccess) {
        onUploadSuccess(docResult);
      }

      // Reset to idle after a brief duration
      setTimeout(() => {
        setUploadState('idle');
        setProgress(0);
        setFileName('');
      }, 3000);

    } catch (err) {
      clearInterval(timer);
      setUploadState('error');
      setFileName('AI Pipeline ingestion failed.');
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileProcess(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      handleFileProcess(e.target.files[0]);
    }
  };

  return (
    <div 
      onDragEnter={handleDrag}
      onDragOver={handleDrag}
      onDragLeave={handleDrag}
      onDrop={handleDrop}
      onClick={() => fileInputRef.current.click()}
      className={`
        glass p-8 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200 min-h-[200px]
        ${isDragActive 
          ? 'border-brand-blue bg-brand-blue/5 dark:bg-brand-blue/10 scale-[1.01]' 
          : 'border-slate-300 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700/80 hover:bg-slate-50/50 dark:hover:bg-slate-900/20'}
      `}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple={false}
        onChange={handleChange}
        accept=".pdf,.docx,.txt"
        className="hidden"
      />

      {uploadState === 'idle' && (
        <div className="space-y-3">
          <div className="p-3 bg-brand-blue/5 dark:bg-brand-blue/10 rounded-full text-brand-blue inline-flex">
            <FiUploadCloud className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              Drag & Drop file to upload
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Supports PDF, DOCX, TXT up to 10MB
            </p>
          </div>
          <button className="text-xs font-bold px-3.5 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-brand-blue hover:text-white dark:hover:bg-brand-blue text-slate-700 dark:text-slate-300 rounded-lg transition-all">
            Browse Files
          </button>
        </div>
      )}

      {uploadState === 'uploading' && (
        <div className="w-full max-w-xs space-y-4">
          <div className="p-3 bg-slate-100 dark:bg-slate-800 rounded-full text-brand-blue inline-flex animate-spin">
            <FiLoader className="w-6 h-6" />
          </div>
          <div className="text-left">
            <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-400">
              <span className="truncate max-w-[200px] block font-mono">{fileName}</span>
              <span>{progress}%</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mt-1.5">
              <div 
                className="h-full bg-brand-blue transition-all duration-300 rounded-full"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-semibold uppercase tracking-wider animate-pulse">
            AI Auto-Tagging & Summarizing Document...
          </p>
        </div>
      )}

      {uploadState === 'success' && (
        <div className="space-y-3">
          <div className="p-3 bg-emerald-500/10 text-emerald-500 rounded-full inline-flex">
            <FiCheck className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
              Ingested Successfully!
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-mono">
              {fileName}
            </p>
          </div>
          <p className="text-[10px] text-emerald-500 font-bold bg-emerald-500/5 px-2.5 py-0.5 rounded-full border border-emerald-500/10 inline-block">
            Indexed in Vector DB • Permissions Enforced
          </p>
        </div>
      )}

      {uploadState === 'error' && (
        <div className="space-y-3">
          <div className="p-3 bg-red-500/10 text-red-500 rounded-full inline-flex">
            <FiAlertCircle className="w-8 h-8" />
          </div>
          <div>
            <p className="text-sm font-bold text-red-500">
              Upload Failed
            </p>
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1 font-mono">
              {fileName}
            </p>
          </div>
          <p className="text-[10px] text-slate-400 dark:text-slate-500">
            Click here to try again
          </p>
        </div>
      )}
    </div>
  );
};

export default UploadCard;
