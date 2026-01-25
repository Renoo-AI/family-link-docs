
import React, { useState, useEffect } from 'react';
import { LibraryItem } from './types';
import { LibraryGrid } from './components/LibraryGrid';
import { UploadModal } from './components/UploadModal';
import { ViewerModal } from './components/ViewerModal';

const STORAGE_KEY = 'family_haven_library_v1';

const App: React.FC = () => {
  const [items, setItems] = useState<LibraryItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [selectedItem, setSelectedItem] = useState<LibraryItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<'ALL' | 'PDF' | 'VIDEO'>('ALL');

  // Load initial data
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setItems(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse library data");
      }
    } else {
      // Mock data for first time view
      const mockItems: LibraryItem[] = [
        {
          id: 'vdocipher-1',
          name: 'Family Special Message',
          description: 'A special video shared with the family library.',
          type: 'VIDEO',
          fileUrl: 'https://player.vdocipher.com/v2/?otp=20160313versUSE32317LXIt4fSGeZeaPBq9Ww5nbk71EDFJmVS8iJwBAHlcmPBp&playbackInfo=eyJ2aWRlb0lkIjoiOGM2ODQ3NDE4MThiNGE2MDljN2VlMDAyMjE5MzA3OGYifQ%3D%3D',
          uploader: 'Family Admin',
          dateAdded: Date.now(),
          size: 'Stream',
          tags: ['Family', 'Special'],
          aiSummary: 'A private family video message shared via secure streaming.'
        },
        {
          id: '1',
          name: 'Grandma\'s Birthday Video',
          description: 'A beautiful collection of messages for her 80th birthday. Everyone was there!',
          type: 'VIDEO',
          fileUrl: 'https://www.w3schools.com/html/mov_bbb.mp4',
          uploader: 'Alice',
          dateAdded: Date.now() - 86400000 * 2,
          size: '45.2 MB',
          tags: ['Family', 'Celebration'],
          aiSummary: 'A heartwarming celebration of Grandma\'s 80th birthday featuring video messages from family members.'
        },
        {
          id: '2',
          name: 'Home Renovation Plans 2024',
          description: 'The architectural blueprints for the new kitchen and patio area.',
          type: 'PDF',
          fileUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
          uploader: 'Bob',
          dateAdded: Date.now() - 86400000 * 5,
          size: '1.4 MB',
          tags: ['House', 'Project'],
          aiSummary: 'Technical architectural plans detailing the renovation of the kitchen and patio spaces.'
        }
      ];
      setItems(mockItems);
    }
  }, []);

  // Save to localStorage whenever items change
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
    if (activeFilter === 'ALL') return true;
    return item.type === activeFilter;
  });

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Header */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <i className="fa-solid fa-house-chimney-heart text-xl"></i>
            </div>
            <h1 className="text-xl font-bold text-slate-800 hidden sm:block">Family Haven</h1>
          </div>

          <div className="flex-1 max-w-xl mx-8 relative hidden md:block">
            <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
            <input 
              type="text" 
              placeholder="Search documents, videos, tags..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-12 pr-4 py-2.5 bg-slate-100 border-none rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
          </div>

          <div className="flex items-center gap-3">
            <button 
              onClick={() => setShowUploadModal(true)}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-2xl shadow-lg shadow-indigo-200 transition-all transform active:scale-95"
            >
              <i className="fa-solid fa-plus"></i> <span className="hidden sm:inline">Add New</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full py-8 px-4">
        {/* Mobile Search */}
        <div className="md:hidden mb-6 relative">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input 
            type="text" 
            placeholder="Search library..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        {/* Filter Bar */}
        <div className="flex items-center justify-between mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <div className="flex gap-2">
            {(['ALL', 'PDF', 'VIDEO'] as const).map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
                  activeFilter === filter 
                  ? 'bg-slate-800 text-white shadow-md' 
                  : 'bg-white text-slate-500 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {filter === 'ALL' ? 'Everything' : filter}
              </button>
            ))}
          </div>
          <p className="text-sm text-slate-400 hidden md:block">
            {filteredItems.length} items in library
          </p>
        </div>

        {/* Grid Display */}
        <LibraryGrid 
          items={filteredItems} 
          onSelectItem={setSelectedItem} 
          searchTerm={searchTerm} 
        />
      </main>

      {/* Modals */}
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

      {/* Simple Footer */}
      <footer className="py-10 text-center text-slate-400 text-sm border-t border-slate-100 mt-12">
        <p>&copy; 2024 Family Haven Library &bull; Secured with AI &bull; Built for Memories</p>
      </footer>
    </div>
  );
};

export default App;
