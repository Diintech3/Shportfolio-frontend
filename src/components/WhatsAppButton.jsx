import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL } from '../constants/images';

export default function WhatsAppButton() {
  return (
    <motion.a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp 9560300770"
      className="fixed bottom-6 right-4 z-[55] flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg sm:right-6"
      animate={{
        scale: [1, 1.06, 1],
        boxShadow: [
          '0 0 0 0 rgba(37, 211, 102, 0.45)',
          '0 0 0 10px rgba(37, 211, 102, 0)',
        ],
      }}
      transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      whileHover={{ scale: 1.08 }}
    >
      <MessageCircle size={26} fill="white" />
    </motion.a>
  );
}
