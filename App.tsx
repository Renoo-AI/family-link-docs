
import React, { useState, useEffect } from 'react';
import { LibraryItem } from './types';
import { LibraryGrid } from './components/LibraryGrid';
import { UploadModal } from './components/UploadModal';
import { ViewerModal } from './components/ViewerModal';

const STORAGE_KEY = 'family_vault_v5';

const App: React.FC = () => {
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse library data");
      }
    } else {
      const mockItems: LibraryItem[] = [
        {
          id: 'p-1',
          name: '1.pdf',
          description: 'Graphe de Montage et Gamme de Démontage - Core Course.',
          type: 'PDF',
          fileUrl: 'https://takiacademy.blob.core.windows.net/magazine-pdf-img/63152b5f1908d_cours-GRAPHE%20DE%20MONTAGE%20ET%20GAMME%20DE%20D%C3%89MONTAGE.pdf',
          uploader: 'Youssef',
          dateAdded: Date.now() - 1000,
          size: '1.2 MB',
          tags: ['Education'],
          aiSummary: 'A detailed technical guide covering assembly graphs and dismantling sequences for complex systems.'
        },
        {
          id: 'p-2',
          name: '2.pdf',
          description: 'Exercise Set 01 - Foundation Review.',
          type: 'PDF',
          fileUrl: 'https://takiacademy.blob.core.windows.net/magazine-pdf-img/63152c014e8c9_Exercice%2001.pdf',
          uploader: 'Youssef',
          dateAdded: Date.now() - 2000,
          size: '0.8 MB',
          tags: ['Exercise'],
          aiSummary: 'The first set of problems focusing on basic principles and introductory concepts.'
        },
        {
          id: 'p-3',
          name: '3.pdf',
          description: 'Exercise Set 02 - Intermediate Practice.',
          type: 'PDF',
          fileUrl: 'https://takiacademy.blob.core.windows.net/magazine-pdf-img/63152c6f57776_Exercice%2002.pdf',
          uploader: 'Youssef',
          dateAdded: Date.now() - 3000,
          size: '0.9 MB',
          tags: ['Exercise'],
          aiSummary: 'Continued practice with a focus on intermediate-level problem solving and practical application.'
        },
        {
          id: 'p-4',
          name: '4.pdf',
          description: 'Exercise Set 03 - Advanced Concepts.',
          type: 'PDF',
          fileUrl: 'https://takiacademy.blob.core.windows.net/magazine-pdf-img/63152cc3e9147_Exercice%2003.pdf',
          uploader: 'Youssef',
          dateAdded: Date.now() - 4000,
          size: '1.1 MB',
          tags: ['Exercise'],
          aiSummary: 'Advanced exercise document challenging the user with complex scenarios and deeper theory.'
        },
        {
          id: 'p-5',
          name: '5.pdf',
          description: 'Exercise Set 04 - Special Applications.',
          type: 'PDF',
          fileUrl: 'https://takiacademy.blob.core.windows.net/magazine-pdf-img/63152d387bd40_Exercice%2004.pdf',
          uploader: 'Youssef',
          dateAdded: Date.now() - 5000,
          size: '0.7 MB',
          tags: ['Exercise'],
          aiSummary: 'Specific case studies and applications that require creative problem-solving techniques.'
        },
        {
          id: 'p-6',
          name: '6.pdf',
          description: 'Exercise Set 05 - Comprehensive Review.',
          type: 'PDF',
          fileUrl: 'https://takiacademy.blob.core.windows.net/magazine-pdf-img/63152d8ba1e32_Exercice%2005.pdf',
          uploader: 'Youssef',
          dateAdded: Date.now() - 6000,
          size: '1.3 MB',
          tags: ['Exercise'],
          aiSummary: 'A final comprehensive review set that covers all previously learned materials.'
        }
      ];
      setItems(mockItems);
    }
  }, []);

  useEffect(() => {
    if (items.length > 0) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items]);

  const handleAddItem = (item: LibraryItem) => {
    setItems(prev => [item, ...prev]);
  };

  const handleUpdateItem = (updatedItem: LibraryItem) => {
    setItems(prev => prev.map(item => item.id === updatedItem.id ? updatedItem : item));
  };

  const filteredItems = items.filter(item => {
    const term = searchTerm.toLowerCase();
    return item.name.toLowerCase().includes(term) || item.description.toLowerCase().includes(term);
  });

  return (
    <div className="min-h-screen bg-[#F6F7F9] text-[#1D1D1F] selection:bg-[#5B48EE]/10 selection:text-[#5B48EE]">
      {/* Modern Blurred Header */}
      <header className="sticky top-0 z-40 bg-white/70 backdrop-blur-3xl border-b border-slate-200/40">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 shrink-0">
            <div className="w-11 h-11 bg-gradient-to-br from-[#5B48EE] to-[#3A29B7] rounded-[1.2rem] flex items-center justify-center text-white shadow-[0_10px_20px_-5px_rgba(91,72,238,0.3)]">
              <i className="fa-solid fa-vault text-lg"></i>
            </div>
            <div className="hidden xs:block">
              <h1 className="text-xl font-black tracking-tighter text-[#1D1D1F]">VAULT</h1>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full"></span>
                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">Encrypted Space</p>
              </div>
            </div>
          </div>

          <div className="flex-1 max-w-xl relative group">
            <i className="fa-solid fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-[#5B48EE] transition-colors"></i>
            <input 
              type="text" 
              placeholder="Search your library..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 sm:py-3 bg-white border border-slate-100 rounded-2xl text-sm font-semibold focus:ring-4 focus:ring-indigo-500/5 focus:border-[#5B48EE]/20 transition-all placeholder:text-slate-400"
            />
          </div>

          <div className="hidden sm:block">
            <button 
              onClick={() => setShowUploadModal(true)}
              className="px-6 py-2.5 bg-[#1D1D1F] hover:bg-black text-white font-bold rounded-xl shadow-lg transition-all active:scale-95 flex items-center gap-2"
            >
              <i className="fa-solid fa-arrow-up-from-bracket text-xs"></i>
              <span>Upload</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="max-w-7xl mx-auto px-6 py-10 sm:py-14">
        <div className="mb-12">
          <h2 className="text-3xl sm:text-4xl font-black text-[#1D1D1F] tracking-tight">
            Welcome back, <span className="text-[#5B48EE]">Youssef</span>
          </h2>
          <p className="text-slate-500 font-medium mt-2">Manage and analyze your family documents with AI.</p>
        </div>

        {/* Filters / Labels */}
        <div className="flex items-center gap-3 mb-10 overflow-x-auto no-scrollbar pb-1">
          <button className="px-5 py-2.5 bg-white border border-slate-200/60 rounded-xl text-xs font-black uppercase tracking-widest text-[#5B48EE] shadow-sm">All Docs</button>
          <button className="px-5 py-2.5 opacity-40 text-xs font-black uppercase tracking-widest text-slate-400 cursor-not-allowed">Archives</button>
          <button className="px-5 py-2.5 opacity-40 text-xs font-black uppercase tracking-widest text-slate-400 cursor-not-allowed">Trash</button>
        </div>

        <LibraryGrid 
          items={filteredItems} 
          onSelectItem={setSelectedItem} 
          searchTerm={searchTerm} 
        />
      </main>

      {/* Floating Bottom Nav for Mobile */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[calc(100%-48px)] max-w-sm z-50 sm:hidden">
        <div className="bg-[#1D1D1F]/90 backdrop-blur-2xl h-16 rounded-[2rem] border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center justify-around px-4">
          <button className="text-[#5B48EE] text-xl">
            <i className="fa-solid fa-layer-group"></i>
          </button>
          <button 
            onClick={() => setShowUploadModal(true)}
            className="w-14 h-14 bg-[#5B48EE] rounded-2xl flex items-center justify-center text-white shadow-xl shadow-indigo-500/20 relative -top-6 transition-transform active:scale-90"
          >
            <i className="fa-solid fa-plus text-xl"></i>
          </button>
          <button onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})} className="text-white/40 text-xl">
            <i className="fa-solid fa-arrow-up"></i>
          </button>
        </div>
      </div>

      {showUploadModal && (
        <UploadModal 
          onClose={() => setShowUploadModal(false)} 
          onAdd={handleAddItem}
        />
      )}

      {selectedItem && (
        <ViewerModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)}
          onUpdateItem={handleUpdateItem}
        />
      )}
    </div>
  );
};

export default App;
