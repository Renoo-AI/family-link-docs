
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
    <div className="fixed inset-0 z-[100] flex flex-col lg:flex-row bg-[#FBFBFD] overflow-hidden animate-in fade-in transition-all duration-300">
      {/* Header Bar */}
      <header className="absolute top-0 inset-x-0 h-16 sm:h-20 flex items-center justify-between px-6 z-[130] bg-white border-b border-gray-100">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose} 
            className="w-10 h-10 flex items-center justify-center hover:bg-gray-50 rounded-full transition-all active:scale-90"
          >
            <i className="fa-solid fa-chevron-left text-gray-900"></i>
          </button>
          <div className="hidden xs:block">
            <h2 className="text-gray-900 font-bold text-sm sm:text-base leading-tight truncate max-w-[200px] sm:max-w-md">{item.name}</h2>
            <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-0.5">VAULT DOCUMENT</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <a 
            href={item.fileUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-xl text-xs font-bold transition-all"
          >
            <i className="fa-solid fa-download"></i> Download
          </a>
          <button 
            onClick={() => setShowChat(!showChat)}
            className={`w-10 h-10 flex lg:hidden items-center justify-center rounded-xl transition-all ${
              showChat ? 'bg-brand-600 text-white shadow-lg' : 'bg-gray-100 text-gray-700'
            }`}
          >
            <i className="fa-solid fa-sparkles"></i>
          </button>
        </div>
      </header>

      {/* Main Document Content */}
      <div className="flex-1 relative flex items-center justify-center p-4 pt-20 pb-20 lg:pb-4 transition-all duration-500 bg-gray-50">
        <div className="w-full h-full max-w-5xl bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 animate-fade-up">
          <iframe 
            src={`${item.fileUrl}#view=FitH`} 
            className="w-full h-full border-none"
            title={item.name}
          />
        </div>
      </div>

      {/* AI Assistant Sidebar */}
      <div className={`
        fixed lg:static inset-x-0 bottom-0 lg:inset-auto z-[120]
        w-full lg:w-[420px] bg-white lg:h-full flex flex-col border-t lg:border-t-0 lg:border-l border-gray-100 shadow-[0_-12px_48px_rgba(0,0,0,0.1)] lg:shadow-none transition-all duration-500 rounded-t-[2.5rem] lg:rounded-none
        ${showChat ? 'translate-y-0 h-[85vh] lg:h-full' : 'translate-y-full lg:translate-y-0 h-0 lg:h-full'}
      `}>
        <div className="lg:hidden h-1.5 w-10 bg-gray-100 rounded-full mx-auto my-4 shrink-0"></div>

        <div className="px-8 pb-6 pt-4 lg:pt-24 border-b border-gray-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand-50 rounded-xl flex items-center justify-center text-brand-600">
              <i className="fa-solid fa-sparkles text-sm"></i>
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-900 leading-tight">AI Assistant</h3>
              <p className="text-[10px] font-bold tracking-widest text-gray-400 uppercase mt-0.5">Powered by Gemini</p>
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-8 space-y-8 no-scrollbar">
          {/* AI Summary Card */}
          <div className="bg-gray-50 rounded-[1.5rem] p-6 text-gray-800 border border-gray-100 shadow-sm">
             <div className="relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-brand-600 block mb-3">Document Summary</span>
                {isSummarizing ? (
                  <div className="flex items-center gap-3 text-sm font-medium text-gray-400 animate-pulse">
                    <i className="fa-solid fa-circle-notch fa-spin"></i> Analyzing content...
                  </div>
                ) : (
                  <p className="text-sm leading-relaxed font-medium text-gray-600 italic">
                    {item.aiSummary || "Generating summary insights..."}
                  </p>
                )}
             </div>
          </div>

          {/* Conversation Area */}
          <div className="space-y-6 pb-20">
            {messages.length === 0 && (
              <div className="py-12 text-center opacity-40">
                <i className="fa-regular fa-comment-dots text-2xl mb-3 block"></i>
                <p className="text-xs font-bold uppercase tracking-widest">Ask a question</p>
              </div>
            )}
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-[1.25rem] px-5 py-3.5 text-sm font-medium leading-relaxed shadow-sm ${
                  msg.role === 'user' 
                  ? 'bg-brand-600 text-white rounded-br-none' 
                  : 'bg-white text-gray-800 border border-gray-100 rounded-bl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isChatting && (
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-full px-6 py-3 flex gap-1.5 animate-pulse">
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                  <div className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>
        </div>

        {/* Input Interface */}
        <div className="p-6 bg-white border-t border-gray-50 mt-auto">
          <form onSubmit={handleSendMessage} className="relative flex items-center gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask the AI about this file..."
              className="flex-1 pl-5 pr-12 py-4 bg-gray-50 border border-gray-100 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-brand-500/5 focus:bg-white focus:border-brand-500 transition-all text-gray-900"
            />
            <button 
              type="submit"
              disabled={!input.trim() || isChatting}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-gray-900 text-white rounded-xl shadow-lg active:scale-95 transition-transform disabled:opacity-20"
            >
              <i className="fa-solid fa-paper-plane text-xs"></i>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
