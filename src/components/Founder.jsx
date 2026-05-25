import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { fadeInUp, glassCard, sectionPadding, containerMax } from '../utils/animations';
import { images } from '../constants/images';

const achievements = [
  'Ex-Civil Servant with firsthand UPSC & service experience',
  'Founder of Tathastu ICS — India\'s premium mentorship platform',
  '1.36M+ YouTube subscribers empowering aspirants nationwide',
  'Renowned educator for GS, Ethics, Interview & strategy',
  'Mentored thousands of aspirants toward top AIR ranks',
  'Trusted voice in current affairs & answer writing',
];

export default function Founder() {
  return (
    <section id="founder" className={`relative z-10 overflow-hidden ${sectionPadding}`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#c9a84c]">Founder</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white text-glow-gold sm:text-4xl">
            Dr. Tanu Jain
          </h2>
          <p className="mt-2 text-[#c9a84c]">Ex-Civil Servant · Educator · Mentor</p>
        </motion.div>

        <div className="mt-10 grid items-stretch gap-8 lg:mt-12 lg:grid-cols-2 lg:gap-10">
          {/* Portrait */}
          <motion.div
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex justify-center lg:justify-end"
          >
            <div className="w-full max-w-sm lg:max-w-md">
              <div className="rounded-2xl bg-gradient-to-br from-[#c9a84c]/40 via-[#c9a84c]/10 to-transparent p-[2px]">
                <div className="overflow-hidden rounded-[0.9rem] border border-[#c9a84c]/25 bg-[#111111]">
                  <div className="relative flex min-h-[320px] items-center justify-center bg-gradient-to-b from-[#1a1a1a] to-[#0a0a0a] p-3 sm:min-h-[380px] sm:p-4">
                    <img
                      src={images.founder}
                      alt="Dr. Tanu Jain — Founder, Tathastu ICS"
                      className="max-h-[360px] w-full object-contain object-center sm:max-h-[400px]"
                      loading="lazy"
                    />
                  </div>
                  <div className="border-t border-white/10 bg-[#0a0a0a]/80 px-4 py-3 text-center sm:px-5 sm:py-4">
                    <p className="font-display text-lg font-semibold text-white">Dr. Tanu Jain</p>
                    <p className="text-sm text-[#c9a84c]">Founder, Tathastu Institute of Civil Services</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Bio */}
          <motion.article
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className={`flex min-w-0 flex-col justify-center ${glassCard} p-6 sm:p-8`}
          >
            <p className="text-sm leading-relaxed text-white/80 sm:text-base">
              Dr. Tanu Jain brings rare authenticity to UPSC preparation—a mentor who has cleared
              the examination, served as a civil servant, and dedicated her career to guiding
              aspirants with honesty, strategy, and compassion. Through Tathastu ICS and her vast
              digital presence, she has redefined how India prepares for the civil services.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white/70 sm:text-base">
              Her teaching blends conceptual clarity with exam-oriented precision, helping students
              master General Studies, Ethics, interviews, and the mindset required to excel under
              pressure.
            </p>
            <ul className="mt-6 space-y-2.5 sm:mt-8 sm:space-y-3">
              {achievements.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-white/75">
                  <CheckCircle2 className="mt-0.5 shrink-0 text-[#c9a84c]" size={18} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
