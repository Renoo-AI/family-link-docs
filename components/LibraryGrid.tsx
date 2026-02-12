
import React from 'react';
import { LibraryItem } from '../types';

interface LibraryGridProps {
  items: LibraryItem[];
  onSelectItem: (item: LibraryItem) => void;
  searchTerm: string;
}

export const LibraryGrid: React.FC<LibraryGridProps> = ({ items, onSelectItem, searchTerm }) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center animate-fade-up">
        <div className="w-24 h-24 bg-gray-100 dark:bg-white/5 rounded-[2.5rem] flex items-center justify-center text-gray-300 dark:text-gray-700 mb-8 rotate-12">
          <i className="fa-solid fa-folder-open text-4xl"></i>
        </div>
        <h3 className="text-xl font-black text-gray-900 dark:text-white uppercase tracking-widest">
          {searchTerm ? 'No matching archives' : 'Vault is empty'}
        </h3>
        <p className="text-gray-400 dark:text-gray-500 text-sm mt-3 font-medium max-w-xs mx-auto">
          {searchTerm ? `We couldn't find any documents matching "${searchTerm}" in the neural database.` : 'Initialize your library by uploading your first secure document.'}
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
      {items.map((item, idx) => (
        <div 
          key={item.id}
          onClick={() => onSelectItem(item)}
          className="group premium-shadow glass-card rounded-[2.5rem] p-8 flex flex-col gap-6 cursor-pointer animate-fade-up relative overflow-hidden"
          style={{ animationDelay: `${idx * 100}ms` }}
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-500/20 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-700"></div>

          {/* File Thumbnail */}
          <div className="h-52 bg-gray-50/50 dark:bg-black/20 rounded-[2rem] flex items-center justify-center relative overflow-hidden group-hover:scale-[0.98] transition-transform duration-500">
            <div className="w-20 h-20 bg-white dark:bg-slate-800 rounded-3xl flex items-center justify-center shadow-xl border border-gray-100 dark:border-white/5 text-brand-600 dark:text-brand-400 group-hover:rotate-12 transition-all duration-500">
              <i className="fa-solid fa-file-pdf text-4xl"></i>
            </div>
            <div className="absolute top-5 right-5 glass border border-white/20 dark:border-white/5 px-3 py-1.5 rounded-xl text-[10px] font-black text-gray-500 dark:text-gray-400 uppercase tracking-widest">
              {item.size}
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-black text-gray-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors line-clamp-1 uppercase tracking-tight">
              {item.name}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-bold mt-2 leading-relaxed line-clamp-2">
              {item.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-gray-100/50 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-brand-50 dark:bg-brand-500/10 rounded-xl flex items-center justify-center text-[11px] font-black text-brand-600 dark:text-brand-400">
                {item.uploader[0]}
              </div>
              <span className="text-[11px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.1em]">{item.uploader}</span>
            </div>
            <div className="text-[10px] font-black text-gray-300 dark:text-gray-600 uppercase tracking-widest">
              {new Date(item.dateAdded).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
