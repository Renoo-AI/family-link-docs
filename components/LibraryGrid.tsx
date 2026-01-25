
import React from 'react';
import { LibraryItem } from '../types';

interface LibraryGridProps {
  items: LibraryItem[];
  onSelectItem: (item: LibraryItem) => void;
  searchTerm: string;
}

export const LibraryGrid: React.FC<LibraryGridProps> = ({ items, onSelectItem, searchTerm }) => {
  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    item.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  if (filteredItems.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-gray-500">
        <i className="fa-solid fa-folder-open text-6xl mb-4 opacity-20"></i>
        <p className="text-xl font-medium">No items found in your library.</p>
        <p className="text-sm">Try a different search or add something new!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-4">
      {filteredItems.map((item) => (
        <div 
          key={item.id}
          onClick={() => onSelectItem(item)}
          className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden cursor-pointer group border border-slate-100 flex flex-col"
        >
          <div className="h-48 bg-slate-100 flex items-center justify-center relative overflow-hidden">
            {item.type === 'VIDEO' ? (
              <div className="absolute inset-0 flex items-center justify-center bg-slate-900/5 group-hover:bg-slate-900/10 transition-colors">
                <i className="fa-solid fa-circle-play text-5xl text-indigo-500 group-hover:scale-110 transition-transform"></i>
              </div>
            ) : (
              <i className="fa-solid fa-file-pdf text-6xl text-rose-500 group-hover:scale-110 transition-transform"></i>
            )}
            <div className="absolute top-3 right-3 bg-white/90 backdrop-blur px-2 py-1 rounded-lg text-xs font-bold shadow-sm">
              {item.type}
            </div>
          </div>
          <div className="p-5 flex-1 flex flex-col">
            <h3 className="text-lg font-bold text-slate-800 mb-1 line-clamp-1">{item.name}</h3>
            <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-1">
              {item.description}
            </p>
            <div className="flex items-center justify-between text-xs text-slate-400 border-t pt-4">
              <span className="flex items-center gap-1">
                <i className="fa-solid fa-user"></i> {item.uploader}
              </span>
              <span>{new Date(item.dateAdded).toLocaleDateString()}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
