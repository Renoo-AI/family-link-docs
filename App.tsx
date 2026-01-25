
import React, { useState, useEffect } from 'react';
import { LibraryItem } from './types';
import { LibraryGrid } from './components/LibraryGrid';
import { UploadModal } from './components/UploadModal';
import { ViewerModal } from './components/ViewerModal';

const STORAGE_KEY = 'family_vault_elegant_v1';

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
        console.error("Failed to restore library session");
      }
    } else {
      const initialItems: LibraryItem[] = [
        {
          id: '1',
          name: 'Course Assembly Guide.pdf',
          description: 'Educational material regarding assembly and dismantling procedures.',
          type: 'PDF',
          fileUrl: 'https://takiacademy.blob.core.windows.net/magazine-pdf-img/63152b5f1908d_cours-GRAPHE%20DE%20MONTAGE%20ET%20GAMME%20DE%20D%C3%89MONTAGE.pdf',
          uploader: 'Youssef',
          dateAdded: Date.now(),
          size: '1.2 MB',
          tags: ['Education'],
          aiSummary: 'A comprehensive technical course detailing system assembly graphs and dismantling sequences.'
        },
        {
          id: '2',
          name: 'Practical Exercise 01.pdf',
          description: 'Introductory practical exercises for foundation building.',
          type: 'PDF',
          fileUrl: 'https://takiacademy.blob.core.windows.net/magazine-pdf-img/63152c014e8c9_Exercice%2001.pdf',
          uploader: 'Youssef',
          dateAdded: Date.now() - 3600000,
          size: '0.8 MB',
          tags: ['Exercise'],
          aiSummary: 'Introductory problem sets focused on verifying basic system understanding.'
        },
        {
          id: '3',
          name: 'Practical Exercise 02.pdf',
          description: 'Intermediate level exercises with practical applications.',
          type: 'PDF',
          fileUrl: 'https://takiacademy.blob.core.windows.net/magazine-pdf-img/63152c6f57776_Exercice%2002.pdf',
          uploader: 'Youssef',
          dateAdded: Date.now() - 7200000,
          size: '0.9 MB',
          tags: ['Exercise'],
          aiSummary: 'Detailed scenarios requiring system analysis and step-by-step resolution.'
        }
      ];
      setItems(initialItems);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen">
      {/* Refined Navigation Bar */}
      <header className="sticky top-0 z-40 glass border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-16 sm:h-20 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 shrink-0">
            <div className="w-9 h-9 bg-brand-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20">
              <i className="fa-solid fa-book-bookmark text-sm"></i>
            </div>
            <h1 className="text-xl font-bold tracking-tight text-gray-900 hidden sm:block">Family Library</h1>
          </div>

          <div className="flex-1 max-w-xl relative group">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-600 transition-colors"></i>
            <input 
              type="text" 
              placeholder="Search library documents..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-2.5 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-brand-500/5 focus:bg-white focus:border-brand-500 transition-all placeholder:text-gray-400"
            />
          </div>

          <button 
            onClick={() => setShowUploadModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-gray-900 hover:bg-black text-white rounded-2xl text-sm font-bold shadow-sm transition-all active:scale-95 shrink-0"
          >
            <i className="fa-solid fa-plus"></i>
            <span className="hidden xs:inline">Add Item</span>
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-12">
        <div className="mb-10 animate-fade-up">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Archives</h2>
          <p className="text-gray-500 text-sm mt-2 font-medium">
            Authorized and shared by <span className="text-brand-600 font-bold">Youssef</span>
          </p>
        </div>

        <LibraryGrid 
          items={filteredItems} 
          onSelectItem={setSelectedItem} 
          searchTerm={searchTerm} 
        />
      </main>

      {/* Simplified Mobile HUD (Optional) */}
      <nav className="sm:hidden fixed bottom-6 left-1/2 -translate-x-1/2 glass border border-gray-100 px-6 py-3 rounded-3xl shadow-2xl flex items-center gap-8 z-40">
        <button className="text-brand-600">
          <i className="fa-solid fa-house text-xl"></i>
        </button>
        <button 
          onClick={() => setShowUploadModal(true)}
          className="w-12 h-12 bg-gray-900 text-white rounded-full flex items-center justify-center shadow-lg active:scale-90 transition-all"
        >
          <i className="fa-solid fa-upload"></i>
        </button>
        <button className="text-gray-400">
          <i className="fa-solid fa-user text-xl"></i>
        </button>
      </nav>

      {showUploadModal && (
        <UploadModal 
          onClose={() => setShowUploadModal(false)} 
          onAdd={(item) => setItems(prev => [item, ...prev])}
        />
      )}

      {selectedItem && (
        <ViewerModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)}
          onUpdateItem={(updated) => setItems(prev => prev.map(i => i.id === updated.id ? updated : i))}
        />
      )}
    </div>
  );
};

export default App;
