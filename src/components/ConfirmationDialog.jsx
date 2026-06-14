import React from 'react';
import Modal from './Modal';
import { FiAlertTriangle } from 'react-icons/fi';

const ConfirmationDialog = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = "Confirm Action", 
  message = "Are you sure you want to proceed? This operation cannot be undone.", 
  confirmText = "Confirm", 
  cancelText = "Cancel",
  type = "danger" // danger, warning, primary
}) => {
  
  const buttonColors = {
    danger: 'bg-red-600 hover:bg-red-700 focus:ring-red-500/20 text-white',
    warning: 'bg-amber-500 hover:bg-amber-600 focus:ring-amber-500/20 text-white',
    primary: 'bg-brand-blue hover:bg-blue-700 focus:ring-brand-blue/20 text-white'
  };

  const iconColors = {
    danger: 'text-red-500 bg-red-500/10 border-red-500/20',
    warning: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
    primary: 'text-brand-blue bg-brand-blue/10 border-brand-blue/20'
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title} size="sm">
      <div className="flex flex-col items-center text-center">
        {/* Warning Symbol */}
        <div className={`p-3 rounded-full border mb-4 ${iconColors[type]}`}>
          <FiAlertTriangle className="w-6 h-6 animate-pulse-slow" />
        </div>

        <p className="text-xs text-slate-500 dark:text-slate-400 leading-normal">
          {message}
        </p>

        {/* Action Buttons */}
        <div className="flex items-center gap-3 mt-6 w-full">
          <button
            onClick={onClose}
            className="flex-1 py-2 text-xs font-bold border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            {cancelText}
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`flex-1 py-2 text-xs font-bold rounded-lg transition-colors focus:ring-4 focus:outline-none ${buttonColors[type]}`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default ConfirmationDialog;
