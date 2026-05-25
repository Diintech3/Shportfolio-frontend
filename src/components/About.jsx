import { motion } from 'framer-motion';
import { Target, Eye, Sparkles, Award } from 'lucide-react';
import { fadeInUp, staggerContainer, glassCard, sectionPadding, containerMax } from '../utils/animations';
import { images } from '../constants/images';

const features = [
  {
    icon: Sparkles,
    title: 'Real UPSC Experience',
    desc: 'Mentorship rooted in lived civil service experience—not textbook theory alone.',
  },
  {
    icon: Target,
    title: 'Strategy-First Approach',
    desc: 'Structured preparation plans aligned with evolving UPSC patterns and examiner expectations.',
  },
  {
    icon: Award,
    title: 'Proven Track Record',
    desc: '80+ selections in 2025 with consistent AIR ranks and holistic personality development.',
  },
  {
    icon: Eye,
    title: 'Holistic Development',
    desc: 'Answer writing, interviews, current affairs, and mindset coaching under one roof.',
  },
];

export default function About() {
  return (
    <section id="about" className={`relative z-10 overflow-hidden ${sectionPadding}`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#c9a84c]">About Us</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white text-glow-gold sm:text-4xl lg:text-5xl">
            Tathastu ICS
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-white/70">
            A leading UPSC coaching institute transforming aspirants into confident, exam-ready
            leaders through premium mentorship, disciplined strategy, and authentic guidance from
            Dr. Tanu Jain—an Ex-Civil Servant who understands the journey from preparation to service.
          </p>
        </motion.div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2 lg:gap-8">
          <motion.article
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`min-w-0 ${glassCard} p-6 sm:p-8`}
          >
            <h3 className="font-display text-xl font-semibold text-[#c9a84c]">Our Mission</h3>
            <p className="mt-4 text-white/70 leading-relaxed">
              To democratize premium UPSC mentorship and empower every serious aspirant with
              clarity, discipline, and strategic excellence—regardless of background or geography.
            </p>
          </motion.article>
          <motion.article
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`min-w-0 ${glassCard} p-6 sm:p-8`}
          >
            <h3 className="font-display text-xl font-semibold text-[#c9a84c]">Our Vision</h3>
            <p className="mt-4 text-white/70 leading-relaxed">
              To be India&apos;s most trusted UPSC mentorship ecosystem—where aspirants learn from
              those who have walked the path, served the nation, and continue to guide the next
              generation of civil servants.
            </p>
          </motion.article>
        </div>

        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6"
        >
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <img
              src={images.campus}
              alt="Tathastu ICS study hall — Delhi"
              className="h-52 w-full object-cover sm:h-60"
              loading="lazy"
            />
            <p className="bg-white/5 px-4 py-2 text-center text-xs text-white/60">
              Delhi — Old Rajinder Nagar
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <img
              src={images.gurukulGn}
              alt="Tathastu ICS Gurukul — Greater Noida"
              className="h-52 w-full object-cover sm:h-60"
              loading="lazy"
            />
            <p className="bg-white/5 px-4 py-2 text-center text-xs text-white/60">
              Greater Noida — Knowledge Park I
            </p>
          </div>
        </motion.div>

        <motion.h3
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="font-display mt-16 text-center text-2xl font-semibold text-white"
        >
          What Makes Us Different
        </motion.h3>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-10 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4"
        >
          {features.map(({ icon: Icon, title, desc }) => (
            <motion.article
              key={title}
              variants={fadeInUp}
              className={`min-w-0 ${glassCard} p-5 text-center sm:p-6`}
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#c9a84c]/15 text-[#c9a84c] sm:h-14 sm:w-14">
                <Icon size={26} />
              </div>
              <h4 className="font-display text-base font-semibold text-white sm:text-lg">{title}</h4>
              <p className="mt-2 text-sm text-white/60">{desc}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
