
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
      <div className="flex flex-col items-center justify-center py-32 text-center animate-in fade-in zoom-in duration-700">
        <div className="w-20 h-20 bg-white rounded-3xl flex items-center justify-center text-slate-200 border border-slate-100 shadow-xl mb-6">
          <i className="fa-solid fa-folder-open text-3xl"></i>
        </div>
        <p className="text-xl font-black text-[#1D1D1F]">Nothing found</p>
        <p className="text-slate-400 font-medium mt-1">Try a different search term.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in slide-in-from-bottom-8 duration-700">
      {items.map((item, idx) => (
        <div 
          key={item.id}
          onClick={() => onSelectItem(item)}
          className="group bg-white rounded-[2.2rem] border border-slate-200/50 shadow-sm hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.08)] hover:-translate-y-2 transition-all duration-500 cursor-pointer overflow-hidden flex flex-col relative"
          style={{ transitionDelay: `${idx * 40}ms` }}
        >
          {/* Visual Thumb */}
          <div className="h-44 bg-[#F1F3F6] relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-[#5B48EE]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            
            <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center text-rose-500 shadow-xl group-hover:scale-110 transition-transform duration-700 group-hover:-rotate-3">
              <i className="fa-solid fa-file-pdf text-3xl"></i>
            </div>

            <div className="absolute bottom-4 left-6">
               <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">PDF Document</span>
            </div>
          </div>

          {/* Details */}
          <div className="p-7 pt-6 flex-1 flex flex-col">
            <div className="flex items-center justify-between mb-4">
               <span className="px-3 py-1 bg-indigo-50 text-[#5B48EE] rounded-full text-[10px] font-black uppercase tracking-widest">{item.size}</span>
               <span className="text-[10px] font-bold text-slate-300">
                 {new Date(item.dateAdded).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
               </span>
            </div>
            
            <h3 className="text-xl font-black text-[#1D1D1F] leading-tight mb-3 group-hover:text-[#5B48EE] transition-colors">
              {item.name}
            </h3>
            
            <p className="text-slate-500 text-sm font-medium leading-relaxed line-clamp-2 flex-1 mb-6">
              {item.description}
            </p>

            <div className="flex items-center gap-3 pt-5 border-t border-slate-50">
              <div className="w-8 h-8 bg-gradient-to-tr from-[#5B48EE] to-indigo-400 rounded-lg flex items-center justify-center text-[11px] font-black text-white shadow-lg shadow-indigo-100">
                {item.uploader[0]}
              </div>
              <span className="text-xs font-bold text-[#1D1D1F]">{item.uploader}</span>
              <div className="ml-auto w-8 h-8 rounded-full flex items-center justify-center bg-slate-50 text-slate-400 group-hover:bg-[#1D1D1F] group-hover:text-white transition-all">
                <i className="fa-solid fa-chevron-right text-[10px]"></i>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
