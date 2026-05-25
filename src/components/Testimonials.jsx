import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';
import { fadeInUp, glassCard, sectionPadding, containerMax } from '../utils/animations';

const testimonials = [
  {
    name: 'Priya M.',
    rank: 'AIR 89',
    quote:
      'Dr. Tanu Jain\'s mentorship gave me clarity I never found elsewhere. The strategy sessions transformed my answer writing.',
  },
  {
    name: 'Rahul K.',
    rank: 'AIR 134',
    quote:
      'Tathastu ICS feels premium yet personal. Every mock, every feedback loop pushed me closer to my dream rank.',
  },
  {
    name: 'Ananya S.',
    rank: 'AIR 201',
    quote:
      'From GS foundation to interview guidance—the entire ecosystem is designed for serious aspirants who want results.',
  },
  {
    name: 'Vikram D.',
    rank: 'AIR 267',
    quote:
      'The current affairs integration and ethics classes were game-changers. I owe my interview call to this institute.',
  },
  {
    name: 'Meera T.',
    rank: 'AIR 312',
    quote:
      'Authentic guidance from someone who has served the nation—that trust factor makes all the difference in UPSC.',
  },
];

export default function Testimonials() {
  const trackRef = useRef(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationId;
    let scrollPos = 0;
    const speed = 0.5;

    const animate = () => {
      scrollPos += speed;
      if (scrollPos >= track.scrollWidth / 2) scrollPos = 0;
      track.scrollLeft = scrollPos;
      animationId = requestAnimationFrame(animate);
    };

    animationId = requestAnimationFrame(animate);

    const pause = () => cancelAnimationFrame(animationId);
    const resume = () => {
      animationId = requestAnimationFrame(animate);
    };

    track.addEventListener('mouseenter', pause);
    track.addEventListener('mouseleave', resume);

    return () => {
      cancelAnimationFrame(animationId);
      track.removeEventListener('mouseenter', pause);
      track.removeEventListener('mouseleave', resume);
    };
  }, []);

  const duplicated = [...testimonials, ...testimonials];

  return (
    <section id="testimonials" className={`relative z-10 ${sectionPadding} overflow-hidden`}>
      <div className={containerMax}>
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-sm font-medium uppercase tracking-widest text-[#c9a84c]">Testimonials</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-white text-glow-gold sm:text-4xl">
            What Students Say
          </h2>
        </motion.div>

        <div className="mt-12 w-full max-w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex w-max gap-4 overflow-x-hidden sm:gap-6"
          style={{ scrollBehavior: 'auto' }}
        >
          {duplicated.map((t, i) => (
            <article
              key={`${t.name}-${i}`}
              className={`${glassCard} w-[280px] shrink-0 p-5 sm:w-[300px] sm:p-6`}
            >
              <Quote className="text-[#c9a84c]/50" size={32} />
              <p className="mt-4 text-sm leading-relaxed text-white/75">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-[#c9a84c]">{t.rank}</p>
              </div>
            </article>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}
