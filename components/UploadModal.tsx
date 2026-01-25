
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
      description: description || "Family shared content",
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
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-sm animate-in fade-in">
      <div className="bg-white w-full max-w-lg rounded-t-[2.5rem] sm:rounded-[2.5rem] shadow-2xl overflow-hidden animate-fade-up">
        <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-gray-900">Add to Library</h2>
            <p className="text-xs text-gray-400 font-medium mt-0.5 uppercase tracking-widest">Host: Youssef</p>
          </div>
          <button onClick={onClose} className="w-9 h-9 flex items-center justify-center hover:bg-gray-50 rounded-full transition-colors">
            <i className="fa-solid fa-xmark text-gray-400"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="relative">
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
              className="w-full flex flex-col items-center justify-center p-12 border-2 border-dashed border-gray-100 rounded-3xl hover:border-brand-500 hover:bg-brand-50 cursor-pointer transition-all text-center group"
            >
              <div className="w-14 h-14 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-300 mb-4 group-hover:text-brand-500 transition-colors">
                <i className="fa-solid fa-cloud-arrow-up text-2xl"></i>
              </div>
              <p className="text-sm font-bold text-gray-700">{file ? file.name : 'Select PDF File'}</p>
              <p className="text-xs text-gray-400 mt-1">Maximum file size: 50MB</p>
            </label>
          </div>

          <div className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 ml-1">Document Title</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name of the document"
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-brand-500/5 focus:bg-white focus:border-brand-500 transition-all"
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-400 ml-1">Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Brief summary of the content..."
                rows={3}
                className="w-full px-5 py-3 bg-gray-50 border border-gray-100 rounded-xl text-sm font-medium focus:ring-4 focus:ring-brand-500/5 focus:bg-white focus:border-brand-500 transition-all resize-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-2xl shadow-lg shadow-brand-500/20 active:scale-95 transition-all text-sm"
          >
            Upload to Vault
          </button>
        </form>
      </div>
    </div>
  );
};
