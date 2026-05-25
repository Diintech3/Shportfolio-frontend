import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Loader2,
  BookOpen,
  MapPin,
  Phone,
  GraduationCap,
  Minimize2,
} from 'lucide-react';
import { images, WHATSAPP_URL } from '../constants/images';

const QUICK_ACTIONS = [
  { id: 'courses', label: 'Courses', icon: BookOpen, prompt: 'Tell me about all UPSC courses offered by Tathastu ICS.' },
  { id: 'admission', label: 'Admission', icon: GraduationCap, prompt: 'How do I get admission and book counseling at Tathastu ICS?' },
  { id: 'locations', label: 'Centers', icon: MapPin, prompt: 'What are the Delhi and Greater Noida office addresses?' },
  { id: 'contact', label: 'Contact', icon: Phone, prompt: 'What are the phone numbers and email to contact Tathastu ICS?' },
];

const WELCOME = {
  role: 'assistant',
  content:
    'Namaste! I am **Tathastu AI Counselor** — here to help with courses, admissions, centers, and UPSC preparation guidance.\n\nHow can I assist you today?',
};

function formatMessage(text) {
  return text.split('\n').map((line, i) => (
    <span key={i}>
      {line.split(/(\*\*[^*]+\*\*)/g).map((part, j) =>
        part.startsWith('**') && part.endsWith('**') ? (
          <strong key={j} className="text-[#c9a84c]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          part
        )
      )}
      {i < text.split('\n').length - 1 && <br />}
    </span>
  ));
}

export default function Chatbot({ externalOpen, onClose }) {
  const [internalOpen, setInternalOpen] = useState(false);
  const [messages, setMessages] = useState([WELCOME]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const listRef = useRef(null);
  const inputRef = useRef(null);

  const open = externalOpen !== undefined ? externalOpen : internalOpen;

  const handleClose = () => {
    setInternalOpen(false);
    onClose?.();
  };

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open, loading]);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  const sendMessage = async (text) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setError(null);
    const userMsg = { role: 'user', content: trimmed };
    const nextMessages = [...messages, userMsg];
    setMessages(nextMessages);
    setInput('');
    setLoading(true);

    try {
      const history = nextMessages
        .filter((m) => m.role === 'user' || m.role === 'assistant')
        .map((m) => ({ role: m.role, content: m.content.replace(/\*\*/g, '') }));

      const res = await fetch(`${import.meta.env.VITE_API_URL || ''}/api/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');

      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch (e) {
      setError(e.message);
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Sorry, I could not connect right now. Please WhatsApp us at **9560300770** or call **8010000433**.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-24 right-4 z-[60] flex h-[min(560px,calc(100vh-7rem))] w-[min(400px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border border-[#c9a84c]/30 bg-[#0f0f0f] shadow-[0_0_60px_rgba(201,168,76,0.15)] sm:right-6"
          >
            {/* Header */}
            <div className="flex items-center gap-3 border-b border-white/10 bg-gradient-to-r from-[#c9a84c]/20 to-transparent px-4 py-3">
              <img
                src={images.logo}
                alt=""
                className="h-10 w-10 rounded-full border border-[#c9a84c]/40 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="font-display text-sm font-semibold text-white">Tathastu AI Counselor</p>
                <p className="flex items-center gap-1.5 text-xs text-[#c9a84c]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Online · Powered by Groq
                </p>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
                aria-label="Minimize chat"
              >
                <Minimize2 size={18} />
              </button>
              <button
                type="button"
                onClick={handleClose}
                className="rounded-lg p-1.5 text-white/60 hover:bg-white/10 hover:text-white"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            {/* Quick actions */}
            <div className="flex gap-2 overflow-x-auto border-b border-white/5 px-3 py-2.5 scrollbar-none">
              {QUICK_ACTIONS.map(({ id, label, icon: Icon, prompt }) => (
                <button
                  key={id}
                  type="button"
                  disabled={loading}
                  onClick={() => sendMessage(prompt)}
                  className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/80 transition-colors hover:border-[#c9a84c]/40 hover:text-[#c9a84c] disabled:opacity-50"
                >
                  <Icon size={12} />
                  {label}
                </button>
              ))}
            </div>

            {/* Messages */}
            <div
              ref={listRef}
              className="flex-1 space-y-3 overflow-y-auto overflow-x-hidden px-3 py-4"
            >
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-[#c9a84c] text-[#0a0a0a]'
                        : 'border border-white/10 bg-white/5 text-white/90'
                    }`}
                  >
                    {formatMessage(msg.content)}
                  </div>
                </div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/60">
                    <Loader2 size={16} className="animate-spin text-[#c9a84c]" />
                    Thinking...
                  </div>
                </div>
              )}
            </div>

            {error && (
              <p className="px-3 pb-1 text-center text-xs text-red-400">{error}</p>
            )}

            {/* Footer input */}
            <form
              onSubmit={handleSubmit}
              className="border-t border-white/10 bg-[#0a0a0a]/80 p-3"
            >
              <div className="flex gap-2">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about courses, admission..."
                  disabled={loading}
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none placeholder:text-white/40 focus:border-[#c9a84c]/50 disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={loading || !input.trim()}
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#c9a84c] text-[#0a0a0a] transition-opacity hover:opacity-90 disabled:opacity-40"
                  aria-label="Send message"
                >
                  <Send size={18} />
                </button>
              </div>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 block text-center text-xs text-white/50 hover:text-[#c9a84c]"
              >
                Prefer human counselor? WhatsApp 9560300770
              </a>
            </form>
          </motion.div>
        )}
      </AnimatePresence>


    </>
  );
}
