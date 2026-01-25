
import React, { useState } from 'react';
import { ItemType, LibraryItem } from '../types';

interface UploadModalProps {
  onClose: () => void;
  onAdd: (item: LibraryItem) => void;
}

export const UploadModal: React.FC<UploadModalProps> = ({ onClose, onAdd }) => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<ItemType>('PDF');
  const [uploader, setUploader] = useState('');
  const [file, setFile] = useState<File | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file) return;

    // In a real app, you'd upload the file and get a URL.
    // For this prototype, we'll create a local blob URL.
    const fileUrl = URL.createObjectURL(file);

    const newItem: LibraryItem = {
      id: Math.random().toString(36).substr(2, 9),
      name: name || file.name,
      description,
      type,
      fileUrl,
      uploader: uploader || 'Anonymous Member',
      dateAdded: Date.now(),
      size: (file.size / (1024 * 1024)).toFixed(2) + ' MB',
      tags: [],
    };

    onAdd(newItem);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="px-8 py-6 border-b border-slate-100 flex justify-between items-center bg-indigo-50/50">
          <h2 className="text-2xl font-bold text-indigo-900">Add to Library</h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600">
            <i className="fa-solid fa-xmark text-xl"></i>
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Item Type</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setType('PDF')}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${
                  type === 'PDF' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-100 text-slate-500 hover:border-slate-200'
                }`}
              >
                <i className="fa-solid fa-file-pdf"></i> PDF Document
              </button>
              <button
                type="button"
                onClick={() => setType('VIDEO')}
                className={`flex items-center justify-center gap-2 p-3 rounded-xl border-2 transition-all ${
                  type === 'VIDEO' ? 'border-indigo-500 bg-indigo-50 text-indigo-700' : 'border-slate-100 text-slate-500 hover:border-slate-200'
                }`}
              >
                <i className="fa-solid fa-video"></i> Video
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Select File</label>
            <div className="relative">
              <input
                type="file"
                accept={type === 'PDF' ? '.pdf' : 'video/*'}
                onChange={(e) => setFile(e.target.files?.[0] || null)}
                className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer border border-slate-200 rounded-xl p-2"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Display Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g., Summer Trip 2024"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="What is this about? Tell the family!"
              rows={3}
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Your Name</label>
            <input
              type="text"
              value={uploader}
              onChange={(e) => setUploader(e.target.value)}
              placeholder="Who is uploading this?"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl shadow-lg shadow-indigo-200 transition-all transform active:scale-95 mt-4"
          >
            Upload to Family Library
          </button>
        </form>
      </div>
    </div>
  );
};
