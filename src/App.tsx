import React, { useState, useRef, useEffect } from 'react';
import { Send, FlaskConical, BookOpen, Atom, History, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { ChemistryMessage } from './components/ChemistryMessage';
import { chatWithGemini, Message } from './services/gemini';

export default function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'model',
      text: 'নমস্কার! আমি "ChemiGenius", আপনার রসায়ন বিশেষজ্ঞ এবং টিউটর। আমি আপনাকে রসায়নের জটিল বিষয়গুলো সহজভাবে বুঝতে সাহায্য করব। আপনি পর্যায় সারণি, রাসায়নিক বন্ধন বা জৈব রসায়ন সম্পর্কে যেকোনো প্রশ্ন করতে পারেন।\n\nHello! I am "ChemiGenius", your elite Chemistry Specialist and Tutor. I am here to help you master chemistry concepts from primary to university level. Ask me anything about stoichiometry, organic mechanisms, or molecular geometry!'
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await chatWithGemini(messages, input);
      setMessages(prev => [...prev, { role: 'model', text: response || 'দুঃখিত, আমি উত্তর দিতে পারছি না।' }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { role: 'model', text: 'একটি ত্রুটি ঘটেছে। অনুগ্রহ করে আবার চেষ্টা করুন।' }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
              <FlaskConical size={24} />
            </div>
            <div>
              <h1 className="font-bold text-lg tracking-tight">ChemiGenius AI</h1>
              <p className="text-xs text-slate-500 font-medium uppercase tracking-widest">Elite Chemistry Tutor</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <BookOpen size={20} className="hover:text-indigo-600 cursor-pointer transition-colors" />
            <Atom size={20} className="hover:text-indigo-600 cursor-pointer transition-colors" />
            <History size={20} className="hover:text-indigo-600 cursor-pointer transition-colors" />
          </div>
        </div>
      </header>

      {/* Main Chat Area */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-8 overflow-y-auto">
        <div className="space-y-6">
          {messages.map((msg, idx) => (
            <ChemistryMessage key={idx} content={msg.text} role={msg.role} />
          ))}
          {isLoading && (
            <div className="flex items-center gap-3 text-indigo-600 animate-pulse ml-2">
              <Loader2 className="animate-spin" size={20} />
              <span className="text-sm font-medium">ChemiGenius চিন্তা করছে... (Thinking...)</span>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
      </main>

      {/* Input Area */}
      <footer className="bg-white border-t border-slate-200 p-4 sticky bottom-0">
        <div className="max-w-4xl mx-auto">
          <div className="relative flex items-center gap-3">
            <div className="flex-1 relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="ChemiGenius-কে প্রশ্ন করুন... (Ask ChemiGenius...)"
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 pr-12 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all placeholder:text-slate-400"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-300">
                <Sparkles size={18} />
              </div>
            </div>
            <button
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed text-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-200 transition-all active:scale-95"
            >
              <Send size={24} />
            </button>
          </div>
          <p className="text-[10px] text-center text-slate-400 mt-3 uppercase tracking-widest font-medium">
            Powered by ChemiGenius AI • Elite Chemistry Learning
          </p>
        </div>
      </footer>
    </div>
  );
}
