
import React, { useState } from 'react';
import { LibraryItem, ItemType } from '../types';

interface UploadModalProps {
  onClose: () => void;
  onAdd: (item: LibraryItem) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [fileUrl, setFileUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newItem: LibraryItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || 'Untitled Document',
      description: description || 'No description provided.',
      type: 'PDF' as ItemType,
      fileUrl: fileUrl || 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
      uploader: 'Youssef',
      dateAdded: Date.now(),
      size: '0.5 MB',
      tags: ['New']
    };
    onAdd(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[150] flex items-center justify-center p-6 animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-gray-900/60 dark:bg-black/80 backdrop-blur-xl" onClick={onClose}></div>

      <div className="relative w-full max-w-xl bg-white dark:bg-slate-900 rounded-[3rem] shadow-2xl overflow-hidden border border-white/20 dark:border-white/5 animate-fade-up">
        <div className="px-10 pt-12 pb-8">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-black text-gray-900 dark:text-white tracking-tight">Add Archive</h2>
              <p className="text-[10px] font-black tracking-[0.2em] text-brand-600 dark:text-brand-400 uppercase mt-2">Neural Database Entry</p>
            </div>
            <button onClick={onClose} className="w-12 h-12 flex items-center justify-center bg-gray-100 dark:bg-white/5 rounded-2xl hover:bg-gray-200 dark:hover:bg-white/10 transition-all">
              <i className="fa-solid fa-xmark text-gray-500"></i>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 ml-1">Document Identity</label>
              <input
                type="text"
                placeholder="e.g. Project blueprints..."
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-6 py-4 bg-gray-50 dark:bg-white/5 border border-transparent rounded-[1.5rem] text-sm font-bold focus:ring-4 focus:ring-brand-500/10 focus:bg-white dark:focus:bg-slate-800 focus:border-brand-500 transition-all dark:text-white"
                required
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 ml-1">Archive Metadata</label>
              <textarea
                placeholder="Technical description of the asset..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-6 py-4 bg-gray-50 dark:bg-white/5 border border-transparent rounded-[1.5rem] text-sm font-bold focus:ring-4 focus:ring-brand-500/10 focus:bg-white dark:focus:bg-slate-800 focus:border-brand-500 transition-all dark:text-white resize-none"
              />
            </div>

            <div className="space-y-3">
              <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-gray-500 ml-1">Data Source (URL)</label>
              <input
                type="url"
                placeholder="https://archive.source/file.pdf"
                value={fileUrl}
                onChange={(e) => setFileUrl(e.target.value)}
                className="w-full px-6 py-4 bg-gray-50 dark:bg-white/5 border border-transparent rounded-[1.5rem] text-sm font-bold focus:ring-4 focus:ring-brand-500/10 focus:bg-white dark:focus:bg-slate-800 focus:border-brand-500 transition-all dark:text-white"
              />
            </div>

            <div className="pt-4 pb-4">
              <button
                type="submit"
                className="w-full py-5 bg-gray-900 dark:bg-white text-white dark:text-black rounded-[1.5rem] text-sm font-black shadow-xl shadow-gray-900/10 dark:shadow-none hover:scale-[1.02] active:scale-95 transition-all"
              >
                Upload to Vault
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};
