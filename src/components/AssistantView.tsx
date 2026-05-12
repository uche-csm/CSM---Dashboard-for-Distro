import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, X } from 'lucide-react';
import { getGeminiAI } from '../lib/gemini';
import { MOCK_CUSTOMERS } from '../data/mockData';

export default function AssistantView({ onClose }: { onClose?: () => void }) {
  const [messages, setMessages] = useState<{ role: 'user' | 'model', content: string }[]>([
    { role: 'model', content: "Hi! I'm your Enterprise Customer Success AI Assistant. I can help you draft emails, generate playbooks for At-Risk accounts, or answer questions about your customer base. What do you need help with today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      const ai = getGeminiAI();
      const chat = ai.chats.create({
        model: "gemini-3-flash-preview",
        config: {
          systemInstruction: `You are an expert Enterprise Customer Success Manager acting as an AI assistant.
          You help CS Leaders build processes, write engagement emails, and analyze account health.
          The company name is "DISTRO". 
          Base any data answers loosely on this context: We have 100 accounts, around 15% are At-Risk.
          Keep your answers actionable, concise, and professional (SaaS-friendly tone).`,
        }
      });
      
      const response = await chat.sendMessage({ message: userMessage });
      
      setMessages(prev => [...prev, { role: 'model', content: response.text || "I'm sorry, I couldn't generate a response." }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { role: 'model', content: "Sorry, I am having trouble connecting to the brain right now." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden text-left">
      <div className="p-4 border-b border-gray-100 bg-gray-50 flex items-center justify-between">
         <div className="flex items-center gap-3">
           <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary shrink-0">
              <Bot size={24} />
           </div>
           <div>
              <h2 className="font-semibold text-gray-900 leading-tight">DISTRO CSM Assistant</h2>
              <p className="text-xs text-gray-500">Powered by Gemini AI</p>
           </div>
         </div>
         {onClose && (
           <button onClick={onClose} className="p-2 text-gray-400 hover:text-gray-600 rounded-full hover:bg-gray-100 transition-colors">
             <X size={20} />
           </button>
         )}
      </div>

      <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 bg-gray-50/30">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex gap-4 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
             <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${msg.role === 'user' ? 'bg-primary text-white' : 'bg-gray-200 text-gray-600'}`}>
                {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
             </div>
             <div className={`max-w-[85%] md:max-w-[70%] p-3 md:p-4 rounded-2xl ${msg.role === 'user' ? 'bg-primary text-white rounded-tr-sm' : 'bg-white border border-gray-100 shadow-sm rounded-tl-sm text-gray-700'}`}>
               <p className="text-sm whitespace-pre-wrap leading-relaxed">{msg.content}</p>
             </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex gap-4">
             <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center shrink-0">
                <Bot size={16} />
             </div>
             <div className="max-w-[70%] px-4 py-3 bg-white border border-gray-100 shadow-sm rounded-2xl rounded-tl-sm text-gray-500 flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
             </div>
          </div>
        )}
        <div ref={endOfMessagesRef} />
      </div>

      <div className="p-3 md:p-4 border-t border-gray-100 bg-white">
        <div className="relative">
           <textarea 
             value={input}
             onChange={e => setInput(e.target.value)}
             onKeyDown={e => {
               if (e.key === 'Enter' && !e.shiftKey) {
                 e.preventDefault();
                 handleSend();
               }
             }}
             placeholder="Ask for an email draft..."
             className="w-full bg-gray-50 border border-gray-200 rounded-xl pl-4 pr-12 py-3 text-sm outline-none focus:ring-2 focus:ring-primary/20 resize-none h-20 md:h-24"
           />
           <button 
             onClick={handleSend}
             disabled={!input.trim() || isLoading}
             className="absolute right-2 md:right-3 bottom-2 md:bottom-3 p-2 bg-primary text-white rounded-lg hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition"
           >
             <Send size={16} />
           </button>
        </div>
      </div>
    </div>
  );
}
