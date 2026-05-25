import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { fadeInUp, staggerContainer, glassCard, sectionPadding, containerMax } from '../utils/animations';
import { images } from '../constants/images';

const toppers = [
  { name: 'Pakshal Secretry', rank: 'AIR 8', program: 'IGP', year: '2025' },
  { name: 'Simrandeep Kaur', rank: 'AIR 15', program: 'Mains Focus 50', year: '2025' },
  { name: 'Chitwan Jain', rank: 'AIR 17', program: 'Philosophy Optional', year: '2025' },
  { name: 'Bhavika Chopra', rank: 'AIR 25', program: 'Mains Focus 50', year: '2025' },
  { name: 'Shambhavi Tiwari', rank: 'AIR 46', program: 'IGP', year: '2025' },
  { name: 'Devyanshi Kaura', rank: 'AIR 71', program: 'IGP', year: '2025' },
  { name: 'Mansi Gupta', rank: 'AIR 78', program: 'IGP', year: '2025' },
  { name: 'Sayali Bhika Pagar', rank: 'AIR 87', program: 'Mains Focus 50', year: '2025' },
  { name: 'Twinkle Arora', rank: 'AIR 91', program: 'IGP', year: '2025' },
];

const metrics = [
  { value: '80+', label: 'Selections 2025' },
  { value: '9', label: 'Top 100 AIR' },
  { value: '1000+', label: 'Careers Transformed' },
];

export default function Toppers() {
  return (
    <section id="toppers" className={`relative z-10 overflow-hidden ${sectionPadding}`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#c9a84c]">Success Stories</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white text-glow-gold sm:text-4xl">
            Our Toppers
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            80+ selections from Tathastu&apos;s learning ecosystem — top AIR ranks in UPSC 2025.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 flex flex-wrap justify-center gap-4 sm:gap-6"
        >
          {metrics.map((m) => (
            <motion.div
              key={m.label}
              variants={fadeInUp}
              className="rounded-2xl border border-[#c9a84c]/30 bg-[#c9a84c]/10 px-6 py-4 text-center sm:px-8"
            >
              <p className="font-display text-2xl font-bold text-[#c9a84c] sm:text-3xl">{m.value}</p>
              <p className="text-xs text-white/60 sm:text-sm">{m.label}</p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 overflow-hidden rounded-2xl border border-[#c9a84c]/20"
        >
          <img
            src={images.toppersBanner}
            alt="Tathastu ICS Top Rank Holders 2025"
            className="h-auto w-full max-w-full object-contain"
            loading="lazy"
          />
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-40px' }}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {toppers.map((topper, i) => (
            <motion.article
              key={topper.name}
              variants={fadeInUp}
              whileHover={{ y: -4 }}
              className={`${glassCard} relative min-w-0 overflow-hidden p-5`}
            >
              <Trophy
                size={48}
                className="absolute -right-2 -top-2 text-[#c9a84c]/10"
              />
              <span className="inline-block rounded-lg bg-[#c9a84c] px-2.5 py-1 text-xs font-bold text-[#0a0a0a]">
                {topper.rank}
              </span>
              <h3 className="font-display mt-3 truncate text-base font-semibold text-white sm:text-lg">
                {topper.name}
              </h3>
              <p className="mt-1 text-xs text-[#c9a84c]">{topper.program}</p>
              <p className="mt-0.5 text-xs text-white/50">UPSC {topper.year}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
