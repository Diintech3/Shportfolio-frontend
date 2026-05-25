import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { fadeInUp, staggerContainer, sectionPadding, containerMax } from '../utils/animations';

const faqs = [
  {
    q: 'What makes Tathastu ICS different from other coaching institutes?',
    a: 'Tathastu ICS is founded by Dr. Tanu Jain, an Ex-Civil Servant who brings authentic UPSC and service experience. Our mentorship combines strategy, answer writing, interviews, and mindset coaching with a premium, aspirant-centric approach.',
  },
  {
    q: 'Which courses are available for UPSC preparation?',
    a: 'We offer GS Foundation, UPSC+BA integrated programs, BBA BankReg, Philosophy, Anthropology, and PSIR optionals, plus a dedicated Interview Guidance Programme. Each program includes structured mentorship.',
  },
  {
    q: 'Are online classes available?',
    a: 'Yes. Tathastu ICS provides comprehensive online mentorship alongside classroom programs, supported by our YouTube channel, Telegram, and daily current affairs resources.',
  },
  {
    q: 'How can I book a counseling session?',
    a: 'Click "Book Counseling" in the navigation or fill out the contact form below. Our team will reach out to discuss your preparation stage and recommend the right program.',
  },
  {
    q: 'Where are your office locations?',
    a: 'We have centers in Old Rajinder Nagar, New Delhi and Knowledge Park I, Greater Noida. Full addresses and contact numbers are listed in the Contact section.',
  },
  {
    q: 'How do I access daily current affairs?',
    a: 'Join our Telegram channel and WhatsApp community for curated daily current affairs with exam-oriented analysis. Links are available in the Social Presence and Current Affairs sections.',
  },
];

function AccordionItem({ question, answer, isOpen, onToggle }) {
  return (
    <article className="border-b border-white/10">
      <button
        type="button"
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left"
        aria-expanded={isOpen}
      >
        <span className="font-medium text-white pr-4">{question}</span>
        <ChevronDown
          size={20}
          className={`shrink-0 text-[#c9a84c] transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-5 text-sm leading-relaxed text-white/65">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className={`relative z-10 ${sectionPadding}`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#c9a84c]">FAQ</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white text-glow-gold sm:text-4xl">
            Frequently Asked Questions
          </h2>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-3xl rounded-2xl border border-white/10 bg-white/5 px-6 backdrop-blur-xl sm:px-8"
        >
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.q}
              question={faq.q}
              answer={faq.a}
              isOpen={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
