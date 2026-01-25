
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
    <div className="fixed inset-0 z-[100] flex flex-col lg:flex-row bg-[#0E0E10] overflow-hidden animate-in fade-in duration-500">
      {/* Immersive Header */}
      <header className="fixed top-0 inset-x-0 h-20 flex items-center justify-between px-6 z-[110] pointer-events-none">
        <button 
          onClick={onClose} 
          className="w-12 h-12 flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-3xl text-white rounded-[1.2rem] transition-all active:scale-90 pointer-events-auto border border-white/10 shadow-2xl"
        >
          <i className="fa-solid fa-arrow-left"></i>
        </button>
        
        <div className="flex-1 text-center px-6 pointer-events-auto">
          <h2 className="text-white font-black text-lg tracking-tight truncate drop-shadow-xl">{item.name}</h2>
          <p className="text-white/40 text-[9px] uppercase tracking-[0.4em] font-black mt-0.5">VAULT DOCUMENT</p>
        </div>

        <button 
          onClick={() => setShowChat(!showChat)}
          className={`w-12 h-12 flex lg:hidden items-center justify-center rounded-[1.2rem] transition-all active:scale-90 pointer-events-auto shadow-2xl ${
            showChat ? 'bg-[#5B48EE] text-white' : 'bg-white/10 text-white backdrop-blur-3xl'
          }`}
        >
          <i className="fa-solid fa-message-sparkles"></i>
        </button>
        <div className="hidden lg:block w-12"></div>
      </header>

      {/* Main Viewport */}
      <div className="flex-1 relative flex items-center justify-center p-4 pt-24 pb-24 lg:pb-4">
        <div className="w-full h-full max-w-5xl bg-white rounded-[2.5rem] overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] transform animate-in zoom-in-95 duration-1000 border border-white/5">
          <iframe 
            src={`${item.fileUrl}#view=FitH&toolbar=0`} 
            className="w-full h-full border-none"
            title={item.name}
          />
          {/* Overlay to handle potential touch scrolling issues on some mobile browsers */}
          <div className="absolute bottom-4 right-4 lg:hidden">
            <a 
              href={item.fileUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="bg-[#1D1D1F] text-white px-5 py-2.5 rounded-full text-xs font-black uppercase tracking-widest shadow-xl border border-white/10"
            >
              Open Full Blob
            </a>
          </div>
        </div>
      </div>

      {/* AI Assistant Side-Drawer */}
      <div className={`
        fixed lg:static inset-x-0 bottom-0 lg:inset-auto z-[120]
        w-full lg:w-[460px] bg-white lg:h-full flex flex-col shadow-[0_-20px_80px_rgba(0,0,0,0.3)] lg:shadow-none transition-all duration-700 lg:duration-300 rounded-t-[3rem] lg:rounded-none
        ${showChat ? 'translate-y-0 h-[85vh] lg:h-full' : 'translate-y-full lg:translate-y-0 h-0 lg:h-full'}
      `}>
        {/* Mobile Drag Handle */}
        <div className="lg:hidden flex justify-center p-4">
          <div className="w-12 h-1.5 bg-slate-200 rounded-full"></div>
        </div>

        <div className="px-8 pb-6 pt-2 lg:pt-8 border-b border-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center text-[#5B48EE]">
              <i className="fa-solid fa-brain-circuit text-lg"></i>
            </div>
            <div>
              <h3 className="text-2xl font-black text-[#1D1D1F] tracking-tight">AI Assistant</h3>
              <p className="text-[10px] font-black uppercase tracking-widest text-[#5B48EE] mt-0.5">Intelligent Analysis</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-8 py-8 space-y-8 no-scrollbar">
          {/* AI Snapshot */}
          <div className="bg-[#1D1D1F] rounded-[2.2rem] p-7 text-white relative overflow-hidden group shadow-2xl">
             <div className="relative z-10">
                <div className="flex items-center gap-2 mb-4">
                   <div className="w-2 h-2 bg-[#5B48EE] rounded-full animate-pulse"></div>
                   <span className="text-[10px] font-black uppercase tracking-[0.2em] text-[#5B48EE]">Briefing</span>
                </div>
                {isSummarizing ? (
                  <div className="flex items-center gap-4 text-sm font-bold text-white/30 italic">
                    <i className="fa-solid fa-spinner fa-spin"></i> Analyzing context...
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed font-semibold italic text-slate-100">
                    "{item.aiSummary || "Generating insight..."}"
                  </p>
                )}
             </div>
             <i className="fa-solid fa-pen-nib absolute -bottom-6 -right-6 text-[10rem] text-white/5 rotate-12"></i>
          </div>

          {/* Conversation History */}
          <div className="space-y-6">
            {messages.length === 0 && (
              <div className="py-12 px-8 text-center bg-[#F8F9FC] rounded-[2rem] border-2 border-dashed border-slate-100">
                <p className="text-xs font-black text-slate-300 uppercase tracking-widest">No active session</p>
                <p className="text-xs text-slate-400 mt-2 font-medium">Ask Youssef's Assistant anything about this doc.</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2 duration-300`}>
                <div className={`max-w-[85%] rounded-[1.5rem] px-5 py-3.5 text-sm font-bold shadow-sm leading-relaxed ${
                  msg.role === 'user' 
                  ? 'bg-[#5B48EE] text-white rounded-br-none' 
                  : 'bg-[#F4F6F9] text-[#1D1D1F] rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isChatting && (
              <div className="flex justify-start">
                <div className="bg-[#F4F6F9] text-slate-400 rounded-[1.5rem] px-6 py-4 rounded-bl-none flex gap-1.5">
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.2s]"></span>
                    <span className="w-1.5 h-1.5 bg-slate-300 rounded-full animate-bounce [animation-delay:0.4s]"></span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Action Tray */}
        <div className="p-8 bg-white border-t border-slate-50">
          <form onSubmit={handleSendMessage} className="relative flex items-center gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Query the document..."
              className="flex-1 pl-6 pr-14 py-4.5 bg-[#F4F6F9] border-none rounded-[1.5rem] text-sm font-black focus:ring-4 focus:ring-[#5B48EE]/10 focus:bg-white transition-all"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isChatting}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-11 h-11 flex items-center justify-center bg-[#1D1D1F] text-white rounded-2xl disabled:opacity-20 shadow-xl active:scale-90 transition-transform"
            >
              <i className="fa-solid fa-paper-plane"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
