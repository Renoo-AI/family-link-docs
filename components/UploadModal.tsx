
import React, { useState } from 'react';
import { ItemType, LibraryItem } from '../types';

interface UploadModalProps {
  onClose: () => void;
  onAdd: (item: LibraryItem) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    const fileUrl = URL.createObjectURL(file);

    const newItem: LibraryItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || file.name,
      description: description || "Vault Document",
      type: 'PDF',
      fileUrl,
      uploader: 'Youssef',
      dateAdded: Date.now(),
      size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      tags: [],
    };

    onAdd(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-xl rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden animate-in slide-in-from-bottom duration-500">
        <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-[#F8F9FC]">
          <div>
            <h2 className="text-2xl font-black text-[#1D1D1F] tracking-tight">Upload Document</h2>
            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Uploader: Youssef</p>
          </div>
          <button onClick={onClose} className="w-10 h-10 flex items-center justify-center bg-white border border-slate-200 rounded-xl text-slate-400 hover:text-slate-600 active:scale-95 transition-all">
            <i className="fa-solid fa-xmark"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-8">
          <div className="space-y-4">
            <div className="relative group">
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="hidden"
                id="file-upload"
                required
              />
              <label 
                htmlFor="file-upload" 
                className="w-full flex flex-col items-center justify-center p-12 border-2 border-dashed border-slate-200 rounded-[2rem] hover:border-[#5B48EE] hover:bg-indigo-50/20 cursor-pointer transition-all text-center"
              >
                <div className="w-14 h-14 bg-white shadow-xl rounded-2xl flex items-center justify-center text-[#5B48EE] mb-4 border border-slate-50">
                  <i className="fa-solid fa-file-arrow-up text-2xl"></i>
                </div>
                <p className="text-sm font-black text-[#1D1D1F]">{file ? file.name : 'Choose PDF Document'}</p>
                <p className="text-xs text-slate-400 mt-1.5 font-medium">Drag and drop or tap to browse</p>
              </label>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">File Identifier</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. 1.pdf"
                  className="w-full px-6 py-4 bg-[#F4F6F9] border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-indigo-500/5 focus:bg-white transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 ml-2">Contextual Description</label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="What is this document for?"
                  rows={2}
                  className="w-full px-6 py-4 bg-[#F4F6F9] border-none rounded-2xl text-sm font-bold focus:ring-4 focus:ring-indigo-500/5 focus:bg-white transition-all resize-none"
                />
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-5 bg-[#5B48EE] hover:bg-[#4A39D1] text-white font-black text-sm uppercase tracking-[0.25em] rounded-2xl shadow-[0_15px_30px_rgba(91,72,238,0.25)] transition-all active:scale-[0.97]"
          >
            Add to Vault
          </button>
        </form>
      </div>
    </div>
  );
};
