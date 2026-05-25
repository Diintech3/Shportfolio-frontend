import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, glassCard, sectionPadding, containerMax } from '../utils/animations';
import { images } from '../constants/images';

const faculty = [
  { name: 'Senior Mentor — GS', subject: 'General Studies & Current Affairs', image: images.faculty[0] },
  { name: 'Senior Mentor — Ethics', subject: 'Ethics, Integrity & Aptitude', image: images.faculty[1] },
  { name: 'Optional Expert', subject: 'Philosophy Optional', image: images.faculty[2] },
  { name: 'Optional Expert', subject: 'Anthropology Optional', image: images.faculty[3] },
  { name: 'Optional Expert', subject: 'PSIR Optional', image: images.faculty[4] },
  { name: 'Interview Panel', subject: 'Personality Test & DAF', image: images.faculty[5] },
];

export default function Faculty() {
  return (
    <section id="faculty" className={`relative z-10 ${sectionPadding}`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#c9a84c]">Our Team</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white text-glow-gold sm:text-4xl">
            Faculty & Mentors
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Experienced educators and mentors dedicated to your UPSC success.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {faculty.map((member) => (
            <motion.article
              key={member.name + member.subject}
              variants={fadeInUp}
              className={`${glassCard} overflow-hidden text-center`}
            >
              <img
                src={member.image}
                alt={member.name}
                className="h-48 w-full object-cover object-center"
              />
              <div className="p-6">
                <h3 className="font-display text-lg font-semibold text-white">{member.name}</h3>
                <p className="mt-2 text-sm text-[#c9a84c]">{member.subject}</p>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
