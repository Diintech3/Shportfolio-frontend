import { motion } from 'framer-motion';
import { Clock, Users } from 'lucide-react';
import { fadeInUp, staggerContainer, glassCard, sectionPadding, containerMax } from '../utils/animations';
import { images } from '../constants/images';

const courses = [
  {
    title: 'UPSC + BA',
    duration: 'Integrated Program',
    tag: 'Full Mentorship',
    image: images.courses.upscBa,
    features: ['Degree + UPSC parallel track', 'Structured syllabus coverage', 'Weekly mentorship sessions'],
  },
  {
    title: 'BBA BankReg',
    duration: 'Specialized Track',
    tag: 'Career Focused',
    image: images.courses.bba,
    features: ['Banking regulation focus', 'Industry-aligned curriculum', 'Expert faculty guidance'],
  },
  {
    title: 'GS Foundation',
    duration: '12–18 Months',
    tag: 'Core Program',
    image: images.courses.gsFoundation,
    features: ['Complete Prelims + Mains GS', 'Answer writing practice', 'Current affairs integration'],
  },
  {
    title: 'Philosophy Optional',
    duration: '6–8 Months',
    tag: 'Optional Mastery',
    image: images.courses.philosophy,
    features: ['Conceptual depth', 'Previous year analysis', 'Test series included'],
  },
  {
    title: 'Anthropology Optional',
    duration: '6–8 Months',
    tag: 'Optional Mastery',
    image: images.courses.anthropology,
    features: ['Diagram-based teaching', 'Notes & diagrams kit', 'Personalized feedback'],
  },
  {
    title: 'PSIR Optional',
    duration: '6–8 Months',
    tag: 'Optional Mastery',
    image: images.courses.psir,
    features: ['Thinkers & theories simplified', 'Answer writing frameworks', 'Mentor-led discussions'],
  },
  {
    title: 'Interview Guidance Programme',
    duration: '4–6 Weeks',
    tag: 'Personality Development',
    image: images.courses.interview,
    features: ['DAF analysis', 'Mock interviews', 'Body language & communication'],
  },
];

export default function Courses() {
  return (
    <section id="courses" className={`relative z-10 ${sectionPadding}`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#c9a84c]">Programs</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white text-glow-gold sm:text-4xl">
            Premium Courses
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/70">
            Strategically designed programs with mentorship at every stage of your UPSC journey.
          </p>
        </motion.div>

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {courses.map((course) => (
            <motion.article
              key={course.title}
              variants={fadeInUp}
              className={`${glassCard} flex flex-col overflow-hidden p-0`}
            >
              <img
                src={course.image}
                alt={course.title}
                className="h-40 w-full object-cover object-center sm:h-44"
              />
              <div className="flex flex-1 flex-col p-6">
                <span className="inline-block w-fit rounded-full bg-[#c9a84c]/15 px-3 py-1 text-xs font-medium text-[#c9a84c]">
                  {course.tag}
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold text-white">{course.title}</h3>
                <div className="mt-3 flex items-center gap-2 text-sm text-white/50">
                  <Clock size={14} />
                  {course.duration}
                </div>
                <div className="mt-2 flex items-center gap-2 text-sm text-white/50">
                  <Users size={14} />
                  Mentorship Included
                </div>
                <ul className="mt-5 flex-1 space-y-2">
                  {course.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-white/65">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#c9a84c]" />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  className="mt-6 block rounded-full border border-[#c9a84c]/50 py-2.5 text-center text-sm font-medium text-[#c9a84c] transition-all hover:bg-[#c9a84c] hover:text-[#0a0a0a]"
                >
                  Enquire Now
                </a>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
