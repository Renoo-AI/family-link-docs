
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
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-16 h-16 bg-gray-50 rounded-3xl flex items-center justify-center text-gray-300 mb-4">
          <i className="fa-solid fa-folder-open text-2xl"></i>
        </div>
        <p className="text-gray-500 font-semibold">No documents found</p>
        <p className="text-gray-400 text-sm mt-1">Try adjusting your search query</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
      {items.map((item, idx) => (
        <div 
          key={item.id}
          onClick={() => onSelectItem(item)}
          className="group card-shadow bg-white rounded-[2rem] border border-gray-100 p-6 flex flex-col gap-5 cursor-pointer animate-fade-up"
          style={{ animationDelay: `${idx * 100}ms` }}
        >
          {/* File Thumbnail Concept */}
          <div className="h-44 bg-gray-50 rounded-2xl flex items-center justify-center relative overflow-hidden">
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-gray-50 text-brand-600">
              <i className="fa-solid fa-file-pdf text-3xl"></i>
            </div>
            <div className="absolute top-4 right-4 bg-brand-100 text-brand-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
              {item.size}
            </div>
          </div>

          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-900 group-hover:text-brand-600 transition-colors line-clamp-1">
              {item.name}
            </h3>
            <p className="text-gray-500 text-sm font-medium mt-1 leading-relaxed line-clamp-2">
              {item.description}
            </p>
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-gray-50">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center text-[10px] font-bold text-gray-600">
                {item.uploader[0]}
              </div>
              <span className="text-xs font-semibold text-gray-500 tracking-tight">{item.uploader}</span>
            </div>
            <div className="text-gray-300 text-[10px] font-bold uppercase tracking-widest">
              {new Date(item.dateAdded).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
