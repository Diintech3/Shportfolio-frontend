import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, Sparkles, X } from 'lucide-react';
import { WHATSAPP_URL } from '../constants/images';

export default function LetsTalk({ onOpenChat }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 left-4 z-[55] flex flex-col items-start gap-3 sm:left-6">
      <AnimatePresence>
        {open && (
          <>
            {/* WhatsApp */}
            <motion.a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2, delay: 0.05 }}
              className="flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-medium text-white shadow-lg"
              whileHover={{ scale: 1.05 }}
            >
              <MessageCircle size={18} fill="white" />
              WhatsApp
            </motion.a>

            {/* AI Chatbot */}
            <motion.button
              type="button"
              aria-label="Open AI Counselor"
              onClick={() => { onOpenChat(); setOpen(false); }}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 rounded-full border border-[#c9a84c]/50 bg-[#c9a84c] px-4 py-2.5 text-sm font-medium text-[#0a0a0a] shadow-lg"
              whileHover={{ scale: 1.05 }}
            >
              <Sparkles size={18} />
              AI Counselor
            </motion.button>
          </>
        )}
      </AnimatePresence>

      {/* Let's Talk toggle */}
      <motion.button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Let's Talk"
        className="flex items-center gap-2 rounded-full border border-white/20 bg-[#0a0a0a]/80 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm shadow-lg"
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        animate={{ boxShadow: open ? 'none' : ['0 0 0 0 rgba(201,168,76,0.3)', '0 0 0 8px rgba(201,168,76,0)'] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        {open ? <X size={16} /> : <MessageCircle size={16} className="text-[#c9a84c]" />}
        {open ? 'Close' : "Let's Talk"}
      </motion.button>
    </div>
  );
}
