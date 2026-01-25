
import React, { useState, useEffect, useRef } from 'react';
import { LibraryItem, ChatMessage } from '../types';
import { summarizeItem, chatAboutItem } from '../services/geminiService';

interface ViewerModalProps {
  item: LibraryItem;
  onClose: () => void;
  onUpdateItem: (item: LibraryItem) => void;
}

export const ViewerModal: React.FC<ViewerModalProps> = ({ item, onClose, onUpdateItem }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [isChatting, setIsChatting] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const isIframeVideo = item.type === 'VIDEO' && item.fileUrl.includes('player.vdocipher.com');

  useEffect(() => {
    if (!item.aiSummary && !isSummarizing) {
      handleGenerateSummary();
    }
  }, [item.id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleGenerateSummary = async () => {
    setIsSummarizing(true);
    const summary = await summarizeItem(item);
    onUpdateItem({ ...item, aiSummary: summary });
    setIsSummarizing(false);
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isChatting) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsChatting(true);

    const responseText = await chatAboutItem(item, messages, input);
    const aiMsg: ChatMessage = { role: 'model', text: responseText };
    setMessages(prev => [...prev, aiMsg]);
    setIsChatting(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col md:flex-row bg-slate-900 overflow-hidden">
      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center justify-between px-6 bg-slate-800/50 border-b border-slate-700/50 backdrop-blur-md">
          <div className="flex items-center gap-4 text-white truncate">
            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
              <i className="fa-solid fa-arrow-left"></i>
            </button>
            <h2 className="font-bold truncate max-w-md">{item.name}</h2>
          </div>
          <div className="flex items-center gap-3">
             <a 
              href={item.fileUrl} 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white rounded-lg transition-colors text-sm"
            >
              <i className="fa-solid fa-external-link"></i> Open Original
            </a>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-black p-4 md:p-10 flex items-center justify-center">
          {item.type === 'PDF' ? (
            <iframe 
              src={`${item.fileUrl}#toolbar=0`} 
              className="w-full h-full max-w-5xl rounded-lg bg-white shadow-2xl"
              title={item.name}
            />
          ) : isIframeVideo ? (
            <div className="w-full h-full max-w-5xl rounded-lg overflow-hidden shadow-2xl bg-black flex items-center justify-center">
              <iframe 
                src={item.fileUrl}
                style={{ border: 0, width: '100%', height: '100%', aspectRatio: '16/9' }}
                allow="encrypted-media"
                allowFullScreen
                title="VdoCipher Player"
              />
            </div>
          ) : (
            <video 
              src={item.fileUrl} 
              controls 
              className="w-full h-full max-w-5xl rounded-lg shadow-2xl"
            />
          )}
        </div>
      </div>

      {/* AI Sidebar */}
      <div className="w-full md:w-[400px] flex flex-col bg-slate-50 border-l border-slate-200 h-[40vh] md:h-full">
        <div className="p-6 border-b border-slate-200 bg-white">
          <h3 className="text-xl font-bold text-slate-800 flex items-center gap-2 mb-2">
            <i className="fa-solid fa-sparkles text-indigo-500"></i> AI Assistant
          </h3>
          <div className="text-sm text-slate-500">
            Ask questions about this {item.type.toLowerCase()}.
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Summary Box */}
          <div className="bg-indigo-600 rounded-2xl p-5 text-white shadow-lg shadow-indigo-100 relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
               <i className="fa-solid fa-quote-right text-4xl"></i>
            </div>
            <h4 className="text-xs font-bold uppercase tracking-wider mb-2 opacity-80">AI Snapshot</h4>
            {isSummarizing ? (
              <div className="flex items-center gap-2 text-sm">
                <i className="fa-solid fa-spinner fa-spin"></i> Analyzing...
              </div>
            ) : (
              <p className="text-sm leading-relaxed italic">
                "{item.aiSummary || "Just a moment, I'm reading this for you..."}"
              </p>
            )}
          </div>

          {/* Chat Messages */}
          <div className="space-y-4">
            {messages.length === 0 && (
              <div className="text-center py-4">
                <p className="text-xs text-slate-400">Ask something like "Summarize the key takeaways" or "What is this about?"</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-indigo-600 text-white rounded-br-none' 
                  : 'bg-white text-slate-700 border border-slate-200 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isChatting && (
              <div className="flex justify-start">
                <div className="bg-white text-slate-400 border border-slate-200 rounded-2xl px-4 py-3 text-sm rounded-bl-none">
                  <i className="fa-solid fa-ellipsis fa-bounce"></i>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        <div className="p-4 bg-white border-t border-slate-200">
          <form onSubmit={handleSendMessage} className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the AI..."
              className="w-full pl-4 pr-12 py-3 bg-slate-100 rounded-xl text-sm border-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isChatting}
              className="absolute right-2 top-1.5 p-1.5 text-indigo-600 hover:text-indigo-800 disabled:opacity-30"
            >
              <i className="fa-solid fa-paper-plane text-lg"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
