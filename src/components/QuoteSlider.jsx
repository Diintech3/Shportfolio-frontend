import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { fadeInUp, sectionPadding, containerMax } from '../utils/animations';

const quotes = [
  { text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill' },
  { text: 'The future belongs to those who believe in the beauty of their dreams.', author: 'Eleanor Roosevelt' },
  { text: 'Arise, awake, and stop not till the goal is reached.', author: 'Swami Vivekananda' },
  { text: 'Excellence is never an accident. It is always the result of preparation and persistent effort.', author: 'Aristotle' },
  { text: 'Discipline is the bridge between goals and accomplishment.', author: 'Jim Rohn' },
  { text: 'The harder you work for something, the greater you\'ll feel when you achieve it.', author: 'Anonymous' },
];

export default function QuoteSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % quotes.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="quotes" className={`relative z-10 ${sectionPadding}`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#c9a84c]">Inspiration</p>
          <h2 className="font-display mt-3 text-2xl font-bold text-white sm:text-3xl">
            Words That Fuel Your Journey
          </h2>
        </motion.div>

        <div className="relative mx-auto mt-12 min-h-[180px] max-w-4xl overflow-hidden rounded-2xl border border-white/10 bg-white/5 px-8 py-12 backdrop-blur-xl">
          <AnimatePresence mode="wait">
            <motion.blockquote
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <p className="font-display text-xl italic leading-relaxed text-white/90 sm:text-2xl">
                &ldquo;{quotes[index].text}&rdquo;
              </p>
              <footer className="mt-6 text-sm font-medium text-[#c9a84c]">
                — {quotes[index].author}
              </footer>
            </motion.blockquote>
          </AnimatePresence>

          <div className="mt-8 flex justify-center gap-2">
            {quotes.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? 'w-8 bg-[#c9a84c]' : 'w-2 bg-white/30'
                }`}
                aria-label={`Go to quote ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
