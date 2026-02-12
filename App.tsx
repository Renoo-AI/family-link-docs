
import React, { useState, useEffect } from 'react';
import { LibraryItem } from './types';
import { LibraryGrid } from './components/LibraryGrid';
import { UploadModal } from './components/UploadModal';
import { ViewerModal } from './components/ViewerModal';

const STORAGE_KEY = 'family_vault_elegant_v1';
const THEME_KEY = 'vault_theme_v1';

const App: React.FC = () => {
  const [items, setItems] = useState<LibraryItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        }
      } catch (e) {
        console.error('Failed to parse items', e);
      }
    }
    return [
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
  });

  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  useEffect(() => {
    // Initialize theme
    const savedTheme = localStorage.getItem(THEME_KEY) as 'light' | 'dark' | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.className = savedTheme;
    } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
      setTheme('dark');
      document.documentElement.className = 'dark';
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem(THEME_KEY, newTheme);
    document.documentElement.className = newTheme;
  };

  const filteredItems = items.filter(item => 
    item.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    item.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col min-h-screen selection:bg-brand-500 selection:text-white transition-colors duration-500">
      {/* Navigation Bar */}
      <header className="sticky top-0 z-40 glass border-b border-gray-200/50 dark:border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between gap-8">
          <div className="flex items-center gap-4 shrink-0">
            <div className="w-10 h-10 bg-brand-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20 rotate-3">
              <i className="fa-solid fa-vault text-lg"></i>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xl font-extrabold tracking-tight text-gray-900 dark:text-white leading-none">VAULT</h1>
              <p className="text-[10px] font-bold text-brand-600 dark:text-brand-400 tracking-[0.2em] mt-1">LIBRARY</p>
            </div>
          </div>

          <div className="flex-1 max-w-2xl relative group">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-500 transition-colors"></i>
            <input 
              type="text" 
              placeholder="Search your library..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-gray-100/50 dark:bg-white/5 border border-transparent rounded-2xl text-sm font-medium focus:ring-4 focus:ring-brand-500/10 focus:bg-white dark:focus:bg-slate-900 focus:border-brand-500 transition-all placeholder:text-gray-400 dark:text-white"
            />
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="w-11 h-11 flex items-center justify-center rounded-2xl bg-gray-100/80 dark:bg-white/5 border border-transparent hover:border-gray-200 dark:hover:border-white/10 transition-all text-gray-600 dark:text-gray-400 active:scale-95"
            >
              <i className={`fa-solid ${theme === 'light' ? 'fa-moon' : 'fa-sun'} text-lg`}></i>
            </button>
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center gap-2 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-black rounded-2xl text-sm font-bold shadow-xl shadow-gray-900/10 dark:shadow-none hover:scale-[1.02] active:scale-95 transition-all shrink-0"
            >
              <i className="fa-solid fa-plus"></i>
              <span className="hidden md:inline">Add Document</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-6 py-16">
        <div className="mb-12 animate-fade-up">
          <div className="flex items-center gap-3 mb-2">
             <div className="h-[2px] w-8 bg-brand-600 rounded-full"></div>
             <p className="text-xs font-bold text-brand-600 dark:text-brand-400 uppercase tracking-widest">Digital Archives</p>
          </div>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white tracking-tight">Your Library</h2>
          <p className="text-gray-500 dark:text-gray-400 text-base mt-4 font-medium max-w-2xl">
            Securely managed and AI-analyzed documents shared by <span className="text-gray-900 dark:text-white font-bold">Youssef</span>.
          </p>
        </div>

        <LibraryGrid 
          items={filteredItems} 
          onSelectItem={setSelectedItem} 
          searchTerm={searchTerm} 
        />
      </main>

      {/* Footer / Mobile Nav */}
      <footer className="border-t border-gray-100 dark:border-white/5 py-12 px-6 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3 opacity-50 grayscale">
             <div className="w-8 h-8 bg-gray-400 rounded-lg flex items-center justify-center text-white">
                <i className="fa-solid fa-vault text-xs"></i>
             </div>
             <span className="text-sm font-bold tracking-wider dark:text-white">VAULT v1.0</span>
          </div>
          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} Modern Vault System. All rights reserved.
          </p>
        </div>
      </footer>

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
