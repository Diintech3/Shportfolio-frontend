import { motion } from 'framer-motion';
import { Newspaper, ArrowRight } from 'lucide-react';
import { fadeInUp, sectionPadding, containerMax } from '../utils/animations';
import { images } from '../constants/images';

export default function CurrentAffairs() {
  return (
    <section id="current-affairs" className={`relative z-10 ${sectionPadding}`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-[#c9a84c]/30 bg-gradient-to-br from-[#c9a84c]/15 via-white/5 to-transparent p-8 backdrop-blur-xl sm:p-12 lg:p-16"
        >
          <img
            src={images.courses.gsFoundation}
            alt=""
            className="absolute inset-0 h-full w-full object-cover opacity-15"
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-[#0a0a0a]/80" aria-hidden="true" />
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#c9a84c]/10 blur-3xl" />
          <div className="relative flex flex-col items-center gap-8 text-center lg:flex-row lg:text-left">
            <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#c9a84c]/20 text-[#c9a84c]">
              <Newspaper size={40} />
            </div>
            <div className="flex-1">
              <h2 className="font-display text-2xl font-bold text-white text-glow-gold sm:text-3xl lg:text-4xl">
                Daily Current Affairs
              </h2>
              <p className="mt-4 max-w-2xl text-white/70">
                Stay exam-ready with curated daily current affairs—analysis, linkage to syllabus,
                and prelims/mains relevance. Join thousands of aspirants who start their day with
                Tathastu ICS.
              </p>
            </div>
            <a
              href="https://t.me/tathastubyTanuJain"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#c9a84c] px-8 py-4 font-semibold text-[#0a0a0a] transition-transform hover:scale-105 glow-gold"
            >
              Join Now
              <ArrowRight size={18} />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
