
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
  const [showChat, setShowChat] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!item.aiSummary && !isSummarizing) {
      handleGenerateSummary();
    }
    if (window.innerWidth >= 1024) setShowChat(true);
  }, [item.id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, showChat]);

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
    <div className="fixed inset-0 z-[100] flex flex-col lg:flex-row bg-[#FBFBFD] dark:bg-slate-950 overflow-hidden animate-in fade-in transition-all duration-500">
      {/* Header Bar */}
      <header className="absolute top-0 inset-x-0 h-20 flex items-center justify-between px-8 z-[130] glass border-b border-gray-200/50 dark:border-white/5">
        <div className="flex items-center gap-5">
          <button 
            onClick={onClose} 
            className="w-12 h-12 flex items-center justify-center bg-white dark:bg-white/5 hover:bg-gray-100 dark:hover:bg-white/10 rounded-2xl transition-all active:scale-90 border border-gray-100 dark:border-white/10 shadow-sm"
          >
            <i className="fa-solid fa-chevron-left text-gray-900 dark:text-white"></i>
          </button>
          <div className="hidden xs:block">
            <h2 className="text-gray-900 dark:text-white font-black text-lg leading-tight truncate max-w-[200px] sm:max-w-md">{item.name}</h2>
            <div className="flex items-center gap-2 mt-1">
               <span className="w-2 h-2 bg-brand-500 rounded-full animate-pulse"></span>
               <p className="text-gray-400 dark:text-gray-500 text-[10px] font-black uppercase tracking-[0.2em]">Vault Secure Asset</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a 
            href={item.fileUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-3 px-6 py-3 bg-gray-900 dark:bg-white text-white dark:text-black rounded-2xl text-xs font-black transition-all hover:scale-[1.02] active:scale-95"
          >
            <i className="fa-solid fa-download"></i> Download
          </a>
          <button 
            onClick={() => setShowChat(!showChat)}
            className={`w-12 h-12 flex lg:hidden items-center justify-center rounded-2xl transition-all ${
              showChat ? 'bg-brand-600 text-white shadow-lg shadow-brand-500/30 rotate-12' : 'bg-white dark:bg-white/5 text-gray-700 dark:text-gray-300 border border-gray-100 dark:border-white/10'
            }`}
          >
            <i className="fa-solid fa-sparkles"></i>
          </button>
        </div>
      </header>

      {/* Main Document Content */}
      <div className="flex-1 relative flex items-center justify-center p-6 pt-24 pb-24 lg:pb-6 transition-all duration-500 bg-gray-50 dark:bg-black/40">
        <div className="w-full h-full max-w-5xl bg-white dark:bg-slate-900 rounded-[3rem] overflow-hidden shadow-2xl border border-gray-100 dark:border-white/5 animate-fade-up">
          <iframe 
            src={`${item.fileUrl}#view=FitH`} 
            className="w-full h-full border-none grayscale-[0.2] dark:grayscale-0 dark:invert-[0.02]"
            title={item.name}
          />
        </div>
      </div>

      {/* AI Assistant Sidebar */}
      <div className={`
        fixed lg:static inset-x-0 bottom-0 lg:inset-auto z-[120]
        w-full lg:w-[460px] bg-white dark:bg-slate-900 lg:h-full flex flex-col border-t lg:border-t-0 lg:border-l border-gray-100 dark:border-white/5 shadow-[0_-20px_60px_rgba(0,0,0,0.15)] lg:shadow-none transition-all duration-700 rounded-t-[3rem] lg:rounded-none
        ${showChat ? 'translate-y-0 h-[88vh] lg:h-full' : 'translate-y-full lg:translate-y-0 h-0 lg:h-full'}
      `}>
        <div className="lg:hidden h-1.5 w-12 bg-gray-200 dark:bg-white/10 rounded-full mx-auto my-6 shrink-0"></div>

        <div className="px-10 pb-8 pt-4 lg:pt-24">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-brand-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-brand-500/20 rotate-6">
              <i className="fa-solid fa-robot text-lg"></i>
            </div>
            <div>
              <h3 className="text-2xl font-black text-gray-900 dark:text-white leading-tight">AI Insights</h3>
              <p className="text-[10px] font-black tracking-[0.2em] text-brand-600 dark:text-brand-400 uppercase mt-1">Gemini Intelligence</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-10 py-4 space-y-10 no-scrollbar">
          {/* AI Summary Card */}
          <div className="relative overflow-hidden bg-gray-50 dark:bg-white/[0.03] rounded-[2.5rem] p-8 border border-gray-100 dark:border-white/5">
             <div className="absolute top-0 right-0 w-32 h-32 bg-brand-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
             <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                   <div className="h-[1px] w-4 bg-brand-500"></div>
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400 block">Executive Summary</span>
                </div>
                {isSummarizing ? (
                  <div className="flex items-center gap-4 text-sm font-bold text-gray-400 animate-pulse">
                    <i className="fa-solid fa-circle-notch fa-spin"></i> Synthesizing archive...
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed font-bold text-gray-700 dark:text-gray-300 italic">
                    "{item.aiSummary || "Awaiting neural connection to generate summary insights..."}"
                  </p>
                )}
             </div>
          </div>

          {/* Conversation Area */}
          <div className="space-y-8 pb-32">
            {messages.length === 0 && (
              <div className="py-16 text-center opacity-20 dark:opacity-10 grayscale">
                <i className="fa-solid fa-comment-nodes text-4xl mb-6 block"></i>
                <p className="text-xs font-black uppercase tracking-[0.3em]">Neural Interface Active</p>
                <p className="text-[10px] font-medium mt-2 uppercase tracking-widest">Query the document intelligence</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start animate-fade-up'}`}>
                <div className={`max-w-[90%] rounded-[2rem] px-6 py-4 text-sm font-bold leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-gray-900 dark:bg-white text-white dark:text-black rounded-tr-none'
                  : 'bg-gray-50 dark:bg-white/[0.05] text-gray-800 dark:text-gray-200 border border-gray-100 dark:border-white/5 rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
                <span className="text-[9px] font-black text-gray-400 dark:text-gray-600 uppercase tracking-widest mt-2 px-2">
                  {msg.role === 'user' ? 'You' : 'VAULT AI'}
                </span>
              </div>
            ))}
            {isChatting && (
              <div className="flex justify-start animate-fade-up">
                <div className="bg-gray-100 dark:bg-white/5 rounded-2xl px-6 py-4 flex gap-2 items-center">
                  <div className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
                  <div className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
                  <div className="w-1.5 h-1.5 bg-brand-500 rounded-full animate-bounce"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Input Interface */}
        <div className="p-8 pb-10 bg-white dark:bg-slate-900 border-t border-gray-100 dark:border-white/5 mt-auto glass">
          <form onSubmit={handleSendMessage} className="relative flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Query the AI..."
              className="flex-1 pl-6 pr-14 py-5 bg-gray-50 dark:bg-white/5 border border-transparent rounded-[1.5rem] text-sm font-bold focus:ring-4 focus:ring-brand-500/10 focus:bg-white dark:focus:bg-slate-800 focus:border-brand-500 transition-all text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-600"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isChatting}
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-12 h-12 flex items-center justify-center bg-gray-900 dark:bg-white text-white dark:text-black rounded-2xl shadow-xl active:scale-95 transition-all disabled:opacity-20 disabled:scale-100"
            >
              <i className="fa-solid fa-paper-plane-top rotate-45 text-sm"></i>
              <i className="fa-solid fa-arrow-right text-xs"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
