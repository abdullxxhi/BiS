import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  MessageSquareText,
  X,
  Send,
  Sparkles,
  Bot,
  User,
  Trash2,
  Tag,
  Truck,
  Phone,
  Clock,
  RefreshCw,
} from 'lucide-react';
import { STORE_INFO } from '../data/storeData';
import { ChatMessage, INITIAL_GREETING, QUICK_PROMPTS, generateLocalBotResponse } from '../data/chatbotRules';

interface ChatWidgetProps {
  onSelectCategory?: (category: any) => void;
  isCartOpen?: boolean;
}

const WEBHOOK_URL = 'https://abdullxxhi.app.n8n.cloud/webhook/seleem';
const FALLBACK_ERROR_MSG = "Sorry, I'm having trouble connecting right now, please try again.";

export const ChatWidget: React.FC<ChatWidgetProps> = ({ isCartOpen }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => {
    try {
      const saved = localStorage.getItem('bi_idhnillah_chat_v2');
      return saved ? JSON.parse(saved) : [INITIAL_GREETING];
    } catch {
      return [INITIAL_GREETING];
    }
  });
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [hasUnread, setHasUnread] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Save chat history to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('bi_idhnillah_chat_v2', JSON.stringify(messages));
    } catch {
      // ignore
    }
  }, [messages]);

  // Scroll to bottom when messages update
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
      setHasUnread(false);
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const queryText = (textToSend || input).trim();
    if (!queryText || isThinking) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: queryText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setIsThinking(true);

    let replyText = '';

    // Step 1: Attempt direct client-side fetch to n8n webhook URL
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);

      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json, text/plain, */*',
        },
        body: JSON.stringify({
          message: queryText,
          chatInput: queryText,
          text: queryText,
          query: queryText,
          input: queryText,
          prompt: queryText,
        }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (response.ok) {
        const raw = await response.text();
        if (raw && raw.trim()) {
          try {
            const data = JSON.parse(raw);
            if (typeof data === 'string') {
              replyText = data;
            } else if (Array.isArray(data) && data.length > 0) {
              const item = data[0];
              if (typeof item === 'string') {
                replyText = item;
              } else if (typeof item === 'object' && item !== null) {
                replyText = item.output || item.message || item.response || item.text || item.reply || item.content || item.data || item.answer || JSON.stringify(item);
              }
            } else if (typeof data === 'object' && data !== null) {
              replyText = data.output || data.message || data.response || data.text || data.reply || data.content || data.data || data.answer || Object.values(data).find((v) => typeof v === 'string') || JSON.stringify(data);
            }
          } catch {
            replyText = raw;
          }
        }
      }
    } catch (clientErr) {
      console.warn('Direct client webhook fetch error/CORS, using server endpoint:', clientErr);
    }

    // Step 2: Call server endpoint (/api/chat) which proxies to webhook and provides smart answer fallback
    if (!replyText || !replyText.trim()) {
      try {
        const proxyResponse = await fetch('/api/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: queryText }),
        });

        if (proxyResponse.ok) {
          const proxyData = await proxyResponse.json();
          if (proxyData && proxyData.reply) {
            replyText = proxyData.reply;
          }
        }
      } catch (proxyErr) {
        console.error('Server proxy fetch failed:', proxyErr);
      }
    }

    // Step 3: Final safety fallback if all network paths failed
    if (!replyText || !replyText.trim()) {
      try {
        replyText = generateLocalBotResponse(queryText);
      } catch {
        replyText = FALLBACK_ERROR_MSG;
      }
    }

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: 'bot',
      text: replyText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, botMsg]);
    setIsThinking(false);
    if (!isOpen) setHasUnread(true);
  };

  const handleClearChat = () => {
    setMessages([INITIAL_GREETING]);
    try {
      localStorage.removeItem('bi_idhnillah_chat_v2');
    } catch {
      // ignore
    }
  };

  // Render markdown text formatting cleanly
  const renderFormattedText = (text: string) => {
    const lines = text.split('\n');
    return lines.map((line, idx) => {
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const formattedParts = parts.map((part, pIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={pIdx} className="font-bold text-[#1C1917]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      const isBullet = line.trim().startsWith('•') || line.trim().startsWith('-');

      return (
        <p
          key={idx}
          className={`${
            isBullet ? 'pl-2 my-0.5 text-xs sm:text-sm text-[#292524]' : 'my-1 text-xs sm:text-sm text-[#292524]'
          } ${line.trim() === '' ? 'h-1.5' : ''}`}
        >
          {formattedParts}
        </p>
      );
    });
  };

  // Hide floating chat icon on mobile when cart drawer is active
  if (isCartOpen) return null;

  return (
    <>
      {/* Floating Circular Chat Toggle Icon */}
      <div className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-[#1C1917] hover:bg-[#292524] text-white shadow-xl hover:shadow-2xl border border-[#E7E0D2] flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 group focus:outline-none focus:ring-2 focus:ring-[#D97706]"
          aria-label={isOpen ? 'Collapse chat assistant' : 'Open chat assistant'}
          id="chatbot-toggle-button"
        >
          {isOpen ? (
            <X className="w-6 h-6 text-white transition-transform duration-200 group-hover:rotate-90" />
          ) : (
            <div className="relative flex items-center justify-center">
              <MessageSquareText className="w-7 h-7 text-[#F59E0B] transition-transform duration-300 group-hover:scale-110" />
              {hasUnread && (
                <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-[#D97706] border-2 border-[#1C1917] rounded-full animate-ping" />
              )}
            </div>
          )}
        </button>

        {/* Unread Message Tooltip */}
        {!isOpen && hasUnread && (
          <div className="absolute -top-10 right-0 bg-[#D97706] text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow-lg whitespace-nowrap animate-bounce border border-white/20">
            New reply from Assistant
          </div>
        )}
      </div>

      {/* Expandable Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed bottom-22 right-4 sm:right-6 z-40 w-[calc(100vw-2rem)] sm:w-[390px] md:w-[410px] h-[520px] max-h-[75vh] sm:max-h-[82vh] flex flex-col bg-[#FDFBF7] rounded-2xl shadow-2xl border border-[#E7E0D2] overflow-hidden"
            id="chatbot-window"
          >
            {/* Header */}
            <div className="bg-[#1C1917] text-white p-3.5 px-4 flex items-center justify-between border-b border-[#292524] shrink-0">
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 rounded-full bg-[#D97706] flex items-center justify-center text-white shadow-xs">
                  <Bot className="w-5 h-5 text-white" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#1C1917] rounded-full" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-white leading-tight">
                    {STORE_INFO.name} Assistant
                  </h3>
                  <p className="text-[11px] text-[#A8A29E] flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-[#F59E0B]" />
                    <span>Live Webhook Assistant</span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={handleClearChat}
                  title="Clear conversation"
                  className="p-1.5 text-[#A8A29E] hover:text-white hover:bg-[#292524] rounded-lg transition-colors text-xs"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  title="Close chat window"
                  className="p-1.5 text-[#A8A29E] hover:text-white hover:bg-[#292524] rounded-lg transition-colors"
                  aria-label="Close chat window"
                  id="chatbot-close-x-button"
                >
                  <X className="w-5 h-5 text-stone-300 hover:text-white" />
                </button>
              </div>
            </div>

            {/* Sub-header store info bar */}
            <div className="bg-[#F5F2EA] px-3 py-1.5 border-b border-[#E7E0D2] flex items-center justify-between text-[11px] text-[#78716C] overflow-x-auto shrink-0 no-scrollbar">
              <span className="flex items-center gap-1 whitespace-nowrap">
                <Phone className="w-3 h-3 text-[#D97706]" />
                {STORE_INFO.phone}
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap">
                <Clock className="w-3 h-3 text-[#D97706]" />
                Open Mon–Sat
              </span>
              <span className="flex items-center gap-1 whitespace-nowrap">
                <Truck className="w-3 h-3 text-[#D97706]" />
                Free Ship ≥ ₦25k
              </span>
            </div>

            {/* Chat Messages Container */}
            <div className="flex-1 p-3.5 sm:p-4 overflow-y-auto space-y-3.5 bg-[#FDFBF7]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-2.5 ${
                    msg.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.sender === 'bot' && (
                    <div className="w-7 h-7 rounded-full bg-[#E7E0D2] flex items-center justify-center shrink-0 mt-0.5 text-[#D97706]">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`rounded-2xl px-3.5 py-2.5 max-w-[85%] shadow-xs ${
                      msg.sender === 'user'
                        ? 'bg-[#1C1917] text-white rounded-tr-xs'
                        : 'bg-[#F5F2EA] border border-[#E7E0D2] text-[#1C1917] rounded-tl-xs'
                    }`}
                  >
                    <div className="leading-relaxed">
                      {msg.sender === 'user' ? (
                        <p className="text-xs sm:text-sm text-white whitespace-pre-wrap">
                          {msg.text}
                        </p>
                      ) : (
                        renderFormattedText(msg.text)
                      )}
                    </div>
                    <span
                      className={`block text-[10px] mt-1 text-right ${
                        msg.sender === 'user' ? 'text-stone-400' : 'text-[#78716C]'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.sender === 'user' && (
                    <div className="w-7 h-7 rounded-full bg-[#1C1917] text-white flex items-center justify-center shrink-0 mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Indicator */}
              {isThinking && (
                <div className="flex gap-2.5 justify-start">
                  <div className="w-7 h-7 rounded-full bg-[#E7E0D2] flex items-center justify-center shrink-0 text-[#D97706]">
                    <Bot className="w-4 h-4" />
                  </div>
                  <div className="bg-[#F5F2EA] border border-[#E7E0D2] rounded-2xl rounded-tl-xs px-4 py-3 flex items-center gap-2 shadow-xs">
                    <span className="w-2 h-2 rounded-full bg-[#D97706] animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-2 h-2 rounded-full bg-[#D97706] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-2 h-2 rounded-full bg-[#D97706] animate-bounce" style={{ animationDelay: '300ms' }} />
                    <span className="text-xs text-[#78716C] ml-1 font-medium">Assistant is typing...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Action Chips */}
            <div className="px-3 py-2 bg-[#F5F2EA]/70 border-t border-[#E7E0D2] flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
              <span className="text-[10px] font-bold text-[#78716C] uppercase tracking-wider shrink-0 flex items-center gap-1">
                <Tag className="w-3 h-3 text-[#D97706]" /> Quick:
              </span>
              {QUICK_PROMPTS.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  disabled={isThinking}
                  className="px-2.5 py-1 text-[11px] font-medium bg-white hover:bg-[#F5F2EA] text-[#1C1917] border border-[#E7E0D2] rounded-full whitespace-nowrap transition-colors shadow-2xs hover:border-[#D97706] disabled:opacity-50"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="p-3 bg-white border-t border-[#E7E0D2] flex items-center gap-2 shrink-0"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                disabled={isThinking}
                className="flex-1 bg-[#F5F2EA] border border-[#E7E0D2] focus:border-[#D97706] focus:ring-2 focus:ring-[#D97706]/20 rounded-xl px-3.5 py-2.5 text-xs sm:text-sm text-[#1C1917] placeholder:text-[#A8A29E] outline-none transition-all disabled:opacity-60"
                id="chatbot-input-field"
              />
              <button
                type="submit"
                disabled={!input.trim() || isThinking}
                className="bg-[#D97706] hover:bg-[#B45309] disabled:opacity-40 text-white p-2.5 rounded-xl transition-all shadow-xs flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Send message"
                id="chatbot-send-button"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
